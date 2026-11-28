function playNotebookIntro() {
  const intro = document.getElementById('notebook-intro');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const sessionKey = 'cinesigil-notebook-intro-played';

  function shouldPlay() {
    if (motion.matches || typeof intro.showModal !== 'function') return false;
    if (getComputedStyle(intro).getPropertyValue('--notebook-intro-ready').trim() !== '1') return false;
    try {
      if (sessionStorage.getItem(sessionKey)) return false;
      sessionStorage.setItem(sessionKey, '1');
      return true;
    } catch {
      return false;
    }
  }

  if (!shouldPlay()) {
    intro.remove();
    return;
  }

  const curtain = intro.querySelector('.notebook-intro__curtain--right');
  const mascot = intro.querySelector('img');
  const close = () => intro.close();
  intro.addEventListener('close', () => {
    clearTimeout(timeout);
    window.removeEventListener('pagehide', close);
    intro.remove();
  }, { once: true });
  curtain.addEventListener('animationend', close, { once: true });
  window.addEventListener('pagehide', close, { once: true });
  const timeout = setTimeout(close, 1700);

  mascot.src = mascot.dataset.src;
  intro.showModal();
}

hexo.extend.filter.register('after_render:html', (html, locals) => {
  if (locals?.path !== 'index.html') return html;

  const css = hexo.config.root + 'css/notebook-intro.css';
  const mascot = hexo.config.root + 'images/curtain-mascot.webp';
  const stage = `
    <dialog id="notebook-intro" aria-label="博客开场">
      <div class="notebook-intro__curtain notebook-intro__curtain--left" aria-hidden="true"></div>
      <div class="notebook-intro__curtain notebook-intro__curtain--right" aria-hidden="true"></div>
      <div class="notebook-intro__scene" aria-hidden="true">
        <div class="notebook-intro__seal">
          <div class="notebook-intro__mascot">
            <span class="notebook-intro__cord"></span>
            <img data-src="${mascot}" width="400" height="400" alt="">
          </div>
        </div>
        <span class="notebook-intro__title">TheCineSigil</span>
      </div>
      <form class="notebook-intro__actions" method="dialog">
        <button type="submit">跳过动画</button>
      </form>
    </dialog>
    <script>(${playNotebookIntro.toString()})();</script>`;
  return html
    .replace('</head>', `<link rel="stylesheet" href="${css}"></head>`)
    .replace(/<body\b[^>]*>/, tag => tag + stage);
});
