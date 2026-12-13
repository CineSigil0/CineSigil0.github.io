---
title: 后记
date: '2026-12-13 08:04:00'
description: Python 学习笔记，后记。
cover: /images/covers/fluent-beb9a0fbff-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 8eed928ac393250d
obsidian_day: '2026-12-13'
obsidian_order: 125
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>卡拉卡拉（第一世代）</li><li>嘎啦嘎啦（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-8d098414f4-1/">第 24 章</a>

## Python 社区如何改进协作文档

> Python 是一门面向知情、自愿的成年人的语言。<br>
> ——Plone 联合创始人 Alan Runyan

Alan 言简意赅，道出了 Python 最好的品质之一。它尽量少碍事，让你放手做该做的事。这也意味着，它很少提供手段来限制别人怎样使用你的代码和代码创建的对象。

走过三十年，Python 仍在普及。当然，它也有缺点。Luciano Ramalho 提到标准库命名不统一，有 `CamelCase`、`snake_case`，还有直接连写的单词。但语言定义和标准库只是整个生态的一部分。其中最宝贵的是由用户和贡献者组成的社区。

Luciano Ramalho 记录过一次社区协作。整理 `asyncio` 示例时，他遇到了文档表达的问题。它的 API 提供很多函数，其中几十个是协程函数。调用这些函数会得到可等待的结果，本笔记第一版用 `yield from` 驱动它们，这一版用 `await`。如果调用普通函数得到的只是一个普通值，就不能直接等待那个值。文档虽然有说明，有时却要读上几段才知道某个函数是否为协程。他便在 python-tulip 邮件列表上发了一封题为「提议让 `asyncio` 文档中的协程更醒目」的邮件。

参加讨论的有 `asyncio` 核心开发者 Victor Stinner、`aiohttp` 的主要作者 Andrew Svetlov、Tornado 的首席开发者 Ben Darnell，以及 Twisted 的创始人 Glyph Lefkowitz。Darnell 提出做法，Alexander Shorin 说明怎样用 Sphinx 实现，Stinner 补上配置和标记。从问题提出到整套在线 `asyncio` 文档加上今天仍可看到的协程标记，还不到十二小时。

这件事并非发生在什么小圈子里。谁都可以加入 python-tulip。Ramalho 提建议前也只发过几次帖子。这是一群真正愿意接纳新成员、听取新想法的人。Guido van Rossum 以前常在这个邮件列表出没，还经常回答基本问题。

另一个例子是 Python 软件基金会（PSF）一直在努力提高社区的多样性，而且已有令人鼓舞的成果。Jessica McKellar 和 Lynn Root 在 2013–2014 年度成为首批当选基金会董事的女性。2015 年，Diana Clarke 主持了在蒙特利尔举办的北美 PyCon，约三分之一的演讲者是女性。PyLadies 成了一项遍及全球的运动。Ramalho 特别提到了巴西的多个 PyLadies 分会。

如果你也使用 Python，却还没参加过社区活动，也可以试一试。找找当地的 PyLadies 或 Python 用户组（PUG）。附近还没有的话，可以自己组建一个。到处都有人用 Python，你会找到同伴。有条件就去现场，也可以参加实时线上活动。线上会议的场次之间也有交流机会。Ramalho 还推荐了定期邀请海外演讲者的 PythonBrasil。和其他 Python 使用者来往，除了交流知识，还可能找到实实在在的工作机会，结下真正的友谊。

Ramalho 用父亲 Jairo 的一句葡萄牙语 *Só erra quem trabalha* 概括写作体会，意思是「只有做事的人才会犯错」。他的经验是先动手，再让读者、审阅者和编辑一起找出问题。第一版预览刚发布就有人报告错字，之后又陆续收到更正。外部反馈能找出作者自己难以发现的含糊和错误。

## Python 风格、工具与后续练习

最后推荐一些讨论「什么是 Python 风格」的资料，这也是本笔记一直试图回答的问题。

- Brandon Rhodes 是一位出色的 Python 教师。他的演讲 *A Python Æsthetic: Beauty and Why I Python* 从标题就开始讲究，甚至特地用了 Unicode 字符 U+00C6（拉丁大写字母 AE，Æ）。另一位名师 Raymond Hettinger 在 2013 年美国 PyCon 谈了 Python 代码之美，演讲题为 *Transforming Code into Beautiful, Idiomatic Python*。
- Ian Lee 在 Python-ideas 发起的 *Evolution of Style Guides* 很值得读。Lee 曾维护检查 PEP 8 格式的 `pep8` 包。Ramalho 使用过的 `flake8` 当时封装了 `pep8`、Pyflakes 和 Ned Batchelder 的 McCabe 复杂度插件。除 PEP 8 外，广有影响的指南包括 Google Python Style Guide 和 Pocoo Styleguide。Pocoo 团队还带来了 Flake、Sphinx 和 Jinja 2 等库。
- *The Hitchhiker’s Guide to Python!* 是一部由多人协作编写的 Python 风格指南。贡献最多的是 Kenneth Reitz，他以很有 Python 风格的 Requests 包赢得了社区的喜爱。David Goodger 在 2008 年美国 PyCon 的教程 *Code Like a Pythonista: Idiomatic Python* 有约三十页打印讲义。他还创建了 reStructuredText 和 Docutils，两者都是 Sphinx 的基础。MongoDB 等许多项目也用 Sphinx 编写官方文档。
- Martijn Faassen 的 *What is Pythonic?* 直接讨论了这个问题。他的文章写于 2005 年，Python 邮件列表的一场同名讨论始于 2003 年。此后，Python 风格的观念并没有变太多，语言本身也一样。另一场相关讨论是 *Pythonic way to sum n-th list element?*。
- Georg Brandl 撰写了 PEP 3099《Python 3000 中不会改变的事》，汇集了 Guido van Rossum 当时作为「仁慈的终身独裁者」（BDFL）发表的许多意见，解释 Python 3 大改之后为什么仍保留了一些基本选择。Python 3 曾长期被称为 Python 3000，结果比这个名字暗示的日期早来了几个世纪，让有些人大失所望。Guido 的 *Python Essays* 还列出了他亲自撰写的多篇文章。


<aside class="fluent-callout" data-kind="tip"><strong>学完这一系列之后</strong>

从一个自己熟悉的小程序选一段可以改善的代码。先写出必须满足的行为和边界，再尝试应用一个学到的概念，最后比较调用是否更容易理解、失败是否更容易定位。<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-782fb18381-1/">返回 Python 速查</a>

</aside>


---

本系列已更新完毕。
