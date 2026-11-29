import {createAPIClient} from 'src/core/service/api-client';

export const clientRequest = createAPIClient('https://petquiz-one.vercel.app/');

clientRequest.addRequestInterceptor(config => {
  return config;
});

clientRequest.addResponseInterceptor(response => {
  return response;
});

// Example: GET request
async function fetchUsers() {
  try {
    const users = await clientRequest.get(
      'users',
      {page: '1', limit: '10'},
      true,
    );
  } catch (error) {}
}

// Example: POST request
async function createUser(userData: unknown) {
  try {
    const newUser = await clientRequest.post('users', userData, true);
  } catch (error) {}
}

// Example: PUT request
async function updateUser(userId: string, userData: unknown) {
  try {
    const updatedUser = await clientRequest.put(
      `users/${userId}`,
      userData,
      true,
    );
  } catch (error) {}
}

// Example: DELETE request
async function deleteUser(userId: string) {
  try {
    await clientRequest.delete(`users/${userId}`, undefined, true);
  } catch (error) {}
}

// Example: Request with abort signal
// async function fetchWithAbort() {
//   const controller = new AbortController()

//   // Cancel after 5 seconds
//   setTimeout(() => controller.abort(), 5000)

//   try {
//     const data = await clientRequest.get(
//       'slow-endpoint',
//       {},
//       true,
//       controller.signal,
//     );
//
//   } catch (error: any) {
//     if (error.name === "AbortError") {
//
//     }
//   }
// }
