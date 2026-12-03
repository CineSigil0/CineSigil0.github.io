---
title: 第 2 章 序列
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
obsidian_order: 6
obsidian_layout: complete
obsidian_redirects:
  fluent-71859e2a3c-10: 一道-赋值谜题
  fluent-71859e2a3c-2: 列表推导式与生成器表达式
  fluent-71859e2a3c-3: 生成器表达式（Generator-Expressions）
  fluent-71859e2a3c-4: 把元组当作不可变列表（Tuples-as-Immutable-Lists）
  fluent-71859e2a3c-5: Unpacking-Sequences-and-Iterables
  fluent-71859e2a3c-6: Pattern-Matching-with-Sequences
  fluent-71859e2a3c-7: Pattern-Matching-Sequences-in-an-Interpreter
  fluent-71859e2a3c-8: 切片
  fluent-71859e2a3c-9: 对序列使用-和
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>晃晃斑（第三世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e33d0a8ebf-1/">下一章</a>

## 内建序列、推导式与元组

### 本章重点线索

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


### 本章有哪些新增内容

本章介绍 Python 3.10 加入的[序列模式匹配](#Pattern-Matching-with-Sequences)。

其他变化不是“新增”而是对第一版的改进：

- 新增了一张序列内部结构的示意图，并用它对比“容器序列”和“扁平序列”

- 简要比较了 `list` 和 `tuple` 在性能和存储特性上的差异

- 说明了“包含可变元素的元组”可能带来的问题，以及在需要时如何把它们检测出来


关于“命名元组”的内容被移到了第 5 章第 169 页的 “Classic Named Tuples”，在那里会把它们和 `typing.NamedTuple` 以及 `@dataclass` 做比较。

为了给新内容腾出篇幅，同时控制全书页数，第一版中“Managing Ordered Sequences with Bisect”（用 `bisect` 管理有序序列）一节，现在移到了 fluentpython.com 的配套网站上。

---

### 内建序列概览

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

### 以“可变性”对序列进行分组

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

### 列表推导式与生成器表达式

构建序列的一条捷径，是使用**列表推导式**（目标是列表时）或**生成器表达式**（目标是其他序列时）。如果你没有在日常编码中经常使用这些语法形式，很可能就错过了不少让代码“更易读、通常也更快”的机会。

如果你对“更易读”这一说法心存怀疑，继续往下看——我会试着说服你。

为了简洁，很多 Python 程序员把“列表推导式”简称为 _listcomp_，把“生成器表达式”简称为 _genexp_。本笔记也会采用这两个词。

#### 列表推导式与可读性

做个小测试：下面两个例子，你觉得哪一个更易读，是示例 2-1 还是示例 2-2？

**示例 2-1：从字符串中构建 Unicode 码位列表**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; symbols = &#39;$¢£¥€¤&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; codes = []</span>
<span class="terminal-input">&gt;&gt;&gt; for symbol in symbols:</span>
<span class="terminal-input">...     codes.append(ord(symbol))</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; codes</span>
<span class="terminal-output">[36, 162, 163, 165, 8364, 164]</span></code></pre>


**示例 2-2：使用列表推导式，从字符串中构建 Unicode 码位列表**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; symbols = &#39;$¢£¥€¤&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; codes = [ord(symbol) for symbol in symbols]</span>
<span class="terminal-input">&gt;&gt;&gt; codes</span>
<span class="terminal-output">[36, 162, 163, 165, 8364, 164]</span></code></pre>


只要稍微懂一点 Python，就能看懂示例 2-1。不过，在了解 listcomp 之后，我觉得示例 2-2 更易读，因为它的“意图”表达得更直接。

`for` 循环的用途非常广泛：可以在序列中统计或筛选元素、计算各种聚合（求和、求平均值），以及执行一大堆其他任务。而示例 2-1 的那段代码，实际上只是“在不断往列表里添元素”。相比之下，listcomp 的语义要明确得多：它的目标始终是**建立一个新的列表**。

当然，你也完全有可能滥用列表推导式，写出让人看不懂的代码。我就见过有人只为了执行一段有副作用的代码块，而用 listcomp 去“遍历”一遍，却对生成的列表不做任何处理。如果你对生成的列表完全不用，那就不该使用这种语法。另外，请尽量让 listcomp 保持简短：如果一条列表推导式跨越了两行以上，通常最好把它拆开，或者干脆改写成普通的 `for` 循环。这里需要你自己的判断力：Python 和英文写作一样，并不存在绝对的“清晰写作规则”。


<aside class="fluent-callout" data-kind="tip"><strong>语法提示</strong>

在 `[]`、`{}` 或 `()` 里可以隐式续行，因此多行列表、推导式、元组或字典不需要行尾的反斜杠。反斜杠后如果多打一个空格，显式续行就会失效。逗号分隔的列表、字典等字面量通常允许保留可选的末尾逗号。给多行列表的最后一项留着逗号，下一位维护者就能直接添加新项，差异记录里也少一行改动。单元素元组的逗号有语法作用，例如 `(1,)` 是元组，`(1)` 是整数。

</aside>


---

#### 推导式和生成器表达式中的局部作用域

在 Python 3 中，列表推导式、生成器表达式，以及它们的“兄弟”集合推导式和字典推导式，都会有自己的局部作用域，用来保存 `for` 子句中绑定的变量。

通过「海象运算符」`:=` 创建的绑定是例外。如果执行到这条赋值，推导式结束后，外层仍可读到它。在推导式里，PEP 572 规定 `:=` 向外层作用域绑定名字，并遵从该作用域的 `global` 或 `nonlocal` 声明。以下例子在交互式会话的模块级作用域执行。生成器表达式中的赋值要等生成器运行到该表达式时才发生。<sup><a href="#fn-1097e2eb01">12</a></sup> [PEP 572 · 赋值目标的作用域](https://peps.python.org/pep-0572/#scope-of-the-target)


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; x = &#39;ABC&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; codes = [ord(x) for x in x]</span>
<span class="terminal-input">&gt;&gt;&gt; x</span>
<span class="terminal-output">&#39;ABC&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; codes</span>
<span class="terminal-output">[65, 66, 67]</span>
<span class="terminal-input">&gt;&gt;&gt; codes = [last := ord(c) for c in x]</span>
<span class="terminal-input">&gt;&gt;&gt; last</span>
<span class="terminal-output">67</span>
<span class="terminal-input">&gt;&gt;&gt; c</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  File &quot;&lt;stdin&gt;&quot;, line 1, in &lt;module&gt;</span>
<span class="terminal-error">NameError: name &#39;c&#39; is not defined</span></code></pre>


1. `x` 没有被“覆盖”：它仍然绑定在字符串 `'ABC'` 上。

2. `last` 依然存在。

3. `c` 消失了——它只在 listcomp 的内部存在。


列表推导式可以从序列或任意可迭代对象中，经过**过滤与变换**来生成新列表。内建函数 `filter` 和 `map` 也能完成类似工作，但可读性往往不如 listcomp，下面我们来比较一下。

---

#### Listcomp vs `map`/`filter`

当目标是得到一个列表时，listcomp 能表达 `map` 与 `filter` 组合的变换和过滤，也不必另写 `lambda`。来看示例 2-3。

**示例 2-3：用 listcomp 与 `map`/`filter` 生成同一份列表**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; symbols = &#39;$¢£¥€¤&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; beyond_ascii = [ord(s) for s in symbols if ord(s) &gt; 127]</span>
<span class="terminal-input">&gt;&gt;&gt; beyond_ascii</span>
<span class="terminal-output">[162, 163, 165, 8364, 164]</span>
<span class="terminal-input">&gt;&gt;&gt; beyond_ascii = list(filter(lambda c: c &gt; 127, map(ord, symbols)))</span>
<span class="terminal-input">&gt;&gt;&gt; beyond_ascii</span>
<span class="terminal-output">[162, 163, 165, 8364, 164]</span></code></pre>


我以前一直以为 `map` 和 `filter` 会比功能等价的 listcomp 更快，但 Alex Martelli 指出，至少在上面的示例中事实并非如此。代码仓库中 `02-array-seq/listcomp_speed.py` 这个脚本，就是一个比较 listcomp 和 `filter`/`map` 的简单速度测试。

关于 `map` 和 `filter`，我会在第 7 章再详细说明。接下来，我们把目光转向 listcomp 的另一个用途：**计算笛卡儿积**——即由两个或多个列表的所有元素组合而成的元组列表。

---

#### 笛卡儿积（Cartesian Products）

Listcomp 可以基于两个或多个可迭代对象的笛卡儿积来构建列表。笛卡儿积中的每一项，都是由各输入可迭代对象中的元素组合而成的一个元组。对可重复遍历的有限输入，这个积的组合数等于各输入长度之积。嵌套的 `for` 需要为每个外层元素重新遍历内层输入。若内层只是一次性迭代器，要先把它转换为可重复遍历的容器，再用这个写法生成完整的积。见图 2-3。

<img src="/images/fluent-python/4510cc48ca299c0d.webp" alt="图2-3 点数与花色的笛卡儿积">

*图 2-3 · 沿原图的顺序取点数 A、K、Q 和黑桃、红心、方块、梅花四种花色，计算笛卡儿积，共得 12 种组合。沿一行看，就能看到同一个点数搭配所有花色。*

比如说，你需要生成一个 T 恤清单：两种颜色、三种尺码。示例 2-4 展示了如何用列表推导式生成这样一个列表。结果中共有六项。

**示例 2-4. 使用列表推导式生成笛卡儿积**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; colors = [&#39;black&#39;, &#39;white&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; sizes = [&#39;S&#39;, &#39;M&#39;, &#39;L&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; tshirts = [(color, size) for color in colors for size in sizes]</span>
<span class="terminal-input">&gt;&gt;&gt; tshirts</span>
<span class="terminal-output">[(&#39;black&#39;, &#39;S&#39;), (&#39;black&#39;, &#39;M&#39;), (&#39;black&#39;, &#39;L&#39;), (&#39;white&#39;, &#39;S&#39;),</span>
<span class="terminal-output"> (&#39;white&#39;, &#39;M&#39;), (&#39;white&#39;, &#39;L&#39;)]</span>
<span class="terminal-input">&gt;&gt;&gt; for color in colors:</span>
<span class="terminal-input">...     for size in sizes:</span>
<span class="terminal-input">...         print((color, size))</span>
<span class="terminal-input">...</span>
<span class="terminal-output">(&#39;black&#39;, &#39;S&#39;)</span>
<span class="terminal-output">(&#39;black&#39;, &#39;M&#39;)</span>
<span class="terminal-output">(&#39;black&#39;, &#39;L&#39;)</span>
<span class="terminal-output">(&#39;white&#39;, &#39;S&#39;)</span>
<span class="terminal-output">(&#39;white&#39;, &#39;M&#39;)</span>
<span class="terminal-output">(&#39;white&#39;, &#39;L&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; tshirts = [(color, size) for size in sizes</span>
<span class="terminal-input">...                            for color in colors]</span>
<span class="terminal-input">&gt;&gt;&gt; tshirts</span>
<span class="terminal-output">[(&#39;black&#39;, &#39;S&#39;), (&#39;white&#39;, &#39;S&#39;), (&#39;black&#39;, &#39;M&#39;), (&#39;white&#39;, &#39;M&#39;),</span>
<span class="terminal-output"> (&#39;black&#39;, &#39;L&#39;), (&#39;white&#39;, &#39;L&#39;)]</span></code></pre>


上面第一条列表推导式生成的是“按颜色再按尺码”排序的元组列表。<br>
注意结果列表的顺序，就好像 `for` 循环是按照它们在列表推导式中出现的顺序层层嵌套的一样。<br>
如果你想得到“按尺码再按颜色”的排列，只要把 `for` 子句的顺序交换一下即可；给列表推导式加个换行，可以更容易看出结果的顺序。

在第 1 章的示例 1-1 中，我曾用下面这个表达式来初始化一副扑克牌：它是一个由 52 张牌组成的列表，其中包含 4 种花色中每种花色的 13 个点数，先按花色再按点数排序：

```python
self._cards = [Card(rank, suit) for suit in self.suits
                                 for rank in self.ranks]
```

列表推导式只会干一件事：**造列表**。如果要为其他序列类型生成数据，生成器表达式（genexp）才是更合适的工具。下一节会在“构建非列表序列”的背景下简要介绍 genexp。

---

#### 生成器表达式（Generator Expressions）

在初始化元组、数组以及其他序列类型时，你当然也可以先用列表推导式造出一个列表，再把它传给构造函数；但生成器表达式会更省内存，因为它是通过迭代器协议**逐个产生**元素，而不是先把整个列表造出来再交给别的构造器。

生成器表达式和列表推导式语法几乎一样，只是用圆括号包裹，而不是方括号。

示例 2-5 展示了如何用生成器表达式来构建一个元组和一个数组。

**示例 2-5. 使用生成器表达式初始化元组和数组**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; symbols = &#39;$¢£¥€¤&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; tuple(ord(symbol) for symbol in symbols)</span>
<span class="terminal-output">(36, 162, 163, 165, 8364, 164)</span>
<span class="terminal-input">&gt;&gt;&gt; import array</span>
<span class="terminal-input">&gt;&gt;&gt; array.array(&#39;I&#39;, (ord(symbol) for symbol in symbols))</span>
<span class="terminal-output">array(&#39;I&#39;, [36, 162, 163, 165, 8364, 164])</span></code></pre>


如果生成器表达式是函数调用中的**唯一实参**，就不需要再额外加一层圆括号。

而在 `array` 构造函数里有两个参数，因此生成器表达式外面的那对括号就是必须的。`array` 的第一个参数定义了数组中数字所使用的存储类型，见本章的[数组](#数组)。

---

示例 2-6 使用了一个带笛卡儿积的生成器表达式，用来打印出两种颜色、三种尺码的所有 T 恤组合。与示例 2-4 不同，这里那 6 件 T 恤组合没有被存成一个列表。每次循环取值时，生成器表达式才产出当前这一项。如果用于笛卡儿积的两个列表各有 1000 个元素，那么用生成器表达式就可以省下构建一个含有 100 万元素的大列表的开销，只为给 `for` 循环喂数据。

**示例 2-6. 在生成器表达式中计算笛卡儿积**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; colors = [&#39;black&#39;, &#39;white&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; sizes = [&#39;S&#39;, &#39;M&#39;, &#39;L&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; for tshirt in (f&#39;&#123;c&#125; &#123;s&#125;&#39; for c in colors for s in sizes):</span>
<span class="terminal-input">...     print(tshirt)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">black S</span>
<span class="terminal-output">black M</span>
<span class="terminal-output">black L</span>
<span class="terminal-output">white S</span>
<span class="terminal-output">white M</span>
<span class="terminal-output">white L</span></code></pre>


这里生成器表达式是逐个产出元素的；在整个示例中，从来没有建立过一个包含所有 6 种 T 恤组合的列表。

第 17 章会详细讲解生成器的工作机制。此处只是展示：如何用生成器表达式来初始化“非列表”的序列，或者生成那些你不需要长期保留在内存中的输出。

现在我们转向 Python 中另一种基础的序列类型：**元组（tuple）**。

---

### 元组不只是不可变列表

有些 Python 入门材料会把元组介绍成“不可变列表”，但这其实低估了它们。元组有双重身份：既可以当作不可变列表来用，也可以当作“没有字段名的记录”来用。后者常常被忽略，因此我们就从这一点讲起。

#### 把元组当作记录（Tuples as Records）

元组可以用来保存“记录”：元组中的每个元素都保存一个字段的数据，而这个字段的含义由它在元组中的**位置**决定。

如果你只把元组当成“不可变列表”，那其中元素的数量和顺序，在有些上下文里重要，在另一些上下文里可能并不重要。但当你把元组当作一组字段时，元素的个数通常是固定的，顺序也总是非常关键。

示例 2-7 展示了“把元组当记录使用”的几种情况。注意，在这些表达式中，如果你对元组做排序，会破坏其中的信息，因为每个字段的含义是由其位置决定的。

**示例 2-7. 把元组当作记录**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; lax_coordinates = (33.9425, -118.408056)</span>
<span class="terminal-input">&gt;&gt;&gt; city, year, pop, chg, area = (&#39;Tokyo&#39;, 2003, 32_450, 0.66, 8014)</span>
<span class="terminal-input">&gt;&gt;&gt; traveler_ids = [(&#39;USA&#39;, &#39;31195855&#39;), (&#39;BRA&#39;, &#39;CE342567&#39;),</span>
<span class="terminal-input">...                 (&#39;ESP&#39;, &#39;XDA205856&#39;)]</span>
<span class="terminal-input">&gt;&gt;&gt; for passport in sorted(traveler_ids):</span>
<span class="terminal-input">...     print(&#39;%s/%s&#39; % passport)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">BRA/CE342567</span>
<span class="terminal-output">ESP/XDA205856</span>
<span class="terminal-output">USA/31195855</span>
<span class="terminal-input">&gt;&gt;&gt; for country, _ in traveler_ids:</span>
<span class="terminal-input">...     print(country)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">USA</span>
<span class="terminal-output">BRA</span>
<span class="terminal-output">ESP</span></code></pre>


在这里：

- 第一个元组保存的是洛杉矶国际机场的坐标，先纬度，再经度。

- 第二个元组保存的是东京相关数据：城市名、年份、人口（以千为单位）、人口变化百分比以及面积（平方千米）。

- `traveler_ids` 是若干形如 `(国家代码, 护照号)` 的元组组成的列表。

- 遍历 `sorted(traveler_ids)` 时，`passport` 依次绑定到每个二元组。

- `%` 字符串格式化运算符“懂得”如何处理元组，会把元组中每一项当作一个独立字段。

- `for country, _ in traveler_ids` 这行代码说明：`for` 循环知道如何把元组里的各个元素分别取出——这就叫做“解包”（unpacking）。在这里我们对第二个元素不感兴趣，于是把它赋值给 `_` 这个占位变量。


一般来说，把 `_` 当作“占位变量”只是一种约定俗成的惯例，本质上它就是一个“有点奇怪但合法的变量名”。不过，在 `match/case` 语句中，`_` 是一个通配符（wildcard），可以匹配任何值，但不会真正绑定这个值。第 38 页 “Pattern Matching with Sequences” 会详细说明这一点。而在 Python 交互式解释器中，上一个表达式的结果会自动绑定到 `_` 上——除非结果是 `None`。

我们通常会把“记录”理解为带字段名的数据结构。第 5 章会介绍两种创建“带字段名元组”的方式。

但很多时候，你并不需要专门写一个类只为了给字段起名字，尤其是在你善用“解包”，而不是通过下标访问字段的情况下。在示例 2-7 中，我们用一条语句就把 `('Tokyo', 2003, 32_450, 0.66, 8014)` 赋值给了 `city, year, pop, chg, area`。随后 `%` 运算符又把 `passport` 这个二元组中的每个元素，分别填入 `print` 语句中格式化字符串的对应位置。这就是两个“元组解包”的例子。

“元组解包（tuple unpacking）”这个术语在 Python 社区中用得非常广泛，不过“可迭代对象解包（iterable unpacking）”也越来越常见，比如 PEP 3132 的标题就是 **Extended Iterable Unpacking**。

本章的[序列和可迭代对象解包](#Unpacking-Sequences-and-Iterables)会展开说明。

---

现在，让我们把 `tuple` 类看作 `list` 类的一个“不可变版本”。

#### 把元组当作不可变列表（Tuples as Immutable Lists）

Python 解释器和标准库广泛地把元组当作“不可变列表”使用，你也应该这样做。这么做有两个主要好处：

清晰性<br>
当你在代码里看到一个元组时，就能确定它的长度永远不会改变。

性能<br>
在本节比较的 CPython 内置类型中，同样长度的元组通常比列表占用更少的容器内存，也有进一步优化的机会。

不过要注意，元组的“不可变性”只适用于它**内部保存的引用本身**。元组里的引用不能被删除或替换。但如果其中某个引用指向的是一个可变对象，而该对象的内容发生了变化，那么这个元组所代表的“值”也就随之发生了变化。接下来的代码片段会通过创建两个元组 `a` 和 `b` 来说明这一点——它们在一开始是相等的。后文的图 2-4 展示的是元组 `b` 在内存中的初始布局。

<img src="/images/fluent-python/d3a5c7d1eb754ec8.webp" alt="图2-4 元组中的可变对象">

*图 2-4 · 元组的直接引用固定。索引 2 始终指向那个列表，列表内部仍可追加、删除或替换元素。*

当我们修改了 `b` 中最后一个元素时，`a` 和 `b` 就不再相等了：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; a = (10, &#39;alpha&#39;, [1, 2])</span>
<span class="terminal-input">&gt;&gt;&gt; b = (10, &#39;alpha&#39;, [1, 2])</span>
<span class="terminal-input">&gt;&gt;&gt; a == b</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; b[-1].append(99)</span>
<span class="terminal-input">&gt;&gt;&gt; a == b</span>
<span class="terminal-output">False</span>
<span class="terminal-input">&gt;&gt;&gt; b</span>
<span class="terminal-output">(10, &#39;alpha&#39;, [1, 2, 99])</span></code></pre>


包含可变元素的元组可能成为 bug 的来源。正如我们在第 84 页 “What Is Hashable” 一节中会看到的：一个对象可哈希，要求其哈希值在生命周期内保持稳定，并使相等的对象拥有相同哈希值。元组中的元素若有不可哈希的对象，例如列表，那么该元组也不可哈希，不能用作字典键或集合元素。 [Python · 可哈希](https://docs.python.org/3.10/glossary.html#term-hashable)

下面用 `hash()` 和小函数 `fixed()` 区分下面两个元组。这个函数只检查这次哈希计算是否抛出 `TypeError`。自定义实例可以按身份比较和哈希，同时允许修改普通属性，因此这个函数无法证明对象深度不可变。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def fixed(o):</span>
<span class="terminal-input">...     try:</span>
<span class="terminal-input">...         hash(o)</span>
<span class="terminal-input">...     except TypeError:</span>
<span class="terminal-input">...         return False</span>
<span class="terminal-input">...     return True</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; tf = (10, &#39;alpha&#39;, (1, 2))</span>
<span class="terminal-input">&gt;&gt;&gt; tm = (10, &#39;alpha&#39;, [1, 2])</span>
<span class="terminal-input">&gt;&gt;&gt; fixed(tf)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; fixed(tm)</span>
<span class="terminal-output">False</span></code></pre>


关于这个问题，我们会在第 207 页 “The Relative Immutability of Tuples” 中进一步讨论。

尽管有上述警告，元组仍然被广泛用作不可变列表。它们在性能方面有一些优势，Python 核心开发者 Raymond Hettinger 在 StackOverflow 上回答 “Are tuples more efficient than lists in Python?” 这个问题时做过很好的解释。简要概括如下：

- 全由常量组成的元组可以在 CPython 编译时折叠为一个常量，运行时直接加载它。列表字面量每次求值会建立新的列表。在这类优化中，具体的压栈与构建指令会随版本和表达式改变。

- 若 `t` 已是普通的内置 `tuple` 实例，`tuple(t)` 返回它本身，无须复制。对于列表 `l`，`list(l)` 会新建列表并复用各元素的引用，得到浅拷贝。

- 因为长度是固定的，元组实例在分配内存时只会分配它刚好需要的空间；而 `list` 实例则会预留一些额外空间，以摊销未来 `append` 操作的成本。实际容量还取决于列表的构造和扩容方式。

- 元组中各元素的引用被存放在元组结构体中的一个数组里；而列表则只保存一个指针，指向存放这些引用的另一个数组。之所以要多这一层间接，是因为当列表长度超过当前分配的空间时，Python 需要重新分配引用数组以腾出新空间。这一层额外的间接访问会让 CPU 缓存的效果变差。


---

#### 比较元组和列表的方法

当你把元组当作 `list` 的不可变版本使用时，了解它们在 API 上有多相似是很有帮助的。正如表 2-1 所示，两者共享许多读取操作，例如取下标、统计、查找与迭代。列表还支持原地改写和重排。就反向迭代而言，元组没有自己的 `__reversed__` 方法。

不过这只是一个优化细节：即使没有 `__reversed__`，直接调用 `reversed(my_tuple)` 也一样能正常工作。

**表 2-1 · 列表与元组的方法（略去 object 已提供的方法）**

| 方法 | list | tuple | 用途 |
| --- | --- | --- | --- |
| `s.__add__(s2)` | 有 | 有 | 拼接 |
| `s.__iadd__(s2)` | 有 |  | 原地拼接 |
| `s.append(e)` | 有 |  | 在末尾追加一项 |
| `s.clear()` | 有 |  | 删除全部元素 |
| `s.__contains__(e)` | 有 | 有 | 成员检测 |
| `s.copy()` | 有 |  | 浅拷贝 |
| `s.count(e)` | 有 | 有 | 统计出现次数 |
| `s.__delitem__(p)` | 有 |  | 删除位置 p 的元素 |
| `s.extend(it)` | 有 |  | 追加可迭代对象中的元素 |
| `s.__getitem__(p)` | 有 | 有 | 读取下标所指的项或切片 |
| `s.__getnewargs__()` |  | 有 | 为 `pickle` 提供优化序列化所需的构造实参 |
| `s.index(e)` | 有 | 有 | 返回元素第一次出现的位置 |
| `s.insert(p, e)` | 有 |  | 在原本位于 p 的元素之前插入 |
| `s.__iter__()` | 有 | 有 | 取得迭代器 |
| `s.__len__()` | 有 | 有 | 返回元素数 |
| `s.__mul__(n)` | 有 | 有 | 重复拼接 |
| `s.__imul__(n)` | 有 |  | 原地重复拼接 |
| `s.__rmul__(n)` | 有 | 有 | 反向运算符形式的重复拼接<sup><a href="#fn-bd9f216753">13</a></sup> |
| `s.pop([p])` | 有 |  | 移除并返回指定位置的项，默认末尾 |
| `s.remove(e)` | 有 |  | 删除第一次出现的指定值 |
| `s.reverse()` | 有 |  | 原地逆转顺序 |
| `s.__reversed__()` | 有 |  | 取得反向迭代器 |
| `s.__setitem__(p, e)` | 有 |  | 覆盖位置 p 的元素，或替换切片<sup><a href="#fn-51bb68ab5f">14</a></sup> |
| `s.sort(*, key=None, reverse=False)` | 有 |  | 按可选的 `key` 与 `reverse` 关键字实参原地排序 |

现在我们来讨论一种写出地道 Python 代码时非常重要的主题：**元组、列表以及可迭代对象的解包**。

## 解包、模式匹配与解释器

### Unpacking Sequences and Iterables

（解包序列与可迭代对象）

解包之所以重要，是因为它避免了为从序列中取元素而使用下标——那样既啰嗦又容易出错。另外，解包可以作用在任何可迭代对象上——包括不支持下标（`[]`）语法的迭代器。唯一的要求是：在接收端，每个要绑定的变量都必须能从迭代对象那里得到**恰好一个**元素；除非你使用星号（`*`）收集多余的元素——见本章的[用星号收集多余元素](#Using-to-Grab-Excess-Items)。

最显而易见的一种解包形式就是**并行赋值（parallel assignment）**：也就是把一个可迭代对象中的各个元素一次性赋给一组变量，例如：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; lax_coordinates = (33.9425, -118.408056)</span>
<span class="terminal-input">&gt;&gt;&gt; latitude, longitude = lax_coordinates   # 解包</span>
<span class="terminal-input">&gt;&gt;&gt; latitude</span>
<span class="terminal-output">33.9425</span>
<span class="terminal-input">&gt;&gt;&gt; longitude</span>
<span class="terminal-output">-118.408056</span></code></pre>


一个很优雅的解包用法，是在不借助临时变量的前提下，交换两个变量的值：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; b, a = a, b</span></code></pre>


解包的另一个用法，是在调用函数时，用 `*` 给参数加一个前缀：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; divmod(20, 8)</span>
<span class="terminal-output">(2, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; t = (20, 8)</span>
<span class="terminal-input">&gt;&gt;&gt; divmod(*t)</span>
<span class="terminal-output">(2, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; quotient, remainder = divmod(*t)</span>
<span class="terminal-input">&gt;&gt;&gt; quotient, remainder</span>
<span class="terminal-output">(2, 4)</span></code></pre>


上面这段代码还展示了另一种解包场景：让函数“方便地”返回多值；调用者可以用一种自然的方式来接收这些返回值。再看一个例子，`os.path.split()` 会把一个文件系统路径拆成 `(path, last_part)` 这两个部分组成的元组：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import os</span>
<span class="terminal-input">&gt;&gt;&gt; _, filename = os.path.split(&#39;/home/luciano/.ssh/id_rsa.pub&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; filename</span>
<span class="terminal-output">&#39;id_rsa.pub&#39;</span></code></pre>


只解包部分元素的另一种方式，就是使用 `*` 语法，马上就会看到。

---

#### Using * to Grab Excess Items

（用 * 抓取多余的元素）

在函数参数中使用 `*args` 来接收任意数量的额外实参，是 Python 的经典特性。

在 Python 3 中，这个想法被扩展到了并行赋值中：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; a, b, *rest = range(5)</span>
<span class="terminal-input">&gt;&gt;&gt; a, b, rest</span>
<span class="terminal-output">(0, 1, [2, 3, 4])</span>
<span class="terminal-input">&gt;&gt;&gt; a, b, *rest = range(3)</span>
<span class="terminal-input">&gt;&gt;&gt; a, b, rest</span>
<span class="terminal-output">(0, 1, [2])</span>
<span class="terminal-input">&gt;&gt;&gt; a, b, *rest = range(2)</span>
<span class="terminal-input">&gt;&gt;&gt; a, b, rest</span>
<span class="terminal-output">(0, 1, [])</span></code></pre>


同一层解包目标至多有一个带 `*` 的目标，它可以出现在任意位置，并把多出的项收集成列表。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; a, *body, c, d = range(5)</span>
<span class="terminal-input">&gt;&gt;&gt; a, body, c, d</span>
<span class="terminal-output">(0, [1, 2], 3, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; *head, b, c, d = range(5)</span>
<span class="terminal-input">&gt;&gt;&gt; head, b, c, d</span>
<span class="terminal-output">([0, 1], 2, 3, 4)</span></code></pre>


---

#### Unpacking with * in Function Calls and Sequence Literals

（在函数调用和序列字面量中使用 * 解包）

PEP 448 —— “Additional Unpacking Generalizations” 引入了更灵活的可迭代对象解包语法，在 “What’s New In Python 3.5?” 中有很好的一段总结。

在函数调用中，我们可以多次使用 `*`：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def fun(a, b, c, d, *rest):</span>
<span class="terminal-input">...     return a, b, c, d, rest</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; fun(*[1, 2], 3, *range(4, 7))</span>
<span class="terminal-output">(1, 2, 3, 4, (5, 6))</span></code></pre>


在定义列表、元组或集合字面量时，也可以使用 `*`，例如 “What’s New In Python 3.5?” 中的这些例子：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; *range(4), 4</span>
<span class="terminal-output">(0, 1, 2, 3, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; [*range(4), 4]</span>
<span class="terminal-output">[0, 1, 2, 3, 4]</span>
<span class="terminal-input">&gt;&gt;&gt; &#123;*range(4), 4, *(5, 6, 7)&#125;</span>
<span class="terminal-output">&#123;0, 1, 2, 3, 4, 5, 6, 7&#125;</span></code></pre>


PEP 448 还为 `**` 引入了类似的新语法，我们会在 80 页的 “Unpacking Mappings” 一节中看到。

最后，解包的一个强大特性，是它能够在**嵌套结构**中工作。

---

#### Nested Unpacking

（嵌套解包）

解包赋值的“目标”本身也可以包含嵌套结构，比如 `(a, b, (c, d))` 这样的形式。如果右侧的值拥有同样的嵌套结构，Python 就会“做正确的事”。示例 2-8 展示了嵌套解包的实际表现。

**示例 2-8. 使用嵌套解包来访问经度**

```python
metro_areas = [
    ('Tokyo', 'JP', 36.933, (35.689722, 139.691667)),
    ('Delhi NCR', 'IN', 21.935, (28.613889, 77.208889)),
    ('Mexico City', 'MX', 20.142, (19.433333, -99.133333)),
    ('New York-Newark', 'US', 20.104, (40.808611, -74.020386)),
    ('São Paulo', 'BR', 19.649, (-23.547778, -46.635833)),
]

def main():
    print(f'{"":15} | {"latitude":>9} | {"longitude":>9}')
    for name, _, _, (lat, lon) in metro_areas:
        if lon <= 0:
            print(f'{name:15} | {lat:9.4f} | {lon:9.4f}')

if __name__ == '__main__':
    main()
```

上面的元组每个都保存了一条记录，共四个字段，最后一个字段是一个“坐标对”。<br>
通过把最后一个字段的接收目标写成 `(lat, lon)`，我们就能在解包时直接拿到经纬度。<br>
条件 `lon <= 0` 选择经度为负的城市，也会包含经度等于 0 的记录。

示例 2-8 的输出类似：

```text
                |  latitude | longitude
Mexico City     |   19.4333 |  -99.1333
New York-Newark |   40.8086 |  -74.0204
São Paulo       |  -23.5478 |  -46.6358
```

解包赋值的目标也可以是列表，不过好的用例比较少。我只知道一个实用场景：当数据库查询返回“一条记录”的结果（例如 SQL 里用了 `LIMIT 1`）时，可以在接收时解包，同时确认结果中**确实只有一行**：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; [record] = query_returning_single_row()</span></code></pre>


如果返回的记录只有一个字段，也可以直接这么写：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; [[field]] = query_returning_single_row_with_single_field()</span></code></pre>


上面两种列表式目标也可以分别写成 `(record,)` 和 `((field,),)`。使用圆括号的单元素解包目标时，要保留逗号。少写逗号时，括号可能只起分组作用，赋值仍能执行却少了一层解包。<sup><a href="#fn-934bdfe3df">15</a></sup>

接下来我们来看看**模式匹配（pattern matching）**，它在解包序列的基础上又提供了更强大的能力。

---

### Pattern Matching with Sequences

（对序列进行模式匹配）

Python 3.10 中最显眼的新特性，就是使用 `match/case` 语句进行模式匹配（pattern matching），其规范来自 PEP 634 —— _Structural Pattern Matching: Specification_。

Python 核心开发者 Carol Willing 在 “What’s New In Python 3.10” 的 _Structural Pattern Matching_ 部分写了一个很棒的模式匹配入门，你可能想先读一读那部分快速了解。本笔记则按“模式类型”来分章节介绍模式匹配：

- “Pattern Matching with Mappings” 在 81 页

- “Pattern Matching Class Instances” 在 192 页


第 669 页的 “Pattern Matching in lis.py: A Case Study” 会给出一个更完整的案例。

这里先看一个使用 `match/case` 处理序列的例子。想象你在实现一个机器人，它接收的命令是“单词 + 数字”的序列，比如 `BEEPER 440 3`。把这个命令拆分并解析之后，你可能得到一个列表：`['BEEPER', 440, 3]`。你可以用下面这样的方法来处理这样的消息：

**示例 2-9. 虚构的 Robot 类中的一个方法**

```python
def handle_command(self, message):
    match message:
        case ['BEEPER', frequency, times]:
            self.beep(times, frequency)
        case ['NECK', angle]:
            self.rotate_neck(angle)
        case ['LED', ident, intensity]:
            self.leds[ident].set_brightness(ident, intensity)
        case ['LED', ident, red, green, blue]:
            self.leds[ident].set_color(ident, red, green, blue)
        case _:
            raise InvalidCommand(message)
```

说明：

1. `match` 关键字后面的表达式叫做 **subject**（主题）；Python 会尝试把 subject 与各个 `case` 分支中的模式进行匹配。

2. `case ['BEEPER', frequency, times]` 这个模式会匹配“任意长度为 3 的序列”，但第一个元素必须是字符串 `'BEEPER'`；第二、第三个元素的值不限，并分别绑定到 `frequency` 和 `times`。

3. `case ['NECK', angle]` 会匹配任何“第一个元素为 `'NECK'`、总长度为 2 的序列”。

4. 第一条 `LED` 分支匹配以 `'LED'` 开头的三项序列。如果长度不符，就尝试下一个 `case`。
5. 第二条 `LED` 分支匹配五项，其中首项也是 `'LED'`。

6. `case _:` 是默认分支，会匹配所有没有被前面分支匹配到的 subject。特殊变量 `_` 会在后面解释。


`match/case` 看起来像 C 的 `switch/case`。<sup><a href="#fn-e9790ead9a">16</a></sup> Python 的 `match` 还能做**解构（destructuring）**，在检查结构的同时获取子项，可视为一种更灵活的解包。`destructuring` 是 Python 语境中的一个新术语，但在 Scala、Elixir 等支持模式匹配的语言文档中非常常见。

作为解构的第一个例子，示例 2-10 用 `match/case` 重写了示例 2-8 的一部分。

**示例 2-10. 用 `match/case` 解构嵌套元组——需要 Python ≥ 3.10**

```python
metro_areas = [
    ('Tokyo', 'JP', 36.933, (35.689722, 139.691667)),
    ('Delhi NCR', 'IN', 21.935, (28.613889, 77.208889)),
    ('Mexico City', 'MX', 20.142, (19.433333, -99.133333)),
    ('New York-Newark', 'US', 20.104, (40.808611, -74.020386)),
    ('São Paulo', 'BR', 19.649, (-23.547778, -46.635833)),
]

def main():
    print(f'{"":15} | {"latitude":>9} | {"longitude":>9}')
    for record in metro_areas:
        match record:
            case [name, _, _, (lat, lon)] if lon <= 0:
                print(f'{name:15} | {lat:9.4f} | {lon:9.4f}')
```

在这里：

1. `match` 的 subject 是 `record` —— 即 `metro_areas` 列表中的每个元组。

2. 每个 `case` 子句由两部分组成：一个模式，再加上可选的 `if` 守卫条件。


对不含星号的序列模式，以下条件都满足时，模式匹配成功。

1. subject 是一个序列；

2. subject 与模式的元素数量相同；

3. 每一对对应位置上的元素都能匹配（包括嵌套结构）。


例如，示例 2-10 中的模式 `[name, _, _, (lat, lon)]` 可以匹配一个“包含四个元素的序列”，并要求其中最后一个元素本身又是一个“包含两个元素的序列”。

在写序列模式时，你既可以用元组语法，也可以用列表语法写出嵌套结构；在模式中，方括号与圆括号的含义是一样的。我这里把外层写成列表、内层经纬度写成 2 元组，只是为了避免括号太多而造成阅读困难。

序列模式对主体类型有要求，包括 `collections.abc.Sequence` 的实际或虚拟子类，以及解释器标记支持该协议的内置类型。`str`、`bytes` 和 `bytearray` 即便具备序列操作，也明确排除在序列模式之外。 [PEP 634 · 序列模式](https://peps.python.org/pep-0634/#sequence-patterns)

在 `match/case` 中，`str`、`bytes` 和 `bytearray` 的实例不会被当作序列处理。这样的 subject 会被视为“原子值”：就像整数 987 被当作一个整体，而不是由 9、8、7 三个数字组成的序列一样。如果在模式中把它们当作序列，可能会因为意外匹配而引入 bug。如果你确实想把这些对象当作序列匹配，可以在 `match` 的主体表达式中先把对象转换为元组，例如：

```python
match tuple(phone):
    case ['1', *rest]:   # 北美和加勒比
        ...
    case ['2', *rest]:   # 非洲及部分地区
        ...
    case ['3' | '4', *rest]:  # 欧洲
        ...
```

在标准库中，下列类型可以用作序列模式的 subject：

- `list`

- `tuple`

- `range`

- `memoryview`

- `array.array`

- `collections.deque`


与解包不同，模式不会对“非序列的可迭代对象”（如普通迭代器）做解构。

`_` 在模式中是个特殊符号：它匹配当前位置的任意单项，但不会绑定该值。普通捕获名在同一个模式中只能绑定一次，通配符 `_` 则可以重复写。

你可以用 `as` 关键字把某个模式的一部分整体绑定到一个变量上，例如：

```python
case [name, _, _, (lat, lon) as coord]:
```

如果 subject 是 `['Shanghai', 'CN', 24.9, (31.1, 121.3)]`，那么上述模式会匹配成功，并得到以下绑定：

|变量|绑定的值|
|---|---|
|name|`'Shanghai'`|
|lat|`31.1`|
|lon|`121.3`|
|coord|`(31.1, 121.3)`|

我们可以通过“加入类型信息”让模式更加具体。例如，下面这个模式匹配的结构和前面一样，但要求第一个元素必须是 `str` 的实例，最后那个二元组中的两个元素必须是 `float`：

```python
case [str(name), _, _, (float(lat), float(lon))]:
```

表达式 `str(name)` 和 `float(lat)` 看起来像是构造函数调用——在其他地方我们确实会用它们来做类型转换。但在模式中，这种语法表示“在运行期做类型检查”：这个模式会匹配一个长度为 4 的序列，要求第 0 个元素是 `str` 实例，第 3 个元素是由两个 `float` 组成的序列。同时，位置 0 上的 `str` 会绑定到变量 `name`，位置 3 上的那两个 `float` 会分别绑定到 `lat` 和 `lon`。同样的语法在这里表示类模式。`str(name)` 检验并绑定现有对象，类型不匹配时这个分支不成立。任意类怎样参与模式匹配，见第 5 章<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3cc2f7b41c-1/#%E5%AF%B9%E7%B1%BB%E5%AE%9E%E4%BE%8B%E5%81%9A%E6%A8%A1%E5%BC%8F%E5%8C%B9%E9%85%8D">对类实例做模式匹配</a>。

如果你想匹配一个序列，要求第一项是字符串、末项是由两个浮点数组成的内层序列，而中间可以有任意多项，可以这样写：

```python
case [str(name), *_, (float(lat), float(lon))]:
```

这里的 `*_` 匹配任意数量的元素，但不把它们绑定到变量上；如果写成 `*extra`，则会把这些元素绑定到 `extra`，类型是列表。

`case` 子句中还可以带一个可选的 `if` 守卫；模式成功后才会计算守卫，且可以使用刚绑定的变量，例如前面示例 2-10 中的那句：

```python
match record:
    case [name, _, _, (lat, lon)] if lon <= 0:
        print(f'{name:15} | {lat:9.4f} | {lon:9.4f}')
```

外层四项与嵌套的经纬度对都匹配后，才会计算 `lon <= 0`。守卫为真时，才会运行 `print`。

模式中的解构特性非常强大，有时一个 `case` 分支就足以表达原来需要多行 `if/elif` 的逻辑。Guido van Rossum 收集过一组他最喜欢的 `case/match` 示例，其中之一就叫作 “A very deep iterable and type match with extraction”。

作者并不认为示例 2-10 本身优于 2-8，两例只是对照同一任务的两种写法。接下来的示例会展示模式匹配在实际代码中的应用。

---

### Pattern Matching Sequences in an Interpreter

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-2cb4849360-1/">概念 · 解构与声明式匹配</a>

（在解释器中对序列做模式匹配）

斯坦福大学的 Peter Norvig 写过一个叫 _lis.py_ 的解释器，用来执行一种 Lisp 方言 Scheme 的子集，全部实现只用了 132 行优雅而易读的 Python 代码。我从 Norvig 用 MIT 许可发布的源码出发，把它升级到了 Python 3.10，以此展示模式匹配的用法。本节我们会把 lis.py 中用 `if/elif` 和解包实现的核心部分，改写为使用 `match/case` 的版本。

lis.py 中的两个主要函数是 `parse` 和 `evaluate`。<sup><a href="#fn-9004e13ade">1</a></sup>`parse` 会把带括号的表达式解析成 Python 列表。举两个例子：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; parse(&#39;(gcd 18 45)&#39;)</span>
<span class="terminal-output">[&#39;gcd&#39;, 18, 45]</span>
<span class="terminal-input">&gt;&gt;&gt; parse(&#39;&#39;&#39;</span>
<span class="terminal-input">... (define double</span>
<span class="terminal-input">...   (lambda (n)</span>
<span class="terminal-input">...     (* n 2)))</span>
<span class="terminal-input">... &#39;&#39;&#39;)</span>
<span class="terminal-output">[&#39;define&#39;, &#39;double&#39;, [&#39;lambda&#39;, [&#39;n&#39;], [&#39;*&#39;, &#39;n&#39;, 2]]]</span></code></pre>


求值器（evaluator）会接受这样的列表并执行。<br>
第一个例子是调用 `gcd` 函数，参数是 18 和 45，求得的是它们的最大公约数（结果为 9）。<br>
第二个例子定义了一个函数 `double`，带有一个参数 `n`，函数体是表达式 `(* n 2)`。在 Scheme 中，函数调用的结果就是函数体中**最后一个表达式**的值。

本节的重点是“如何在这里使用序列模式做解构”，因此不会讲解求值器的算法细节。关于 lis.py 的工作原理，请参见第 669 页的解释器案例。要运行上面的两条 `parse()` 调用，可以先加载<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0e5cc75362-1/#%E8%A1%A5%E9%BD%90%E8%A7%A3%E6%9E%90%E5%99%A8%E4%BB%A5%E8%BF%90%E8%A1%8C%E6%A1%88%E4%BE%8B">第 18 章的完整解析器</a>。

示例 2-11 是 Norvig 的求值器，经小幅调整和删节，只展示原来通过 `if/elif` 和解包识别的序列形状。

**示例 2-11 · 不使用 `match/case` 的模式匹配**

```python
def evaluate(exp: Expression, env: Environment) -> Any:
    "在给定环境中对表达式求值。"
    if isinstance(exp, Symbol):      # 变量引用
        return env[exp]
    # ……省略若干行
    elif exp[0] == 'quote':          # (quote exp)
        (_, x) = exp
        return x
    elif exp[0] == 'if':             # (if test conseq alt)
        (_, test, consequence, alternative) = exp
        if evaluate(test, env):
            return evaluate(consequence, env)
        else:
            return evaluate(alternative, env)
    elif exp[0] == 'lambda':         # (lambda (parm…) body…)
        (_, parms, *body) = exp
        return Procedure(parms, body, env)
    elif exp[0] == 'define':
        (_, name, value_exp) = exp
        env[name] = evaluate(value_exp, env)
    # ……再省略若干行
```

每个 `elif` 分支都先检查列表的第一项，再解包整个列表，并用 `_` 忽略刚检查过的那一项。Norvig 大量使用解包，可见他喜欢模式匹配。他最初用 Python 2 写这个解释器。按书中记载，Norvig 后来发布的版本也能在各个 Python 3 版本上运行。这里展示的是本笔记改编后的节选，还附有类型标注。

从 Python 3.10 起，可以用 `match/case` 重构 `evaluate`，如示例 2-12 所示。


<aside class="fluent-callout" data-kind="tip"><strong>运行两个求值器片段</strong>

示例 2-11 和 2-12 都有省略标记，用来对照分支结构。要输入完整的 Scheme 表达式，使用<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0e5cc75362-1/#%E8%A1%A5%E9%BD%90%E8%A7%A3%E6%9E%90%E5%99%A8%E4%BB%A5%E8%BF%90%E8%A1%8C%E6%A1%88%E4%BE%8B">第 18 章的完整案例</a>。这里的精简求值器用 Python 的真值规则判断 `if`，属于教学子集。例如 Python 将 `0` 视为假，Scheme 则把 `0` 视为真。

</aside>




**示例 2-12 · 用 `match/case` 做模式匹配（需要 Python 3.10 或更高版本）**

```python
def evaluate(exp: Expression, env: Environment) -> Any:
    "在给定环境中对表达式求值。"
    match exp:
        # ……省略若干行
        case ['quote', x]:
            return x
        case ['if', test, consequence, alternative]:
            if evaluate(test, env):
                return evaluate(consequence, env)
            else:
                return evaluate(alternative, env)
        case ['lambda', [*parms], *body] if body:
            return Procedure(parms, body, env)
        case ['define', Symbol() as name, value_exp]:
            env[name] = evaluate(value_exp, env)
        # ……再省略若干行
        case _:
            raise SyntaxError(lispstr(exp))
```

- `quote` 匹配以 `'quote'` 开头、恰有两项的序列。
- `if` 匹配以 `'if'` 开头、恰有四项的序列。
- `lambda` 匹配以 `'lambda'` 开头、至少有三项的序列。守卫保证 `body` 非空。
- `define` 匹配恰有三项的序列，第一项是 `'define'`，第二项是 `Symbol` 的实例。
- 最后放一个兜底分支是个好习惯。在这个示例中，如果 `exp` 和所有模式都不匹配，就说明表达式的形式无效，于是我抛出 `SyntaxError`。

如果没有兜底分支，匹配对象与所有 `case` 都不匹配时，整条 `match` 语句就什么也不做。这可能导致程序悄无声息地失败。

Norvig 刻意省去了 `lis.py` 的错误检查，以便读者理解代码。使用模式匹配，我们可以增加检查，同时保持代码易读。以 `'define'` 的模式为例，原代码没有保证 `name` 是 `Symbol` 的实例。要加上这项检查，需要一个 `if` 代码块、一次 `isinstance` 调用和更多代码。示例 2-12 比示例 2-11 更短，也更稳妥。

#### lambda 的其他匹配方式

下面是 Scheme 中 `lambda` 的语法。按照语法记号的约定，后缀 `…` 表示该成分可以出现零次或多次。

```scheme
(lambda (parms…) body1 body2…)
```

`'lambda'` 分支可以写成下面这个简单的模式。

```python
case ['lambda', parms, *body] if body:
```

但它能匹配 `parms` 位置上的任何值，包括下面这个无效表达式里第一次出现的 `'x'`。

```python
['lambda', 'x', ['*', 'x', 2]]
```

在 Scheme 中，`lambda` 关键字后面的嵌套列表保存函数的形参名。即使只有一个形参，这里也必须是列表。如果函数不接受参数，这里可以是空列表，`random.random()` 就是一个无需传参的 Python 函数。

在示例 2-12 中，我用嵌套的序列模式给 `'lambda'` 加上一层检查。

```python
case ['lambda', [*parms], *body] if body:
    return Procedure(parms, body, env)
```

在一个序列模式中，`*` 只能出现一次。这里有两个序列，一个在外层，一个在内层。

把 `parms` 写在 `[*]` 这种结构里，模式就更接近它所处理的 Scheme 语法，也多了一项结构检查。

#### 定义函数的简写语法

Scheme 还有另一种 `define` 语法，可以直接定义具名函数，省去嵌套的 `lambda`。语法如下。

```scheme
(define (name parm…) body1 body2…)
```

`define` 关键字后面是一个列表，包含新函数的名称和零个或多个形参名。这个列表后面是函数体，其中包含一个或多个表达式。

只要把下面两行加入 `match` 就能实现这种写法。

```python
case ['define', [Symbol() as name, *parms], *body] if body:
    env[name] = Procedure(parms, body, env)
```

我会把这个分支放在示例 2-12 中另一个 `define` 分支之后。本例中两个 `define` 分支的先后顺序不影响结果，因为没有一个匹配对象能同时匹配这两种模式。普通 `define` 的第二项必须是 `Symbol`，而函数定义简写的第二项必须是一个以 `Symbol` 开头的序列。

想象一下，如果不用模式匹配，要在示例 2-11 中支持第二种 `define` 语法，得增加多少代码。`match` 语句能做的事情比 C 风格语言的 `switch` 多得多。

模式匹配是**声明式编程**的一例。代码描述要匹配的数据结构，匹配过程由解释器执行。表 2-2 展示了代码结构怎样贴合数据结构。

**表 2-2 · 部分 Scheme 语法形式及处理它们的分支模式**

| Scheme 语法 | 序列模式 |
| --- | --- |
| `(quote exp)` | `['quote', exp]` |
| `(if test conseq alt)` | `['if', test, conseq, alt]` |
| `(lambda (parms…) body1 body2…)` | `['lambda', [*parms], *body] if body` |
| `(define name exp)` | `['define', Symbol() as name, exp]` |
| `(define (name parms…) body1 body2…)` | `['define', [Symbol() as name, *parms], *body] if body` |

我希望这次用模式匹配重构 Norvig 的 `evaluate`，能让你看到 `match/case` 如何使代码更易读、更稳妥。


<aside class="fluent-callout" data-kind="note"><strong>后续阅读</strong>

「`lis.py` 中的模式匹配：案例研究」会继续介绍 `lis.py`，给出 `evaluate` 中完整的 `match/case` 示例。如果你想进一步了解 Norvig 的 `lis.py`，可以读他的文章《(How to Write a (Lisp) Interpreter (in Python))》。

</aside>


至此，我们结束了对序列解包、解构与模式匹配的初次考察。其他类型的模式会在后面的章节中介绍。

每位 Python 程序员都知道，可以用 `s[a:b]` 对序列切片。接下来，我们来看一些关于切片鲜为人知的细节。

## 切片、拼接与排序

### 切片



`list`、`tuple`、`str` 等 Python 序列类型都有一个共同点，就是支持切片。切片的作用比大多数人想象的更广。

本节介绍切片的高级用法。如何在自定义类中实现切片，会在第 12 章讲解。本篇着眼于使用现成的类，第三篇再讨论如何创建自己的类。

#### 为什么切片与范围排除终点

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


荷兰计算机科学家 Edsger W. Dijkstra 对这个约定作过精彩论证，见<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-1/#%E7%AC%AC-2-%E7%AB%A0%E5%BB%B6%E4%BC%B8%E9%98%85%E8%AF%BB">延伸阅读</a>最后一条（）。

现在来仔细看看 Python 怎样解释切片语法。


<aside class="fluent-callout" data-kind="note"><strong>学习补注</strong>

`stop - start` 适用于步长为 1、端点已规范化且终点不早于起点的情形。对列表而言，索引越界会被裁剪，负索引会换算，其他步长也会改变项数。具体可以通过 `len(range(*slice(a, b, c).indices(len(seq))))` 检查。

</aside>


#### slice 对象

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


`a:b:c` 这种写法只有在 `[]` 作为索引运算符使用时才有效，它产生一个切片对象 `slice(a, b, c)`。正如「切片如何工作」一节所示，为了对 `seq[start:stop:step]` 求值，对于普通实例，Python 会把 `slice(start, stop, step)` 送入其类型的下标协议。相应的查询可以写成 `type(seq).__getitem__(seq, slice(start, stop, step))`。即使你不打算实现自己的序列类型，了解切片对象也有用，因为你可以给切片取名字，就像在电子表格中给单元格区域命名一样。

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


在「Vector 第二版：可切片的序列」中讨论如何创建自己的集合时，我们会再次遇到切片对象。就使用而言，切片还有多维切片和省略号 `...` 等用法。下面接着讲。

#### 多维切片与省略号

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




#### 切片赋值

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

### 对序列使用 + 和 *

Python 程序员通常期待序列支持 `+` 和 `*`。通常，`+` 两边的操作数必须属于同一种序列类型。两边都保持原样，拼接的结果是一个同类型的序列。

要把同一个序列的多份副本拼接起来，可以把它乘以一个整数。结果同样是一个序列。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; l = [1, 2, 3]</span>
<span class="terminal-input">&gt;&gt;&gt; l * 5</span>
<span class="terminal-output">[1, 2, 3, 1, 2, 3, 1, 2, 3, 1, 2, 3, 1, 2, 3]</span>
<span class="terminal-input">&gt;&gt;&gt; 5 * &#39;abcd&#39;</span>
<span class="terminal-output">&#39;abcdabcdabcdabcdabcd&#39;</span></code></pre>


`+` 和 `*` 都会返回序列结果，且不会修改操作数。


<aside class="fluent-callout" data-kind="note"><strong>学习补注</strong>

原文将结果概括为「总是创建新对象」。不可变类型允许复用同值对象，例如 CPython 上 `t * 1` 可以直接返回原元组。业务逻辑需要比较内容时用 `==`，追踪共享对象时用 `is`。

</aside>



<aside class="fluent-callout" data-kind="warning"><strong>留意可变元素</strong>

当序列 `a` 含有可变元素时，`a * n` 可能带来意外结果。例如，用 `my_list = [[]] * 3` 初始化列表的列表，会得到指向同一个内部列表的三个引用。这可能与你的意图不符。

</aside>


下一节讨论用 `*` 初始化嵌套列表时的陷阱。

#### 构建嵌套列表

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bd12865425-1/">概念 · 引用、别名与原地修改</a>

有时我们要初始化一个列表，其中包含一定数量的子列表。例如，用多个列表给学生分组，或者表示棋盘的各个格子。最好的办法是使用列表推导式，如示例 2-14。

**示例 2-14 · 三个长度为 3 的子列表可以表示井字棋棋盘**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; board = [[&#39;_&#39;] * 3 for i in range(3)]</span>
<span class="terminal-input">&gt;&gt;&gt; board</span>
<span class="terminal-output">[[&#39;_&#39;, &#39;_&#39;, &#39;_&#39;], [&#39;_&#39;, &#39;_&#39;, &#39;_&#39;], [&#39;_&#39;, &#39;_&#39;, &#39;_&#39;]]</span>
<span class="terminal-input">&gt;&gt;&gt; board[1][2] = &#39;X&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; board</span>
<span class="terminal-output">[[&#39;_&#39;, &#39;_&#39;, &#39;_&#39;], [&#39;_&#39;, &#39;_&#39;, &#39;X&#39;], [&#39;_&#39;, &#39;_&#39;, &#39;_&#39;]]</span></code></pre>


创建大小为 3 × 3 的嵌套列表后，检查它的结构。把标记放在行索引 1、列索引 2 的位置，再检查结果。

示例 2-15 是个很诱人、却错误的捷径。

**示例 2-15 · 三个位置全指向同一个列表，这样的棋盘无法使用**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; weird_board = [[&#39;_&#39;] * 3] * 3</span>
<span class="terminal-input">&gt;&gt;&gt; weird_board</span>
<span class="terminal-output">[[&#39;_&#39;, &#39;_&#39;, &#39;_&#39;], [&#39;_&#39;, &#39;_&#39;, &#39;_&#39;], [&#39;_&#39;, &#39;_&#39;, &#39;_&#39;]]</span>
<span class="terminal-input">&gt;&gt;&gt; weird_board[1][2] = &#39;O&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; weird_board</span>
<span class="terminal-output">[[&#39;_&#39;, &#39;_&#39;, &#39;O&#39;], [&#39;_&#39;, &#39;_&#39;, &#39;O&#39;], [&#39;_&#39;, &#39;_&#39;, &#39;O&#39;]]</span></code></pre>


外层列表包含指向同一个内层列表的三个引用。改动发生前，一切看起来都对。把标记放在行索引 1、列索引 2 的位置后，就会看出各行都引用同一个对象，它们互为别名。

示例 2-15 实质上等同于以下代码。

```python
row = ['_'] * 3
board = []
for i in range(3):
    board.append(row)
```

同一个 `row` 被追加到 `board` 三次。

示例 2-14 的列表推导式则等价于下面的代码。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; board = []</span>
<span class="terminal-input">&gt;&gt;&gt; for i in range(3):</span>
<span class="terminal-input">...     row = [&#39;_&#39;] * 3</span>
<span class="terminal-input">...     board.append(row)</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; board</span>
<span class="terminal-output">[[&#39;_&#39;, &#39;_&#39;, &#39;_&#39;], [&#39;_&#39;, &#39;_&#39;, &#39;_&#39;], [&#39;_&#39;, &#39;_&#39;, &#39;_&#39;]]</span>
<span class="terminal-input">&gt;&gt;&gt; board[2][0] = &#39;X&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; board</span>
<span class="terminal-output">[[&#39;_&#39;, &#39;_&#39;, &#39;_&#39;], [&#39;_&#39;, &#39;_&#39;, &#39;_&#39;], [&#39;X&#39;, &#39;_&#39;, &#39;_&#39;]]</span></code></pre>


每轮循环都构造一个新的 `row`，再把它追加到 `board`。最后，只有行索引 2 对应的那一行发生变化，结果符合预期。


<aside class="fluent-callout" data-kind="note"><strong>笔记</strong>

如果这里的问题或解法还有些难懂，可以先放一放。第 6 章专门讲解引用、可变对象及其常见陷阱。

</aside>


前面讲的是普通的 `+` 和 `*`。还有 `+=` 和 `*=` 这两种运算符，它们的效果很不一样，取决于目标序列是否可变。下一节解释它们如何工作。

#### 序列的增强赋值

增强赋值运算符 `+=` 和 `*=` 的行为取决于第一个操作数。先看增强加法 `+=`，同样的思路也适用于 `*=` 和其他增强赋值运算符。

实现 `+=` 的特殊方法叫 `__iadd__`，其中的 `i` 表示原地加法（in-place addition）。如果没有实现 `__iadd__`，或者它返回 `NotImplemented`，Python 会回退到普通二元加法的分派规则。 [Python · 数值类型](https://docs.python.org/3.10/reference/datamodel.html#emulating-numeric-types)

```python
a += b
```

对 `list`、`bytearray` 和 `array.array` 这些具体类型，在右操作数符合要求时，`+=` 会改动原有对象，再把运算结果写回目标。它们允许的右操作数可能不同。例如 `array('d').extend([1.0])` 可以执行，先令 `a = array('d')` 再执行 `a += [1.0]` 则会抛出 `TypeError`，因为数组的原地拼接需要同类型码的数组。回退到普通加法时，它对变量 `a` 的效果与 `a = a + b` 相同。先计算 `a + b`，然后把结果绑定给 `a`。因此，`a` 所绑定对象的标识可能改变，也可能保持不变。

对于可变序列，通常可以预期它实现了 `__iadd__`，且 `+=` 会原地操作。对于不可变序列，无法这样改变原对象。

上面对 `+=` 的讨论也适用于由 `__imul__` 实现的 `*=`。第 16 章会讨论这两个特殊方法。下面依次演示可变序列和不可变序列上的 `*=`。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; l = [1, 2, 3]</span>
<span class="terminal-input">&gt;&gt;&gt; id(l)</span>
<span class="terminal-output">4311953800</span>
<span class="terminal-input">&gt;&gt;&gt; l *= 2</span>
<span class="terminal-input">&gt;&gt;&gt; l</span>
<span class="terminal-output">[1, 2, 3, 1, 2, 3]</span>
<span class="terminal-input">&gt;&gt;&gt; id(l)</span>
<span class="terminal-output">4311953800</span>
<span class="terminal-input">&gt;&gt;&gt; t = (1, 2, 3)</span>
<span class="terminal-input">&gt;&gt;&gt; id(t)</span>
<span class="terminal-output">4312681568</span>
<span class="terminal-input">&gt;&gt;&gt; t *= 2</span>
<span class="terminal-input">&gt;&gt;&gt; id(t)</span>
<span class="terminal-output">4301348296</span></code></pre>


书中的 `id` 数字是当时会话的输出。列表重复后仍是同一个对象，其中追加了元素。元组重复后，变量 `t` 绑定到另一个元组。

反复拼接不可变序列的效率较低。每次拼接通常都要复制整个目标序列，再生成包含新增元素的序列。<sup><a href="#fn-1b74495a46">4</a></sup>

看过 `+=` 的常见用法之后，下一节展示一个有趣的边界案例，帮助我们理解元组的「不可变」究竟是什么意思。



#### 一道 += 赋值谜题

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-de71fad850-1/">概念 · 操作数栈与增强赋值</a>

先别打开控制台。试着判断执行示例 2-16 中的两条语句后会发生什么。<sup><a href="#fn-e31d38449b">5</a></sup>

**示例 2-16 · 一个谜题**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; t = (1, 2, [30, 40])</span>
<span class="terminal-input">&gt;&gt;&gt; t[2] += [50, 60]</span></code></pre>


接下来会怎样？选出最合适的答案。

A. `t` 变成 `(1, 2, [30, 40, 50, 60])`。<br>
B. 抛出 `TypeError`，消息为 `'tuple' object does not support item assignment`。<br>
C. A、B 都不成立。<br>
D. A、B 都成立。


<details class="fluent-callout" data-kind="solution"><summary>答案</summary>

我初次看到它时，几乎认定答案是 B，实际答案是 D，即 A 和 B 都成立！示例 2-17 是 Python 3.9 控制台的实际输出。<sup><a href="#fn-d334e07502">6</a></sup>

</details>


**示例 2-17 · 元组里引用的列表发生变化，同时抛出异常**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; t = (1, 2, [30, 40])</span>
<span class="terminal-input">&gt;&gt;&gt; t[2] += [50, 60]</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  File &quot;&lt;stdin&gt;&quot;, line 1, in &lt;module&gt;</span>
<span class="terminal-error">TypeError: &#39;tuple&#39; object does not support item assignment</span>
<span class="terminal-input">&gt;&gt;&gt; t</span>
<span class="terminal-output">(1, 2, [30, 40, 50, 60])</span></code></pre>


Online Python Tutor 是一个用来观察 Python 执行细节的在线工具。图 2-5 由两张截图合成，展示了示例 2-17 中元组 `t` 的初始与最终状态。

<img src="/images/fluent-python/c5c26914022e4c09.webp" alt="图2-5 元组增强赋值前后">

*图 2-5 · 元组增强赋值执行前后。写回元组槽位时抛出 `TypeError`，原引用仍指向已经追加了 50 和 60 的列表。上方的 1 和 2 是对两个整数对象引用的简写。原图中的外部名字 `t` 在两幅图里仍指向同一个元组。*

反汇编 Python 为表达式 `s[a] += b` 生成的字节码，就能看清它为何会这样运行。

**示例 2-18 · 表达式 `s[a] += b` 的字节码（运行示例）**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; dis.dis(&#39;s[a] += b&#39;)</span>
<span class="terminal-output">  1           0 LOAD_NAME                  0 (s)</span>
<span class="terminal-output">              3 LOAD_NAME                  1 (a)</span>
<span class="terminal-output">              6 DUP_TOP_TWO</span>
<span class="terminal-output">              7 BINARY_SUBSCR</span>
<span class="terminal-output">              8 LOAD_NAME                  2 (b)</span>
<span class="terminal-output">             11 INPLACE_ADD</span>
<span class="terminal-output">             12 ROT_THREE</span>
<span class="terminal-output">             13 STORE_SUBSCR</span>
<span class="terminal-output">             14 LOAD_CONST                 0 (None)</span>
<span class="terminal-output">             17 RETURN_VALUE</span></code></pre>


1. 把 `s[a]` 的值放到栈顶（TOS，Top Of Stack）。
2. 对栈顶的值执行增强加法。如果栈顶引用的对象支持这种原地操作，这一步就能成功。示例 2-17 中是一个列表。
3. 把结果写回 `s[a]`。如果 `s` 是示例里的元组，这一步会失败。


<aside class="fluent-callout" data-kind="tip"><strong>在本机查看字节码</strong>

先执行 `import dis`，再执行示例 2-18。上面的指令和偏移量是该示例的一次历史运行结果。CPython 3.10 的偏移量不同，但仍能定位 `BINARY_SUBSCR`、`INPLACE_ADD`、`STORE_SUBSCR` 这三个步骤。

</aside>


这个例子相当少见。我用了二十年 Python，从未见过这种奇怪行为真给谁造成麻烦。

我从中得到三点体会。

- 尽量避免在元组里放可变元素。
- 增强赋值并非不可分割的原子操作，可能在执行了一部分之后失败。这个例子里的列表扩展不会因写回失败而撤销。
- 阅读 Python 字节码并不太难，有助于理解程序内部发生了什么。

看过 `+` 和 `*` 在拼接时的微妙之处，接下来讨论序列的另一项基本操作：排序。




### list.sort 与内置函数 sorted

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-782fb18381-1/#%E5%8F%98%E6%8D%A2%E4%B8%8E%E6%8E%92%E5%BA%8F">速查 · 变换与排序</a>

`list.sort` 会原地排序，也就是直接重排原列表中的元素。它返回 `None`，提醒我们它修改了接收者，<sup><a href="#fn-e3811ed431">7</a></sup> 没有创建新列表。Python API 有一个重要惯例：原地修改对象的函数或方法通常返回 `None`，让调用方看出它修改了原对象。标准库的 `random.shuffle(s)` 也是如此。它原地打乱可变序列 `s`，并返回 `None`。


<aside class="fluent-callout" data-kind="note"><strong>笔记</strong>

用 `None` 表示原地修改也有代价。我们无法链式调用这类方法，而返回新对象的方法（例如所有 `str` 方法）可以按流畅接口的风格串起来。进一步说明见维基百科的「Fluent interface」词条。

</aside>


内置函数 `sorted` 则创建并返回一个新列表。它接受任意可迭代对象，包括不可变序列和生成器（见第 17 章）。无论传入的可迭代对象属于哪种类型，返回值都是新创建的列表。

`list.sort` 和 `sorted` 都接受两个可选的仅限关键字参数。

- `reverse` 为 `True` 时，按降序排列，也就是翻转比较顺序。默认值是 `False`。
- `key` 是接收一个实参的函数。它应用到各项上，生成排序键。比如，给字符串列表排序时，`key=str.lower` 可按小写形式比较，`key=len` 可按字符串长度排序。省略时直接比较元素本身，效果相当于使用恒等函数。


<aside class="fluent-callout" data-kind="note"><strong>笔记</strong>

`min()`、`max()` 和其他标准库函数（例如 `itertools.groupby()`、`heapq.nlargest()`）也支持可选关键字参数 `key`。

</aside>


下面几个例子说明这些函数与关键字参数的用法，也展示了 Python 排序是**稳定的**。排序键相等的项保持原来的相对顺序。<sup><a href="#fn-13f65733a4">8</a></sup>


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; fruits = [&#39;grape&#39;, &#39;raspberry&#39;, &#39;apple&#39;, &#39;banana&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(fruits)</span>
<span class="terminal-output">[&#39;apple&#39;, &#39;banana&#39;, &#39;grape&#39;, &#39;raspberry&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; fruits</span>
<span class="terminal-output">[&#39;grape&#39;, &#39;raspberry&#39;, &#39;apple&#39;, &#39;banana&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(fruits, reverse=True)</span>
<span class="terminal-output">[&#39;raspberry&#39;, &#39;grape&#39;, &#39;banana&#39;, &#39;apple&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(fruits, key=len)</span>
<span class="terminal-output">[&#39;grape&#39;, &#39;apple&#39;, &#39;banana&#39;, &#39;raspberry&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(fruits, key=len, reverse=True)</span>
<span class="terminal-output">[&#39;raspberry&#39;, &#39;banana&#39;, &#39;grape&#39;, &#39;apple&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; fruits</span>
<span class="terminal-output">[&#39;grape&#39;, &#39;raspberry&#39;, &#39;apple&#39;, &#39;banana&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; fruits.sort()</span>
<span class="terminal-input">&gt;&gt;&gt; fruits</span>
<span class="terminal-output">[&#39;apple&#39;, &#39;banana&#39;, &#39;grape&#39;, &#39;raspberry&#39;]</span></code></pre>


第一次调用 `sorted` 得到一个按字母顺序排列的新列表。<sup><a href="#fn-6d5633e774">9</a></sup> 检查原列表，发现它没变。传入 `reverse=True` 得到相反的字母顺序。传入 `key=len` 则按长度排列。`'grape'` 和 `'apple'` 长度都是 5，稳定排序使它们的先后顺序保持原样。按长度降序排列时，这两个单词仍然依次出现，因此这个结果和把前一次结果直接倒过来有区别。此时原列表依然保持原顺序。最后，`fruits.sort()` 直接重排列表，返回 `None`，控制台省略这一结果。再查看 `fruits`，它已经排好序了。


<aside class="fluent-callout" data-kind="note"><strong>笔记</strong>

Python 默认按字符码点对字符串做字典序比较。ASCII 大写字母会排在小写字母之前，非 ASCII 字符的顺序也未必符合人们的阅读习惯。「排序 Unicode 文本」介绍了更符合人类预期的文本排序方法。

</aside>


序列排序后，就可以非常高效地查找其中的元素。Python 标准库的 `bisect` 模块已经提供了二分查找算法。该模块还提供 `bisect.insort`，用来在插入新元素时维持序列的有序性。fluentpython.com 配套网站上的《Managing Ordered Sequences with Bisect》有配图介绍。

本章目前介绍的许多内容适用于一般序列，也适用于列表和元组。`list` 太好用了，Python 程序员有时会用得过多，我自己也有过这种情况。例如，处理大量数字时，可以考虑使用数组。接下来的篇幅将讨论列表和元组之外的选择。





## 数组、内存视图与其他序列

### 什么时候不该用列表



`list` 灵活、好用，但具体需求不同，也会有更合适的选择。例如，需要处理数百万个浮点数时，用数组能省下许多内存。如果总是在列表的两端分别添加和删除元素，`deque`（双端队列）是更高效的先进先出数据结构。<sup><a href="#fn-f95fcfd2e9">10</a></sup>


<aside class="fluent-callout" data-kind="tip"><strong>提示</strong>

如果代码经常测试某个元素是否存在于集合中，例如 `item in my_collection`，可以考虑使用 `set`，尤其是元素很多时。集合针对快速成员检测做了优化。集合也可以遍历，但元素的顺序没有规定，因此它属于另一类集合类型。第 3 章会介绍它。

</aside>


本章余下部分讨论多种能在许多场合取代列表的可变序列类型。首先来看数组。



#### 数组

如果只需保存同一种机器数值，`array.array` 通常能减少存储开销。数组支持可变序列的操作，包括 `.pop`、`.insert` 和 `.extend`。另外，它还提供 `.frombytes`、`.tofile` 等用于快速读取和保存的方法。

Python 数组的存储和 C 数组一样紧凑。如图 2-1 所示，浮点数组存放的是机器数值对应的紧密排列的字节，类似 C 语言的 `double` 数组。创建数组时，要指定一个字母作为类型码，用来确定每项采用的底层 C 类型。例如 `b` 是 C 中 `signed char` 的类型码，对应 −128 至 127 的整数。创建 `array('b')` 后，每项占一个字节，并按整数解释。处理大型数值序列时，这能节省很多内存。Python 会拒绝无法按数组类型存放的值。

示例 2-19 创建、保存并重新读取一千万个随机浮点数。最后一个值是一次运行的输出，每次生成的值可能不同。复现时关注 `floats2 == floats` 是否为真。

**示例 2-19 · 创建、保存和读取大型浮点数组**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from array import array</span>
<span class="terminal-input">&gt;&gt;&gt; from random import random</span>
<span class="terminal-input">&gt;&gt;&gt; floats = array(&#39;d&#39;, (random() for i in range(10**7)))</span>
<span class="terminal-input">&gt;&gt;&gt; floats[-1]</span>
<span class="terminal-output">0.07802343889111107</span>
<span class="terminal-input">&gt;&gt;&gt; fp = open(&#39;floats.bin&#39;, &#39;wb&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; floats.tofile(fp)</span>
<span class="terminal-input">&gt;&gt;&gt; fp.close()</span>
<span class="terminal-input">&gt;&gt;&gt; floats2 = array(&#39;d&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; fp = open(&#39;floats.bin&#39;, &#39;rb&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; floats2.fromfile(fp, 10**7)</span>
<span class="terminal-input">&gt;&gt;&gt; fp.close()</span>
<span class="terminal-input">&gt;&gt;&gt; floats2[-1]</span>
<span class="terminal-output">0.07802343889111107</span>
<span class="terminal-input">&gt;&gt;&gt; floats2 == floats</span>
<span class="terminal-output">True</span></code></pre>


1. 导入 `array` 类型。
2. 从任意可迭代对象构造一个双精度浮点数组，类型码为 `'d'`。本例使用生成器表达式。
3. 查看数组的最后一个数。
4. 将数组保存到二进制文件。
5. 创建一个空的双精度浮点数组。
6. 从二进制文件读取一千万个数。
7. 查看读回数组的最后一个数。
8. 确认两个数组的内容一致。

显然，`array.tofile` 和 `array.fromfile` 用起来很简单。如果你试运行这个示例，还会发现它们很快。在作者的一次测试中，`array.fromfile` 从 `array.tofile` 生成的二进制文件读取一千万个双精度浮点数，用时约 0.1 秒，比从文本文件读取快近 60 倍。读取文本还需要用内置的 `float` 逐行解析。使用 `array.tofile` 保存，比每行写一个浮点数的文本方式快约 7 倍。一千万个双精度浮点数的二进制文件大小为 80,000,000 字节，每个数占 8 字节，没有额外开销。同一份数据的文本文件大小为 181,515,739 字节。


<aside class="fluent-callout" data-kind="note"><strong>二进制文件的输入约定</strong>

这类文件没有记录类型码、项数和字节序，读端要知道原来如何写入。文件不足时，`fromfile()` 可能在追加已经读到的完整元素以后才抛出 `EOFError`。对一个需要全量成功的导入操作，可以先读进临时数组，成功后再使用。 [Python · array.fromfile](https://docs.python.org/3.10/library/array.html#array.array.fromfile)

</aside>


对于光栅图像等用数值数组表示二进制数据的场合，Python 提供 `bytes` 和 `bytearray`，由第 4 章讨论。最后，用表 2-3 比较 `list` 和 `array.array` 的功能。

**表 2-3 · `list` 与 `array` 的方法和属性**

表中略去已弃用的数组方法和 `object` 已实现的方法。标记「有」表示该类型提供对应的方法或属性。

| 方法或属性 | list | array | 用途 |
| --- | --- | --- | --- |
| `s.__add__(s2)` | 有 | 有 | `s + s2`，拼接 |
| `s.__iadd__(s2)` | 有 | 有 | `s += s2`，原地拼接 |
| `s.append(e)` | 有 | 有 | 在末尾追加一项 |
| `s.byteswap()` | | 有 | 交换所有项内部的字节顺序，用于转换字节序 |
| `s.clear()` | 有 | | 删除全部元素 |
| `s.__contains__(e)` | 有 | 有 | `e in s`，检测成员 |
| `s.copy()` | 有 | | 列表的浅拷贝 |
| `s.__copy__()` | | 有 | 支持 `copy.copy` |
| `s.count(e)` | 有 | 有 | 统计元素出现的次数 |
| `s.__deepcopy__()` | | 有 | 为 `copy.deepcopy` 提供优化实现 |
| `s.__delitem__(p)` | 有 | 有 | 删除位置 `p` 的元素 |
| `s.extend(it)` | 有 | 有 | 依次追加可迭代对象 `it` 的元素 |
| `s.frombytes(b)` | | 有 | 把字节序列解释为紧密存放的机器数值，并追加 |
| `s.fromfile(f, n)` | | 有 | 从二进制文件 `f` 读取并追加 `n` 个紧密存放的机器数值 |
| `s.fromlist(l)` | | 有 | 追加列表项。某项触发 `TypeError` 时，所有项都不会追加 |
| `s.__getitem__(p)` | 有 | 有 | `s[p]`，取得指定元素或切片 |
| `s.index(e)` | 有 | 有 | 查找元素第一次出现的位置 |
| `s.insert(p, e)` | 有 | 有 | 在位置 `p` 的元素之前插入 `e` |
| `s.itemsize` | | 有 | 每个数组元素所占的字节数 |
| `s.__iter__()` | 有 | 有 | 取得迭代器 |
| `s.__len__()` | 有 | 有 | `len(s)`，取得元素数 |
| `s.__mul__(n)` | 有 | 有 | `s * n`，重复拼接 |
| `s.__imul__(n)` | 有 | 有 | `s *= n`，原地重复拼接 |
| `s.__rmul__(n)` | 有 | 有 | `n * s`，反向运算符形式的重复拼接 |
| `s.pop([p])` | 有 | 有 | 删除并返回位置 `p` 的元素，默认末尾 |
| `s.remove(e)` | 有 | 有 | 按值删除第一次出现的 `e` |
| `s.reverse()` | 有 | 有 | 原地逆转元素顺序 |
| `s.__reversed__()` | 有 | | 取得从末尾向开头遍历的迭代器 |
| `s.__setitem__(p, e)` | 有 | 有 | `s[p] = e`，改写原位置的元素或切片 |
| `s.sort(*, key=None, reverse=False)` | 有 | | 用可选的关键字参数 `key`、`reverse` 原地排序 |
| `s.tobytes()` | | 有 | 返回 `bytes` 对象，内容是紧密存放的机器数值 |
| `s.tofile(f)` | | 有 | 以紧密存放的机器数值形式保存至二进制文件 `f` |
| `s.tolist()` | | 有 | 把元素作为数值对象放进列表后返回 |
| `s.typecode` | | 有 | 标识元素底层 C 类型的单字符字符串 |

反向运算符将在第 16 章解释。


<aside class="fluent-callout" data-kind="note"><strong>笔记</strong>

在 Python 3.10 中，`array` 没有类似 `list.sort()` 的原地排序方法。如果要给数组排序，可以使用内置的 `sorted` 重建数组。此处假设以 `import array` 导入模块。

```python
a = array.array(a.typecode, sorted(a))
```

若要添加元素并保持有序，可使用 `bisect.insort`。

</aside>


如果你常用数组，却还不熟悉 `memoryview`，接下来值得一看。

#### 内存视图

内置的 `memoryview` 是一种共享内存的序列类型，让你处理数组切片时省去字节复制。它受到 NumPy 的启发。NumPy 的主要作者 Travis Oliphant 在回答「什么时候该用 `memoryview`？」时说：

> 可以把内存视图理解成 Python 自带的、去掉数学操作的通用 NumPy 数组结构。它允许 PIL 图像、SQLite 数据库、NumPy 数组等数据结构共享内存，无须事先复制。对于大型数据集，这很重要。

`memoryview.cast` 使用类似 `array` 模块的记法，可以换一种方式把若干字节作为一项读写，期间不需要搬动底层的位。它返回另一个 `memoryview` 对象，与原视图共享同一块内存。

示例 2-20 对同一个六字节数组建立不同视图，把它当成 2 × 3 或 3 × 2 矩阵来操作。

**示例 2-20 · 把六字节内存处理为 1 × 6、2 × 3 和 3 × 2 视图**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from array import array</span>
<span class="terminal-input">&gt;&gt;&gt; octets = array(&#39;B&#39;, range(6))</span>
<span class="terminal-input">&gt;&gt;&gt; m1 = memoryview(octets)</span>
<span class="terminal-input">&gt;&gt;&gt; m1.tolist()</span>
<span class="terminal-output">[0, 1, 2, 3, 4, 5]</span>
<span class="terminal-input">&gt;&gt;&gt; m2 = m1.cast(&#39;B&#39;, [2, 3])</span>
<span class="terminal-input">&gt;&gt;&gt; m2.tolist()</span>
<span class="terminal-output">[[0, 1, 2], [3, 4, 5]]</span>
<span class="terminal-input">&gt;&gt;&gt; m3 = m1.cast(&#39;B&#39;, [3, 2])</span>
<span class="terminal-input">&gt;&gt;&gt; m3.tolist()</span>
<span class="terminal-output">[[0, 1], [2, 3], [4, 5]]</span>
<span class="terminal-input">&gt;&gt;&gt; m2[1, 1] = 22</span>
<span class="terminal-input">&gt;&gt;&gt; m3[1, 1] = 33</span>
<span class="terminal-input">&gt;&gt;&gt; octets</span>
<span class="terminal-output">array(&#39;B&#39;, [0, 1, 2, 33, 22, 5])</span></code></pre>


1. 创建一个六字节数组，类型码为 `'B'`。
2. 从数组创建内存视图，再用 `tolist()` 导出并查看。
3. 从前一个视图创建新视图，形状为两行三列。
4. 再创建一个视图，形状为三行两列。
5. 把 `m2` 中下标 `[1, 1]` 对应的字节改为 22。
6. 把 `m3` 中下标 `[1, 1]` 对应的字节改为 33。
7. 查看原数组，证实 `octets`、`m1`、`m2`、`m3` 共享底层内存。

`memoryview` 的强大能力也可能破坏数据。示例 2-21 展示如何改动 16 位整数数组中某个元素的单个字节。

**示例 2-21 · 修改一个字节，改变 16 位整数数组中的一项**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from array import array</span>
<span class="terminal-input">&gt;&gt;&gt; numbers = array(&#39;h&#39;, [-2, -1, 0, 1, 2])</span>
<span class="terminal-input">&gt;&gt;&gt; memv = memoryview(numbers)</span>
<span class="terminal-input">&gt;&gt;&gt; len(memv)</span>
<span class="terminal-output">5</span>
<span class="terminal-input">&gt;&gt;&gt; memv[0]</span>
<span class="terminal-output">-2</span>
<span class="terminal-input">&gt;&gt;&gt; memv_oct = memv.cast(&#39;B&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; memv_oct.tolist()</span>
<span class="terminal-output">[254, 255, 255, 255, 0, 0, 1, 0, 2, 0]</span>
<span class="terminal-input">&gt;&gt;&gt; memv_oct[5] = 4</span>
<span class="terminal-input">&gt;&gt;&gt; numbers</span>
<span class="terminal-output">array(&#39;h&#39;, [-2, -1, 1024, 1, 2])</span></code></pre>


1. 用五个有符号 16 位整数的数组创建内存视图，类型码为 `'h'`。
2. `memv` 看到的是数组中同样的五项。
3. 把 `memv` 的元素重解释为字节，类型码为 `'B'`，得到 `memv_oct`。
4. 将 `memv_oct` 导出为十个字节值组成的列表，以便查看。
5. 将偏移量 5 处的字节设为 4。
6. 观察 `numbers` 中的变化。在该示例的布局中，这个字节是第三个整数的高位字节，低位字节仍为 0，合起来得到 `4 × 256 + 0 = 1024`。原书旁注称它为无符号整数，但类型码 `'h'` 实际表示有符号短整数，这组字节在两种解释下都表示 1024。


<aside class="fluent-callout" data-kind="note"><strong>学习补注</strong>

示例的字节序是小端，类型 `'h'` 的元素宽度是 2 字节。原书会话已有 `array` 模块，本笔记为独立运行补了一行导入。

fluentpython.com 上的《Parsing binary records with struct》展示了用 `struct` 查看内存视图的实例。

</aside>


如果要对数组做更复杂的数值处理，可以使用 NumPy。下面快速了解一下。

#### NumPy

本笔记一直着重介绍 Python 标准库里的现成工具，好让你充分利用它们。NumPy 很出色，值得专门绕过去看看。

高级数组和矩阵运算方面，正是 NumPy 使 Python 在科学计算应用中成为主流。NumPy 提供多维、同质的数组和矩阵类型，既能存数值，也能存用户定义的记录，并提供高效的逐元素操作。

SciPy 构建在 NumPy 之上，提供大量科学计算算法，如线性代数、数值微积分和统计。它借助 Netlib 资料库中广泛使用的 C 和 Fortran 代码，兼顾速度与可靠性。科学工作者既能使用交互式控制台和高层 Python API，又能调用用 C、Fortran 优化过的高性能数值运算函数。

示例 2-22 简短展示二维数组的基本操作。

**示例 2-22 · `numpy.ndarray` 行和列的基本操作**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import numpy as np</span>
<span class="terminal-input">&gt;&gt;&gt; a = np.arange(12)</span>
<span class="terminal-input">&gt;&gt;&gt; a</span>
<span class="terminal-output">array([ 0,  1,  2,  3,  4,  5,  6,  7,  8,  9, 10, 11])</span>
<span class="terminal-input">&gt;&gt;&gt; type(a)</span>
<span class="terminal-output">&lt;class &#39;numpy.ndarray&#39;&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; a.shape</span>
<span class="terminal-output">(12,)</span>
<span class="terminal-input">&gt;&gt;&gt; a.shape = 3, 4</span>
<span class="terminal-input">&gt;&gt;&gt; a</span>
<span class="terminal-output">array([[ 0,  1,  2,  3],</span>
<span class="terminal-output">       [ 4,  5,  6,  7],</span>
<span class="terminal-output">       [ 8,  9, 10, 11]])</span>
<span class="terminal-input">&gt;&gt;&gt; a[2]</span>
<span class="terminal-output">array([ 8,  9, 10, 11])</span>
<span class="terminal-input">&gt;&gt;&gt; a[2, 1]</span>
<span class="terminal-output">9</span>
<span class="terminal-input">&gt;&gt;&gt; a[:, 1]</span>
<span class="terminal-output">array([1, 5, 9])</span>
<span class="terminal-input">&gt;&gt;&gt; a.transpose()</span>
<span class="terminal-output">array([[ 0,  4,  8],</span>
<span class="terminal-output">       [ 1,  5,  9],</span>
<span class="terminal-output">       [ 2,  6, 10],</span>
<span class="terminal-output">       [ 3,  7, 11]])</span></code></pre>


1. 安装后导入 NumPy。它属于第三方库，习惯上取别名 `np`。
2. 创建并查看包含 0 至 11 的 `numpy.ndarray`。
3. 查看形状。此时它有一个维度，共十二项。
4. 改变形状，增加一个维度，再查看结果。
5. 取得下标为 2 的行。
6. 取得下标为 `(2, 1)` 的元素。
7. 取得下标为 1 的列。
8. 对数组转置，交换行列，得到另一个数组。

NumPy 还提供读取、保存和操作整个 `numpy.ndarray` 的高层功能。以下数值和耗时是原书的运行记录。若手边没有 `floats-10M-lines.txt`，可在临时目录用 `numpy.savetxt('floats-10M-lines.txt', [6.0, 12.0, 18.0])` 生成小样本，先验证同一读写流程。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import numpy</span>
<span class="terminal-input">&gt;&gt;&gt; floats = numpy.loadtxt(&#39;floats-10M-lines.txt&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; floats[-3:]</span>
<span class="terminal-output">array([3016362.69195522, 535281.10514262, 4566560.44373946])</span>
<span class="terminal-input">&gt;&gt;&gt; floats *= .5</span>
<span class="terminal-input">&gt;&gt;&gt; floats[-3:]</span>
<span class="terminal-output">array([1508181.34597761, 267640.55257131, 2283280.22186973])</span>
<span class="terminal-input">&gt;&gt;&gt; from time import perf_counter as pc</span>
<span class="terminal-input">&gt;&gt;&gt; t0 = pc(); floats /= 3; pc() - t0</span>
<span class="terminal-output">0.03690556302899495</span>
<span class="terminal-input">&gt;&gt;&gt; numpy.save(&#39;floats-10M&#39;, floats)</span>
<span class="terminal-input">&gt;&gt;&gt; floats2 = numpy.load(&#39;floats-10M.npy&#39;, &#39;r+&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; floats2 *= 6</span>
<span class="terminal-input">&gt;&gt;&gt; floats2[-3:]</span>
<span class="terminal-output">memmap([3016362.69195522, 535281.10514262, 4566560.44373946])</span></code></pre>


1. 从文本文件读取一千万个浮点数。
2. 用序列切片查看最后三个数。
3. 每一项都乘以 0.5，再看最后三项。
4. 导入高分辨率性能计时器，Python 3.3 起提供。
5. 每一项都除以 3。作者当时测得一千万项用时不到 40 毫秒。
6. 把数组保存到 `.npy` 二进制文件。
7. 用 `r+` 把现有 `.npy` 文件打开为可读写的内存映射数组。即使不能一次把数据全读入内存，也能处理其中的切片。需要验证改动已写回时，可以显式调用 `floats2.flush()` 再重新读取文件。
8. 每一项都乘以 6，再查看最后三项。

这只是一次初步体验。

NumPy 和 SciPy 都很强大，许多工具建在它们之上。pandas 提供能容纳非数值数据的高效数组类型，并支持 `.csv`、`.xls`、SQL 转储、HDF5 等格式的导入和导出。scikit-learn 是作者写作时最常用的机器学习工具包。许多 NumPy 和 SciPy 函数在 C 或 C++ 中实现，可以释放 Python 的全局解释器锁（GIL），从而允许一些操作并行执行。Dask 项目支持把 NumPy、pandas 和 scikit-learn 的处理并行分配到机器集群上。这些包各自都值得用整本笔记来解释。本笔记不展开讨论，但介绍 Python 序列时，至少应该简单认识 NumPy 数组。

看完标准数组和 NumPy 数组这样的扁平序列之后，我们来看看另一类可替代普通列表的工具：队列。

#### 双端队列及其他队列

`.append` 和 `.pop` 使列表可以当作栈或队列使用，其中 `.append` 配合 `.pop(0)` 就是先进先出。不过在列表头部，也就是索引 0 的一端，插入或删除元素代价较高，因为后面的元素都要在内存中移动。

`collections.deque` 是双端队列，支持在线程之间安全地从两端单次追加和弹出。这些操作在两端的时间开销都近似为 O(1)。 [Python · deque](https://docs.python.org/3.10/library/collections.html#collections.deque)

如果需要维护一份「最近见过的若干项」之类的记录，它也很合适，因为 `deque` 可以设定固定的最大长度。向已满的有界双端队列执行 `append` 或 `appendleft` 时，另一端的元素会被丢弃。有界队列满时，`insert` 会抛出 `IndexError`。示例 2-23 展示了一些典型操作。

**示例 2-23 · 使用 deque**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from collections import deque</span>
<span class="terminal-input">&gt;&gt;&gt; dq = deque(range(10), maxlen=10)</span>
<span class="terminal-input">&gt;&gt;&gt; dq</span>
<span class="terminal-output">deque([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], maxlen=10)</span>
<span class="terminal-input">&gt;&gt;&gt; dq.rotate(3)</span>
<span class="terminal-input">&gt;&gt;&gt; dq</span>
<span class="terminal-output">deque([7, 8, 9, 0, 1, 2, 3, 4, 5, 6], maxlen=10)</span>
<span class="terminal-input">&gt;&gt;&gt; dq.rotate(-4)</span>
<span class="terminal-input">&gt;&gt;&gt; dq</span>
<span class="terminal-output">deque([1, 2, 3, 4, 5, 6, 7, 8, 9, 0], maxlen=10)</span>
<span class="terminal-input">&gt;&gt;&gt; dq.appendleft(-1)</span>
<span class="terminal-input">&gt;&gt;&gt; dq</span>
<span class="terminal-output">deque([-1, 1, 2, 3, 4, 5, 6, 7, 8, 9], maxlen=10)</span>
<span class="terminal-input">&gt;&gt;&gt; dq.extend([11, 22, 33])</span>
<span class="terminal-input">&gt;&gt;&gt; dq</span>
<span class="terminal-output">deque([3, 4, 5, 6, 7, 8, 9, 11, 22, 33], maxlen=10)</span>
<span class="terminal-input">&gt;&gt;&gt; dq.extendleft([10, 20, 30, 40])</span>
<span class="terminal-input">&gt;&gt;&gt; dq</span>
<span class="terminal-output">deque([40, 30, 20, 10, 3, 4, 5, 6, 7, 8], maxlen=10)</span></code></pre>


- 可选参数 `maxlen` 设定此 `deque` 实例允许存放的最多项数，也设置了只读实例属性 `maxlen`。
- `rotate(n)` 中的 `n > 0` 时，从右端取元素并放到左端。若 `n < 0`，则从左端取元素并放到右端。
- 向一个已满的双端队列追加元素，会从另一端丢弃元素。示例中 `appendleft` 丢弃了 0。
- 从右端加入三项，挤掉左端的 −1、1 和 2。
- `extendleft(iter)` 依次把 `iter` 产生的每项追加到左端，因此新加入的元素在队列里的相对顺序与输入相反。

表 2-4 比较了 `list` 和 `deque` 的方法，其中略去 `object` 也提供的方法。

`deque` 实现了 `list` 的多数方法，还添加了 `popleft` 和 `rotate` 等专门操作。这个设计有代价：从 `deque` 中部删除元素比较慢。它重点优化的是从两端追加与弹出。

`append` 和 `popleft` 各自是原子操作，所以在多线程程序中，按单次操作使用 `deque` 可以实现先进先出，不必为这两个操作单独加锁。


<aside class="fluent-callout" data-kind="note"><strong>学习补注</strong>

多步操作仍要考虑并发。例如，`if dq: dq.popleft()` 的检查与弹出之间，另一个线程可能先取完元素。需要阻塞等待或有界背压时，可以用 `queue.Queue`。

</aside>


**表 2-4 · `list` 与 `deque` 提供的方法**

下表按 Python 3.10 实验修正了原表对 `deque` 的部分标记。方括号表示参数可省略。

| 方法 | list | deque | 用途 |
| --- | --- | --- | --- |
| `s.__add__(s2)` | 有 | 有 | `s + s2`，拼接 |
| `s.__iadd__(s2)` | 有 | 有 | `s += s2`，原地拼接 |
| `s.append(e)` | 有 | 有 | 向右端追加一项 |
| `s.appendleft(e)` | | 有 | 向左端追加一项 |
| `s.clear()` | 有 | 有 | 删除全部元素 |
| `s.__contains__(e)` | 有 | 有 | `e in s`，检测成员 |
| `s.copy()` | 有 | 有 | 浅拷贝 |
| `s.__copy__()` | | 有 | 支持 `copy.copy` |
| `s.count(e)` | 有 | 有 | 统计元素出现次数 |
| `s.__delitem__(p)` | 有 | 有 | 删除位置 `p` 的元素 |
| `s.extend(i)` | 有 | 有 | 把可迭代对象 `i` 的元素追加到右端 |
| `s.extendleft(i)` | | 有 | 把可迭代对象 `i` 的元素逐项追加到左端 |
| `s.__getitem__(p)` | 有 | 有 | `s[p]`，取得指定元素；切片只适用于列表 |
| `s.index(e)` | 有 | 有 | 查找元素第一次出现的位置 |
| `s.insert(p, e)` | 有 | 有 | 把 `e` 插入位置 `p` |
| `s.__iter__()` | 有 | 有 | 取得迭代器 |
| `s.__len__()` | 有 | 有 | `len(s)`，取得元素数 |
| `s.__mul__(n)` | 有 | 有 | `s * n`，重复拼接 |
| `s.__imul__(n)` | 有 | 有 | `s *= n`，原地重复拼接 |
| `s.__rmul__(n)` | 有 | 有 | `n * s`，反向运算符形式的重复拼接 |
| `s.pop()` | 有 | 有 | 删除并返回最后一项；列表另外支持 `pop(p)` |
| `s.popleft()` | | 有 | 删除并返回第一项 |
| `s.remove(e)` | 有 | 有 | 按值删除第一次出现的 `e` |
| `s.reverse()` | 有 | 有 | 原地逆转元素顺序 |
| `s.__reversed__()` | 有 | 有 | 取得从末尾向开头扫描的迭代器 |
| `s.rotate(n)` | | 有 | 将若干项从一端移到另一端 |
| `s.__setitem__(p, e)` | 有 | 有 | `s[p] = e`，覆盖位置 `p` 的元素；列表也能赋值给切片 |
| `s.sort(*, key=None, reverse=False)` | 有 | | 以可选关键字参数 `key`、`reverse` 原地排序 |

第 16 章解释反向运算符。

除了 `deque`，Python 标准库中还有其他队列实现。

- **`queue`** 提供同步的（即线程安全的）`SimpleQueue`、`Queue`、`LifoQueue` 和 `PriorityQueue`，可用来在线程间安全地传递数据。除 `SimpleQueue` 外，构造时传入大于 0 的 `maxsize` 即可限制队列大小。队列满时，默认的插入操作会阻塞，等其他线程取走元素腾出空间。利用这种机制可以给生产方施加背压。
- **`multiprocessing`** 提供自己的无界 `SimpleQueue`、可设上限的 `Queue`，以及用于任务管理的 `JoinableQueue`。这些类型的用法类似 `queue` 模块中的类，适合进程间通信。
- **`asyncio`** 提供 `Queue`、`LifoQueue` 和 `PriorityQueue`，API 借鉴了 `queue` 和 `multiprocessing` 中的类，适合管理异步任务。原书另列了 `JoinableQueue`，Python 3.10 中相应的等待和确认操作是 `asyncio.Queue.join()` 和 `task_done()`。
- **`heapq`** 提供 `heappush`、`heappop` 等函数，直接在列表上维护堆，用它实现优先队列。前面几个模块提供队列类，而这里的堆就存放在调用方传入的列表里。

至此，我们看过了 `list` 的替代选择，对一般序列类型的考察也告一段落。`str` 和二进制序列的细节将在第 4 章单独介绍。

### 第 2 章总结

掌握标准库中的序列类型，是写出简洁、有效而地道的 Python 代码的前提。

Python 序列常被分为可变和不可变两类。另一个有用的分类维度是扁平序列与容器序列。扁平序列占用空间更少，处理更快，也容易使用，但只能储存数字、字符、字节等基本数据。容器序列更灵活，里面一旦保存了可变对象，行为就可能出乎意料，所以处理嵌套结构时要留意。

Python 没有一个能对任意元素保证深度不可变的容器序列。即使是「不可变」元组，只要它含有列表或某些用户自定义对象等可变元素，其所表示的值仍然可能改变。

列表推导式和生成器表达式是构造和初始化序列的有力记法。如果还不熟练，请花点时间掌握基本用法。学起来不难，你很快就会喜欢上它们。

Python 的元组有两种用途：充当字段没有名称的记录，以及充当不可变列表。把元组当作不可变列表时，要记得其中引用的对象也要保持不可变，才能保证整个值固定。书中用 `hash(t)` 快速检查元组元素是否可哈希，含有列表等不可哈希项时会抛出 `TypeError`。可哈希性与深度不可变性是不同的性质，自定义可变对象也可能可哈希。

当元组充当记录时，解包是提取其字段最稳妥、最易读的写法。除了元组，`*` 在多种场景中也适用于列表和可迭代对象。部分用法随 Python 3.5 的 PEP 448「解包语法的进一步推广」引入。Python 3.10 引入 `match/case` 模式匹配，支持更强的解包，这也叫作解构。

序列切片是 Python 深受喜爱的语法特性，功能比许多人意识到的还强大。用户也可以在自定义序列中支持 NumPy 那样的多维切片及省略号 `...` 写法。切片赋值则能很清晰地表达对可变序列一段内容的编辑。

`seq * n` 这样的重复拼接很方便。小心选择元素并逐行创建内部列表，就能用它初始化一个嵌套列表。增强赋值 `+=` 和 `*=` 在可变与不可变序列上的表现不同。对于不可变序列，运算结果不能通过修改原对象得到。对于可变序列，通常会原地修改，具体仍取决于类型的实现。

借助可选的 `key` 参数，`sort` 方法和内置函数 `sorted` 既易用又灵活。`key` 是计算排序依据的函数，也可以用于内置的 `min` 和 `max`。

除列表和元组外，Python 标准库还提供 `array.array`。NumPy 和 SciPy 虽然不属于标准库，但只要你对大型数据集做数值处理，哪怕只学习这两个库的一小部分，也会有很多收获。

最后，我们了解了用途广泛且线程安全的 `collections.deque`，在表 2-4 中对照了它和 `list` 的 API，并提到了标准库中的其他队列实现。

### 第 2 章延伸阅读

David Beazley 和 Brian K. Jones 合著的《Python Cookbook》第 3 版（O’Reilly），第 1 章「数据结构」有许多与序列有关的做法。我从其中的「配方 1.11：给切片命名」学到把切片赋给变量来改善代码可读性，示例 2-13 就演示了这一点。

《Python Cookbook》第 2 版为 Python 2.4 写成，但其中很多代码在 Python 3 中依然适用，第 5、6 章有不少关于序列的做法。该版由 Alex Martelli、Anna Ravenscroft 和 David Ascher 编辑，汇集了几十位 Python 爱好者的贡献。第 3 版从头重写，更注重语言语义，尤其是 Python 3 的变化。较早的版本则更强调实用性，也就是如何用 Python 解决现实问题。虽然第 2 版的一些解法如今已非首选，但我仍然认为两个版本都值得放在手边。

Python 官方《Sorting HOW TO》有若干使用 `sorted` 和 `list.sort` 的进阶示例。

PEP 3132「扩展的可迭代对象解包」是了解 `*extra` 在并行赋值左侧用法的权威来源。要看看 Python 怎样演进，可以查看问题跟踪系统中的「Missing *-unpacking generalizations」。该问题提出了改进可迭代对象解包记法的建议，讨论随后形成 PEP 448「解包语法的进一步推广」。

正如「序列模式匹配」所说，Carol Willing 在《What’s New In Python 3.10》里写的「结构化模式匹配」一节，用约 1,400 个英文单词介绍了这项重要特性。用 Firefox 从 HTML 打印成 PDF 时不到五页。PEP 636「结构化模式匹配：教程」也很好，但更长。PEP 636 的「附录 A：快速入门」简短一些，省去了模式匹配为何适合 Python 的高层讨论。如果还想了解采用模式匹配的理由，读 22 页的 PEP 635「结构化模式匹配：动机与原理」。

Eli Bendersky 的文章《Less copies in Python with the buffer protocol and memoryviews》有一篇简短的 `memoryview` 教程。

市面上讲 NumPy 的书很多，不少书名里没有「NumPy」。例如 Jake VanderPlas 的开放阅读书籍《Python Data Science Handbook》，以及 Wes McKinney 的《Python for Data Analysis》第 2 版。

「NumPy 的核心是向量化。」这是 Nicolas P. Rougier 的开放阅读书籍《From Python to NumPy》的开场句。向量化操作可以把数学函数应用到数组的所有元素上，省去用 Python 写显式循环。视所用库而定，它们可以利用现代 CPU 的向量指令，动用多个核心，或者把工作交给 GPU。Rougier 书中的第一个示例把一个采用生成器方法、写得很地道的 Python 类重构成一个调用少量 NumPy 向量函数的精简函数，速度提高了 500 倍。

要学习 `deque` 和其他集合类型的使用方法，可以看 Python 文档「Container datatypes」中的示例与实用做法。

Edsger W. Dijkstra 在短文《Why Numbering Should Start at Zero》中，为切片和范围不含终点的约定作了精彩辩护。这篇文章的主题是数学记法，却与 Python 很相关。Dijkstra 严谨而幽默地解释了，为什么像 2、3、…、12 这样的序列应写作 `2 ≤ i < 13`。其他看似合理的约定都被逐一驳倒，包括让使用者自行选择约定。标题说的是从零开始编号，文章实际讨论的是为什么 `'ABCDE'[1:3]` 取出 `'BC'`，以及为什么用 `range(2, 13)` 生成 2、3、4、…、12 很合理。这份备忘录是手写的，字迹优美清晰，甚至有人根据 Dijkstra 的手稿制作了字体。

### 第 2 章作者题外话

#### 元组的本质

2012 年，我在 PyCon US 展示了一张介绍 ABC 语言的海报。Guido van Rossum 创建 Python 之前参与过 ABC 解释器的工作，所以也来看看。我们谈到了 ABC 的 compound（复合值），它显然是 Python 元组的前身。复合值也支持并行赋值，可以当字典复合键，ABC 把字典叫作表。

不过，复合值无法迭代，也不能按索引提取字段，更谈不上切片。要么把它当成整体来处理，要么用并行赋值提取各个字段。

我告诉 Guido，这些限制明明白白地体现了复合值的用途：充当没有字段名的记录。他回答说：「让元组表现得像序列，当初只是一种取巧的做法。」

这体现了务实的设计方法，也让 Python 比 ABC 更实用、更成功。对语言实现者而言，让元组支持序列行为，成本很低。结果是元组充当记录的用途没那么显眼了，但我们也得到了不可变列表，尽管它的类型名不像 `frozenlist` 那样一目了然。

#### 扁平序列与容器序列

为了突出不同序列类型的内存模型，我使用了「容器序列」和「扁平序列」两个术语。「容器」一词来自「数据模型」文档，其中称保存其他对象引用的对象为容器。

我特地用「容器序列」，因为 Python 里还有 `dict` 和 `set` 这种非序列容器。容器序列可以嵌套，因为其中可以保存任意类型的对象，包括与外层相同类型的对象。

扁平序列只储存整数、浮点数、字符等简单的基本类型，因此无法嵌套。我选用「扁平序列」作为对应「容器序列」的术语。

除了官方文档前述的「容器」用法，`collections.abc` 还有一个叫 `Container` 的抽象类。这个 ABC 只有一个方法，就是 `in` 背后的特殊方法 `__contains__`。这意味着字符串和数组虽然按前一种定义属于扁平序列，但它们实现了 `__contains__`，因此是 `Container` 的虚拟子类。人们用同一个词表达不同概念，这里又有一例。本笔记用普通小写单词 container 表示「含有其他对象引用的对象」，用首字母大写的等宽形式 `Container` 指代 `collections.abc.Container`。

#### 混合类型的列表

入门材料强调列表可以混装不同类型的对象，但在实践中，这项特性往往没那么有用。我们把对象放进列表，通常是为了以后处理它们。这意味着各项至少应支持某项共同操作，也就是不管血统是不是十足的鸭子，至少都得会「嘎嘎叫」。例如，在 Python 3 中，要排序，列表元素就得能够比较。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; l = [28, 14, &#39;28&#39;, 5, &#39;9&#39;, &#39;1&#39;, 0, 6, &#39;23&#39;, 19]</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(l)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  File &quot;&lt;stdin&gt;&quot;, line 1, in &lt;module&gt;</span>
<span class="terminal-error">TypeError: &#39;&lt;&#39; not supported between instances of &#39;str&#39; and &#39;int&#39;</span></code></pre>


上面采用 Python 3.10 的异常文字。与列表相比，元组往往会存放不同类型的对象。这十分自然，因为如果元组中每项对应一个字段，各字段就可以分别采用不同类型。

#### key 参数的妙处

`list.sort`、`sorted`、`max`、`min` 的可选参数 `key` 是个很好的设计。有些语言要求提供接受两个参数的比较函数，就像 Python 2 已弃用的 `cmp(a, b)`。用 `key` 更简单，也更高效。

它更简单，是因为只要定义一个单参数函数，就可以取得或计算对象的排序依据，比写一个返回 −1、0 或 1 的双参数函数容易。它更高效，是因为每项只调用一次键函数，而双参数比较函数在排序算法每次需要比较两个元素时都会被调用。排序仍要比较各项的键。对于这里的整数或字符串，CPython 可以用 C 层优化过的比较操作，无须为每次比较调用自己编写的 Python 函数。

利用 `key` 还能排序混装的数值和数字字符串。只要决定把所有元素按整数看，还是按字符串看。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; l = [28, 14, &#39;28&#39;, 5, &#39;9&#39;, &#39;1&#39;, 0, 6, &#39;23&#39;, 19]</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(l, key=int)</span>
<span class="terminal-output">[0, &#39;1&#39;, 5, 6, &#39;9&#39;, 14, 19, &#39;23&#39;, 28, &#39;28&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(l, key=str)</span>
<span class="terminal-output">[0, &#39;1&#39;, 14, 19, &#39;23&#39;, 28, &#39;28&#39;, 5, 6, &#39;9&#39;]</span></code></pre>


#### Oracle、Google 与 Timbot 的传言

原书介绍的是 CPython 3.10 中 `sorted` 和 `list.sort` 的 Timsort 实现。这是一种自适应算法，会根据数据的有序程度采用插入与归并策略。现实数据往往已经含有一些排好序的连续段，所以这种做法很高效。维基百科有专门的词条。


<aside class="fluent-callout" data-kind="note"><strong>学习补注</strong>

CPython 3.11 起使用 Powersort 来决定有序段的归并次序，排序的稳定性仍是公开行为。 [CPython 3.11 · 列表排序设计](https://github.com/python/cpython/blob/v3.11.0/Objects/listsort.txt)

</aside>


CPython 于 2002 年采用 Timsort。自 2009 年起，标准 Java 和 Android 也用它对数组排序。后来 Oracle 把相关代码作为 Google 侵犯 Sun 知识产权的证据，这件事才广为人知。可参见 William Alsup 法官 2012 年的裁定。2021 年，美国最高法院认定 Google 对 Java 代码的使用属于「合理使用」。

Timsort 的发明者是 Python 核心开发者 Tim Peters。他产出极多，以至于有人开玩笑说他其实是人工智能 Timbot。关于这个传言，可参见「Python Humor」。Tim 还写了《Python 之禅》，输入 `import this` 就能看到。

### 本章重点自测

1. 改动 `[[]] * 3` 的第一行，为什么其他行也变了？要怎样创建独立的行？
2. 为什么 `t[2] += [50, 60]` 能先改列表再报错？
3. 排序后还要使用原顺序时，应选什么 API？只有最近 N 条记录时要考虑什么结构？
4. 对同一块六字节缓冲区建立不同形状的内存视图，为什么写入能被其他视图看到？
5. 生成器表达式相比「先生成列表再构造元组」省去了什么？最终元组还要保存全部元素吗？
6. `fixed(o)` 返回 `True`，能证明 `o` 的属性永远不会变吗？
7. 示例 2-8 中，为什么经纬度外侧还需要两个 `_`？
8. `case [name, _, _, (lat, lon) as coord]` 匹配成功时，`coord` 会绑定到什么对象？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. 三个槽位都引用同一列表。用 `[[] for _ in range(3)]` 为每次循环创建新行。
2. `+=` 先运算再写回。列表已扩展，随后写回元组槽位失败。
3. 用 `sorted` 得到新列表。近期记录可以用 `deque(maxlen=N)`，满后追加会淘汰另一端的旧项。
4. 这些视图共享同一缓冲区，形状只改变下标到字节位置的解释。
5. 省去了用来暂存全部元素的中间列表。最终元组仍会消费生成器并保存每项。
6. 不能。它只验证本次调用 `hash(o)` 没有抛出 `TypeError`。按身份哈希的普通实例仍可修改属性。
7. 每条记录有城市、国家代码、人口和坐标四项。两个 `_` 各接住一项数据，保证外层解包的项数吻合。
8. 绑定到原记录第 4 项的经纬度对。把 `as coord` 放到外层方括号之后，才会绑定整条记录。

</details>


### 脚注

<div class="fluent-footnote" id="fn-9004e13ade">

1. Norvig 的原代码把这个函数命名为 `eval`。我将它改名为 `evaluate`，以免和 Python 的内置函数 `eval` 混淆。此脚注原位在。

</div>

<div class="fluent-footnote" id="fn-184d6b2da4">

2. 「内存视图」会展示经过特殊构造后拥有多个维度的内存视图。

</div>

<div class="fluent-footnote" id="fn-7e0d0fc168">

3. 类名 `ellipsis` 确实全是小写。它的实例是内置对象 `Ellipsis`，正如类名 `bool` 是小写，而它的实例叫 `True` 和 `False`。

</div>

<div class="fluent-footnote" id="fn-1b74495a46">

4. 字符串是例外。由于在循环中用 `+=` 构造字符串很常见，CPython 对这类操作做了优化，某些情况下可以避免每次都复制整个字符串。

</div>

<div class="fluent-footnote" id="fn-e31d38449b">

5. 感谢 Leonardo Rochael 和 Cesar Kawakami 在 2013 年 PythonBrasil 大会上分享这个谜题。

</div>

<div class="fluent-footnote" id="fn-d334e07502">

6. 有读者指出，可以改成 `t[2].extend([50, 60])`，这样不会报错。作者知道这一点，这里意在展示 `+=` 的特殊表现。

</div>

<div class="fluent-footnote" id="fn-e3811ed431">

7. 接收者（receiver）就是方法调用的目标对象，也就是在方法体中绑定到 `self` 的对象。

</div>

<div class="fluent-footnote" id="fn-13f65733a4">

8. Python 的主要排序算法 Timsort 得名于其作者 Tim Peters。「作者的题外话」还介绍了有关 Timsort 的一些轶事。

</div>

<div class="fluent-footnote" id="fn-6d5633e774">

9. 例中的单词全部由 ASCII 小写字母组成，所以得到的是字母顺序。参见示例之后的提示。

</div>

<div class="fluent-footnote" id="fn-f95fcfd2e9">

10. FIFO 是 first in, first out 的缩写，即先进先出。这是队列的默认行为。

</div>

<div class="fluent-footnote" id="fn-c686b3c7b2">

11. Leo Geurts、Lambert Meertens、Steven Pemberton，《ABC Programmer’s Handbook》，Bosko Books，第 8 页。

</div>

<div class="fluent-footnote" id="fn-1097e2eb01">

12. 感谢读者 Tina Lapine 指出这一点。

</div>

<div class="fluent-footnote" id="fn-bd9f216753">

13. 第 16 章解释反向运算符。

</div>

<div class="fluent-footnote" id="fn-51bb68ab5f">

14. `__setitem__` 也用于替换子序列，见「切片赋值」。

</div>

<div class="fluent-footnote" id="fn-934bdfe3df">

15. 感谢技术审读者 Leonardo Rochael 提供这个例子。

</div>

<div class="fluent-footnote" id="fn-e9790ead9a">

16. 作者认为 `if/elif/else` 足以代替 C 风格的 `switch/case`。它避免了分支继续落入下一分支和悬空 `else` 等问题。作者也批评部分语言沿用了这些早已暴露问题的设计。

</div>

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e33d0a8ebf-1/">第 3 章 字典与集合</a>
