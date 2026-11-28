const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const posts = path.resolve(__dirname, '../source/_posts');
const publicDir = path.resolve(__dirname, '../public');
const entries = fs.readdirSync(posts).filter(name => /^fluent-[a-f0-9]+-\d+\.md$/.test(name));
let longest = 0;
for (const entry of entries) {
  const slug = path.basename(entry, '.md');
  const output = fs.readFileSync(path.join(publicDir, 'notes', slug, 'index.html'), 'utf8');
  const readTime = Number(output.match(/<span>(\d+) 分钟<\/span>/)?.[1]);
  assert(readTime >= 1 && readTime <= 10, `${slug}: 预计阅读时间必须在 1–10 分钟内，实际 ${readTime}`);
  assert(output.includes('fluent-evolution'), `${slug}: 未生成进化链`);
  assert(/下一篇预告|本系列已更新完毕/.test(output), `${slug}: 缺少下一篇预告`);
  const article = output.match(/<article\b[^>]*id="article-container"[^>]*>([\s\S]*?)<\/article>/)?.[1];
  assert(article, `${slug}: 缺少文章正文`);
  assert(!/\[\[[^\]\n]+\]\]/.test(article.replace(/<(?:pre|figure|code)\b[\s\S]*?<\/(?:pre|figure|code)>/g, '')), `${slug}: 有未转换的 wiki 链接`);
  longest = Math.max(longest, readTime);
}
assert(fs.existsSync(path.join(publicDir, 'fluent-python', 'index.html')), '缺少 Fluent Python 系列页');
console.log(`Fluent Python：已验证 ${entries.length} 篇，最长 ${longest} 分钟`);
