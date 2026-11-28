if ('serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js').catch(error => {
      console.warn('离线缓存注册失败', error);
    });
  }, { once: true });
}

const hero = document.querySelector('#page-header.full_page');
if (hero) {
  const ribbon = document.createElement('div');
  ribbon.className = 'notebook-ribbon';
  ribbon.setAttribute('aria-hidden', 'true');
  hero.appendChild(ribbon);

  const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
  const colors = ['#739a83', '#b5ab7e', '#92aa93'];
  hero.addEventListener('click', event => {
    if (!motion.matches || event.target.closest('a,button,#nav,#scroll-down')) return;

    const position = hero.getBoundingClientRect();
    for (let index = 0; index < 8; index += 1) {
      const particle = document.createElement('span');
      const angle = index * Math.PI / 4;
      particle.className = 'notebook-spark';
      particle.setAttribute('aria-hidden', 'true');
      particle.style.setProperty('--x', `${event.clientX - position.left}px`);
      particle.style.setProperty('--y', `${event.clientY - position.top}px`);
      particle.style.setProperty('--dx', `${Math.cos(angle) * 31}px`);
      particle.style.setProperty('--dy', `${Math.sin(angle) * 31}px`);
      particle.style.setProperty('--spark-color', colors[index % colors.length]);
      particle.addEventListener('animationend', () => particle.remove(), { once: true });
      hero.appendChild(particle);
    }
  });
}
