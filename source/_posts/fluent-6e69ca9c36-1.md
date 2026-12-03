---
title: 第 17 章 迭代器、生成器与经典协程
date: '2026-12-01 08:20:00'
description: Python 学习笔记，第 17 章 迭代器、生成器与经典协程。
cover: /images/covers/fluent-6e69ca9c36-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: b5b33721526b38ab
obsidian_day: '2026-12-01'
obsidian_order: 21
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>偶叫獒（第九世代）</li><li>獒教父（第九世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-43ba006e69-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0e5cc75362-1/">下一章</a>

## 迭代协议与 Sentence 实现

### 本章重点线索

- 顺着 `iter()` 和 `next()` 拆开 `for` 循环，辨认可重复遍历的来源和保存当前位置的游标。
- 对照 `Sentence` 的五个版本，观察分词是预先完成还是按需执行。
- 用标准库六张速查表组织数据流，特别关注何时取项、何时停止、何时缓存。
- 用 `yield from` 串接迭代来源、沿继承树做深度优先遍历，并接收子生成器的返回值。
- 用 `send()` 驱动经典协程，区分产出、接收、正常结束和关闭。

> 我在程序里看到反复出现的结构时，会把它当成有问题的征兆。程序的形态应当只反映它要解决的问题。代码中任何其他规律，在我看来都意味着所用的抽象还不够强大。往往是我在亲手写出某个宏展开后的代码，而这个宏本来该由我写出来。<br>
> ——Paul Graham，Lisp 程序员、风险投资人，《Revenge of the Nerds》

这是第四篇「控制流」的第一章。从图像像素到核苷酸序列，数据处理经常要对一系列数据施加计算。数据放不进内存时，可以在需要下一项时再把它取出来。这正是迭代器承担的工作。Python 已把迭代器模式融入语言。标准集合都可迭代，`for` 循环、列表与字典及集合推导式、解包赋值和集合构造器都使用这套机制。

### 本章有哪些新增内容

第二版把 `yield from` 从一页扩写到约六页，加入观察委托行为的小实验，逐步实现递归遍历树，并补上 `Iterable`、`Iterator` 和 `Generator` 的标注。经典协程在第一版有约四十页，是许多读者最难读的一章。Python 3.5 引入原生协程后，第二版保留约九页作为入门，第一版的整章经更新后移至伴随网站，第二版纸书这里只讲入门。第 21 章将讨论由 `async def` 声明的原生协程。

### 一个单词序列

给 `Sentence` 一段文本，期望能按词遍历。第一版用正则 `\w+` 找出连续的单词字符，`findall()` 把所有不重叠的匹配保存为列表。下标和长度再委托给这个列表。这里把正则匹配到的一段叫“词”；`__len__` 为对象提供长度，建立迭代并不依赖它。第 12 章的向量也用过 `reprlib.repr()`。对于这里的字符串，默认将过长的表示缩至 30 个字符。

**示例 17-1 · sentence.py，把句子实现为词序列**

```python
import re
import reprlib

RE_WORD = re.compile(r'\w+')


class Sentence:

    def __init__(self, text):
        self.text = text
        self.words = RE_WORD.findall(text)

    def __getitem__(self, index):
        return self.words[index]

    def __len__(self):
        return len(self.words)

    def __repr__(self):
        return 'Sentence(%s)' % reprlib.repr(self.text)
```

**示例 17-2 · 在交互环境迭代句子**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; s = Sentence(&#39;&quot;The time has come,&quot; the Walrus said,&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; s</span>
<span class="terminal-output">Sentence(&#39;&quot;The time ha... Walrus said,&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; for word in s:</span>
<span class="terminal-input">...     print(word)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">The</span>
<span class="terminal-output">time</span>
<span class="terminal-output">has</span>
<span class="terminal-output">come</span>
<span class="terminal-output">the</span>
<span class="terminal-output">Walrus</span>
<span class="terminal-output">said</span>
<span class="terminal-input">&gt;&gt;&gt; list(s)</span>
<span class="terminal-output">[&#39;The&#39;, &#39;time&#39;, &#39;has&#39;, &#39;come&#39;, &#39;the&#39;, &#39;Walrus&#39;, &#39;said&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; s[0]</span>
<span class="terminal-output">&#39;The&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; s[5]</span>
<span class="terminal-output">&#39;Walrus&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; s[-1]</span>
<span class="terminal-output">&#39;said&#39;</span></code></pre>


后续四个版本保留逐词迭代，从第二版起移除下标接口。开始之前先看为什么这一版没有直接定义 `__iter__` 也能遍历。

### 为什么序列可迭代 · iter 函数

当解释器要迭代对象时，原则上先取得 `iter(obj)`。对象类型实现了 `__iter__` 时，调用它取得迭代器。若不存在该方法，Python 还支持旧式序列后备协议：包装 `__getitem__`，从整数索引 0 开始依次访问，直到 `IndexError`。如果这两种接口都无，`iter(obj)` 抛 `TypeError`。若 `__iter__` 存在但返回 `None` 等无法作为迭代器的值，错误同样会暴露，并不会改试下标。

标准序列也实现了 `__iter__`。自己编写可迭代类型时，通常应直接提供它。为了兼容旧式序列，Python 3.10 仍支持从下标取项。下面的 `Spam` 会在第一次取项时打印下标 0，随后报告序列结束。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from collections import abc</span>
<span class="terminal-input">&gt;&gt;&gt; class Spam:</span>
<span class="terminal-input">...     def __getitem__(self, i):</span>
<span class="terminal-input">...         print(&#39;-&gt;&#39;, i)</span>
<span class="terminal-input">...         raise IndexError()</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; spam_can = Spam()</span>
<span class="terminal-input">&gt;&gt;&gt; iter(spam_can)</span>
<span class="terminal-output">&lt;iterator object at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; list(spam_can)</span>
<span class="terminal-output">-&gt; 0</span>
<span class="terminal-output">[]</span>
<span class="terminal-input">&gt;&gt;&gt; isinstance(spam_can, abc.Iterable)</span>
<span class="terminal-output">False</span></code></pre>


`Iterable` 的子类钩子检查类是否提供 `__iter__`，即使没有显式继承或注册。方法体只有 `pass` 时，类型检查仍然通过；实际调用会收到 `None` 并报错。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from collections import abc</span>
<span class="terminal-input">&gt;&gt;&gt; class GooseSpam:</span>
<span class="terminal-input">...     def __iter__(self):</span>
<span class="terminal-input">...         pass</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; issubclass(GooseSpam, abc.Iterable)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; goose_spam_can = GooseSpam()</span>
<span class="terminal-input">&gt;&gt;&gt; isinstance(goose_spam_can, abc.Iterable)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; iter(goose_spam_can)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">TypeError: iter() returned non-iterator of type &#39;NoneType&#39;</span></code></pre>


如果需要保存输入、稍后才消费，在接收处取得迭代器有助于及早暴露接口错误。如果马上就要遍历，可以直接进入循环，或先取得游标再消费它。参见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-54809b18f2-1/">可迭代来源与一次性游标</a>。[Python 内置函数 `iter`](https://docs.python.org/3.10/library/functions.html#iter)

#### 带可调用对象的 iter

`iter(func, sentinel)` 让每次取项调用无参的 `func()`。返回值与哨兵比较相等时终止，该值不再产出。举例说，每次掷一颗六面骰，传入哨兵 `1` 后，循环会在第一次掷到 1 时停下，先前结果可能为空。下面用确定的输入模拟同一过程：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; rolls = iter([4, 3, 1, 6])</span>
<span class="terminal-input">&gt;&gt;&gt; list(iter(rolls.__next__, 1))</span>
<span class="terminal-output">[4, 3]</span>
<span class="terminal-input">&gt;&gt;&gt; next(rolls)</span>
<span class="terminal-output">6</span></code></pre>


原书的 `d6()` 每次调用 `randint(1, 6)`，实际滚出的次数和结果会变。哨兵迭代器一旦耗尽，继续读取仍然结束。要重新掷一轮，可调用 `iter(d6, 1)` 创建新游标。

下面恢复原书的随机掷骰交互。原书的四次输出是 `4`、`3`、`6` 和 `3`。实际运行可能打印零个或多个数，`1` 始终只负责结束迭代。


<pre class="fluent-terminal"><code><span class="terminal-output">&gt;&gt;&gt; from random import randint</span>
<span class="terminal-output">&gt;&gt;&gt; def d6():</span>
<span class="terminal-output">...     return randint(1, 6)</span>
<span class="terminal-output">...</span>
<span class="terminal-output">&gt;&gt;&gt; d6_iter = iter(d6, 1)</span>
<span class="terminal-output">&gt;&gt;&gt; d6_iter</span>
<span class="terminal-output">&lt;callable_iterator object at 0x...&gt;</span>
<span class="terminal-output">&gt;&gt;&gt; for roll in d6_iter:</span>
<span class="terminal-output">...     print(roll)</span>
<span class="terminal-output">...</span>
<span class="terminal-output">4</span>
<span class="terminal-output">3</span>
<span class="terminal-output">6</span>
<span class="terminal-output">3</span></code></pre>


读取二进制文件时，可以用 `partial(f.read, 64)` 把读取大小绑定为 64，得到可无参调用的 `read64`。再用 `iter(read64, b'')` 在 `with` 内逐块读取。最后一个非空短块也会产出，直到返回空字节串才结束。见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-54809b18f2-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E4%BF%9D%E7%95%99%E4%BA%8C%E8%BF%9B%E5%88%B6%E6%96%87%E4%BB%B6%E7%9A%84%E6%9C%80%E5%90%8E%E4%B8%80%E4%B8%AA%E7%9F%AD%E5%9D%97">按块读取实操</a>。

### 可迭代对象与迭代器

**可迭代对象**是 `iter(obj)` 能取得迭代器的对象。**迭代器**保存遍历状态，每次 `next(it)` 返回下一项，结束时抛 `StopIteration`，而 `iter(it) is it`。容器通常能多次制造独立游标。文件和生成器对象也可迭代，却往往就是那个只走一次的游标。

下列手工循环还原了 `for` 的关键步骤。只处理从取项动作抛出的 `StopIteration`，循环体里的异常仍按常规传播。

```python
it = iter('ABC')
while True:
    try:
        char = next(it)
    except StopIteration:
        break
    print(char)
```

<img src="/images/fluent-python/455f4a4f000883cd.webp" alt="图17-1 可迭代对象与迭代器">

*图 17-1 · Iterator 继承 Iterable，Iterable 的 __iter__ 与 Iterator 的 __next__ 是抽象方法。Iterator 提供具体的 __iter__，直接返回自身。一般可重复遍历的容器则可从 __iter__ 创建新游标。*

**示例 17-3 · 标准库 Iterator 的定义摘录**

```python
class Iterator(Iterable):

    __slots__ = ()

    @abstractmethod
    def __next__(self):
        'Return the next item from the iterator. When exhausted, raise StopIteration'
        raise StopIteration

    def __iter__(self):
        return self

    @classmethod
    def __subclasshook__(cls, C):
        if cls is Iterator:
            return _check_methods(C, '__iter__', '__next__')
        return NotImplemented
```

这是 `Lib/_collections_abc.py` 的内部代码，使用同模块的 `_check_methods`，无需在应用中复制。子类钩子沿 `__mro__` 查找两个方法，供 `issubclass(C, Iterator)` 与 `isinstance(x, Iterator)` 使用。它只能检查成员形状，无法保证迭代语义。使用迭代器时调用 `next(it)`。基础图解见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-164c513967-1/">迭代器概念</a>。

`isinstance(x, Iterator)` 是原书用于识别迭代器的结构检查。它不能验证实现是否遵守耗尽约定。Python 2 的迭代器使用 `next()` 方法，Python 3 改为 `__next__()`。两代代码都可以通过内置的 `next(it)` 取下一项。原书援引 Python 3.9 的 `Lib/types.py` 注释，内置迭代器的类型多且可能变动，验证协议时应看 `__iter__` 和 `__next__` 两项。

下面继续使用示例 17-1 的 `Sentence`。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; s3 = Sentence(&#39;Life of Brian&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; it = iter(s3)</span>
<span class="terminal-input">&gt;&gt;&gt; it</span>
<span class="terminal-output">&lt;iterator object at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; next(it)</span>
<span class="terminal-output">&#39;Life&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; next(it)</span>
<span class="terminal-output">&#39;of&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; next(it)</span>
<span class="terminal-output">&#39;Brian&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; next(it)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">StopIteration</span>
<span class="terminal-input">&gt;&gt;&gt; list(it)</span>
<span class="terminal-output">[]</span>
<span class="terminal-input">&gt;&gt;&gt; list(iter(s3))</span>
<span class="terminal-output">[&#39;Life&#39;, &#39;of&#39;, &#39;Brian&#39;]</span></code></pre>


迭代器协议没有通用的探查剩余项或重置接口。合规的迭代器首次报告耗尽后，继续取项仍会报告耗尽。对 `it` 再调用 `iter()` 得到的还是它自己。如果来源是网络包，已经读过的包也不会因为重新调用 `iter()` 而重放。[Python 迭代器协议](https://docs.python.org/3.10/library/stdtypes.html#iterator-types)

### 带 __iter__ 的 Sentence 类

#### 第 2 版 · 经典迭代器模式

现在用两个类区分源和游标：`Sentence` 持有文本与分词结果。每次遍历分配新的 `SentenceIterator`。后者保留单词列表的引用和当前下标。

**示例 17-4 · sentence_iter.py，手写迭代器类**

```python
import re
import reprlib

RE_WORD = re.compile(r'\w+')


class Sentence:

    def __init__(self, text):
        self.text = text
        self.words = RE_WORD.findall(text)

    def __repr__(self):
        return f'Sentence({reprlib.repr(self.text)})'

    def __iter__(self):
        return SentenceIterator(self.words)


class SentenceIterator:

    def __init__(self, words):
        self.words = words
        self.index = 0

    def __next__(self):
        try:
            word = self.words[self.index]
        except IndexError:
            raise StopIteration()
        self.index += 1
        return word

    def __iter__(self):
        return self
```

取项成功后才把下标加一，序列越界则转为 `StopIteration`。作为自身的迭代器，`SentenceIterator.__iter__` 返回 `self`。作为可重复读取的来源，`Sentence.__iter__` 分配新迭代器。`iter(s)` 各次得到的游标互不干扰，却可以共享同一份单词列表。如果共享数据可变，调用方还要约定迭代期间能否修改它。

#### 可重复遍历的容器应分配独立游标

《设计模式》列出迭代器模式的三种用途。调用方可以访问聚合对象的元素而无需了解内部表示，可以对同一对象开启多趟遍历，还可以用统一的接口遍历不同结构。第三点就是遍历上的多态，调用方可以用同一段循环消费列表、这个句子类或其他来源。

把当前位置存到可重复读取的容器自身，会让嵌套循环和并行推进的两趟遍历共用游标。对文件之类的一次性流，直接提供自身作为迭代器符合它的生命周期。示例 17-4 的 `SentenceIterator.__iter__` 保证游标也能独立传给 `for`。若显式继承 `abc.Iterator`，可以直接继承这个返回 `self` 的实现。经典迭代器模式还有两项用途。调用方可以遍历聚合对象而不接触内部表示，同一套遍历接口也能用于不同的数据结构。手写版把状态管理摆在明面上。Python 的 `yield` 借鉴了 Barbara Liskov 的 CLU，后续版本用它把保存状态的工作交给解释器。

#### 第 3 版 · 生成器函数

用 `yield` 让解释器替我们维护下一个取项位置。在这里，`Sentence` 仍在构造时准备好单词列表，只有遍历部分改为生成器。

**示例 17-5 · sentence_gen.py，生成器版本的 __iter__**

```python
import re
import reprlib

RE_WORD = re.compile(r'\w+')


class Sentence:

    def __init__(self, text):
        self.text = text
        self.words = RE_WORD.findall(text)

    def __repr__(self):
        return 'Sentence(%s)' % reprlib.repr(self.text)

    def __iter__(self):
        for word in self.words:
            yield word


# done!
```

`Sentence.__iter__()` 的函数体含 `yield`，每次调用都得到一个生成器对象。若只需要遍历现成列表，第一版审阅者 Alex Martelli 建议用普通函数写 `return iter(self.words)`。第二版审阅者 Leonardo Rochael 建议改写成 `yield from self.words`。作者在这里保留循环，是为了用显式 `yield` 介绍生成器函数。三种写法的结果都可逐项消费。

#### 生成器怎样工作

定义中出现 `yield` 的普通 `def` 是生成器函数，即使某次执行不会走进 `yield` 所在分支。调用它得到生成器对象。函数体通常在第一次取项时才进入。执行到 `yield`，把当前值交给调用方，并暂停于该点。

设计生成器时，有人建议用 `gen` 一类的新关键字声明生成器函数。Python 最终保留 `def`，由函数体中的 `yield` 表明其性质。作者有时给普通生成器函数的名字加上 `gen` 前缀或后缀，这并不普遍。实现可迭代接口时，方法名仍是 `__iter__`。本节的三数示例来自 David Kwast 的建议。[PEP 255](https://peps.python.org/pep-0255/)

<img src="/images/fluent-python/ca27291b1cdeb6f7.webp" alt="学习补图17-A yield 的暂停与恢复">

*学习补图 17-A · 初次取项进入函数体。暂停会保留局部变量和执行位置，下一次恢复从同一个暂停点继续。*

**示例 17-6 · 一个产出三个整数的生成器函数**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def gen_123():</span>
<span class="terminal-input">...     yield 1</span>
<span class="terminal-input">...     yield 2</span>
<span class="terminal-input">...     yield 3</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; gen_123 # doctest: +ELLIPSIS</span>
<span class="terminal-output">&lt;function gen_123 at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; gen_123()   # doctest: +ELLIPSIS</span>
<span class="terminal-output">&lt;generator object gen_123 at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; for i in gen_123():</span>
<span class="terminal-input">...     print(i)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">1</span>
<span class="terminal-output">2</span>
<span class="terminal-output">3</span>
<span class="terminal-input">&gt;&gt;&gt; g = gen_123()</span>
<span class="terminal-input">&gt;&gt;&gt; next(g)</span>
<span class="terminal-output">1</span>
<span class="terminal-input">&gt;&gt;&gt; next(g)</span>
<span class="terminal-output">2</span>
<span class="terminal-input">&gt;&gt;&gt; next(g)</span>
<span class="terminal-output">3</span>
<span class="terminal-input">&gt;&gt;&gt; next(g)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">StopIteration</span></code></pre>


函数对象 `gen_123` 可以多次调用，具体的 `g = gen_123()` 对象只走一遍。三次取到值以后，再取一次才执行到末尾并抛 `StopIteration`。生成器要正常结束可使用 `return`；直接在函数体抛出且未处理的 `StopIteration` 会按 PEP 479 转换成 `RuntimeError`。 [Python 表达式参考](https://docs.python.org/3.10/reference/expressions.html#yield-expressions) · [PEP 479](https://peps.python.org/pep-0479/)

**示例 17-7 · 用打印顺序观察生成器运行**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def gen_AB():</span>
<span class="terminal-input">...     print(&#39;start&#39;)</span>
<span class="terminal-input">...     yield &#39;A&#39;</span>
<span class="terminal-input">...     print(&#39;continue&#39;)</span>
<span class="terminal-input">...     yield &#39;B&#39;</span>
<span class="terminal-input">...     print(&#39;end.&#39;)</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; for c in gen_AB():</span>
<span class="terminal-input">...     print(&#39;--&gt;&#39;, c)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">start</span>
<span class="terminal-output">--&gt; A</span>
<span class="terminal-output">continue</span>
<span class="terminal-output">--&gt; B</span>
<span class="terminal-output">end.</span></code></pre>


第一次取项先打印 `start`，再在 `yield 'A'` 暂停，循环体才能打印 `--> A`。第二次在上一条 `yield` 后继续，先打印 `continue`，再交出 `B`。第三次打印 `end.` 后结束。 `for` 消化结束信号，正常离开。实操见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bbff5b027d-1/">yield 的控制流与流式管道</a>。

### 惰性的 Sentence

#### 第 4 版 · 惰性生成器

前几版先用 `findall` 保存所有匹配，即便只用第一个词。改用 `finditer`，正则引擎按需提供匹配对象，用 `match.group()` 提取匹配文本；这一版仍保存原字符串，只省去预先构造单词列表。如果源数据本身也装不下，就要按块或按行读取。

**示例 17-8 · sentence_gen2.py，以 finditer 按需匹配**

```python
import re
import reprlib

RE_WORD = re.compile(r'\w+')


class Sentence:

    def __init__(self, text):
        self.text = text

    def __repr__(self):
        return f'Sentence({reprlib.repr(self.text)})'

    def __iter__(self):
        for match in RE_WORD.finditer(self.text):
            yield match.group()
```

#### 第 5 版 · 惰性的生成器表达式

生成器表达式与列表推导式语法相近，前者构造生成器，后者立刻收集所有结果。利用打印就能看见执行时机的不同。

**示例 17-9 · 对同一个来源使用列表推导式和生成器表达式**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def gen_AB():</span>
<span class="terminal-input">...     print(&#39;start&#39;)</span>
<span class="terminal-input">...     yield &#39;A&#39;</span>
<span class="terminal-input">...     print(&#39;continue&#39;)</span>
<span class="terminal-input">...     yield &#39;B&#39;</span>
<span class="terminal-input">...     print(&#39;end.&#39;)</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; res1 = [x*3 for x in gen_AB()]</span>
<span class="terminal-output">start</span>
<span class="terminal-output">continue</span>
<span class="terminal-output">end.</span>
<span class="terminal-input">&gt;&gt;&gt; for i in res1:</span>
<span class="terminal-input">...      print(&#39;--&gt;&#39;, i)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">--&gt; AAA</span>
<span class="terminal-output">--&gt; BBB</span>
<span class="terminal-input">&gt;&gt;&gt; res2 = (x*3 for x in gen_AB())</span>
<span class="terminal-input">&gt;&gt;&gt; res2</span>
<span class="terminal-output">&lt;generator object &lt;genexpr&gt; at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; for i in res2:</span>
<span class="terminal-input">...      print(&#39;--&gt;&#39;, i)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">start</span>
<span class="terminal-output">--&gt; AAA</span>
<span class="terminal-output">continue</span>
<span class="terminal-output">--&gt; BBB</span>
<span class="terminal-output">end.</span></code></pre>


构造列表时，来源已被完整消费。加入生成器表达式后，只是在外层先取得迭代器，表达式体要等下游取项时才运行。 `res2` 的循环每次驱动一次生成器表达式，它再拉取来源并生成一个结果。

**示例 17-10 · sentence_genexp.py，返回生成器表达式**

```python
import re
import reprlib

RE_WORD = re.compile(r'\w+')


class Sentence:

    def __init__(self, text):
        self.text = text

    def __repr__(self):
        return f'Sentence({reprlib.repr(self.text)})'

    def __iter__(self):
        return (match.group() for match in RE_WORD.finditer(self.text))
```

此例的 `__iter__` 没有 `yield`，它是普通函数，执行时创建并返回生成器对象。这里在 `iter(s)` 时调用 `finditer` 取得匹配迭代器，在 `next()` 时才从中取匹配并调用 `match.group()`。示例 17-8 中的 `finditer` 位于生成器函数体内，第一次取项才会执行那一行。两版向调用方提供同样的逐词接口。

## 惰性求值、生成器与数据归约

### 什么时候使用生成器表达式

书中的向量用生成器表达式做相等比较、散列、范数、角度、格式化以及后续版本的加法和乘法。这类简短的处理流程可以把生成器直接交给 `all`、`sum` 或构造器，省去中间列表。若主要逻辑展开需要多个语句、异常处理或日志，命名的生成器函数通常更便于阅读与调试。


<aside class="fluent-callout" data-kind="tip"><strong>括号怎样写</strong>

原书沿用旧版 `Vector.__mul__` 的 `return Vector(n * scalar for n in self)`。生成器表达式是唯一实参，直接用函数调用的那对括号即可。如果还有其他实参，生成器表达式要单独套一层括号，例如 `sum((n * factor for n in v), 0.0)`，否则解析时抛 `SyntaxError`。

</aside>


#### 迭代器与生成器

迭代器按统一协议提供下一项。同步生成器是 Python 自动构造的一类迭代器。可以调用带 `yield` 的生成器函数，也可以求值一个生成器表达式。Python 术语表在不同条目用了“生成器迭代器”和“迭代器”两种名称。观察实际类型可知，这两种写法都得到 `generator` 对象。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def g():</span>
<span class="terminal-input">...     yield 0</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; g()</span>
<span class="terminal-output">&lt;generator object g at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; ge = (c for c in &#39;XYZ&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; ge</span>
<span class="terminal-output">&lt;generator object &lt;genexpr&gt; at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; type(g()), type(ge)</span>
<span class="terminal-output">(&lt;class &#39;generator&#39;&gt;, &lt;class &#39;generator&#39;&gt;)</span></code></pre>


下文保留原书“标准库中的生成器函数”这一小节名，涵盖 `map` 和 `itertools.count` 等返回迭代器的工具。它们返回的对象各有自己的类型。在 `async def` 里用 `yield` 会定义异步生成器函数，产生的对象走 `__aiter__`、`__anext__` 协议。原书将异步生成器写成在 Python 3.5 引入，实际引入版本为 Python 3.6。[PEP 525](https://peps.python.org/pep-0525/)

### 等差数列生成器

迭代接口也能用来逐项计算数值，例如等差数列。内置的 `range(start, stop[, step])` 给出有界整数序列，`step` 可以省略。这里想支持 `float`、`Fraction` 或 `Decimal`，于是选择 `ArithmeticProgression(begin, step[, end])`。作者换用 `begin` 和 `end`，提醒读者两者的参数顺序不同。这一版步长必传，`end` 可以省略，给出 `end` 时只产出严格小于它的项。

**示例 17-11 · 测试四种数值的等差数列**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; ap = ArithmeticProgression(0, 1, 3)</span>
<span class="terminal-input">&gt;&gt;&gt; list(ap)</span>
<span class="terminal-output">[0, 1, 2]</span>
<span class="terminal-input">&gt;&gt;&gt; ap = ArithmeticProgression(1, .5, 3)</span>
<span class="terminal-input">&gt;&gt;&gt; list(ap)</span>
<span class="terminal-output">[1.0, 1.5, 2.0, 2.5]</span>
<span class="terminal-input">&gt;&gt;&gt; ap = ArithmeticProgression(0, 1/3, 1)</span>
<span class="terminal-input">&gt;&gt;&gt; list(ap)</span>
<span class="terminal-output">[0.0, 0.3333333333333333, 0.6666666666666666]</span>
<span class="terminal-input">&gt;&gt;&gt; from fractions import Fraction</span>
<span class="terminal-input">&gt;&gt;&gt; ap = ArithmeticProgression(0, Fraction(1, 3), 1)</span>
<span class="terminal-input">&gt;&gt;&gt; list(ap)</span>
<span class="terminal-output">[Fraction(0, 1), Fraction(1, 3), Fraction(2, 3)]</span>
<span class="terminal-input">&gt;&gt;&gt; from decimal import Decimal</span>
<span class="terminal-input">&gt;&gt;&gt; ap = ArithmeticProgression(0, Decimal(&#39;.1&#39;), .3)</span>
<span class="terminal-input">&gt;&gt;&gt; list(ap)</span>
<span class="terminal-output">[Decimal(&#39;0&#39;), Decimal(&#39;0.1&#39;), Decimal(&#39;0.2&#39;)]</span></code></pre>


初始项跟随 `begin + step` 的类型。例如整数起点配分数步长时，先产出 `Fraction(0, 1)`。最后一组实验故意用十进制步长和浮点上界。生产代码如果需要严格的十进制边界，步长、起点和上界宜一起用十进制值，避免将二进制近似当作精确的十进制端点。

Python 2 曾有内置的 `coerce()`，Python 3 由算术运算的实现处理不同类型的组合。作者在 Python 邮件列表就此请教，Steven D’Aprano 给出了建议。这里通过求一次 `begin + step` 得到表达式结果的类型，再用它转换初始项。

**示例 17-12 · ArithmeticProgression 类**

```python
class ArithmeticProgression:

    def __init__(self, begin, step, end=None):
        self.begin = begin
        self.step = step
        self.end = end # None -> "infinite" series

    def __iter__(self):
        result_type = type(self.begin + self.step)
        result = result_type(self.begin)
        forever = self.end is None
        index = 0
        while forever or result < self.end:
            yield result
            index += 1
            result = self.begin + self.step * index
```

每次按 `begin + step * index` 重算，避免误差像反复把同一浮点步长加到上一项那样累积。浮点乘加依然可能舍入。此例的边界判断是 `result < end`，适用于到达该上界的递增序列。未实现递减终止，带上界却使用零步长或方向错误的步长时可能永不结束。消费前要明确这些输入前提。

原书在 Python 3.10 中对比一次乘法和重复累加。Python 3.12 起，`sum()` 改进了浮点求和，下面两条 `sum()` 的结果可能变化。手写 `+=` 仍能观察逐次舍入。[Python 3.12 的 `sum`](https://docs.python.org/3.12/library/functions.html#sum)


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; 100 * 1.1</span>
<span class="terminal-output">110.00000000000001</span>
<span class="terminal-input">&gt;&gt;&gt; sum(1.1 for _ in range(100))</span>
<span class="terminal-output">109.99999999999982</span>
<span class="terminal-input">&gt;&gt;&gt; 1000 * 1.1</span>
<span class="terminal-output">1100.0</span>
<span class="terminal-input">&gt;&gt;&gt; sum(1.1 for _ in range(1000))</span>
<span class="terminal-output">1100.0000000000086</span></code></pre>


**示例 17-13 · 用生成器函数取代只负责迭代的类**

```python
def aritprog_gen(begin, step, end=None):
    result = type(begin + step)(begin)
    forever = end is None
    index = 0
    while forever or result < end:
        yield result
        index += 1
        result = begin + step * index
```

只需要一个游标时，函数版省去类及字段。如果希望能对同一数列多次发起彼此独立的遍历，可重新调用函数，或者保留前一个容器式接口。原书代码目录 `17-it-generator/` 的 `aritprog_runner.py` 用一组 doctest 对比各版，示例 17-11 可直接把构造入口换成 `aritprog_gen`。

#### 用 itertools 实现等差数列

`itertools.count(start, step)` 每次给出下一项，通常无限。 `takewhile(pred, iterable)` 在第一次检测到假时结束。组合起来就得到有上界的迭代器。第一个不符合条件的项已被检查并消费。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import itertools</span>
<span class="terminal-input">&gt;&gt;&gt; gen = itertools.count(1, .5)</span>
<span class="terminal-input">&gt;&gt;&gt; next(gen)</span>
<span class="terminal-output">1</span>
<span class="terminal-input">&gt;&gt;&gt; next(gen)</span>
<span class="terminal-output">1.5</span>
<span class="terminal-input">&gt;&gt;&gt; next(gen)</span>
<span class="terminal-output">2.0</span>
<span class="terminal-input">&gt;&gt;&gt; next(gen)</span>
<span class="terminal-output">2.5</span>
<span class="terminal-input">&gt;&gt;&gt; gen = itertools.takewhile(lambda n: n &lt; 3, itertools.count(1, .5))</span>
<span class="terminal-input">&gt;&gt;&gt; list(gen)</span>
<span class="terminal-output">[1, 1.5, 2.0, 2.5]</span></code></pre>


**示例 17-14 · 用 count 和 takewhile 构造等差数列**

```python
import itertools


def aritprog_gen(begin, step, end=None):
    first = type(begin + step)(begin)
    ap_gen = itertools.count(first, step)
    if end is None:
        return ap_gen
    return itertools.takewhile(lambda n: n < end, ap_gen)
```

这一版没有 `yield`，调用时创建并返回已有的标准库迭代器。 `count` 使用重复加法，浮点结果可能与按索引重新计算的版本不同。检查无限迭代器的前几项可用 `islice`，不宜直接 `list(count())`。

### 标准库中的生成器函数

标准库支持逐行遍历文本文件，`os.walk` 也能逐层产出目录路径、子目录名和文件名，便于用一个循环检查整棵目录树。本节主要看从一般可迭代对象中筛选、计算或重排数据的工具，以及少数能自行生成输入的工具。选用前先确定输入是否有界、会不会因为筛选而取走未产出的项目、是否需要缓存。[Python 3.10 的 itertools](https://docs.python.org/3.10/library/itertools.html)

#### 筛选

谓词是对一项输入返回真值的判断函数。每次向筛选器取项，可能要读过多条输入才找到一条满足条件的记录。

**表 17-1 · 筛选类工具**

| 模块 | 函数 | 规则 |
| --- | --- | --- |
| itertools | `compress(data, selectors)` | 并行取得值和选择标志，选择标志为真时产出，任一侧耗尽时结束。 |
| itertools | `dropwhile(predicate, it)` | 跳过开头所有使谓词为真的值。遇到第一个假值后产出它及余下所有值。 |
| 内置 | `filter(predicate, it)` | 保留谓词为真的项。`predicate=None` 时按原值的真假过滤。 |
| itertools | `filterfalse(predicate, it)` | 保留谓词为假的项。`predicate=None` 时保留假值。 |
| itertools | `islice(it, stop)` 或 `islice(it, start, stop[, step])` | 惰性取出指定位置。起止不接受负数，指定的步长须为正。`stop=None` 表示不限制停止位置。 |
| itertools | `takewhile(predicate, it)` | 产出连续满足谓词的前缀。第一个不满足的项已从输入取出。 |

**示例 17-15 · 筛选元音、掩码及迭代切片**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def vowel(c):</span>
<span class="terminal-input">...     return c.lower() in &#39;aeiou&#39;</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; list(filter(vowel, &#39;Aardvark&#39;))</span>
<span class="terminal-output">[&#39;A&#39;, &#39;a&#39;, &#39;a&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; import itertools</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.filterfalse(vowel, &#39;Aardvark&#39;))</span>
<span class="terminal-output">[&#39;r&#39;, &#39;d&#39;, &#39;v&#39;, &#39;r&#39;, &#39;k&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.dropwhile(vowel, &#39;Aardvark&#39;))</span>
<span class="terminal-output">[&#39;r&#39;, &#39;d&#39;, &#39;v&#39;, &#39;a&#39;, &#39;r&#39;, &#39;k&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.takewhile(vowel, &#39;Aardvark&#39;))</span>
<span class="terminal-output">[&#39;A&#39;, &#39;a&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.compress(&#39;Aardvark&#39;, (1, 0, 1, 1, 0, 1)))</span>
<span class="terminal-output">[&#39;A&#39;, &#39;r&#39;, &#39;d&#39;, &#39;a&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.islice(&#39;Aardvark&#39;, 4))</span>
<span class="terminal-output">[&#39;A&#39;, &#39;a&#39;, &#39;r&#39;, &#39;d&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.islice(&#39;Aardvark&#39;, 4, 7))</span>
<span class="terminal-output">[&#39;v&#39;, &#39;a&#39;, &#39;r&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.islice(&#39;Aardvark&#39;, 1, 7, 2))</span>
<span class="terminal-output">[&#39;a&#39;, &#39;d&#39;, &#39;a&#39;]</span></code></pre>


`dropwhile` 只检查前缀，所以它之后仍可产出元音。`filterfalse` 要对每一项检查。`islice` 也需要从源取出被跳过的位置。例如把 `islice(source, 1, 7, 2)` 读完时，从够长的源取过七项，产出的位置只有 1、3 和 5。若使用 `takewhile` 划定区段，还需要处理首个不匹配值，就要在判断分界时保留该值。

#### 映射与累计

这里的“映射”指对输入求函数结果，与字典映射不同。`map` 的多路输入按位置并行，Python 3.10 的默认规则是最短一路结束时停止。

**表 17-2 · 映射类工具**

| 模块 | 函数 | 规则 |
| --- | --- | --- |
| itertools | `accumulate(it, func=operator.add)` | 产出按步累积值，默认是部分和。也可传入二元运算。 |
| 内置 | `enumerate(it, start=0)` | 产出 `(编号, 项目)`，编号从 `start` 开始。 |
| 内置 | `map(func, it1, ...)` | 每次分别从各输入取项，作为实参调用 `func`。 |
| itertools | `starmap(func, it)` | 每次从一个输入取出一组实参，用 `func(*args)` 计算。 |

**示例 17-16 · 累积和、累计最小最大值、连乘与阶乘**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; sample = [5, 4, 2, 8, 7, 6, 3, 0, 9, 1]</span>
<span class="terminal-input">&gt;&gt;&gt; import itertools</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.accumulate(sample))</span>
<span class="terminal-output">[5, 9, 11, 19, 26, 32, 35, 35, 44, 45]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.accumulate(sample, min))</span>
<span class="terminal-output">[5, 4, 2, 2, 2, 2, 2, 0, 0, 0]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.accumulate(sample, max))</span>
<span class="terminal-output">[5, 5, 5, 8, 8, 8, 8, 8, 9, 9]</span>
<span class="terminal-input">&gt;&gt;&gt; import operator</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.accumulate(sample, operator.mul))</span>
<span class="terminal-output">[5, 20, 40, 320, 2240, 13440, 40320, 0, 0, 0]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.accumulate(range(1, 11), operator.mul))</span>
<span class="terminal-output">[1, 2, 6, 24, 120, 720, 5040, 40320, 362880, 3628800]</span></code></pre>


`accumulate` 首先产出首项，然后把上次结果和下一项交给二元函数。传 `min` 或 `max` 会得到截至当下的极值。对 1 至 10 逐项连乘，则先后得到 `1!` 至 `10!`。加入从 1 开始的 `enumerate`，就能把累计总和除以累计项数。

**示例 17-17 · 编号、逐项乘法、解包实参和累计平均**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; list(enumerate(&#39;albatroz&#39;, 1))</span>
<span class="terminal-output">[(1, &#39;a&#39;), (2, &#39;l&#39;), (3, &#39;b&#39;), (4, &#39;a&#39;), (5, &#39;t&#39;), (6, &#39;r&#39;), (7, &#39;o&#39;), (8, &#39;z&#39;)]</span>
<span class="terminal-input">&gt;&gt;&gt; import operator</span>
<span class="terminal-input">&gt;&gt;&gt; list(map(operator.mul, range(11), range(11)))</span>
<span class="terminal-output">[0, 1, 4, 9, 16, 25, 36, 49, 64, 81, 100]</span>
<span class="terminal-input">&gt;&gt;&gt; list(map(operator.mul, range(11), [2, 4, 8]))</span>
<span class="terminal-output">[0, 4, 16]</span>
<span class="terminal-input">&gt;&gt;&gt; list(map(lambda a, b: (a, b), range(11), [2, 4, 8]))</span>
<span class="terminal-output">[(0, 2), (1, 4), (2, 8)]</span>
<span class="terminal-input">&gt;&gt;&gt; import itertools</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.starmap(operator.mul, enumerate(&#39;albatroz&#39;, 1)))</span>
<span class="terminal-output">[&#39;a&#39;, &#39;ll&#39;, &#39;bbb&#39;, &#39;aaaa&#39;, &#39;ttttt&#39;, &#39;rrrrrr&#39;, &#39;ooooooo&#39;, &#39;zzzzzzzz&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; sample = [5, 4, 2, 8, 7, 6, 3, 0, 9, 1]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.starmap(lambda a, b: b / a,</span>
<span class="terminal-input">...     enumerate(itertools.accumulate(sample), 1)))</span>
<span class="terminal-output">[5.0, 4.5, 3.6666666666666665, 4.75, 5.2, 5.333333333333333,</span>
<span class="terminal-output">5.0, 4.375, 4.888888888888889, 4.5]</span></code></pre>


用 `map(lambda a, b: (a, b), ...)` 把两个输入位置相同的项组成元组，结果与默认的 `zip` 一样。示例中 `starmap(operator.mul, ...)` 收到的每项已经是一个二元组，例如 `(2, 'l')`，所以调用的是 `operator.mul(2, 'l')`，产出 `'ll'`。最后一组平均值的窗口从第一项开始不断扩大，固定长度的滑动平均还需要维护移出的值。

#### 合并多路来源

`chain` 消费完一路再接下一路； `zip` 和 `zip_longest` 同时推进多路。 `product` 表示的是嵌套循环的组合。

**表 17-3 · 合并多个输入的工具**

| 模块 | 函数 | 规则 |
| --- | --- | --- |
| itertools | `chain(it1, ...)` | 顺次产出各来源的全部项目。 |
| itertools | `chain.from_iterable(iterables)` | 逐个读取外层中的可迭代对象，并串联其项目。 |
| itertools | `product(it1, ..., repeat=1)` | 产出笛卡尔积元组。 `repeat` 重复使用输入池。 |
| 内置 | `zip(it1, ..., strict=False)` | 逐个位置组元组，默认最短一路结束时停止。Python 3.10 起可用 `strict=True`，在迭代发现长短不一时抛 `ValueError`。 |
| itertools | `zip_longest(it1, ..., fillvalue=None)` | 走到最长一路耗尽，较短的来源用填充值补齐。 |

**示例 17-18 · 串联、展平一层、并行配对和补齐**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import itertools</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.chain(&#39;ABC&#39;, range(2)))</span>
<span class="terminal-output">[&#39;A&#39;, &#39;B&#39;, &#39;C&#39;, 0, 1]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.chain(enumerate(&#39;ABC&#39;)))</span>
<span class="terminal-output">[(0, &#39;A&#39;), (1, &#39;B&#39;), (2, &#39;C&#39;)]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.chain.from_iterable(enumerate(&#39;ABC&#39;)))</span>
<span class="terminal-output">[0, &#39;A&#39;, 1, &#39;B&#39;, 2, &#39;C&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; list(zip(&#39;ABC&#39;, range(5), [10, 20, 30, 40]))</span>
<span class="terminal-output">[(&#39;A&#39;, 0, 10), (&#39;B&#39;, 1, 20), (&#39;C&#39;, 2, 30)]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.zip_longest(&#39;ABC&#39;, range(5)))</span>
<span class="terminal-output">[(&#39;A&#39;, 0), (&#39;B&#39;, 1), (&#39;C&#39;, 2), (None, 3), (None, 4)]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.zip_longest(&#39;ABC&#39;, range(5), fillvalue=&#39;?&#39;))</span>
<span class="terminal-output">[(&#39;A&#39;, 0), (&#39;B&#39;, 1), (&#39;C&#39;, 2), (&#39;?&#39;, 3), (&#39;?&#39;, 4)]</span></code></pre>


`chain(enumerate(...))` 只有一个输入，产出完整的二元组。`chain.from_iterable(enumerate(...))` 把每个二元组各自作为迭代来源，逐项展开一层。`zip` 的名字来自拉链合齿的动作。并行核对两份记录时，需要明确是允许截断、补值，还是发现数量不一致就报错。`strict=True` 可以先产出已配对的数据，到不一致的位置才报错。<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bbff5b027d-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E6%A0%B8%E5%AF%B9%E6%88%90%E5%AF%B9%E8%BE%93%E5%85%A5%E5%86%8D%E5%86%99%E5%85%A5">实操 · 核对成对输入再写入</a>。[PEP 618](https://peps.python.org/pep-0618/)

**示例 17-19 · 生成笛卡尔积**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import itertools</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.product(&#39;ABC&#39;, range(2)))</span>
<span class="terminal-output">[(&#39;A&#39;, 0), (&#39;A&#39;, 1), (&#39;B&#39;, 0), (&#39;B&#39;, 1), (&#39;C&#39;, 0), (&#39;C&#39;, 1)]</span>
<span class="terminal-input">&gt;&gt;&gt; suits = &#39;spades hearts diamonds clubs&#39;.split()</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.product(&#39;AK&#39;, suits))</span>
<span class="terminal-output">[(&#39;A&#39;, &#39;spades&#39;), (&#39;A&#39;, &#39;hearts&#39;), (&#39;A&#39;, &#39;diamonds&#39;), (&#39;A&#39;, &#39;clubs&#39;),</span>
<span class="terminal-output">(&#39;K&#39;, &#39;spades&#39;), (&#39;K&#39;, &#39;hearts&#39;), (&#39;K&#39;, &#39;diamonds&#39;), (&#39;K&#39;, &#39;clubs&#39;)]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.product(&#39;ABC&#39;))</span>
<span class="terminal-output">[(&#39;A&#39;,), (&#39;B&#39;,), (&#39;C&#39;,)]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.product(&#39;ABC&#39;, repeat=2))</span>
<span class="terminal-output">[(&#39;A&#39;, &#39;A&#39;), (&#39;A&#39;, &#39;B&#39;), (&#39;A&#39;, &#39;C&#39;), (&#39;B&#39;, &#39;A&#39;), (&#39;B&#39;, &#39;B&#39;),</span>
<span class="terminal-output">(&#39;B&#39;, &#39;C&#39;), (&#39;C&#39;, &#39;A&#39;), (&#39;C&#39;, &#39;B&#39;), (&#39;C&#39;, &#39;C&#39;)]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.product(range(2), repeat=3))</span>
<span class="terminal-output">[(0, 0, 0), (0, 0, 1), (0, 1, 0), (0, 1, 1), (1, 0, 0),</span>
<span class="terminal-output">(1, 0, 1), (1, 1, 0), (1, 1, 1)]</span>
<span class="terminal-input">&gt;&gt;&gt; rows = itertools.product(&#39;AB&#39;, range(2), repeat=2)</span>
<span class="terminal-input">&gt;&gt;&gt; for row in rows: print(row)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">(&#39;A&#39;, 0, &#39;A&#39;, 0)</span>
<span class="terminal-output">(&#39;A&#39;, 0, &#39;A&#39;, 1)</span>
<span class="terminal-output">(&#39;A&#39;, 0, &#39;B&#39;, 0)</span>
<span class="terminal-output">(&#39;A&#39;, 0, &#39;B&#39;, 1)</span>
<span class="terminal-output">(&#39;A&#39;, 1, &#39;A&#39;, 0)</span>
<span class="terminal-output">(&#39;A&#39;, 1, &#39;A&#39;, 1)</span>
<span class="terminal-output">(&#39;A&#39;, 1, &#39;B&#39;, 0)</span>
<span class="terminal-output">(&#39;A&#39;, 1, &#39;B&#39;, 1)</span>
<span class="terminal-output">(&#39;B&#39;, 0, &#39;A&#39;, 0)</span>
<span class="terminal-output">(&#39;B&#39;, 0, &#39;A&#39;, 1)</span>
<span class="terminal-output">(&#39;B&#39;, 0, &#39;B&#39;, 0)</span>
<span class="terminal-output">(&#39;B&#39;, 0, &#39;B&#39;, 1)</span>
<span class="terminal-output">(&#39;B&#39;, 1, &#39;A&#39;, 0)</span>
<span class="terminal-output">(&#39;B&#39;, 1, &#39;A&#39;, 1)</span>
<span class="terminal-output">(&#39;B&#39;, 1, &#39;B&#39;, 0)</span>
<span class="terminal-output">(&#39;B&#39;, 1, &#39;B&#39;, 1)</span></code></pre>


`product('ABC', range(2))` 共六种组合。第 2 章用两个 `for` 子句的列表推导式构造过同样的结果。把它改为生成器表达式，也能逐项产出。示例里的 `product('AK', suits)` 有两种牌面和四种花色，共八种组合。 `repeat=2` 复用同一组输入池两次，每个输入只需要从源收集一遍。结果元组可按需产生，输入池需要预先收集，所以不适用于无限输入。

#### 扩展来源与组合

一部分工具能由单项产生多个结果，或从参数合成数据。有些迭代器没有自然终点，使用时应给消费挂上上限。

**表 17-4 · 扩展与组合工具**

| 函数（均在 itertools） | 规则 |
| --- | --- |
| `combinations(it, r)` | 从输入位置选 `r` 项，生成保留相对次序的组合。 |
| `combinations_with_replacement(it, r)` | 组合中同一输入位置可重复。 |
| `count(start=0, step=1)` | 不断产出按步长增加的值。 |
| `cycle(it)` | 第一轮保存所见项目，耗尽后反复重放。有空输入时直接结束。 |
| `pairwise(it)` | 从 Python 3.10 起，产出前后相邻且重叠的二元组。 |
| `permutations(it, r=None)` | 按位置生成排列，未给 `r` 时使用输入池长度。 |
| `repeat(item, times)` | 重复给出同一个对象引用，未给次数时持续产出。 |

**示例 17-20 · 无界计数、循环、相邻对和常量来源**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import itertools</span>
<span class="terminal-input">&gt;&gt;&gt; import operator</span>
<span class="terminal-input">&gt;&gt;&gt; ct = itertools.count()</span>
<span class="terminal-input">&gt;&gt;&gt; next(ct)</span>
<span class="terminal-output">0</span>
<span class="terminal-input">&gt;&gt;&gt; next(ct), next(ct), next(ct)</span>
<span class="terminal-output">(1, 2, 3)</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.islice(itertools.count(1, .3), 3))</span>
<span class="terminal-output">[1, 1.3, 1.6]</span>
<span class="terminal-input">&gt;&gt;&gt; cy = itertools.cycle(&#39;ABC&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; next(cy)</span>
<span class="terminal-output">&#39;A&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.islice(cy, 7))</span>
<span class="terminal-output">[&#39;B&#39;, &#39;C&#39;, &#39;A&#39;, &#39;B&#39;, &#39;C&#39;, &#39;A&#39;, &#39;B&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.pairwise(range(7)))</span>
<span class="terminal-output">[(0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (5, 6)]</span>
<span class="terminal-input">&gt;&gt;&gt; rp = itertools.repeat(7)</span>
<span class="terminal-input">&gt;&gt;&gt; next(rp), next(rp)</span>
<span class="terminal-output">(7, 7)</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.repeat(8, 4))</span>
<span class="terminal-output">[8, 8, 8, 8]</span>
<span class="terminal-input">&gt;&gt;&gt; list(map(operator.mul, range(11), itertools.repeat(5)))</span>
<span class="terminal-output">[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50]</span></code></pre>


`repeat(5)` 可与有限的 `range(11)` 并行，用作每次乘法的固定第二个实参。 `cycle` 会缓存来源，若源一直产出就可能持续占用内存。也要注意重复引用一个可变对象会共享状态。

**示例 17-21 · 组合、可重复组合、排列和笛卡尔积**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import itertools</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.combinations(&#39;ABC&#39;, 2))</span>
<span class="terminal-output">[(&#39;A&#39;, &#39;B&#39;), (&#39;A&#39;, &#39;C&#39;), (&#39;B&#39;, &#39;C&#39;)]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.combinations_with_replacement(&#39;ABC&#39;, 2))</span>
<span class="terminal-output">[(&#39;A&#39;, &#39;A&#39;), (&#39;A&#39;, &#39;B&#39;), (&#39;A&#39;, &#39;C&#39;), (&#39;B&#39;, &#39;B&#39;), (&#39;B&#39;, &#39;C&#39;), (&#39;C&#39;, &#39;C&#39;)]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.permutations(&#39;ABC&#39;, 2))</span>
<span class="terminal-output">[(&#39;A&#39;, &#39;B&#39;), (&#39;A&#39;, &#39;C&#39;), (&#39;B&#39;, &#39;A&#39;), (&#39;B&#39;, &#39;C&#39;), (&#39;C&#39;, &#39;A&#39;), (&#39;C&#39;, &#39;B&#39;)]</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.product(&#39;ABC&#39;, repeat=2))</span>
<span class="terminal-output">[(&#39;A&#39;, &#39;A&#39;), (&#39;A&#39;, &#39;B&#39;), (&#39;A&#39;, &#39;C&#39;), (&#39;B&#39;, &#39;A&#39;), (&#39;B&#39;, &#39;B&#39;), (&#39;B&#39;, &#39;C&#39;),</span>
<span class="terminal-output">(&#39;C&#39;, &#39;A&#39;), (&#39;C&#39;, &#39;B&#39;), (&#39;C&#39;, &#39;C&#39;)]</span></code></pre>


`combinations('ABC', 2)` 故意不同时给出 `('A', 'B')` 与 `('B', 'A')`。排列区分次序，笛卡尔积还允许在不同位置使用同一选择。组合工具以输入位置为准，重复值来自不同位置时可能得到相同内容。

#### 调整遍历顺序与分支

**表 17-5 · 重新组织输出的工具**

| 模块 | 函数 | 规则 |
| --- | --- | --- |
| itertools | `groupby(it, key=None)` | 返回 `(key, group)`。只合并相邻且键相等的项目，子迭代器共享源。 |
| 内置 | `reversed(seq)` | 使用 `__reversed__`，或以长度和整数下标逆序取项。 |
| itertools | `tee(it, n=2)` | 返回由 `n` 个可独立推进的迭代器构成的元组。分支共享输入，并缓存已经读出、仍有分支未读的项。 |

`reversed` 按需取倒序元素，常见序列无需为此构造倒序副本。单纯实现普通迭代接口的源还需提供 `__reversed__` 才能指定自己的倒序遍历；自动后备需要长度和下标。

**示例 17-22 · 对连续游程或按长度归组**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import itertools</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.groupby(&#39;LLLLAAGGG&#39;))</span>
<span class="terminal-output">[(&#39;L&#39;, &lt;itertools._grouper object at 0x...&gt;),</span>
<span class="terminal-output">(&#39;A&#39;, &lt;itertools._grouper object at 0x...&gt;),</span>
<span class="terminal-output">(&#39;G&#39;, &lt;itertools._grouper object at 0x...&gt;)]</span>
<span class="terminal-input">&gt;&gt;&gt; for char, group in itertools.groupby(&#39;LLLLAAGGG&#39;):</span>
<span class="terminal-input">...     print(char, &#39;-&gt;&#39;, list(group))</span>
<span class="terminal-input">...</span>
<span class="terminal-output">L -&gt; [&#39;L&#39;, &#39;L&#39;, &#39;L&#39;, &#39;L&#39;]</span>
<span class="terminal-output">A -&gt; [&#39;A&#39;, &#39;A&#39;]</span>
<span class="terminal-output">G -&gt; [&#39;G&#39;, &#39;G&#39;, &#39;G&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; animals = [&#39;duck&#39;, &#39;eagle&#39;, &#39;rat&#39;, &#39;giraffe&#39;, &#39;bear&#39;,</span>
<span class="terminal-input">...            &#39;bat&#39;, &#39;dolphin&#39;, &#39;shark&#39;, &#39;lion&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; animals.sort(key=len)</span>
<span class="terminal-input">&gt;&gt;&gt; animals</span>
<span class="terminal-output">[&#39;rat&#39;, &#39;bat&#39;, &#39;duck&#39;, &#39;bear&#39;, &#39;lion&#39;, &#39;eagle&#39;, &#39;shark&#39;,</span>
<span class="terminal-output">&#39;giraffe&#39;, &#39;dolphin&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; for length, group in itertools.groupby(animals, len):</span>
<span class="terminal-input">...     print(length, &#39;-&gt;&#39;, list(group))</span>
<span class="terminal-input">...</span>
<span class="terminal-output">3 -&gt; [&#39;rat&#39;, &#39;bat&#39;]</span>
<span class="terminal-output">4 -&gt; [&#39;duck&#39;, &#39;bear&#39;, &#39;lion&#39;]</span>
<span class="terminal-output">5 -&gt; [&#39;eagle&#39;, &#39;shark&#39;]</span>
<span class="terminal-output">7 -&gt; [&#39;giraffe&#39;, &#39;dolphin&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; for length, group in itertools.groupby(reversed(animals), len):</span>
<span class="terminal-input">...     print(length, &#39;-&gt;&#39;, list(group))</span>
<span class="terminal-input">...</span>
<span class="terminal-output">7 -&gt; [&#39;dolphin&#39;, &#39;giraffe&#39;]</span>
<span class="terminal-output">5 -&gt; [&#39;shark&#39;, &#39;eagle&#39;]</span>
<span class="terminal-output">4 -&gt; [&#39;lion&#39;, &#39;bear&#39;, &#39;duck&#39;]</span>
<span class="terminal-output">3 -&gt; [&#39;bat&#39;, &#39;rat&#39;]</span></code></pre>


原书该例第二次传入的字符串和输出中字母数量对不上。这里统一使用四个 L、两个 A、三个 G。全局同键归组通常先排序，或者保证数据已按键合批；也可以让同一个键在多个相邻区段重复出现，例如按时间排列的日期中多次出现同一个星期几。应在外层继续之前读完当前组，之后再取旧组可能已无内容。

**示例 17-23 · tee 的两条迭代分支**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import itertools</span>
<span class="terminal-input">&gt;&gt;&gt; list(itertools.tee(&#39;ABC&#39;))</span>
<span class="terminal-output">[&lt;itertools._tee object at 0x...&gt;, &lt;itertools._tee object at 0x...&gt;]</span>
<span class="terminal-input">&gt;&gt;&gt; g1, g2 = itertools.tee(&#39;ABC&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; next(g1)</span>
<span class="terminal-output">&#39;A&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; next(g2)</span>
<span class="terminal-output">&#39;A&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; next(g2)</span>
<span class="terminal-output">&#39;B&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; list(g1)</span>
<span class="terminal-output">[&#39;B&#39;, &#39;C&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; list(g2)</span>
<span class="terminal-output">[&#39;C&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; list(zip(*itertools.tee(&#39;ABC&#39;)))</span>
<span class="terminal-output">[(&#39;A&#39;, &#39;A&#39;), (&#39;B&#39;, &#39;B&#39;), (&#39;C&#39;, &#39;C&#39;)]</span></code></pre>


同一来源可以被两条分支消费，分支步调不同不影响结果顺序，却可能增加缓存。若第一条分支会先读完整份有限数据，直接保存为列表有时更直观。分支用于 `tee` 后，应通过它返回的迭代器继续使用，避免另行推进同一个源。

### 将可迭代数据归约为一个值

归约也称折叠或累积，意思是从多项输入得到一个结果。第 12 章计算向量散列时用过 `functools.reduce`。例如可以用它和加法累加总和，但聚合工具还可能提供特殊的消费方式。`all`、`any` 一旦确定结果就结束；普通的 `reduce` 会持续读取输入，即使二元函数后续总是保留相同的累计结果。

**表 17-6 · 读取可迭代对象并返回单个值**

| 函数 | 用途 |
| --- | --- |
| `all(it)` | 全都为真时返回 `True`。遇到第一个假值提前结束。空输入为真。 |
| `any(it)` | 存在真值即返回 `True`。遇到第一个真值提前结束。空输入为假。 |
| `max(it, key=..., default=...)` | 取最大项，`key` 的返回值用于比较。提供 `default` 时，空输入返回它。也可直接传多个位置实参，此时没有 `default` 参数。 |
| `min(it, key=..., default=...)` | 取最小项，参数规则与 `max` 相同。 |
| `functools.reduce(func, it[, initial])` | 用二元函数合并累计结果和下一项。无初值时拿第一项作初始累计值，空输入会报错；有初值且输入为空时返回初值。 |
| `sum(it, start=0)` | 从起始值累加。浮点求和对精度敏感时可考虑 `math.fsum`。 |

**示例 17-24 · all 与 any 的空输入和短路**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; all([1, 2, 3])</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; all([1, 0, 3])</span>
<span class="terminal-output">False</span>
<span class="terminal-input">&gt;&gt;&gt; all([])</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; any([1, 2, 3])</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; any([1, 0, 3])</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; any([0, 0.0])</span>
<span class="terminal-output">False</span>
<span class="terminal-input">&gt;&gt;&gt; any([])</span>
<span class="terminal-output">False</span>
<span class="terminal-input">&gt;&gt;&gt; g = (n for n in [0, 0.0, 7, 8])</span>
<span class="terminal-input">&gt;&gt;&gt; any(g)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; next(g)</span>
<span class="terminal-output">8</span></code></pre>


`any(g)` 读取到 `7` 就够了，剩下的 `8` 仍可从同一游标取出。 `sorted(it)` 也接受可迭代对象，但必须先收集所有项并返回列表，与 `reversed(seq)` 逐项逆序的契约不同。无限输入不能整体排序或求和，调用会持续消费，无法给出这种整体结果。 `all` 及 `any` 则在有决定性项时仍可提前终止。


<aside class="fluent-callout" data-kind="tip"><strong>给数据流确定边界</strong>

当输入来自文件或分页 API，先确认最早能在哪段停止、每条记录会被拉取几次、哪一步会积存状态。练习见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bbff5b027d-1/">yield 的控制流与流式管道</a>。

</aside>


## 生成器委托与迭代类型标注

### 用 yield from 委托给子生成器

在生成器内写 `yield from source`，它会取得 `source` 的迭代器并委托它产出。普通的 `for item in source: yield item` 可以转发相同的取项序列。 `yield from` 还能接住子生成器的返回值，并在相应协议方法可用时转发 `send()`、`throw()` 和 `close()` 等动作。 [PEP 380](https://peps.python.org/pep-0380/)

`yield from` 自 Python 3.3 起可用。原书先用两层生成器演示早期的手写转发，供读者与示例 17-25 对照。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def sub_gen():</span>
<span class="terminal-input">...     yield 1.1</span>
<span class="terminal-input">...     yield 1.2</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; def gen():</span>
<span class="terminal-input">...     yield 1</span>
<span class="terminal-input">...     for item in sub_gen():</span>
<span class="terminal-input">...         yield item</span>
<span class="terminal-input">...     yield 2</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; for item in gen():</span>
<span class="terminal-input">...     print(item)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">1</span>
<span class="terminal-output">1.1</span>
<span class="terminal-output">1.2</span>
<span class="terminal-output">2</span></code></pre>


**示例 17-25 · 第一次使用 yield from**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def sub_gen():</span>
<span class="terminal-input">...     yield 1.1</span>
<span class="terminal-input">...     yield 1.2</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; def gen():</span>
<span class="terminal-input">...     yield 1</span>
<span class="terminal-input">...     yield from sub_gen()</span>
<span class="terminal-input">...     yield 2</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; for x in gen():</span>
<span class="terminal-input">...     print(x)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">1</span>
<span class="terminal-output">1.1</span>
<span class="terminal-output">1.2</span>
<span class="terminal-output">2</span></code></pre>


这里的客户端是 `for` 循环，委托生成器是 `gen()` 创建的对象，子生成器是 `sub_gen()` 创建的对象。调用方先收到外层的 1。外层到达 `yield from` 后暂停，由子生成器逐项交出 1.1、1.2。这两项直接送到客户端，外层函数体没有逐项接收它们。子生成器结束，外层才继续产出 2。

**示例 17-26 · 捕获子生成器的返回值**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def sub_gen():</span>
<span class="terminal-input">...     yield 1.1</span>
<span class="terminal-input">...     yield 1.2</span>
<span class="terminal-input">...     return &#39;Done!&#39;</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; def gen():</span>
<span class="terminal-input">...     yield 1</span>
<span class="terminal-input">...     result = yield from sub_gen()</span>
<span class="terminal-input">...     print(&#39;&lt;--&#39;, result)</span>
<span class="terminal-input">...     yield 2</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; for x in gen():</span>
<span class="terminal-input">...     print(x)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">1</span>
<span class="terminal-output">1.1</span>
<span class="terminal-output">1.2</span>
<span class="terminal-output">&lt;-- Done!</span>
<span class="terminal-output">2</span></code></pre>


子生成器的 `return 'Done!'` 不会再产生一个迭代项。结束信号携带的值成为外层 `yield from` 表达式的结果，赋给 `result`，然后外层自己打印。普通的 `for` 循环只消费产出项，不使用这个结束值。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 提前停止后谁负责关闭资源</strong>

外层暂停在 `yield from` 时，调用外层的 `close()` 会关闭当前子迭代器，前提是子迭代器有 `close()`。用普通 `for` 转发不会自动调用这项协议。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1b1fe36588-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E6%8F%90%E5%89%8D%E5%81%9C%E6%AD%A2%E5%AF%BC%E5%87%BA%E6%97%B6%E5%85%B3%E9%97%AD%E8%AF%BB%E5%8F%96%E6%BA%90">提前关闭实操</a>，保留子生成器引用，再检查两种写法是否立即执行子生成器的清理代码。 [PEP 380 · Finalization](https://peps.python.org/pep-0380/#finalization)

</aside>


#### 重新实现 chain

表 17-3 的 `itertools.chain` 按顺序消费每个输入。用纯 Python 写出同样的效果时，可以先逐路取出可迭代对象，再由内层 `for` 逐项产出。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def chain(*iterables):</span>
<span class="terminal-input">...     for it in iterables:</span>
<span class="terminal-input">...         for i in it:</span>
<span class="terminal-input">...             yield i</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; s = &#39;ABC&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; r = range(3)</span>
<span class="terminal-input">&gt;&gt;&gt; list(chain(s, r))</span>
<span class="terminal-output">[&#39;A&#39;, &#39;B&#39;, &#39;C&#39;, 0, 1, 2]</span></code></pre>


将内层循环替换为 `yield from`，用同一对输入检查。原书第二段的 `t` 尚未定义，此处沿用 `r`。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def chain(*iterables):</span>
<span class="terminal-input">...     for i in iterables:</span>
<span class="terminal-input">...         yield from i</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; list(chain(s, r))</span>
<span class="terminal-output">[&#39;A&#39;, &#39;B&#39;, &#39;C&#39;, 0, 1, 2]</span></code></pre>


在这个例子里，`yield from` 主要省去了内层转发循环。接下来的树遍历会展示它如何简化递归。

#### 遍历一棵树

以 `BaseException` 的继承关系为输入，从根开始用 `__subclasses__()` 获取直接子类。原书写作时，从 `BaseException` 算作第 0 层，异常层级最深至第 5 层。原书用 Python 3.10 的异常层级演示，从第 0 层逐步向下展开。访问目录等树状结构时，可以把获取直接子类换成获取当前节点的子项，保留先产出节点、再遍历孩子的流程。

**示例 17-27 · 第 0 步，只产出根**

```python
def tree(cls):
    yield cls.__name__


def display(cls):
    for cls_name in tree(cls):
        print(cls_name)


if __name__ == '__main__':
    display(BaseException)
```

**示例 17-28 · 第 1 步，产出直接子类并缩进**

```python
def tree(cls):
    yield cls.__name__, 0
    for sub_cls in cls.__subclasses__():
        yield sub_cls.__name__, 1


def display(cls):
    for cls_name, level in tree(cls):
        indent = ' ' * 4 * level
        print(f'{indent}{cls_name}')


if __name__ == '__main__':
    display(BaseException)
```

第 0 步只打印 `BaseException`。第 1 步把每项改成 `(类名, 层级)`。输出函数按每层四个空格计算缩进。下面是与原书一致的 CPython 3.10 输出。子类名和顺序取决于解释器版本以及运行过程中已加载的类。

```text
BaseException
    Exception
    GeneratorExit
    SystemExit
    KeyboardInterrupt
```

**示例 17-29 · 第 2 步，把子类产出委托给 sub_tree**

```python
def tree(cls):
    yield cls.__name__, 0
    yield from sub_tree(cls)


def sub_tree(cls):
    for sub_cls in cls.__subclasses__():
        yield sub_cls.__name__, 1


def display(cls):
    for cls_name, level in tree(cls):
        indent = ' ' * 4 * level
        print(f'{indent}{cls_name}')


if __name__ == '__main__':
    display(BaseException)
```

将根的处理与子类产出分开。调用方 `display` 仍然只消费一条 `tree(cls)` 迭代流，无需区分项来自哪一层函数。

**示例 17-30 · 第 3 步，深度优先探到第二层**

```python
def tree(cls):
    yield cls.__name__, 0
    yield from sub_tree(cls)


def sub_tree(cls):
    for sub_cls in cls.__subclasses__():
        yield sub_cls.__name__, 1
        for sub_sub_cls in sub_cls.__subclasses__():
            yield sub_sub_cls.__name__, 2


def display(cls):
    for cls_name, level in tree(cls):
        indent = ' ' * 4 * level
        print(f'{indent}{cls_name}')


if __name__ == '__main__':
    display(BaseException)
```

产出一个直接子类后，先展开它的下一层，再接着访问同级节点。CPython 3.10 的独立脚本输出如下。

```text
BaseException
    Exception
        TypeError
        StopAsyncIteration
        StopIteration
        ImportError
        OSError
        EOFError
        RuntimeError
        NameError
        AttributeError
        SyntaxError
        LookupError
        ValueError
        AssertionError
        ArithmeticError
        SystemError
        ReferenceError
        MemoryError
        BufferError
        Warning
    GeneratorExit
    SystemExit
    KeyboardInterrupt
```

**示例 17-31 · 第 4 步，再手写一层嵌套**

```python
def sub_tree(cls):
    for sub_cls in cls.__subclasses__():
        yield sub_cls.__name__, 1
        for sub_sub_cls in sub_cls.__subclasses__():
            yield sub_sub_cls.__name__, 2
            for sub_sub_sub_cls in sub_sub_cls.__subclasses__():
                yield sub_sub_sub_cls.__name__, 3
```

内层和外层做的是同一种动作：取子类，产出节点，再继续往下一层。只有层号不同，适合用递归表达。

**示例 17-32 · 第 5 步，递归委托给 sub_tree**

```python
def tree(cls):
    yield cls.__name__, 0
    yield from sub_tree(cls, 1)


def sub_tree(cls, level):
    for sub_cls in cls.__subclasses__():
        yield sub_cls.__name__, level
        yield from sub_tree(sub_cls, level+1)


def display(cls):
    for cls_name, level in tree(cls):
        indent = ' ' * 4 * level
        print(f'{indent}{cls_name}')


if __name__ == '__main__':
    display(BaseException)
```

没有显式的终止 `if`。在叶子节点，`__subclasses__()` 是空列表，循环不会再作递归调用。最大深度受解释器的递归限制和运行环境约束，不是任意深。

**示例 17-33 · 第 6 步，合并为一个递归生成器**

```python
def tree(cls, level=0):
    yield cls.__name__, level
    for sub_cls in cls.__subclasses__():
        yield from tree(sub_cls, level+1)


def display(cls):
    for cls_name, level in tree(cls):
        indent = ' ' * 4 * level
        print(f'{indent}{cls_name}')


if __name__ == '__main__':
    display(BaseException)
```

每层先访问当前节点，再按同样方法遍历所有孩子。这是前序的深度优先遍历。原例展示从根出发的继承路径。遇到多重继承，同一类可以沿不同分支出现。如果需求是每个类只处理一次，需要另存访问记录；如果需求是显示每条继承路径，重复则应保留。可复用版本见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1b1fe36588-1/">yield from 与深度优先遍历</a>。

### 泛型可迭代类型

输入函数只需要遍历一遍时，可标注 `Iterable[T]`。它兼容常见容器、迭代器和生成器的静态接口，调用方无需先转换成列表。在 Python 3.9 及更新版本，可以用 `collections.abc.Iterable[T]`。旧项目可能见到 `typing.Iterable`。

**示例 17-34 · replacer.py，接收替换对的可迭代对象**

```python
from collections.abc import Iterable

FromTo = tuple[str, str]

def zip_replace(text: str, changes: Iterable[FromTo]) -> str:
    for from_, to in changes:
        text = text.replace(from_, to)
    return text
```

`FromTo` 描述一对字符串。替换按输入次序执行，之前的结果可能成为后一次替换的输入。函数返回 `str`。若 `changes` 是 `zip(...)`，它自己才是产出字符串二元组的迭代器。Python 3.10 可显式用 `TypeAlias` 标记别名。

**示例 17-35 · fibo_gen.py，产出斐波那契整数**

```python
from collections.abc import Iterator

def fibonacci() -> Iterator[int]:
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b
```

`Iterator[int]` 只向调用方公开逐项取整数的接口。函数产生的对象实际是生成器，调用者不必依赖它额外的双向方法。

**示例 17-36 · 比较生成器推导和显式迭代器标注**

```python
from collections.abc import Iterator
from keyword import kwlist
from typing import TYPE_CHECKING

short_kw = (k for k in kwlist if len(k) < 5)

if TYPE_CHECKING:
    reveal_type(short_kw)

long_kw: Iterator[str] = (k for k in kwlist if len(k) >= 4)

if TYPE_CHECKING:
    reveal_type(long_kw)
```

检查器通常将 `short_kw` 推断为 `Generator[str, None, None]`，而对显式标注的 `long_kw` 使用该迭代器接口。原书的 Mypy 对 `long_kw` 显示 `Iterator[str]`。Pyright 1.1.410 在赋值后的这一点将两个变量都揭示为 `Generator[str, None, None]`，因为它保留了当前赋值的具体类型。检查器所揭示的流类型和接口声明可以不同。 `Generator[Y, S, R]` 扩展了 `Iterator[Y]` 能力，生成器可赋给迭代器变量，反方向不成立。用 `Iterator[T]` 表达消费者仅需要逐项取值，不能据此假定任意迭代器还有 `send()`、`close()`。

## 经典协程的输入与输出

### 经典协程

本章把用生成器协议执行双向通信的写法称为经典协程。`def` 和 `yield` 仍然创建同类的生成器对象，但用法不同：简单生成器主要被向下拉取，经典协程还接收驱动方传来的数据。它不会自动在后台运行，调用方恢复它时，才会推进到下一次暂停或结束。 Python 3.5 起的原生协程由 `async def` 定义，通常通过 `await` 和相应运行框架驱动。 [PEP 342](https://peps.python.org/pep-0342/) · [Python 表达式参考](https://docs.python.org/3.10/reference/expressions.html#generator-iterator-methods)

<img src="/images/fluent-python/214bd95bbfb273f5.webp" alt="学习补图17-B 经典协程的双向数据流">

*学习补图 17-B · 驱动者调用 send(x) 恢复协程，暂停处的 yield 表达式接收 x。跑到下一条 yield 后，产出的值成为 send() 的返回值。*

PEP 342 为生成器加入 `send()` 等方法，使已有的生成器对象可以用作协程。Python 3.5 以后，标准文档中的 coroutine 渐渐多指原生协程。经典协程仍可手工运行，原书写作时 asyncio 已在逐步退出对这种写法的支持。本章沿用 David Beazley 在 PyCon 2009 讲义中介绍的区分。把生成器当迭代器时，由下游向它拉取一项；把它用作经典协程时，由驱动方主动送进一项。协程也可以产出值供驱动方处理，调用方式由接口约定。普通生成器能在暂停后接受 `send(x)`，但如果函数体没有使用暂停处 `yield` 的结果，传进去的值就没有用途。刚创建时只能发送 `None`。

同一个对象可以按用途选择类型标注。比如名为 `city` 的元组记录可用 `tuple[str, str, int]` 表示城市名、国家和人口，域名序列则用 `tuple[str, ...]`。生成器也一样。调用方只需要依次读取数值时，可以用 `readings: Iterator[float]`。原书另举出租车模拟，`sim_taxi: Generator[Event, float, int]` 表示每次产出模拟事件、收到浮点时间戳，结束时带回整数趟数。

经典协程写作 `Generator[YieldType, SendType, ReturnType]`，三个位置分别说明 `yield` 产出、`send` 接收、`return` 带回的值。`Coroutine[Y, S, R]` 的参数顺序和变型规则相同，通常用于 `async def` 返回的协程对象。本章的经典协程由调用方直接驱动，不具备原生协程的 `await` 接口。

#### 示例 · 计算运行平均值的协程

第 9 章用类和闭包保存总和及计数。这回把它们放在协程的局部变量里。解释器在暂停时保留这份状态，因此驱动方可以多次恢复同一段流程。原书例子受 Jacob Holm 在 Python-ideas 邮件列表「Yield-From: Finalization guarantees」讨论中给出的代码启发。

**示例 17-37 · coroaverager.py，接收数值并产出当前平均**

```python
from collections.abc import Generator

def averager() -> Generator[float, float, None]:
    total = 0.0
    count = 0
    average = 0.0
    while True:
        term = yield average
        total += term
        count += 1
        average = total/count
```

**示例 17-38 · 预激后发送三次数据**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; coro_avg = averager()</span>
<span class="terminal-input">&gt;&gt;&gt; next(coro_avg)</span>
<span class="terminal-output">0.0</span>
<span class="terminal-input">&gt;&gt;&gt; coro_avg.send(10)</span>
<span class="terminal-output">10.0</span>
<span class="terminal-input">&gt;&gt;&gt; coro_avg.send(30)</span>
<span class="terminal-output">20.0</span>
<span class="terminal-input">&gt;&gt;&gt; coro_avg.send(5)</span>
<span class="terminal-output">15.0</span></code></pre>


第一次用 `next(coro_avg)` 或 `send(None)`，把它推进到第一个 `yield`。这个阶段叫预激。此时只能用 `None` 执行 `send`，因为还没有等着接收数据的 `yield`。产出的 `0.0` 是初始值。以后 `send(10)` 会使先前暂停的 `yield` 表达式求值为 10，赋到 `term`，运行平均更新后，下一轮又产出 10.0 并暂停。

**示例 17-39 · 关闭后再发送会结束**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; coro_avg.send(20)</span>
<span class="terminal-output">16.25</span>
<span class="terminal-input">&gt;&gt;&gt; coro_avg.close()</span>
<span class="terminal-input">&gt;&gt;&gt; coro_avg.close()</span>
<span class="terminal-input">&gt;&gt;&gt; coro_avg.send(5)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">StopIteration</span></code></pre>


`close()` 在暂停处触发 `GeneratorExit` 以结束工作。没有处理该信号而将它传出是正常关闭。这个例子再次关闭没有影响，再发送则抛 `StopIteration`。若为底层资源作清理，应在拥有资源的作用域内显式关闭，避免依赖垃圾回收时机。Python 3.13 起，若生成器在关闭过程中捕获退出信号并用 `return` 结束，`close()` 可以带回它的返回值。以 Python 3.10 的行为为背景。 [当前 Python 的 generator.close](https://docs.python.org/3/reference/expressions.html#generator.close)

#### 从协程带回最终结果

有时调用方只需要最终统计。另一个协程先持续接收值，收到哨兵就停止，把总次数和平均值一起返回。

**示例 17-40 · coroaverager2.py，定义结果、哨兵和发送类型**

```python
from collections.abc import Generator
from typing import Union, NamedTuple

class Result(NamedTuple):
    count: int # type: ignore
    average: float

class Sentinel:
    def __repr__(self):
        return f'<Sentinel>'

STOP = Sentinel()

SendType = Union[float, Sentinel]
```

`Result` 的字段名 `count` 遮蔽了元组的同名方法。作者保留这个字段名以配合协程中的计数变量，并用 `# type: ignore` 处理当时 Mypy 对这个名字的诊断。`Sentinel` 提供易读的调试表示。原实现按类型判断，因此该类的任一实例都会触发停止。若约定只有 `STOP` 有这个含义，才改用身份比较。Python 3.10 中，可写 `SendType: TypeAlias = float | Sentinel`，先从 `typing` 导入 `TypeAlias`，也可直接在函数标注里写 `Generator[None, float | Sentinel, Result]`。

**示例 17-41 · 只在结束时返回 Result**

```python
def averager2(verbose: bool = False) -> Generator[None, SendType, Result]:
    total = 0.0
    count = 0
    average = 0.0
    while True:
        term = yield
        if verbose:
            print('received:', term)
        if isinstance(term, Sentinel):
            break
        total += term
        count += 1
        average = total / count
    return Result(count, average)
```

`term = yield` 每次只暂停并产出 `None`，同时等待一次输入。收到哨兵时跳出循环，返回 `Result`。因此类型检查器可在执行到 `total += term` 的路径上把联合类型缩窄为 `float`。没有收到任何数值就发送哨兵时，本例返回 `Result(0, 0.0)`，平均值的定义由接口选择。

**示例 17-42 · 调用 close()，不产生最终记录**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; coro_avg = averager2()</span>
<span class="terminal-input">&gt;&gt;&gt; next(coro_avg)</span>
<span class="terminal-input">&gt;&gt;&gt; coro_avg.send(10)</span>
<span class="terminal-input">&gt;&gt;&gt; coro_avg.send(30)</span>
<span class="terminal-input">&gt;&gt;&gt; coro_avg.send(6.5)</span>
<span class="terminal-input">&gt;&gt;&gt; coro_avg.close()</span></code></pre>


示例标题写作 `.cancel()`，代码实际调用生成器的 `.close()`。本例没有在 `GeneratorExit` 后继续到 `return`，所以关闭只结束处理。控制台也不显示每次产出的 `None`。

**示例 17-43 · 从 StopIteration.value 取回 Result**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; coro_avg = averager2()</span>
<span class="terminal-input">&gt;&gt;&gt; next(coro_avg)</span>
<span class="terminal-input">&gt;&gt;&gt; coro_avg.send(10)</span>
<span class="terminal-input">&gt;&gt;&gt; coro_avg.send(30)</span>
<span class="terminal-input">&gt;&gt;&gt; coro_avg.send(6.5)</span>
<span class="terminal-input">&gt;&gt;&gt; try:</span>
<span class="terminal-input">...      coro_avg.send(STOP)</span>
<span class="terminal-input">... except StopIteration as exc:</span>
<span class="terminal-input">...     result = exc.value</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; result</span>
<span class="terminal-output">Result(count=3, average=15.5)</span></code></pre>


这次是主动发送哨兵，执行到 `return Result(...)` 后，调用方收到含 `.value` 的 `StopIteration`。这里的携带值由生成器协议产生。实践中不要手动在生成器函数体抛 `StopIteration` 来模仿它。

**示例 17-44 · 用 yield from 接收并转交最终结果**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def compute():</span>
<span class="terminal-input">...     res = yield from averager2(True)</span>
<span class="terminal-input">...     print(&#39;computed:&#39;, res)</span>
<span class="terminal-input">...     return res</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; comp = compute()</span>
<span class="terminal-input">&gt;&gt;&gt; for v in [None, 10, 20, 30, STOP]:</span>
<span class="terminal-input">...     try:</span>
<span class="terminal-input">...          comp.send(v)</span>
<span class="terminal-input">...     except StopIteration as exc:</span>
<span class="terminal-input">...          result = exc.value</span>
<span class="terminal-input">...</span>
<span class="terminal-output">received: 10</span>
<span class="terminal-output">received: 20</span>
<span class="terminal-output">received: 30</span>
<span class="terminal-output">received: &lt;Sentinel&gt;</span>
<span class="terminal-output">computed: Result(count=3, average=20.0)</span>
<span class="terminal-input">&gt;&gt;&gt; result</span>
<span class="terminal-output">Result(count=3, average=20.0)</span></code></pre>


`compute` 停在 `yield from` 时，一般数据由内层平均值协程直接接收。内层正常结束的返回值赋给 `res`，然后外层也 `return res`，最外侧最终从 `StopIteration.value` 得到同一个结果。手工管理预激、数据输入、错误、清理和返回细节成本较高。理解这种机制有助于读旧代码和认识 `await` 的来历。加入异常处理和 `throw()` 后，手工驱动会更难读。作者把这部分展开留在伴随网站，其中还用一个离散事件模拟演示怎样在没有异步框架时组织并发。当前并发代码通常交给原生协程和运行框架。本章实操见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-9a19705877-1/">经典协程的 send、close 与返回值</a>。初学者可同时查阅 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-48e4d3ac2b-1/">协程概念</a>，对照手工驱动和事件循环的区别。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 把异常送入暂停的任务</strong>

对暂停在 `yield from` 的生成器调用 `throw(exc)`，也可以经由委托协议把异常传到子生成器。若子生成器捕获异常并继续产出，调用方可收到新的值。可运行 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-9a19705877-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E5%9C%A8%E5%A7%94%E6%89%98%E6%9A%82%E5%81%9C%E5%A4%84%E4%BC%A0%E5%85%A5%E5%BC%82%E5%B8%B8">异常委托实操</a>，对照恢复处理和异常传播两条路径。[PEP 380](https://peps.python.org/pep-0380/)

</aside>


#### 经典协程的泛型类型提示

原书引用 Python 3.6 的 `typing.py`，因为从 3.7 起，`typing.Generator` 改成包装对应抽象基类的形式，源码中便不再直接显示这三个类型参数。旧版声明中，`T_co` 和 `V_co` 以 `covariant=True` 声明，`T_contra` 以 `contravariant=True` 声明。类声明的形状是 `Generator(Iterator[T_co], Generic[T_co, T_contra, V_co], extra=_G_base)`。现代写法仍按同样的产出、发送、返回顺序标注。较新的 Python 允许省略默认为 `None` 的后两个类型参数。[Python 的 `Generator` 类型文档](https://docs.python.org/3/library/typing.html#typing.Generator)

在 `Generator[Y, S, R]` 中，`Y` 和 `R` 是输出，因而协变。按 Python 类型检查中的数值兼容规则，可以把只产出和返回整数的生成器交给期待浮点数输出的客户端，即 `Generator[int, Any, int]` 可赋给 `Generator[float, Any, float]`。

`S` 是驱动方传给 `send()` 的输入，因此逆变。客户端只发送 `int` 时，能接收 `float` 的生成器足以满足它，即 `Generator[Any, float, Any]` 可赋给 `Generator[Any, int, Any]`。客户端需要发送 `float` 时，接收 `complex` 的版本也能满足它，接收范围仅为 `int` 的版本则过窄。这里说的是静态数值兼容关系。运行时 `issubclass(int, float)` 的结果为 `False`。参见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7a0e427345-1/">泛型变型与读写能力</a>。

### 本章小结

迭代深嵌在 Python 的语言语义里，作者形容 Python 已经把迭代器理解到融为自身一部分的程度，借用了术语 `grok`。迭代器模式是一种典型例子，同一个模式在不同语言中的用法和实现成本可以差很多。示例 17-4 手写经典迭代器类，是为了展示协议怎样工作，作者在实际应用中通常会直接使用生成器。

本章构建了几版 `Sentence`，用来逐个遍历长文本中的单词。我们先看 `iter()` 如何为支持下标的对象创建迭代器，再用实现 `__next__()` 的类手写一次。之后改用生成器函数和生成器表达式，让迭代逻辑更简洁，也能按需获取匹配结果。

接下来用生成器产生等差数列，并用 `itertools` 简化实现。随后按用途浏览标准库中常用的生成器函数。用这些工具组合管道时，读取顺序、短路条件和缓冲开销仍需按各工具的规则判断。

在 `chain` 和树遍历的例子中，`yield from` 让外层生成器委托子生成器继续产出。经典协程则让数据双向传递。Python 3.5 加入原生协程后，经典协程作为日常编程手段的重要性下降，但它奠定了原生协程的基础，`yield from` 也是 `await` 的直接前身。

本章还介绍了 `Iterable`、`Iterator` 和 `Generator` 的类型提示。`Generator` 的发送类型是逆变的，在常见标准库泛型中，这提供了一个具体的逆变例子。

### 延伸阅读

- Python 语言参考给出生成器求值与方法的细节。 [生成器表达式和 yield](https://docs.python.org/3.10/reference/expressions.html#yield-expressions) · [PEP 255](https://peps.python.org/pep-0255/) · [PEP 342](https://peps.python.org/pep-0342/) · [PEP 380](https://peps.python.org/pep-0380/)
- `itertools` 文档给出函数行为、Python 参考实现和配方，例子之一是用 `accumulate` 根据每期还款额计算计息贷款的余额。原书还推荐 More Itertools，以及 David Beazley 和 Brian K. Jones 合著的《Python Cookbook》第 3 版。该书第 4 章有 16 个迭代器和生成器的实用配方，其中也有 `yield from` 的用途。[itertools 文档](https://docs.python.org/3.10/library/itertools.html)
- Sebastian Rittau 是原书写作时的 Typeshed 主要贡献者之一。他曾以 Java 的接口为对照，讨论迭代器为什么也应当可迭代。PEP 380 和作者伴随站都用例子解释委托，后者还用 Python 伪代码展开 `yield from` 的行为。[Python 学习笔记 伴随站 · Classic Coroutines](https://www.fluentpython.com/extra/classic-coroutines/)
- David Beazley 在 PyCon US 2008 讲《Generator Tricks for Systems Programmers》，2009 年讲《A Curious Course on Coroutines and Concurrency》，在 2014 年的蒙特利尔 PyCon 讲《Generators: The Final Frontier》。最后一场涉及第 21 章所关注的并发，并演示用协程代替经典 Visitor 模式求解算术表达式。James Powell 的文章另有一个用协程重写贪心算法的例子。
- Brett Slatkin 的《Effective Python》初版有一节《Consider Coroutines to Run Many Functions Concurrently》，第二版已移除，这节仍可作为在线样章阅读。它用协程模拟康威生命游戏，每个单元格的状态由协程管理。作者将游戏实现从测试片段中拆出，并把测试改为 doctest，让读者直接看到不同对象和协程的输出。重构后的示例发布在 GitHub Gist。

### 题外话

#### Python 的极简迭代器接口

GoF 在《设计模式》的实现一节写道，迭代器的最小接口包括 `First`、`Next`、`IsDone` 和 `CurrentItem`。同页的脚注又提出，可以把推进、判断结束与取值三个动作放在一起：有下一项就推进并返回它，遍历结束则给出一个特殊值，例如 0。

Python 的 `__next__()` 也把推进和取值放在一起。正常耗尽以 `StopIteration` 表示，调用方不会把结束标记误读成一条合法数据。迭代器还用 `__iter__()` 返回自己，因而也能直接交给 `for`。文件或不能回放的流也可实现这套协议。

#### 可插拔的生成器

作者第一次在实际项目中用生成器解决问题，是在巴西圣保罗的 BIREME 工作期间。BIREME 是泛美卫生组织和世界卫生组织运营的数字图书馆。它建立的两套书目数据库收录了该地区的大量健康科学研究文献。LILACS 是拉丁美洲和加勒比卫生科学文献索引，SciELO 是科学电子图书馆。

从 20 世纪 80 年代末起，LILACS 使用 UNESCO 创建的非关系型文档数据库 CDS/ISIS。作者当时负责研究能否把 LILACS 和规模更大的 SciELO 迁移到 CouchDB 或 MongoDB 一类的开源文档数据库。他在论文《From ISIS to CouchDB: Databases and Data Models for Bibliographic Records》中介绍旧系统中的半结构化记录怎样用类似 JSON 的数据表示。

为此，他写了一个 Python 脚本，将 CDS/ISIS 文件转换为可导入文档数据库的 JSON。最初输入是系统导出的 ISO-2709 文件。完整数据远大于内存，主循环便每次读一条 `.iso` 记录，调整结构后立即写出。

后来，项目为了省掉耗费资源的导出步骤，还需要直接读取 BIREME 生产系统中的二进制 `.mst` 文件。两种格式的读取库接口差异很大，JSON 写入循环又已经要根据多种命令行选项改造记录。如果把两套读取逻辑都放进这个循环，代码就很难维护。

作者将脚本分成四个函数，各自承担一个步骤。 [作者的 isis2json 源码](https://github.com/fluentpython/isis2json)

| 函数 | 职责 |
| --- | --- |
| `main` | 用 `argparse` 读取输出选项，再按文件扩展名选择输入生成器。 |
| `iter_iso_records` | 接收文件名和 `isis_json_type` 选项，每次读一条 ISO-2709 记录，将字段填入字典后产出。 |
| `iter_mst_records` | 接收文件名和 `isis_json_type`，使用另一套库读取二进制记录，每轮循环构造并产出一条记录的字典。 |
| `write_json` | 接收选中的生成器函数作为 `input_gen`，遍历其产出的字典，按选项改造每条记录并写到输出文件。 |

原项目代码使用 Python 2。读取 `.mst` 需要 Java 库 Bruma，因此这条路径由 Jython 2.5 或更新的相应历史版本运行。各读取器在函数内部导入各自的依赖，只处理其中一种格式时，不必同时安装另一种格式所用的库。 [作者的 isis2json 源码与依赖说明](https://github.com/fluentpython/isis2json)

把格式解析和写入拆开后，读写仍可交替完成。若增加 MARCXML 这样的输入格式，只需增加一个负责解析该格式、产出相同字典结构的生成器，并让 `main` 能为该输入选到它。原书以美国国会图书馆用来表示 ISO-2709 数据的 MARCXML 为例。输出记录的重排和写入仍由原有的 `write_json` 完成。整批数据能处理多大，取决于读写速度、磁盘以及各步骤的资源约束。这里的内存收益来自整个流程逐条处理，无需把全部记录一次装入列表。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 两种格式共用一个逐条写入器</strong>

到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bbff5b027d-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E7%94%A8%E5%8F%AF%E6%9B%BF%E6%8D%A2%E7%9A%84%E8%AF%BB%E5%8F%96%E5%99%A8%E9%80%90%E6%9D%A1%E5%86%99%E5%87%BA%E8%AE%B0%E5%BD%95">CSV 与 JSON Lines 实操</a>，验证换读取器时写入器无需改动，并观察第一次写出发生在读取第二条记录之前。

</aside>


### 本章自测

1. 只有 `__getitem__` 的序列为什么也能进 `for`？它怎样表示遍历结束？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

`iter()` 可使用序列后备路径。从下标 0 依次尝试，`IndexError` 表示不能继续。标准迭代器则通过 `StopIteration` 通知消费者。

</details>


2. 为什么 `iter(it) is it`，而两次 `iter(sentence)` 可以得到不同对象？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

迭代器就是保存当前位置的游标。`sentence` 是可多次遍历的来源，可为每次读取分配自己的游标。

</details>


3. 当无参函数返回一个等于哨兵的对象，`iter(func, sentinel)` 会产出它吗？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

会消耗这次调用的结果并结束，哨兵不作为数据项产出。比较采用相等语义。

</details>


4. 生成器函数的调用、第一次 `next()`、第二次 `next()` 各做什么？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

调用构造生成器。第一次取项从入口执行到首个 `yield`；第二次从暂停点恢复，直到下一次产出、结束或异常。

</details>


5. 为什么 `finditer` 版能省内存，输入文本却仍可能很大？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

它省略预先保存全部匹配的列表。示例依然保存原始字符串，文件本身超出内存时还要从输入层分块。

</details>


6. 如何安全查看无界 `count()` 的前五项？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

用 `list(islice(count(), 5))` 或循环取五次。直接将完整的 `count()` 转成列表无法正常结束。

</details>


7. `takewhile` 退出时，从同一个底层游标还能取到首个不满足条件的项吗？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

这个项目已被 `takewhile` 读取用于判断，只是没有产出。继续读底层游标会从它的下一项开始。

</details>


8. `groupby('ABBA')` 按字符会得到几个组？为什么不能先存组迭代器、最后一起读？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

连续游程为 `A`、`BB`、`A`，共三组。子迭代器共用底层输入，外层前进时可清掉旧组剩余内容。需要留存就先把当前组转成列表。

</details>


9. 为什么 `tee` 和 `product` 返回迭代器，仍可能消耗大量内存？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

`tee` 缓存落后分支尚未读取的项目。`product` 先保存输入池，才能形成各个搭配。产出按需和输入是否缓存是两回事。

</details>


10. 普通的 `for item in sub: yield item` 与 `yield from sub` 都能串接输出，后者还做什么？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

还能在协议允许时转发发送、异常和关闭，并把子生成器正常返回的值作为自己的表达式结果。

</details>


11. 递归版继承遍历的基例在哪里？为什么一个类可能被输出两次？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

叶子没有直接子类，循环体不会执行。多重继承会形成不同到达路径，示例未记录访问过的节点。

</details>


12. 只需要循环读数据的调用方应标注为 `Iterator[T]` 还是 `Generator[Y, S, R]`？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

若要暴露下一项读取能力，用 `Iterator[T]`。只有约定要直接获得生成器特有的接收值、终结返回等能力时，才需要完整标注。

</details>


13. 为什么预激使用 `next(g)` 或 `g.send(None)`？正常驱动时 `send(10)` 返回什么？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

刚创建的生成器还未走到接收位置，先推进至第一个 `yield`。随后 `send(10)` 让暂停处收到 10，返回值来自接下来的 `yield`。

</details>


14. 发送哨兵并正常返回，与调用 `close()` 的区别是什么？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

哨兵由应用逻辑识别，可以执行 `return result`，结果随 `StopIteration.value` 带回。`close()` 在暂停处触发 `GeneratorExit`，按关闭协议执行清理。本例的关闭路径不生成统计结果。

</details>


15. 外层用 `yield from child` 产出第一条数据后被关闭。假如仍有变量引用 `child`，子生成器的 `finally` 会执行吗？改成普通 `for` 转发呢？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

`yield from` 会明确调用当前子生成器的 `close()`，仍有引用也会执行其 `finally`。普通 `for` 转发不会自动关闭仍被引用的子生成器。若外层负责该资源，可用显式 `finally` 确保关闭。

</details>


16. 新增一种日志输入格式时，读取器和写入器约定什么就能继续共用写入逻辑？如何检验两边确实是逐条交替执行的？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

让读取器逐个产出字段和类型约定一致的记录，写入器只消费这些记录。测试可以记录取得每条记录和写出每条记录的事件，断言第一条写出发生在索取第二条之前。

</details>


17. 二进制文件块大小为 64 字节。读取方法依次返回 64 字节、6 字节和 `b''`，`iter(read64, b'')` 会产出什么？同一个游标再遍历一次呢？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

产出 64 字节和 6 字节的两个块。空字节串是停止信号。再次遍历已耗尽的游标会得到空序列。

</details>


18. 两个有界输入的长度分别为 3 和 2。逐项消费 `zip(..., strict=True)` 时，会在什么时候报错？如果前两次循环已经写入结果，报错会回滚它们吗？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

前两次会正常产出匹配的二元组，第三次取项发现长短不一才抛 `ValueError`。已经发生的写入不会自动回滚。若一批结果需要全部有效才交给调用方，可以先校验并暂存整批，再统一写入。

</details>


19. 外层在 `yield from` 暂停时，驱动方调用 `throw(KeyError(...))`。如果子生成器捕获异常并执行 `yield "skipped"`，`throw()` 返回什么？子生成器未捕获时呢？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

`throw()` 返回子生成器刚产出的 `"skipped"`。如果子生成器未捕获，且外层也没有处理该异常，它会传播给驱动方，两层生成器随异常结束。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0e5cc75362-1/">第 18 章 with、match 和 else 语句块</a>
