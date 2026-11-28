const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => htmlEntities[char]);

hexo.extend.filter.register('after_render:html', (html, locals) => {
  const post = locals?.page;
  const meta = '<div id="post-meta">';
  if (!post?.__post || !html.includes(meta)) return html;

  const root = hexo.config.root;
  const description = typeof post.description === 'string' ? post.description.trim() : '';
  const lede = description ? `<p class="notebook-post-lede">${escapeHtml(description)}</p>` : '';
  const author = escapeHtml(hexo.config.author);
  const byline = author && `<a class="notebook-post-byline" href="${root}about/">
    <img src="${root}images/avatar.webp" width="26" height="26" alt="">
    <span>${author}</span>
  </a>`;

  let editLink = '';
  return html
    .replace('</head>', `<link rel="stylesheet" href="${root}css/notebook-post.css?v=2"></head>`)
    .replace(/<a class="post-edit-link"[^>]*>.*?<\/a>(?=<\/h1>)/, link => {
      editLink = link;
      return '';
    })
    .replace(meta, () => {
      const credit = byline || editLink ? `<div class="notebook-post-credit">${byline}${editLink}</div>` : '';
      return lede + credit + meta;
    });
});
