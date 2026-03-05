/**
 * @param {Array}  posts
 * @param {string} query
 * @returns {Array} 
 */
export function filterPosts(posts, query) {
  const q = query.trim().toLowerCase();
  if (!q) return posts;
  return posts.filter(p => p.title.toLowerCase().includes(q));
}