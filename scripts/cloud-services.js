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
    const cover = `${imageCdn}/aurora.webp`;
    theme.index_img = cover;
    theme.default_top_img = cover;
    theme.cover.default_cover = [cover];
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
