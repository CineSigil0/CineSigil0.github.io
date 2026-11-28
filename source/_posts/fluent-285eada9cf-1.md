---
title: 第 1 章 Python 数据模型 · 1/6
date: '2026-11-28 08:07:00'
description: Python 学习笔记，第 1 章 Python 数据模型。
cover: /images/covers/fluent-285eada9cf-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 3921c93e8d665e1d
obsidian_day: '2026-11-28'
obsidian_order: 8
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>冷水猴（第五世代）</li><li>冷水猿（第五世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-1/">下一章</a> · 本章原文

## 本章重点线索

- 从 `len(deck)` 和 `deck[i]` 入手，看内置函数与语法如何调用特殊方法。
- 追踪 `FrenchDeck` 如何组合一个列表，并委托它完成长度和下标操作。
- 用二维向量串起 `repr`、`bool` 和运算符重载。

> Guido 对语言设计美学的把握令人惊叹。我见过许多优秀的语言设计者，他们能构造出在理论上很美、却没人会用的语言。Guido 是少数能把理论上的完美稍作让步，换来愉快编程体验的人。
>
> —— Jim Hugunin，Jython 创建者、AspectJ 共同创建者、.NET DLR 架构师<sup><a href="#fn-0f994e9b3c">1</a></sup>

Python 最优秀的特质之一就是它的<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-27d59e4ed6-1/">一致性</a>。使用 Python 一段时间之后，遇到没用过的特性，也常能从已有经验推断出它的用法。

如果你先学过另一门面向对象语言，可能会觉得 `len(collection)` 这种写法有些奇怪，因为你习惯的是 `collection.len()`。这个看似奇怪的写法只是冰山一角。理解它为何如此设计，就抓住了「Pythonic」写法的关键。这座冰山就是 **Python 数据模型**（Python Data Model）。它提供了一套接口，借助这套接口，自定义<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1c65aa72f8-1/">对象</a>也能配合 Python 最惯用的语法和语言特性。

你可以把数据模型看作对“Python 这套框架”的一种说明。它规定了语言中各种基本构件的接口，例如<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7d98c301a9-1/">序列</a>、<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-d73907bbc2-1/">函数</a>、<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-164c513967-1/">迭代器</a>、<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-48e4d3ac2b-1/">协程</a>、<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-06b72dd4a2-1/">类</a>、<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-172433ffc3-1/">上下文管理器</a>等等。

在使用<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0c30cfc2ec-1/">框架</a>时，我们会花大量时间去编写由框架调用的方法。当我们利用 Python 数据模型来构建新的类时，情况也是一样。Python 解释器会调用一些特殊方法来完成对象的基本操作，这些操作往往是由某种特殊语法触发的。这些特殊方法的名字总是以前后各两个下划线包围。例如，特殊方法 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b3fdcc9e31-1/">__getitem__</a> 支持 `obj[key]` 这种语法。求值 `my_collection[key]` 时，解释器查找 `my_collection` 的类型提供的 `__getitem__`，再以该对象为接收者、以 `key` 为下标调用它。

当我们希望自定义的对象能够支持并参与到一些最基础的语言构造中时，就会去实现这些特殊方法，比如：

- <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-806d5cd346-1/">容器类型（collections）</a>
- <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-37235c64a7-1/">属性访问</a>
- 迭代（包括使用 `async for` 的异步迭代）
- <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-8672f3919d-1/">运算符重载</a>
- 函数和方法调用
- <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-97de5cf34b-1/">字符串表示与格式化</a>
- <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-60a8c826f6-1/">使用 <code>await</code> 的异步编程</a>
- <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b04bdaeea1-1/">对象的创建与销毁</a>
- 使用 `with` 或 `async with` 语句的<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-100c0fd1e0-1/">受管上下文</a>（managed contexts）

------


<aside class="fluent-callout" data-kind="tip"><strong>魔法方法与 Dunder</strong>

术语 *magic method* 是 *special method*（特殊方法）的俗称。但如果我们要谈到某个具体的方法，比如 `__getitem__`，该怎么说呢？我从作家兼讲师 Steve Holden 那里学到，可以读成 “dunder-getitem”。其中 “dunder” 是 “double underscore before and after”（前后各两个下划线）的缩写。这也就是为什么这些特殊方法有时也被称为 *dunder methods*（dunder 方法）。

《The Python Language Reference》中的 “Lexical Analysis” 一章警告说：**在任何上下文中，对形如 `__*__` 的名字的任何使用，如果不遵循文档中明确说明的用法，都可能在没有任何警告的情况下失效。**

</aside>


## What’s New in This Chapter

本章相较于第一版改动不大，因为它是对 Python 数据模型的入门介绍，而这一部分本身相当稳定。主要的变动有：

- 在第 15 页的“特殊方法概览”表格中，加入了支持异步编程及其他新特性的特殊方法。
- 在第 14 页的“Collection API”中新增了图 1-2，用来展示特殊方法的用法，其中包括 Python 3.6 中引入的抽象基类 `collections.abc.Collection`。

此外，在本章以及第二版全书中，我都采用了 Python 3.6 引入的 f-字符串语法。与较早的字符串格式化方式——`str.format()` 方法和 `%` 运算符——相比，f-字符串通常更加易读，也往往更为方便。


<aside class="fluent-callout" data-kind="tip"><strong>什么时候继续用 str.format()</strong>

继续使用 `my_fmt.format()` 的一个理由是：当 `my_fmt` 的定义必须和实际执行格式化操作的代码位置分离时。比如，`my_fmt` 包含多行内容，更适合定义成一个常量；或者它必须来自配置文件，或者来自数据库。这些都是确实存在的需求，但并不会经常遇到。

</aside>


## 脚注

<div class="fluent-footnote" id="fn-0f994e9b3c">

1. 引文出自 Jim Hugunin 为 Samuele Pedroni 和 Noel Rappin 合著的《Jython Essentials》（O’Reilly）所写的序言 *Story of Jython*。

</div>

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-2/">第 1 章 Python 数据模型 · 2/6</a>
