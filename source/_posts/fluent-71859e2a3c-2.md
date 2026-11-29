---
title: 第 2 章 序列 · 2/15
date: '2026-11-29 08:14:00'
description: Python 学习笔记，第 2 章 序列。
cover: /images/covers/fluent-71859e2a3c-2.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 26f341df50d48c2a
obsidian_day: '2026-11-29'
obsidian_order: 15
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>晃晃斑（第三世代）</li></ol></nav>

## 列表推导式与生成器表达式

构建序列的一条捷径，是使用**列表推导式**（目标是列表时）或**生成器表达式**（目标是其他序列时）。如果你没有在日常编码中经常使用这些语法形式，很可能就错过了不少让代码“更易读、通常也更快”的机会。

如果你对“更易读”这一说法心存怀疑，继续往下看——我会试着说服你。

为了简洁，很多 Python 程序员把“列表推导式”简称为 _listcomp_，把“生成器表达式”简称为 _genexp_。

### 列表推导式与可读性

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

### 推导式和生成器表达式中的局部作用域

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

### Listcomp vs `map`/`filter`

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

### 笛卡儿积（Cartesian Products）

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

## 脚注

<div class="fluent-footnote" id="fn-1097e2eb01">

12. 感谢读者 Tina Lapine 指出这一点。

</div>

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-3/">第 2 章 序列 · 3/15</a>
