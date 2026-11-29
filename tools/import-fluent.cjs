const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { execFileSync } = require('node:child_process');
const yaml = require('js-yaml');
const { slugize } = require('hexo-util');
const { navigation, mergedNotes, cleanPythonProse } = require('./python-note-editorial.cjs');

const repository = path.resolve(__dirname, '..');
const postDir = path.join(repository, 'source/_posts');
const assetDir = path.join(repository, 'source/images/fluent-python');
const coverDir = path.join(repository, 'source/images/covers');
const vault = fs.realpathSync(process.argv[2] || '/Users/mac/Desktop/笔记/Fluent python');
const apply = process.argv.includes('--write');
const migrate = process.argv.includes('--migrate-published');
const budget = 9.2; // Only used to recover the positions of legacy links.
const dailyLimit = 10;
const fence = /^[ \t]{0,3}(`{3,}|~{3,})(.*)$/;
const imageTypes = /\.(?:avif|gif|jpe?g|png|webp)$/i;
const preferred = ['Fluent Python 学习入口.md', 'Python 快速入门.md', '概念解释/调用栈与帧.md', 'Fluent python个人翻译版.md'];
const digest = text => createHash('sha256').update(text).digest('hex');
const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', dateStyle: 'short' }).format(new Date());
const html = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const readMinutes = value => {
  const han = (value.match(/[\u3400-\u9fff]/g) || []).length;
  const words = (value.match(/[\p{L}\p{N}_]+/gu) || []).length;
  return han / 300 + words / 160;
};

function listNotes(folder) {
  return fs.readdirSync(path.join(vault, folder), { withFileTypes: true })
    .filter(entry => entry.isFile() && !entry.name.startsWith('.') && entry.name.endsWith('.md'))
    .map(entry => path.posix.join(folder, entry.name))
    .sort((a, b) => a.localeCompare(b, 'zh-CN', { numeric: true }));
}

function readNote(relative) {
  const raw = fs.readFileSync(path.join(vault, relative), 'utf8').replace(/^\uFEFF/, '').replaceAll('\r\n', '\n');
  const front = raw.match(/^---\n([\s\S]*?)\n---\n/);
  const meta = front ? yaml.load(front[1]) : {};
  const content = raw.slice(front ? front[0].length : 0);
  const title = content.match(/^\s*# ([^\n]+)\n/)?.[1] || path.basename(relative, '.md');
  const notes = new Map();
  const body = content.replace(/^\s*# [^\n]+\n/, '')
    .replace(/^\[\^([^\]\n]+)\]:[ \t]*([^\n]*(?:\n(?: {4}|\t)[^\n]*)*)/gm, (_, id, text) => {
      notes.set(id, text.replace(/\n(?: {4}|\t)/g, '\n'));
      return '';
    }).trim();
  return { relative, title, meta, body, notes, signature: digest(raw).slice(0, 16) };
}

function blocks(body, separator) {
  const result = [];
  let start = 0;
  let open = null;
  const lines = body.split('\n');
  for (const [index, line] of lines.entries()) {
    if (!open && separator(line, index, lines) && index > start && lines.slice(start, index).some(text => text.trim())) {
      result.push(lines.slice(start, index).join('\n'));
      start = index;
    }
    const marker = line.match(fence);
    if (marker && !open) open = marker[1];
    else if (marker && marker[1][0] === open?.[0] && marker[1].length >= open.length && !marker[2].trim()) open = null;
  }
  if (open) throw new Error('有未闭合的代码围栏');
  result.push(lines.slice(start).join('\n'));
  return result.map(segment => segment.trim()).filter(Boolean);
}

function legacyParts(note) {
  const sections = blocks(note.body, line => /^##\s/.test(line));
  const pieces = [];
  let current = [];
  const push = () => {
    if (current.length) pieces.push(current.join('\n\n'));
    current = [];
  };
  for (const section of sections) {
    const atoms = () => blocks(section, (line, index, lines) => {
      if (line.trim() || /^\s/.test(lines[index + 1] || '')) return false;
      return !/^#+ /.test(lines[index - 1] || '');
    });
    const fragments = readMinutes(section) < budget ? [section] : atoms();
    for (const fragment of fragments) {
      if (readMinutes(fragment) >= budget) throw new Error(`${note.relative} 有单个不可拆的 Markdown 块超过预算`);
      if (readMinutes([...current, fragment].join('\n\n')) >= budget) push();
      current.push(fragment);
    }
  }
  push();
  return pieces;
}

function key(value) {
  return value.replace(/^\.\//, '').replace(/^Fluent python\//i, '').replace(/\.md$/i, '').trim();
}

function existingPosts() {
  return new Map(fs.readdirSync(postDir).filter(name => name.startsWith('fluent-') && name.endsWith('.md')).map(name => {
    const raw = fs.readFileSync(path.join(postDir, name), 'utf8');
    const entry = raw.match(/^---\n([\s\S]*?)\n---\n/);
    if (!entry) throw new Error(`缺少导入元数据：${name}`);
    return [path.basename(name, '.md'), yaml.load(entry[1], { schema: yaml.JSON_SCHEMA })];
  }));
}

const chapterNames = listNotes('').filter(name => !preferred.includes(name));
const conceptNames = listNotes('概念解释').filter(name => !preferred.includes(name));
const ordered = [...preferred, ...chapterNames.filter(name => name !== '后记.md'), ...conceptNames,
  ...chapterNames.filter(name => name === '后记.md')];
const notes = ordered.map(readNote);
const planned = notes.map(note => ({
  note,
  body: note.body,
  slug: `fluent-${digest(note.relative).slice(0, 10)}-1`,
  title: note.title
}));
const queue = planned.filter(part => !mergedNotes.has(part.note.relative));
const lookup = new Map();
for (const part of planned) {
  for (const lookupKey of [key(part.note.relative), path.basename(part.note.relative, '.md'), part.note.title]) {
    const related = lookup.get(lookupKey) || [];
    if (!related.includes(part)) related.push(part);
    lookup.set(lookupKey, related);
  }
}
const imported = existingPosts();
const sources = new Map(queue.map(part => [part.slug, part]));
const legacyGroups = new Map();
for (const [slug, meta] of imported) {
  const first = slug.replace(/-\d+$/, '-1');
  const part = sources.get(first);
  if (!part || part.note.signature !== meta.obsidian_revision) {
    throw new Error(`已发布笔记的源内容有变动：${meta.title || slug}。请先核对来源再继续。`);
  }
  if (slug !== first || / · \d+\/\d+$/.test(meta.title)) {
    const group = legacyGroups.get(first) || [];
    group.push(slug);
    legacyGroups.set(first, group);
  }
}
if (migrate && (apply || process.argv.includes('--audit') || process.argv.includes('--preview-next'))) {
  throw new Error('--migrate-published 必须单独执行');
}
if (legacyGroups.size && !migrate) {
  throw new Error('已发布分篇需要先用 --migrate-published 合并为完整章节');
}
const quota = Math.max(0, dailyLimit - [...imported.values()].filter(meta => meta.obsidian_day === day).length);
const previewNext = process.argv.includes('--preview-next');
if (apply && previewNext) throw new Error('无法在预览时写入文章');
const next = migrate
  ? queue.filter(part => legacyGroups.has(part.slug))
  : queue.filter(part => !imported.has(part.slug)).slice(0, previewNext ? dailyLimit : quota);
const assets = new Map();

const headingId = name => slugize(cleanPythonProse(name).replace(/`([^`]+)`/g, '$1'));
const labelMarkup = label => html(cleanPythonProse(label)).replace(/`([^`]+)`/g, '<code>$1</code>');

function publicLink(part, name, label) {
  if (mergedNotes.has(part.note.relative)) return `<a href="${navigation}">Python 学习笔记</a>`;
  const target = `/notes/${part.slug}/` + (name ? '#' + encodeURIComponent(headingId(name)) : '');
  return `<a href="${navigation}" data-fluent-target="${html(target)}">${labelMarkup(label)}</a>`;
}

function fileEmbed(link, label) {
  const clean = link.replace(/^\/+/, '').replace(/^\.\.\//, '');
  if (!imageTypes.test(clean)) return null;
  const local = path.join(vault, 'asset', path.basename(clean));
  if (!fs.existsSync(local)) throw new Error(`缺少图片：${link}`);
  const real = fs.realpathSync(local);
  if (!real.startsWith(path.join(vault, 'asset') + path.sep)) throw new Error(`图片超出 asset 目录：${link}`);
  const ext = path.extname(clean).toLowerCase();
  const name = digest(fs.readFileSync(real)).slice(0, 16) + (/^\.(?:png|jpe?g)$/.test(ext) ? '.webp' : ext);
  assets.set(name, real);
  const width = /^(\d+)(?:x\d+)?$/.exec(label || '');
  const alt = label && !width ? label : path.basename(clean, path.extname(clean));
  return `<img src="/images/fluent-python/${name}" alt="${html(alt)}"${width ? ` width="${Number(width[1])}"` : ''}>`;
}

function inline(line, part) {
  return line.replace(/(!?)\[\[([^\]\n]+)\]\]|(\`+[^\`]*\`+)|==([^=\n]+)==|\[\^([^\]\n]+)\]/g,
    (original, embed, reference, code, highlight, footnote) => {
      if (code) return code;
      if (highlight) return '<mark>' + html(highlight) + '</mark>';
      if (footnote) {
        if (!part.note.notes.has(footnote)) return original;
        return '<sup><a href="#fn-' + digest(footnote).slice(0, 10) + '">' +
          ([...part.note.notes.keys()].indexOf(footnote) + 1) + '</a></sup>';
      }
      const split = reference.indexOf('|');
      const target = split === -1 ? reference : reference.slice(0, split);
      const alias = split === -1 ? '' : reference.slice(split + 1);
      if (embed) {
        const tag = fileEmbed(target, alias);
        if (!tag) throw new Error('暂未支持的 Obsidian 嵌入：' + reference);
        return tag;
      }
      const [file, anchor] = target.split('#', 2);
      if (/^BOOK\//i.test(file)) return '';
      const matches = file ? lookup.get(key(file)) : lookup.get(key(part.note.relative));
      const heading = anchor && matches?.find(entry => entry.body.split('\n').some(
        headingLine => /^#+\s/.test(headingLine) && headingLine.replace(/^#+\s*/, '') === anchor
      ));
      return matches?.length ? publicLink(heading || matches[0], heading ? anchor : '', alias || anchor || file)
        : labelMarkup(alias || anchor || file);
    });
}

function transcript(lines, language) {
  const python = /^(pycon|python-repl|python-console)$/.test(language);
  let tracing = false;
  const colored = lines.map(line => {
    const input = python ? /^(>>>|\.\.\.)(?:\s|$)/.test(line)
      : /^(?:\$\s|[^\s@]+@[^\s]+[:][^\n]*?[$#]\s|PS [^>]+>)/.test(line);
    if (input) tracing = false;
    else if (/^Traceback \(/.test(line)) tracing = true;
    const error = tracing || /^(?:\w*(?:Error|Exception|Warning):|error\b|fatal\b|warning\b)/i.test(line);
    return `<span class="${input ? 'terminal-input' : error ? 'terminal-error' : 'terminal-output'}">${html(line).replace(/[{}]/g, brace => brace === '{' ? '&#123;' : '&#125;')}</span>`;
  });
  return `<pre class="fluent-terminal"><code>${colored.join('\n')}</code></pre>`;
}

function render(body, part) {
  const lines = body.split('\n');
  const output = [];
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const marker = line.match(fence);
    if (marker) {
      const end = new RegExp(`^\\s{0,3}${marker[1][0] === '`' ? '`' : '~'}{${marker[1].length},}\\s*$`);
      const inner = [];
      while (++index < lines.length && !end.test(lines[index])) inner.push(lines[index]);
      const language = marker[2].trim();
      if (/^(pycon|python-repl|python-console|console|shell-session|sh-session|terminal)$/.test(language)) {
        output.push('', transcript(inner, language), '');
      } else {
        const opening = language === 'mermaid' ? '{% mermaid %}' : line;
        const closing = language === 'mermaid' ? '{% endmermaid %}' : lines[index];
        output.push(opening, ...inner, closing);
      }
      continue;
    }
    const callout = line.match(/^>\s*\[!([\w-]+)\]([+-]?)\s*(.*)$/);
    if (callout) {
      const [, type, fold, title] = callout;
      const grouped = [];
      while (/^>/.test(lines[index + 1] || '')) grouped.push(lines[++index].replace(/^> ?/, ''));
      const content = render(grouped.join('\n'), part);
      const label = html(title || ({ question: '练习', solution: '参考答案', note: '笔记', tip: '提示' }[type] || type));
      if (fold) output.push('', `<details class="fluent-callout" data-kind="${type}"${fold === '+' ? ' open' : ''}><summary>${label}</summary>`, '', content, '', '</details>', '');
      else output.push('', `<aside class="fluent-callout" data-kind="${type}"><strong>${label}</strong>`, '', content, '', '</aside>', '');
      continue;
    }
    const cleanedLine = /^\s*\[\[BOOK\//i.test(line) ? line.replace(/^\s*\[\[BOOK\/[^\]]+\]\][ \t]*(?:·[ \t]*)?/, '') : line;
    const hardBreak = / {2,}$/.test(cleanedLine) && cleanedLine.trim() ? '<br>' : '';
    const converted = inline(cleanedLine.trimEnd(), part).replace(/[ \t]+·[ \t]*$/, '');
    output.push(converted.split(/(<code\b[^>]*>[\s\S]*?<\/code>|`+[^`]*`+)/)
      .map((segment, position) => position % 2 ? segment : cleanPythonProse(segment)).join('') + hardBreak);
  }
  return output.join('\n');
}

function renderPost(part) {
  const position = queue.indexOf(part);
  const order = planned.indexOf(part);
  const upcoming = queue[position + 1];
  const { note } = part;
  const names = Array.isArray(note.meta?.进化链) ? note.meta.进化链 : [];
  const chain = names.length ? `<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol>${names.map(name => `<li>${html(name)}</li>`).join('')}</ol></nav>\n\n` : '';
  const meta = {
    title: cleanPythonProse(part.title),
    date: `${day} 08:${String(order % 60).padStart(2, '0')}:00`,
    description: `Python 学习笔记，${cleanPythonProse(note.title)}。`,
    cover: '/images/covers/' + part.slug + '.webp', categories: ['Python'], tags: ['Python', 'Python 学习笔记'],
    series: 'Python 学习笔记', mathjax: true,
    obsidian_revision: note.signature, obsidian_day: day, obsidian_order: order + 1
  };
  meta.obsidian_layout = 'complete';
  if (migrate) {
    const previous = imported.get(part.slug);
    if (!previous) throw new Error(`缺少原入口：${part.slug}`);
    meta.date = previous.date;
    meta.obsidian_day = previous.obsidian_day;
    const legacy = legacyParts(note);
    const redirects = { ...previous.obsidian_redirects };
    for (const slug of legacyGroups.get(part.slug)) {
      if (slug === part.slug) continue;
      const index = Number(slug.split('-').at(-1)) - 1;
      let section = '';
      for (const [position, chunk] of legacy.slice(0, index + 1).entries()) {
        const headings = [...chunk.matchAll(/^#{2,6} (.+)$/gm)];
        const first = /^#{2,6} (.+)/.exec(chunk);
        if (position === index) {
          if (first) section = first[1];
          break;
        }
        if (headings.length) section = headings.at(-1)[1];
      }
      redirects[slug] = section ? headingId(section) : '';
    }
    if (Object.keys(redirects).length) meta.obsidian_redirects = redirects;
  }
  const refs = [...note.notes];
  const endnotes = refs.length ? '\n\n## 脚注\n\n' + refs.map(([id, value]) =>
    `<div class="fluent-footnote" id="fn-${digest(id).slice(0, 10)}">\n\n${[...note.notes.keys()].indexOf(id) + 1}. ${render(value, part)}\n\n</div>`
  ).join('\n\n') : '';
  const footer = upcoming ? `下一篇预告 · ${publicLink(upcoming, '', upcoming.title)}` : '本系列已更新完毕。';
  return `---\n${yaml.dump(meta, { lineWidth: -1 })}---\n\n${chain}${render(part.body, part)}${endnotes}\n\n---\n\n${footer}\n`;
}

if (process.argv.includes('--audit')) {
  if (apply) throw new Error('全量预检和写入必须分开运行');
  for (const part of queue) renderPost(part);
}
const staged = next.map(part => ({ part, text: renderPost(part) }));
const alreadyPublished = queue.filter(part => imported.has(part.slug)).length;
console.log(JSON.stringify({ sources: notes.length, articles: queue.length, alreadyPublished,
  batch: staged.map(({ part }) => ({
    slug: part.slug,
    title: cleanPythonProse(part.title),
    minutes: Math.ceil(readMinutes(part.body)),
    topics: part.body.split('\n').filter(line => /^#{2,4} /.test(line)).slice(0, 8).map(line => line.replace(/^#+ /, '')),
    focus: part.body.slice(0, 600),
    evolution: part.note.meta?.进化链 || []
  })),
  remaining: queue.length - alreadyPublished - (migrate ? 0 : staged.length), write: apply || migrate }, null, 2));
if ((apply || migrate) && staged.length) {
  const required = staged.map(({ part }) => part.slug + '.webp');
  const missing = required.filter(name => {
    const file = path.join(coverDir, name);
    return !fs.existsSync(file) || fs.statSync(file).size === 0;
  });
  if (missing.length) throw new Error('请先用 ImageGen 生成该批独立 WebP 封面：' + missing.join('、'));
  fs.mkdirSync(assetDir, { recursive: true });
  for (const [name, file] of assets) {
    const destination = path.join(assetDir, name);
    if (fs.existsSync(destination)) continue;
    if (name.endsWith('.webp') && !file.toLowerCase().endsWith('.webp')) {
      execFileSync('magick', [file, '-strip', '-resize', '1800x1800>', '-quality', '90', destination]);
    } else {
      fs.copyFileSync(file, destination);
    }
  }
  for (const { part, text } of staged) {
    fs.writeFileSync(path.join(postDir, part.slug + '.md'), text, { flag: migrate ? 'w' : 'wx' });
    if (migrate) {
      for (const slug of legacyGroups.get(part.slug)) {
        if (slug !== part.slug) fs.unlinkSync(path.join(postDir, slug + '.md'));
      }
    }
  }
}

if (migrate) {
  for (const part of queue) {
    const existing = imported.get(part.slug);
    if (!existing || legacyGroups.has(part.slug)) continue;
    const order = planned.indexOf(part) + 1;
    if (existing.obsidian_order === order) continue;
    const file = path.join(postDir, part.slug + '.md');
    const markdown = fs.readFileSync(file, 'utf8');
    fs.writeFileSync(file, markdown.replace(/^obsidian_order: \d+$/m, `obsidian_order: ${order}`));
  }
}
