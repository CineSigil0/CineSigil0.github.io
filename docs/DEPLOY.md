# 发布博客、评论和图片

## GitHub Pages

站点为 https://cinesigil0.github.io/。推送 `main` 会构建并发布。修改仓库变量后，在 Actions 中手动执行 **GitHub Pages** 工作流。

公开仓库变量可填：

| 变量 | 用途 |
| --- | --- |
| `BLOG_COMMENTS_URL` | Supabase 评论 Edge Function 的公开 HTTPS 地址。为空时页面不展示评论表单 |
| `BLOG_TURNSTILE_SITE_KEY` | Cloudflare Turnstile 公开 Site Key |
| `IMAGE_CDN_BASE` | 图片 CDN 上 `images` 目录的 HTTPS 地址，不含文件名 |
| `CLOUDFLARE_ANALYTICS_TOKEN` | Cloudflare Web Analytics 的公开站点令牌 |
| `GOOGLE_SITE_VERIFICATION` | Search Console 网址前缀验证标签的公开 content 值 |

配置 CDN 时，首页横幅和文章卡片从 CDN 加载。变量为空时使用 `source/images/` 下的同份素材。图片原件随 GitHub Pages 发布。

## Supabase 评论与 Turnstile

1. 在 Supabase 免费项目的 SQL Editor 执行 `supabase/migrations/202611280001_blog_comments.sql`。该脚本建立专用评论表，开启 RLS 并收回公开客户端对表的直接权限。
2. 在 Edge Functions 部署 `blog-comments`，源码为 `supabase/functions/blog-comments/index.ts`。函数面向匿名访客，请关闭该函数的 **Verify JWT** 网关选项。函数自行核对浏览器来源、参数和 Turnstile。
3. 在 Supabase 的 Edge Function Secrets 添加 `TURNSTILE_SECRET`。数据库连接使用 Supabase 自动注入的服务端环境变量。公开 Site Key 放入 GitHub 的 `BLOG_TURNSTILE_SITE_KEY`。Turnstile 组件限定域名 `cinesigil0.github.io`，表单使用 `blog_comment` 动作。
4. 把函数的公开地址写入 GitHub 的 `BLOG_COMMENTS_URL`，重新运行 Pages 工作流。主题使用原生评论区位置，仅在允许评论的文章中加载。
5. 在 Supabase Table Editor 打开 `blog_comments`。新评论的 `status` 为 `pending`。审核后改成 `approved` 即可发布，改成 `hidden` 可下架。公开接口只返回已审核评论、昵称和时间，无需访客账号。

验收时先检查新评论进入待审状态，再批准后刷新文章，确认能公开显示。测试结束后可把验收评论设为 `hidden`。评论正文按纯文本显示。

## Cloudflare 图片 CDN

图床使用 Cloudflare Pages 的 Direct Upload，项目为 `cinesigil-notes-media`。线上博客的 GitHub 变量已设为 `IMAGE_CDN_BASE=https://cinesigil-notes-media.pages.dev/images`。

更新图床时，把新图片放到 `source/images/` 再生成上传目录：

```bash
npm run build:media
```

在 Cloudflare Pages 项目的 **Create deployment** 选择生产环境，将 `media-build/` 的内容打包上传。保留压缩包根目录的 `_headers` 和 `images/` 结构。发布后可在笔记中引用 `https://cinesigil-notes-media.pages.dev/images/文件名`，GitHub Pages 同时保留 `/images/文件名`。图片替换建议使用新文件名，已发布的图片缓存一天。

## 主题选项

当前主题启用了本地搜索、目录和滚动进度、代码工具栏、系统明暗联动、阅读模式、图片灯箱、代码与浮层提示、分享、阅读时长、标签与分类归档、相关文章、系列、MathJax、Mermaid、Chart.js、ABC 记谱、Open Graph 和结构化数据。MathJax 与 ABC 记谱按页启用，可分别在文章头部添加 `mathjax: true` 或 `abcjs: true`。Hexo 同时生成 Atom 和 sitemap。

搜索、评论、数学渲染和灯箱等选项各有不同实现。替换供应商前参阅 [Butterfly 配置文档](https://butterfly.js.org/posts/4aa8abbe/)。

## 浅色、音乐与离线阅读

全站默认浅色，手动切换保留浏览器中的选择。首页的打字效果和封面图片在主题配置里设置，曲线和鼠标点击效果在 `source/css/notebook.css` 与 `source/js/notebook.js`。点击效果遵循系统的减少动态效果偏好。

`source/music/` 使用 HTML 音频控件播放原创短音频，访问页面不会自动播放。PWA 的 manifest 和 Service Worker 位于 `source/`，支持在浏览器允许时安装，以及离线访问缓存中的页面。离线阅读的范围取决于已访问和缓存的内容，评论与访问统计需要联网。

## 评论管理页

`/admin/comments/` 使用站长 GitHub 账号登录。Supabase Auth 的 GitHub Provider 接入独立 OAuth App，GitHub 回调为 `<项目 URL>/auth/v1/callback`。Supabase 的 Redirect URLs 需要包含完整的后台地址。

部署 `supabase/functions/comment-admin/index.ts` 为 `comment-admin`，在服务端配置站长的 GitHub 数字 ID（`BLOG_ADMIN_GITHUB_ID`）。打开后台的公开构建配置需要在 GitHub 仓库配置项目的 `BLOG_SUPABASE_PUBLIC_KEY`（publishable key）。GitHub OAuth Client Secret 只进入 Supabase Auth 的 GitHub Provider 配置。

`supabase/migrations/202611280002_comment_moderation.sql` 只给服务角色增加更新评论状态的权限。评论由待审核列表通过后公开。已公开评论可以下架，已下架评论也可以重新通过。

## 社区页面与离线缓存

- 留言板位于 `/notes/guestbook/`。它和文章使用相同的 Supabase、Turnstile 和评论管理页。留言审核通过后才会进入弹幕。
- 在 `source/_data/shuoshuo.yml` 更新说说。追番记录写到 `source/_data/watchlist.yml`，用 `title`、`status` 和哔哩哔哩番剧链接 `url`。状态可用 `watching`、`completed`、`planned`。
- `/stats/` 在构建时读取公开文章元数据。真实流量数据在 Cloudflare Web Analytics 控制台查看。
- 归档、分类和标签之间使用 Butterfly PJAX。播放器里的「在独立标签页播放」可以在继续浏览站点时保持音乐播放。
- Service Worker 缓存站点静态资源和已访问页面。管理员页面、评论请求及音频范围请求走网络。验收离线缓存前先在线访问一次站点并确认 Service Worker 已激活。

## Obsidian Python 学习笔记定时发布

本机桌面上的对应 Obsidian 笔记库是内容来源。导入器只读顶层笔记、`概念解释` 下的 Markdown 及正文引用的图片。草稿备份、Obsidian 配置及 `BOOK` 原书文件不进入仓库。

```sh
node tools/import-fluent.cjs "/Users/mac/Desktop/笔记/Fluent python" --audit > /tmp/fluent-batch.json
# 根据 JSON 的 slug、topics 和 evolution 使用 ImageGen 制作每篇独立封面。
# 将各图保存为 source/images/covers/<slug>.webp。
python3 tools/sync-fluent-pokemon.py --plan /tmp/fluent-batch.json
node tools/import-fluent.cjs "/Users/mac/Desktop/笔记/Fluent python" --write
npm run build
node tools/verify-fluent.cjs
```

每篇 Obsidian 笔记对应一个完整页面。代码、例题、脚注和小测按原章节顺序导入，页面提供可折叠目录。阅读时长用于参考。写入按北京时间每天最多十篇，附件按内容去重，PNG/JPEG 会转成 WebP。Hexo 构建后检查目录锚点、旧链接、封面和预告。

旧分篇可一次性运行 `node tools/import-fluent.cjs "/Users/mac/Desktop/笔记/Fluent python" --migrate-published` 合并。每章保留首篇的网址，其他旧地址跳转到章内对应的小节。已发布的 Obsidian 来源发生修改时，导入器会要求先核对版本。自动化在能读取笔记库的本机运行，GitHub Actions 负责部署并重复验收。

进化链的名称取自 Obsidian 笔记，图鉴图通过 [PokéAPI 素材库](https://github.com/PokeAPI/sprites) 获取并存为站内小图。读者打开文章时加载站内资源。

线上入口为 `/notes/start-here/#python-notes`。学习入口及译稿索引并入笔记导航，技术文章保持原链接。章节原始来源为 Luciano Ramalho 的《Fluent Python》第二版，原作者署名保存在本说明中。
