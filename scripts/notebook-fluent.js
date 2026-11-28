const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => entities[char]);

hexo.extend.filter.register('after_render:html', (html, locals) => {
  const index = locals?.path === 'fluent-python/index.html';
  if (!index && !locals?.page?.obsidian_revision) return html;

  const posts = locals.site.posts.toArray().filter(post => post.obsidian_revision)
    .sort((a, b) => a.obsidian_order - b.obsidian_order);
  if (index) {
    const items = posts.map(post => `<li><a href="/${escape(post.path.replace(/index\.html$/, ''))}">${escape(post.title)}</a></li>`).join('');
    return html.replace('<!-- fluent-series-index -->', () => `<p>已发布 ${posts.length} 篇。</p><ol class="fluent-series-index">${items}</ol>`);
  }

  const routes = new Set(posts.map(post => '/' + post.path.replace(/index\.html$/, '')));
  const pokemon = locals.site.data.fluent_pokemon || {};
  return html.replace('</head>', '<link rel="stylesheet" href="/css/notebook-fluent.css?v=2"></head>')
    .replace(/(<nav class="fluent-evolution"[^>]*>[\s\S]*?<ol>)([\s\S]*?)(<\/ol><\/nav>)/, (_, start, chain, end) => {
      const items = chain.replace(/<li>([^<]+)<\/li>/g, (item, label) => {
        const id = pokemon[label.split(/[（(]/)[0].trim()];
        if (!Number.isInteger(id) || id < 1) return item;
        return `<li><img class="no-lightbox fluent-evolution-art" src="/images/fluent-pokemon/${id}.webp" alt="" width="64" height="64" decoding="async" loading="lazy"><span>${label}</span></li>`;
      });
      return start + items + end;
    })
    .replace(/<a href="\/fluent-python\/" data-fluent-target="([^"]+)">([\s\S]*?)<\/a>/g, (_, target, label) => {
      if (routes.has(target.split('#')[0])) return `<a href="${target}">${label}</a>`;
      return `<span class="fluent-pending" title="这篇尚未发布">${label}</span>`;
    });
});
