
const BASE = 'https://jsonplaceholder.typicode.com';

/**
@param {string} url
@returns {Promise<any>}
**/

function apiFetch(url) {
  return fetch(url)
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status} — ${res.statusText}`);
      return res.json();
    });
}

/**
 * Fetch all users.
 * @returns {Promise<Array>}
 */
export function fetchUsers() {
  return apiFetch(`${BASE}/users`);
}

/**
 * Fetch posts for a specific userId.
 * @param {number|string} userId
 * @returns {Promise<Array>}
 */
export function fetchPostsByUser(userId) {
  return apiFetch(`${BASE}/posts?userId=${userId}`);
}
