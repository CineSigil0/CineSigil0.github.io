---
title: 第 1 章 Python 数据模型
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
obsidian_order: 5
obsidian_layout: complete
obsidian_redirects:
  fluent-285eada9cf-2: A-Pythonic-Card-Deck
  fluent-285eada9cf-3: How-Special-Methods-Are-Used
  fluent-285eada9cf-4: String-Representation
  fluent-285eada9cf-5: Overview-of-Special-Methods
  fluent-285eada9cf-6: Soapbox（作者的题外话）
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>冷水猴（第五世代）</li><li>冷水猿（第五世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-1/">下一章</a>

## 数据模型与纸牌序列

### 本章重点线索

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


### What’s New in This Chapter

本章相较于第一版改动不大，因为它是对 Python 数据模型的入门介绍，而这一部分本身相当稳定。主要的变动有：

- 在[特殊方法概览](#Overview-of-Special-Methods)的表格中，加入了支持异步编程及其他新特性的特殊方法。
- 在[集合接口](#Collection-API)中新增了图 1-2，用来展示特殊方法的用法，其中包括 Python 3.6 中引入的抽象基类 `collections.abc.Collection`。

此外，在本章以及第二版全书中，我都采用了 Python 3.6 引入的 f-字符串语法。与较早的字符串格式化方式——`str.format()` 方法和 `%` 运算符——相比，f-字符串通常更加易读，也往往更为方便。


<aside class="fluent-callout" data-kind="tip"><strong>什么时候继续用 str.format()</strong>

继续使用 `my_fmt.format()` 的一个理由是：当 `my_fmt` 的定义必须和实际执行格式化操作的代码位置分离时。比如，`my_fmt` 包含多行内容，更适合定义成一个常量；或者它必须来自配置文件，或者来自数据库。这些都是确实存在的需求，但并不会经常遇到。

</aside>


### A Pythonic Card Deck


<aside class="fluent-callout" data-kind="tip"><strong>学习旁注</strong>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-4bf0789cb0-1/">组合、委托与多态</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7d98c301a9-1/">序列与行为协议</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-42dd33574b-1/">调用栈与帧</a>

</aside>


示例 1-1 很简单，但它展示了只实现两个特殊方法 `__getitem__` 和 `__len__` 的强大之处。

**示例 1-1. 把一副扑克牌实现为序列**

```python
import collections

Card = collections.namedtuple('Card', ['rank', 'suit'])

class FrenchDeck:
    ranks = [str(n) for n in range(2, 11)] + list('JQKA')
    suits = 'spades diamonds clubs hearts'.split()

    def __init__(self):
        self._cards = [Card(rank, suit) for suit in self.suits
                                       for rank in self.ranks]

    def __len__(self):
        return len(self._cards)

    def __getitem__(self, position):
        return self._cards[position]
```

先看 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-261a52f564-1/">collections.namedtuple</a>。它在这里创建了一个简单的类，用来表示一张牌。这个工具适合创建类似数据库记录的类：每个实例有一组具名字段，用不着为它编写自定义方法。在下面的交互会话中，可以看到一张牌的字符串表示会把字段名和值一起显示出来：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; beer_card = Card(&#39;7&#39;, &#39;diamonds&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; beer_card</span>
<span class="terminal-output">Card(rank=&#39;7&#39;, suit=&#39;diamonds&#39;)</span></code></pre>


这个例子的重点是 `FrenchDeck` 类。代码虽短，却能让牌组支持多种标准操作。先看长度：像标准的 Python 容器一样，调用 `len(deck)` 就能得到牌的张数。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; deck = FrenchDeck()</span>
<span class="terminal-input">&gt;&gt;&gt; len(deck)</span>
<span class="terminal-output">52</span></code></pre>


从牌堆中读取具体的某张牌——比如第一张或最后一张——也很容易，这要归功于 `__getitem__` 方法：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; deck[0]</span>
<span class="terminal-output">Card(rank=&#39;2&#39;, suit=&#39;spades&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; deck[-1]</span>
<span class="terminal-output">Card(rank=&#39;A&#39;, suit=&#39;hearts&#39;)</span></code></pre>


我们需要专门写一个方法来随机抽一张牌吗？没必要。Python 已经有一个从序列中随机取元素的函数：<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ed7c4d552b-1/">random.choice</a>。我们可以直接把牌堆实例交给它。下面是一条抽取记录，每次运行得到的牌可能不同。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from random import choice</span>
<span class="terminal-input">&gt;&gt;&gt; choice(deck)</span>
<span class="terminal-output">Card(rank=&#39;3&#39;, suit=&#39;hearts&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; choice(deck)</span>
<span class="terminal-output">Card(rank=&#39;K&#39;, suit=&#39;spades&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; choice(deck)</span>
<span class="terminal-output">Card(rank=&#39;2&#39;, suit=&#39;clubs&#39;)</span></code></pre>


通过这个例子，我们已经看到利用特殊方法来发挥 Python 数据模型优势的两个好处：

- 使用你这个类的用户，不必为了完成标准操作去记一堆随意起的名字。（“我要怎么得到元素个数？是 `.size()`、`.length()`，还是别的什么？”）
- 能更方便地享受 Python 丰富的标准库，而不用重复造轮子，比如前面的 `random.choice` 函数。

事情还不止于此。

由于我们的 `__getitem__` 把工作委托给了 `self._cards` 的 `[]` 运算符，这副牌自动就支持切片了。下面展示的是：如何查看一副新牌的前三张，然后从索引 12 开始，每隔 13 张取一张，把所有 A 抽出来：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; deck[:3]</span>
<span class="terminal-output">[Card(rank=&#39;2&#39;, suit=&#39;spades&#39;), Card(rank=&#39;3&#39;, suit=&#39;spades&#39;),</span>
<span class="terminal-output"> Card(rank=&#39;4&#39;, suit=&#39;spades&#39;)]</span>
<span class="terminal-input">&gt;&gt;&gt; deck[12::13]</span>
<span class="terminal-output">[Card(rank=&#39;A&#39;, suit=&#39;spades&#39;), Card(rank=&#39;A&#39;, suit=&#39;diamonds&#39;),</span>
<span class="terminal-output"> Card(rank=&#39;A&#39;, suit=&#39;clubs&#39;), Card(rank=&#39;A&#39;, suit=&#39;hearts&#39;)]</span></code></pre>


仅仅通过实现 `__getitem__` 这一种特殊方法，我们的牌堆也变得可迭代了：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; for card in deck:      # doctest: +ELLIPSIS</span>
<span class="terminal-input">...     print(card)</span>
<span class="terminal-output">Card(rank=&#39;2&#39;, suit=&#39;spades&#39;)</span>
<span class="terminal-output">Card(rank=&#39;3&#39;, suit=&#39;spades&#39;)</span>
<span class="terminal-output">Card(rank=&#39;4&#39;, suit=&#39;spades&#39;)</span>
<span class="terminal-input">...</span></code></pre>


我们还可以反向遍历整副牌：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; for card in reversed(deck):   # doctest: +ELLIPSIS</span>
<span class="terminal-input">...     print(card)</span>
<span class="terminal-output">Card(rank=&#39;A&#39;, suit=&#39;hearts&#39;)</span>
<span class="terminal-output">Card(rank=&#39;K&#39;, suit=&#39;hearts&#39;)</span>
<span class="terminal-output">Card(rank=&#39;Q&#39;, suit=&#39;hearts&#39;)</span>
<span class="terminal-input">...</span></code></pre>



<aside class="fluent-callout" data-kind="tip"><strong>doctest 中的省略号</strong>

只要有可能，我都会从 doctest 中提取书里的交互会话，确保输出准确。太长的输出用省略号 `...` 标示删去的部分，比如前一个代码块的末行。指令 `# doctest: +ELLIPSIS` 允许 doctest 匹配这样的输出。在交互式控制台里试例子时，可以省去这些指令。

</aside>


------

成员检测也可能在背后触发迭代。如果可迭代的容器没有实现 `__contains__()`，`in` 会依次检查元素，找到匹配项就停止。这里的 `FrenchDeck` 可以通过连续的整数下标来迭代，因此也能用 `in` 判断一张牌是否在牌组里。试一下：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; Card(&#39;Q&#39;, &#39;hearts&#39;) in deck</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; Card(&#39;7&#39;, &#39;beasts&#39;) in deck</span>
<span class="terminal-output">False</span></code></pre>


那排序呢？一种常见的扑克牌比较规则是先按点数（A 最大）排序，然后在同一点数中按花色排序，花色顺序是：黑桃（spades，最大）、红心（hearts）、方块（diamonds）、梅花（clubs，最小）。下面这段函数就是按照这个规则给牌打分：梅花 2 返回 0，黑桃 A 返回 51：

```python
suit_values = dict(spades=3, hearts=2, diamonds=1, clubs=0)

def spades_high(card):
    rank_value = FrenchDeck.ranks.index(card.rank)
    return rank_value * len(suit_values) + suit_values[card.suit]
```

有了 `spades_high`，我们就可以按升序列出整副牌了：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; for card in sorted(deck, key=spades_high):   # doctest: +ELLIPSIS</span>
<span class="terminal-input">...     print(card)</span>
<span class="terminal-output">Card(rank=&#39;2&#39;, suit=&#39;clubs&#39;)</span>
<span class="terminal-output">Card(rank=&#39;2&#39;, suit=&#39;diamonds&#39;)</span>
<span class="terminal-output">Card(rank=&#39;2&#39;, suit=&#39;hearts&#39;)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">Card(rank=&#39;A&#39;, suit=&#39;diamonds&#39;)</span>
<span class="terminal-output">Card(rank=&#39;A&#39;, suit=&#39;hearts&#39;)</span>
<span class="terminal-output">Card(rank=&#39;A&#39;, suit=&#39;spades&#39;)</span></code></pre>



<aside class="fluent-callout" data-kind="note"><strong>学习补注</strong>

这里的 `...` 省略了中间 46 张牌。省略数量写在图文说明里，便于这段会话直接用作 doctest。

</aside>


虽然 `FrenchDeck` 隐式继承自 `object` 类，但它的大部分功能并不是通过继承得到的，而是来自对数据模型和组合（composition）的运用。通过实现 `__len__` 和 `__getitem__` 这两个特殊方法，我们的 `FrenchDeck` 表现得就像一个标准的 Python 序列，可以享受核心语言特性（例如迭代和切片），也可以享受标准库中的功能，如本节使用的 `random.choice`、`reversed` 和 `sorted`。得益于组合，这两个特殊方法的实现可以把所有工作都委托给一个 `list` 对象 `self._cards`。


<aside class="fluent-callout" data-kind="tip"><strong>那洗牌呢？</strong>

目前的 `FrenchDeck` 没有公开的改牌、换位接口。想洗牌，只能越过<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0b72286df0-1/">封装</a>直接操作内部的 `_cards`。第 13 章会加入一行 `__setitem__`，让这个类支持洗牌。

</aside>


## 特殊方法与内置运算

### How Special Methods Are Used

关于特殊方法，首先要知道的一点是：它们是给 Python 解释器调用的，而不是给你直接调用的。你不会写 `my_object.__len__()`，而是写 `len(my_object)`；如果 `my_object` 是你自定义类的实例，那么 Python 就会去调用你实现的 `__len__` 方法。

对于 `list`、`str`、`bytearray` 等内置类型，以及 NumPy 数组等扩展类型，解释器可以走底层长度操作。以 C 实现的变长对象结构 `PyVarObject` 为例。这个 C 结构体使用具名字段存储对象头和长度信息。读取保存在 `ob_size` 中的计数，比分派到 Python 编写的方法更直接。<sup><a href="#fn-bb63850122">2</a></sup>


<aside class="fluent-callout" data-kind="note"><strong>学习补注 · CPython 的长度分派</strong>

`len()` 通过对象类型查找底层长度入口。CPython 3.10 的 `list` 读取 `ob_size`，而 Unicode 字符串通过自己的长度字段返回码点数。不同内置和扩展类型可以有自己的字段或计算方法。 [CPython 3.10.13 · PyObject_Size](https://github.com/python/cpython/blob/v3.10.13/Objects/abstract.c) · [列表长度](https://github.com/python/cpython/blob/v3.10.13/Objects/listobject.c) · [字符串长度](https://github.com/python/cpython/blob/v3.10.13/Objects/unicodeobject.c)

</aside>


在大多数情况下，对特殊方法的调用都是隐式的。比如，语句 `for i in x:` 会取得 `iter(x)`，这可能触发 `x` 的类型提供的 `__iter__`。对于没有 `__iter__` 的序列式对象，解释器可以改用 `__getitem__` 从索引 0 逐项读取，直到 `IndexError`。前面的 `FrenchDeck` 就走这个路径。

在日常代码中，特殊方法通常由你实现，由 Python 在用到时调用。大量使用元编程（metaprogramming）时，才比较常见到显式调用。作者举出的一个常见例外是 `__init__`：在子类的 `__init__` 中，可以用 `super().__init__(...)` 调用继承链上的初始化方法。

如果你确实需要调用某个特殊方法，通常更好的做法是调用相关的内建函数（比如 `len`、`iter`、`str` 等）。这些内建函数会去调用相应的特殊方法，但往往还会提供其他服务——而且对于内建类型来说，这样做比直接调用方法更快。例如第 17 章第 598 页的<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-6e69ca9c36-1/#%E5%B8%A6%E5%8F%AF%E8%B0%83%E7%94%A8%E5%AF%B9%E8%B1%A1%E7%9A%84-iter">带可调用对象的 iter</a>。

接下来的几节，我们会看看使用特殊方法的一些最重要的场景：

- 数值类型的模拟
- 对象的字符串表示
- 对象的布尔值
- 容器类型的实现

#### 模拟数值类型（Emulating Numeric Types）

有若干特殊方法可以让用户自定义的对象对 `+` 等运算符做出响应。我们会在第 16 章中更详细地讨论这些内容，不过这里的目标是通过另一个简单的例子，进一步说明如何使用特殊方法。

我们将实现一个类，用来表示二维向量——也就是数学和物理中用到的欧几里得向量（见图 1-1）。


<aside class="fluent-callout" data-kind="tip"><strong>向量能扩展到更多维数</strong>

内置的 `complex` 也能表示二维向量，而我们写的类可以推广到 n 维。多维实现见<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-82cd79100c-1/">第 12 章</a>。

</aside>


<img src="/images/fluent-python/959671d8488cd6fe.webp" alt="图1-1 二维向量加法彩色图">

*图 1-1 · 二维向量加法。蓝色与绿色箭头分别表示 `(2, 4)` 和 `(2, 1)`，紫色箭头是它们逐分量相加得到的 `(4, 5)`。*

我们会先通过编写一段模拟的控制台会话来设计这个类的 API，之后还能把它当作 doctest 来用。下面这段代码片段用来测试图 1-1 中展示的向量相加：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v1 = Vector(2, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; v2 = Vector(2, 1)</span>
<span class="terminal-input">&gt;&gt;&gt; v1 + v2</span>
<span class="terminal-output">Vector(4, 5)</span></code></pre>


注意 `+` 运算符会产生一个新的 `Vector`，并以一种友好的格式显示在控制台里。

内建函数 `abs` 会返回整数和浮点数的绝对值，以及复数的模。为了保持一致性，我们的 API 也使用 `abs` 来计算向量的模：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v = Vector(3, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; abs(v)</span>
<span class="terminal-output">5.0</span></code></pre>


我们还可以实现 `*` 运算符来完成标量乘法（scalar multiplication），也就是用一个数去乘一个向量，得到模按比例变化的新向量。乘以正数时方向相同。负标量会反转方向，乘以零得到零向量。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v * 3</span>
<span class="terminal-output">Vector(9, 12)</span>
<span class="terminal-input">&gt;&gt;&gt; abs(v * 3)</span>
<span class="terminal-output">15.0</span></code></pre>


示例 1-2 是一个 `Vector` 类，通过实现 `__repr__`、`__abs__`、`__add__` 和 `__mul__` 这些特殊方法，来支持刚才描述的那些操作。

**示例 1-2. 一个简单的二维向量类**

```python
"""
vector2d.py：用一个简单的类演示若干特殊方法。

出于教学目的，这个实现有意简化，尤其是 __add__ 和 __mul__
缺少完备的错误处理。本书在后续章节会充分扩展这个示例。

加法：

    >>> v1 = Vector(2, 4)
    >>> v2 = Vector(2, 1)
    >>> v1 + v2
    Vector(4, 5)

求模：

    >>> v = Vector(3, 4)
    >>> abs(v)
    5.0

标量乘法：

    >>> v * 3
    Vector(9, 12)
    >>> abs(v * 3)
    15.0

"""

import math

class Vector:

    def __init__(self, x=0, y=0):
        self.x = x
        self.y = y

    def __repr__(self):
        return f'Vector({self.x!r}, {self.y!r})'

    def __abs__(self):
        return math.hypot(self.x, self.y)

    def __bool__(self):
        return bool(abs(self))

    def __add__(self, other):
        x = self.x + other.x
        y = self.y + other.y
        return Vector(x, y)

    def __mul__(self, scalar):
        return Vector(self.x * scalar, self.y * scalar)
```

在熟悉的 `__init__` 之外，我们又实现了五个特殊方法。注意：这些方法都不会在类的内部或典型的使用场景中被直接调用；正如前面所说，大多数特殊方法的常见调用者只有 Python 解释器本身。

示例 1-2 还实现了两个运算符：`+` 和 `*`，用来展示 `__add__` 和 `__mul__` 的基本用法。两种方法都会创建并返回一个新的 `Vector` 实例，原操作数保持不变。加法读取 `self` 和 `other`，乘法读取 `self` 和 `scalar`。这里采用了常见的算术中缀运算符（infix operator）约定。运算得到一个新对象，两个输入对象保持原样。关于这一点，我会在第 16 章中展开更多讨论。


<aside class="fluent-callout" data-kind="tip"><strong>向量乘法的左右位置</strong>

按示例 1-2 的写法，`v * 3` 可以求值，`3 * v` 会抛出 `TypeError`。标量与向量相乘时，交换两者的书写位置应得到同一个向量。这个示例还没有满足这一交换性质，第 16 章会用 `__rmul__` 补上。

</aside>


在接下来的小节中，我们会讨论 `Vector` 中其他特殊方法的用法。

## 对象表示、真值与集合接口

### String Representation

`__repr__` 这个特殊方法会被内建函数 `repr` 调用，用来获取对象的字符串表示，以便查看。如果没有自定义的 `__repr__`，Python 控制台会把一个 `Vector` 实例显示成 `<Vector object at 0x10e100070>` 这样的形式。

交互式控制台和调试器会对求值后的表达式结果调用 `repr`；经典的 `%` 字符串格式化中，`%r` 占位符也会调用 `repr`；而在新的格式化字符串语法中（包括 f-string 和 `str.format` 方法），`!r` 转换标志同样会调用 `repr`。

在 `__repr__` 的 f-string 里，`!r` 会对每个显示的属性调用 `repr()`。这样就能区分 `Vector(1, 2)` 和 `Vector('1', '2')`，因为字符串的表示带引号。本例的向量运算要求坐标是数值。示例的构造方法没有校验参数，传入字符串也能创建实例，但求模等运算会失败。

`__repr__` 返回的字符串应该是**不含歧义**的，而且如果可能的话，最好能和“重新创建该对象所需的源代码”保持一致。这就是为什么我们的 `Vector` 的表示看起来就像是在调用类的构造函数（例如 `Vector(3, 4)`）。

与之相对，`__str__` 会被内建函数 `str()` 调用，并且会被 `print` 函数隐式使用。它应该返回一个适合给终端用户展示的字符串。

有时候，`__repr__` 返回的字符串本身就足够友好，这时你就不必再去实现 `__str__`——因为从 `object` 类继承下来的默认实现会在需要时回退调用 `__repr__`。本笔记中的示例 5-2 是几个自定义了 `__str__` 的例子之一。


<aside class="fluent-callout" data-kind="tip"><strong>先实现哪一种字符串表示</strong>

习惯了其他语言的 `toString` 方法，容易写了 `__str__` 就收工。在 Python 中，如果只准备实现其中一个，作者建议优先实现 `__repr__`。Stack Overflow 的问答《What is the difference between __str__ and __repr__ in Python?》中，Alex Martelli 和 Martijn Pieters 都给出了解释。

</aside>


### Boolean Value of a Custom Type

虽然 Python 有一个 `bool` 类型，但它会在布尔环境（Boolean context）中接受任何对象，例如 `if` 或 `while` 语句的条件，或作为 `and`、`or`、`not` 的操作数。为了判断某个值 `x` 是 *truthy*（真值为真）还是 *falsy*（真值为假），Python 会对其应用 `bool(x)`，得到 `True` 或 `False`。

默认情况下，自定义类的实例都被视为 truthy，除非实现了 `__bool__` 或 `__len__`。`bool(x)` 从对象类型查找 `__bool__`，调用后直接使用它返回的布尔值。如果类型没有提供 `__bool__`，Python 就尝试用 `__len__` 判断。合法长度为零时得到 `False`，为正时得到 `True`。两种方法都没有时，实例默认为真。

我们对 `__bool__` 的实现在概念上非常简单：向量的模为零时返回 `False`，否则返回 `True`。我们使用 `bool(abs(self))` 来实现，因为 `__bool__` 的返回值必须是布尔值。在 `__bool__` 方法之外，很少需要显式调用 `bool()`，因为任何对象都能用在布尔上下文中。

注意 `__bool__` 这个特殊方法如何使对象遵循《Python 标准库》中 *Built-in Types* 章节所定义的布尔值测试规则。


<aside class="fluent-callout" data-kind="tip"><strong>更快的真值判断</strong>

```python
def __bool__(self):
    return bool(self.x or self.y)
```

这个版本不太容易读，省去了从 `abs()` 调用 `__abs__()` 再求向量长度的过程。判断零向量只需检查两个坐标是否都为零，无需求欧几里得长度 `√(x² + y²)`。之所以显式调用 `bool()`，是因为 `__bool__` 必须返回布尔值，而 `x or y` 返回原操作数。若 `x` 的真值为真就返回 `x`，否则返回 `y`。

</aside>


### Collection API

**图 1-2** 展示了语言中几类核心集合类型的接口。图中的所有类都是 ABC（抽象基类，abstract base classes）。ABC 以及 `collections.abc` 模块会在第 13 章详细介绍。本节的目标是从全局角度展示 Python 最重要的集合接口，并说明它们是如何由特殊方法构建起来的。

<img src="/images/fluent-python/b385dc5a6b278d8f.webp" alt="图1-2 基础集合类型彩色类图">

*图 1-2 · Python 基础集合类型的 UML 类图。空心三角箭头从派生接口指向基接口。`Collection` 同时要求迭代、长度和成员检测三种能力。图中保留代码原名。`Collection` 和 `Reversible` 均自 Python 3.6 提供。*


<aside class="fluent-callout" data-kind="tip"><strong>从下往上读</strong>

例如从 `Sequence` 沿箭头可以到达 `Reversible` 和 `Collection`，再一路找到三个基础能力。原图用斜体标示抽象方法，具体方法则可继承。下面列出 Python 3.10 中各接口的完整抽象方法集合，包含从基类继承且尚未实现的方法。内置的 `list`、`dict` 可通过注册成为虚拟子类。 [Python · 容器抽象基类](https://docs.python.org/3.10/library/collections.abc.html) · [CPython 3.6 · ABC 定义](https://github.com/python/cpython/blob/v3.6.0/Lib/_collections_abc.py)

</aside>


| 抽象基类 | 尚需具体子类实现的方法 |
| --- | --- |
| `Iterable` | `__iter__` |
| `Sized` | `__len__` |
| `Container` | `__contains__` |
| `Reversible` | `__iter__`、`__reversed__` |
| `Collection`、`Set` | `__contains__`、`__iter__`、`__len__` |
| `Sequence` | `__getitem__`、`__len__` |
| `Mapping` | `__getitem__`、`__iter__`、`__len__` |

每个最顶层的 ABC 都只定义了一个特殊方法。`Collection` ABC（Python 3.6 新增）统一了所有集合都应实现的三个基本接口：

- **Iterable**：支持 `for`、解包（unpacking）等各种迭代形式
- **Sized**：支持内建函数 `len`
- **Container**：支持 `in` 运算符

具体类可以在继承这些 ABC 之外，通过提供所需的特殊方法来满足接口。以 `Sized` 为例，类提供了符合约定的 `__len__`（返回非负整数），实例就可以交给 `len()`。

`Collection` 有三个非常重要的特化类别：

- **Sequence（序列）**：形式化了内建类型 `list` 和 `str` 的接口
- **Mapping（映射）**：由 `dict`、`collections.defaultdict` 等实现
- **Set（集合）**：由内建类型 `set` 和 `frozenset` 实现

在图示的三种抽象基类中，只有 `Sequence` 继承了 `Reversible`。作者用三类接口对顺序的承诺来解释这个选择。序列有位置，元素可以按任意顺序排放，再按相反的位置顺序读取。映射和集合接口本身没有规定这种位置顺序。


<aside class="fluent-callout" data-kind="note"><strong>学习补注</strong>

具体类型可以另外支持反向迭代。Python 3.8 起，`dict` 支持 `reversed(d)`。 [Python · 字典操作](https://docs.python.org/3.10/library/stdtypes.html#mapping-types-dict)

</aside>


从 Python 3.7 开始，`dict` 类型被正式定义为“有序的”，但这仅意味着键的插入顺序会被保留，并不意味着你可以随意重新排列字典中的键。

图中为 `Set` 列出的双下划线方法对应中缀运算符。例如，`a & b` 计算集合 `a` 与 `b` 的交集，它是通过特殊方法 `__and__` 来实现的。

接下来的两章会详细讨论标准库中的序列、映射和集合。

下面我们将进入 Python 数据模型中关于特殊方法的主要分类。

## 特殊方法速查与综合练习

### Overview of Special Methods

《Python 语言参考》的 **“数据模型（Data Model）”** 章节列出了 80 多个特殊方法名称，其中超过一半用于实现算术、按位运算以及比较运算符。为了概览这些可用的特殊方法，请查看后面的表格。

**表 1-1** 展示了特殊方法名称，但不包括那些用于实现中缀运算符或核心数学函数（如 `abs`）的方法。本笔记将会介绍其中的大部分方法，包括最近新增的那些，例如：

- Python 3.5 引入的异步特殊方法，如 `__anext__`
- Python 3.6 引入的类定制钩子 `__init_subclass__`

这些方法将在后续章节中逐步展开讲解。

**表 1-1 · 特殊方法（运算符另见表 1-2）**

| 类别 | 特殊方法 |
| --- | --- |
| 字符串、字节与路径表示 | `__repr__`、`__str__`、`__format__`、`__bytes__`、`__fspath__` |
| 数值转换、真值与哈希 | `__bool__`、`__complex__`、`__int__`、`__float__`、`__hash__`、`__index__` |
| 模拟集合类对象 | `__len__`、`__getitem__`、`__setitem__`、`__delitem__`、`__contains__` |
| 迭代 | `__iter__`、`__aiter__`、`__next__`、`__anext__`、`__reversed__` |
| 调用或协程执行 | `__call__`、`__await__` |
| 上下文管理 | `__enter__`、`__exit__`、`__aexit__`、`__aenter__` |
| 实例创建与销毁 | `__new__`、`__init__`、`__del__` |
| 属性管理 | `__getattr__`、`__getattribute__`、`__setattr__`、`__delattr__`、`__dir__` |
| 属性描述符 | `__get__`、`__set__`、`__delete__`、`__set_name__` |
| 抽象基类 | `__instancecheck__`、`__subclasscheck__` |
| 类元编程 | `__prepare__`、`__init_subclass__`、`__class_getitem__`、`__mro_entries__` |

中缀运算符和数值运算符由 **表 1-2** 中列出的特殊方法提供支持。最近新增的方法包括：

- `__matmul__`
- `__rmatmul__`
- `__imatmul__`

这些方法是在 Python 3.5 中加入的，用来支持 `@` 运算符作为矩阵乘法的中缀操作符，我们将在第 16 章详细讨论它们。

**表 1-2 · 运算符、符号和方法**

| 类别 | 符号 | 特殊方法 |
| --- | --- | --- |
| 一元数值运算 | <code>-</code>、<code>+</code>、<code>abs()</code> | `__neg__`、`__pos__`、`__abs__` |
| 富比较 | <code>&lt;</code>、<code>&lt;=</code>、<code>==</code>、<code>!=</code>、<code>&gt;</code>、<code>&gt;=</code> | `__lt__`、`__le__`、`__eq__`、`__ne__`、`__gt__`、`__ge__` |
| 算术 | <code>+</code>、<code>-</code>、<code>*</code>、<code>/</code>、<code>//</code>、<code>%</code>、<code>@</code>、<code>divmod()</code>、<code>round()</code>、<code>**</code>、<code>pow()</code> | `__add__`、`__sub__`、`__mul__`、`__truediv__`、`__floordiv__`、`__mod__`、`__matmul__`、`__divmod__`、`__round__`、`__pow__` |
| 反向算术 | 同算术运算 | `__radd__`、`__rsub__`、`__rmul__`、`__rtruediv__`、`__rfloordiv__`、`__rmod__`、`__rmatmul__`、`__rdivmod__`、`__rpow__` |
| 增强算术赋值 | <code>+=</code>、<code>-=</code>、<code>*=</code>、<code>/=</code>、<code>//=</code>、<code>%=</code>、<code>@=</code>、<code>**=</code> | `__iadd__`、`__isub__`、`__imul__`、`__itruediv__`、`__ifloordiv__`、`__imod__`、`__imatmul__`、`__ipow__` |
| 按位运算 | <code>&</code>、<code>&#124;</code>、<code>^</code>、<code>&lt;&lt;</code>、<code>&gt;&gt;</code>、<code>~</code> | `__and__`、`__or__`、`__xor__`、`__lshift__`、`__rshift__`、`__invert__` |
| 反向按位运算 | 同二元按位运算 | `__rand__`、`__ror__`、`__rxor__`、`__rlshift__`、`__rrshift__` |
| 增强按位赋值 | <code>&=</code>、<code>&#124;=</code>、<code>^=</code>、<code>&lt;&lt;=</code>、<code>&gt;&gt;=</code> | `__iand__`、`__ior__`、`__ixor__`、`__ilshift__`、`__irshift__` |


<aside class="fluent-callout" data-kind="tip"><strong>反向方法与增强赋值</strong>

当左操作数对应的特殊方法无法处理运算时，Python 可以在右操作数上尝试反向方法。增强赋值把中缀运算与赋值合在一起，例如 `a += b`。第 16 章会详细说明右侧严格子类的优先级，以及原地方法缺失或返回 `NotImplemented` 时如何回退。

</aside>


### Why len Is Not a Method

我在 2013 年向核心开发者 Raymond Hettinger 提过这个问题，他的回答引用了《Python 之禅》中的一句话：**“实用性胜过纯粹性（practicality beats purity）。”**

在本章前面“特殊方法是如何使用的”（第 8 页）中，我已经说明了许多内置类型的 `len(x)` 为什么很快。以 CPython 的内置列表为例，底层长度操作直接读取 C 结构体中的计数，省去了 Python 方法调用。获取集合中元素数量是一个极其常见的操作，因此必须对最基本、最常用的类型（如 `str`、`list`、`memoryview` 等）做到极高效率。

换句话说，`len` 并不是作为方法被调用的——它是 Python 数据模型的一部分，和 `abs` 一样由数据模型规定用法。实现 `__len__`，就能让自己的对象也支持 `len`。这在内置类型的效率和语言的一致性之间取得了平衡。《Python 之禅》里还有一句同样适用的话，**特殊情况也不足以破坏规则**。


<aside class="fluent-callout" data-kind="tip"><strong>把 abs 和 len 看成一元运算符</strong>

从这个角度看，`abs(x)` 和 `len(x)` 的函数调用形式就容易理解了，即使读者习惯了面向对象语言里的方法调用形式。Python 的直接前身 ABC 语言率先采用过不少 Python 后来拥有的特性。ABC 的 `#s` 相当于 `len(s)`。把 `#` 写在中间时，`x#s` 统计 `x` 在 `s` 中出现的次数，对应 Python 序列的 `s.count(x)`。

</aside>


### 本章总结

通过实现特殊方法，你的对象就能像内建类型一样表现，从而使 Python 社区所推崇的“Pythonic” 代码风格成为可能。

对 Python 对象而言，一个基本需求是拥有两个可用的字符串表示形式：

- 一个供调试和日志使用（`__repr__`）
- 一个供最终用户查看（`__str__`）

这也是为什么数据模型中包含 `__repr__` 和 `__str__`。

模拟序列行为（如前面的 `FrenchDeck` 示例）是特殊方法最常见的用途之一。例如，数据库访问库经常将查询结果包装为行为类似序列的集合。第 2 章介绍如何用好已有的序列类型，第 12 章会把这里的二维 `Vector` 扩展到任意维数，借此说明如何实现自己的序列。

运算符重载让 Python 能提供多种数值类型。从内置数值到标准库中的 `decimal.Decimal` 和 `fractions.Fraction`，都支持中缀算术运算。NumPy 的矩阵和张量也支持中缀运算。第 16 章将通过扩展 `Vector` 展示如何实现运算符，包括反向运算符和增强赋值。

本笔记后续章节将陆续介绍 Python 数据模型中的大多数剩余特殊方法。

### 延伸阅读

《Python 语言参考》的「数据模型」一章，是本章和全书许多主题的权威资料。 [Python 语言参考 · 数据模型](https://docs.python.org/3.10/reference/datamodel.html)

Alex Martelli、Anna Ravenscroft、Steve Holden 合著的《Python in a Nutshell》第三版（O’Reilly）深入介绍了数据模型。关于属性访问机制，除了 CPython 自己的 C 源码，这是我所见过最权威的说明。Martelli 也常在 Stack Overflow 答题。当时，他的回答已超过 6,200 条，可参见他在该站的个人主页。

David Beazley 有两本笔记详细讲解 Python 3 的数据模型。《Python Essential Reference》第四版由 Addison-Wesley 出版，《Python Cookbook》第三版由他和 Brian K. Jones 合著、O’Reilly 出版。

Gregor Kiczales、Jim des Rivières、Daniel G. Bobrow 合著的《The Art of the Metaobject Protocol》（MIT Press）解释了元对象协议的概念。Python 数据模型就是一种元对象协议。

### Soapbox（作者的题外话）

#### 数据模型还是对象模型

Python 文档称它为「Python 数据模型」，多数作者可能会叫它「Python 对象模型」。《Python in a Nutshell》第三版和 David Beazley 的《Python Essential Reference》第四版都是讲这个主题的好书，用的都是「对象模型」。维基百科给出的第一种定义，大意是某门编程语言中对象通常具备的性质。这正是 Python 数据模型所描述的内容。本笔记沿用「数据模型」，因为 Python 文档习惯用它指称 Python 的对象模型，也是语言参考中和本笔记最相关的一章的标题。

#### 麻瓜的方法

《The Original Hacker’s Dictionary》对 *magic* 的定义包括两类情况。一类是还未解释、或过于复杂而难以解释的事。另一类是鲜为人知，却能使原本不可能之事成为可能的特性。

Ruby 社区把与特殊方法对应的机制称为 *magic methods*。Python 社区也有不少人沿用这个词。我认为特殊方法恰好与神秘魔法相反。Python 和 Ruby 都给用户开放了文档齐备的元对象协议，让你我这样的麻瓜也能模拟许多解释器核心开发者可以使用的特性。

作者接着以写书时的 Go 为例。有些 Go 对象拥有用户无法为自定义类型增添的语法能力。数组、字符串和映射可以写成 `a[i]`，却没有一个钩子能让自己从头定义的集合类型按同样的语法下标访问。作者指出，当时 Go 也没有供用户实现的可迭代接口或迭代器对象，`for/range` 仅对五类内置结构适用，包括数组、字符串和映射。作者期待后来能有所扩展，并认为书中所比较的 Go 版本在这方面比 Python 或 Ruby 的元对象协议有限。


<aside class="fluent-callout" data-kind="note"><strong>学习补注 · Go 后续版本</strong>

Go 1.22 为 `range` 增加了整数，1.23 又让符合签名约定的迭代函数可以作为 `range` 的表达式。下标运算仍按语言规范支持的类型执行，结构体不能靠自定义方法重载 `a[i]`。 [Go · 迭代函数](https://go.dev/doc/go1.23#language) · [Go · 下标表达式](https://go.dev/ref/spec#Index_expressions)

</aside>


#### 元对象

《The Art of the Metaobject Protocol》（简称 AMOP）是我最喜欢的计算机书名。这里提它，是因为「元对象协议」这个词有助于理解 Python 数据模型和其他语言中的类似机制。「元对象」指语言本身的构建块，「协议」在这里和接口同义。因此，元对象协议可以看作是「对象模型」的另一种说法，也就是核心语言构造的 API。

丰富的元对象协议让一门语言可以扩展到新的编程范式。AMOP 的第一作者 Gregor Kiczales 后来成为面向切面编程的先驱，也是 Java 扩展 AspectJ 的最初作者。面向切面编程在 Python 这样的动态语言中较容易实现，也已有框架采用它。原书着重举出 `zope.interface`，它是构建 Plone 内容管理系统所用框架的一部分。

### 本章重点自测

1. 只实现 `__len__` 和整数下标时，`len`、反向迭代、切片各有什么前提？
2. 为什么 `FrenchDeck` 能复用列表的行为？修改内部数据结构时要保留什么？
3. `repr(x)` 和 `bool(x)` 各回答什么问题？没有 `__bool__` 时会怎样？
4. `for card in deck` 在没有 `__iter__` 的情况下怎样知道该停了？
5. 仿照图 1-1 写下 `Vector(3, 4) * -2` 的坐标和模。原示例能直接把 `-2` 放到左边吗？
6. 派生自 `Sequence` 时，通常至少实现哪两个方法？哪几个常见方法会由基类提供？
7. 把 `deck.__len__` 设成一个返回 `1` 的函数后，`deck.__len__()` 和 `len(deck)` 各返回什么？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. `len` 要求非负整数长度，反向迭代还要能读取有效整数下标。切片要求 `__getitem__` 能处理 `slice`。
2. 它持有列表，并把公开操作委托给列表。替换内部存储时要保持公开操作、返回结果和边界异常。
3. `repr` 给出便于检查对象的字符串。没有 `__bool__` 时，真值检查可使用 `__len__`，两者皆无时默认视为真。
4. 从整数索引 `0` 开始逐项调用下标协议，遇到 `IndexError` 时结束。
5. 坐标为 `(-6, -8)`，模为 `10.0`。原例没有 `__rmul__`，`-2 * Vector(3, 4)` 会抛出 `TypeError`。
6. 实现 `__len__` 和 `__getitem__`。基类提供 `__iter__`、`__reversed__`、`__contains__`、`index` 和 `count`。
7. 显式调用先找到实例属性，返回 `1`。隐式长度操作从类型查找特殊方法，仍返回 `52`。

</details>


### 脚注

<div class="fluent-footnote" id="fn-0f994e9b3c">

1. 引文出自 Jim Hugunin 为 Samuele Pedroni 和 Noel Rappin 合著的《Jython Essentials》（O’Reilly）所写的序言 *Story of Jython*。

</div>

<div class="fluent-footnote" id="fn-bb63850122">

2. C 的 `struct` 是有命名字段的记录类型。

</div>

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-1/">第 2 章 序列</a>
