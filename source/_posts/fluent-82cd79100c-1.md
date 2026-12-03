---
title: 第 12 章 序列的特殊方法
date: '2026-11-30 08:15:00'
description: Python 学习笔记，第 12 章 序列的特殊方法。
cover: /images/covers/fluent-82cd79100c-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 2560f519ca974daa
obsidian_day: '2026-11-30'
obsidian_order: 16
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>妙蛙种子（第一世代）</li><li>妙蛙草（第一世代）</li><li>妙蛙花（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7183f2df2d-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7bc61cf62b-1/">下一章</a>

## 向量类与序列协议

### 本章重点线索

- 学习用组合复用底层 `array` 的功能，让外层类自己决定公开接口。
- 跟踪 `v[1:3]`、`v[::-1]`、`v[1, 2]` 传给 `__getitem__` 的对象。
- 用 `__getattr__` 添加坐标快捷名，理解实例字段为什么会遮蔽它。
- 比较元组散列与逐项异或，检验相等和散列用作字典键的契约。
- 用 `zip` 和 `all` 写短路比较，再用 `__format__` 输出超球坐标。

> 需要哪一种鸭子的行为，就检查对象能不能像鸭子那样叫、像鸭子那样走，而不必先问它是不是鸭子。<br>
> ——Alex Martelli，2000 年 7 月 26 日于 comp.lang.python

本章把第 11 章的二维向量扩展为多维的 `Vector`。它的分量是浮点数，公开接口按只读的一维序列设计。本章会逐步实现这些能力。

- 用 `__len__` 和 `__getitem__` 支持基础序列操作。
- 为有很多分量的向量生成限长的调试表示。
- 用切片得到新的向量实例。
- 组合各分量的散列值。
- 扩展格式说明以显示不同坐标形式。

第 11 章用只读属性访问坐标，本章用 `__getattr__` 实现前四个分量的快捷名，并借此解释属性读取和写入如何互相影响。中间会讲协议作为非正式接口的含义，以及鸭子类型对自定义类有什么影响。

### 本章有哪些新增内容

本版增加了 `typing.Protocol` 的简短说明。切片版 `__getitem__` 使用 `operator.index()`，比第一版直接限制整数类型更贴合鸭子类型，本章后续版本与第 16 章沿用这一改动。

### Vector · 自定义序列类型

用组合实现向量：把分量存到浮点 `array`，由向量对象决定需要转发哪些操作。一开始先保持与二维向量兼容的基本行为。


<aside class="fluent-callout" data-kind="note"><strong>为什么需要上千维向量？</strong>

信息检索中，词项可以对应向量的维度，文档与查询各表示为一个向量。夹角余弦可作为相似度，角度越小，余弦越接近 1。这种表示叫作向量空间模型。实际的向量计算可用 NumPy 和 SciPy。Radim Řehůřek 的 gensim 建立在这两个库之上，支持自然语言处理与信息检索中的向量空间建模。本章的向量主要用来演示数据模型。

</aside>


### Vector 第 1 版 · 与 Vector2d 兼容

构造器有意改为接收一个可迭代对象，和常见内置序列的构造风格相似。虽然可以用 `*args` 让 `Vector(3, 4)` 和 `Vector(3, 4, 5)` 都成立，作者选择让调用方把分量作为一个整体传入。除构造器签名外，作者以 `Vector([3, 4])` 对照早先 `Vector2d(3, 4)` 的行为，例如迭代、求欧氏长度、输出字节和按分量比较。

**示例 12-1 · 构造与调试表示**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; Vector([3.1, 4.2])</span>
<span class="terminal-output">Vector([3.1, 4.2])</span>
<span class="terminal-input">&gt;&gt;&gt; Vector((3, 4, 5))</span>
<span class="terminal-output">Vector([3.0, 4.0, 5.0])</span>
<span class="terminal-input">&gt;&gt;&gt; Vector(range(10))</span>
<span class="terminal-output">Vector([0.0, 1.0, 2.0, 3.0, 4.0, ...])</span></code></pre>


大向量的 `repr` 会缩短，避免一个值占满调试终端。按 CPython 3.10 的 `reprlib` 默认设置，数组超过五项时只显示前五项，随后加省略号。截短后的字符串只供阅读，不能恢复被省略的分量。[Python 标准库 · reprlib](https://docs.python.org/3.10/library/reprlib.html#repr-objects)

**示例 12-2 · 由二维向量改写成 vector_v1.py**

```python
from array import array
import reprlib
import math


class Vector:
    typecode = 'd'

    def __init__(self, components):
        self._components = array(self.typecode, components)

    def __iter__(self):
        return iter(self._components)

    def __repr__(self):
        components = reprlib.repr(self._components)
        components = components[components.find('['):-1]
        return f'Vector({components})'

    def __str__(self):
        return str(tuple(self))

    def __bytes__(self):
        return (bytes([ord(self.typecode)]) +
                bytes(self._components))

    def __eq__(self, other):
        return tuple(self) == tuple(other)

    def __abs__(self):
        return math.hypot(*self)

    def __bool__(self):
        return bool(abs(self))

    @classmethod
    def frombytes(cls, octets):
        typecode = chr(octets[0])
        memv = memoryview(octets[1:]).cast(typecode)
        return cls(memv)
```

内部数组负责存储，`__iter__` 直接返回它的迭代器，第 17 章会详讲这两个入口。`__repr__` 希望生成 `Vector([3.0, 4.0, 5.0])`，因为构造器不要求调用者知道里面用的是数组。可以先转成列表再调用 `reprlib.repr()`，但会为显示复制全部分量。作者直接生成限长的数组表示，再裁掉数组类型码和外层括号。`reprlib` 也会缩略递归结构，并用省略号标明省去的内容。Python 2.7 中这个模块名为 `repr`。


<aside class="fluent-callout" data-kind="note"><strong>调试表示也有自己的契约</strong>

`repr()` 常在交互式解释器或调试器里使用。作者建议，发现表示过程出了问题时，尽量生成一段仍能辨认对象的文本。示例中的字符串截取依赖数组表示。空数组没有方括号，会得到 `Vector()`，而这一版构造器实际上要求一个参数。

</aside>


`__bytes__` 将类型码与内部数组的原生字节拼接。`math.hypot(*self)` 自 Python 3.8 起可求多维欧氏长度，旧版代码用 `math.sqrt(sum(x * x for x in self))`。`frombytes()` 最后一行直接把可迭代的 `memoryview` 传入 `cls()`。`__str__`、`__eq__` 和 `__bool__` 可以沿用旧版，正是因为二维向量也已经可迭代。字节格式的机器依赖见<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7db336c5ae-1/">对象表示与二进制协议</a>。

作者也考虑过继承 `Vector2d`。构造方式的差异已经会给继承增加负担，作者虽能在 `__init__` 中分辨并兼容两种传法，更主要的考虑是用 `Vector` 独立演示如何实现序列协议。

### 协议与鸭子类型

在这里，**动态协议**是由约定与文档描述的操作集合。只要对象提供当前场景需要的操作和语义，它就能在这个场景用作序列。第 1 章的纸牌是典型例子。

**示例 12-3 · 回顾 FrenchDeck**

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

`len(deck)` 依赖 `__len__`，下标读取依赖 `__getitem__`。调用方只需用到协议的一部分时，类可以仅提供那部分行为。例如 Python 可以从索引 0 逐项调用 `__getitem__`，遇到 `IndexError` 就停止。这种迭代无须先取得长度。完整的 `collections.abc.Sequence` 契约另有定义，两个方法不会自动让类成为该抽象基类的子类型。[Python 数据模型](https://docs.python.org/3.10/reference/datamodel.html#object.__getitem__)


<aside class="fluent-callout" data-kind="note"><strong>动态协议与静态协议</strong>

第 8 章见过 Python 3.8 加入的 `typing.Protocol`。静态检查时，类须满足协议声明的成员与类型要求。传统动态协议关心实际操作是否可用，按具体调用场景可以只实现所需的一部分。第 13 章会继续比较这两种用法。

</aside>


## 切片访问与动态属性

### Vector 第 2 版 · 可切片序列

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-cff32d2a66-1/">概念 · 切片对象与索引协议</a>

最直接的做法是把 `len()` 和 `[]` 都转发给数组。这让 `len(Vector([3, 4, 5]))` 得到 3，`v[-1]` 得到末项。然而切片也会直接返回数组，而调用者通常期望向量切片仍是向量。要保留向量的操作，就得先判断 `__getitem__` 收到了什么键。

先载入示例 12-2。这里用一个临时子类给第 1 版加上原书的两行转发方法，便于和后面的正式实现对照。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; class DelegatingVector(Vector):</span>
<span class="terminal-input">...     def __len__(self):</span>
<span class="terminal-input">...         return len(self._components)</span>
<span class="terminal-input">...     def __getitem__(self, index):</span>
<span class="terminal-input">...         return self._components[index]</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; v1 = DelegatingVector([3, 4, 5])</span>
<span class="terminal-input">&gt;&gt;&gt; len(v1)</span>
<span class="terminal-output">3</span>
<span class="terminal-input">&gt;&gt;&gt; v1[0], v1[-1]</span>
<span class="terminal-output">(3.0, 5.0)</span>
<span class="terminal-input">&gt;&gt;&gt; v7 = DelegatingVector(range(7))</span>
<span class="terminal-input">&gt;&gt;&gt; v7[1:4]</span>
<span class="terminal-output">array(&#39;d&#39;, [1.0, 2.0, 3.0])</span></code></pre>


第 1 章的 `FrenchDeck` 也有这个特点。它把下标原样交给内部列表，所以 `deck[:3]` 返回 `list`。对向量来说，切片后希望继续支持求模长等操作，就要把子数组装回向量。

#### 切片如何工作

下面临时写一个只返回下标参数的类，直接观察解释器传入的对象。

**示例 12-4 · __getitem__ 收到的键**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; class MySeq:</span>
<span class="terminal-input">...     def __getitem__(self, index):</span>
<span class="terminal-input">...         return index</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; s = MySeq()</span>
<span class="terminal-input">&gt;&gt;&gt; s[1]</span>
<span class="terminal-output">1</span>
<span class="terminal-input">&gt;&gt;&gt; s[1:4]</span>
<span class="terminal-output">slice(1, 4, None)</span>
<span class="terminal-input">&gt;&gt;&gt; s[1:4:2]</span>
<span class="terminal-output">slice(1, 4, 2)</span>
<span class="terminal-input">&gt;&gt;&gt; s[1:4:2, 9]</span>
<span class="terminal-output">(slice(1, 4, 2), 9)</span>
<span class="terminal-input">&gt;&gt;&gt; s[1:4:2, 7:9]</span>
<span class="terminal-output">(slice(1, 4, 2), slice(7, 9, None))</span></code></pre>


单个索引就直接作为键。带冒号时，解释器创建 `slice(start, stop, step)`，省略的部分为 `None`；有逗号时，整个键是元组，可包含数字或多个切片对象。元组是否有意义取决于对象定义了什么索引语义，例如二维数组可以解释行列。

**示例 12-5 · 查看 slice 的常用属性**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; slice</span>
<span class="terminal-output">&lt;class &#39;slice&#39;&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; from pprint import pprint</span>
<span class="terminal-input">&gt;&gt;&gt; pprint(dir(slice), compact=True)</span>
<span class="terminal-output">[&#39;__class__&#39;, &#39;__delattr__&#39;, &#39;__dir__&#39;, &#39;__doc__&#39;, &#39;__eq__&#39;, &#39;__format__&#39;,</span>
<span class="terminal-output"> &#39;__ge__&#39;, &#39;__getattribute__&#39;, &#39;__gt__&#39;, &#39;__hash__&#39;, &#39;__init__&#39;,</span>
<span class="terminal-output"> &#39;__init_subclass__&#39;, &#39;__le__&#39;, &#39;__lt__&#39;, &#39;__ne__&#39;, &#39;__new__&#39;, &#39;__reduce__&#39;,</span>
<span class="terminal-output"> &#39;__reduce_ex__&#39;, &#39;__repr__&#39;, &#39;__setattr__&#39;, &#39;__sizeof__&#39;, &#39;__str__&#39;,</span>
<span class="terminal-output"> &#39;__subclasshook__&#39;, &#39;indices&#39;, &#39;start&#39;, &#39;step&#39;, &#39;stop&#39;]</span></code></pre>


上面的 `dir(slice)` 输出按 CPython 3.10.13 记录。我们在第 2 章见过内置类型 `slice`，这里重点看末尾三个数据属性和 `indices()`。`start`、`stop`、`step` 保留原始说明。`help(slice.indices)` 说明，它根据指定的序列长度计算扩展切片的起点、终点和步长，越界索引按普通切片的方式裁剪。返回三元组可以交给 `range(*...)` 枚举实际索引。 [Python 数据模型 · 切片对象](https://docs.python.org/3.10/reference/datamodel.html#slice-objects)


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; slice(None, 10, 2).indices(5)</span>
<span class="terminal-output">(0, 5, 2)</span>
<span class="terminal-input">&gt;&gt;&gt; slice(-3, None, None).indices(5)</span>
<span class="terminal-output">(2, 5, 1)</span>
<span class="terminal-input">&gt;&gt;&gt; &#39;ABCDE&#39;[:10:2] == &#39;ABCDE&#39;[0:5:2]</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; &#39;ABCDE&#39;[-3:] == &#39;ABCDE&#39;[2:5:1]</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; slice(None, None, -1).indices(5)</span>
<span class="terminal-output">(4, -1, -1)</span>
<span class="terminal-input">&gt;&gt;&gt; list(range(*slice(None, None, -1).indices(5)))</span>
<span class="terminal-output">[4, 3, 2, 1, 0]</span></code></pre>


原书说归一化结果都是非负数，倒序场景说明并非如此。例如上面的停止位置是给 `range()` 用的排除边界。不要把归一化结果再次拼成切片下标，否则负边界会再次被解释。向量的数组本身会处理这些细节，所以可以直接把原始切片交给它。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 数据源只能按位置读取时</strong>

有些接口只提供总长度和单条读取方法。先用 `slice.indices(length)` 求出 `range()` 的参数，再按顺序读取被选中的位置。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-cff32d2a66-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E5%AF%B9%E5%8F%AA%E8%83%BD%E9%80%90%E6%9D%A1%E8%AF%BB%E5%8F%96%E7%9A%84%E6%95%B0%E6%8D%AE%E6%BA%90%E5%AE%9E%E7%8E%B0%E5%88%87%E7%89%87">按位置读取日志的练习</a>，用读取轨迹验证反向切片、空切片和越界边界。

</aside>


#### 能处理切片的 __getitem__

**示例 12-6 · vector_v2.py 的长度和下标方法**

```python
def __len__(self):
    return len(self._components)

def __getitem__(self, key):
    if isinstance(key, slice):
        cls = type(self)
        return cls(self._components[key])
    index = operator.index(key)
    return self._components[index]
```

把方法加到示例 12-2 的类里，并导入 `operator`。切片分支取出子数组，再用 `type(self)` 构造同类型结果；因此子类需要保持构造器支持一个可迭代实参。其余键交给 `operator.index()`，它通过 `__index__` 获取无损整数索引。`int(3.14)` 能截断为 3，而 `operator.index(3.14)` 会抛 `TypeError`。这个接口来自 Travis Oliphant 的 PEP，也使实现了该协议的 NumPy 整数可以用于索引。 [PEP 357](https://peps.python.org/pep-0357/)

此处用 `isinstance(key, slice)` 是为了处理另一种操作：一个下标取值，切片则取一段。标量分支交给索引协议，便可接收任何提供有效整数索引的类型。子类如果还需要传入来源等信息，可以把创建切片结果的操作独立出来。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-cff32d2a66-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E5%88%87%E7%89%87%E4%BF%9D%E7%95%99%E6%97%A5%E5%BF%97%E6%9D%A5%E6%BA%90">日志来源实操</a> 验证。

**示例 12-7 · 检查标量、切片和不支持的键**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v7 = Vector(range(7))</span>
<span class="terminal-input">&gt;&gt;&gt; v7[-1]</span>
<span class="terminal-output">6.0</span>
<span class="terminal-input">&gt;&gt;&gt; v7[1:4]</span>
<span class="terminal-output">Vector([1.0, 2.0, 3.0])</span>
<span class="terminal-input">&gt;&gt;&gt; v7[-1:]</span>
<span class="terminal-output">Vector([6.0])</span>
<span class="terminal-input">&gt;&gt;&gt; v7[1,2]</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">TypeError: &#39;tuple&#39; object cannot be interpreted as an integer</span></code></pre>


一个整数给出一个浮点分量，即使切片只取到一个元素，结果仍是向量。该类存储的是一维序列，因此拒绝 `v[1, 2]` 这种元组键。

### Vector 第 3 版 · 动态属性访问

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-08125ddc5c-1/">概念 · 动态属性的读取与写入契约</a>

用户可以写 `v[0]`，也可能期望使用 `v.x`、`v.y` 等便捷名字。为四个坐标各写属性也能实现；为免重复，作者在这里用 `__getattr__` 统一处理。动态提供这种坐标名是本章的演示用法，在一般序列类型中并不常见。

**示例 12-8 · 将坐标快捷名映射到数组位置**

```python
__match_args__ = ('x', 'y', 'z', 't')

def __getattr__(self, name):
    cls = type(self)
    try:
         pos = cls.__match_args__.index(name)
    except ValueError:
         pos = -1
    if 0 <= pos < len(self._components):
         return self._components[pos]
    msg = f'{cls.__name__!r} object has no attribute {name!r}'
    raise AttributeError(msg)
```

普通查找抛出 `AttributeError` 时，解释器才调用 `__getattr__`。它用元组的 `index()` 查找坐标名，找不到时捕获 `ValueError`，用 `-1` 记下未匹配的结果。作者原想用类似 `str.find()` 的方法取回这个值，但元组不提供 `find()`。索引有效且向量确有这个分量时才返回数值。其余情况抛出 `AttributeError`，以便 `hasattr()` 和带默认值的 `getattr()` 按惯例处理缺失属性。描述符参与查找的细节留到第 23 章。

把示例 12-8 加到第 2 版的类定义里，就能运行原书演示的快捷读取。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v = Vector(range(10))</span>
<span class="terminal-input">&gt;&gt;&gt; v.x</span>
<span class="terminal-output">0.0</span>
<span class="terminal-input">&gt;&gt;&gt; v.y, v.z, v.t</span>
<span class="terminal-output">(1.0, 2.0, 3.0)</span></code></pre>


第一版书把这个类属性命名为 `shortcut_names`。第二版改为 `__match_args__`，让同一组名字也服务于 Python 3.10 的位置类模式。比如 `case Vector(0, 1)` 会读取 `x`、`y` 再比较；若向量缺少所需分量，属性读取抛出的 `AttributeError` 会令该模式失败。[Python 语言参考 · 类模式](https://docs.python.org/3.10/reference/compound_stmts.html#class-patterns)

**示例 12-9 · 给同名属性赋值后，读出的坐标失去一致性**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v = Vector(range(5))</span>
<span class="terminal-input">&gt;&gt;&gt; v</span>
<span class="terminal-output">Vector([0.0, 1.0, 2.0, 3.0, 4.0])</span>
<span class="terminal-input">&gt;&gt;&gt; v.x</span>
<span class="terminal-output">0.0</span>
<span class="terminal-input">&gt;&gt;&gt; v.x = 10</span>
<span class="terminal-input">&gt;&gt;&gt; v.x</span>
<span class="terminal-output">10</span>
<span class="terminal-input">&gt;&gt;&gt; v</span>
<span class="terminal-output">Vector([0.0, 1.0, 2.0, 3.0, 4.0])</span></code></pre>


赋值创建了实例属性 `x`。之后普通查找已能取到它，于是不再触发坐标快捷名的后备查询。数组的第零项没变，于是 `v.x` 和 `v[0]` 读到不同的值。要让快捷名只读，还得封住这个写入路径。

**示例 12-10 · 用 __setattr__ 阻止遮蔽**

```python
def __setattr__(self, name, value):
    cls = type(self)
    if len(name) == 1:
        if name in cls.__match_args__:
            error = 'readonly attribute {attr_name!r}'
        elif name.islower():
            error = "can't set attributes 'a' to 'z' in {cls_name!r}"
        else:
            error = ''
        if error:
            msg = error.format(cls_name=cls.__name__, attr_name=name)
            raise AttributeError(msg)
    super().__setattr__(name, value)
```

它专门拒绝坐标快捷名，也拒绝其他单字符小写名字；剩余写入由 `super().__setattr__` 按方法解析顺序处理。代码用的是 `str.islower()`，所以实际范围也可包括单字符的非 ASCII 小写字母。作者选择错误文本时既参考了不可变 `complex` 对象的 `real`、`imag`，也参考了前章的只读属性。他在本例进一步把哪些名字不能写交代清楚。 `__slots__` 会改变实例布局、继承和内省行为，本例只是为协调读写契约，没有必要为此改变存储方式。


<aside class="fluent-callout" data-kind="note"><strong>`super()` 与方法解析顺序</strong>

这里把常规赋值委托给后续实现。涉及多重继承时，`super()` 从实例类型的方法解析顺序中当前类之后的位置继续查找，第 14 章会用菱形继承展示这个过程。

</aside>


也可以有意支持修改分量，例如实现 `__setitem__` 并让 `v.x = 1.1` 操作同一份数据。本章打算让向量作为字典键，所以把公开分量当作只读值；这项约定仍要防止内部数组被误改。

## 相等比较与向量散列

### Vector 第 4 版 · 散列与更快的相等比较

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a24f697728-1/">概念 · 序列相等、散列与短路</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-d7346223f3-1/">先修 · 值对象的相等与散列</a>

现在要给已有 `__eq__` 的向量实现 `__hash__`。第 11 章对两个坐标组成的元组求散列。这里分量可能有上千个，临时建立整份元组需要额外空间。作者改为逐个计算分量的散列，再用异或合为一个整数。这也是理解 `functools.reduce()` 的好例子。

<img src="/images/fluent-python/7dcee6ccb2a39498.webp" alt="图12-1 归约生成单个结果">

*图 12-1 · 归约把有限输入合成单一结果，例如总和、逻辑判断或累计异或。*

`reduce(fn, iterable)` 把二参数函数逐步应用到输入。对 `[a, b, c, d]`，先算 `fn(a, b)`，再算 `fn(fn(a, b), c)`，最后把这个结果与 `d` 一起交给 `fn`。有第三个参数时，以它为初始累计值。原书先用连乘算出 5 的阶乘，再用同一运算做归约。[Python 标准库 · reduce](https://docs.python.org/3.10/library/functools.html#functools.reduce)


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; 2 * 3 * 4 * 5</span>
<span class="terminal-output">120</span>
<span class="terminal-input">&gt;&gt;&gt; import functools</span>
<span class="terminal-input">&gt;&gt;&gt; functools.reduce(lambda a, b: a * b, range(1, 6))</span>
<span class="terminal-output">120</span></code></pre>


**示例 12-11 · 计算 0 到 5 的累计异或**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; n = 0</span>
<span class="terminal-input">&gt;&gt;&gt; for i in range(1, 6):</span>
<span class="terminal-input">...     n ^= i</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; n</span>
<span class="terminal-output">1</span>
<span class="terminal-input">&gt;&gt;&gt; import functools</span>
<span class="terminal-input">&gt;&gt;&gt; functools.reduce(lambda a, b: a^b, range(6))</span>
<span class="terminal-output">1</span>
<span class="terminal-input">&gt;&gt;&gt; import operator</span>
<span class="terminal-input">&gt;&gt;&gt; functools.reduce(operator.xor, range(6))</span>
<span class="terminal-output">1</span></code></pre>


循环和两个 `reduce()` 调用都得到 1。作者最喜欢内置的 `operator.xor` 写法，也很认可普通循环。 `operator` 可以把中缀运算作为函数传入，避免为已有运算专门写匿名函数。

**示例 12-12 · 用 reduce 和 xor 实现散列**

```python
from array import array
import reprlib
import math
import functools
import operator


class Vector:
    typecode = 'd'

    # many lines omitted in book listing...

    def __eq__(self, other):
        return tuple(self) == tuple(other)

    def __hash__(self):
        hashes = (hash(x) for x in self._components)
        return functools.reduce(operator.xor, hashes, 0)

    # more lines omitted...
```

`__eq__` 和 `__hash__` 要一起满足契约，作者因此把它们放在相邻位置。生成器表达式按需计算各分量的散列值。异或的单位元是 0，所以有初始值时，空向量的归约也能得到结果。


<aside class="fluent-callout" data-kind="warning"><strong>空输入需要初始值</strong>

初始值也参与首轮运算，通常应选不会改变结果的单位元。加法、按位或、异或用 0，乘法用 1。原书把按位与的单位元写为 1，但 1 只保留最低位。对 Python 整数，按位与的单位元是 `-1`。固定无符号位宽时可用全 1 的掩码。

</aside>


以下异常文本采用 CPython 3.10 的实际输出。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; functools.reduce(operator.xor, [])</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">TypeError: reduce() of empty iterable with no initial value</span>
<span class="terminal-input">&gt;&gt;&gt; functools.reduce(operator.xor, [], 0)</span>
<span class="terminal-output">0</span></code></pre>


<img src="/images/fluent-python/dcfb287274234c4b.webp" alt="图12-2 先映射再归约">

*图 12-2 · 先映射，用 `hash()` 处理每个分量；再归约，用异或得到一个整数。*

换成 `map()` 后，两步都能直接从代码看出来。原书展示的这一写法省略了初始值，下面补上 0，使空向量也能使用该实现。Python 3 的 `map` 按需产出结果，和生成器表达式一样无须先创建散列值列表。Python 2 的 `map` 会返回列表。

```python
def __hash__(self):
    hashes = map(hash, self._components)
    return functools.reduce(operator.xor, hashes, 0)
```


<aside class="fluent-callout" data-kind="note"><strong>教学散列的边界</strong>

异或与顺序无关，`[3, 4]` 与 `[4, 3]` 因而碰撞；重复的散列还会两两抵消。碰撞本身合法。本章允许向量与同分量的元组相等，而两者用不同算法取散列，可能破坏“相等对象散列相同”的要求。用于字典键的工程类型应一起设计相等的适用域、散列和存储的可变性。

</aside>


原来的 `tuple(self) == tuple(other)` 要先构造两份元组。可以先比长度，再让 `zip` 逐对给出元素，一发现不等就结束。空序列的比较在长度相等后返回真。

**示例 12-13 · 用 zip 和循环进行短路比较**

```python
def __eq__(self, other):
    if len(self) != len(other):
        return False
    for a, b in zip(self, other):
        if a != b:
            return False
    return True
```

**示例 12-14 · 用 all 表达相同的短路逻辑**

```python
def __eq__(self, other):
    return len(self) == len(other) and all(a == b for a, b in zip(self, other))
```

`zip` 默认在最短输入结束时停止，因此长度比较不可省略。比较到第一组不等的分量时，`all()` 便结束，不需要构造两份完整元组。这个实现假定对方有长度且能迭代。第 16 章再讨论不支持的操作数如何返回 `NotImplemented`。

#### 好用的 zip

**示例 12-15 · 并行遍历与填补缺项**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; zip(range(3), &#39;ABC&#39;)</span>
<span class="terminal-output">&lt;zip object at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; list(zip(range(3), &#39;ABC&#39;))</span>
<span class="terminal-output">[(0, &#39;A&#39;), (1, &#39;B&#39;), (2, &#39;C&#39;)]</span>
<span class="terminal-input">&gt;&gt;&gt; list(zip(range(3), &#39;ABC&#39;, [0.0, 1.1, 2.2, 3.3]))</span>
<span class="terminal-output">[(0, &#39;A&#39;, 0.0), (1, &#39;B&#39;, 1.1), (2, &#39;C&#39;, 2.2)]</span>
<span class="terminal-input">&gt;&gt;&gt; from itertools import zip_longest</span>
<span class="terminal-input">&gt;&gt;&gt; list(zip_longest(range(3), &#39;ABC&#39;, [0.0, 1.1, 2.2, 3.3], fillvalue=-1))</span>
<span class="terminal-output">[(0, &#39;A&#39;, 0.0), (1, &#39;B&#39;, 1.1), (2, &#39;C&#39;, 2.2), (-1, -1, 3.3)]</span></code></pre>


`zip` 按需产生元组，`list()` 只是为了把结果显示出来。`itertools.zip_longest()` 会处理到最长的输入，并用 `fillvalue`（默认为 `None`）填补缺项。Python 3.10 起，若业务要求长度一致，可用 `zip(..., strict=True)`，消费到发现长度不同时抛 `ValueError`。作者用解包时数量不合即报错来类比这种尽早暴露输入问题的做法。因为它是惰性的，判断可能发生在部分数据已消费之后。 [PEP 618](https://peps.python.org/pep-0618/)

原书用拉链解释 `zip` 这个名字。拉链把两边同一位置的齿配成一组，`zip` 则把各输入同一迭代位置的值配成元组。这个名字来自拉链，和压缩文件共用拼写。

用 `zip(*rows)` 可转置矩形数据。`*rows` 把每一行变成独立实参，`zip` 每次从各行取一个元素，组成一列。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; a = [(1, 2, 3), (4, 5, 6)]</span>
<span class="terminal-input">&gt;&gt;&gt; list(zip(*a))</span>
<span class="terminal-output">[(1, 4), (2, 5), (3, 6)]</span>
<span class="terminal-input">&gt;&gt;&gt; b = [(1, 2), (3, 4), (5, 6)]</span>
<span class="terminal-input">&gt;&gt;&gt; list(zip(*b))</span>
<span class="terminal-output">[(1, 3, 5), (2, 4, 6)]</span></code></pre>


若各行长度可能不同，可用严格模式检查。多输入并行遍历用 `zip`，需要同时知道单个输入的索引和值可用 `enumerate`。第 17 章会展开看它们。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 批量配对成功后再写入</strong>

即使启用 `strict=True`，循环也可能已写入前几组数据才发现缺项。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a24f697728-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E9%AA%8C%E8%AF%81%E6%89%B9%E6%AC%A1%E5%AE%8C%E6%95%B4%E5%90%8E%E5%86%8D%E4%BF%9D%E5%AD%98">批次配对实操</a>，对比边迭代边写入与先消费完再写入，观察两者在长度不一致时留下的结果。

</aside>


## 向量格式化与综合练习

### Vector 第 5 版 · 格式化

这个版本沿用二维向量的 `__format__` 思路，增加超球坐标的显示。用后缀 `h` 表示特殊模式，其他格式说明继续交给浮点数。对于四维向量，输出形式是 `<r, Φ₁, Φ₂, Φ₃>`，第一个值是向量长度，后面三个值是角度。二维时结构类似极坐标。作者避开浮点数的 `eEfFgGn%`、整数的 `bcdoxXn` 和字符串的 `s`，同时保留二维向量用 `p` 表示极坐标的习惯。下面是原书的三个四维示例，第一个保留 CPython 3.10 本机也能复现的完整小数。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; format(Vector([-1, -1, -1, -1]), &#39;h&#39;)</span>
<span class="terminal-output">&#39;&lt;2.0, 2.0943951023931957, 2.186276035465284, 3.9269908169872414&gt;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; format(Vector([2, 2, 2, 2]), &#39;.3eh&#39;)</span>
<span class="terminal-output">&#39;&lt;4.000e+00, 1.047e+00, 9.553e-01, 7.854e-01&gt;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; format(Vector([0, 1, 0, 0]), &#39;0.5fh&#39;)</span>
<span class="terminal-output">&#39;&lt;1.00000, 1.57080, 0.00000, 0.00000&gt;&#39;</span></code></pre>


辅助方法 `angle(n)` 把后缀 `self[n:]` 的长度和前一个分量 `self[n - 1]` 交给 `atan2()`。最后一个角按末项符号校正。作者参考 Wikipedia 的「n-sphere」条目，把直角坐标转换公式改写成这些方法。`angles()` 依次产生第 1 到第 `len(self) - 1` 个角。`itertools.chain()` 先交出长度，再逐个交出角度。普通模式遍历原向量。两种模式都对每项调用 `format(c, fmt_spec)`，用逗号连接后加上相应的括号。


<aside class="fluent-callout" data-kind="note"><strong>按需产生角度与计算开销</strong>

`angles()` 按需计算每个角，但 `join()` 会消费全部待显示文本。这个教学实现还会为每个角重新切片并计算一次后缀长度。对有 `n` 个分量的向量，遍历过的后缀分量数是 `(n - 1) + (n - 2) + … + 1`。

</aside>


把下方完整代码保存为 `vector_v5.py`，在同一目录执行 `python3 -m doctest -v vector_v5.py`。其中原生字节的输出示例按常见的小端平台展示。

**示例 12-16 · vector_v5.py 的文档测试与完整实现**

```python
"""
多维向量，第 5 版。

构造与表示。

    >>> Vector([3.1, 4.2])
    Vector([3.1, 4.2])
    >>> Vector((3, 4, 5))
    Vector([3.0, 4.0, 5.0])
    >>> Vector(range(10))
    Vector([0.0, 1.0, 2.0, 3.0, 4.0, ...])

两个分量。

    >>> v1 = Vector([3, 4])
    >>> x, y = v1
    >>> x, y
    (3.0, 4.0)
    >>> v1
    Vector([3.0, 4.0])
    >>> v1_clone = eval(repr(v1))
    >>> v1 == v1_clone
    True
    >>> print(v1)
    (3.0, 4.0)
    >>> octets = bytes(v1)
    >>> octets
    b'd\\x00\\x00\\x00\\x00\\x00\\x00\\x08@\\x00\\x00\\x00\\x00\\x00\\x00\\x10@'
    >>> abs(v1)
    5.0
    >>> bool(v1), bool(Vector([0, 0]))
    (True, False)

用字节重建。

    >>> v1_clone = Vector.frombytes(bytes(v1))
    >>> v1_clone
    Vector([3.0, 4.0])
    >>> v1 == v1_clone
    True

三个分量。

    >>> v1 = Vector([3, 4, 5])
    >>> x, y, z = v1
    >>> x, y, z
    (3.0, 4.0, 5.0)
    >>> v1
    Vector([3.0, 4.0, 5.0])
    >>> v1_clone = eval(repr(v1))
    >>> v1 == v1_clone
    True
    >>> print(v1)
    (3.0, 4.0, 5.0)
    >>> abs(v1) # doctest: +ELLIPSIS
    7.071067811...
    >>> bool(v1), bool(Vector([0, 0, 0]))
    (True, False)

更多分量。

    >>> v7 = Vector(range(7))
    >>> v7
    Vector([0.0, 1.0, 2.0, 3.0, 4.0, ...])
    >>> abs(v7) # doctest: +ELLIPSIS
    9.53939201...

三维向量与字节往返。

    >>> v1 = Vector([3, 4, 5])
    >>> v1_clone = Vector.frombytes(bytes(v1))
    >>> v1_clone
    Vector([3.0, 4.0, 5.0])
    >>> v1 == v1_clone
    True

序列行为。

    >>> v1 = Vector([3, 4, 5])
    >>> len(v1)
    3
    >>> v1[0], v1[len(v1)-1], v1[-1]
    (3.0, 5.0, 5.0)

切片。

    >>> v7 = Vector(range(7))
    >>> v7[-1]
    6.0
    >>> v7[1:4]
    Vector([1.0, 2.0, 3.0])
    >>> v7[-1:]
    Vector([6.0])
    >>> v7[1,2]
    Traceback (most recent call last):
      ...
    TypeError: 'tuple' object cannot be interpreted as an integer

动态属性。

    >>> v7 = Vector(range(10))
    >>> v7.x
    0.0
    >>> v7.y, v7.z, v7.t
    (1.0, 2.0, 3.0)

属性读失败。

    >>> v7.k
    Traceback (most recent call last):
      ...
    AttributeError: 'Vector' object has no attribute 'k'
    >>> v3 = Vector(range(3))
    >>> v3.t
    Traceback (most recent call last):
      ...
    AttributeError: 'Vector' object has no attribute 't'
    >>> v3.spam
    Traceback (most recent call last):
      ...
    AttributeError: 'Vector' object has no attribute 'spam'

散列与平台位宽。

    >>> v1 = Vector([3, 4])
    >>> v2 = Vector([3.1, 4.2])
    >>> v3 = Vector([3, 4, 5])
    >>> v6 = Vector(range(6))
    >>> hash(v1), hash(v3), hash(v6)
    (7, 2, 1)

    >>> import sys
    >>> hash(v2) == (384307168202284039 if sys.maxsize > 2**32 else 357915986)
    True

直角坐标。

    >>> v1 = Vector([3, 4])
    >>> format(v1)
    '(3.0, 4.0)'
    >>> format(v1, '.2f')
    '(3.00, 4.00)'
    >>> format(v1, '.3e')
    '(3.000e+00, 4.000e+00)'

    >>> v3 = Vector([3, 4, 5])
    >>> format(v3)
    '(3.0, 4.0, 5.0)'
    >>> format(Vector(range(7)))
    '(0.0, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0)'

超球坐标。

    >>> format(Vector([1, 1]), 'h') # doctest: +ELLIPSIS
    '<1.414213..., 0.785398...>'
    >>> format(Vector([1, 1]), '.3eh')
    '<1.414e+00, 7.854e-01>'
    >>> format(Vector([1, 1]), '0.5fh')
    '<1.41421, 0.78540>'
    >>> format(Vector([1, 1, 1]), 'h') # doctest: +ELLIPSIS
    '<1.73205..., 0.95531..., 0.78539...>'
    >>> format(Vector([2, 2, 2]), '.3eh')
    '<3.464e+00, 9.553e-01, 7.854e-01>'
    >>> format(Vector([0, 0, 0]), '0.5fh')
    '<0.00000, 0.00000, 0.00000>'
    >>> format(Vector([-1, -1, -1, -1]), 'h') # doctest: +ELLIPSIS
    '<2.0, 2.09439..., 2.18627..., 3.92699...>'
    >>> format(Vector([2, 2, 2, 2]), '.3eh')
    '<4.000e+00, 1.047e+00, 9.553e-01, 7.854e-01>'
    >>> format(Vector([0, 1, 0, 0]), '0.5fh')
    '<1.00000, 1.57080, 0.00000, 0.00000>'
"""

from array import array
import reprlib
import math
import functools
import operator
import itertools

class Vector:
    typecode = 'd'

    def __init__(self, components):
        self._components = array(self.typecode, components)

    def __iter__(self):
        return iter(self._components)

    def __repr__(self):
        components = reprlib.repr(self._components)
        components = components[components.find('['):-1]
        return f'Vector({components})'

    def __str__(self):
        return str(tuple(self))

    def __bytes__(self):
        return (bytes([ord(self.typecode)]) +
                bytes(self._components))

    def __eq__(self, other):
        return (len(self) == len(other) and
                all(a == b for a, b in zip(self, other)))

    def __hash__(self):
        hashes = (hash(x) for x in self)
        return functools.reduce(operator.xor, hashes, 0)

    def __abs__(self):
        return math.hypot(*self)

    def __bool__(self):
        return bool(abs(self))

    def __len__(self):
        return len(self._components)

    def __getitem__(self, key):
        if isinstance(key, slice):
            cls = type(self)
            return cls(self._components[key])
        index = operator.index(key)
        return self._components[index]

    __match_args__ = ('x', 'y', 'z', 't')

    def __getattr__(self, name):
        cls = type(self)
        try:
            pos = cls.__match_args__.index(name)
        except ValueError:
            pos = -1
        if 0 <= pos < len(self._components):
            return self._components[pos]
        msg = f'{cls.__name__!r} object has no attribute {name!r}'
        raise AttributeError(msg)

    def angle(self, n):
        r = math.hypot(*self[n:])
        a = math.atan2(r, self[n-1])
        if (n == len(self) - 1) and (self[-1] < 0):
            return math.pi * 2 - a
        else:
            return a

    def angles(self):
        return (self.angle(n) for n in range(1, len(self)))

    def __format__(self, fmt_spec=''):
        if fmt_spec.endswith('h'): # hyperspherical coordinates
            fmt_spec = fmt_spec[:-1]
            coords = itertools.chain([abs(self)],
                                     self.angles())
            outer_fmt = '<{}>'
        else:
            coords = self
            outer_fmt = '({})'
        components = (format(c, fmt_spec) for c in coords)
        return outer_fmt.format(', '.join(components))

    @classmethod
    def frombytes(cls, octets):
        typecode = chr(octets[0])
        memv = memoryview(octets[1:]).cast(typecode)
        return cls(memv)
```


<aside class="fluent-callout" data-kind="tip"><strong>完整清单与前文的差异</strong>

示例 12-16 的清单没有列出 12-10 的 `__setattr__`。本节保留该清单，便于与原书核对。想沿用第 3 版的只读快捷名契约，把示例 12-10 的方法加入此类，并测试 `v.x = 10` 抛 `AttributeError` 且 `v[0]` 不变。这仍不会冻结内部数组。工程上若要作为键，可参考双链笔记中使用不可变后备存储的做法。

</aside>


这一阶段完成了自定义显示。后面的第 17 章会再用这个类解释生成器表达式，第 16 章将给向量增加中缀运算符。

### 本章小结

本章的 `Vector` 延续 `Vector2d` 的用法，构造器改为接收单个可迭代对象，与内置序列一致。实现 `__getitem__` 和 `__len__` 就能支持这里所需的序列行为。这也引出了鸭子类型语言中作为非正式接口的协议。

`my_seq[a:b:c]` 会把 `slice(a, b, c)` 传给 `__getitem__`。据此，向量的切片分支取出底层数组的相应部分，再构造新的向量。普通下标则通过 `__index__` 协议取得整数位置。

接下来用 `__getattr__` 读取 `my_vec.x` 这一类分量快捷名。给 `my_vec.x` 赋值可能建立同名字段，导致点号访问与下标访问读到不同值。分阶段示例用 `__setattr__` 拒绝这类写入。设计动态属性时，读写规则需要一起考虑，才不会发生这种不一致。

计算散列时，本章用 `functools.reduce` 依次对各分量的散列取异或，生成整个向量的散列。相等比较则借助 `zip` 和归约函数 `all`，在遇到不同分量时停止。

最后重写 `__format__`，在默认直角坐标之外支持超球坐标。转换过程用到了数学计算和几个生成器，其中生成器会在第 17 章再讲。这里的目标是让类可以像内置类型一样支持自己的格式。

作者延续第 11 章的做法，用标准对象的行为判断自己的类怎样设计更易用。第 16 章会给 `Vector` 加上中缀运算符，并借此讨论 Python 的面向对象设计。在那之前，第 13、14 章先从单个类转向用接口与继承组织多个类。

### 延伸阅读

第 11 章的对象表示和散列文档仍适用。 `reduce` 在其他语言里也称 fold、accumulate、aggregate、compress 或 inject。Wikipedia 的「Fold (higher-order function)」条目以递归数据结构为例说明用途，并列出数十种语言中的同类函数。Python 2.5 的更新说明和 PEP 357 记载了索引协议的来历。原书特别提到 NumPy 的主要创建者 Travis Oliphant，及其对科学计算工具生态的贡献。 [PEP 357](https://peps.python.org/pep-0357/)

### 作者题外话

#### 协议作为非正式接口

「面向对象」一词来自 Smalltalk 团队，他们也用 protocol 来指我们今天所说的接口。一些 Smalltalk 环境允许给方法标注协议，方便阅读文档和查找代码，语言本身并不要求类完整实现它。作者因此在面向熟悉正式接口的读者时，把这种协议称为「非正式接口」。Ruby 等动态类型语言也会形成这类运行时约定。

Python 文档里的 “file-like object” 意味着对象提供当前场景用到的文件操作。例如只读取内容的函数可以只要求 `read()`。数据模型也建议，模拟内置类型时只提供对当前对象有意义的行为，某些序列支持单项读取就足够了。这种做法体现了尽量保持接口简单的原则。若希望由静态检查器检验实现是否满足指定成员及其类型，可使用 `typing.Protocol`。下一章进一步讨论两者。

#### 鸭子类型的来历

作者认为 Ruby 社区推广了这个说法，但在 Python 邮件列表中也很早出现过鸭子比喻。章首引语来自 Alex Martelli 在 2000 年 7 月 26 日参与的一次类型检查讨论。

#### 更适合大向量的格式输出

`repr` 用来调试和日志，长度可控很重要。示例 12-16 的格式化输出则会显示全部分量。作者设想先限制默认显示的分量数，例如 30 个。超过上限时显示省略号，并约定在格式说明末尾用 `*` 请求全部数据。用户从省略号看出还有数据，再查文档了解怎样展开。


<aside class="fluent-callout" data-kind="tip"><strong>工程实操 · 默认预览，按需展开</strong>

原书把 `*` 留作设计设想。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-97de5cf34b-1/#%E5%B7%A5%E7%A8%8B%E5%AE%9E%E6%93%8D-%C2%B7-%E9%99%90%E5%88%B6%E9%95%BF%E5%BA%8F%E5%88%97%E7%9A%84%E9%BB%98%E8%AE%A4%E6%98%BE%E7%A4%BA">指标预览实操</a>，用 `islice()` 实现这个接口，验证达到上限、超过上限和显式展开三种情况。

</aside>


#### 寻找地道的求和表达式

2003 年 Python 邮件列表中，Guy Middleton 想给嵌套列表的第二列求和，最初用列表推导式、`lambda` 和 `reduce`，但他不喜欢写 `lambda`，便征求别的写法。原书脚注说明，当年 `reduce` 还是内置函数，Python 3 的演示需要从 `functools` 导入。作者还改了列表和子列表的变量名。讨论中有人建议用 NumPy 的二维切片，也有人用 `operator.add` 折叠；Evan Simpson 直接写了循环。David Eppstein 则说，想求和就该使用能直接表达“求和”的写法，不必暴露累计变量。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from functools import reduce</span>
<span class="terminal-input">&gt;&gt;&gt; from operator import add</span>
<span class="terminal-input">&gt;&gt;&gt; rows = [[1, 2, 3], [40, 50, 60], [9, 8, 7]]</span>
<span class="terminal-input">&gt;&gt;&gt; reduce(lambda a, b: a + b, [row[1] for row in rows])</span>
<span class="terminal-output">60</span>
<span class="terminal-input">&gt;&gt;&gt; reduce(lambda a, row: a + row[1], rows, 0)</span>
<span class="terminal-output">60</span>
<span class="terminal-input">&gt;&gt;&gt; reduce(add, [row[1] for row in rows], 0)</span>
<span class="terminal-output">60</span>
<span class="terminal-input">&gt;&gt;&gt; total = 0</span>
<span class="terminal-input">&gt;&gt;&gt; for row in rows:</span>
<span class="terminal-input">...     total += row[1]</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; total</span>
<span class="terminal-output">60</span>
<span class="terminal-input">&gt;&gt;&gt; sum(row[1] for row in rows)</span>
<span class="terminal-output">60</span></code></pre>


作者没有参加当年的讨论。示例中省去推导式的 `lambda` 版本是他后来为了说明另一种写法补上的，平时他自己也很少这样写。原书的 NumPy 写法由 IPython 创建者 Fernando Pérez 提出，在二维数组上直接选取第二列，所得值也为 60。使用 `operator.add` 的方案来自 Paul Rubin 和 Skip Montanaro。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import numpy as np</span>
<span class="terminal-input">&gt;&gt;&gt; arr = np.array(rows)</span>
<span class="terminal-input">&gt;&gt;&gt; int(np.sum(arr[:, 1]))</span>
<span class="terminal-output">60</span></code></pre>


许多人认为 Evan Simpson 的循环已经很有 Python 风格。Alex Martelli 甚至觉得 Guido 也可能这样写。作者很喜欢这个循环，也认同 Eppstein 希望让求和意图更直接的看法。Alex Martelli 说，求和常用到足以拥有一个内置函数。虽然他长期使用 APL，也喜欢函数式编程，仍觉得 `reduce(operator.add, ...)` 难以清楚表达求和。他随后贡献了 `sum()`。讨论约三个月后，`sum()` 成为 Python 2.3 的内置函数。当时可以先用列表推导式取出第二列。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; sum([row[1] for row in rows])</span>
<span class="terminal-output">60</span>
<span class="terminal-input">&gt;&gt;&gt; sum([])</span>
<span class="terminal-output">0</span></code></pre>


2004 年 11 月发布的 Python 2.4 加入生成器表达式后，`sum(row[1] for row in rows)` 可以直接消费每一行的第二个值，作者更喜欢这种写法。求和还有明确的空输入结果，`sum([])` 就是 0。Martelli 在同一场讨论里还指出，内置的 `reduce` 容易诱使人写出难以解释的代码。Python 3 将它移到 `functools`。本章逐项异或的例子仍适合使用它。

### 本章重点自测

1. 为什么 `Vector` 用组合持有数组？外层类负责决定哪些行为？
2. 缺少 `__iter__` 时，序列回退迭代依赖什么？何时结束？
3. `v[1:4:2]` 与 `v[1, 2]` 分别传给 `__getitem__` 什么键？
4. `slice(None, None, -1).indices(5)` 返回什么？怎样得到实际索引？
5. 为什么用 `operator.index()` 处理整数索引，浮点数 3.0 会通过吗？
6. 示例 12-9 给 `v.x` 赋值后，为什么 `v[0]` 保持原值？
7. 异或散列会怎样处理调换顺序的分量？什么时候违反散列契约？
8. 用 `all(a == b for a, b in zip(u, v))` 比较序列，为什么还要比较长度？
9. `strict=True` 何时检测长度不一致？已经产出的数据如何处理？
10. `format(v, '.2fh')` 中的 `h` 和 `.2f` 各由谁处理？
11. 两条有限数据流要按顺序配对并写入。只给写入循环加上 `strict=True`，为什么仍可能留下半批数据？如果整批能放进内存，怎样先验证配对？
12. 对含五条记录的数据源，为什么省略倒序切片的终点会读完五条，明确写终点 `-1` 却一条也不读？怎样避免把归一化的终点再次当成下标？
13. 日志子类构造器新增了必填的 `source`。如果父类用 `type(self)(rows)` 构造切片会发生什么？如何验证空切片也遵守原来的来源约定？
14. 指标预览上限是三项。怎样让 `.2f*` 输出全部数值，但仍由每个值自己的格式化方法解释 `.2f`？三项和四项的默认输出如何区分？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. 数组负责紧凑存储和切片细节；外层决定返回类型、快捷属性与其他公开操作。
2. 依次尝试 `__getitem__(0)`、`__getitem__(1)` 等，由 `IndexError` 表示结束。
3. 分别是 `slice(1, 4, 2)` 和元组 `(1, 2)`。
4. `(4, -1, -1)`，交给 `range(*...)` 得到 4、3、2、1、0。
5. 它只接收能无损提供整数索引的类型。普通 `float` 无 `__index__`，3.0 也不行。
6. 赋值新建了实例字段，后备的 `__getattr__` 不再运行；数组没有被修改。
7. 调换顺序常产生碰撞，碰撞本身允许。若两个比较相等的对象用不同散列算法得到不同值，才违反契约。
8. `zip` 在最短输入结束时停止；相同前缀并不代表长度也相同。
9. 迭代到其中一个提前结束时才报错；先前已经产出的元素或执行的副作用不会撤销。
10. 向量识别并去掉 `h`，转换为长度和角；每个浮点值再按 `.2f` 显示。
11. 长度差异在迭代到缺项时才暴露，前面的配对可能已经写入。先用 `list(zip(left, right, strict=True))` 完整消费，成功后再写入。写入本身可能失败时，还要按业务要求使用事务或定义补偿动作。
12. 省略时，归一化终点是首项之前的排除边界。明确写 `-1` 时，它作为负下标换算为最后一项的位置，与倒序的默认起点相同，所以范围为空。将 `indices()` 的结果交给 `range(*...)`，就能按实际索引逐项读取。
13. 子类构造器会因缺少 `source` 抛出 `TypeError`。父类可把创建切片结果委托给一个方法，让子类传入原来源。测试要同时检查切片后仍是日志子类、行为空、来源等于原对象的来源。
14. 外层对象检查并去掉末尾的 `*`，遍历全部数据，把剩下的 `.2f` 交给每个值。没有 `*` 时只格式化前三项。总数为三时显示三项，总数为四时在三项后加省略号。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7bc61cf62b-1/">第 13 章 接口、协议和抽象基类</a>
