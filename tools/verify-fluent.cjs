const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');

const posts = path.resolve(__dirname, '../source/_posts');
const publicDir = path.resolve(__dirname, '../public');
const entries = fs.readdirSync(posts).filter(name => /^fluent-[a-f0-9]+-\d+\.md$/.test(name));
const coverHashes = new Set();
let longest = 0;
for (const entry of entries) {
  const slug = path.basename(entry, '.md');
  const output = fs.readFileSync(path.join(publicDir, 'notes', slug, 'index.html'), 'utf8');
  const readTime = Number(output.match(/<span>(\d+) 分钟<\/span>/)?.[1]);
  assert(readTime >= 1 && readTime <= 10, `${slug}: 预计阅读时间必须在 1–10 分钟内，实际 ${readTime}`);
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
  assert(!/\[\[[^\]\n]+\]\]/.test(article.replace(/<(?:pre|figure|code)\b[\s\S]*?<\/(?:pre|figure|code)>/g, '')), `${slug}: 有未转换的 wiki 链接`);
  longest = Math.max(longest, readTime);
}
assert(fs.existsSync(path.join(publicDir, 'fluent-python', 'index.html')), '缺少 Fluent Python 系列页');
console.log(`Fluent Python：已验证 ${entries.length} 篇，最长 ${longest} 分钟`);
