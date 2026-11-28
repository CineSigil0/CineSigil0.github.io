const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => entities[char]);

function tally(items, key) {
  const counts = new Map();
  for (const item of items) {
    for (const value of key(item)) {
      const previous = counts.get(value.name);
      counts.set(value.name, { ...value, count: (previous?.count || 0) + 1 });
    }
  }
  return [...counts.values()];
}

function bars(title, rows, root) {
  const max = Math.max(1, ...rows.map(row => row.count));
  const lines = rows.map(({ name, count, path }) => {
    const label = path ? `<a href="${escape(root + path)}">${escape(name)}</a>` : escape(name);
    return `<li><span>${label}</span><span class="stat-bar" aria-hidden="true"><i style="--bar:${count / max * 100}%"></i></span><strong>${count}</strong></li>`;
  }).join('');
  return `<section class="stat-panel"><h2>${title}</h2>${lines ? `<ol>${lines}</ol>` : '<p>暂无文章。</p>'}</section>`;
}

function articleStats(site, root, timeZone) {
  const posts = site.posts.toArray();
  const formatter = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', timeZone });
  const categories = tally(posts, post => post.categories.toArray())
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
  const tags = tally(posts, post => post.tags.toArray())
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
  const months = tally(posts, post => [{ name: formatter.format(post.date.toDate()) }])
    .sort((a, b) => a.name.localeCompare(b.name)).slice(-12);
  const totals = [
    [posts.length, '已发布文章', 'archives/'],
    [categories.length, '文章分类', 'categories/'],
    [tags.length, '文章标签', 'tags/']
  ];
  return `<div class="stats-counters">${totals.map(([value, label, route]) =>
    `<a href="${root + route}"><strong>${value}</strong><span>${label}</span></a>`).join('')}</div>
    <div class="stats-grid">${bars('发布月份', months, root)}${bars('文章分类', categories, root)}${bars('常用标签', tags.slice(0, 16), root)}</div>`;
}

function watchlist(data) {
  const statuses = { watching: '在看', completed: '已看', planned: '想看' };
  const groups = new Map();
  for (const row of Array.isArray(data) ? data : []) {
    if (!row?.title || !Object.hasOwn(statuses, row.status)) continue;
    let url;
    try { url = new URL(row.url); } catch { continue; }
    if (url.protocol !== 'https:' || !['www.bilibili.com', 'bilibili.com'].includes(url.hostname) ||
        url.username || url.password || !url.pathname.startsWith('/bangumi/')) continue;
    const items = groups.get(row.status) || [];
    items.push(`<li><a href="${escape(url.href)}" target="_blank" rel="noopener noreferrer">${escape(row.title)}</a></li>`);
    groups.set(row.status, items);
  }
  if (!groups.size) {
    return '<section class="stat-panel watch-empty"><h2>追番清单</h2><p>这里还没有追番记录。</p><a class="notebook-action" href="https://www.bilibili.com/anime/" target="_blank" rel="noopener noreferrer">逛哔哩哔哩番剧</a></section>';
  }
  return `<div class="stats-grid">${Object.entries(statuses).filter(([key]) => groups.has(key))
    .map(([key, label]) => `<section class="stat-panel"><h2>${label}</h2><ul>${groups.get(key).join('')}</ul></section>`).join('')}</div>`;
}

const archiveRoot = /^(archives|categories|tags)\//;
hexo.extend.filter.register('template_locals', locals => {
  // Archive navigation can use Butterfly PJAX. Pages with interactive state get a fresh document.
  if (locals.page && locals.theme?.pjax?.enable && !archiveRoot.test(locals.path)) {
    locals.theme = { ...locals.theme, pjax: { ...locals.theme.pjax, enable: false } };
  }
  return locals;
});

hexo.extend.filter.register('after_render:html', (html, locals) => {
  if (locals?.path === 'stats/index.html') {
    return html.replace('<!-- notebook-stats -->', () => articleStats(locals.site, hexo.config.root, hexo.config.timezone));
  }
  if (locals?.path === 'bangumi/index.html') {
    return html.replace('<!-- notebook-watchlist -->', () => watchlist(locals.site.data.watchlist));
  }
  if (!archiveRoot.test(locals?.path || '')) return html;

  const root = hexo.config.root;
  const selectors = ['archives/', 'categories/', 'tags/']
    .map(path => `a[href^="${root + path}"]:not([target="_blank"])`).join(', ');
  return html
    .replace(/elements: 'a:not\(\[target="_blank"\]\):not\(\[data-fancybox\]\)'/, () => `elements: '${selectors}'`)
    .replace(/const pjaxSelectors = \["head > title"/, 'const pjaxSelectors = [ "link[rel=canonical]", "meta[name=description]", "head > title"');
});

hexo.extend.filter.register('after_render:html', (html, locals) => {
  if (locals?.path !== 'index.html' && !locals?.page?.__post) return html;
  const cover = html.match(/<header[^>]*id="page-header"[^>]*style="background-image: url\(([^"\s()]+)\)/)?.[1];
  if (!cover || !/^(?:https:\/\/|\/)/.test(cover)) return html;
  return html.replace('</head>', `<link rel="preload" as="image" href="${cover}"></head>`);
});
