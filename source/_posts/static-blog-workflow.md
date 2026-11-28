---
title: 用 Markdown 发布一篇技术笔记
date: 2026-11-27 18:00:00
description: 记录从新建笔记、本地预览到 GitHub Pages 发布的完整流程。
categories: [博客维护]
tags: [Hexo, GitHub Pages, 部署]
cover: /images/covers/hexo-workshop.webp
---

## 新建笔记

在项目目录执行下面的命令，再编辑 `source/_posts/` 中的新文件。

```bash
npm run new -- my-first-note
npm run dev
```

标题、日期、分类和标签写在文件开头的 YAML 中。正文用二级标题组织，主题会据此生成文章目录。

## 本地预览

浏览器打开 `http://localhost:4000`。先确认代码块、图片和目录，再检查正文是否包含只在本机有效的文件路径。

{% note info %}
在归档、分类和本地搜索中打开同一篇文章，都应到达同一链接。
{% endnote %}

## 发布到 GitHub Pages

将源码推送到 `main` 后，GitHub Actions 会重新构建站点。部署完成后，用线上链接检查新文章和本地搜索。

{% timeline 发布顺序,green %}
<!-- timeline 编辑 -->
写入标题、分类和正文，并检查图片链接。
<!-- endtimeline -->
<!-- timeline 预览 -->
访问本地站点，检查目录、代码块和正文。
<!-- endtimeline -->
<!-- timeline 发布 -->
等待 GitHub Actions 完成后，打开文章的线上地址复核。
<!-- endtimeline -->
{% endtimeline %}
