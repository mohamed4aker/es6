
const stateContainer = document.getElementById('state-container');
const postsGrid      = document.getElementById('posts-grid');
const statusBar      = document.getElementById('status-bar');


function showState(html) {
  stateContainer.innerHTML = html;
  stateContainer.classList.remove('d-none');
  postsGrid.innerHTML = '';
}

function hideState() {
  stateContainer.classList.add('d-none');
  stateContainer.innerHTML = '';
}

/**
 * @param {string} text
 * @param {string} query
 */
function highlight(text, query) {
  if (!query) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text.replace(new RegExp(`(${escaped})`, 'gi'), '<mark>$1</mark>');
}

/**
 * @param {Array} users
 */
export function renderUserOptions(users) {
  const select = document.getElementById('user-select');
  select.querySelectorAll('option:not(:first-child)').forEach(o => o.remove());

  users.forEach(user => {
    const opt = document.createElement('option');
    opt.value = user.id;
    opt.textContent = `${user.name} (@${user.username})`;
    select.appendChild(opt);
  });
}

export function showSpinner() {
  showState(`
    <div class="spinner-border" role="status" aria-label="Loading…"></div>
    <p class="spinner-label">FETCHING POSTS…</p>
  `);
  setStatus('Loading…');
}

export function hideSpinner() {
  stateContainer.classList.add('d-none');
}

/**
 * @param {Error|string} err
 */
export function showError(err) {
  const msg = err instanceof Error ? err.message : String(err);
  showState(`
    <div class="alert alert-danger alert-custom d-inline-flex" role="alert">
      <i class="bi bi-exclamation-triangle-fill"></i>
      <span><strong>Error:</strong> ${msg}</span>
    </div>
  `);
  setStatus('Failed to load posts.');
}

/**
 * @param {string} query
 */
export function showEmpty(query) {
  const msg = query
    ? `No posts match <strong>"${query}"</strong>.`
    : 'This user has no posts.';

  showState(`
    <div class="empty-state">
      <i class="bi bi-inbox"></i>
      <p>${msg}</p>
    </div>
  `);
}

/**
 * @param {Array}  posts
 * @param {string} query
 */
export function renderPosts(posts, query = '') {
  hideState();
  postsGrid.innerHTML = '';

  posts.forEach(post => {
    const col  = document.createElement('div');
    col.className = 'col';

    const hlTitle = highlight(post.title, query);
    const hlBody  = highlight(post.body,  query);

    col.innerHTML = `
      <div class="post-card">
        <p class="post-id">POST #${post.id}</p>
        <h2 class="post-title">${hlTitle}</h2>
        <p class="post-body">${hlBody}</p>
      </div>
    `;
    postsGrid.appendChild(col);
  });
}

/**
 * @param {string} text
 */
export function setStatus(text) {
  statusBar.textContent = text;
}

export function clearPosts() {
  postsGrid.innerHTML = '';
  hideState();
}
