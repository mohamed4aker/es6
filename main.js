import { fetchUsers, fetchPostsByUser } from './api.js';
import {
  renderUserOptions,
  showSpinner,
  hideSpinner,
  showError,
  showEmpty,
  renderPosts,
  setStatus,
  clearPosts,
} from './ui.js';
import { filterPosts } from './filter.js';


let allPosts   = [];  
let currentUid = null; 

const userSelect  = document.getElementById('user-select');
const searchInput = document.getElementById('search-input');
const reloadBtn   = document.getElementById('reload-btn');

function applyFilter() {
  const query    = searchInput.value;
  const filtered = filterPosts(allPosts, query);

  if (filtered.length === 0) {
    showEmpty(query.trim());
  } else {
    renderPosts(filtered, query.trim());
    setStatus(`Showing ${filtered.length} of ${allPosts.length} posts.`);
  }
}

/**
 @param {string|number} userId
 */

function loadPosts(userId) {
  currentUid = userId;
  allPosts   = [];
  searchInput.value    = '';
  searchInput.disabled = true;

  showSpinner();

  fetchPostsByUser(userId)
    .then(posts => {
      allPosts = posts;

      if (posts.length === 0) {
        showEmpty('');
        setStatus('No posts for this user.');
      } else {
        renderPosts(posts);
        setStatus(`${posts.length} posts loaded.`);
        searchInput.disabled = false;
        searchInput.focus();
      }
    })
    .catch(err => {
      showError(err);
    })
    .finally(() => {
      hideSpinner();
    });
}


fetchUsers()
  .then(users => {
    renderUserOptions(users);
    setStatus('Users loaded. Select one to see their posts.');
  })
  .catch(err => {
    showError(err);
  });


userSelect.addEventListener('change', () => {
  const uid = userSelect.value;
  if (!uid) {
    clearPosts();
    searchInput.disabled = true;
    searchInput.value    = '';
    setStatus('Select a user to load their posts.');
    return;
  }
  loadPosts(uid);
});

searchInput.addEventListener('input', applyFilter);

reloadBtn.addEventListener('click', () => {
  if (currentUid) {
    loadPosts(currentUid);
  }
});
