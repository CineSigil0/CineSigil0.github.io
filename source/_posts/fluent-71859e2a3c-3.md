---
title: 第 2 章 序列 · 3/15
date: '2026-11-29 08:15:00'
description: Python 学习笔记，第 2 章 序列。
cover: /images/covers/fluent-71859e2a3c-3.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 26f341df50d48c2a
obsidian_day: '2026-11-29'
obsidian_order: 16
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>晃晃斑（第三世代）</li></ol></nav>

### 生成器表达式（Generator Expressions）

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

而在 `array` 构造函数里有两个参数，因此生成器表达式外面的那对括号就是必须的。`array` 的第一个参数定义了数组中数字所使用的存储类型，第 59 页的 “Arrays” 一节会详细说明。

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

## 元组不只是不可变列表

有些 Python 入门材料会把元组介绍成“不可变列表”，但这其实低估了它们。元组有双重身份：既可以当作不可变列表来用，也可以当作“没有字段名的记录”来用。后者常常被忽略，因此我们就从这一点讲起。

### 把元组当作记录（Tuples as Records）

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

第 35 页的 “Unpacking Sequences and Iterables” 会更系统地介绍解包——不仅限于元组，而是对所有序列和可迭代对象。

---

现在，让我们把 `tuple` 类看作 `list` 类的一个“不可变版本”。

### 把元组当作不可变列表（Tuples as Immutable Lists）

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


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-4/">第 2 章 序列 · 4/15</a>
