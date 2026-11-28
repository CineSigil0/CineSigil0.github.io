# TheCineSigil 的技术笔记

Markdown 笔记由 Hexo 构建，使用 Butterfly 主题，通过 GitHub Actions 发布到 GitHub Pages。

## 本地预览

需要 Node.js 20.19 或更新版本，GitHub Actions 使用 Node.js 24。

```bash
npm ci
npm run dev
```

默认预览地址为 http://localhost:4000。

## 写笔记

```bash
npm run new -- my-note
npm run build
```

在 `source/_posts/my-note.md` 中填写标题和正文。图片可放在 `source/images/`，Markdown 使用 `/images/文件名`。推送源码到 `main` 后，Pages 工作流会重新发布。

## 修改站点

- `_config.yml` 管理站点信息、文章路径、搜索索引、订阅与站点地图。
- `_config.butterfly.yml` 管理导航、首页、代码工具栏、目录、暗色和扩展功能。
- `source/css/notebook.css` 管理晨雾封面布局、卡片样式以及明暗配色。
- `source/_data/link.yml` 管理链接页内容。
- `source/images/daybreak.webp` 是使用内置 ImageGen 生成的现用封面，采用晨雾湖景、浅鼠尾草绿、米白天空与左侧留白。
- `source/images/aurora.webp` 是使用内置 ImageGen 生成的旧版封面。提示词要点为电影感的黄昏高山湖泊、松林、翡翠色极光和暖色水面反光，左侧预留标题空间，不在图中生成字样。
- GitHub 公开仓库中的源码和站点均可访问。私人笔记保存在发布目录以外。

## 验收

首页搜索 `Profile`，从结果进入 Spring Boot 笔记，检查目录跳转与复制按钮。滚动后用右下角按钮切换暗色，刷新确认记忆设置。另可访问 `/atom.xml`、`/sitemap.xml`、`/archives/` 和 `/404.html`。

评论服务、图床和 Cloudflare 配置见 [部署说明](docs/DEPLOY.md)。
