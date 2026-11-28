const config = document.currentScript.dataset;
const container = document.querySelector('#post-comment .comment-wrap');
const wall = document.querySelector('.guestbook-wall');
const commentLabel = wall ? '留言' : '评论';

if (container) initialiseComments(container, config);

function initialiseComments(container, { endpoint, sitekey }) {
  const path = new URL(document.querySelector('link[rel="canonical"]').href).pathname;
  const listUrl = new URL(endpoint);
  listUrl.searchParams.set('path', path);
  container.insertAdjacentHTML('beforeend', `
    <form class="blog-comment-form">
      <label>昵称 <input name="nickname" required maxlength="32" autocomplete="nickname"></label>
      <label>${commentLabel} <textarea name="body" required minlength="2" maxlength="1000" rows="4"></textarea></label>
      <div class="blog-comment-challenge"></div>
      <button type="submit" disabled>提交${commentLabel}</button>
      <p class="blog-comment-status" role="status">${commentLabel}审核后公开显示。</p>
    </form>
    <div class="blog-comment-list" aria-live="polite"><p>正在加载${commentLabel}…</p></div>`);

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
  if (wall) {
    wall.querySelector('a[href="#post-comment"]').hidden = false;
    wall.querySelector('.guestbook-state').textContent = '正在加载留言…';
  }
  whenVisible.observe(wall || container);

  async function loadComments() {
    try {
      const response = await fetch(listUrl, { cache: 'no-store' });
      if (!response.ok) throw new Error();
      const { comments } = await response.json();
      const fragment = document.createDocumentFragment();
      if (!comments.length) {
        const message = document.createElement('p');
        message.textContent = `暂无已公开的${commentLabel}。`;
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
      if (wall) showBarrage(comments);
      else if (comments.length) showRecentComment(comments[0]);
    } catch {
      list.textContent = `${commentLabel}暂时无法加载，请稍后刷新。`;
      if (wall) wall.querySelector('.guestbook-state').textContent = list.textContent;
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
          status.textContent = `${commentLabel}审核后公开显示。`;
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
      status.textContent = `${commentLabel}已提交，审核后可见。`;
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

function showBarrage(comments) {
  const stage = wall.querySelector('.guestbook-stage');
  const state = stage.querySelector('.guestbook-state');
  if (!comments.length) {
    state.textContent = '还没有公开留言，欢迎留下第一条。';
    return;
  }

  const controls = stage.querySelector('.guestbook-controls');
  const tracks = stage.querySelector('.guestbook-tracks');
  const pause = controls.querySelector('[data-barrage="pause"]');
  const fullscreen = controls.querySelector('[data-barrage="fullscreen"]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const published = comments.slice(0, 24);

  state.hidden = true;
  controls.hidden = false;

  function makeMessage(comment) {
    const item = document.createElement('p');
    item.className = 'guestbook-message';
    const name = document.createElement('strong');
    name.textContent = comment.nickname;
    const content = document.createElement('span');
    content.textContent = comment.body;
    item.append(name, content);
    return item;
  }

  function setMotion() {
    stage.classList.toggle('is-static', motion.matches);
    pause.hidden = motion.matches;
    tracks.replaceChildren();
    if (motion.matches) {
      tracks.append(...published.slice(0, 6).map(makeMessage));
      return;
    }

    let next = 0;
    for (let index = 0; index < Math.min(published.length, 3); index++) {
      const lane = document.createElement('div');
      lane.className = 'guestbook-lane';
      const render = () => {
        const item = makeMessage(published[next++ % published.length]);
        item.style.setProperty('--duration', `${11 + index * 2}s`);
        item.addEventListener('animationend', render, { once: true });
        lane.replaceChildren(item);
      };
      render();
      tracks.append(lane);
    }
  }

  setMotion();
  motion.addEventListener('change', setMotion);
  new IntersectionObserver(([entry]) => {
    stage.classList.toggle('is-visible', entry.isIntersecting);
  }).observe(stage);

  pause.addEventListener('click', () => {
    const paused = stage.classList.toggle('is-paused');
    pause.textContent = paused ? '继续弹幕' : '暂停弹幕';
    pause.setAttribute('aria-pressed', String(paused));
  });

  if (document.fullscreenEnabled && typeof stage.requestFullscreen === 'function') {
    fullscreen.hidden = false;
    fullscreen.addEventListener('click', async () => {
      try {
        if (document.fullscreenElement === stage) await document.exitFullscreen();
        else await stage.requestFullscreen();
      } catch {
        fullscreen.textContent = '无法全屏';
      }
    });
    document.addEventListener('fullscreenchange', () => {
      fullscreen.textContent = document.fullscreenElement === stage ? '退出全屏' : '全屏';
    });
  }
}

function showRecentComment(comment) {
  const preview = document.createElement('details');
  preview.className = 'recent-comment-preview';
  const summary = document.createElement('summary');
  summary.textContent = '最新评论';
  const panel = document.createElement('div');
  const name = document.createElement('strong');
  name.textContent = comment.nickname;
  const excerpt = document.createElement('p');
  excerpt.textContent = comment.body.length > 160 ? comment.body.slice(0, 160) + '…' : comment.body;
  const link = document.createElement('a');
  link.href = '#post-comment';
  link.textContent = '查看评论区';
  link.addEventListener('click', () => { preview.open = false; });
  preview.addEventListener('keydown', event => {
    if (event.key === 'Escape' && preview.open) {
      preview.open = false;
      summary.focus();
    }
  });
  panel.append(name, excerpt, link);
  preview.append(summary, panel);
  document.body.append(preview);
}
