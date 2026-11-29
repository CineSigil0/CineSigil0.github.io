---
title: 第 2 章 序列 · 1/15
date: '2026-11-29 08:13:00'
description: Python 学习笔记，第 2 章 序列。
cover: /images/covers/fluent-71859e2a3c-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 26f341df50d48c2a
obsidian_day: '2026-11-29'
obsidian_order: 14
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>晃晃斑（第三世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e33d0a8ebf-1/">下一章</a> · 本章原文

## 本章重点线索

- 从内存结构与可变性两条线比较序列，分清容器序列和扁平序列。
- 沿着推导式、解包、模式匹配和切片，学习怎样读取和构造序列。
- 用嵌套棋盘和元组中的列表追踪引用，最后再按操作特点选择列表、数组或队列。

> 正如你可能已经注意到的，本章前面提到的若干操作，对文本、列表和表格都适用。文本、列表和表格合称为 *trains*。[…] `FOR` 命令同样适用于这几类对象。<br>
> ——Leo Geurts, Lambert Meertens, Steven Pemberton, _ABC Programmer’s Handbook_<sup><a href="#fn-c686b3c7b2">11</a></sup>

在创建 Python 之前，Guido 曾参与 ABC 语言的开发——那是一个为初学者设计编程环境的、历时 10 年的研究项目。ABC 引入了许多今天我们称之为 “Pythonic” 的理念：对不同类型序列的一般化操作、内建的元组与映射类型、用缩进表示结构、无须变量声明的强类型等等。Python 之所以如此易用，绝非巧合。

Python 从 ABC 那里继承了对“序列”的统一处理方式。字符串、列表、字节序列、数组、XML 元素以及数据库查询结果等对象，都可复用一系列通用的序列操作，例如迭代、切片、排序和拼接。


<aside class="fluent-callout" data-kind="note"><strong>学习补注</strong>

这里强调接口的共性。具体类型只需实现它支持的操作。例如有些查询结果只提供迭代，`deque` 支持整数下标，但直接传入切片会报错。

</aside>


理解 Python 中各种各样的序列类型，可以避免我们一遍遍“重新造轮子”；而它们共同的接口，又能启发我们设计出正确支持并利用现有与未来序列类型的 API。

本章的大部分内容适用于“序列”这一整体概念：从大家熟悉的 `list`，到 Python 3 中加入的 `str` 和 `bytes` 类型。我们也会讨论列表、元组、数组和队列的具体问题，不过 Unicode 字符串和字节序列的细节放在第 4 章讲解。此外，本章关注的是“开箱即用”的序列类型；如何创建你自己的序列类型，将在第 12 章讨论。

本章将要覆盖的主要主题有：

- 列表推导式，以及生成器表达式的基础

- 把元组当作“记录”使用，和把元组当作只读列表使用，这两种用法的区别

- 序列解包与序列模式

- 从切片读取、向切片写入

- 特化的序列类型，比如数组和队列

## 本章有哪些新增内容

本章介绍 Python 3.10 新增的序列模式匹配。

其他变化不是“新增”而是对第一版的改进：

- 新增了一张序列内部结构的示意图，并用它对比“容器序列”和“扁平序列”

- 简要比较了 `list` 和 `tuple` 在性能和存储特性上的差异

- 说明了“包含可变元素的元组”可能带来的问题，以及在需要时如何把它们检测出来


关于“命名元组”的内容被移到了第 5 章第 169 页的 “Classic Named Tuples”，在那里会把它们和 `typing.NamedTuple` 以及 `@dataclass` 做比较。

为了给新内容腾出篇幅，同时控制全书页数，第一版中“Managing Ordered Sequences with Bisect”（用 `bisect` 管理有序序列）一节，现在移到了 fluentpython.com 的配套网站上。

---

## 内建序列概览

标准库提供了多种序列类型。以下类型在 CPython 中由 C 实现。

**容器序列（container sequences）**<br>
可以保存不同类型的元素，包括嵌套容器。典型例子：`list`、`tuple`、`collections.deque`。

**扁平序列（flat sequences）**<br>
只能保存一种简单类型的元素。典型例子：`str`、`bytes`、`array.array`。

容器序列保存对象的**引用**，所引用的对象可以是任意类型。扁平序列在自己的内存块里直接保存元素的**值**，每一项在存储时无须成为一个独立的 Python 对象。见图 2-1。

<img src="/images/fluent-python/1e46fdeb5ba439de.webp" alt="图2-1 元组与数组的内存示意图">

*图 2-1 · 元组和数组的简化内存布局。图左的元组保存三个引用，分别指向 `9.46`、`'cat'` 和列表 `[2.08, 4.29]`。列表又引用两个浮点对象。图右的 `array('d', [9.46, 2.08, 4.29])` 把三个 C 双精度值连续存入缓冲区。对象头和缓冲区的相对位置是示意，图中尺寸不按实际比例。*


因此，扁平序列更为紧凑，但它们只能保存诸如字节、整数、浮点数之类的底层机器值。


<aside class="fluent-callout" data-kind="tip"><strong>以 CPython 的浮点对象为例</strong>

对象头保存元数据。示意图采用的 64 位 CPython 布局里，`float` 有三个字段，每个占 8 字节。

- `ob_refcnt` 保存引用计数。
- `ob_type` 指向对象的类型。
- `ob_fval` 是存储浮点值的 C `double`。

存储一组各自独立的浮点数时，元组需要存引用，被引用的浮点对象也各有对象头。数组的缓冲区直接存 C 数值，省下了每个元素对应的引用和对象头。重复引用同一个浮点对象时，元组可以共享该对象。

</aside>


---

## 以“可变性”对序列进行分组

另一种给序列类型分组的方式是看它们是否可变：

**可变序列（mutable sequences）**<br>
例如：`list`、`bytearray`、`array.array` 和 `collections.deque`。

**不可变序列（immutable sequences）**<br>
例如：`tuple`、`str` 和 `bytes`。

图 2-2 展示了可变序列接口如何继承通用序列接口，并增加写入、删除等操作。`Sequence` 只约定序列的读取行为，实现这一接口的对象仍可能可变。需要注意的是，内建的具体序列类型其实并没有把 `Sequence` 或 `MutableSequence` 这两个抽象基类（ABC）写在继承列表里；它们是通过“注册”的方式成为这些 ABC 的**虚拟子类**——这一点会在第 13 章详细说明。作为虚拟子类，`tuple` 和 `list` 也能通过下面这种检测：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from collections import abc</span>
<span class="terminal-input">&gt;&gt;&gt; issubclass(tuple, abc.Sequence)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; issubclass(list, abc.MutableSequence)</span>
<span class="terminal-output">True</span></code></pre>


<img src="/images/fluent-python/1c756c089ed658f9.webp" alt="图2-2 序列与可变序列彩色类图">

*图 2-2 · `collections.abc` 的序列接口。基类画在左侧，空心三角从子类指向基类。原图用斜体表示抽象类和抽象方法，`Collection` 和 `Reversible` 均自 Python 3.6 提供。*


<aside class="fluent-callout" data-kind="note"><strong>图中的抽象方法</strong>

`Collection` 要求 `__contains__`、`__len__` 和 `__iter__`。`Reversible` 增加抽象的 `__reversed__`。`Sequence` 提供迭代、成员检测和反向迭代的现成实现，仍需要 `__len__` 与 `__getitem__`。`MutableSequence` 还需要 `__setitem__`、`__delitem__` 和 `insert`。 [Python · 容器抽象基类](https://docs.python.org/3.10/library/collections.abc.html)

</aside>


记住这两个常见的维度：**可变 vs 不可变**，**容器型 vs 扁平型**。它们有助于你把已知序列类型上的经验推广到其他类型上。

最基础的序列类型是 `list`：一个可变的容器。我假定你已经对列表非常熟悉，所以我们会直接进入“列表推导式”这一主题——这是一种很强大的构建列表的方式，只是因为语法起初看起来有点奇怪，常常被低估。掌握列表推导式之后，就自然走向“生成器表达式”，它们除了其他用途，还可以为任意序列类型“按需生成”元素。本节接下来就专门讲这两种工具。

---

## 脚注

<div class="fluent-footnote" id="fn-c686b3c7b2">

11. Leo Geurts、Lambert Meertens、Steven Pemberton，《ABC Programmer’s Handbook》，Bosko Books，第 8 页。

</div>

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-2/">第 2 章 序列 · 2/15</a>
