var API_BASE = window.location.origin;

function getToken() { return localStorage.getItem('piedraycarbon_token'); }
function setToken(t) { if (t) localStorage.setItem('piedraycarbon_token', t); else localStorage.removeItem('piedraycarbon_token'); }

function apiFetch(method, path, body) {
  var opts = {
    method: method,
    headers: { 'Content-Type': 'application/json' },
  };
  if (body) opts.body = JSON.stringify(body);
  var token = getToken();
  if (token) opts.headers['Authorization'] = 'Bearer ' + token;
  return fetch(API_BASE + path, opts).then(function (r) {
    if (!r.ok) return Promise.reject(new Error(r.status));
    return r.json();
  });
}
