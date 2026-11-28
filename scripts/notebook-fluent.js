const { navigation } = require('../tools/python-note-editorial.cjs');
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => entities[char]);
const legacyRoutes = [
  'fluent-python/index.html',
  'notes/fluent-a2d9b8b908-1/index.html',
  'notes/fluent-8ffedf248f-1/index.html'
];

hexo.extend.generator.register('python-notes-navigation', () => legacyRoutes.map(path => ({
  path,
  data: '<!doctype html><html lang="zh-CN"><meta charset="utf-8">' +
    '<title>Python 学习笔记</title><meta name="robots" content="noindex">' +
    '<meta http-equiv="refresh" content="0;url=' + navigation + '">' +
    '<body><a href="' + navigation + '">前往 Python 学习笔记</a></body></html>'
})));

function resolveNoteLinks(html, routes) {
  const wikiLink = /<a href="(?:\/fluent-python\/|\/notes\/start-here\/#python-notes)" data-fluent-target="([^"]+)">([\s\S]*?)<\/a>/g;
  const available = target => routes.has(target.split('#')[0]);
  html = html.replace(/<(p|li)>([\s\S]*?)<\/\1>/g, (block, tag, content) => {
    const links = [...content.matchAll(wikiLink)];
    if (!links.length || content.replace(wikiLink, '').replace(/[\s·、，；|]+/g, '')) return block;
    const published = links.filter(([, target]) => available(target));
    if (!published.length) return '';
    return '<' + tag + '>' + published.map(([, target, label]) => '<a href="' + target + '">' + label + '</a>').join(' · ') + '</' + tag + '>';
  });
  return html.replace(wikiLink, (_, target, label) => available(target) ? '<a href="' + target + '">' + label + '</a>' : label);
}

hexo.extend.filter.register('after_render:html', (html, locals) => {
  const index = locals?.path === 'notes/start-here/index.html';
  if (!index && !locals?.page?.obsidian_revision) return html;

  const posts = locals.site.posts.toArray().filter(post => post.obsidian_revision)
    .sort((a, b) => a.obsidian_order - b.obsidian_order);
  if (index) {
    const items = posts.map(post =>
      '<li><a href="/' + escape(post.path.replace(/index\.html$/, '')) + '">' + escape(post.title) + '</a></li>'
    ).join('');
    return html.replace('<!-- python-notes-index -->', () => '<ol class="python-notes-index">' + items + '</ol>');
  }

  const routes = new Set(posts.map(post => '/' + post.path.replace(/index\.html$/, '')));
  const pokemon = locals.site.data.fluent_pokemon || {};
  const page = html.replace('</head>', '<link rel="stylesheet" href="/css/notebook-fluent.css?v=4"></head>')
    .replace(/(<nav class="fluent-evolution"[^>]*>[\s\S]*?<ol>)([\s\S]*?)(<\/ol><\/nav>)/, (_, start, chain, end) => {
      const items = chain.replace(/<li>([^<]+)<\/li>/g, (_, label) => {
        const generation = label.match(/[（(]第[^（）()]+世代[）)]$/)?.[0] || '';
        const name = (generation ? label.slice(0, -generation.length) : label).trim();
        const id = pokemon[name];
        const art = Number.isInteger(id) && id > 0
          ? '<img class="no-lightbox fluent-evolution-art" src="/images/fluent-pokemon/' + id +
            '.webp" alt="" width="64" height="64" decoding="async" loading="lazy">'
          : '';
        const suffix = generation ? '<small class="fluent-evolution-generation">' + generation.slice(1, -1) + '</small>' : '';
        return '<li>' + art + '<span class="fluent-evolution-label">' + name + suffix + '</span></li>';
      });
      return start + items + end;
    });
  return resolveNoteLinks(page, routes);
});
