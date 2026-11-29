import {isObjectEmpty} from '@shared/utils/helpers';

/** Configuration for a single API request passed through the retry pipeline. */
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

/**
 * Represents an HTTP error response from the API.
 * Carries the HTTP status code so retry logic can decide whether to retry.
 */
class ApiError extends Error {
  statusCode: number;
  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'ApiError';
  }
}

/**
 * Represents a failure at the network transport level (e.g. DNS failure,
 * no internet connection, TCP timeout). Always considered retryable.
 */
class NetworkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'NetworkError';
  }
}

/** Transforms outgoing request options before the fetch call is made. */
type RequestInterceptor = (
  config: RequestInit,
) => RequestInit | Promise<RequestInit>;

/** Transforms the parsed response body before it is returned to the caller. */
type ResponseInterceptor = (response: unknown) => unknown | Promise<unknown>;

/**
 * A lightweight, configurable HTTP client for the Pawsfect application.
 *
 * Features:
 * - Request and response interceptors for cross-cutting concerns (logging, auth headers, etc.)
 * - Automatic token refresh on 401 responses with a single-flight guard to prevent concurrent refreshes
 * - Retry with exponential backoff and jitter for transient failures (network errors, 5xx, 408, 429)
 * - Abort signal support on all HTTP methods for cooperative cancellation
 * - Generic return types for type-safe API calls
 */
class PawfectAPIRequest {
  private baseUrl: string;
  private authorization: Authorization;
  private refreshPromise: Promise<boolean> | null = null;
  private requestQueue: Promise<unknown> = Promise.resolve();
  private requestInterceptors: RequestInterceptor[] = [];
  private responseInterceptors: ResponseInterceptor[] = [];

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
    this.authorization = {
      access_token: '',
    };
  }

  /** Stores the bearer token used for authenticated requests. */
  setToken(token: string): void {
    this.authorization.access_token = token;
  }

  /** Removes the stored bearer token, effectively logging the client out. */
  clearToken(): void {
    this.authorization.access_token = '';
  }

  /** Returns the current bearer token, or an empty string if none is set. */
  getToken(): string {
    return this.authorization.access_token;
  }

  /**
   * Registers a request interceptor that runs before every fetch call.
   * Interceptors execute in the order they are added and can mutate request options
   * (e.g. inject custom headers, attach analytics metadata).
   */
  addRequestInterceptor(interceptor: RequestInterceptor): void {
    this.requestInterceptors.push(interceptor);
  }

  /**
   * Registers a response interceptor that runs after a successful response is parsed.
   * Interceptors execute in the order they are added and can transform or validate
   * the response body before it reaches the caller.
   */
  addResponseInterceptor(interceptor: ResponseInterceptor): void {
    this.responseInterceptors.push(interceptor);
  }

  /**
   * Enqueues an async operation onto the serial request queue.
   *
   * Every API call (GET, POST, PUT, DELETE) passes through this method so that
   * only one request is in-flight at a time. This prevents race conditions such as:
   * - Two writes to the same resource interleaving and producing inconsistent state
   * - A read returning stale data because a prior write hasn't completed yet
   * - Multiple 401 responses triggering redundant token refreshes
   *
   * Each queued operation waits for the previous one to settle (resolve or reject)
   * before starting — failures in one request do not block subsequent ones.
   *
   * @template T - The return type of the queued operation.
   * @param operation - An async function to execute when its turn arrives.
   * @returns The resolved value of the operation.
   */
  private enqueue<T>(operation: () => Promise<T>): Promise<T> {
    const result = this.requestQueue.then(operation, operation);
    // Update the queue tail. Catch so a rejected request doesn't break the chain.
    this.requestQueue = result.then(
      () => {},
      () => {},
    );
    return result;
  }

  /**
   * Attempts to obtain a new access token by calling the refresh-token endpoint.
   *
   * Uses a shared promise (`refreshPromise`) to coalesce concurrent refresh attempts.
   * When multiple requests receive a 401 at the same time, only the first one
   * actually calls the refresh endpoint — all others await the same promise and
   * then retry with the newly obtained token, avoiding redundant refresh calls
   * and token-overwrite race conditions.
   *
   * @returns `true` if a new token was obtained and stored, `false` otherwise.
   */
  private handleRefreshToken = async (): Promise<boolean> => {
    // If a refresh is already in flight, piggyback on the existing promise
    if (this.refreshPromise) {
      return this.refreshPromise;
    }

    this.refreshPromise = this.executeRefreshToken();

    try {
      return await this.refreshPromise;
    } finally {
      this.refreshPromise = null;
    }
  };

  /**
   * Performs the actual refresh-token network call. Separated from
   * {@link handleRefreshToken} so the coalescing logic stays clean.
   */
  private executeRefreshToken = async (): Promise<boolean> => {
    try {
      const response = await this.makeRequest<{access_token: string}>(
        'refreshtoken',
        {method: 'GET'},
        {},
        false,
      );

      if (response.access_token) {
        this.setToken(response.access_token);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  /**
   * Executes a single HTTP request against the API.
   *
   * Responsibilities:
   * - Builds the full endpoint URL with optional query parameters
   * - Attaches JSON content-type and bearer token headers when appropriate
   * - Runs all registered request interceptors before sending
   * - Detects network-level failures and wraps them in {@link NetworkError}
   * - On a 401, triggers a one-time token refresh and retries the request
   * - Throws {@link ApiError} for any other non-OK HTTP status
   *
   * @template T - The expected shape of the parsed JSON response body.
   * @param url - Path segment appended to the base URL.
   * @param options - Standard `RequestInit` options (method, body, etc.).
   * @param params - Key-value pairs serialized as URL query parameters.
   * @param isAuth - Whether to attach the bearer token to this request.
   * @param signal - Optional `AbortSignal` for cooperative cancellation.
   * @param isRetryAfterRefresh - Internal flag to prevent infinite 401 refresh loops.
   * @returns The parsed JSON response body typed as `T`.
   */
  private makeRequest = async <T = unknown>(
    url: string = '',
    options: RequestInit = {},
    params: Record<string, string> = {},
    isAuth: boolean = true,
    signal?: AbortSignal,
    isRetryAfterRefresh: boolean = false,
  ): Promise<T> => {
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
      ...restOptions,
      method,
      headers,
      ...(method !== 'GET' && body ? {body: JSON.stringify(body)} : {}),
      ...(signal ? {signal} : {}),
    };

    for (const interceptor of this.requestInterceptors) {
      clientOptions = await interceptor(clientOptions);
    }

    let response: Response;
    try {
      response = await fetch(endpoint, clientOptions);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        throw error;
      }
      throw new NetworkError(
        error instanceof Error ? error.message : 'Network request failed',
      );
    }

    if (!response.ok) {
      if (response.status === 401 && isAuth && !isRetryAfterRefresh) {
        const refreshSuccess = await this.handleRefreshToken();
        if (refreshSuccess) {
          // Retry the original request with new token
          return this.makeRequest<T>(
            url,
            options,
            params,
            isAuth,
            signal,
            true,
          );
        }
      }

      throw new ApiError(
        response.status,
        `HTTP error! status: ${response.status}`,
      );
    }

    return response.json() as Promise<T>;
  };

  /**
   * Determines whether a failed request should be retried.
   *
   * Retryable conditions:
   * - {@link NetworkError} (connection lost, DNS failure, etc.)
   * - {@link ApiError} with status 408, 429, 500, 502, 503, or 504
   *
   * Non-retryable:
   * - Aborted requests (`AbortError`)
   * - Client errors (4xx other than 408/429)
   */
  private isRetryAbleError = (error: unknown): boolean => {
    const retryableStatusCodes = [408, 429, 500, 502, 503, 504];
    if (error instanceof DOMException && error.name === 'AbortError') {
      return false;
    }
    if (error instanceof NetworkError) {
      return true;
    }
    if (
      error instanceof ApiError &&
      retryableStatusCodes.includes(error.statusCode)
    ) {
      return true;
    }
    return false;
  };
  /**
   * Returns a promise that resolves after the given delay, respecting abort signals.
   *
   * If the signal is already aborted when called, rejects immediately.
   * If the signal fires during the wait, the internal timer is cleared and the
   * promise rejects with an `AbortError` so the retry loop can bail out.
   *
   * @param delayDurationInMillseconds - How long to wait before resolving.
   * @param signal - Optional abort signal that can short-circuit the delay.
   */
  private blockAndWait = (
    delayDurationInMillseconds: number,
    signal?: AbortSignal,
  ) => {
    return new Promise<void>((resolve, reject) => {
      if (signal?.aborted) {
        reject(new DOMException('The operation was aborted.', 'AbortError'));
        return;
      }

      const internalTimeout = setTimeout(() => {
        signal?.removeEventListener('abort', handleSignalAbort);
        resolve();
      }, delayDurationInMillseconds);

      function handleSignalAbort() {
        clearTimeout(internalTimeout);
        reject(new DOMException('The operation was aborted.', 'AbortError'));
      }

      signal?.addEventListener('abort', handleSignalAbort);
    });
  };

  /**
   * Wraps {@link makeRequest} with automatic retry logic using exponential backoff.
   *
   * Attempts the request up to 8 times (1 initial + 7 retries) with increasing
   * delays: 200ms → 700ms → 1s → 2s → 4s → 8s → 16s, each with ±20% jitter
   * to avoid thundering-herd problems.
   *
   * Only retryable errors (as determined by {@link isRetryAbleError}) trigger a
   * retry; all other errors are rethrown immediately.
   *
   * Response interceptors are applied after each successful response.
   *
   * @template T - The expected shape of the parsed JSON response body.
   * @param config - Full request configuration including URL, options, and signal.
   * @returns The interceptor-processed response body typed as `T`.
   */
  private async makeRequestWithRetry<T = unknown>(
    config: RequestConfig,
  ): Promise<T> {
    const backoffDurations = [200, 700, 1000, 2000, 4000, 8000, 16000];
    const {url, options, params, isAuth, signal} = config;
    let lastError: unknown;

    for (let i = 0; i <= backoffDurations.length; i++) {
      try {
        const response = await this.makeRequest<T>(
          url,
          options,
          params,
          isAuth,
          signal,
        );
        let processedResponse: unknown = response;
        for (const interceptor of this.responseInterceptors) {
          processedResponse = await interceptor(processedResponse);
        }

        return processedResponse as T;
      } catch (error) {
        lastError = error;
        const retryDelay = backoffDurations[i];
        if (retryDelay === undefined || !this.isRetryAbleError(error)) {
          throw error;
        }

        await this.blockAndWait(this.applyJitter(retryDelay), signal);
      }
    }

    throw lastError;
  }

  /**
   * Applies random jitter of ±20% to a delay value to spread out concurrent retries
   * and reduce the chance of synchronized bursts (thundering herd).
   *
   * @param value - The base delay in milliseconds.
   * @returns The jittered delay, floored to a whole millisecond.
   */
  private applyJitter(value: number) {
    // Generate a +/- 20% jitter from the original value.
    const percentJitter = Math.random() * 0.4 - 0.2;
    return Math.floor(value * (1 + percentJitter));
  }

  /**
   * Sends a GET request.
   *
   * @template T - Expected response body type.
   * @param url - Path segment appended to the base URL.
   * @param params - Key-value pairs serialized as query parameters.
   * @param isAuth - Whether to include the bearer token.
   * @param signal - Optional abort signal for cancellation.
   * @returns The parsed response body.
   *
   * @example
   * ```ts
   * const users = await client.get<User[]>('users', { page: '1' }, true);
   * ```
   */
  get = async <T = unknown>(
    url: string,
    params: Record<string, string> = {},
    isAuth: boolean,
    signal?: AbortSignal,
  ): Promise<T> => {
    const config: RequestConfig = {
      url,
      options: {method: 'GET'},
      params,
      isAuth,
      signal,
    };
    return this.enqueue(() => this.makeRequestWithRetry<T>(config));
  };

  /**
   * Sends a POST request with a JSON body.
   *
   * @template T - Expected response body type.
   * @param url - Path segment appended to the base URL.
   * @param body - The request payload, serialized to JSON automatically.
   * @param isAuth - Whether to include the bearer token (default: `true`).
   * @param signal - Optional abort signal for cancellation.
   * @returns The parsed response body.
   *
   * @example
   * ```ts
   * const created = await client.post<User>('users', { name: 'Ada' });
   * ```
   */
  post = async <T = unknown>(
    url: string,
    body: unknown,
    isAuth = true,
    signal?: AbortSignal,
  ): Promise<T> => {
    const config: RequestConfig = {
      url,
      options: {method: 'POST', body: body as BodyInit_},
      isAuth,
      signal,
    };
    return this.enqueue(() => this.makeRequestWithRetry<T>(config));
  };

  /**
   * Sends a DELETE request with an optional JSON body.
   *
   * @template T - Expected response body type.
   * @param url - Path segment appended to the base URL.
   * @param body - Optional request payload.
   * @param isAuth - Whether to include the bearer token (default: `true`).
   * @param signal - Optional abort signal for cancellation.
   * @returns The parsed response body.
   *
   * @example
   * ```ts
   * await client.delete<void>('users/123');
   * ```
   */
  delete = async <T = unknown>(
    url: string,
    body?: unknown,
    isAuth = true,
    signal?: AbortSignal,
  ): Promise<T> => {
    const config: RequestConfig = {
      url,
      options: {method: 'DELETE', ...(body ? {body: body as BodyInit_} : {})},
      isAuth,
      signal,
    };
    return this.enqueue(() => this.makeRequestWithRetry<T>(config));
  };

  /**
   * Sends a PUT request with a JSON body.
   *
   * @template T - Expected response body type.
   * @param url - Path segment appended to the base URL.
   * @param body - The request payload, serialized to JSON automatically.
   * @param isAuth - Whether to include the bearer token (default: `true`).
   * @param signal - Optional abort signal for cancellation.
   * @returns The parsed response body.
   *
   * @example
   * ```ts
   * const updated = await client.put<User>('users/123', { name: 'Grace' });
   * ```
   */
  put = async <T = unknown>(
    url: string,
    body: unknown,
    isAuth = true,
    signal?: AbortSignal,
  ): Promise<T> => {
    const config: RequestConfig = {
      url,
      options: {method: 'PUT', body: body as BodyInit_},
      isAuth,
      signal,
    };
    return this.enqueue(() => this.makeRequestWithRetry<T>(config));
  };
}

/**
 * Factory function that creates a new {@link PawfectAPIRequest} instance.
 *
 * @param baseUrl - The root URL of the API (trailing slashes are stripped).
 * @returns A configured API client ready for use.
 *
 * @example
 * ```ts
 * const client = createAPIClient('https://api.example.com');
 * client.setToken(jwt);
 * const data = await client.get<Pet[]>('pets', {}, true);
 * ```
 */
export const createAPIClient = (baseUrl: string): PawfectAPIRequest => {
  return new PawfectAPIRequest(baseUrl);
};
