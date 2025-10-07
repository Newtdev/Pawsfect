import {isObjectEmpty} from '@shared/utils/helpers';

interface RequestConfig {
  url: string;
  options: RequestInit;
  params?: Record<string, string>;
  isAuth?: boolean;
  signal?: AbortSignal;
}

interface Authorization {
  access_token: string;
}

interface APIErrors {
  isNetworkError: boolean;
  isAborted: boolean;
}

type RequestInterceptor = (
  config: RequestInit,
) => RequestInit | Promise<RequestInit>;
type ResponseInterceptor = (response: unknown) => unknown | Promise<unknown>;

/**
 * TODO 1. Add intersector (DONE)
 * TODO 2. Handle refresh token (DONE)
 * TODO 3. handle network failure (DONE)
 * TODO 4. Handle retries (DONE)
 */

class PawfectAPIRequest {
  private baseUrl: string;
  private authorization: Authorization;
  private apiErrors: APIErrors;
  private requestInterceptors: RequestInterceptor[] = [];
  private responseInterceptors: ResponseInterceptor[] = [];

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
    this.authorization = {
      access_token: '',
    };
    this.apiErrors = {
      isAborted: false,
      isNetworkError: false,
    };
  }

  setToken(token: string): void {
    this.authorization.access_token = token;
  }

  clearToken(): void {
    this.authorization.access_token = '';
  }

  getToken(): string {
    return this.authorization.access_token;
  }

  addRequestInterceptor(interceptor: RequestInterceptor): void {
    this.requestInterceptors.push(interceptor);
  }

  addResponseInterceptor(interceptor: ResponseInterceptor): void {
    this.responseInterceptors.push(interceptor);
  }

  private handleRefreshToken = async (token: string) => {
    //check for token is optional
    //assumpting that we have the accessToken
    // if (!token) {
    //   return;
    // }
    try {
      const response = await this.get('refreshtoken', {}, false);

      if (response.access_token) {
        this.setToken(response.access_token);
        return true;
      }
      return false;
    } catch (error) {
      return false;
    }
  };

  private makeRequest = async (
    url: string = '',
    options: RequestInit = {},
    params: Record<string, string> = {},
    isAuth: boolean = true,
    signal?: AbortSignal,
  ): Promise<any> => {
    const {method = 'GET', body, ...restOptions} = options;
    const token = this.getToken();

    const headers: HeadersInit_ = {
      'Content-Type': 'application/json',
      ...(isAuth && token ? {Authorization: `Bearer ${token}`} : {}),
    };

    const queryString = new URLSearchParams(params).toString();
    const endpoint = !isObjectEmpty(params)
      ? `${this.baseUrl}/${url}?${queryString}`
      : `${this.baseUrl}/${url}`;

    let clientOptions: RequestInit = {
      method,
      headers,
      ...(method !== 'GET' && body ? {body: JSON.stringify(body)} : {}),
      ...(signal ? {signal} : {}),
      ...restOptions,
    };

    for (const interceptor of this.requestInterceptors) {
      clientOptions = await interceptor(clientOptions);
    }

    const response = await fetch(endpoint, clientOptions);

    if (!response.ok) {
      if (response.status === 401 && isAuth) {
        const refreshSuccess = await this.handleRefreshToken(token);
        if (refreshSuccess) {
          // Retry the original request with new token
          return this.makeRequest(url, options, params, isAuth, signal);
        }
      }

      if (response.status === 404) {
        throw new Error('Resource not found');
      }

      if (response.status >= 500) {
        throw new Error('Server error');
      }

      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  };

  private isRetryAbleError = (error: {statusCode: number}) => {
    const retryableStatusCodes = [408, 429, 500, 502, 503, 504];
    if (this.apiErrors.isAborted) {
      return;
    }
    if (
      retryableStatusCodes.includes(error.statusCode) ||
      this.apiErrors.isNetworkError
    ) {
      return true;
    }
  };
  //When an api request fails and if it falls under the retryable error we will fire a retry
  // but we will limit the number of retries to to a certain number
  //exponential backoff strategy will be used to space out the retries
  // the wait time will be 2^n * 100 ms where n is the number of retries
  // so for above 3 retries the wait time will be random

  private blockAndWait = (
    delayDurationInMillseconds: number,
    signal: AbortSignal,
  ) => {
    return new Promise(resolve => {
      //listen for the abort signal to be sure it's not aborted
      signal.addEventListener('abort', handleSignalAbort);
      // Setup our internal timer that we can clear-on-abort.
      const internalTimeout = setTimeout(() => {
        signal?.removeEventListener('abort', handleSignalAbort);
        resolve(delayDurationInMillseconds);
      }, delayDurationInMillseconds);

      function handleSignalAbort() {
        clearTimeout(internalTimeout);
      }
    });
  };

  async makeRequestWithRetry(config: RequestConfig) {
    const backoffDurations = [200, 700, 1000, 2000, 4000, 8000, 16000, 0];
    const {url, options, params, isAuth, signal} = config;

    for (const retryDelay of backoffDurations) {
      try {
        const response = await this.makeRequest(
          url,
          options,
          params,
          isAuth,
          signal,
        );
        let processedResponse = response;
        for (const interceptor of this.responseInterceptors) {
          processedResponse = await interceptor(processedResponse);
        }

        return processedResponse;
      } catch (error) {
        if (
          !retryDelay ||
          !this.isRetryAbleError(error as {statusCode: number})
        ) {
          throw error;
        }

        await this.blockAndWait(
          this.applyJitter(retryDelay),
          signal as AbortSignal,
        );
      }
    }
  }

  applyJitter(value: number) {
    // Generate a +/- 20% delta from the original value.
    const percentJitter = (20 - Math.floor(Math.random() * 40)) / 100;
    const jitter = value * percentJitter;

    return Math.floor(value + jitter);
  }

  get = async (
    url: string,
    params: Record<string, string> = {},
    isAuth: boolean,
  ) => {
    const controller = new AbortController();
    const signal = controller.signal;
    const config: RequestConfig = {
      url,
      options: {method: 'GET'},
      params,
      isAuth,
      signal,
    };
    const response = await this.makeRequestWithRetry(config);
    return response;
  };

  post = async (url: string, body: any, isAuth = true) => {
    const response = await this.makeRequest(
      url,
      {
        body,
        method: 'POST',
      },
      undefined,
      isAuth,
    );
    return response;
  };

  delete = async (url: string, body?: RequestInit, isAuth = true) => {
    const response = await this.makeRequest(
      url,
      {
        method: 'DELETE',
      },
      undefined,
      isAuth,
    );
    return response;
  };
  put = async (url: string, body: any, isAuth = true) => {
    const response = await this.makeRequest(
      url,
      {
        body,
        method: 'PUT',
      },
      undefined,
      isAuth,
    );
    return response;
  };
}

export const createAPIClient = (baseUrl: string): PawfectAPIRequest => {
  return new PawfectAPIRequest(baseUrl);
};
