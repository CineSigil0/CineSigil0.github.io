---
title: 第 2 章 序列 · 8/15
date: '2026-11-29 08:20:00'
description: Python 学习笔记，第 2 章 序列。
cover: /images/covers/fluent-71859e2a3c-8.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 26f341df50d48c2a
obsidian_day: '2026-11-29'
obsidian_order: 21
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>晃晃斑（第三世代）</li></ol></nav>

## 切片

`list`、`tuple`、`str` 等 Python 序列类型都有一个共同点，就是支持切片。切片的作用比大多数人想象的更广。

本节介绍切片的高级用法。如何在自定义类中实现切片，会在第 12 章讲解。本篇着眼于使用现成的类，第三篇再讨论如何创建自己的类。

### 为什么切片与范围排除终点

切片和范围都采用不含终点的 Python 惯例。这与 Python、C 以及许多其他语言从零开始的索引方式十分契合。这个约定带来了几项便利。

- 只给终点时，可以一眼看出切片或范围的项数。例如，`range(3)` 和 `my_list[:3]` 都给出三项。
- 给出起点和终点时，可以用 `stop - start` 算出项数。
- 在索引 `x` 处可以把序列分成互不重叠的两部分，只要取 `my_list[:x]` 和 `my_list[x:]`。例如：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; l = [10, 20, 30, 40, 50, 60]</span>
<span class="terminal-input">&gt;&gt;&gt; l[:2]  # 在索引 2 处切开</span>
<span class="terminal-output">[10, 20]</span>
<span class="terminal-input">&gt;&gt;&gt; l[2:]</span>
<span class="terminal-output">[30, 40, 50, 60]</span>
<span class="terminal-input">&gt;&gt;&gt; l[:3]  # 在索引 3 处切开</span>
<span class="terminal-output">[10, 20, 30]</span>
<span class="terminal-input">&gt;&gt;&gt; l[3:]</span>
<span class="terminal-output">[40, 50, 60]</span></code></pre>


荷兰计算机科学家 Edsger W. Dijkstra 对这个约定作过精彩论证，见<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-14/#%E7%AC%AC-2-%E7%AB%A0%E5%BB%B6%E4%BC%B8%E9%98%85%E8%AF%BB">延伸阅读</a>最后一条。

现在来仔细看看 Python 怎样解释切片语法。


<aside class="fluent-callout" data-kind="note"><strong>学习补注</strong>

`stop - start` 适用于步长为 1、端点已规范化且终点不早于起点的情形。对列表而言，索引越界会被裁剪，负索引会换算，其他步长也会改变项数。具体可以通过 `len(range(*slice(a, b, c).indices(len(seq))))` 检查。

</aside>


### slice 对象

用 `s[a:b:c]` 可以指定步幅，也就是步长 `c`，从而让切片跳过一些元素。步长也可以是负数，这样就会按相反的方向取元素。下面三个例子说明这一点。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; s = &#39;bicycle&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; s[::3]</span>
<span class="terminal-output">&#39;bye&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; s[::-1]</span>
<span class="terminal-output">&#39;elcycib&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; s[::-2]</span>
<span class="terminal-output">&#39;eccb&#39;</span></code></pre>


第 1 章还有一个例子。我们用 `deck[12::13]` 取出一副未洗过的牌里的所有 A。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; deck[12::13]</span>
<span class="terminal-output">[Card(rank=&#39;A&#39;, suit=&#39;spades&#39;), Card(rank=&#39;A&#39;, suit=&#39;diamonds&#39;),</span>
<span class="terminal-output"> Card(rank=&#39;A&#39;, suit=&#39;clubs&#39;), Card(rank=&#39;A&#39;, suit=&#39;hearts&#39;)]</span></code></pre>


`a:b:c` 这种写法只有在 `[]` 作为索引运算符使用时才有效，它产生一个切片对象 `slice(a, b, c)`。为了对 `seq[start:stop:step]` 求值，对于普通实例，Python 会把 `slice(start, stop, step)` 送入其类型的下标协议。相应的查询可以写成 `type(seq).__getitem__(seq, slice(start, stop, step))`。即使你不打算实现自己的序列类型，了解切片对象也有用，因为你可以给切片取名字，就像在电子表格中给单元格区域命名一样。

假设需要解析示例 2-13 中以普通文本文件保存的发票。可以给每个切片命名，省去代码里散落的索引数字。看看示例末尾的 `for` 循环有多好读。

**示例 2-13 · 从纯文本发票中提取明细**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; invoice = &quot;&quot;&quot;</span>
<span class="terminal-input">... 0.....6.................................40........52...55........</span>
<span class="terminal-input">... 1909  Pimoroni PiBrella                     $17.50   3     $52.50</span>
<span class="terminal-input">... 1489  6mm Tactile Switch x20                 $4.95   2      $9.90</span>
<span class="terminal-input">... 1510  Panavise Jr. - PV-201                 $28.00   1     $28.00</span>
<span class="terminal-input">... 1601  PiTFT Mini Kit 320x240                $34.95   1     $34.95</span>
<span class="terminal-input">... &quot;&quot;&quot;</span>
<span class="terminal-input">&gt;&gt;&gt; SKU = slice(0, 6)</span>
<span class="terminal-input">&gt;&gt;&gt; DESCRIPTION = slice(6, 40)</span>
<span class="terminal-input">&gt;&gt;&gt; UNIT_PRICE = slice(40, 52)</span>
<span class="terminal-input">&gt;&gt;&gt; QUANTITY = slice(52, 55)</span>
<span class="terminal-input">&gt;&gt;&gt; ITEM_TOTAL = slice(55, None)</span>
<span class="terminal-input">&gt;&gt;&gt; line_items = invoice.split(&#39;\n&#39;)[2:]</span>
<span class="terminal-input">&gt;&gt;&gt; for item in line_items:</span>
<span class="terminal-input">...     print(item[UNIT_PRICE], item[DESCRIPTION])</span>
<span class="terminal-input">...</span>
<span class="terminal-output">    $17.50   Pimoroni PiBrella</span>
<span class="terminal-output">     $4.95   6mm Tactile Switch x20</span>
<span class="terminal-output">    $28.00   Panavise Jr. - PV-201</span>
<span class="terminal-output">    $34.95   PiTFT Mini Kit 320x240</span>
<span class="terminal-output">&lt;BLANKLINE&gt;</span></code></pre>


后续讨论如何创建可切片的自定义序列时，我们会再次遇到切片对象。就使用而言，切片还有多维切片和省略号 `...` 等用法。下面接着讲。

### 多维切片与省略号

`[]` 运算符也可以接收以逗号分隔的多个索引或切片。负责处理 `[]` 运算的特殊方法 `__getitem__` 和 `__setitem__` 会把 `a[i, j]` 中的索引作为一个元组接收。也就是说，对 `a[i, j]` 求值时，Python 会调用 `a.__getitem__((i, j))`。

第三方库 NumPy 就利用了这个机制。对于二维 `numpy.ndarray`，可以用 `a[i, j]` 获取一个元素，用 `a[m:n, k:l]` 取得二维切片。本章后面的示例 2-22 展示了这种写法。

`list`、`tuple`、`str` 等常见内置序列接受一个整数或切片对象。多维 `memoryview` 接受一组整数来访问单个元素，也就是稍后示例 2-20 的 `m2[1, 1]`。它和 NumPy 的多维切片能力不同。<sup><a href="#fn-184d6b2da4">2</a></sup>

省略号要写成三个英文句点 `...`，有别于字符 `…`（Unicode U+2026）。Python 的解析器把 `...` 识别为一个记号，代表 `Ellipsis` 对象。这是 `ellipsis` 类的唯一实例。<sup><a href="#fn-7e0d0fc168">3</a></sup> 因此，它可以作为函数实参，也可以作为切片说明的一部分，例如 `f(a, ..., z)` 或 `a[i:...]`。

NumPy 用 `...` 简化多维数组切片。例如，如果 `x` 是一个四维数组，`x[i, ...]` 就是 `x[i, :, :, :,]` 的简写。详见 NumPy 的「快速入门」。

在写这段文字时，我还不知道 Python 标准库中有使用 `Ellipsis` 或多维索引与切片的地方。如果你发现了，请告诉我。这些语法特性为用户自定义类型和 NumPy 这样的扩展提供支持。


<aside class="fluent-callout" data-kind="note"><strong>学习补注</strong>

本章后文的多维 `memoryview` 就演示了标准库的多维整数下标。省略号也在 `tuple[int, ...]` 这样的类型注解中有用途。

</aside>


切片既能从序列中提取数据，也能原地修改可变序列，省去从头重建序列。




### 切片赋值

在赋值语句左边使用切片，或者把切片写成 `del` 的目标，可以原地给可变序列插入、删去或改写一段内容。下面几个例子展示了这种语法的用途。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; l = list(range(10))</span>
<span class="terminal-input">&gt;&gt;&gt; l</span>
<span class="terminal-output">[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]</span>
<span class="terminal-input">&gt;&gt;&gt; l[2:5] = [20, 30]</span>
<span class="terminal-input">&gt;&gt;&gt; l</span>
<span class="terminal-output">[0, 1, 20, 30, 5, 6, 7, 8, 9]</span>
<span class="terminal-input">&gt;&gt;&gt; del l[5:7]</span>
<span class="terminal-input">&gt;&gt;&gt; l</span>
<span class="terminal-output">[0, 1, 20, 30, 5, 8, 9]</span>
<span class="terminal-input">&gt;&gt;&gt; l[3::2] = [11, 22]</span>
<span class="terminal-input">&gt;&gt;&gt; l</span>
<span class="terminal-output">[0, 1, 20, 11, 5, 22, 9]</span>
<span class="terminal-input">&gt;&gt;&gt; l[2:5] = 100</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  File &quot;&lt;stdin&gt;&quot;, line 1, in &lt;module&gt;</span>
<span class="terminal-error">TypeError: can only assign an iterable</span>
<span class="terminal-input">&gt;&gt;&gt; l[2:5] = [100]</span>
<span class="terminal-input">&gt;&gt;&gt; l</span>
<span class="terminal-output">[0, 1, 100, 22, 9]</span></code></pre>


对内置列表的切片赋值，右边必须是可迭代对象，即使只有一项也是如此。对步长不为 1 的扩展切片，右侧的项数还要和左侧选中的槽位数相同。其他类型可要求更具体的输入，例如 `array.array` 的切片赋值要求同类型码的数组。 [Python · 可变序列操作](https://docs.python.org/3.10/library/stdtypes.html#mutable-sequence-types) · [Python · array](https://docs.python.org/3.10/library/array.html)

拼接是序列的一种常用操作。Python 入门教程会介绍如何用 `+` 和 `*` 拼接序列。它们的行为还有一些容易忽略的细节，下面就来讨论。

## 对序列使用 + 和 *

Python 程序员通常期待序列支持 `+` 和 `*`。通常，`+` 两边的操作数必须属于同一种序列类型。两边都保持原样，拼接的结果是一个同类型的序列。

要把同一个序列的多份副本拼接起来，可以把它乘以一个整数。结果同样是一个序列。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; l = [1, 2, 3]</span>
<span class="terminal-input">&gt;&gt;&gt; l * 5</span>
<span class="terminal-output">[1, 2, 3, 1, 2, 3, 1, 2, 3, 1, 2, 3, 1, 2, 3]</span>
<span class="terminal-input">&gt;&gt;&gt; 5 * &#39;abcd&#39;</span>
<span class="terminal-output">&#39;abcdabcdabcdabcdabcd&#39;</span></code></pre>


`+` 和 `*` 都会返回序列结果，且不会修改操作数。

## 脚注

<div class="fluent-footnote" id="fn-184d6b2da4">

2. 后续的「内存视图」会展示经过特殊构造后拥有多个维度的内存视图。

</div>

<div class="fluent-footnote" id="fn-7e0d0fc168">

3. 类名 `ellipsis` 确实全是小写。它的实例是内置对象 `Ellipsis`，正如类名 `bool` 是小写，而它的实例叫 `True` 和 `False`。

</div>

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-9/">第 2 章 序列 · 9/15</a>
