const config = document.currentScript.dataset;
const container = document.querySelector('#post #post-comment .comment-wrap');

if (container) initialiseComments(container, config);

function initialiseComments(container, { endpoint, sitekey }) {
  const path = new URL(document.querySelector('link[rel="canonical"]').href).pathname;
  const listUrl = new URL(endpoint);
  listUrl.searchParams.set('path', path);
  container.insertAdjacentHTML('beforeend', `
    <form class="blog-comment-form">
      <label>昵称 <input name="nickname" required maxlength="32" autocomplete="nickname"></label>
      <label>评论 <textarea name="body" required minlength="2" maxlength="1000" rows="4"></textarea></label>
      <div class="blog-comment-challenge"></div>
      <button type="submit" disabled>提交评论</button>
      <p class="blog-comment-status" role="status">评论审核后公开显示。</p>
    </form>
    <div class="blog-comment-list" aria-live="polite"><p>正在加载评论…</p></div>`);

  const form = container.querySelector('form');
  const button = form.querySelector('button');
  const status = form.querySelector('.blog-comment-status');
  const list = container.querySelector('.blog-comment-list');
  const challenge = form.querySelector('.blog-comment-challenge');
  let widget;
  let token = '';

  const whenVisible = new IntersectionObserver(entries => {
    if (!entries.some(item => item.isIntersecting)) return;
    whenVisible.disconnect();
    loadComments();
    loadTurnstile();
  }, { rootMargin: '300px' });
  whenVisible.observe(container);

  async function loadComments() {
    try {
      const response = await fetch(listUrl, { cache: 'no-store' });
      if (!response.ok) throw new Error();
      const { comments } = await response.json();
      const fragment = document.createDocumentFragment();
      if (!comments.length) {
        const message = document.createElement('p');
        message.textContent = '暂无已公开的评论。';
        fragment.append(message);
      }

      const formatter = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'medium', timeZone: 'Asia/Shanghai' });
      for (const comment of comments) {
        const article = document.createElement('article');
        const heading = document.createElement('header');
        const name = document.createElement('strong');
        const time = document.createElement('time');
        const body = document.createElement('p');
        name.textContent = comment.nickname;
        time.dateTime = comment.created_at;
        time.textContent = formatter.format(new Date(comment.created_at));
        body.textContent = comment.body;
        heading.append(name, time);
        article.append(heading, body);
        fragment.append(article);
      }
      list.replaceChildren(fragment);
    } catch {
      list.textContent = '评论暂时无法加载，请稍后刷新。';
    }
  }

  function loadTurnstile() {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.onerror = () => { status.textContent = '验证组件加载失败，请刷新重试。'; };
    script.onload = () => {
      widget = window.turnstile.render(challenge, {
        sitekey,
        action: 'blog_comment',
        theme: 'light',
        size: 'flexible',
        'response-field': false,
        callback: value => {
          token = value;
          button.disabled = false;
          status.textContent = '评论审核后公开显示。';
        },
        'expired-callback': () => {
          token = '';
          button.disabled = true;
          status.textContent = '验证已过期，正在重新验证。';
        },
        'error-callback': () => {
          token = '';
          button.disabled = true;
          status.textContent = '验证暂未通过，请重试。';
        }
      });
    };
    document.head.append(script);
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!token) return;
    const input = Object.fromEntries(new FormData(form));
    button.disabled = true;
    status.textContent = '正在提交…';
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path, nickname: input.nickname, body: input.body, token }),
        signal: AbortSignal.timeout(25000)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || '评论提交失败。');

      form.reset();
      status.textContent = '评论已提交，审核后可见。';
      // Keep the receipt visible until the visitor starts a new draft.
      form.addEventListener('input', () => window.turnstile.reset(widget), { once: true });
    } catch (error) {
      window.turnstile.reset(widget);
      status.textContent = error.message || '提交失败，请稍后重试。';
    } finally {
      token = '';
    }
  });
}
