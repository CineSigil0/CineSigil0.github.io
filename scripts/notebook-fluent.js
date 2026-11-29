const { stripHTML, unescapeHTML } = require('hexo-util');
const { navigation } = require('../tools/python-note-editorial.cjs');
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => entities[char]);
const legacyRoutes = [
  'fluent-python/index.html',
  'notes/fluent-a2d9b8b908-1/index.html',
  'notes/fluent-8ffedf248f-1/index.html'
];

const notePath = post => '/' + post.path.replace(/index\.html$/, '');
function redirectMap(posts) {
  const entries = legacyRoutes.map(route => ['/' + route.replace(/index\.html$/, ''), navigation]);
  for (const post of posts) {
    for (const [slug, section] of Object.entries(post.obsidian_redirects || {})) {
      entries.push([`/notes/${slug}/`, notePath(post) + (section ? '#' + encodeURIComponent(section) : '')]);
    }
  }
  return new Map(entries);
}

hexo.extend.generator.register('python-notes-navigation', locals =>
  [...redirectMap(locals.posts.toArray())].map(([from, target]) => {
    const [page] = target.split('#');
    return {
      path: from.slice(1) + 'index.html',
      data: '<!doctype html><html lang="zh-CN"><meta charset="utf-8">' +
        '<title>Python 学习笔记</title><meta name="robots" content="noindex">' +
        '<meta http-equiv="refresh" content="0;url=' + escape(target) + '">' +
        '<script>if(location.hash)location.replace(' + JSON.stringify(page) + '+location.hash)</script>' +
        '<body><a href="' + escape(target) + '">继续阅读 Python 学习笔记</a></body></html>'
    };
  })
);

function addChapterContents(html) {
  return html.replace(/(<article\b[^>]*id="article-container"[^>]*>)([\s\S]*?)(<\/article>)/, (article, start, content, end) => {
    const sections = [...content.matchAll(/<h2 id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)];
    if (sections.length < 2) return article;
    const items = sections.map(([, id, title]) =>
      `<li><a href="#${escape(encodeURIComponent(unescapeHTML(id)))}">${escape(unescapeHTML(stripHTML(title)))}</a></li>`
    ).join('');
    const contents = '<details class="fluent-callout fluent-chapter-contents"><summary>本章目录</summary>' +
      '<nav aria-label="本章目录"><ol>' + items + '</ol></nav></details>';
    const chainEnd = content.indexOf('</nav>');
    const position = chainEnd < 0 ? 0 : chainEnd + '</nav>'.length;
    return start + content.slice(0, position) + contents + content.slice(position) + end;
  });
}

function resolveNoteLinks(html, routes, redirects) {
  const wikiLink = /<a href="(?:\/fluent-python\/|\/notes\/start-here\/#python-notes)" data-fluent-target="([^"]+)">([\s\S]*?)<\/a>/g;
  const resolve = target => {
    const [path, anchor] = target.split('#');
    if (routes.has(path)) return target;
    if (!redirects.has(path)) return '';
    const redirect = redirects.get(path);
    return anchor ? redirect.split('#')[0] + '#' + anchor : redirect;
  };
  html = html.replace(/<(p|li)>([\s\S]*?)<\/\1>/g, (block, tag, content) => {
    const links = /<a href="([^"]+)"(?: data-fluent-target="([^"]+)")?>([\s\S]*?)<\/a>/g;
    const items = [...content.matchAll(links)];
    if (!items.some(([, , target]) => target) ||
        content.replace(links, '').replace(/[\s·、，；|]+/g, '')) return block;
    const published = items.flatMap(([link, , target, label]) => {
      if (!target) return [link];
      const dest = resolve(target);
      return dest ? ['<a href="' + escape(dest) + '">' + label + '</a>'] : [];
    });
    return published.length ? '<' + tag + '>' + published.join(' · ') + '</' + tag + '>' : '';
  });
  return html.replace(wikiLink, (_, target, label) => {
    const dest = resolve(target);
    return dest ? '<a href="' + escape(dest) + '">' + label + '</a>' : label;
  });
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
  const organized = locals.page.obsidian_layout === 'complete' ? addChapterContents(page) : page;
  return resolveNoteLinks(organized, routes, redirectMap(posts));
});
