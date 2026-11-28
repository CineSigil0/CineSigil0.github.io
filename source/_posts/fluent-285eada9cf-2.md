---
title: 第 1 章 Python 数据模型 · 2/6
date: '2026-11-28 08:08:00'
description: Python 学习笔记，第 1 章 Python 数据模型。
cover: /images/covers/fluent-285eada9cf-2.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 3921c93e8d665e1d
obsidian_day: '2026-11-28'
obsidian_order: 9
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>冷水猴（第五世代）</li><li>冷水猿（第五世代）</li></ol></nav>

## A Pythonic Card Deck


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


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-3/">第 1 章 Python 数据模型 · 3/6</a>
