const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const yaml = require('js-yaml');

const posts = path.resolve(__dirname, '../source/_posts');
const publicDir = path.resolve(__dirname, '../public');
const entries = fs.readdirSync(posts).filter(name => /^fluent-[a-f0-9]+-\d+\.md$/.test(name));
const coverHashes = new Set();
let longest = 0;
for (const entry of entries) {
  const slug = path.basename(entry, '.md');
  const source = fs.readFileSync(path.join(posts, entry), 'utf8');
  const meta = yaml.load(source.split('---', 2)[1]);
  assert(!/ · \d+\/\d+$/.test(meta.title), `${slug}: 标题仍为分篇`);
  const output = fs.readFileSync(path.join(publicDir, 'notes', slug, 'index.html'), 'utf8');
  const readTime = Number(output.match(/<span>(\d+) 分钟<\/span>/)?.[1]);
  assert(Number.isInteger(readTime) && readTime >= 1, `${slug}: 缺少预计阅读时间`);
  const coverURL = `/images/covers/${slug}.webp`;
  assert(output.includes(coverURL), `${slug}: 未使用本篇独立封面`);
  const cover = fs.readFileSync(path.join(publicDir, coverURL.slice(1)));
  assert(cover.subarray(0, 4).toString() === 'RIFF' && cover.subarray(8, 12).toString() === 'WEBP', `${slug}: 封面不是 WebP`);
  const hash = createHash('sha256').update(cover).digest('hex');
  assert(!coverHashes.has(hash), `${slug}: 封面图片与其他文章重复`);
  coverHashes.add(hash);
  const chain = output.match(/<nav class="fluent-evolution"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert(chain, `${slug}: 未生成进化链`);
  const stages = chain.match(/<li>/g)?.length || 0;
  const artwork = [...chain.matchAll(/src="(\/images\/fluent-pokemon\/\d+\.webp)"/g)];
  assert(stages > 0 && artwork.length === stages, `${slug}: 有进化阶段缺少图鉴图`);
  for (const [, src] of artwork) assert(fs.existsSync(path.join(publicDir, src.slice(1))), `${slug}: 图鉴图片缺失 ${src}`);
  assert(/下一篇预告|本系列已更新完毕/.test(output), `${slug}: 缺少下一篇预告`);
  const article = output.match(/<article\b[^>]*id="article-container"[^>]*>([\s\S]*?)<\/article>/)?.[1];
  assert(article, `${slug}: 缺少文章正文`);
  const ids = new Set([...article.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  const contents = article.match(/<details[^>]*fluent-chapter-contents[^>]*>([\s\S]*?)<\/details>/)?.[1];
  if (meta.obsidian_layout === 'complete' && (article.match(/<h2\b/g) || []).length >= 2) {
    assert(contents, `${slug}: 缺少章内目录`);
    for (const [, target] of contents.matchAll(/href="#([^"]+)"/g)) {
      assert(ids.has(decodeURIComponent(target)), `${slug}: 章内目录锚点不存在 ${target}`);
    }
  }
  for (const [oldSlug, section] of Object.entries(meta.obsidian_redirects || {})) {
    const redirect = fs.readFileSync(path.join(publicDir, 'notes', oldSlug, 'index.html'), 'utf8');
    const target = `/notes/${slug}/` + (section ? '#' + encodeURIComponent(section) : '');
    assert(redirect.includes(`content="0;url=${target}"`), `${oldSlug}: 旧地址跳转目标错误`);
    assert(!section || ids.has(section), `${oldSlug}: 旧地址对应的小节不存在 ${section}`);
  }
  const prose = article.replace(/<(?:pre|figure|code)\b[\s\S]*?<\/(?:pre|figure|code)>/g, '');
  assert(!/\[\[[^\]\n]+\]\]/.test(prose), `${slug}: 有未转换的 wiki 链接`);
  assert(!/\bFluent Python\b|fluent-pending|尚未发布|回译文\s*·/i.test(prose), `${slug}: 仍有旧书名或导览占位`);
  longest = Math.max(longest, readTime);
}
const navigation = fs.readFileSync(path.join(publicDir, 'notes/start-here/index.html'), 'utf8');
assert(navigation.includes('id="python-notes"') && navigation.includes('python-notes-index'), '缺少合并后的 Python 学习笔记入口');
console.log(`Python 学习笔记：已验证 ${entries.length} 篇，最长 ${longest} 分钟`);
