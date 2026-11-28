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

function updateNotebookUptime() {
  const output = document.getElementById('notebook-uptime');
  if (!output) return;
  const minutes = Math.floor(Math.max(0, Date.now() - Date.parse(output.dateTime)) / 60000);
  if (!Number.isFinite(minutes)) return;
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor(minutes / 60) % 24;
  output.textContent = `${days} 天 ${hours} 小时 ${minutes % 60} 分`;
}

updateNotebookUptime();
document.addEventListener('pjax:complete', updateNotebookUptime);
setInterval(updateNotebookUptime, 60000);

const loopControl = document.querySelector('[data-music-loop]');
if (loopControl) {
  const player = loopControl.closest('.music-track').querySelector('audio');
  loopControl.checked = player.loop;
  loopControl.addEventListener('change', () => { player.loop = loopControl.checked; });
}
