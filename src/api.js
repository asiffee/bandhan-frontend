// Online backend address comes from Cloudflare's VITE_API_URL setting.
// On your own computer it stays empty, so localhost keeps working as before.
const API_ROOT = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const BASE = `${API_ROOT}/api`;

// Pictures are saved as /uploads/..., so point them at the backend too.
function fixUrl(u) {
  return u && u.startsWith('/') ? `${API_ROOT}${u}` : u;
}
function fixImages(data) {
  const fix = (item) => {
    if (!item || typeof item !== 'object') return item;
    const out = { ...item };
    if ('image_url' in out) out.image_url = fixUrl(out.image_url);
    if ('photo_url' in out) out.photo_url = fixUrl(out.photo_url);
    // A rishta profile's pictures (up to 3) as a ready-to-use list in out.photos.
    if ('photo_url' in out || 'photo_urls' in out) {
      let list = null;
      try { list = JSON.parse(out.photo_urls || 'null'); } catch { list = null; }
      if (!Array.isArray(list)) list = out.photo_url ? [out.photo_url] : [];
      out.photos = list.filter(Boolean).map(fixUrl);
    }
    return out;
  };
  return Array.isArray(data) ? data.map(fix) : fix(data);
}

function authHeaders() {
  let token = null;
  try { token = localStorage.getItem('bandhan_token'); } catch { /* ignore */ }
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function handle(res) {
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && authHeaders().Authorization) {
    // Session ended (logged out, rejected or deleted): go back to the login page.
    try { localStorage.removeItem('bandhan_token'); localStorage.removeItem('bandhan_user'); } catch { /* ignore */ }
    window.location.href = '/login';
  }
  if (!res.ok) {
    const err = new Error(data.error || 'Something went wrong.');
    err.code = data.code;
    err.status = res.status;
    throw err;
  }
  return data;
}

function get(path) {
  return fetch(`${BASE}${path}`, { headers: authHeaders() }).then(handle).then(fixImages);
}
function send(method, path, body) {
  const isForm = body instanceof FormData;
  return fetch(`${BASE}${path}`, {
    method,
    headers: isForm ? authHeaders() : { 'Content-Type': 'application/json', ...authHeaders() },
    body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
  }).then(handle);
}

export const api = {
  // login & registration
  login: (username, password, trusted) => send('POST', '/auth/login', { username, password, trusted }),
  loginVerify: (ticket, code, remember) => send('POST', '/auth/login/verify', { ticket, code, remember }),

  // Admin two-step login (phone app codes)
  twofaStatus: () => get('/auth/2fa/status'),
  twofaSetup: (password) => send('POST', '/auth/2fa/setup', { password }),
  twofaEnable: (code, remember) => send('POST', '/auth/2fa/enable', { code, remember }),
  twofaBackupCodes: (code) => send('POST', '/auth/2fa/backup-codes', { code }),
  twofaForgetDevices: (keep_this) => send('POST', '/auth/2fa/forget-devices', { keep_this }),
  twofaDisable: (password, code) => send('POST', '/auth/2fa/disable', { password, code }),
  registerMatchmaker: (payload) => send('POST', '/auth/register', payload),
  registerMember: (formData) => send('POST', '/auth/register-member', formData),
  changePassword: (current_password, new_password) => send('POST', '/auth/change-password', { current_password, new_password }),

  // home page posts
  getPosts: () => get('/posts'),
  createPost: (formData) => send('POST', '/posts', formData),
  deletePost: (id) => send('DELETE', `/posts/${id}`),

  // profiles (Admin & Matchmaker)
  getProfiles: () => get('/profiles'),
  createProfile: (formData) => send('POST', '/profiles', formData),
  updateProfile: (id, formData) => send('PUT', `/profiles/${id}`, formData),
  deleteProfile: (id) => send('DELETE', `/profiles/${id}`),

  // member
  getMyProfile: () => get('/member/me'),
  updateMyProfile: (formData) => send('PUT', '/member/me', formData),
  search: (q) => get(`/search?${new URLSearchParams(q)}`),
  browse: (q) => get(`/member/browse?${new URLSearchParams(q)}`),
  sendInterest: (profileId) => send('POST', `/member/interest/${profileId}`, {}),
  getMyProposals: () => get('/member/proposals'),
  respondProposal: (id, action) => send('POST', `/member/proposals/${id}/respond`, { action }),

  // rishta requests & suggestions (Admin & Matchmaker)
  getProposals: () => get('/proposals'),
  getMatches: (profileId) => get(`/proposals/matches/${profileId}`),
  suggest: (from_profile, to_profile, note) => send('POST', '/proposals/suggest', { from_profile, to_profile, note }),
  setProposalStatus: (id, status) => send('POST', `/proposals/${id}/status`, { status }),
  deleteProposal: (id) => send('DELETE', `/proposals/${id}`),

  // matchmaker's own details (only they and the Admin see them)
  getMyDetails: () => get('/matchmaker/me'),
  saveMyDetails: (formData) => send('PUT', '/matchmaker/me', formData),
  getMatchmakers: () => get('/matchmaker/all'),

  // admin
  getStats: () => get('/admin/stats'),
  getUsers: () => get('/admin/users'),
  getMatchmakerStats: () => get('/admin/matchmakers'),
  setUserStatus: (id, status) => send('POST', `/admin/users/${id}/status`, { status }),
  deleteUser: (id) => send('DELETE', `/admin/users/${id}`),
  setProfileStatus: (id, status) => send('POST', `/admin/profiles/${id}/status`, { status }),

  // people who subscribe for website news (name + mobile)
  subscribe: (name, phone) => send('POST', '/subscribers', { name, phone }),
  getSubscribers: () => get('/subscribers'),
  deleteSubscriber: (id) => send('DELETE', `/subscribers/${id}`),

  // Contact page details (anyone can read, only Admin can change)
  getContact: () => get('/settings/contact'),
  saveContact: (payload) => send('PUT', '/settings/contact', payload),
};

// "This is my own computer" pass for the Admin's two-step login. It stays
// in this browser after logout, so the code is not asked here again.
export function getTrusted() {
  try { return localStorage.getItem('bandhan_trusted') || undefined; } catch { return undefined; }
}
export function setTrusted(token) {
  try {
    if (token) localStorage.setItem('bandhan_trusted', token);
    else localStorage.removeItem('bandhan_trusted');
  } catch { /* ignore */ }
}
