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

  const serverURL = optionalHttpsUrl('WALINE_SERVER_URL');
  if (serverURL) {
    const turnstileKey = process.env.WALINE_TURNSTILE_SITE_KEY?.trim();
    theme.comments = { ...theme.comments, use: ['Waline'], lazyload: true };
    theme.waline = {
      ...theme.waline,
      serverURL,
      option: {
        lang: 'zh-CN',
        login: 'enable',
        imageUploader: false,
        requiredMeta: ['nick'],
        wordLimit: [2, 1000],
        locale: { placeholder: '留言提交后将由站长审核。' },
        ...(turnstileKey && { turnstileKey })
      }
    };
  }
}, 5);
