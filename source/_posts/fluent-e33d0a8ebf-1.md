---
title: 第 3 章 字典与集合
date: '2026-11-30 08:06:00'
description: Python 学习笔记，第 3 章 字典与集合。
cover: /images/covers/fluent-e33d0a8ebf-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: a0b3e99e39b4dd3c
obsidian_day: '2026-11-30'
obsidian_order: 7
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>垃垃藻（第六世代）</li><li>毒藻龙（第六世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-da6bfa8260-1/">下一章</a>

## 字典语法与映射接口

### 本章重点线索

- 先看推导式、`**`、`|` 和 `|=`，判断哪些写法会创建新字典。
- 跟着媒体记录的例子，理解映射模式怎样检查必填键、处理额外键和兼容 API 版本。
- 从可哈希性和缺键入手，理解字典怎样找到键，以及读值时会不会新增记录。
- 对照 `defaultdict`、`ChainMap`、`Counter` 和 `UserDict`，看分组、分层查找、计数和定制映射各需要什么。
- 区分动态视图、只读代理和快照，再用集合运算对比两张字典的条目。

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-782fb18381-1/#%E5%AD%97%E5%85%B8%E4%B8%8E%E9%9B%86%E5%90%88">常用操作速查</a>

> Python 基本上就是用一大堆语法糖包起来的字典。
>
> ——Lalo Martins，早期数字游民、Python 爱好者

我们的 Python 程序都会用到字典。有时直接写在代码里，有时是间接使用，因为 `dict` 是 Python 实现的基础组成部分。类和实例的属性、模块命名空间、函数的关键字实参，都是可以在内存中用字典表示的核心结构。内置的类型、对象和函数存放在 `builtins` 模块的字典里。原书写作 `__builtins__.__dict__`，适用于 `__builtins__` 恰好引用模块时。该名字有时直接引用字典，要明确读模块的命名空间，可以导入 `builtins` 后查看 `vars(builtins)`。

由于字典的地位举足轻重，Python 的 `dict` 经历了大量优化，而且这些改进还在继续。字典的高性能由哈希表支撑。基于哈希表的内置类型还有 `set` 和 `frozenset`。它们提供的 API 和运算符，比你在其他流行语言中遇到过的集合更丰富。尤其是，Python 集合实现了集合论的基本操作，如并集、交集、子集判断等。用这些操作，可以更直接地表达算法意图，省去大量嵌套的循环和条件。

本章将介绍：

- 创建和使用字典及其他映射的现代语法，包括增强解包和模式匹配。
- 映射类型的常用方法。
- 缺失键的特殊处理。
- 标准库里的多种字典。
- `set` 和 `frozenset`。
- 哈希表如何影响集合与字典的行为。

### 本章有哪些新增内容

第二版的大部分改动都围绕映射类型的新特性展开。

- 「现代字典语法」介绍了增强解包和合并映射的几种方式，其中包括字典从 Python 3.9 起支持的 `|` 和 `|=`。
- 「映射模式匹配」演示如何用 Python 3.10 引入的 `match/case` 处理映射。
- 自 Python 3.6 起，CPython 的字典会保持键的插入顺序。因此，「`collections.OrderedDict`」侧重讨论 `dict` 与 `OrderedDict` 之间细小但仍值得注意的差别。
- 「字典视图」和第 110 页「字典视图的集合运算」是新增小节，讨论 `dict.keys`、`dict.items` 和 `dict.values` 返回的视图对象。

`dict` 和 `set` 的底层实现仍依赖哈希表，但 `dict` 的实现有两项重要优化，既节省内存，也保留键的插入顺序。「字典实现带来的实际影响」和第 107 页「集合实现带来的实际影响」总结了使用它们时需要掌握的知识。


<aside class="fluent-callout" data-kind="note"><strong>配套阅读</strong>

第二版增加了两百多页，所以作者把选读内容「集合与字典的内部实现」移到了 fluentpython.com 配套网站。修订后的文章长 18 页，结合图示讲解哈希表算法与数据结构（从较易理解的 `set` 开始）、CPython 3.6 起保留字典键插入顺序的内存优化，以及 CPython 3.3 起用于用户自定义实例 `__dict__` 的共享键布局。

**学习补注**　CPython 3.6 的字典保序属于实现行为。Python 3.7 起，保留键的插入顺序成为语言保证。

</aside>


### 现代字典语法

接下来介绍构建、解包及处理映射的语法。有些语法在语言中早已存在，但对读者可能是新的。有些要求 Python 3.9，例如 `|`，或 Python 3.10，例如 `match/case`。先从最早也最好用的特性之一讲起。

#### 字典推导式

从 Python 2.7 起，列表推导式和生成器表达式的语法也用于字典推导式，还有稍后要讲的集合推导式。字典推导式（dict comprehension，简称 dictcomp）可以从任何可迭代对象取数据，按 `键: 值` 构造一个字典。示例 3-1 用同一个元组列表构造两个字典。

**示例 3-1 · 字典推导式**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; dial_codes = [</span>
<span class="terminal-input">...     (880, &#39;Bangladesh&#39;),</span>
<span class="terminal-input">...     (55, &#39;Brazil&#39;),</span>
<span class="terminal-input">...     (86, &#39;China&#39;),</span>
<span class="terminal-input">...     (91, &#39;India&#39;),</span>
<span class="terminal-input">...     (62, &#39;Indonesia&#39;),</span>
<span class="terminal-input">...     (81, &#39;Japan&#39;),</span>
<span class="terminal-input">...     (234, &#39;Nigeria&#39;),</span>
<span class="terminal-input">...     (92, &#39;Pakistan&#39;),</span>
<span class="terminal-input">...     (7, &#39;Russia&#39;),</span>
<span class="terminal-input">...     (1, &#39;United States&#39;),</span>
<span class="terminal-input">... ]</span>
<span class="terminal-input">&gt;&gt;&gt; country_dial = &#123;country: code for code, country in dial_codes&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; country_dial</span>
<span class="terminal-output">&#123;&#39;Bangladesh&#39;: 880, &#39;Brazil&#39;: 55, &#39;China&#39;: 86, &#39;India&#39;: 91, &#39;Indonesia&#39;: 62, &#39;Japan&#39;: 81, &#39;Nigeria&#39;: 234, &#39;Pakistan&#39;: 92, &#39;Russia&#39;: 7, &#39;United States&#39;: 1&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; &#123;code: country.upper()</span>
<span class="terminal-input">...     for country, code in sorted(country_dial.items())</span>
<span class="terminal-input">...     if code &lt; 70&#125;</span>
<span class="terminal-output">&#123;55: &#39;BRAZIL&#39;, 62: &#39;INDONESIA&#39;, 7: &#39;RUSSIA&#39;, 1: &#39;UNITED STATES&#39;&#125;</span></code></pre>


1. 像 `dial_codes` 这样提供键值对的可迭代对象，可以直接交给 `dict` 构造器。本例用推导式重新安排键值，并按条件过滤。
2. 这里先交换各对的两个位置，让国家名做键，区号做值。
3. 再按国家名排序，把键值的位置换回来，把结果中的国家名转成大写，并只保留 `code < 70` 的项。

如果你习惯用列表推导式，接着学字典推导式就很自然。如果还不习惯，推导式语法的应用越来越广，掌握它也越来越有价值。

#### 解包映射

自 Python 3.5 起，PEP 448「解包语法的进一步推广」从两方面增强了映射解包。

第一，函数调用可以在多个实参处使用 `**`。这些键都必须是字符串，而且各实参提供的键不能重复，因为调用不允许重复的关键字实参。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def dump(**kwargs):</span>
<span class="terminal-input">...     return kwargs</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; dump(**&#123;&#39;x&#39;: 1&#125;, y=2, **&#123;&#39;z&#39;: 3&#125;)</span>
<span class="terminal-output">&#123;&#39;x&#39;: 1, &#39;y&#39;: 2, &#39;z&#39;: 3&#125;</span></code></pre>


第二，字典字面量里也可以使用 `**`，并且可以出现多次。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; &#123;&#39;a&#39;: 0, **&#123;&#39;x&#39;: 1&#125;, &#39;y&#39;: 2, **&#123;&#39;z&#39;: 3, &#39;x&#39;: 4&#125;&#125;</span>
<span class="terminal-output">&#123;&#39;a&#39;: 0, &#39;x&#39;: 4, &#39;y&#39;: 2, &#39;z&#39;: 3&#125;</span></code></pre>


在这种场合允许出现重复的键。后来的值覆盖此前的值，例中的键 `x` 就是如此。覆盖已有键的值时，它仍保留第一次插入的位置。 [Python · 字典显示式](https://docs.python.org/3.10/reference/expressions.html#dictionary-displays)

这种语法可以合并映射，接下来还有其他办法。

#### 用竖线运算符合并映射

Python 3.9 为字典引入了 `|` 和 `|=` 两种合并写法。这两个符号也用于集合的并集运算。

`|` 运算符创建一个新映射。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; d1 = &#123;&#39;a&#39;: 1, &#39;b&#39;: 3&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; d2 = &#123;&#39;a&#39;: 2, &#39;b&#39;: 4, &#39;c&#39;: 6&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; d1 | d2</span>
<span class="terminal-output">&#123;&#39;a&#39;: 2, &#39;b&#39;: 4, &#39;c&#39;: 6&#125;</span></code></pre>


本例的两个操作数都是 `dict`，结果也是 `dict`。对于实现了合并运算的子类或自定义类型，结果往往沿用左侧映射的类型。涉及自定义类型时，分派也可能采用右侧的反向实现，结果可以由右侧决定。第 16 章会解释运算符重载。

要原地更新一个已有映射，可以用 `|=`。延续上例，前面的 `|` 没改动 `d1`，现在用 `|=` 更新它。对于内置 `dict`，`|=` 的右操作数可以是映射，也可以是产生键值对的可迭代对象，和 `dict.update()` 类似。原生的二元 `|` 要求两个操作数都是字典，其他类型可提供自己的反向合并方法。 [PEP 584 · 规范](https://peps.python.org/pep-0584/#specification)


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; d1</span>
<span class="terminal-output">&#123;&#39;a&#39;: 1, &#39;b&#39;: 3&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; d1 |= d2</span>
<span class="terminal-input">&gt;&gt;&gt; d1</span>
<span class="terminal-output">&#123;&#39;a&#39;: 2, &#39;b&#39;: 4, &#39;c&#39;: 6&#125;</span></code></pre>



<aside class="fluent-callout" data-kind="note"><strong>兼容旧版本</strong>

如果代码还要在 Python 3.8 或更早的版本上运行，PEP 584「为字典加入合并运算符」的「Motivation」一节总结了其他合并写法。

</aside>


现在来看看映射的模式匹配。

### 映射模式匹配

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-2cb4849360-1/">先修 · 解构与声明式匹配</a>

`match/case` 可以匹配映射对象。映射模式看起来像字典字面量，可以匹配 `collections.abc.Mapping` 的实际子类或虚拟子类的实例。<sup><a href="#fn-030589bedb">1</a></sup>

第 2 章侧重序列模式。不同种类的模式还可以组合与嵌套。借助解构，模式匹配能处理由嵌套映射和序列构成的记录。这类数据常来自 JSON API 和支持半结构化模式的数据库，例如 MongoDB、EdgeDB 或 PostgreSQL。示例 3-2 演示如何利用这一点。简单的类型标注说明，`get_creators` 预期接收字典，返回列表。

**示例 3-2 · `creator.py` 中的 `get_creators()` 从媒体记录中提取创作者姓名**

```python
def get_creators(record: dict) -> list:
    match record:
        case {'type': 'book', 'api': 2, 'authors': [*names]}:
            return names
        case {'type': 'book', 'api': 1, 'author': name}:
            return [name]
        case {'type': 'book'}:
            raise ValueError(f"Invalid 'book' record: {record!r}")
        case {'type': 'movie', 'director': name}:
            return [name]
        case _:
            raise ValueError(f'Invalid record: {record!r}')
```

1. 匹配具有 `'type': 'book'`、`'api': 2`，且 `'authors'` 对应序列的映射。把序列中的项放进一个新列表后返回。
2. 匹配具有 `'type': 'book'`、`'api': 1`，且含 `'author'` 键的映射。作者值可以是任意对象，把它作为一项放进列表后返回。
3. 其他具有 `'type': 'book'` 的映射视为无效，抛出 `ValueError`。
4. 匹配具有 `'type': 'movie'` 及 `'director'` 键的映射，将导演值作为一项放入列表后返回。
5. 其余匹配对象均视为无效，抛出 `ValueError`。

示例 3-2 展示了处理 JSON 记录等半结构化数据的几种做法。

- 加一个字段指明记录种类，例如 `'type': 'movie'`。
- 加一个字段标明数据结构的版本，例如 `'api': 2`，为公开 API 的演进留出空间。
- 为特定类别的无效记录写分支，例如无效的 `book`，另外保留一个全局兜底分支。

下面看看 `get_creators` 在实际 doctest 示例中如何处理这些输入。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; b1 = dict(api=1, author=&#39;Douglas Hofstadter&#39;,</span>
<span class="terminal-input">...           type=&#39;book&#39;, title=&#39;Gödel, Escher, Bach&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; get_creators(b1)</span>
<span class="terminal-output">[&#39;Douglas Hofstadter&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; from collections import OrderedDict</span>
<span class="terminal-input">&gt;&gt;&gt; b2 = OrderedDict(api=2, type=&#39;book&#39;,</span>
<span class="terminal-input">...                  title=&#39;Python in a Nutshell&#39;,</span>
<span class="terminal-input">...                  authors=&#39;Martelli Ravenscroft Holden&#39;.split())</span>
<span class="terminal-input">&gt;&gt;&gt; get_creators(b2)</span>
<span class="terminal-output">[&#39;Martelli&#39;, &#39;Ravenscroft&#39;, &#39;Holden&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; get_creators(&#123;&#39;type&#39;: &#39;book&#39;, &#39;pages&#39;: 770&#125;)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">ValueError: Invalid &#39;book&#39; record: &#123;&#39;type&#39;: &#39;book&#39;, &#39;pages&#39;: 770&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; get_creators(&#39;Spam, spam, spam&#39;)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">ValueError: Invalid record: &#39;Spam, spam, spam&#39;</span></code></pre>


模式中键的排列顺序无关紧要，即使匹配对象像 `b2` 一样是 `OrderedDict` 也一样。

映射模式允许部分匹配。示例中的 `b1`、`b2` 都有 `'title'` 键，任何图书模式里都没写它，两条记录仍能匹配。序列模式的项数则要符合模式约束。

匹配有额外键值对的映射时，可以省略 `**extra`。如果想把这些键值对收集到一个字典里，可以在一个变量名前加 `**`。它必须放在模式末尾。`**_` 是冗余写法，语法不允许。看一个简单的例子。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; food = dict(category=&#39;ice cream&#39;, flavor=&#39;vanilla&#39;, cost=199)</span>
<span class="terminal-input">&gt;&gt;&gt; match food:</span>
<span class="terminal-input">...     case &#123;&#39;category&#39;: &#39;ice cream&#39;, **details&#125;:</span>
<span class="terminal-input">...         print(f&#39;Ice cream details: &#123;details&#125;&#39;)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">Ice cream details: &#123;&#39;flavor&#39;: &#39;vanilla&#39;, &#39;cost&#39;: 199&#125;</span></code></pre>


「自动处理缺失键」会介绍 `defaultdict` 及其他一些映射。它们用 `__getitem__`（也就是 `d[key]`）取值时，可以临时创建缺失项。映射模式所要求的键，必须已经存在于作为匹配对象的映射里。


<aside class="fluent-callout" data-kind="note"><strong>笔记</strong>

模式匹配用 `d.get(key, sentinel)` 查找键，因此不会触发 `defaultdict` 的缺失键自动创建。这里的 `sentinel` 是用来标记「没有找到」的特殊值，不会与用户数据混用。自定义映射若把 `get()` 委托给 `__getitem__`，或者自行在 `get()` 中写入条目，模式匹配仍可能触发这些自定义行为。 [PEP 634 · 映射模式](https://peps.python.org/pep-0634/#mapping-patterns)

</aside>


看完语法和结构，下面来了解映射的 API。



### 映射类型的标准 API



`collections.abc` 模块提供了 `Mapping` 和 `MutableMapping` 两个抽象基类，用来描述字典及相似类型的接口，见图 3-1。

抽象基类的主要价值是记录并规范标准映射接口。需要兼容多种映射的代码，也可以用它们作为 `isinstance` 检查的依据。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from collections import abc</span>
<span class="terminal-input">&gt;&gt;&gt; my_dict = &#123;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; isinstance(my_dict, abc.Mapping)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; isinstance(my_dict, abc.MutableMapping)</span>
<span class="terminal-output">True</span></code></pre>



<aside class="fluent-callout" data-kind="note"><strong>笔记</strong>

检查函数实参是否符合一个抽象基类，往往能兼容更多映射类型。例如可用 `isinstance(x, Mapping)` 判断调用方是否传入了某种映射。第 13 章会详细讨论。

</aside>


<img src="/images/fluent-python/3d046a9652dc2d8b.webp" alt="图3-1 可变映射接口彩色类图">

*图 3-1 · `collections.abc` 中可变映射及其基类的简化类图。继承箭头从子类指向基类。原图以斜体标示抽象类和抽象方法。`Collection` 要求 `__contains__`、`__iter__`、`__len__`。`Mapping` 提供 `__contains__` 的具体实现，另要求 `__getitem__`。`MutableMapping` 还要求 `__setitem__` 和 `__delitem__`。实现具体映射时仍要满足继承来的 `__iter__` 和 `__len__`。*

实现自定义映射时，可以继承 `collections.UserDict`，或通过组合包装一个 `dict`，通常比直接继承这些抽象基类省事。原书讨论的标准库常见字典实现以基础的 `dict` 和哈希表为依托，因此对键有同样的要求：键必须可哈希，值可以是不可哈希的对象。下一节会解释原因。

#### 什么是可哈希性

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-10b821b8a1-1/">概念 · 可哈希性与字典查找</a>

下面是根据 Python 术语表改写的部分定义。

> 一个对象若能计算哈希码，且在其整个存续期间该哈希码保持不变，并且支持与其他对象进行相等比较，它就是可哈希的。可分别通过 `__hash__()` 和 `__eq__()` 提供这些行为。两个可哈希对象如果比较相等，就必须有相同的哈希码。<sup><a href="#fn-b66f1c37d8">2</a></sup>

内置数值类型以及 `str`、`bytes` 等扁平不可变类型都可哈希。内置容器的情况各不相同。例如，`frozenset` 始终可哈希，因为它只接收可哈希的元素。元组则只有在每个元素都可哈希时才可哈希。比较下面的 `tt`、`tl` 和 `tf`。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; tt = (1, 2, (30, 40))</span>
<span class="terminal-input">&gt;&gt;&gt; hash(tt)</span>
<span class="terminal-output">8027212646858338501</span>
<span class="terminal-input">&gt;&gt;&gt; tl = (1, 2, [30, 40])</span>
<span class="terminal-input">&gt;&gt;&gt; hash(tl)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  File &quot;&lt;stdin&gt;&quot;, line 1, in &lt;module&gt;</span>
<span class="terminal-error">TypeError: unhashable type: &#39;list&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; tf = (1, 2, frozenset([30, 40]))</span>
<span class="terminal-input">&gt;&gt;&gt; hash(tf)</span>
<span class="terminal-output">-4118419923444501110</span></code></pre>


对象的哈希码可能随 Python 版本、机器架构及出于安全考虑加入的哈希盐而变化。<sup><a href="#fn-aa3c2be7f8">3</a></sup> 可哈希性要求对象在一个 Python 进程中的存续期间使用稳定的哈希码。不要把某次运行的 `hash()` 结果作为跨进程标识。

未自定义相等比较与哈希行为的用户类，通常继承 `object` 的实现。其哈希基于身份，相等比较也以对象身份为基础。类只重写 `__eq__()`，未定义 `__hash__()` 时，Python 会将 `__hash__` 设为 `None`。若这种对象要当字典键，还要提供与相等比较一致的哈希行为。实践中，应选用对象存续期间保持稳定的字段。

接下来回顾 Python 里常用的几种映射的 API：`dict`、`defaultdict` 和 `OrderedDict`。




#### 常用映射方法概览

映射的基础 API 很丰富。表 3-1 列出 `dict` 和 `collections` 中常用的两种字典，即 `defaultdict` 和 `OrderedDict` 实现的方法。略去 `object` 已提供的方法。方括号表示参数可省略。

**表 3-1 · 三种映射类型的方法和属性**

| 方法或属性 | dict | defaultdict | OrderedDict | 用途 |
| --- | --- | --- | --- | --- |
| `d.clear()` | 有 | 有 | 有 | 删除所有项 |
| `d.__contains__(k)` | 有 | 有 | 有 | 检查 `k in d` |
| `d.copy()` | 有 | 有 | 有 | 浅拷贝 |
| `d.__copy__()` | | 有 | | 支持 `copy.copy(d)` |
| `d.default_factory` | | 有 | | 缺键时可调用的值工厂 |
| `d.__delitem__(k)` | 有 | 有 | 有 | `del d[k]` 删除键及对应值 |
| `d.fromkeys(it, [value])` | 有 | 有 | 有 | 从可迭代对象取得键，所有键引用同一初始值，默认 `None` |
| `d.get(k, [default])` | 有 | 有 | 有 | 返回键对应的值；缺键时返回默认值，省略时为 `None` |
| `d.__getitem__(k)` | 有 | 有 | 有 | 支持 `d[k]` |
| `d.items()` | 有 | 有 | 有 | 返回键值对视图 |
| `d.__iter__()` | 有 | 有 | 有 | 返回键的迭代器 |
| `d.keys()` | 有 | 有 | 有 | 返回键视图 |
| `d.__len__()` | 有 | 有 | 有 | 支持 `len(d)`，返回项数 |
| `d.__missing__(k)` | | 有 | | `__getitem__` 发现键缺失时调用 |
| `d.move_to_end(k, [last])` | | | 有 | 将键移到最后，`last=False` 时移到最前 |
| `d.__or__(other)` | 有 | 有 | 有 | <code>d &#124; other</code> 返回合并结果（Python 3.9 起） |
| `d.__ior__(other)` | 有 | 有 | 有 | <code>d &#124;= other</code> 原地合并（Python 3.9 起） |
| `d.pop(k, [default])` | 有 | 有 | 有 | 删除并返回对应值；缺键时若省略默认值，抛出 `KeyError` |
| `d.popitem()` | 有 | 有 | 有 | 删除并返回末尾的 `(key, value)` |
| `d.__reversed__()` | 有 | 有 | 有 | `reversed(d)` 以反向顺序迭代键 |
| `d.__ror__(other)` | 有 | 有 | 有 | 支持 <code>other &#124; d</code> 的反向合并（Python 3.9 起） |
| `d.setdefault(k, [default])` | 有 | 有 | 有 | 有键则返回原值；缺键则写入并返回默认值，默认为 `None` |
| `d.__setitem__(k, v)` | 有 | 有 | 有 | 支持 `d[k] = v` |
| `d.update(m, [**kwargs])` | 有 | 有 | 有 | 用映射或可迭代的键值对，以及关键字实参更新 |
| `d.values()` | 有 | 有 | 有 | 返回值视图 |

`default_factory` 是构造 `defaultdict` 时可设置的实例属性。它保存可调用对象，或设为 `None`。查不到键时，`defaultdict.__missing__` 会用这个可调用对象生成新值。`OrderedDict.popitem(last=False)` 删除当前顺序中的第一项。`dict` 和 `defaultdict` 的 `popitem()` 没有这个参数。反向运算符见第 16 章。


<aside class="fluent-callout" data-kind="note"><strong>表格勘误</strong>

CPython 3.10 中，`d.pop(k)` 缺键时抛出 `KeyError`。原表这一处已按实测修正。

</aside>


`d.update(m)` 处理第一个实参 `m` 的方式，是鸭子类型的典型例子。它先看 `m` 是否有 `keys` 方法。如果有，就把它当作映射，从键取得对应值。否则，`update()` 会遍历 `m`，把每一项当作 `(key, value)` 对。多数 Python 映射的构造器内部使用 `update()` 的逻辑，因此既可以用其他映射初始化，也可以用产生键值对的可迭代对象初始化。

`setdefault()` 是一个值得仔细看的映射方法。需要原地更新某项的值时，它能省去重复查找。下一节演示用法。

#### 插入或更新可变值

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-fd82e0ac7e-1/">概念 · get 与 setdefault</a>

普通字典访问不存在的 `d[k]` 会立即报错，这符合 Python 尽早暴露错误的做法。如果返回默认值比处理 `KeyError` 更合适，可以改用 `d.get(k, default)`。若取出的值可变，而且下一步就要原地更新它，还有一种更顺手的写法。

假设有个脚本要给文本编索引。每个单词是一个键，其值是该词出现位置的列表，如示例 3-3。

**示例 3-3 · 用示例 3-4 处理《Python 之禅》时的部分输出**

每行显示一个单词和它出现的位置，位置用 `(行号, 列号)` 表示，从 1 开始计数。可用作者仓库的 `zen.txt` 复现以下输出。这里只读入纯文本，由笔记里的脚本建立索引。 [示例所用的 zen.txt](https://github.com/fluentpython/example-code-2e/blob/cf3161ca006b106bfc0ba698e9135e9cdfb51e55/03-dict-set/zen.txt)


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 index0.py zen.txt</span>
<span class="terminal-output">a [(19, 48), (20, 53)]</span>
<span class="terminal-output">Although [(11, 1), (16, 1), (18, 1)]</span>
<span class="terminal-output">ambiguity [(14, 16)]</span>
<span class="terminal-output">and [(15, 23)]</span>
<span class="terminal-output">are [(21, 12)]</span>
<span class="terminal-output">aren [(10, 15)]</span>
<span class="terminal-output">at [(16, 38)]</span>
<span class="terminal-output">bad [(19, 50)]</span>
<span class="terminal-output">be [(15, 14), (16, 27), (20, 50)]</span>
<span class="terminal-output">beats [(11, 23)]</span>
<span class="terminal-output">Beautiful [(3, 1)]</span>
<span class="terminal-output">better [(3, 14), (4, 13), (5, 11), (6, 12), (7, 9), (8, 11), (17, 8), (18, 25)]</span>
<span class="terminal-output">...</span></code></pre>


示例 3-4 特意采用了一种效率较低的写法，演示为什么在某些缺键场合，`dict.get` 有更合适的替代。代码改编自 Alex Martelli 的示例。<sup><a href="#fn-72fbcacfe3">4</a></sup>

**示例 3-4 · `index0.py` 使用 `dict.get` 取得并更新单词位置列表**

```python
"""建立单词到出现位置列表的索引。"""

import re
import sys

WORD_RE = re.compile(r'\w+')

index = {}
with open(sys.argv[1], encoding='utf-8') as fp:
    for line_no, line in enumerate(fp, 1):
        for match in WORD_RE.finditer(line):
            word = match.group()
            column_no = match.start() + 1
            location = (line_no, column_no)
            # 特意这样写，以便展示问题。
            occurrences = index.get(word, [])
            occurrences.append(location)
            index[word] = occurrences

# 按字母顺序显示。
for word in sorted(index, key=str.upper):
    print(word, index[word])
```

1. 取得 `word` 的位置列表。键不存在时，返回 `[]`。
2. 把这个位置追加到 `occurrences`。
3. 把更新后的列表写回 `index`，这需要再次查找键。

在 `sorted` 的 `key=` 实参中，作者传入了 `str.upper` 这个方法本身，由 `sorted` 在排序时用它统一比较所用的字母大小写。<sup><a href="#fn-ffbd6fd897">5</a></sup>

处理 `occurrences` 的三行代码可以用一行 `dict.setdefault` 取代。示例 3-5 更接近 Martelli 的写法。

**示例 3-5 · `index.py` 用一行 `dict.setdefault` 取得并更新位置列表**

```python
"""建立单词到出现位置列表的索引。"""

import re
import sys

WORD_RE = re.compile(r'\w+')

index = {}
with open(sys.argv[1], encoding='utf-8') as fp:
    for line_no, line in enumerate(fp, 1):
        for match in WORD_RE.finditer(line):
            word = match.group()
            column_no = match.start() + 1
            location = (line_no, column_no)
            index.setdefault(word, []).append(location)

# 按字母顺序显示。
for word in sorted(index, key=str.upper):
    print(word, index[word])
```

取得 `word` 的位置列表，缺键时先设为 `[]`。`setdefault` 会返回这个值，可以直接对它更新，省去第二次查找。

换句话说，下面这一行的最终效果……

```python
my_dict.setdefault(key, []).append(new_value)
```

……等同于下面这段代码。

```python
if key not in my_dict:
    my_dict[key] = []
my_dict[key].append(new_value)
```

后一段至少查两次键，缺键时还要多走一次写入入口。`dict.setdefault()` 把查找和缺键插入交给一次字典操作。普通实参会先求值，因此 `setdefault(k, [])` 每次都会先创建一个列表，即使键已存在。需要延迟生成默认值时，可比较下一节的 `defaultdict`。

下一节讨论一个相关的问题：怎样在查找时自动处理缺键，而不只在插入时处理。




## 缺失键、映射变体与实现

### 自动处理缺失键

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-fd82e0ac7e-1/">先修 · get 与 setdefault</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-02be8e77ef-1/">概念 · defaultdict 与缺键钩子</a>

有时，我们希望映射在查找缺失的键时返回一个按需生成的值。有两种主要做法。一是用 `defaultdict` 代替普通的 `dict`，二是派生一个映射类并实现 `__missing__`。下面分别介绍。

#### defaultdict 的缺键处理

用 `d[k]` 访问缺失键时，`collections.defaultdict` 会按需创建一个带默认值的条目。示例 3-6 是对示例 3-5 单词索引任务的又一种简洁解法。

构造 `defaultdict` 时，传入一个可调用对象。每当 `__getitem__` 收到不存在的键，就用它生成默认值。举例说，设 `dd = defaultdict(list)`，且 `'new-key'` 不在 `dd` 中。执行 `dd['new-key']` 会依次发生三件事。

1. 调用 `list()` 创建一个新列表。
2. 把该列表以 `'new-key'` 为键存入 `dd`。
3. 返回该列表的引用。

生成默认值的可调用对象保存在实例属性 `default_factory` 中。

**示例 3-6 · `index_default.py` 用 `defaultdict` 代替 `setdefault`**

```python
"""建立单词到出现位置列表的索引。"""

import collections
import re
import sys

WORD_RE = re.compile(r'\w+')

index = collections.defaultdict(list)
with open(sys.argv[1], encoding='utf-8') as fp:
    for line_no, line in enumerate(fp, 1):
        for match in WORD_RE.finditer(line):
            word = match.group()
            column_no = match.start() + 1
            location = (line_no, column_no)
            index[word].append(location)

# 按字母顺序显示。
for word in sorted(index, key=str.upper):
    print(word, index[word])
```

创建 `defaultdict` 时，把列表构造器设为 `default_factory`。如果单词原先不在索引里，就调用这个工厂生成默认值。本例得到一个空列表，存入 `index[word]` 后再返回，因此，无论单词原先是否在索引里，`.append(location)` 都作用于该键对应的列表。

若没有提供 `default_factory`，或者工厂为 `None`，访问缺失键仍会抛出 `KeyError`。


<aside class="fluent-callout" data-kind="tip"><strong>哪个访问会触发工厂</strong>

如果 `k` 缺失，`dd[k]` 会调用默认值工厂。直接执行 `dd.get(k)` 仍返回 `None`，执行 `k in dd` 得到 `False`。这里假设这两次检查之前都还没有通过下标访问创建该键。

</aside>


`defaultdict` 借助特殊方法 `__missing__` 调用 `default_factory`。接下来看看这个方法。

#### __missing__ 方法

映射可以借助一个名副其实的 `__missing__` 方法处理缺失键。基类 `dict` 自身没有定义它，但知道如何使用它。若 `dict` 的子类实现了 `__missing__`，继承自 `dict` 的 `__getitem__` 查不到键时，就会调用它。

设想要让映射在查找时能把键转换成 `str`。物联网设备库是一个具体例子。<sup><a href="#fn-d2e2f7fdc2">6</a></sup> Raspberry Pi 或 Arduino 等可编程板带有通用输入输出引脚，即 GPIO。库用一个 `Board` 类表示板子，`my_board.pins` 则把物理引脚标识映射到相应的软件对象。标识可以是数字，也可以是 `"A0"`、`"P9_12"` 这样的字符串。为保持一致，可以用字符串存储键，同时让 `my_arduino.pins[13]` 这种按整数查找的写法也能工作。这样，刚上手的读者想让 Arduino 第 13 号引脚上的 LED 闪烁时，就不会卡在键的类型上。示例 3-7 展示预期行为。



**示例 3-7 · `StrKeyDict0` 查不到非字符串键时，转成字符串再查**

用 `d[key]` 取值：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; d = StrKeyDict0([(&#39;2&#39;, &#39;two&#39;), (&#39;4&#39;, &#39;four&#39;)])</span>
<span class="terminal-input">&gt;&gt;&gt; d[&#39;2&#39;]</span>
<span class="terminal-output">&#39;two&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; d[4]</span>
<span class="terminal-output">&#39;four&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; d[1]</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">KeyError: &#39;1&#39;</span></code></pre>


用 `d.get(key)` 取值：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; d.get(&#39;2&#39;)</span>
<span class="terminal-output">&#39;two&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; d.get(4)</span>
<span class="terminal-output">&#39;four&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; d.get(1, &#39;N/A&#39;)</span>
<span class="terminal-output">&#39;N/A&#39;</span></code></pre>


用 `in` 测试键是否存在：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; 2 in d</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; 1 in d</span>
<span class="terminal-output">False</span></code></pre>


示例 3-8 实现了能通过上述 doctest 的 `StrKeyDict0`。


<aside class="fluent-callout" data-kind="note"><strong>笔记</strong>

创建自定义映射时，通常更方便的基类是 `collections.UserDict`，示例 3-9 会演示。本例继承 `dict`，是为了展示内置的 `dict.__getitem__` 如何支持 `__missing__`。

</aside>


**示例 3-8 · `StrKeyDict0` 在查找时将缺失的非字符串键转成 `str`**

```python
class StrKeyDict0(dict):

    def __missing__(self, key):
        if isinstance(key, str):
            raise KeyError(key)
        return self[str(key)]

    def get(self, key, default=None):
        try:
            return self[key]
        except KeyError:
            return default

    def __contains__(self, key):
        return key in self.keys() or str(key) in self.keys()
```

- `StrKeyDict0` 继承 `dict`。如果缺失的键已经是字符串，就抛出 `KeyError`。否则先转成字符串，再查一次。
- `get` 用 `self[key]` 把查找交给 `__getitem__`，让 `__missing__` 有机会运行。如果最终收到 `KeyError`，就返回默认值。
- `__contains__` 先检查未转换的键，因为这个实例里也可能有非字符串键，然后再查转换后的字符串键。

想想为什么 `__missing__` 需要 `isinstance(key, str)`。删去这个检查，只要 `str(key)` 恰好存在，代码看起来仍能工作。一旦转换后的键也不存在，`self[str(key)]` 又会触发 `__getitem__`，进而用同一个字符串重复调用 `__missing__`，形成无穷递归。

为了让 `k in d` 得到一致结果，本例也要实现 `__contains__`。从 `dict` 继承的版本查不到键时不会回退到 `__missing__`。这里还有一个细节。若在 `__contains__` 里写 `str(key) in self`，它会递归调用当前方法。查 `self.keys()` 则直接通过键视图查找。

Python 3 的 `dict.keys()` 返回类似集合的视图。即使映射很大，`k in my_dict.keys()` 也很高效，详见。对于普通字典，`k in my_dict` 完成同样的检查，并省去查找和调用 `.keys` 的开销。

本例先用 `key in self.keys()` 检查原键是有意为之。`StrKeyDict0` 只改善查找体验，允许存储非字符串键，因此不能省略原键检查。

#### 标准库映射对 __missing__ 的不同处理

考虑四种最简实现。

| 基类和实现 | 可能触发 `__missing__` 的访问 |
| --- | --- |
| `dict` 子类，只添加 `__missing__` | `d[k]` 使用继承的 `__getitem__`，可触发。 |
| `collections.UserDict` 子类，只添加 `__missing__` | `d[k]` 可触发。继承的 `get` 也通过 `__getitem__` 取值，因此 `d.get(k)` 也可触发。 |
| `abc.Mapping` 子类，实现必需的抽象方法，且 `__getitem__` 未调用 `__missing__` | 这些访问均不会自动调用 `__missing__`。 |
| `abc.Mapping` 子类，且 `__getitem__` 在缺键时调用 `__missing__` | `d[k]`、继承的 `d.get(k)` 和 `k in d` 都可能触发。 |

原书配套代码中的 `missing.py` 演示了这四种情况。如果子类自行实现 `__getitem__`、`get` 和 `__contains__`，就可根据自己的需求选择是否调用 `__missing__`。派生标准库映射时，要先看基类默认如何分派这些操作。

`setdefault` 与 `update` 的行为也受映射具体实现影响。为了避免不同访问方式的结果不一致，有时还需要给 `__setitem__` 加上相应逻辑。「继承 UserDict」会演示。到这里我们已经看过 `dict` 和 `defaultdict`，下面看看标准库的其他映射实现。

### 字典的变体

本节概览除已介绍的 `defaultdict` 外，标准库提供的几种映射。

#### collections.OrderedDict

CPython 3.6 引入了保留插入顺序的内置字典，Python 3.7 将其纳入语言保证。兼容更早的版本仍是使用 `OrderedDict` 的常见理由。官方文档还列出了两者的其他不同。下列项目按日常使用时的重要程度整理。

- 两个 `OrderedDict` 做相等比较时，也检查条目的顺序。与其他映射比较时仍按普通映射规则。
- `OrderedDict.popitem()` 可接收一个可选实参，指定弹出哪一端的条目。
- `move_to_end()` 可以高效地把指定条目移到任意一端。
- 普通 `dict` 的设计重点是映射操作，保持插入顺序曾居次要位置。
- `OrderedDict` 的设计重点是重排，空间效率、迭代速度和更新性能居次要位置。
- 算法上，`OrderedDict` 更适合频繁重排，因此可用于记录最近访问，例如实现 LRU 缓存。

#### collections.ChainMap

`ChainMap` 实例保存一组映射，可以把它们当作一个整体来查找。查找按它们在构造器中的顺序进行，查到第一个能成功返回值的映射就停止。对普通字典来说，也就是第一个包含该键的映射。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; d1 = dict(a=1, b=3)</span>
<span class="terminal-input">&gt;&gt;&gt; d2 = dict(a=2, b=4, c=6)</span>
<span class="terminal-input">&gt;&gt;&gt; from collections import ChainMap</span>
<span class="terminal-input">&gt;&gt;&gt; chain = ChainMap(d1, d2)</span>
<span class="terminal-input">&gt;&gt;&gt; chain[&#39;a&#39;]</span>
<span class="terminal-output">1</span>
<span class="terminal-input">&gt;&gt;&gt; chain[&#39;c&#39;]</span>
<span class="terminal-output">6</span></code></pre>


`ChainMap` 持有输入映射的引用。通过它更新或插入条目，只影响第一个映射。接着上例：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; chain[&#39;c&#39;] = -1</span>
<span class="terminal-input">&gt;&gt;&gt; d1</span>
<span class="terminal-output">&#123;&#39;a&#39;: 1, &#39;b&#39;: 3, &#39;c&#39;: -1&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; d2</span>
<span class="terminal-output">&#123;&#39;a&#39;: 2, &#39;b&#39;: 4, &#39;c&#39;: 6&#125;</span></code></pre>


实现支持嵌套作用域的语言解释器时，可以让每个映射表示一层作用域，从最内层向最外层排列。标准库文档的「ChainMap objects」列出了几种用法，其中这段代码受 Python 名字查找基本规则启发：

```python
import builtins
from collections import ChainMap

pylookup = ChainMap(locals(), globals(), vars(builtins))
```

示例 18-14 用一个 `ChainMap` 子类实现 Scheme 语言子集的解释器。这段演示只呈现列出的三层，完整的 Python 名字查找还涉及外围函数作用域。

#### collections.Counter

`Counter` 是一种映射，为每个键保存计数。用 `update` 更新已有键时，会累加计数。它既可统计可哈希对象的出现次数，也可表示多重集合。它实现了 `+` 与 `-` 来合并或相减计数，这两种多重集合运算只留下结果为正的项。若要保留零值和负值，可考虑 `subtract()`。它还提供 `most_common([n])` 等方法，按计数降序返回最常见的 `n` 个 `(元素, 计数)` 对。下面统计字母的出现次数。 [Python · Counter](https://docs.python.org/3.10/library/collections.html#collections.Counter)


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import collections</span>
<span class="terminal-input">&gt;&gt;&gt; ct = collections.Counter(&#39;abracadabra&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; ct</span>
<span class="terminal-output">Counter(&#123;&#39;a&#39;: 5, &#39;b&#39;: 2, &#39;r&#39;: 2, &#39;c&#39;: 1, &#39;d&#39;: 1&#125;)</span>
<span class="terminal-input">&gt;&gt;&gt; ct.update(&#39;aaaaazzz&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; ct</span>
<span class="terminal-output">Counter(&#123;&#39;a&#39;: 10, &#39;z&#39;: 3, &#39;b&#39;: 2, &#39;r&#39;: 2, &#39;c&#39;: 1, &#39;d&#39;: 1&#125;)</span>
<span class="terminal-input">&gt;&gt;&gt; ct.most_common(3)</span>
<span class="terminal-output">[(&#39;a&#39;, 10), (&#39;z&#39;, 3), (&#39;b&#39;, 2)]</span></code></pre>


`'b'` 和 `'r'` 并列第三，但 `most_common(3)` 只给出三项。把 `Counter` 当多重集合用时，每个键代表一个元素，计数代表它出现了几次。

#### shelve.Shelf

标准库的 `shelve` 为映射提供持久化。键是字符串，值是经过 `pickle` 二进制序列化的 Python 对象。模块名有个英语双关：腌渍食品装在罐里，罐子放在架子上。

模块级函数 `shelve.open` 返回一个 `shelve.Shelf` 实例。它是由 `dbm` 模块支撑的简单键值数据库。键和值分别有类型约束，对值做原地修改时还要留意写回时机。

- 它继承 `abc.MutableMapping`，提供可变映射的基本操作。
- 它还提供 `sync` 和 `close` 等 I/O 管理方法。
- `Shelf` 实例是上下文管理器，可以用 `with` 保证用完关闭。
- 给一个键赋新值时，键和值会保存。默认选项下，读取可变值再原地修改，不会自动把修改后的对象写回。可以显式重新赋值。 [Python · shelve](https://docs.python.org/3.10/library/shelve.html)
- 键必须是字符串，值必须能被 `pickle` 序列化。

`shelve`、`dbm` 和 `pickle` 的文档给出了更具体的行为与限制。


<aside class="fluent-callout" data-kind="note"><strong>笔记</strong>

简单场合下 `pickle` 很容易上手，但也有若干缺点。Ned Batchelder 在《Pickle’s nine flaws》中谈到了这些问题以及可考虑的其他序列化格式。只应打开可信来源的 shelf 文件，因为读取值时可能执行其中序列化的数据所指定的操作。

</aside>


`OrderedDict`、`ChainMap`、`Counter` 和 `Shelf` 都可以直接用，也可以通过继承定制。相比之下，`UserDict` 主要是为派生自定义映射准备的基类。

#### 继承 UserDict

当我们尝试扩展示例 3-8 的 `StrKeyDict0`，让写入映射的所有键都以 `str` 存储，就能看出 `collections.UserDict` 的便利。直接继承内置的 `dict` 时，某些优化路径会绕过子类重写的方法，因此还得重写更多方法。使用 `UserDict` 时，可以直接继承这些方法。<sup><a href="#fn-26b6b4eddf">7</a></sup>

`UserDict` 通过组合持有一个名为 `data` 的内部字典，实际条目存放在那里。在 `__setitem__` 这样的特殊方法中，可以把操作委托给 `self.data`，避免再触发自己的方法。这也让 `__contains__` 比示例 3-8 更简单。

示例 3-9 的 `StrKeyDict` 写法更短，功能也更多。它在构造、下标写入或调用 `update()` 时把键转为字符串。这里验证的是这些写入入口，下面还会检查合并运算。

**示例 3-9 · `StrKeyDict` 在插入、更新和查找时把非字符串键转换为字符串**

```python
import collections


class StrKeyDict(collections.UserDict):

    def __missing__(self, key):
        if isinstance(key, str):
            raise KeyError(key)
        return self[str(key)]

    def __contains__(self, key):
        return str(key) in self.data

    def __setitem__(self, key, item):
        self.data[str(key)] = item
```

- `StrKeyDict` 继承 `UserDict`。`__missing__` 与示例 3-8 相同。
- 因为存入的键都是字符串，`__contains__` 只需在 `self.data` 里查转换后的键。
- `__setitem__` 把键转成 `str`，再委托给 `self.data` 写入。

`UserDict` 以 `abc.MutableMapping` 为基类。因此，构成完整映射所需的其他方法，可以从 `UserDict`、`MutableMapping` 或 `Mapping` 继承。后两者虽然是抽象基类，仍提供了有用的具体方法。

- **`MutableMapping.update`** 可以直接调用，`__init__` 也用它加载另一个映射、可迭代的 `(key, value)` 对或关键字实参。它用 `self[key] = value` 添加条目，因此会调用本例的 `__setitem__`。
- **`Mapping.get`** 在示例 3-8 中，为了让 `get` 和 `__getitem__` 的查找结果一致，我们需要自行编写 `get`。示例 3-9 继承 `Mapping.get`，它在 Python 源码里的实现与示例 3-8 一样。


<aside class="fluent-callout" data-kind="note"><strong>更一般的键转换</strong>

Antoine Pitrou 提出的 PEP 455 建议为 `collections` 加入可转换键的字典，并实现了 `TransformDict`。它比 `StrKeyDict` 更通用，也会保留转换前的原键。该提案于 2015 年 5 月被拒绝，原书指向 Raymond Hettinger 当时说明这一决定的消息。作者把 issue 18986 的补丁提取成独立模块，见第二版配套仓库中的 `03-dict-set/transformdict.py`。

</aside>





<aside class="fluent-callout" data-kind="tip"><strong>批量写入需要逐个验证入口</strong>

在 CPython 3.10 中，继承的 `UserDict.__ior__` 直接更新 `self.data`，绕过了示例 3-9 的 `__setitem__`。下面两个入口给同一组键值，实际存储的键类型却不同。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; d = StrKeyDict()</span>
<span class="terminal-input">&gt;&gt;&gt; d.update(&#123;2: &#39;two&#39;&#125;)</span>
<span class="terminal-input">&gt;&gt;&gt; d |= &#123;4: &#39;four&#39;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; list(d)</span>
<span class="terminal-output">[&#39;2&#39;, 4]</span>
<span class="terminal-input">&gt;&gt;&gt; d.get(4)</span>
<span class="terminal-output">&#39;four&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; 4 in d</span>
<span class="terminal-output">False</span></code></pre>


此例的成员检测只查字符串键，所以读值和成员检测也不再一致。如果接口承诺所有入口都归一化键，可以让 `__ior__` 委托给 `self.update(other)` 并返回 `self`，再分别检查构造、单项写入、批量更新和合并。还应规定 `2` 与 `'2'` 指向同一个键时是覆盖还是拒绝。 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1cbe218359-1/">实操 · 为公开入口写契约测试</a> · [CPython 3.10.13 · UserDict](https://github.com/python/cpython/blob/v3.10.13/Lib/collections/__init__.py)

</aside>


Python 提供不可变序列。至于映射，标准库可以提供一种只读的替代方案。下面就来看它。

### 不可变映射

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-284f209bb1-1/">概念 · 字典视图、只读代理与快照</a>

标准库用于存放和更新键值的常见映射类型都是可变的，但有时要防止使用者无意改变映射。提到的 Pingo 等硬件编程库就是一个例子。`board.pins` 表示设备上实际存在的 GPIO 引脚。软件改动这份映射不会改变硬件，只会让映射与实物不一致，因此有必要避免意外更新。

`types` 模块提供包装类 `MappingProxyType`。给它一个映射，就会得到一个只读、动态的 `mappingproxy`。可以通过它看见源映射的更新，但无法通过代理写入。示例 3-10 演示了这一点。

**示例 3-10 · 用 `MappingProxyType` 包装 `dict`，得到只读代理**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from types import MappingProxyType</span>
<span class="terminal-input">&gt;&gt;&gt; d = &#123;1: &#39;A&#39;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; d_proxy = MappingProxyType(d)</span>
<span class="terminal-input">&gt;&gt;&gt; d_proxy</span>
<span class="terminal-output">mappingproxy(&#123;1: &#39;A&#39;&#125;)</span>
<span class="terminal-input">&gt;&gt;&gt; d_proxy[1]</span>
<span class="terminal-output">&#39;A&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; d_proxy[2] = &#39;x&#39;</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">TypeError: &#39;mappingproxy&#39; object does not support item assignment</span>
<span class="terminal-input">&gt;&gt;&gt; d[2] = &#39;B&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; d_proxy</span>
<span class="terminal-output">mappingproxy(&#123;1: &#39;A&#39;, 2: &#39;B&#39;&#125;)</span>
<span class="terminal-input">&gt;&gt;&gt; d_proxy[2]</span>
<span class="terminal-output">&#39;B&#39;</span></code></pre>


通过 `d_proxy` 可以读取 `d` 的条目。在代理上直接赋值会失败。从源映射 `d` 更新后，代理立即反映变化。代理限制映射本身的写入，所引用的列表等可变值仍可通过其他途径修改。

回到硬件编程的例子。具体 `Board` 子类的构造器可把引脚对象填入一个内部映射，再通过公开的 `.pins` 属性暴露它的只读代理。调用方就不会误用该映射添加、移除或替换引脚。接着来看字典视图，借助它可以高效处理 `dict`，省去不必要的数据复制。

### 字典视图

`dict` 实例的 `.keys()`、`.values()` 和 `.items()` 分别返回 `dict_keys`、`dict_values` 和 `dict_items` 实例。这些是字典内部数据结构的只读投影。Python 2 的同名方法会创建列表，重复保存字典已有的数据。动态视图既省去这笔开销，也取代了 Python 2 中另设的迭代器方法 `iterkeys()`、`itervalues()` 和 `iteritems()`。示例 3-11 展示所有字典视图都支持的一些基本操作。

**示例 3-11 · `.values()` 返回字典值的视图**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; d = dict(a=10, b=20, c=30)</span>
<span class="terminal-input">&gt;&gt;&gt; values = d.values()</span>
<span class="terminal-input">&gt;&gt;&gt; values</span>
<span class="terminal-output">dict_values([10, 20, 30])</span>
<span class="terminal-input">&gt;&gt;&gt; len(values)</span>
<span class="terminal-output">3</span>
<span class="terminal-input">&gt;&gt;&gt; list(values)</span>
<span class="terminal-output">[10, 20, 30]</span>
<span class="terminal-input">&gt;&gt;&gt; reversed(values)</span>
<span class="terminal-output">&lt;dict_reversevalueiterator object at 0x10e9e7310&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; values[0]</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">TypeError: &#39;dict_values&#39; object is not subscriptable</span></code></pre>


视图的 `repr` 会显示其内容。可以用 `len` 查询长度，也可以遍历视图或用它创建列表。`reversed` 会返回专用反向迭代器，示例地址会随运行变化。视图不支持按下标获取单个元素。

视图是动态的。源字典更新后，现有视图立即反映变化。继续上例：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; d[&#39;z&#39;] = 99</span>
<span class="terminal-input">&gt;&gt;&gt; d</span>
<span class="terminal-output">&#123;&#39;a&#39;: 10, &#39;b&#39;: 20, &#39;c&#39;: 30, &#39;z&#39;: 99&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; values</span>
<span class="terminal-output">dict_values([10, 20, 30, 99])</span></code></pre>


`dict_keys`、`dict_values` 和 `dict_items` 是内部类，内置命名空间和标准库都没有直接提供这些类名。即使拿到类对象，也不能在 Python 代码中用它从零创建一个视图。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; values_class = type(&#123;&#125;.values())</span>
<span class="terminal-input">&gt;&gt;&gt; v = values_class()</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">TypeError: cannot create &#39;dict_values&#39; instances</span></code></pre>


`dict_values` 是最简单的字典视图，其主要操作是 `__len__`、`__iter__`、`__reversed__`。此外，`dict_keys` 和 `dict_items` 还实现了多项集合操作，几乎和 `frozenset` 一样丰富。介绍集合之后，我们会在进一步讨论这两种视图。接下来先看字典的底层实现会如何影响使用。

### 字典实现带来的实际影响

Python 的 `dict` 利用哈希表高效工作。了解其设计带来的实际影响很重要。

- 键必须可哈希。它们需要提供符合约定的 `__hash__` 和 `__eq__`，见。
- 按键读值通常很快。哈希表从键的哈希码计算初始位置，遇到碰撞时再探查其他位置。平均成本通常不随键数线性增长。大量碰撞或开销较高的自定义 `__hash__`、`__eq__` 都会改变实际成本。
- 在 CPython 3.6 中，保留键的插入顺序是更紧凑的字典内存布局带来的结果。Python 3.7 起，这成为语言保证。
- 紧凑布局减少了空间开销，哈希表本身仍需要额外空间。最紧凑的容器内部结构可以只是一个指向元素的指针数组。<sup><a href="#fn-4e9803fb6b">8</a></sup> 相比之下，哈希表每个条目要记录更多数据，且需要留出空位，才能保持高效。原书举的比例是至少留三分之一的哈希表槽位为空，这是实现策略。
- 作者建议在 `__init__` 里集中为实例设置属性，以利于节省内存。

实例属性通常存放在实例的 `__dict__` 中。<sup><a href="#fn-918cecb3d2">9</a></sup> 自 Python 3.3 实现 PEP 412「共享键字典」以来，CPython 可以在同一类的多个实例间共享属性键表。实例仍保有各自的属性值，可用一个指针数组保存。原书用初始化后再添加属性来说明：当布局不再适合共享时，实例的字典可能转为独立存储。在 Python 3.3 以前，各实例通常各用自己的键表。据 PEP 412，这项优化可使面向对象程序的内存使用减少 10% 至 20%。 [PEP 412](https://peps.python.org/pep-0412/)


<aside class="fluent-callout" data-kind="note"><strong>实现细节</strong>

键共享和扩容条件属于 CPython 实现。首次在 `__init__` 之后新增属性并不必然使实例脱离共享，实际取决于所用版本和字典的存储状态。

</aside>


紧凑布局和共享键的细节相当复杂。可以阅读 fluentpython.com 的配套文章《Internals of sets and dicts》。下面深入了解集合。




## 集合的实现与运算

### 集合论

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1b538125d0-1/">概念 · 集合运算与数据对账</a>

集合在 Python 里存在已久，却还没有充分用起来。`set` 和它的不可变近亲 `frozenset` 对应的早期类型最初随 Python 2.3 的标准库 `sets` 模块提供。内置的 `set` 和 `frozenset` 自 Python 2.4 起可用。<sup><a href="#fn-5c295e2e46">10</a></sup>




<aside class="fluent-callout" data-kind="note"><strong>本书用词</strong>

普通文字「集合」同时指 `set` 和 `frozenset`。专指可变的内置类时，使用等宽字体 `set`。

</aside>


集合由互不重复的对象组成。一个基本用途是去重。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; l = [&#39;spam&#39;, &#39;spam&#39;, &#39;eggs&#39;, &#39;spam&#39;, &#39;bacon&#39;, &#39;eggs&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; set(l)</span>
<span class="terminal-output">&#123;&#39;eggs&#39;, &#39;spam&#39;, &#39;bacon&#39;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; list(set(l))</span>
<span class="terminal-output">[&#39;eggs&#39;, &#39;spam&#39;, &#39;bacon&#39;]</span></code></pre>



<aside class="fluent-callout" data-kind="tip"><strong>保留首次出现的顺序</strong>

集合的显示和迭代顺序没有保证。若去重时还要保留每个元素第一次出现的顺序，可利用普通字典。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; dict.fromkeys(l).keys()</span>
<span class="terminal-output">dict_keys([&#39;spam&#39;, &#39;eggs&#39;, &#39;bacon&#39;])</span>
<span class="terminal-input">&gt;&gt;&gt; list(dict.fromkeys(l).keys())</span>
<span class="terminal-output">[&#39;spam&#39;, &#39;eggs&#39;, &#39;bacon&#39;]</span></code></pre>


</aside>


集合的元素必须可哈希。`set` 本身不可哈希，所以一个集合不能直接含有可变 `set`。而 `frozenset` 可哈希，因此可以把 `frozenset` 作为另一个集合的元素。

集合除了保证元素互不重复，还用中缀运算符实现了多种操作。给定 `a` 和 `b`，`a | b` 取并集，`a & b` 取交集，`a - b` 取差集，`a ^ b` 取对称差。恰当使用集合操作，可以省去循环和条件，让代码更短、更快，也更容易阅读和推理。

假设有一个装了许多邮件地址的大集合 `haystack`，另有一组较少的待查地址 `needles`。要统计待查地址中有多少出现在大集合里，可以借交集写成一行，见示例 3-12。

**示例 3-12 · 用交集统计 `needles` 中有多少项出现在 `haystack`，二者均为集合**

```python
found = len(needles & haystack)
```

如果不用交集运算符，要达到同样的效果，可以写成示例 3-13。

**示例 3-13 · 逐项检查 `needles` 中哪些地址在 `haystack` 中**

```python
found = 0
for n in needles:
    if n in haystack:
        found += 1
```

作者的测试中，示例 3-12 略快于示例 3-13。逐项检查适用于很多输入类型，使用两个集合的交集则要求已有集合。需要时，也可以现场构建集合，如示例 3-14。

**示例 3-14 · 从可迭代对象构建集合，再统计交集的项数**

```python
found = len(set(needles) & set(haystack))

# 另一种写法。
found = len(set(needles).intersection(haystack))
```

构建集合当然会增加开销。若 `needles` 或 `haystack` 已经是集合，示例 3-14 的一些写法仍可能比逐项检查划算。原书报告，在业已准备好适合快速查找的数据结构时，查询一千万项中的一千个目标约需 0.3 毫秒，平均每项约 0.3 微秒。


<aside class="fluent-callout" data-kind="note"><strong>比较时的条件</strong>

输入有重复值时，集合写法统计的是不同的命中值，循环会计入重复出现的待查项。重复对一次性迭代器做 `in` 测试还会消耗它。性能和计数口径都要根据具体数据判断。

</aside>


得益于底层哈希表，成员检测很快。此外，`set` 和 `frozenset` 还提供了丰富的 API，用来创建新集合，或修改现有的 `set`。在讨论这些操作之前，先看一处语法细节。

#### 集合字面量

集合字面量 `{1}`、`{1, 2}` 等与数学记法相同。空集合是个例外，需要写成 `set()`。


<aside class="fluent-callout" data-kind="tip"><strong>空集合怎么写</strong>

`set()` 创建空集合。`{}` 创建空字典，这一点在 Python 3 中没有变化。

</aside>


Python 3 的普通集合使用 `{…}` 形式显示，空集合仍显示为 `set()`。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; s = &#123;1&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; type(s)</span>
<span class="terminal-output">&lt;class &#39;set&#39;&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; s</span>
<span class="terminal-output">&#123;1&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; s.pop()</span>
<span class="terminal-output">1</span>
<span class="terminal-input">&gt;&gt;&gt; s</span>
<span class="terminal-output">set()</span></code></pre>


与调用构造器的 `set([1, 2, 3])` 相比，`{1, 2, 3}` 的字面量语法更易读，通常也更快。调用构造器前要查找 `set`，构建列表，并将列表传进去。对于集合字面量，CPython 可生成专用的 `BUILD_SET` 等指令。<sup><a href="#fn-e53fe20e4d">11</a></sup>

`frozenset` 没有专门的字面量语法，需要调用构造器。Python 3 中它的显示形式也像一次构造调用。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; frozenset(range(10))</span>
<span class="terminal-output">frozenset(&#123;0, 1, 2, 3, 4, 5, 6, 7, 8, 9&#125;)</span></code></pre>


列表推导式的思想同样可以用来构造集合。



#### 集合推导式

集合推导式（set comprehension，简称 setcomp）早在 Python 2.7 就和字典推导式一同提供。示例 3-15 展示它的写法。

**示例 3-15 · 取出 Unicode 名称中含有 `SIGN` 的 Latin-1 字符**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from unicodedata import name</span>
<span class="terminal-input">&gt;&gt;&gt; &#123;chr(i) for i in range(32, 256) if &#39;SIGN&#39; in name(chr(i), &#39;&#39;)&#125;</span>
<span class="terminal-output">&#123;&#39;§&#39;, &#39;=&#39;, &#39;¢&#39;, &#39;#&#39;, &#39;¤&#39;, &#39;&lt;&#39;, &#39;¥&#39;, &#39;µ&#39;, &#39;×&#39;, &#39;$&#39;, &#39;¶&#39;, &#39;£&#39;, &#39;©&#39;, &#39;°&#39;, &#39;+&#39;, &#39;÷&#39;, &#39;±&#39;, &#39;&gt;&#39;, &#39;¬&#39;, &#39;®&#39;, &#39;%&#39;&#125;</span></code></pre>


先从 `unicodedata` 导入 `name` 来获取字符名称。再检查码点 32 至 255 的字符，只把名称中含有 `SIGN` 的字符放入集合。提到字符串哈希加入了盐，因此集合的输出顺序在不同 Python 进程中可能变化。接下来看看集合的运行特点。

### 集合实现带来的实际影响

`set` 和 `frozenset` 都使用哈希表。这带来以下影响。

- 元素必须可哈希，需要满足介绍的 `__hash__` 和 `__eq__` 约定。
- 成员检测通常很高效。即使集合包含数百万个元素，也可以从哈希码计算初始位置，再通过探查找到元素或确认不存在。这个描述依赖哈希分布与槽位状态，不能当作最坏情况下的耗时保证。
- 与只保存元素指针的低层数组相比，集合需要更多内存。对于包含许多元素的数据，逐个扫描这样的数组则会慢得多。
- 元素的迭代顺序可能受插入先后的影响，但没有可靠的顺序保证。如果不相等的两个元素哈希码相同，先插入哪一个可能影响它们的位置。
- 添加元素可能改变已有元素的迭代顺序。哈希表太满会降低效率，扩容时可能把现有元素重新放入新布局，导致相对顺序改变。扩容阈值由具体实现决定。

详情可看 fluentpython.com 上的《Internals of sets and dicts》。下面回顾集合提供的操作。

### 集合运算

图 3-2 概览可变集合和不可变集合的方法。其中许多是为 `&`、`>=` 等运算符提供支持的特殊方法。

表 3-2 列出了 Python 支持的数学集合运算。一些运算符与方法会原地修改目标集合，例如 `&=` 和 `difference_update`。这些操作没有直接对应的数学集合原地更新操作，`frozenset` 也没有实现它们。


<aside class="fluent-callout" data-kind="tip"><strong>运算符与方法的输入要求</strong>

对内置 `set` 与 `frozenset` 而言，表 3-2 的二元运算符通常用于两个集合。具名方法可接受其他可迭代对象。例如，`a.union(b, c, d)` 的 `a` 是集合，`b`、`c`、`d` 只要能迭代并产生可哈希元素即可。要用几个可迭代对象创建并集，也可以写 `{*a, *b, *c, *d}`。这一写法来自 Python 3.5 的 PEP 448。

</aside>


<img src="/images/fluent-python/8be4c3ffe8c4ee0d.webp" alt="图3-2 集合与可变集合彩色类图">

*图 3-2 · `collections.abc.MutableSet` 及其基类。空心三角指向基类。原书用斜体标示抽象类名与抽象方法，略去反向运算符方法。由 `MutableSet` 新增的两个抽象方法是 `add` 和 `discard`，其子类仍需满足继承来的抽象方法。*

**表 3-2 · 集合运算。带更新的方法会原地修改可变集合**

| 集合运算 | Python 写法 | 方法 | 结果 |
| --- | --- | --- | --- |
| 交集 $S\cap Z$ | `s & z` | `s.__and__(z)` | 同时在两边的元素 |
| 交集 | `z & s` | `s.__rand__(z)` | 反向运算符对应的方法 |
| 交集 | | `s.intersection(it, ...)` | 同时出现在 `s` 和各输入中的元素 |
| 原地交集 | `s &= z` | `s.__iand__(z)` | 以交集更新 `s` |
| 原地交集 | | `s.intersection_update(it, ...)` | 只保留同时出现在各输入中的元素 |
| 并集 $S\cup Z$ | <code>s &#124; z</code> | `s.__or__(z)` | 至少出现在一边的元素 |
| 并集 | <code>z &#124; s</code> | `s.__ror__(z)` | 反向运算符对应的方法 |
| 并集 | | `s.union(it, ...)` | 合并 `s` 和所有输入中的元素 |
| 原地并集 | <code>s &#124;= z</code> | `s.__ior__(z)` | 以并集更新 `s` |
| 原地并集 | | `s.update(it, ...)` | 将所有输入元素加入 `s` |
| 差集 $S\setminus Z$ | `s - z` | `s.__sub__(z)` | 在 `s` 中、且不在 `z` 中的元素 |
| 差集 | `z - s` | `s.__rsub__(z)` | 反向运算符对应的方法，结果方向为 `z - s` |
| 差集 | | `s.difference(it, ...)` | 在 `s` 中、且不在任何输入中的元素 |
| 原地差集 | `s -= z` | `s.__isub__(z)` | 以差集更新 `s` |
| 原地差集 | | `s.difference_update(it, ...)` | 从 `s` 删去所有输入包含的元素 |
| 对称差 $S\triangle Z$ | `s ^ z` | `s.__xor__(z)` | 只在其中一边出现的元素 |
| 对称差 | `z ^ s` | `s.__rxor__(z)` | 反向运算符对应的方法 |
| 对称差 | | `s.symmetric_difference(it)` | `s` 与 `set(it)` 的并集减去交集 |
| 原地对称差 | `s ^= z` | `s.__ixor__(z)` | 以对称差更新 `s` |
| 原地对称差 | | `s.symmetric_difference_update(it)` | 以 `s` 和单个可迭代对象的对称差更新 `s` |

对称差的全集在这里限定为 `s | z`，所以结果是 `(s | z) - (s & z)`。原表在一处用「交集的补集」描述它，需要带上这个范围。另有一处把 `symmetric_difference_update()` 写得像能接收多个输入，实际只接收一个。表中的反向方法按二元运算符规则参与分派。直接写 `z - s` 时，会按 Python 的二元运算符分派规则在两个操作数之间选择方法。表 3-3 列出集合谓词，它们的结果都是 `True` 或 `False`。

**表 3-3 · 集合的布尔判定**

| 数学记号 | Python 写法 | 方法 | 含义 |
| --- | --- | --- | --- |
| $S\cap Z=\varnothing$ | | `s.isdisjoint(z)` | 两个集合没有共同元素 |
| $e\in S$ | `e in s` | `s.__contains__(e)` | `e` 是 `s` 的成员 |
| $S\subseteq Z$ | `s <= z` | `s.__le__(z)` | `s` 是 `z` 的子集 |
| $S\subseteq Z$ | | `s.issubset(it)` | `s` 是 `set(it)` 的子集 |
| $S\subsetneq Z$ | `s < z` | `s.__lt__(z)` | `s` 是 `z` 的真子集 |
| $S\supseteq Z$ | `s >= z` | `s.__ge__(z)` | `s` 是 `z` 的超集 |
| $S\supseteq Z$ | | `s.issuperset(it)` | `s` 是 `set(it)` 的超集 |
| $S\supsetneq Z$ | `s > z` | `s.__gt__(z)` | `s` 是 `z` 的真超集 |

除了源于数学集合论的操作，两个内置集合类型还有其他实用方法，如表 3-4 所示。

**表 3-4 · 集合的其他方法**

| 方法 | set | frozenset | 含义 |
| --- | --- | --- | --- |
| `s.add(e)` | 有 | | 把元素 `e` 加入 `s` |
| `s.clear()` | 有 | | 移除所有元素 |
| `s.copy()` | 有 | 有 | 浅拷贝。对于内置 `frozenset`，可直接返回自身 |
| `s.discard(e)` | 有 | | 如果 `e` 存在，就移除它 |
| `s.__iter__()` | 有 | 有 | 返回遍历 `s` 的迭代器 |
| `s.__len__()` | 有 | 有 | 支持 `len(s)` |
| `s.pop()` | 有 | | 移除并返回一个任意元素，空集合抛出 `KeyError` |
| `s.remove(e)` | 有 | | 移除指定元素。缺失时抛出 `KeyError` |

集合功能概览到这里结束。回到留下的话题，看看两种字典视图怎样表现得像 `frozenset`。

## 字典视图与集合运算练习

### 字典视图的集合运算

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-284f209bb1-1/">概念 · 视图与快照</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1b538125d0-1/">实操 · 数据对账</a>

表 3-5 显示，字典的 `.keys()` 和 `.items()` 返回的视图，与 `frozenset` 有不少共同点。

**表 3-5 · `frozenset`、`dict_keys` 与 `dict_items` 的方法**

| 方法 | frozenset | dict_keys | dict_items | 含义 |
| --- | --- | --- | --- | --- |
| `s.__and__(z)` | 有 | 有 | 有 | `s & z`，交集 |
| `s.__rand__(z)` | 有 | 有 | 有 | 反向 `&` |
| `s.__contains__(e)` | 有 | 有 | 有 | `e in s`，成员测试 |
| `s.copy()` | 有 | | | 浅拷贝 |
| `s.difference(it, ...)` | 有 | | | 从 `s` 去掉各输入元素 |
| `s.intersection(it, ...)` | 有 | | | 取 `s` 与各输入的交集 |
| `s.isdisjoint(z)` | 有 | 有 | 有 | 交集为空时返回真 |
| `s.issubset(it)` | 有 | | | 检查 `s` 是否为 `set(it)` 的子集 |
| `s.issuperset(it)` | 有 | | | 检查 `s` 是否为 `set(it)` 的超集 |
| `s.__iter__()` | 有 | 有 | 有 | 返回迭代器 |
| `s.__len__()` | 有 | 有 | 有 | 返回长度 |
| `s.__or__(z)` | 有 | 有 | 有 | <code>s &#124; z</code>，并集 |
| `s.__ror__(z)` | 有 | 有 | 有 | 反向 <code>&#124;</code> |
| `s.__reversed__()` | | 有 | 有 | 取得反向迭代器 |
| `s.__rsub__(z)` | 有 | 有 | 有 | 反向 `-` |
| `s.__sub__(z)` | 有 | 有 | 有 | `s - z`，差集 |
| `s.symmetric_difference(it)` | 有 | | | 取 `s` 与 `set(it)` 的对称差 |
| `s.union(it, ...)` | 有 | | | 取 `s` 与各输入的并集 |
| `s.__xor__(z)` | 有 | 有 | 有 | `s ^ z`，对称差 |
| `s.__rxor__(z)` | 有 | 有 | 有 | 反向 `^` |

尤其值得用的是，`dict_keys` 和 `dict_items` 支持 `&`（交集）、`|`（并集）、`-`（差集）和 `^`（对称差）。用 `&` 很容易找出两个字典共有的键。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; d1 = dict(a=1, b=2, c=3, d=4)</span>
<span class="terminal-input">&gt;&gt;&gt; d2 = dict(b=20, d=40, e=50)</span>
<span class="terminal-input">&gt;&gt;&gt; d1.keys() &amp; d2.keys()</span>
<span class="terminal-output">&#123;&#39;b&#39;, &#39;d&#39;&#125;</span></code></pre>


`&` 返回的是一个 `set`。字典视图还可以直接与集合做运算。键视图和项视图的集合运算符也接受一般的可迭代对象。例如 `d.keys() & ['a', 'b']` 可直接求交集。输出仍是集合。 [Python · 字典视图](https://docs.python.org/3.10/library/stdtypes.html#dictionary-view-objects)


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; s = &#123;&#39;a&#39;, &#39;e&#39;, &#39;i&#39;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; d1.keys() &amp; s</span>
<span class="terminal-output">&#123;&#39;a&#39;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; d1.keys() | s</span>
<span class="terminal-output">&#123;&#39;a&#39;, &#39;c&#39;, &#39;b&#39;, &#39;d&#39;, &#39;i&#39;, &#39;e&#39;&#125;</span></code></pre>



<aside class="fluent-callout" data-kind="note"><strong>项视图的可哈希性</strong>

要把 `dict_items` 视作普通集合来使用，应保证每个 `(key, value)` 都可哈希。值是列表等不可哈希对象时，构造结果集合的过程中可能抛出 `TypeError`。具体取决于运算是否需要把该项加入集合。例如在 CPython 3.10 中，两份 `{'a': []}.items()` 可以比较相等，但其中一份与空集合做并集会抛出 `TypeError`。键视图没有这项前提，因为字典的键本来就可哈希。

</aside>


检查字典内容时，视图上的集合运算可以省去许多循环和条件，让 Python 的底层实现完成这些工作。到这里可以总结本章了。

### 本章小结

字典是 Python 的基石。这些年来，熟悉的 `{k1: v1, k2: v2}` 字面量语法得到了扩展，现在有 `**` 解包、映射模式和字典推导式。

除了基础的 `dict`，标准库还在 `collections` 模块中提供 `defaultdict`、`ChainMap` 和 `Counter` 等专用映射。新的字典实现减弱了使用 `OrderedDict` 的需要，但它仍具有向后兼容的价值和独特行为。例如，两个 `OrderedDict` 用 `==` 比较时会考虑键的顺序。`collections.UserDict` 则是一个容易扩展的自定义映射基类。

`setdefault` 和 `update` 是多数可变映射都会提供的两种有用方法。字典的值是列表等可变对象时，`setdefault` 可以取得或插入该值并直接更新，避免再次查找同一个键。`update` 可以从另一个映射、产生 `(key, value)` 对的可迭代对象，或关键字实参批量插入和覆盖条目。映射构造器也可以借用更新逻辑，从这些输入创建实例。从 Python 3.9 起，字典还能用 `|=` 更新已有字典，用 `|` 从两个字典创建合并结果。

`__missing__` 是一个巧妙的钩子。用 `d[k]` 调用 `__getitem__` 时，可以借它定制查不到键时的处理方式。

`collections.abc` 提供 `Mapping` 和 `MutableMapping` 两个抽象基类，规范映射的接口，也可用于运行时类型检查。`types.MappingProxyType` 可以在映射外面包一层只读界面，防止意外改写。同样，集合有 `Set` 和 `MutableSet` 两个抽象基类。

字典视图是 Python 3 的一项重要改进。Python 2 的 `.keys()`、`.values()` 和 `.items()` 通过创建列表重复存放已有数据，而视图省去了这笔内存开销。`dict_keys` 和 `dict_items` 还能使用 `frozenset` 常见的操作。

### 延伸阅读

Python 标准库文档的「collections — 容器数据类型」提供了多种映射的例子和实用做法。模块源码 `Lib/collections/__init__.py` 很适合想自定义映射或弄清已有实现的人参考。David Beazley 与 Brian K. Jones 合著的《Python Cookbook》第 3 版第 1 章给出了 20 个数据结构用法，其中大多数巧妙地使用了 `dict`。 [标准库 collections](https://docs.python.org/3.10/library/collections.html) · [CPython 3.10.13 源码](https://github.com/python/cpython/blob/v3.10.13/Lib/collections/__init__.py)

Greg Gandenberger 在《Python Dictionaries Are Now Ordered. Keep Using OrderedDict》中主张继续使用 `collections.OrderedDict`。他的理由包括「显式优于隐式」、向后兼容，以及有些工具和库会假定 `dict` 的键顺序不重要。

Guido van Rossum 在 PEP 3106「重新设计 dict.keys()、values() 和 items()」里介绍了 Python 3 的字典视图。他在摘要中说，这个想法来自 Java 的集合框架。 [PEP 3106](https://peps.python.org/pep-3106/)

PyPy 首先实现了 Raymond Hettinger 提议的紧凑字典。团队在《Faster, more memory efficient and more ordered dictionaries on PyPy》中介绍了它，也注明 PHP 7 采用类似布局，并指出可以在 PHP 的新版哈希表实现中看到这一设计。创作者主动注明在先成果总是好事。

Brandon Rhodes 在 PyCon 2017 上演讲《The Dictionary Even Mightier》，这是他那场经典动画演讲《The Mighty Dictionary》的续作，里面甚至用动画演示哈希碰撞。另一个更深入的视频是 Raymond Hettinger 的《Modern Dictionaries》。他说，他最初没能说服 CPython 核心开发者采用紧凑字典，转而找 PyPy 团队，后者采用了方案。这个设计得到更多认可，最后由 INADA Naoki 贡献到 CPython 3.6。想看全部细节，可以读 `Objects/dictobject.c` 中的详细注释和 `Objects/dictnotes.txt`。 [CPython 3.10.13 字典源码](https://github.com/python/cpython/blob/v3.10.13/Objects/dictobject.c) · [字典设计笔记](https://github.com/python/cpython/blob/v3.10.13/Objects/dictnotes.txt)

PEP 218 记录了为什么要把集合加入 Python。该提案获批时，还未采纳专用的集合字面量语法。集合字面量为 Python 3 推出，后来与字典、集合推导式一起移植到 Python 2.7。作者在 PyCon 2019 的演讲《Set Practice: learning from Python’s set types》中，介绍了真实程序里的集合用法、集合的 API 设计，以及一个用位向量实现整数集合的 `uintset`。后者受 Alan Donovan 与 Brian Kernighan 合著的《The Go Programming Language》第 6 章启发。 [PEP 218](https://peps.python.org/pep-0218/)

IEEE 的《Spectrum》刊登过一篇 Hans Peter Luhn 的故事。这位多产的发明家为一种打孔卡片组申请了专利，可以根据手头已有的原料挑选鸡尾酒配方。他的其他发明还有哈希表。文章题为《Hans Peter Luhn and the Birth of the Hashing Algorithm》。

### 作者题外话

#### 语法糖

我的朋友 Geraldo Cohen 曾说，Python「简单而正确」。编程语言的纯粹主义者喜欢把语法视为无足轻重。

> 语法糖会让分号患癌。
>
> ——Alan Perlis

语法是编程语言的用户界面，因此真正在写程序时，它很重要。遇到 Python 之前，我用 Perl 和 PHP 写过一些 Web 程序。它们的映射写法很好用，每次用 Java 或 C 时，我都很怀念这种便利。

好用的映射字面量让配置、表驱动实现、原型和测试数据更容易表达。Go 的设计者从动态语言里学到的经验之一就是这一点。代码里缺少好用的结构化数据表示方式，推动 Java 社区采用了冗长而复杂的 XML。

JSON 曾以「去脂版 XML」为卖点，后来大获成功，在许多场景取代了 XML。简洁的列表和字典语法很适合交换数据。

PHP 和 Ruby 仿照 Perl 的散列语法，用 `=>` 将键和值连起来。JavaScript 和 Python 一样使用 `:`。一个字符已经够清楚，为何要用两个呢？

JSON 起源于 JavaScript，碰巧也与 Python 的部分字面量写法非常接近。常见的差别是 JSON 的 `true`、`false`、`null` 在 Python 中写成 `True`、`False`、`None`。Armin Ronacher 曾发帖说，他喜欢在 Python 全局命名空间里增加这三个 JSON 风格的别名，这样就能把一些 JSON 直接粘进控制台。思路如下。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; true, false, null = True, False, None</span>
<span class="terminal-input">&gt;&gt;&gt; fruit = &#123;</span>
<span class="terminal-input">...     &quot;type&quot;: &quot;banana&quot;,</span>
<span class="terminal-input">...     &quot;avg_weight&quot;: 123.2,</span>
<span class="terminal-input">...     &quot;edible_peel&quot;: false,</span>
<span class="terminal-input">...     &quot;species&quot;: [&quot;acuminata&quot;, &quot;balbisiana&quot;, &quot;paradisiaca&quot;],</span>
<span class="terminal-input">...     &quot;issues&quot;: null,</span>
<span class="terminal-input">... &#125;</span>
<span class="terminal-input">&gt;&gt;&gt; fruit</span>
<span class="terminal-output">&#123;&#39;type&#39;: &#39;banana&#39;, &#39;avg_weight&#39;: 123.2, &#39;edible_peel&#39;: False, &#39;species&#39;: [&#39;acuminata&#39;, &#39;balbisiana&#39;, &#39;paradisiaca&#39;], &#39;issues&#39;: None&#125;</span></code></pre>



<aside class="fluent-callout" data-kind="note"><strong>学习补注</strong>

这段代码演示两种记法有多相近。除了 `true`、`false` 和 `null`，字符串转义也有差异。例如，JSON 的 `"a\/b"` 解码得到 `a/b`。业务代码应使用 `json.loads` 按 JSON 的规则解析输入。

</aside>


如今大家交换数据时常用的语法，很像 Python 的字典和列表。Python 也有了这套好用的写法，还能保留键的插入顺序。简单，正确。

### 本章重点自测

1. 为什么字典字面量容许两次提供同一个键，函数调用却可能抛出 `TypeError`？
2. 给解析媒体记录的映射多加 `title`，为什么仍然匹配？什么时候需要 `**rest`？
3. 两个对象哈希码相同，是否一定是同一个字典键？元组含列表时为什么不能当键？
4. `index.get(word, []).append(location)` 为什么可能漏掉首次出现的词？换用 `setdefault` 后发生了什么？
5. 对缺失键分别执行 `dd.get(k)`、`k in dd` 和 `dd[k]`，哪一步会让 `len(dd)` 增加？
6. 给 `ChainMap(overrides, defaults)` 写入一个只存在于 `defaults` 的键，两个输入字典会怎样变化？
7. 先创建 `d.keys()`、`MappingProxyType(d)` 和 `d.copy()`，再往 `d` 增加一个键。哪些对象会看见新键？如果改动已有键对应的内部列表呢？
8. 待查地址是 `["a", "a", "b"]`，已有地址集合是 `{"a"}`。集合交集和逐项检查分别得到多少命中？
9. 比较两张订单表，怎样找出只存在于其中一边的订单，以及两边都有但金额不同的订单？
10. 示例 3-9 为什么能用 `update()` 归一化键，却不能直接用继承的 `|=` 保证同一结果？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. 字典字面量按顺序覆盖重名键。函数调用的同一个关键字只能绑定一次。
2. 映射模式只要求写出的键存在并匹配。`**rest` 用来收集多出来的键值对。
3. 相同哈希码只意味着可能碰撞，还要看身份或相等比较。元组需要每个元素都可哈希，列表不满足。
4. `get` 返回的默认列表没有存入字典。`setdefault` 在缺键时先将默认列表存入，再返回它供追加。
5. 当工厂可用且生成成功时，只有 `dd[k]` 插入缺失键。`get` 与成员检测都不创建条目。
6. `overrides` 新增该键并成为查找时的优先来源。`defaults` 保留原有值。
7. 键视图和只读代理看见新键。浅拷贝保存独立的顶层条目。通过只读代理和浅拷贝读取该列表，都会看见原地修改。键视图只暴露键。
8. 交集得到 1 个不同地址。逐项检查得到 2 次命中。
9. 用键视图的对称差找单边订单。用交集找共有订单，再比较各键对应的金额。
10. `update()` 通过 `self[key] = value` 走重写的写入入口。`UserDict.__ior__` 在 CPython 3.10 中直接更新内部字典，没有调用该入口。若要保证一致，可以让自定义的 `__ior__` 调用 `self.update(other)`。

</details>


### 脚注

<div class="fluent-footnote" id="fn-030589bedb">

1. 虚拟子类可通过抽象基类的 `.register()` 注册，见「抽象基类的虚拟子类」。通过 Python/C API 实现的类型，也可能通过相应标记位参与映射模式匹配，见 `Py_TPFLAGS_MAPPING`。

</div>

<div class="fluent-footnote" id="fn-b66f1c37d8">

2. Python 术语表称其为 hash value（哈希值）。作者偏好 hash code（哈希码），以免和映射的「键、值」中的「值」混淆。

</div>

<div class="fluent-footnote" id="fn-aa3c2be7f8">

3. 关于安全方面的影响及所采用的方案，可参见 PEP 456「安全且可替换的哈希算法」。

</div>

<div class="fluent-footnote" id="fn-72fbcacfe3">

4. 原脚本来自 Martelli 演讲《Re-learning Python》第 41 张幻灯片。他实际演示了 `dict.setdefault`，与示例 3-5 对应。

</div>

<div class="fluent-footnote" id="fn-ffbd6fd897">

5. 这是把方法当作一等函数使用的例子，详见第 7 章。

</div>

<div class="fluent-footnote" id="fn-d2e2f7fdc2">

6. Pingo.io 是这类库的一个例子，原书记载它已停止活跃开发。

</div>

<div class="fluent-footnote" id="fn-26b6b4eddf">

7. 继承 `dict` 等内置类型的具体陷阱，见「继承内置类型并不简单」。

</div>

<div class="fluent-footnote" id="fn-4e9803fb6b">

8. 元组就是通过数组保存元素引用。

</div>

<div class="fluent-footnote" id="fn-918cecb3d2">

9. 如果类使用 `__slots__` 且实例没有 `__dict__`，字段可采用不同布局。见。

</div>

<div class="fluent-footnote" id="fn-5c295e2e46">

10. 原书把成为内置类型的版本写作 2.6。Python 2.4 的版本说明已介绍这两个内置类型，2.6 弃用了早期的 `sets` 模块。 [Python 2.4 版本说明](https://docs.python.org/3/whatsnew/2.4.html#pep-218-built-in-set-objects)

</div>

<div class="fluent-footnote" id="fn-e53fe20e4d">

11. 原书建议用 `dis.dis('{1}')` 和 `dis.dis('set([1])')` 查看字节码。编译为指令与运行时执行这些指令是两个阶段。函数里的集合字面量可以多次求值，每次产生集合。

</div>

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-da6bfa8260-1/">第 4 章 Unicode 文本与字节</a>
