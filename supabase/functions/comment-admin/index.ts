const origin = 'https://cinesigil0.github.io';
const pageSize = 40;
const statuses = ['pending', 'approved', 'hidden'];
const fields = 'id,post_path,nickname,body,status,created_at';

function reply(code, payload) {
  return new Response(code === 204 ? null : JSON.stringify(payload), {
    status: code,
    headers: {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Allow-Methods': 'GET, PATCH, OPTIONS',
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8',
      'Vary': 'Origin'
    }
  });
}

Deno.serve(async request => {
  const requestOrigin = request.headers.get('Origin');
  if (requestOrigin && requestOrigin !== origin) return reply(403, { error: '来源不被接受。' });
  if (request.method === 'OPTIONS') return reply(204, null);
  if (!['GET', 'PATCH'].includes(request.method)) return reply(405, { error: '请求方法不受支持。' });

  const bearer = request.headers.get('Authorization');
  if (!bearer || !/^Bearer [\w.-]{16,4096}$/.test(bearer)) return reply(401, { error: '请先登录。' });
  const project = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const owner = Deno.env.get('BLOG_ADMIN_GITHUB_ID');
  if (!project || !serviceKey || !owner) return reply(503, { error: '审核服务暂不可用。' });

  try {
    const identity = await fetch(new URL('/auth/v1/user', project), {
      headers: { apikey: serviceKey, Authorization: bearer },
      signal: AbortSignal.timeout(8000)
    });
    if (identity.status === 401 || identity.status === 403) return reply(401, { error: '登录已失效，请重新登录。' });
    if (!identity.ok) throw new Error('Auth service did not verify the session');
    const user = await identity.json();
    const permitted = user.identities?.some(item =>
      item.provider === 'github' && String(item.identity_data?.provider_id ?? item.identity_data?.sub ?? item.id) === owner);
    if (!permitted) return reply(403, { error: '当前 GitHub 账号没有评论审核权限。' });

    const table = new URL('/rest/v1/blog_comments', project);
    const headers = { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` };
    if (request.method === 'GET') {
      const query = new URL(request.url).searchParams;
      const status = query.get('status') ?? 'pending';
      const page = query.get('page') ?? '1';
      if (!statuses.includes(status) || !/^[1-9]\d{0,4}$/.test(page)) {
        return reply(400, { error: '筛选条件无效。' });
      }
      table.search = new URLSearchParams({
        select: fields, status: `eq.${status}`, order: 'created_at.desc,id.desc',
        offset: String((Number(page) - 1) * pageSize), limit: String(pageSize + 1)
      }).toString();
      const list = await fetch(table, { headers, signal: AbortSignal.timeout(8000) });
      if (!list.ok) throw new Error('Comment read failed');
      const rows = await list.json();
      return reply(200, { comments: rows.slice(0, pageSize), more: rows.length > pageSize });
    }

    const contentType = request.headers.get('Content-Type')?.split(';')[0]?.trim().toLowerCase();
    if (contentType !== 'application/json') return reply(415, { error: '请求格式无效。' });
    const payload = await request.json().catch(() => null);
    const { id, status, previous } = payload ?? {};
    if (typeof id !== 'string' || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id) ||
        !statuses.includes(previous) || !['approved', 'hidden'].includes(status) || previous === status) {
      return reply(400, { error: '审核参数无效。' });
    }
    table.search = new URLSearchParams({ id: `eq.${id}`, status: `eq.${previous}`, select: 'id,status' }).toString();
    const result = await fetch(table, {
      method: 'PATCH',
      headers: { ...headers, 'Content-Type': 'application/json', Prefer: 'return=representation' },
      body: JSON.stringify({ status }),
      signal: AbortSignal.timeout(8000)
    });
    if (!result.ok) throw new Error('Comment update failed');
    const [updated] = await result.json();
    if (!updated) return reply(409, { error: '评论状态已变化，请刷新列表。' });
    return reply(200, { comment: updated });
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'Comment moderation failed');
    return reply(503, { error: '审核服务暂不可用，请稍后重试。' });
  }
});
