// These environment variables are public values. Secrets stay on the comment server.
function optionalHttpsUrl(name) {
  const value = process.env[name]?.trim();
  if (!value) return undefined;

  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
    throw new Error(`${name} must be a public HTTPS URL without credentials, query, or hash`);
  }

  return url.href.replace(/\/$/, '');
}

hexo.extend.filter.register('before_generate', () => {
  const theme = hexo.theme.config;
  const imageCdn = optionalHttpsUrl('IMAGE_CDN_BASE');
  if (imageCdn) {
    const cover = `${imageCdn}/daybreak.webp`;
    theme.index_img = cover;
    theme.default_top_img = cover;
    theme.cover.default_cover = [`${imageCdn}/daybreak-card.webp`];
  }

  const analytics = process.env.CLOUDFLARE_ANALYTICS_TOKEN?.trim();
  if (/^[a-f0-9]{32}$/i.test(analytics ?? '')) theme.cloudflare_analytics = analytics;

  const ownership = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  if (/^[A-Za-z0-9_-]+$/.test(ownership ?? '')) {
    theme.site_verification = [
      ...(theme.site_verification || []),
      { name: 'google-site-verification', content: ownership }
    ];
  }

  if (commentsEndpoint && /^[A-Za-z0-9_-]+$/.test(turnstileSiteKey ?? '')) {
    theme.comments = { ...theme.comments, use: ['Supabase'] };
  }
}, 5);

const commentsEndpoint = optionalHttpsUrl('BLOG_COMMENTS_URL');
const turnstileSiteKey = process.env.BLOG_TURNSTILE_SITE_KEY?.trim();

if (commentsEndpoint && /^[A-Za-z0-9_-]+$/.test(turnstileSiteKey ?? '')) {
  const endpointAttribute = commentsEndpoint.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
  const clientScript = `<script defer src="/js/blog-comments.js?v=3" data-endpoint="${endpointAttribute}" data-sitekey="${turnstileSiteKey}"></script>`;
  hexo.extend.filter.register('after_render:html', html => {
    if (!html.includes('<div id="post-comment">')) return html;
    // Mermaid's export template also contains a closing body tag inside inline JavaScript.
    const bodyEnd = html.lastIndexOf('</body>');
    if (bodyEnd === -1) return html;
    return html.slice(0, bodyEnd) + clientScript + html.slice(bodyEnd);
  });
  hexo.extend.filter.register('template_locals', locals => {
    const page = locals.page;
    if (page && !page.__post && page.path !== 'notes/guestbook/index.html') page.comments = false;
    return locals;
  });
}

const publicKey = process.env.BLOG_SUPABASE_PUBLIC_KEY?.trim();
if (commentsEndpoint && /^sb_publishable_[A-Za-z0-9_-]+$/.test(publicKey ?? '')) {
  const project = new URL(commentsEndpoint).origin;
  hexo.extend.generator.register('comment-admin-config', () => ({
    path: 'admin/comments/config.json',
    data: JSON.stringify({ project, key: publicKey, endpoint: `${project}/functions/v1/comment-admin` })
  }));
}
