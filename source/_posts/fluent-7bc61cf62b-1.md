---
title: 第 13 章 接口、协议和抽象基类
date: '2026-12-01 08:16:00'
description: Python 学习笔记，第 13 章 接口、协议和抽象基类。
cover: /images/covers/fluent-7bc61cf62b-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 7b415d438db9ed23
obsidian_day: '2026-12-01'
obsidian_order: 17
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>狗仔包（第九世代）</li><li>麻花犬（第九世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-82cd79100c-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ea4f2faee3-1/">下一章</a>

## 静态检查、运行时检查与协议分类

### 本章重点线索

- 先看类型检查的两个维度：执行时机，以及依据名字还是结构。
- 从只实现 `__getitem__` 的类观察迭代和成员检查怎样回退。
- 跟着抽奖箱案例区分实际继承、虚拟注册、结构判断。
- 用最窄的静态协议描述调用方需要的能力，验证运行时协议检查的边界。
- 通过 `double`、`complex()` 和随机抽取练习把接口契约落实到代码和测试。

> 针对接口编程，将实现细节留在接口之后。<br>
> ——Gamma、Helm、Johnson、Vlissides，《Design Patterns》导言

理解 Python 的一个类型，首先看它公开的接口。不同语言定义和使用接口的方式不同；现代 Python 同时提供四种可搭配的做法。

### 类型检查地图

<img src="/images/fluent-python/29703e9e640999b6.webp" alt="图13-1 类型检查地图">

*图 13-1 · 上方是运行时，下方是静态检查；左侧以结构或可做的操作为依据，右侧以显式类型关系为依据。ABC 也可以通过子类钩子做结构判断，四象限是帮助学习的划分。*

| 做法 | 判断的依据 | 何时判断 |
| --- | --- | --- |
| 鸭子类型 | 对象能否完成当地需要的操作 | 执行时直接尝试 |
| 鹅类型 | `isinstance()`、`issubclass()` 与 ABC 的约定 | 执行时显式检查 |
| 静态鸭子类型 | 是否满足 `typing.Protocol` 声明的成员签名 | 静态工具分析 |
| 静态名义类型 | 标注与明确的类型关系是否兼容 | 静态工具分析 |

鸭子类型从 Python 早期就存在。ABC 自 2.6 起支持运行时接口检查，3.5 的 PEP 484 引入标准类型提示，3.8 的 PEP 544 增加 `Protocol`。Go 使静态结构接口广为人知。原书用两个维度定位四种做法。纵向区分运行时与静态检查，横向区分按结构与按类型名称判断，四种做法可以互补。本章重点是动态协议、鹅类型和静态协议；传统名义标注在第 8、15 章更详尽。 [PEP 3119](https://peps.python.org/pep-3119/) · [PEP 544](https://peps.python.org/pep-0544/)

原书接下来分四部分讲。先比较动态与静态结构协议，再看怎样保留鸭子类型的灵活性并尽早发现错误。随后通过多个例子讲 ABC 的运行时检查。这一节篇幅最长，因为鸭子类型、静态鸭子类型和静态类型在其他章还有更多内容。最后讨论 `typing.Protocol` 的使用、实现和设计，以及何时可以在运行时检查它。

### 本章有哪些新增内容

初版对应的是第 11 章，本版扩展约 24%。新增类型检查地图、两种协议的对比、静态协议整节，初版已经讲过防御式编程，本版更新内容并单列小节来突出它。集合类图加入 Python 3.6 的 `Collection`。作者不再只推荐 `numbers` ABC，而用数值协议说明怎样兼顾静态与运行时使用。

### 两种协议

HTTP 等网络协议规定客户端能向服务器发出哪些请求，例如 `GET`、`PUT` 和 `HEAD`。面向对象里的协议描述一个对象为完成某种角色而应提供的操作。第 1 章的 `FrenchDeck` 演示了序列协议。一些动态协议可以按实际用途只实现其中一部分。

**示例 13-1 · 只实现 __getitem__ 的部分序列协议**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; class Vowels:</span>
<span class="terminal-input">...     def __getitem__(self, i):</span>
<span class="terminal-input">...         return &#39;AEIOU&#39;[i]</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; v = Vowels()</span>
<span class="terminal-input">&gt;&gt;&gt; v[0]</span>
<span class="terminal-output">&#39;A&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; v[-1]</span>
<span class="terminal-output">&#39;U&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; for c in v: print(c)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">A</span>
<span class="terminal-output">E</span>
<span class="terminal-output">I</span>
<span class="terminal-output">O</span>
<span class="terminal-output">U</span>
<span class="terminal-input">&gt;&gt;&gt; &#39;E&#39; in v</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; &#39;Z&#39; in v</span>
<span class="terminal-output">False</span></code></pre>


`Vowels` 把下标和切片转发给字符串。即使没有 `__iter__`，也能通过后备机制迭代，并支持用 `in` 查找元素。它没有提供 `__len__`，所以调用 `len(v)` 会失败。

原书还引述 CPython C API 的 `PySequence_Check(o)`。对提供 `__getitem__` 的 Python 类实例，除 `dict` 的子类实例外，这个接口通常返回 1。这个判定无法看出该类接受何种下标，也不保证它能完成所有序列操作。[Python/C API · 序列协议](https://docs.python.org/3.10/c-api/sequence.html#c.PySequence_Check)

网络协议如 HTTP 规定客户端可发出 `GET`、`PUT`、`HEAD` 等请求。这里关心的是对象协议，它规定对象承担一种角色时要提供的操作。作者区分两种协议。**动态协议**是约定好的操作与语义，常以文档描述，运行中的代码只调用它需要的部分。**静态协议**用 `typing.Protocol` 在源码中声明成员，工具会检查要求是否全部满足。两者都允许实现方无需声明继承关系。Python 也可以用 ABC 在代码中声明接口并供运行时查询。

## 鸭子类型与最小可用接口

### 编写鸭子类型的代码

#### Python 与序列

<img src="/images/fluent-python/95eaa6ed57908872.webp" alt="图13-2 序列的抽象接口">

*图 13-2 · Sequence 经 Collection 获得容器、可迭代与长度接口。箭头指向父接口。Python 3.6 之前没有 Collection。原图选取相关分支，Python 3.10 的 Sequence 也继承 Reversible。*

底层解释器早有序列行为，并不靠 `Sequence` ABC 才能运行。ABC 列出完整接口，并给部分操作提供默认实现。真实的 `Sequence` 子类须实现 `__getitem__` 和 `__len__`，可以继承 `__contains__`、`__iter__`、`__reversed__`、`index`、`count`。 `Collection` 的三个基础要求是 `__contains__`、`__iter__`、`__len__`，由 `Container`、`Iterable`、`Sized` 表达。

只有 `__getitem__` 的 `Vowels` 仍可迭代。解释器尝试从 0 起用连续整数取项，直到抛出 `IndexError`。若没有 `__contains__`，`in` 也可利用迭代扫描。下一段纸牌还提供了长度。

**示例 13-2 · FrenchDeck 的序列接口**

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

纸牌类已有下标和长度，也可以与 `random.choice()` 等只需要相应操作的函数配合。CPython 的迭代和成员检查回退由解释器实现。`Sequence` 源码里的默认 `__iter__`、`__contains__` 则用 Python 代码实现了类似行为。这个纸牌类仍缺少原地写入。

#### 猴子补丁 · 在运行时实现协议

猴子补丁在程序运行时修改现有模块、类或函数。以 gevent 调整部分标准库行为来支持轻量并发为例。这种写法不要求调用方引入线程或使用 `async`、`await`。作者早先给 `FrenchDeck` 写过专用洗牌方法，后来想到可以直接复用 `random.shuffle()`。这个标准库函数会在原序列中交换元素。下面保留原书记录的一次输出，每次运行的排列可以不同。


<pre class="fluent-terminal"><code><span class="terminal-output">&gt;&gt;&gt; from random import shuffle</span>
<span class="terminal-output">&gt;&gt;&gt; l = list(range(10))</span>
<span class="terminal-output">&gt;&gt;&gt; shuffle(l)</span>
<span class="terminal-output">&gt;&gt;&gt; l</span>
<span class="terminal-output">[5, 2, 9, 7, 8, 3, 1, 4, 0, 6]</span></code></pre>


**示例 13-3 · FrenchDeck 无法直接洗牌**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from random import shuffle</span>
<span class="terminal-input">&gt;&gt;&gt; from frenchdeck import FrenchDeck</span>
<span class="terminal-input">&gt;&gt;&gt; deck = FrenchDeck()</span>
<span class="terminal-input">&gt;&gt;&gt; shuffle(deck)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">TypeError: &#39;FrenchDeck&#39; object does not support item assignment</span></code></pre>


错误源于 `shuffle` 需要下标写入，原类没有 `__setitem__`。外部函数可以把赋值转到内部的 `_cards` 列表，再将自身绑定成类的特殊方法。

**示例 13-4 · 给 FrenchDeck 动态加入下标赋值**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def set_card(deck, position, card):</span>
<span class="terminal-input">...     deck._cards[position] = card</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; FrenchDeck.__setitem__ = set_card</span>
<span class="terminal-input">&gt;&gt;&gt; original_cards = set(deck)</span>
<span class="terminal-input">&gt;&gt;&gt; shuffle(deck)</span>
<span class="terminal-input">&gt;&gt;&gt; len(deck)</span>
<span class="terminal-output">52</span>
<span class="terminal-input">&gt;&gt;&gt; set(deck) == original_cards</span>
<span class="terminal-output">True</span></code></pre>


函数绑定到类的 `__setitem__` 后，已有实例也会在下标赋值时找到它。作者把三个形参叫作 `deck`、`position`、`card`，用来说明方法从普通函数开始，形参名字不构成特殊方法的调用协议。若写入源文件，他建议沿用语言参考里的 `self`、`key` 和 `value`。这个补丁依赖 `_cards` 的名字和它可以原地修改的事实。多个补丁修改同一方法时还可能冲突。

上面的断言让读者可以核对洗牌没有增删牌。原书还用 `deck[:5]` 显示一次随机结果，记录如下。


<pre class="fluent-terminal"><code><span class="terminal-output">&gt;&gt;&gt; deck[:5]</span>
<span class="terminal-output">[Card(rank=&#39;3&#39;, suit=&#39;hearts&#39;), Card(rank=&#39;4&#39;, suit=&#39;diamonds&#39;), Card(rank=&#39;4&#39;, suit=&#39;clubs&#39;), Card(rank=&#39;7&#39;, suit=&#39;hearts&#39;), Card(rank=&#39;9&#39;, suit=&#39;spades&#39;)]</span></code></pre>


#### 防御式编程与尽早失败

防御式编程像防御性驾驶，凡是可能出错的地方，都给调用方失误留有余地。许多错误即使用静态类型语言也要到运行时才会暴露，这也是书中脚注强调自动化测试的缘由。在 API 入口拒绝无效输入，常能把错误定位到更准确的调用位置。若要做一份本地列表，可以构造 `list(iterable)`，支持生成器等输入，并让无法迭代的值立即失败。若只需要遍历，及早调用 `iter(obj)`。若工作依赖已知长度，就把这个需求写进契约，并在需要时用 `len()` 检查。 `list()` 会消费整个输入；可能无限或太大时不适合盲目预加载。原地修改则需要写入能力，可按接口设计用 `MutableSequence` 检查或靠明确协议与测试。标注可提早抓到部分错误，但 `Any` 和外部实际输入仍要依赖运行时处理。

以本章稍后的 `LottoBlower` 为例，构造器立即建立内部列表。如果参数不可迭代，异常在调用构造器时出现，调用位置仍在回溯中。若直接存入无效参数，问题可能拖到 `pick()` 等其他方法使用它时才暴露。作者认为，为公共 API 定制错误信息可能有价值，内部代码通常可以保留异常原文。

```python
def __init__(self, iterable):
    self._balls = list(iterable)
```


<aside class="fluent-callout" data-kind="tip"><strong>实操 · 先检查能否迭代，再按需取值</strong>

`iter(source)` 可以及早发现源对象不可迭代。若将它写在含 `yield` 的函数体中，调用函数时还没有执行这条语句。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-4ba8e1ad25-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E5%9C%A8%E6%B6%88%E8%B4%B9%E4%B9%8B%E5%89%8D%E6%A3%80%E6%9F%A5%E8%BF%AD%E4%BB%A3%E8%83%BD%E5%8A%9B">订单导入实操</a>，对照两个版本的异常时机。

</aside>


原书用类似 `namedtuple` 的字段名接口举例。字段可由空格、逗号分隔的字符串提供，也可来自名字的可迭代对象。

**示例 13-5 · 按鸭子类型接收字段名**

```python
try:
    field_names = field_names.replace(',', ' ').split()
except AttributeError:
    pass
field_names = tuple(field_names)
if not all(s.isidentifier() for s in field_names):
    raise ValueError('field_names must all be valid identifiers')
```

先尝试字符串的 `replace()`、`split()`，遇到 `AttributeError` 再按已经可迭代的字段处理。这体现 EAFP（先尝试，再处理失败）。随后转成元组并检查标识符。真实接口还可能要验证关键字、重复字段等约束。捕获范围应尽量窄，避免吞掉方法实现内部不相关的异常。

原书引用的 typeshed 签名把字段实参标为 `field_names: Union[str, Iterable[str]]`。这能表达两种输入形态，字段内容是否符合分隔规则、每个值是否为有效标识符，仍由函数在运行时验证。示例将解析结果转成元组，既能及早拒绝不可迭代的参数，又能在接收可变输入时保存一份不会被误改的名字序列。

## 抽象基类与鹅类型

### 鹅类型

> 抽象类表示一个接口。<br>
> ——Bjarne Stroustrup

Python 没有单独的 `interface` 关键字。ABC 用类声明接口，可用于静态标注和运行时类型检查。实际继承之外，ABC 还可以识别虚拟子类。

#### 水禽与 ABC · Alex Martelli

在 OSCON 2013，作者向 Alex Martelli 和 Anna Ravenscroft 展示了本笔记的第一份提纲。两人鼓励他向 O’Reilly 投稿，并在后来细致审阅书稿。下面的短文由 Martelli 撰写。

Martelli 在 Wikipedia 上被列为推广「鸭子类型」这一说法的人之一。它关注对象能否满足当前用途要求的方法名、签名和语义。完全按类型身份判断，例如写成 `type(foo) is bar`，连一般的子类都无法接受。水禽分类的比喻则从可观察行为出发。分类史中，外观相似未必来自近缘；不同物种也可能在类似环境演化出同样特征。程序里同样有偶然相似：画家、枪手与抽奖器都可以有名叫 `draw()` 的方法，签名也可能一样，业务含义却完全不同。仅查名字或签名不能证明这些对象可以互换。共同接口还要求语义一致。

传统的表型分类关注外形、行为等可观察的特征。支序分类则重视由共同祖先传下来的特征。例如，曾被分别归入近鹅或近鸭类群的两组水禽，如今可按共同祖先归入同一亚科。原书还举了白翅木鸭，它虽然外形与行为和疣鼻栖鸭相似，却经分析被移出相应的亚科。要讨论肉质或风味，直接观察到的特征可能更有用。若关心不同物种对同一种疾病的易感性，亲缘关系可能更重要。

借这个不完全的类比，Martelli 提出「鹅类型」来补充鸭子类型。若需要显式检查，可用 `isinstance(obj, cls)`，其中 `cls` 是以 `abc.ABCMeta` 为元类的抽象基类。ABC 可以让实现方明确声明自己遵循哪种接口。 `register()` 还能接入已经存在的类，实现方不必认识该 ABC，也不能因此获得实现。 `Sized` 一类简单 ABC 可自行识别带有 `__len__` 的类。实现必须由开发者保证签名和语义正确。Martelli 建议优先利用标准库中的通用 ABC，他也援引 Scott Meyers 关于非叶子类应为抽象类的看法。虚拟注册让使用方可以补上旧类的接口承诺，减少必须继承带来的耦合。自己新增 ABC 或元类的必要性，主要出现在需要供大量独立团队扩展的框架。

原书用 `Struggle` 展示 `Sized` 如何识别已有的 `__len__`。这种检查主要识别方法，真正调用 `len()` 还要求它返回一个非负整数。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; class Struggle:</span>
<span class="terminal-input">...     def __len__(self): return 23</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; from collections import abc</span>
<span class="terminal-input">&gt;&gt;&gt; isinstance(Struggle(), abc.Sized)</span>
<span class="terminal-output">True</span></code></pre>


若原纸牌类确有序列语义，可以 `Sequence.register(FrenchDeck)`。与严格比较具体类相比，这保留更多替换空间。运行时检查适合边界和插件约定；一连串按类型分支的业务代码通常还能通过分派、多态或实际需要的操作简化。

Martelli 在审阅邮件中举的例子是「序列」和「精确数值」这样的通用概念。他认为，大部分读者正确使用已有 ABC，就能获得绝大多数收益。原书建议把 ABC 用来描述足够通用的接口。例如框架可明确要求插件实现某项操作。多个实现各自提供行为时，业务代码通常可以直接调用相同方法，由 Python 分派到具体实现。

#### 继承一个 ABC

**示例 13-6 · 继承 MutableSequence 的 FrenchDeck2**

```python
from collections import namedtuple, abc

Card = namedtuple('Card', ['rank', 'suit'])

class FrenchDeck2(abc.MutableSequence):
    ranks = [str(n) for n in range(2, 11)] + list('JQKA')
    suits = 'spades diamonds clubs hearts'.split()

    def __init__(self):
        self._cards = [Card(rank, suit) for suit in self.suits
                                        for rank in self.ranks]

    def __len__(self):
        return len(self._cards)

    def __getitem__(self, position):
        return self._cards[position]

    def __setitem__(self, position, value):
        self._cards[position] = value

    def __delitem__(self, position):
        del self._cards[position]

    def insert(self, position, value):
        self._cards.insert(position, value)
```

<img src="/images/fluent-python/7e0d64889a35899d.webp" alt="图13-3 可变序列的继承关系">

*图 13-3 · MutableSequence 扩展 Sequence，再经 Collection 连接三个基础集合接口。原图省略 Reversible 分支。*

完整的可变序列要实现 `__getitem__`、`__len__`、`__setitem__`、`__delitem__`、`insert`。ABC 提供 `append`、`reverse`、`extend`、`pop`、`remove`、`__iadd__` 等通用实现。抽象方法没补齐时，类定义一般可加载，尝试实例化才抛 `TypeError`。通过组合列表可更直接地实现某些方法。性能上也可覆盖默认实现，例如基于不断取下标的迭代器遇到下标昂贵的底层结构，总代价可能增加。

这些继承来的实现用的是类的公开操作，所以不依赖纸牌存放在 `_cards` 还是其他结构中。如果序列有额外约束，也可以在不改变公开语义的前提下优化默认算法。例如始终按相同排序规则保存的序列，可以用 `bisect` 实现基于二分查找的成员检测。

#### 标准库中的 ABC

`collections.abc` 给序列、映射和集合提供接口。旧版从 `collections` 导入一些 ABC 的方式已不适用于 Python 3.10。其他模块也有抽象类，例如 `io` 的文件接口和 `numbers` 的数值塔。CPython 3.4 起为减少加载开销，将集合 ABC 的实现放在 `Lib/_collections_abc.py`。单独的 `abc` 模块提供用来定义新抽象基类的 `ABC`。

标准库有两个相关模块。`abc` 提供定义抽象基类用的 `ABC` 和 `abstractmethod`。`collections.abc` 则提供现成的集合接口。在 CPython 中，集合 ABC 的大部分实现位于 `Lib/_collections_abc.py`。

<img src="/images/fluent-python/29a626b717c5be91.webp" alt="图13-4 集合抽象基类总览">

*图 13-4 · 原图的 17 个 ABC 按角色重排，具体继承关系见下表。*

| 角色 | 原图关系（子类 → 直接父接口，限原图范围） |
| --- | --- |
| 单项能力 | `Iterator → Iterable`； `Callable`、`Hashable` 单列 |
| 一般集合 | `Collection → Iterable, Container, Sized` |
| 容器类别 | `Sequence, Mapping, Set → Collection` |
| 可变版本 | `MutableSequence → Sequence`；`MutableMapping → Mapping`；`MutableSet → Set` |
| 映射视图 | `MappingView → Sized`；`KeysView, ItemsView → MappingView, Set`；`ValuesView → MappingView` |

`Collection` 表示可迭代、可查成员并可取长度。`items()`、`keys()` 和 `values()` 分别对应键值对、键和值的视图接口。前两种视图还支持集合操作。`Iterator` 又继承 `Iterable`，第 17 章会解释迭代器为何本身也能参与迭代。`Callable` 和 `Hashable` 描述的是行为，与对象是否为集合无关。检测对象能否调用时，可用 `callable(obj)`。有关上下文管理器和异步生成器等 ABC，后续章节各自讨论。


<aside class="fluent-callout" data-kind="warning"><strong>ABC 判定与实际操作可能给出不同结果</strong>

元组有 `__hash__`，所以含列表的元组仍可能通过 `Hashable` 检查，但调用 `hash()` 时会因为列表不可哈希而失败。审阅者 Jürgen Gmach 提醒，直接调用 `hash(obj)` 才能验证这次实际操作。反过来，`Vowels` 可以通过下标回退参与迭代，却不会因此通过 `Iterable` 的结构检查。要确认解释器能否取得迭代器，直接调用 `iter(obj)`。[Python 标准库 · collections.abc](https://docs.python.org/3.10/library/collections.abc.html#collections.abc.Iterable)

</aside>


#### 定义和使用 ABC

初版提醒读者，抽象基类、描述符和元类常用来构建框架。新增抽象类时，要考虑它会给实现者增加多少约束。现在 ABC 也可用于类型标注。函数若只需要一种接口，用 ABC 标注参数可以让调用方传入更多实现。

设想网站或移动应用要随机展示库存中的广告，每次取走一条，全部取完后才开始下一轮。广告管理框架 ADAM 允许用户提供自己的抽取组件，例如客户需要审计随机抽取过程时。作者在脚注里开了个玩笑，也许广告商希望自带一个早已安排好结果的抽取器。作者用抽奖箱命名这个接口。`Tombola` 是一种意大利宾果游戏的名字，也指摇匀号码的容器。

前两个方法是抽象的，由实现方提供。后两个有默认实现，可以直接继承或由子类覆盖。

| 方法 | 契约 |
| --- | --- |
| `load(iterable)` | 加入可迭代对象提供的元素。 |
| `pick()` | 随机移除并返回一个元素，空容器抛 `LookupError`。 |
| `loaded()` | 返回是否至少还有一个元素。 |
| `inspect()` | 以元组返回现有元素。保留各元素及其出现次数，顺序可以变化。 |

<img src="/images/fluent-python/a0ed0843285289eb.webp" alt="图13-5 抽奖箱接口">

*图 13-5 · 两条实线表示继承，一条虚线表示虚拟注册。图中沿用原书的 LotteryBlower，示例 13-10 的类名拼作 LottoBlower。*

**示例 13-7 · tombola.py，两个抽象方法和两个具体方法**

```python
import abc

class Tombola(abc.ABC):

    @abc.abstractmethod
    def load(self, iterable):
        """Add items from an iterable."""

    @abc.abstractmethod
    def pick(self):
        """Remove item at random, returning it.

          This method should raise `LookupError` when the instance is empty.
          """

    def loaded(self):
        """Return `True` if there's at least 1 item, `False` otherwise."""
        return bool(self.inspect())

    def inspect(self):
        """Return a sorted tuple with the items currently inside."""
        items = []
        while True:
            try:
                items.append(self.pick())
            except LookupError:
                break
        self.load(items)
        return tuple(items)
```

默认的 `inspect` 反复调用 `pick`，收集结果，在耗尽时用 `load` 恢复元素。默认方法只依赖接口，所以它能用于不同的存储结构。每次查看都抽空再回装，内部顺序可能改变，线程可能看到中间状态，回装也可能失败。`loaded()` 看似只有一行，也会先执行完整的 `inspect()`，构造元组后才判断真值。知道实际存储方式的子类可以覆盖这两个方法。


<aside class="fluent-callout" data-kind="note"><strong>代码文档字符串中的 sorted</strong>

原书的 `inspect` 文档字符串写了 *sorted*，实现实际只调用 `tuple(items)`，其他实现也没有排序。按该节的接口描述约定保留内容和出现次数，顺序不限。重复元素被视为不同装入项。需要按广告 ID 去重时，须另行约定边界。

</aside>


<img src="/images/fluent-python/2b06f610055d25de.webp" alt="图13-6 查找异常的共同父类">

*图 13-6 · 从异常层次摘出本例需要的分支。IndexError 与 KeyError 都可以通过捕获 LookupError 接住。*


<details class="fluent-callout" data-kind="info"><summary>展开原图展示的其他异常分支</summary>

- `BaseException` 的图中直接子类还有 `SystemExit`、`KeyboardInterrupt`、`GeneratorExit`。
- `Exception` 的其他图中子类包括 `StopIteration`、`ArithmeticError`、`AssertionError`、`AttributeError`、`BufferError`、`EOFError`、`ImportError`、`MemoryError`。
- `ArithmeticError` 下列出 `FloatingPointError`、`OverflowError`、`ZeroDivisionError`。完整层次见 [Python 3.10 内置异常](https://docs.python.org/3.10/library/exceptions.html#exception-hierarchy)。

</details>


抽取空容器时抛 `LookupError`，是写进 `pick()` 文档字符串的行为约定。列表索引越界抛 `IndexError`，映射找不到键抛 `KeyError`。两者都可被 `except LookupError` 捕获，所以实现者可以在耗尽时使用其中一个，或抛 `LookupError` 及自己的子类。如果取元素时还有其他查找操作，要区分内部查找失败和容器真正耗尽，避免默认 `inspect()` 提前停止。

**示例 13-8 · 少写 load 的真实子类无法实例化**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from tombola import Tombola</span>
<span class="terminal-input">&gt;&gt;&gt; class Fake(Tombola):</span>
<span class="terminal-input">...     def pick(self):</span>
<span class="terminal-input">...         return 13</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; Fake</span>
<span class="terminal-output">&lt;class &#39;__main__.Fake&#39;&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; f = Fake()</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">TypeError: Can&#39;t instantiate abstract class Fake with abstract method load</span></code></pre>


类本身已经定义成功，实例化才检查尚未实现的抽象方法。这次检查只能确认抽象标记是否仍在，方法的参数、返回值与抽奖规则还要靠静态检查或测试。见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-cad34d9d17-1/">用插件实验验证 ABC 的实际保证</a>。

脚注 10 追溯了抽象方法的惯例。引入 ABC 之前，可以在应由子类实现的方法中抛出 `NotImplementedError`。Smalltalk-80 的对应习惯是在方法里发送 `subclassResponsibility` 消息，由祖先实现报告子类应当覆盖该方法。Python 的 ABC 把一部分检查提前到了真实子类的实例化阶段。

#### ABC 的语法细节

继承 `abc.ABC` 或一个已有 ABC，就能定义自己的抽象基类。也可以用 `ABCMeta` 直接指定元类。抽象方法可以只有文档字符串，也可以带实现。在 Python 尚无 ABC 时，往往在基类方法中抛 `NotImplementedError`。Smalltalk-80 也有相近惯例，用 `subclassResponsibility` 报告子类遗漏了应覆盖的消息处理方法。后者仍需要由具体子类提供覆盖方法，覆盖方法可以通过 `super()` 调用抽象方法的实现。抽象类方法要把 `@abstractmethod` 放在最内层，也就是紧邻 `def`。抽象静态方法和抽象属性同理。Python 3.3 起，旧装饰器 `abstractclassmethod`、`abstractstaticmethod`、`abstractproperty` 已弃用。[Python 标准库 · abc](https://docs.python.org/3.10/library/abc.html#abc.abstractmethod)

```python
from abc import ABC, abstractmethod


class MyABC(ABC):
    @classmethod
    @abstractmethod
    def make(cls):
        """Create an instance."""
```

#### 继承 ABC 并提供具体实现

**示例 13-9 · bingo.py，直接继承 Tombola 的 BingoCage**

```python
import random

from tombola import Tombola


class BingoCage(Tombola):

    def __init__(self, items):
        self._randomizer = random.SystemRandom()
        self._items = []
        self.load(items)

    def load(self, items):
        self._items.extend(items)
        self._randomizer.shuffle(self._items)

    def pick(self):
        try:
            return self._items.pop()
        except IndexError:
            raise LookupError('pick from empty BingoCage')

    def __call__(self):
        self.pick()
```

`BingoCage` 用 `SystemRandom` 使用操作系统的随机源。每一批元素装入后洗牌，再逐个从末端取出。基类的 `inspect` 和 `loaded` 可直接调用。这里的 `__call__` 依原书清单消费一项并返回 `None`，第 7 章版本显式返回抽出的元素。实验时可同时观察返回值和余量。

**示例 13-10 · lotto.py，覆盖两个具体方法的 LottoBlower**

```python
import random

from tombola import Tombola


class LottoBlower(Tombola):

    def __init__(self, iterable):
        self._balls = list(iterable)

    def load(self, iterable):
        self._balls.extend(iterable)

    def pick(self):
        try:
            position = random.randrange(len(self._balls))
        except ValueError:
            raise LookupError('pick from empty LottoBlower')
        return self._balls.pop(position)

    def loaded(self):
        return bool(self._balls)

    def inspect(self):
        return tuple(self._balls)
```

构造器用 `list(iterable)` 取得自有列表，接收生成器等可迭代对象。传入列表时，这会复制列表容器，后来抽取不会移除调用方列表里的元素。元素对象本身仍然共享。

每次抽取时才随机生成索引，取走该位置的元素。中间位置的 `pop` 通常要搬动后续元素。空列表会使 `random.randrange(0)` 抛 `ValueError`，这里转换为接口约定的 `LookupError`。覆盖后的 `loaded()` 直接判断列表是否为空，`inspect()` 则把元素引用复制到元组，不需要抽取和回装。

#### ABC 的虚拟子类

已有的类只要符合接口，就可以注册为虚拟子类。注册成功后，`issubclass(实现类, ABC)`、`isinstance(实例, ABC)` 都可以得到 `True`。注册不会把 ABC 放入方法解析顺序，也不会提供抽象方法或默认方法。注册者负责验证完整接口和业务语义。

**示例 13-11 · tombolist.py，注册为 Tombola 虚拟子类的 TomboList**

```python
from random import randrange

from tombola import Tombola

@Tombola.register
class TomboList(list):

    def pick(self):
        if self:
            position = randrange(len(self))
            return self.pop(position)
        else:
            raise LookupError('pop from empty TomboList')

    load = list.extend

    def loaded(self):
        return bool(self)

    def inspect(self):
        return tuple(self)

# Tombola.register(TomboList)
```

`load = list.extend` 直接给已有方法另取一个名字。其余方法也由类本身自行实现。装饰器形式从 Python 3.3 起可用，因为 `register` 返回注册的类。普通调用 `Tombola.register(TomboList)` 效果相同。

原书脚注解释了为什么 `loaded()` 不能照搬 `load` 的别名写法。`list` 没有 `__bool__`，真值判断会改用 `__len__`，空列表在布尔上下文中为假。因而 `loaded()` 直接返回 `bool(self)`。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from tombola import Tombola</span>
<span class="terminal-input">&gt;&gt;&gt; from tombolist import TomboList</span>
<span class="terminal-input">&gt;&gt;&gt; issubclass(TomboList, Tombola)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; t = TomboList(range(100))</span>
<span class="terminal-input">&gt;&gt;&gt; isinstance(t, Tombola)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; TomboList.__mro__</span>
<span class="terminal-output">(&lt;class &#39;tombolist.TomboList&#39;&gt;, &lt;class &#39;list&#39;&gt;, &lt;class &#39;object&#39;&gt;)</span></code></pre>


<img src="/images/fluent-python/2f568101bba80bd0.webp" alt="图13-7 虚拟注册与实际继承">

*图 13-7 · 实线表示继承，虚线表示虚拟注册。TomboList 继承 list，经它被识别为 MutableSequence，同时单独注册到 Tombola。*

检查一个对象是不是抽奖箱和查找它的 `pick` 方法，走的是两条路径。前者查询 ABC 关系，后者沿对象及其真实继承链查找属性。去掉示例中的 `loaded` 后，虚拟检查仍可通过，`TomboList().loaded()` 却会失败。


<aside class="fluent-callout" data-kind="tip"><strong>工程实操 · 给三种实现共用一套测试</strong>

直接继承和虚拟注册都需要实现者履行约定。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-cad34d9d17-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E5%AF%B9%E4%B8%89%E7%A7%8D%E6%8A%BD%E5%A5%96%E7%AE%B1%E8%BF%90%E8%A1%8C%E5%90%8C%E4%B8%80%E5%A5%97%E5%A5%91%E7%BA%A6%E6%B5%8B%E8%AF%95">抽奖箱契约测试</a>，用相同输入检查查看前后、抽取后的数量变化和耗尽异常。

</aside>


#### register 在实践中的用法

注册通常由接口作者或整合方来做。标准库也会在加载集合 ABC 实现时，把一些内置类型注册进去。下面是原书列出的四条 `Sequence` 注册语句，`list` 另由 `MutableSequence` 注册。[CPython 3.10.13 · _collections_abc.py](https://github.com/python/cpython/blob/v3.10.13/Lib/_collections_abc.py#L1013-L1016)

```python
Sequence.register(tuple)
Sequence.register(str)
Sequence.register(range)
Sequence.register(memoryview)
```

第三方库也可向合适的 ABC 注册既有类型。注册者得先确认它支持完整接口与相应语义。

这与类型检查器怎样识别子类型是两个问题。大多数普通的静态分析不执行应用代码，因而不会把一般的 `register()` 调用当作类型声明。已有实现不能修改时，可按使用方需要定义静态协议，或者用适配器提供并验证接口。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 插件注册后刷新类别判定</strong>

如果应用自己缓存了 `issubclass()` 的结果，加载插件之后仍可能命中先前缓存的 `False`。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-cad34d9d17-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E6%8F%92%E4%BB%B6%E6%B3%A8%E5%86%8C%E5%90%8E%E7%9A%84%E7%B1%BB%E5%88%AB%E7%BC%93%E5%AD%98%E5%A4%B1%E6%95%88">插件注册实操</a>，比较直接查询与应用缓存，再用 `abc.get_cache_token()` 感知注册关系变化。

</aside>


#### ABC 也能支持结构类型

有些 ABC 通过 `__subclasshook__` 作结构上的判断。 `Sized` 只需要 `__len__`，因此没有继承或注册的类也可能通过检查。

检查的参数顺序是 `issubclass(候选类, ABC)`。原书在这一节开头的文字里把两项写反了，下方示例使用正确的顺序。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from collections.abc import Sized</span>
<span class="terminal-input">&gt;&gt;&gt; class Struggle:</span>
<span class="terminal-input">...     def __len__(self):</span>
<span class="terminal-input">...         return 23</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; issubclass(Struggle, Sized)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; isinstance(Struggle(), Sized)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; len(Struggle())</span>
<span class="terminal-output">23</span></code></pre>


**示例 13-12 · 原书摘录的 Sized 定义**

```python
from abc import ABCMeta, abstractmethod

class Sized(metaclass=ABCMeta):

    __slots__ = ()

    @abstractmethod
    def __len__(self):
        return 0

    @classmethod
    def __subclasshook__(cls, C):
        if cls is Sized:
            if any("__len__" in B.__dict__ for B in C.__mro__):
                return True
        return NotImplemented
```

这里给出历史版本的实现，加上所需导入便可单独阅读。钩子沿 `C.__mro__` 查找 `__len__`。返回 `True` 表示接受，`False` 表示拒绝，`NotImplemented` 表示暂不判断，再走 ABC 的其他判定。Python 3.10 的标准库委托 `_check_methods`，会把显式为 `None` 的成员视作未提供。单凭函数名称也不能证明长度非负或方法可以正常运行。

如果想追踪完整的子类判断，可以从 CPython 3.6 的 `Lib/abc.py` 读起。原书指出，`ABCMeta.__subclasscheck__` 在那里有多处分支和两次递归调用。Python 3.7 为了提高性能把 ABC 模块的大部分逻辑改用 C 实现，Python 层的 `__subclasscheck__` 调用 `_abc_subclasscheck`。 [CPython 3.6 的 abc.py](https://github.com/python/cpython/blob/v3.6.15/Lib/abc.py) · [CPython 3.10 的 abc.py](https://github.com/python/cpython/blob/v3.10.13/Lib/abc.py)

作者见到的这类钩子多用于 `Sized` 等只要求少数特殊方法的 ABC。即使是基础接口，光看方法名也会误判。映射和序列都可用 `__len__`、`__getitem__` 和 `__iter__`，但映射按键取值，序列按整数位置读取。仅凭这几个方法无法区分两者。

业务接口更难从成员名字推断。名为 `Spam` 的类即使实现了 `load`、`pick`、`inspect` 和 `loaded`，也还需要遵守抽奖箱的行为约定。作者倾向于让实现者通过继承 `Tombola` 或调用 `Tombola.register(Spam)` 明确承诺，具体行为由测试检验。钩子理论上可以进一步查验签名，作者认为本例无需增加这层复杂度。

## 结构化静态协议与检查练习

### 静态协议

静态协议由 `typing.Protocol` 声明。它给静态检查器提供一组可检查的成员，满足这些成员类型约束的类可在相应位置使用，即使没有显式继承该协议。第 8 章的 `SupportsLessThan` 就让 `top` 只声明排序真正依赖的操作。

#### 给 double 添加类型标注

`double(x)` 只有一条语句 `return x * 2`。数字、字符串和列表都可以传入，且各自返回对应类型。 `Any` 会丢掉返回类型的信息，把当前所有已知类型列成联合又会漏掉后来实现乘法的类。类型变量加协议约束能同时表达“支持乘整数”和“结果保持输入类型”。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def double(x):</span>
<span class="terminal-input">...     return x * 2</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; double(1.5)</span>
<span class="terminal-output">3.0</span>
<span class="terminal-input">&gt;&gt;&gt; double(&#39;A&#39;)</span>
<span class="terminal-output">&#39;AA&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; double([10, 20, 30])</span>
<span class="terminal-output">[10, 20, 30, 10, 20, 30]</span>
<span class="terminal-input">&gt;&gt;&gt; from fractions import Fraction</span>
<span class="terminal-input">&gt;&gt;&gt; double(Fraction(2, 5))</span>
<span class="terminal-output">Fraction(4, 5)</span></code></pre>


这个函数也能用在后来实现了标量乘法的类上。准备第 16 章的 `vector_v7.py` 后，可以接着运行原书的向量示例。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from vector_v7 import Vector</span>
<span class="terminal-input">&gt;&gt;&gt; double(Vector([11.0, 12.0, 13.0]))</span>
<span class="terminal-output">Vector([22.0, 24.0, 26.0])</span></code></pre>


作者曾在 typeshed 用类似办法改进 `max`、`min`、`sorted` 和 `list.sort` 的标注。共同做法是描述对象需要支持的操作，让检查器接受满足这些操作的新类型。

**示例 13-13 · double_protocol.py，给乘法操作建模**

```python
from typing import TypeVar, Protocol

T = TypeVar('T')

class Repeatable(Protocol):
    def __mul__(self: T, repeat_count: int) -> T: ...

RT = TypeVar('RT', bound=Repeatable)

def double(x: RT) -> RT:
    return x * 2
```

`Repeatable` 的 `self: T` 和返回值 `T` 把方法接收者与结果类型联系起来。 `RT` 的上界表明实参应满足该协议，`double` 返回同一个推导出的 `RT`。协议承诺高于“有 `__mul__`”：方法还得接受所需实参并返回兼容的类型。运算符总是以位置实参传递乘数，检查器严格比较关键字名时可将乘数声明为仅限位置的参数（写作 `def __mul__(self: T, repeat_count: int, /) -> T: ...`）。清单保留原书写法。Pyright 1.1.410 对原写法的 `str`、`list[int]`、`int` 调用都报签名不兼容，补上 `/` 后三种调用都通过。

#### 可在运行时检查的静态协议

PEP 544 要求用 `@runtime_checkable` 显式启用协议的运行时检查。`typing.SupportsComplex` 描述一个可返回内置 `complex` 的 `__complex__()`。它既可用于标注，又可在合适场景粗略检查成员。

**示例 13-14 · typing.SupportsComplex 的定义摘录**

```python
from abc import abstractmethod
from typing import Protocol, runtime_checkable

@runtime_checkable
class SupportsComplex(Protocol):
    """An ABC with one abstract method __complex__."""
    __slots__ = ()

    @abstractmethod
    def __complex__(self) -> complex:
        pass
```

**示例 13-15 · 用 SupportsComplex 作运行时检查**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from typing import SupportsComplex</span>
<span class="terminal-input">&gt;&gt;&gt; import numpy as np</span>
<span class="terminal-input">&gt;&gt;&gt; c64 = np.complex64(3+4j)</span>
<span class="terminal-input">&gt;&gt;&gt; isinstance(c64, complex)</span>
<span class="terminal-output">False</span>
<span class="terminal-input">&gt;&gt;&gt; isinstance(c64, SupportsComplex)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; c = complex(c64)</span>
<span class="terminal-input">&gt;&gt;&gt; c</span>
<span class="terminal-output">(3+4j)</span>
<span class="terminal-input">&gt;&gt;&gt; isinstance(c, SupportsComplex)</span>
<span class="terminal-output">False</span>
<span class="terminal-input">&gt;&gt;&gt; complex(c)</span>
<span class="terminal-output">(3+4j)</span></code></pre>


`numpy.complex64` 与内置复数是不同类型。前者有 `__complex__`，可转换成内置 `complex`；后者已是目标类型，构造器本身就支持它，但内置复数不提供 `__complex__`。复数构造器接收的输入集合还包括符合其后备转换规则的值及适当字符串。因此，“可传给 `complex`”和“提供 `__complex__`”应分别描述。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; isinstance(c, (complex, SupportsComplex))</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; import numbers</span>
<span class="terminal-input">&gt;&gt;&gt; isinstance(c, numbers.Complex)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; isinstance(c64, numbers.Complex)</span>
<span class="terminal-output">True</span></code></pre>


第一项检查将内置复数和实现协议的对象都列为候选。后两项查询数值 ABC 的运行时关系。静态检查器也可能用 `isinstance()` 的条件缩小分支里的类型，但这些检查各有自己的判定范围。

当任务是取得一个复数时，原书建议直接调用 `complex(value)`。若要在应用边界加上参数名称等上下文，可仅捕获该转换的 `TypeError` 并用 `raise ... from exc` 保留原异常。默认错误已足够定位时，直接让它向外传播。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; complex((3, 4))</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">TypeError: complex() first argument must be a string or a number, not &#39;tuple&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; complex(3, 4)</span>
<span class="terminal-output">(3+4j)</span></code></pre>


#### 运行时协议检查的限制

一个方法名匹配可以让运行时协议检查通过，方法需要的参数或实际返回值却可能完全不合适。原书用 `SupportsFloat` 举例说明：Python 3.9 的内置复数有 `__float__`，调用会抛 `TypeError`。从 Python 3.10.0b4 起该方法被移除，检查结果随之变化。审阅者 Ivan Levkivskyi 还指出，判断类型兼容可能涉及多项昂贵的比较，运行时协议检查只看成员是否存在，因而可能出现假阳性。NumPy 的复数标量也可能允许转成浮点数，但会丢弃虚部并发出警告。通过成员检查不代表转换符合你的业务要求。

下面节录原书在 Python 3.9.5 中的交互，其中异常栈省略。类型提示存根无法改变已运行的解释器怎样执行这个方法。


<pre class="fluent-terminal"><code><span class="terminal-output">&gt;&gt;&gt; from typing import SupportsFloat</span>
<span class="terminal-output">&gt;&gt;&gt; c = 3+4j</span>
<span class="terminal-output">&gt;&gt;&gt; c.__float__()</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">TypeError: can&#39;t convert complex to float</span>
<span class="terminal-error">&gt;&gt;&gt; isinstance(c, SupportsFloat)</span>
<span class="terminal-error">True</span>
<span class="terminal-error">&gt;&gt;&gt; issubclass(complex, SupportsFloat)</span>
<span class="terminal-error">True</span></code></pre>


`issubclass` 只适用于由方法成员组成的运行时协议，因为实例数据属性可能只在实例上出现。运行时协议还可能比普通类的 `isinstance` 慢。Python 3.12 改用 `inspect.getattr_static` 查找成员，并在创建协议类时固定成员集合，动态属性和猴子补丁的判定可能与 3.10 不同。 [Python 3.12 标准库 · runtime_checkable](https://docs.python.org/3.12/library/typing.html#typing.runtime_checkable)


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 动态代理与版本升级</strong>

一个只用 `__getattr__` 转发 `pick()` 的代理，在实测的 CPython 3.10.13 中通过运行时协议检查，在 3.12.7 中返回 `False`。两个版本都能直接执行 `proxy.pick()`。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-4ba8e1ad25-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E4%B8%BA%E5%8A%A8%E6%80%81%E4%BB%A3%E7%90%86%E5%A3%B0%E6%98%8E%E6%98%8E%E7%A1%AE%E7%9A%84%E6%8E%A5%E5%8F%A3">代理与适配器实操</a>，用同一段代码复验，并写出一个显式提供 `pick()` 的适配器。

</aside>


#### 支持一个静态协议

二维向量有两个实数分量，和复数的实部、虚部可以一一对应。给第 11 章的 `Vector2d` 添加 `__complex__` 后，`complex(v)` 就能使用这个对应关系。另设一个类方法可从复数创建向量。

**示例 13-16 · vector2d_v4.py，双向转换**

```python
def __complex__(self):
    return complex(self.x, self.y)

@classmethod
def fromcomplex(cls, datum):
    return cls(datum.real, datum.imag)
```

这一版的 `fromcomplex` 直接读 `real`、`imag`。加上类型标注时，作者选择描述转换能力，先把输入变成内置复数，再读明确存在的两个属性。`abs` 的实现也加上了浮点返回类型。

把示例 13-16 加到第 11 章的 `Vector2d` 中，保存为 `vector2d_v4.py`。原有的 `__abs__` 也使它能通过 `SupportsAbs` 检查。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from typing import SupportsAbs, SupportsComplex</span>
<span class="terminal-input">&gt;&gt;&gt; from vector2d_v4 import Vector2d</span>
<span class="terminal-input">&gt;&gt;&gt; v = Vector2d(3, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; isinstance(v, SupportsComplex)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; isinstance(v, SupportsAbs)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; complex(v)</span>
<span class="terminal-output">(3+4j)</span>
<span class="terminal-input">&gt;&gt;&gt; abs(v)</span>
<span class="terminal-output">5.0</span>
<span class="terminal-input">&gt;&gt;&gt; Vector2d.fromcomplex(3+4j)</span>
<span class="terminal-output">Vector2d(3.0, 4.0)</span></code></pre>


**示例 13-17 · vector2d_v5.py，给转换方法和绝对值加标注**

```python
def __abs__(self) -> float:
    return math.hypot(self.x, self.y)

def __complex__(self) -> complex:
    return complex(self.x, self.y)

@classmethod
def fromcomplex(cls, datum: SupportsComplex) -> Vector2d:
    c = complex(datum)
    return cls(c.real, c.imag)
```

将这几行放回 `Vector2d` 类体时，模块需要导入 `math` 和 `typing.SupportsComplex`。为使 Python 3.10 能加载本类尚未定义完时出现的返回类型，模块首部使用 `from __future__ import annotations`，也可把返回类型写成 `"Vector2d"`。原书记录，PEP 563 自 Python 3.7 起提供这项可选行为。原计划在 3.10 中默认开启，之后推迟了。这个标注原样只承诺支持 `__complex__` 的输入。若公开 API 也承诺接收真正的复数，可标成 `complex | SupportsComplex` 并补两类测试。

`SupportsComplex` 声明了转换方法，未声明 `real` 和 `imag`。例如 `Vector2d` 有 `x` 和 `y`，转换成内置复数后才可通过这两个标准属性读回对应分量。原书还提醒，给方法加上标注能让 Mypy 按配置检查原先未标注的函数体。

#### 设计一个静态协议

考虑只消费一次抽取操作的调用方。它并不需要 Tombola 的装入、检查和余量接口。可以把需要的能力拆成只含一个方法的 `RandomPicker`。

作者从 Go 的单方法接口得到启发。例如 `Reader` 只要求读取能力。以后若出现一种调用场景同时需要读和其他操作，可以组合或扩展小接口。

**示例 13-18 · randompick.py，定义 RandomPicker**

```python
from typing import Protocol, runtime_checkable, Any

@runtime_checkable
class RandomPicker(Protocol):
    def pick(self) -> Any: ...
```

先用 `Any` 表示抽出元素的类型未限定。第 15 章会让调用方通过类型参数保留元素类型。

**示例 13-19 · randompick_test.py，给协议编写用例**

```python
import random
from typing import Any, Iterable, TYPE_CHECKING

from randompick import RandomPicker

class SimplePicker:
    def __init__(self, items: Iterable) -> None:
        self._items = list(items)
        random.shuffle(self._items)

    def pick(self) -> Any:
        return self._items.pop()

def test_isinstance() -> None:
    popper: RandomPicker = SimplePicker([1])
    assert isinstance(popper, RandomPicker)

def test_item_type() -> None:
    items = [1, 2]
    popper = SimplePicker(items)
    item = popper.pick()
    assert item in items
    if TYPE_CHECKING:
        reveal_type(item)
    assert isinstance(item, int)
```

赋值 `popper: RandomPicker = SimplePicker([1])` 可由静态检查器核对，`isinstance` 是运行时检查。 `SimplePicker` 自己定义方法，无需继承或导入该协议。测试用 `item in items` 避开随机顺序。 `TYPE_CHECKING` 在普通运行时为假，分支里的 `reveal_type` 供静态检查器报告推导结果。本例报告 `Any`，借下一条断言检查实际取到的是整数。

原书记录的 Mypy 输出如下。行号来自当时保存的示例文件。


<pre class="fluent-terminal"><code><span class="terminal-input">$ mypy randompick_test.py</span>
<span class="terminal-output">randompick_test.py:24: note: Revealed type is &#39;Any&#39;</span></code></pre>


#### 协议设计的实践建议

1. 先查标准库有没有现成表达。处理可迭代输入可用 `Iterable`，接收可取长度的对象可用 `Sized`。本节原书从 Go 多年的实践归纳出，许多常用协议只要求一个或少数几个方法，并推荐 Martin Fowler 对角色接口的说明。
2. 从调用方已使用的操作提炼协议，可将定义放在消费该接口的代码附近，便于替换实现和编写测试。
3. 把返回值、异常和副作用写进文档与契约测试。类型检查器能检查签名约束，业务语义要靠执行用例。
4. 用属性表达只读的公开数据时，可在协议中声明只读 property。直接声明可写字段会产生赋值方向的类型约束。
5. 对于明确概念，可直接使用 `Iterator` 等名字。typeshed 建议用 `SupportsX` 表达可调用操作，用 `HasX` 表达可读或可写的属性或访问器，也可以像 Go 一样用 `Reader`、`Formatter` 这样的角色名。

见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ffa313383e-1/">接口隔离与协议扩展的工程练习</a> 和 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0af557f6fb-1/">TypeVar 与 Protocol 的接口约束</a>。

#### 扩展协议

处理装填流程的函数确实需要 `load` 和 `pick` 时，可以扩展已有协议。继续显式列出 `Protocol`，使新类仍是允许结构化匹配的协议。需要运行时检查时，也明确应用装饰器。

**示例 13-20 · randompickload.py，扩展 RandomPicker**

```python
from collections.abc import Iterable
from typing import Protocol, runtime_checkable
from randompick import RandomPicker

@runtime_checkable
class LoadableRandomPicker(RandomPicker, Protocol):
    def load(self, iterable: Iterable) -> None: ...
```

原书清单写成 `def load(self, Iterable)`，Python 会把 `Iterable` 解析为参数名，此处补成有类型标注的 `iterable` 参数并加导入。只会抽取的 `SimplePicker` 仍符合原来的协议。调用者要求 `LoadableRandomPicker` 时，才需要装载能力。是否接受任意元素的可迭代对象还要看类型参数和具体契约。


<aside class="fluent-callout" data-kind="note"><strong>派生协议的运行时检查</strong>

原书说运行时检查能力不会从父协议继承。实测 CPython 3.10.13 与 3.14.6，去掉本例派生协议的装饰器后，符合结构的对象仍可通过其 `isinstance()` 检查。示例保留显式装饰，让接口意图可以直接从声明读出来。[PEP 544 · Runtime checkable](https://peps.python.org/pep-0544/#runtime-checkable-decorator-and-narrowing-types-by-isinstance)

</aside>


#### numbers 的 ABC 与数值协议

`numbers` 定义数值塔 `Number → Complex → Real → Rational → Integral`，这里的箭头从最一般的类指向更具体的子类。这套接口对运行时分组有用，但适合某个运算的类型未必全注册在这里，例如 `Decimal` 属于 `Number`，却不属于 `Real`。静态标注通常直接用 `int`、`float`、`complex` 或描述所需能力的协议，PEP 484 为数值标注指定了常用的兼容规则。

例如，`numbers.Integral` 在运行时接受 `int`、它的子类 `bool` 和适当注册的 NumPy 整数类型。`Number` 本身没有声明算术方法，所以标注为 `Number` 不能告诉检查器可做哪些算术。原书还举了当时的 `statistics.pyi`，它用联合与受约束类型变量列出支持的类型。这能覆盖标准库中列出的数值类型。第三方类型即使在运行时注册进数值 ABC，仍不自动满足这里的联合或约束。

```python
from decimal import Decimal
from fractions import Fraction
from typing import TypeVar, Union

_Number = Union[float, Decimal, Fraction]
_NumberT = TypeVar('_NumberT', float, Decimal, Fraction)
```

| 需要的行为 | 适合考察的协议 |
| --- | --- |
| `int(x)` 的显式转换能力 | `SupportsInt` |
| 用作长度、索引等要求无损整数意义的位置 | `SupportsIndex` |
| 提供 `__float__` | `SupportsFloat` |
| 提供 `__complex__` | `SupportsComplex` |
| 支持取绝对值或四舍五入 | `SupportsAbs`、`SupportsRound` |

只在契约要求某种数值能力时选相应协议。比如 `int(1.9)` 可以截断到整数，序列下标却要求整数语义。构造器对内置类型和后备方法另有规则，协议成员与完整输入域需分开核对。第 8 章讨论的静态兼容规则也与 `isinstance` 的结果分开理解。

下面复现原书的六种数值对照。只有 NumPy 的复数标量通过成员检查，但六个值都能成功转换。对一般对象，`complex()` 在缺少 `__complex__` 时可尝试 `__float__`，再尝试 `__index__`。[Python 标准库 · complex](https://docs.python.org/3.10/library/functions.html#complex)


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import numpy as np</span>
<span class="terminal-input">&gt;&gt;&gt; from typing import SupportsComplex</span>
<span class="terminal-input">&gt;&gt;&gt; sample = [1+0j, np.complex64(1+0j), 1.0, np.float16(1.0), 1, np.uint8(1)]</span>
<span class="terminal-input">&gt;&gt;&gt; [isinstance(x, SupportsComplex) for x in sample]</span>
<span class="terminal-output">[False, True, False, False, False, False]</span>
<span class="terminal-input">&gt;&gt;&gt; [complex(x) for x in sample]</span>
<span class="terminal-output">[(1+0j), (1+0j), (1+0j), (1+0j), (1+0j), (1+0j)]</span></code></pre>


原书用 `np.cdouble(3+4j)` 演示另一方向的风险。用 NumPy 1.26.4 调用 `float()` 会得到 `3.0`，同时发出 `ComplexWarning`，提示虚部已丢弃。原书关于 Mypy 和 NumPy 的标注情况反映写作时的工具版本。项目中遇到相同代码时，可分别检查目标版本的静态诊断和实际转换结果。

书中的复数转换会话还给出了转换前的值。下面保留关键结果。警告显示到标准错误，具体源文件位置随环境变化。


<pre class="fluent-terminal"><code><span class="terminal-output">&gt;&gt;&gt; import numpy as np</span>
<span class="terminal-output">&gt;&gt;&gt; cd = np.cdouble(3+4j)</span>
<span class="terminal-output">&gt;&gt;&gt; cd</span>
<span class="terminal-output">(3+4j)</span>
<span class="terminal-output">&gt;&gt;&gt; float(cd)</span>
<span class="terminal-output">3.0</span></code></pre>



<aside class="fluent-callout" data-kind="tip"><strong>工程实操 · 报表列号要求无损整数</strong>

到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ffa313383e-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E7%94%A8%E7%B4%A2%E5%BC%95%E5%8D%8F%E8%AE%AE%E8%AF%BB%E5%8F%96%E6%8A%A5%E8%A1%A8%E5%88%97">报表列号实操</a>，比较支持 `__index__` 的列号对象与只支持 `__int__` 的估算值。先预测哪一个会被拒绝，再运行验证。

</aside>


### 本章小结

图 13-1 的类型检查地图把本章的四种做法放在一起。前半章对照动态协议和静态协议，分别对应鸭子类型和静态鸭子类型。两者都可以由类实现所需操作来满足，无须显式声明所有支持的协议。静态协议还可以让检查器核对签名和类型约束。

鸭子类型一节从序列与可迭代对象入手，展示解释器怎样处理只实现了部分协议的类。猴子补丁的例子展示了运行时怎样给类增加所缺的操作。随后讨论了防御式编程，可用小范围的 `try/except` 尝试所需操作，在不兼容时尽早报告失败。

鹅类型一节从 Alex Martelli 的说明开始，接着演示继承现有 ABC、查阅标准库的 ABC，再从头设计一个 ABC。实例化时会检查真实子类尚未实现的抽象方法，子类也可以获得基类的实现。虚拟注册让类被识别为子类。`__subclasshook__` 则允许某些 ABC 按结构识别独立实现。

静态协议一节接续第 8 章，除了讨论如何定义和扩展协议，也展示了用 `@runtime_checkable` 作运行时结构检查。运行时检查主要判断成员是否存在，静态检查器才能利用类型标注进一步核对兼容性。最后讨论了 `numbers` 数值塔与 Python 3.8 引入的 `SupportsFloat` 等数值协议，并指出它们各自仍有局限。

四种接口编程方式各有用途，一个大型 Python 代码库可能同时用到它们。作者也提醒，Python 在只支持鸭子类型的年代就已经广为使用。JavaScript、PHP、Ruby 等流行语言，以及 Lisp、Smalltalk、Erlang、Clojure 等有影响力的语言，都展示了这种做法的实用性。

### 延伸阅读

- [PEP 3119 · 抽象基类](https://peps.python.org/pep-3119/) 和 [PEP 3141 · 数值塔](https://peps.python.org/pep-3141/)。
- [Python 3.10 的 abc](https://docs.python.org/3.10/library/abc.html) 与 [collections.abc](https://docs.python.org/3.10/library/collections.abc.html)。
- [PEP 484 · 类型提示](https://peps.python.org/pep-0484/) 和 [PEP 544 · 结构化子类型](https://peps.python.org/pep-0544/)。
- [typing.runtime_checkable 的版本变更](https://docs.python.org/3/library/typing.html#typing.runtime_checkable)。

原书还推荐 Glyph Lefkowitz 的《I Want A New Duck》和《Interfaces and Protocols》，后者对照 `Protocol` 与 `zope.interface` 的插件系统。后者曾用于 Plone、Pyramid 和 Glyph 创立的 Twisted，推荐这篇文章的是技术审阅者 Jürgen Gmach。关于动态类型与窄接口，可读 Guido van Rossum 的《Contracts in Python》访谈和 Martin Fowler 的《Dynamic Typing》《Role Interface》。

书籍方面，作者推荐 Naomi Ceder 的《The Quick Python Book》第 3 版，以及 Martelli、Ravenscroft、Holden 的《Python in a Nutshell》第 3 版。ABC 实作可参阅 Beazley 和 Jones 的《Python Cookbook》第 3 版配方 8.12，以及 Doug Hellmann 的《The Python Standard Library by Example》。两份较早的资料用 `metaclass=abc.ABCMeta` 定义抽象基类。原书另指向 Mypy 的结构子类型手册与关于数值塔的讨论。 [Mypy 协议文档](https://mypy.readthedocs.io/en/stable/protocols.html) · [Mypy 数值塔讨论](https://github.com/python/mypy/issues/3186)

### 题外话

#### Python 静态类型如何从最小可行版本演进

作者把 Python 静态类型的演进与 Thoughtworks 建议客户打造最小可行产品的做法相联系。他引用同事 Paulo Caroli 在《Lean Inception》中的解释，最小可行产品是交给用户验证关键业务假设的简化产品。先发布简单可用的版本，观察实际反馈，再决定应加哪些能力。

Python 3.0 的 PEP 3107 先提供函数标注语法。Python 3.5 的 PEP 484 再约定类型提示，把静态检查交给外部工具。初版支持名义类型和泛型，变量标注、内置容器泛型和协议后来才陆续加入。即便如此，它已吸引 Dropbox、Google 和 Facebook 等拥有大型 Python 代码库的公司投入和采用，PyCharm、Wing 和 VS Code 也逐渐提供相应的支持。随后 Python 3.6 加入变量标注，Python 3.7 的 PEP 563 和 PEP 560 分别涉及推迟处理标注和泛型的底层支持。接下来，Python 3.8 的 PEP 544 带来静态协议，Python 3.9 的 PEP 585 让 `list[int]` 等内置集合标注成为可能。

作者起初不满意 Python 缺少静态鸭子类型，接触 Go 后尤其如此。他同时指出，较小的初版使开发者可以根据实际用法逐步扩充，也让团队可以在现有代码中逐步加入类型检查。

#### 常见语言的类型做法

<img src="/images/fluent-python/b77f9905a8a116dd.webp" alt="图13-8 常见语言中的四种类型做法">

*图 13-8 · 按原书当时举例重绘。同一种语言可在不同功能或使用场景下出现在多个象限。*

Smalltalk 和 JavaScript 的实际消息、属性或操作调用常体现动态鸭子类型。Python 从运行时结构判断延伸到 ABC，再逐步添加可选的名义和结构静态标注。Go 的命名类型、接口隐式满足和运行时断言体现不同层面的规则。Java 常以显式类与接口声明介绍静态名义关系。TypeScript 的静态接口通常采用结构比较，某些类成员等情况含名义约束，而编译后的运行动作遵循 JavaScript；图中运行时格子包含一般动态用法和可编写的运行时检查。这张图的作用是拆开“何时检查”和“根据什么判定”两个维度。

#### 猴子补丁

猴子补丁在运行时替换方法、属性或模块对象。它可用来控制测试替身，也能为开发者暂时绕开某个库实现问题。例 13-4 借它展示协议在运行中可以改变。补丁往往紧贴目标实现，目标一变就容易失效。两个库如果修改同一个类的同一个方法，后执行的补丁可能覆盖先执行的修改，其他调用方也会看到结果。若只是让旧类满足某个协议，适配器模式可以用单独的类实现所需接口。原书用内置的 `str` 作对照：改不了它的方法，调用方就可以依赖字符串具有固定的接口，也少了一处第三方库可能发生补丁冲突的地方。用测试工具提供的作用域和恢复机制可缩小影响，产品功能往往也可以用文档支持的扩展点、包装器或依赖注入。

#### 接口里的比喻和惯用做法

鸭子、鹅和抽奖箱都把抽象的关系映射到容易想象的场景。栈和队列的比喻也提示了元素从何处加入和取出。Alan Cooper 等作者在《About Face》中提醒，照搬实体比喻会把界面绑在物理世界的约束上。作者认为，真正贴切的比喻碰巧出现时可以采用，正如本章的抽奖箱。他从 Cooper 的书中获益最多的观点，是把反复出现的界面操作当作可以学会和复用的惯例。Cooper 讨论的是用户界面，作者发现这也适用于 API。熟悉序列等惯用接口后，就能把已知的操作迁移到多种类型。实际读接口时，应回到观察得到的操作、类型关系、输入输出和失败约定。团队选择惯用写法时也要看上下文：内部调用可以直接依赖稳定协议，系统边界需要清晰验证，框架扩展点则可能同时需要抽象基类、静态标注和契约测试。

### 本章自测

1. `Vowels` 只有 `__getitem__`，为什么 `list(v)` 可以成功，`isinstance(v, Iterable)` 却可能是 `False`？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

`iter(v)` 支持从索引 0 依次调用 `__getitem__`，遇到 `IndexError` 后停止。该 ABC 的结构钩子检查 `__iter__`，检测路径与解释器的回退路径不同。

</details>


2. `shuffle(deck)` 最少需要为原纸牌类补什么？为何继承 `MutableSequence` 需要补更多？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

`__len__` 和 `__getitem__` 已有，洗牌还需用 `__setitem__` 交换元素。继承可变序列 ABC 同时承诺完整接口，还需实现 `__delitem__`、`insert`。

</details>


3. 示例 13-5 中，为什么要把 `tuple(field_names)` 放在 `try` 外？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

`try` 对应尝试字符串操作。转元组是要求输入可迭代的独立步骤，其失败应暴露，而且迭代器应只消费一次后再逐项校验。

</details>


4. 为什么 Tombola 的默认 `inspect` 能服务多个子类？有什么代价？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

它只依赖 `pick` 与 `load` 的公共契约。它会逐个抽取并回装，花费取出和恢复的成本，可能变更顺序，也缺少并发原子性。

</details>


5. 为什么 `Fake` 的类定义可以成功，`Fake()` 会失败？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

可以定义尚未实现全部方法的抽象子类。ABC 在实例化时拒绝仍带 `load` 抽象标记的类。

</details>


6. 注册成功后，能依靠 `super()` 调用 ABC 的实现吗？用哪个属性观察？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

`register` 只影响 ABC 的子类或实例判定。查看 `TomboList.__mro__` 可见 Tombola 没有进入它的真实方法解析顺序。

</details>


7. `__subclasshook__` 找到 `__len__` 就能判断长度有效吗？对 Tombola 能这样做吗？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

成员的存在不足以保证方法可调用或返回非负整数。Tombola 还要求抽取、移除、耗尽等领域语义，应由实现方作出承诺并用行为测试验证。

</details>


8. 为什么 `double` 的返回类型用受约束的 `RT`？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

上界 `Repeatable` 要求输入支持用整数重复且返回兼容类型。同一个 `RT` 出现在参数和返回位置，允许调用点保留输入具体类型。

</details>


9. 一次 `isinstance(x, SupportsComplex)` 可以确定哪些信息？还有什么要实测？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

它用于粗略识别协议成员。签名、返回值和转换能否完成仍要检验；某些可传给 `complex()` 的对象通过构造器的其他规则工作，也可能无法通过该检查。

</details>


10. 一段代码只需要 `pick()`，为什么选 `RandomPicker` 会更方便？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

所有满足 `pick` 契约的对象都可以传入，调用方无需依赖装载或查看能力。装填再调用的代码可单独要求 `LoadableRandomPicker`。

</details>


11. 参数标为 `SupportsIndex` 与 `SupportsInt` 的区别是什么？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

`SupportsIndex` 表达具有无损整数索引语义，可交给 `operator.index`。`SupportsInt` 只表达提供 `__int__`，转换本身可以发生截断。

</details>


12. 如何判断扩展点应选择直接调用、Protocol 还是 ABC？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

只用既定操作的简单实现可直接调用；希望调用方在运行前发现签名失配，可定义最小 Protocol；实现方需要继承默认方法、框架要约束实例化或管理显式注册时，可选择 ABC。再用测试保证各实现的领域行为可替换。

</details>


13. 某个代理通过 `__getattr__` 提供 `pick()`，为何升级到 Python 3.12 后运行时协议检查可能失败，而调用依然成功？插件入口需要稳定签名时可以怎样处理？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

3.12 的运行时协议用静态属性查找，不触发代理的 `__getattr__`。普通调用仍遵循动态属性查找。可以提供一个显式定义 `pick()` 的适配器，统一签名并测试返回值、失败方式和业务行为。

</details>


14. 插件尚未注册时，应用把 `issubclass(Plugin, Exporter)` 的 `False` 存进缓存。后来直接调用 `issubclass()` 得到 `True`，为什么应用的入口仍然拒绝这个插件？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

ABC 的注册关系已经更新，应用自己的缓存仍保存旧结果。可以直接查询，也可以在比较 `abc.get_cache_token()` 发现变化后清除应用缓存，再重新判断。

</details>


15. 同样写 `map(str.strip, source)`，为何写在普通函数的 `return` 中与写在生成器函数的 `yield from` 中，错误报告时机不同？普通函数返回成功后，能否保证所有记录均有效？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

普通函数调用时立刻创建 `map` 并取得输入的迭代器。生成器函数在首次推进时才执行函数体。取得迭代器只说明输入支持迭代，取值和清理数据都可能在以后失败。

</details>


16. 三种抽奖箱都通过了 `isinstance(box, Tombola)`。如何检验它们不会在 `inspect()` 中丢掉重复项，也不会把抽过的元素留在箱里？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

用含重复值的同一份数据分别构造三个箱子。连续两次查看都应得到相同的元素计数。每抽一项就把对应期望计数减一，再比较当前库存。全部取完后检查为空，而且再次抽取会抛出 `LookupError`。

</details>


17. 一个对象可以用 `int()` 把 1.9 截断为 1。为什么报表读取应拒绝把这个对象直接当列号？通过索引协议后还要检查什么？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

截断会悄悄改变列号。用 `SupportsIndex` 描述输入，再用 `operator.index()` 调用约定的无损索引方法。仍需验证索引处在报表允许的范围内。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ea4f2faee3-1/">第 14 章 继承的利与弊</a>
