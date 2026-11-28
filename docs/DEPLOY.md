# 发布博客、评论和图片

## GitHub Pages

站点为 https://cinesigil0.github.io/。推送 `main` 会构建并发布。修改仓库变量后，在 Actions 中手动执行 **GitHub Pages** 工作流。

公开仓库变量可填：

| 变量 | 用途 |
| --- | --- |
| `WALINE_SERVER_URL` | Waline 的公开 HTTPS 地址。为空时站点不加载评论 |
| `WALINE_TURNSTILE_SITE_KEY` | Cloudflare Turnstile 公开 Site Key |
| `IMAGE_CDN_BASE` | 图片 CDN 上 `images` 目录的 HTTPS 地址，不含文件名 |

未覆盖图片 CDN 地址时，线上首页和文章卡片采用 jsDelivr 上已固定 Git 提交的封面。本地开发使用 `source/images/` 下的同份素材。图片原件随 GitHub Pages 发布。

## Waline、Vercel 和 Supabase

1. 在 Vercel Hobby 导入仓库，Root Directory 选 `services/waline`，Framework Preset 选 **Other**，Node.js 选 24。
2. 在 Vercel Storage 选择 Supabase 的免费方案，创建独立的评论数据库并连接 Vercel 项目。通过 **Open in Supabase** 打开 SQL Editor，执行与服务端版本一致的[官方 PostgreSQL 初始化脚本](https://github.com/walinejs/waline/blob/%40waline%2Fvercel%401.43.4/assets/waline.pgsql)，再执行 `services/waline/secure-supabase.sql`。该脚本阻止匿名与普通认证用户通过 Supabase Data API 访问评论表。
3. 检查 Postgres 连接变量。若需手动填写，使用 Supabase 的 Session pooler，按 Connect 对话框填 `PG_HOST`、`PG_PORT=5432`、`PG_USER`、`PG_PASSWORD` 和 `PG_DB=postgres`。生产环境设 `PG_SSL=true`，Waline 表前缀保持默认 `wl_`。数据库凭据只保存于 Vercel 服务端。
4. 在 Vercel 设置 `COMMENT_AUDIT=true`、`IPQPS=60`，并把博客和 Waline 服务的域名加入 `SECURE_DOMAINS`，格式为逗号分隔的主机名。启用 Cloudflare Turnstile 后，把 Site Key 放入 Vercel 的 `TURNSTILE_KEY`，把 Secret Key 放入 `TURNSTILE_SECRET`。Turnstile Widget 的主机名为 `cinesigil0.github.io`。
5. 重新部署 Waline，再访问其 `/ui/register` 注册站长账号。确认能进入管理页后，把公开 Waline 地址和 Turnstile Site Key 写入 GitHub 仓库变量，重新发布博客。
6. 线上打开一篇笔记，发一条验收评论。在后台确认它待审核，批准后用未登录窗口复查。最后删除验收评论。

评论框禁用 Base64 图片上传，站长图片按下文发布。删除整个评论数据库前先导出数据。`services/waline/rollback.sql` 会删除专用评论表、用户及计数。

## Cloudflare 图片 CDN

在 Cloudflare Pages 建立一个 Git 集成项目，选择博客仓库及 `main`，框架选 **None**，构建命令填 `npm run build:media`，输出目录填 `media-build`。

项目给出的地址若为 `https://<project>.pages.dev`，设置 GitHub 变量 `IMAGE_CDN_BASE=https://<project>.pages.dev/images` 并重新发布。今后的笔记图片放在 `source/images/`，可以用 CDN 完整 URL，也可以用 GitHub Pages 的本地路径 `/images/文件名`。图片替换建议使用新文件名。

## 主题选项

当前主题启用了本地搜索、目录和滚动进度、代码工具栏、系统明暗联动、阅读模式、图片灯箱、代码与浮层提示、分享、阅读时长、标签与分类归档、相关文章、系列、MathJax、Mermaid、Chart.js、ABC 记谱、Open Graph 和结构化数据。MathJax 与 ABC 记谱按页启用，可分别在文章头部添加 `mathjax: true` 或 `abcjs: true`。Hexo 同时生成 Atom 和 sitemap。

搜索、评论、数学渲染和灯箱等选项各有不同实现。替换供应商前参阅 [Butterfly 配置文档](https://butterfly.js.org/posts/4aa8abbe/)。
