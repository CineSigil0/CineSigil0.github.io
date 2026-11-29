---
title: 第 2 章 序列 · 9/15
date: '2026-11-29 08:21:00'
description: Python 学习笔记，第 2 章 序列。
cover: /images/covers/fluent-71859e2a3c-9.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 26f341df50d48c2a
obsidian_day: '2026-11-29'
obsidian_order: 22
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>晃晃斑（第三世代）</li></ol></nav>


<aside class="fluent-callout" data-kind="note"><strong>学习补注</strong>

原文将结果概括为「总是创建新对象」。不可变类型允许复用同值对象，例如 CPython 上 `t * 1` 可以直接返回原元组。业务逻辑需要比较内容时用 `==`，追踪共享对象时用 `is`。

</aside>



<aside class="fluent-callout" data-kind="warning"><strong>留意可变元素</strong>

当序列 `a` 含有可变元素时，`a * n` 可能带来意外结果。例如，用 `my_list = [[]] * 3` 初始化列表的列表，会得到指向同一个内部列表的三个引用。这可能与你的意图不符。

</aside>


下一节讨论用 `*` 初始化嵌套列表时的陷阱。

### 构建嵌套列表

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

### 序列的增强赋值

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

### 一道 += 赋值谜题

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

## 脚注

<div class="fluent-footnote" id="fn-1b74495a46">

4. 字符串是例外。由于在循环中用 `+=` 构造字符串很常见，CPython 对这类操作做了优化，某些情况下可以避免每次都复制整个字符串。

</div>

<div class="fluent-footnote" id="fn-e31d38449b">

5. 感谢 Leonardo Rochael 和 Cesar Kawakami 在 2013 年 PythonBrasil 大会上分享这个谜题。

</div>

<div class="fluent-footnote" id="fn-d334e07502">

6. 有读者指出，可以改成 `t[2].extend([50, 60])`，这样不会报错。作者知道这一点，这里意在展示 `+=` 的特殊表现。

</div>

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-10/">第 2 章 序列 · 10/15</a>
