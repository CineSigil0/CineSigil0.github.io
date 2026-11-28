const blogOrigin = 'https://cinesigil0.github.io';
const expectedHostname = new URL(blogOrigin).hostname;
const turnstileAction = 'blog_comment';
const maxBodyBytes = 8192;

function reply(status, data, origin) {
  const headers = new Headers({
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8',
    'Vary': 'Origin'
  });
  if (origin === blogOrigin) {
    headers.set('Access-Control-Allow-Origin', blogOrigin);
    headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    headers.set('Access-Control-Allow-Headers', 'Content-Type');
  }
  return new Response(status === 204 ? null : JSON.stringify(data), { status, headers });
}

function validPostPath(path) {
  if (typeof path !== 'string' || path.length > 240 || !/^\/notes\/[\w%.-]+\/$/.test(path)) return false;
  try {
    const slug = decodeURIComponent(path.slice(7, -1));
    return /^[\p{L}\p{N}_-][\p{L}\p{N}_.-]*$/u.test(slug);
  } catch {
    return false;
  }
}

async function readJson(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = '';
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBodyBytes) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } catch {
    return null;
  }
}

Deno.serve(async request => {
  const origin = request.headers.get('Origin');
  const respond = (status, data) => reply(status, data, origin);
  const { method } = request;
  if ((origin && origin !== blogOrigin) || (method !== 'GET' && origin !== blogOrigin)) {
    return respond(403, { error: '来源不被接受。' });
  }
  if (method === 'OPTIONS') return respond(204, null);
  if (!['GET', 'POST'].includes(method)) return respond(405, { error: '请求方法不受支持。' });

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !serviceKey) return respond(503, { error: '评论服务暂不可用。' });
  const tableUrl = new URL('/rest/v1/blog_comments', supabaseUrl);
  const databaseHeaders = { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` };

  try {
    if (method === 'GET') {
      const path = new URL(request.url).searchParams.get('path');
      if (!validPostPath(path)) return respond(400, { error: '文章地址无效。' });
      tableUrl.search = new URLSearchParams({
        select: 'id,nickname,body,created_at',
        post_path: `eq.${path}`,
        status: 'eq.approved',
        order: 'created_at.desc,id.desc',
        limit: '100'
      }).toString();
      const result = await fetch(tableUrl, { headers: databaseHeaders, signal: AbortSignal.timeout(8000) });
      if (!result.ok) throw new Error('Comment read failed');
      return respond(200, { comments: await result.json() });
    }

    const secret = Deno.env.get('TURNSTILE_SECRET');
    if (!secret) return respond(503, { error: '评论验证暂不可用。' });
    const contentType = request.headers.get('Content-Type')?.split(';')[0]?.trim().toLowerCase();
    if (contentType !== 'application/json') return respond(415, { error: '请求格式无效。' });

    const input = await readJson(request);
    const nickname = typeof input?.nickname === 'string' ? input.nickname.trim() : '';
    const body = typeof input?.body === 'string' ? input.body.trim() : '';
    if (!validPostPath(input?.path) || !nickname || nickname.length > 32 || /[\x00-\x1f\x7f]/.test(nickname)
        || body.length < 2 || body.length > 1000 || body.includes('\0')) {
      return respond(400, { error: '请填写有效昵称和 2–1000 字的评论。' });
    }
    if (typeof input.token !== 'string' || !input.token || input.token.length > 2048) {
      return respond(422, { error: '请先完成人机验证。' });
    }

    const verification = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: input.token }),
      signal: AbortSignal.timeout(8000)
    });
    if (!verification.ok) throw new Error('Turnstile service unavailable');
    const result = await verification.json();
    if (!result.success || result.hostname !== expectedHostname || result.action !== turnstileAction) {
      return respond(422, { error: '人机验证未通过，请重新验证。' });
    }

    const insertion = await fetch(tableUrl, {
      method: 'POST',
      headers: { ...databaseHeaders, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ post_path: input.path, nickname, body }),
      signal: AbortSignal.timeout(8000)
    });
    if (!insertion.ok) throw new Error('Comment write failed');
    return respond(201, { status: 'pending' });
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'Comment request failed');
    return respond(503, { error: '评论服务暂不可用，请稍后重试。' });
  }
});
