import { API_URL } from './config.js';

/**
 * Exercise 10.3 — the real API client.
 *
 * Mirror mockApi.js function for function, then change ONE import line in
 * hooks/useTasks.js and delete the mock. If that swap needs edits anywhere
 * else, a component imported the API directly — fix that instead.
 */

/**
 * Exercise 10.3 — the shared fetch wrapper. Every call goes through here so
 * that headers, the error envelope, and (at 11.4) expiry are handled once.
 */
async function request(path, options = {}) {
  // TODO 10.3: fetch `${API_URL}${path}`, send Content-Type: application/json,
  //            unwrap the error envelope { error: { code, message } } into a
  //            thrown Error, and return null for a 204 (no body to parse).
  // TODO 11.4: attach Authorization: Bearer <token> when there is one, and on
  //            any 401 clear the token and send the user to /login.
  throw new Error('Exercise 10.3 not implemented');
}

// TODO 10.3: getTasks, createTask, updateTask, moveTask, deleteTask
// TODO 11.2: register, login, getMe
// TODO 14.1: getTags, createTag, deleteTag, setTaskTags

export { request };
