const verifierKey = 'cinesigil-comment-pkce';
const tokenKey = 'cinesigil-comment-admin';
const signIn = document.querySelector('#sign-in');
const moderator = document.querySelector('#moderator');
const notice = document.querySelector('#status');
const comments = document.querySelector('#comments');
const filter = document.querySelector('#filter');
const previousPage = document.querySelector('#prev');
const nextPage = document.querySelector('#next');
let config;
let page = 1;
let more = false;

function base64url(bytes) {
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function loggedOut(message) {
  sessionStorage.removeItem(tokenKey);
  moderator.hidden = true;
  comments.replaceChildren();
  signIn.hidden = false;
  signIn.disabled = false;
  notice.textContent = message;
}

async function adminRequest(url, options = {}) {
  const token = sessionStorage.getItem(tokenKey);
  const response = await fetch(url, {
    ...options,
    headers: { Authorization: `Bearer ${token}`, ...options.headers },
    cache: 'no-store',
    signal: AbortSignal.timeout(15000)
  });
  const result = await response.json();
  if (response.status === 401 || response.status === 403) loggedOut(result.error || '请重新登录。');
  if (!response.ok) throw Error(result.error || '请求失败。');
  return result;
}

function renderComment(row) {
  const article = document.createElement('article');
  const header = document.createElement('header');
  const name = document.createElement('strong');
  const time = document.createElement('time');
  const link = document.createElement('a');
  const body = document.createElement('p');
  const actions = document.createElement('div');

  name.textContent = row.nickname;
  time.dateTime = row.created_at;
  time.textContent = new Intl.DateTimeFormat('zh-CN', {
    dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Shanghai'
  }).format(new Date(row.created_at));
  link.textContent = '查看文章';
  link.href = /^\/notes\/[\w%.-]+\/$/.test(row.post_path) ? row.post_path + '#post-comment' : '/archives/';
  body.textContent = row.body;
  header.append(name, time, link);
  actions.className = 'toolbar';

  for (const [status, label] of [['approved', '通过'], ['hidden', '下架']]) {
    if (row.status === status) continue;
    const button = document.createElement('button');
    button.textContent = label;
    button.className = status === 'approved' ? 'approve' : '';
    button.addEventListener('click', async () => {
      actions.querySelectorAll('button').forEach(item => { item.disabled = true; });
      try {
        await adminRequest(config.endpoint, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: row.id, previous: row.status, status })
        });
        await loadComments();
        notice.textContent = status === 'approved' ? '评论已通过并公开。' : '评论已下架。';
      } catch (error) {
        notice.textContent = error.message;
        actions.querySelectorAll('button').forEach(item => { item.disabled = false; });
      }
    });
    actions.append(button);
  }
  article.append(header, body, actions);
  return article;
}

let listRequest = 0;
async function loadComments() {
  const current = ++listRequest;
  const url = new URL(config.endpoint);
  url.searchParams.set('status', filter.value);
  url.searchParams.set('page', page);
  notice.textContent = '正在加载评论…';
  previousPage.disabled = nextPage.disabled = true;
  const result = await adminRequest(url);
  if (current !== listRequest || !sessionStorage.getItem(tokenKey)) return;
  if (!result.comments.length && page > 1) {
    page -= 1;
    return loadComments();
  }

  comments.replaceChildren(...result.comments.map(renderComment));
  more = result.more;
  document.querySelector('#page-number').textContent = `第 ${page} 页`;
  moderator.hidden = false;
  signIn.hidden = true;
  previousPage.disabled = page <= 1;
  nextPage.disabled = !more;
  notice.textContent = result.comments.length ? '' : '此状态暂无评论。';
}

async function authRequest(path, options) {
  return fetch(new URL(path, config.project), {
    ...options,
    headers: { apikey: config.key, ...options.headers },
    cache: 'no-store',
    signal: AbortSignal.timeout(15000)
  });
}

signIn.addEventListener('click', async () => {
  signIn.disabled = true;
  try {
    const verifier = base64url(crypto.getRandomValues(new Uint8Array(48)));
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
    sessionStorage.setItem(verifierKey, verifier);
    const url = new URL('/auth/v1/authorize', config.project);
    url.search = new URLSearchParams({
      provider: 'github',
      redirect_to: location.origin + location.pathname,
      code_challenge: base64url(new Uint8Array(digest)),
      code_challenge_method: 's256'
    }).toString();
    location.assign(url);
  } catch {
    signIn.disabled = false;
    notice.textContent = '无法发起登录，请重试。';
  }
});

document.querySelector('#sign-out').addEventListener('click', async () => {
  const token = sessionStorage.getItem(tokenKey);
  ++listRequest;
  loggedOut('已退出登录。');
  if (token) await authRequest('/auth/v1/logout?scope=local', {
    method: 'POST', headers: { Authorization: `Bearer ${token}` }
  }).catch(() => {});
});

function loadOrReport() {
  loadComments().catch(error => { notice.textContent = error.message; });
}
filter.addEventListener('change', () => { page = 1; loadOrReport(); });
document.querySelector('#refresh').addEventListener('click', loadOrReport);
previousPage.addEventListener('click', () => { if (page > 1) { page -= 1; loadOrReport(); } });
nextPage.addEventListener('click', () => { if (more) { page += 1; loadOrReport(); } });

async function start() {
  const incoming = new URL(location.href);
  const code = incoming.searchParams.get('code');
  const loginError = incoming.searchParams.has('error');
  if (incoming.search || incoming.hash) history.replaceState(null, '', incoming.pathname);

  const response = await fetch('/admin/comments/config.json', { cache: 'no-store' });
  if (!response.ok) {
    notice.textContent = '评论管理尚未配置。';
    return;
  }
  config = await response.json();
  signIn.disabled = false;
  if (loginError) return loggedOut('GitHub 登录未完成，请重试。');
  if (code) {
    const verifier = sessionStorage.getItem(verifierKey);
    sessionStorage.removeItem(verifierKey);
    if (!verifier) return loggedOut('登录请求已失效，请重新登录。');
    const exchange = await authRequest('/auth/v1/token?grant_type=pkce', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ auth_code: code, code_verifier: verifier })
    });
    const result = await exchange.json();
    if (!exchange.ok || !result.access_token) return loggedOut('登录未完成，请重新登录。');
    sessionStorage.setItem(tokenKey, result.access_token);
  }
  if (sessionStorage.getItem(tokenKey)) loadOrReport();
  else notice.textContent = '请用站长的 GitHub 账号登录。';
}

start().catch(() => { notice.textContent = '无法加载评论管理，请稍后重试。'; });
