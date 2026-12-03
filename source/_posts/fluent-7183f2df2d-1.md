---
title: 第 11 章 Python 风格的对象
date: '2026-11-30 08:14:00'
description: Python 学习笔记，第 11 章 Python 风格的对象。
cover: /images/covers/fluent-7183f2df2d-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: f89ae215cccb90cd
obsidian_day: '2026-11-30'
obsidian_order: 15
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>代欧奇希斯（第三世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a162247a69-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-82cd79100c-1/">下一章</a>

## 对象表示与向量协议

### 本章重点线索

- 跟着二维向量，看 `repr()`、`str()`、`bytes()`、`format()` 分别调用哪个协议。
- 对照实例方法、类方法和静态方法的绑定，理解替代构造器为何用 `cls`。
- 用只读属性保护参与相等与散列的字段，再验证作为字典键的条件。
- 跟踪 `__match_args__`、双下划线名称改写、实例字典与 `__slots__`。
- 理解普通类属性、实例遮蔽与子类覆盖，区分值语义和导出配置。

> 一套库或框架有 Python 风格，就是让 Python 程序员尽可能轻松、自然地弄懂怎样完成一项任务。<br>
> ——Martijn Faassen（曾开发 Python 和 JavaScript 框架），《What is Pythonic?》

有了 Python 数据模型，自定义类型也可以像内置类型那样自然地参与语言操作。按鸭子类型的思路，实现所需方法即可，无须为了支持这些行为而从某个内置类继承。应用类通常用不到本章演示的这么多特殊方法；在为其他开发者编写库或框架时，符合常见语言习惯会让对象更容易使用。

本章从第 1 章结尾接着讲，介绍多种 Python 对象常用的特殊方法。我们会完成以下工作。

- 支持 `repr()`、`bytes()` 等内置转换入口。适合的类型也能提供 `complex()` 等数值转换。
- 用类方法实现替代构造器。
- 扩展 f-string、`format()` 和 `str.format()` 共用的格式说明。
- 提供只读属性。
- 让对象可哈希，从而用作集合成员和字典键。
- 用 `__slots__` 节省内存。

这些功能会逐步加到二维欧氏向量 `Vector2d` 中。它是第 12 章多维向量的基础。开发途中会停下来讨论两个主题。一是怎样使用 `classmethod` 和 `staticmethod`，二是 Python 私有与受保护属性的用法、惯例及局限。

### 本章有哪些新增内容

第二版增加题记，并在章首解释什么是 Python 风格。第一版把这个概念放在章末讨论。格式化一节补了 Python 3.6 引入的 f-string。它使用与 `format()` 及 `str.format()` 兼容的格式规范，所以已有的 `__format__` 仍然适用。原书说其余内容变化很小。这里的大部分特殊方法自 Python 3.0 以来沿用至今，许多核心思想可追溯到 Python 2.2。本章还给出需要 Python 3.10 的位置类模式示例。

### 对象的表示

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-97de5cf34b-1/">先修 · 字符串表示与格式化</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7db336c5ae-1/">概念 · 对象表示与二进制协议</a>

`repr()` 面向开发者，交互控制台和调试器通常用它展示对象。`str()` 面向阅读输出的人，`print()` 使用这一表示。两者分别由 `__repr__` 和 `__str__` 支持。Python 还能用 `bytes()` 调用 `__bytes__` 得到二进制表示。使用 `format()` 或没有显式转换标记的替换字段时，格式说明交给对象类型的 `__format__`。Python 3 的三个文本表示方法都应返回 `str`，`__bytes__` 则返回 `bytes`。

### 再看向量类

用与第 1 章类似的 `Vector2d` 展示这些协议。先看它用起来是什么样子。

**示例 11-1 · 同一向量的多种表示**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v1 = Vector2d(3, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; print(v1.x, v1.y)</span>
<span class="terminal-output">3.0 4.0</span>
<span class="terminal-input">&gt;&gt;&gt; x, y = v1</span>
<span class="terminal-input">&gt;&gt;&gt; x, y</span>
<span class="terminal-output">(3.0, 4.0)</span>
<span class="terminal-input">&gt;&gt;&gt; v1</span>
<span class="terminal-output">Vector2d(3.0, 4.0)</span>
<span class="terminal-input">&gt;&gt;&gt; v1_clone = eval(repr(v1))</span>
<span class="terminal-input">&gt;&gt;&gt; v1 == v1_clone</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; print(v1)</span>
<span class="terminal-output">(3.0, 4.0)</span>
<span class="terminal-input">&gt;&gt;&gt; octets = bytes(v1)</span>
<span class="terminal-input">&gt;&gt;&gt; octets</span>
<span class="terminal-output">b&#39;d\x00\x00\x00\x00\x00\x00\x08@\x00\x00\x00\x00\x00\x00\x10@&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; abs(v1)</span>
<span class="terminal-output">5.0</span>
<span class="terminal-input">&gt;&gt;&gt; bool(v1), bool(Vector2d(0, 0))</span>
<span class="terminal-output">(True, False)</span></code></pre>


坐标可以直接读，可迭代意味着可解包。由于这个 `repr` 刻意模仿构造表达式，书中用 `eval(repr(v1))` 证明它能重建同值对象。这个演示只使用自己控制的表达式。日常复制可以用适当的构造函数或 `copy.copy()`，外部文本应使用明确定义的解析器。 `abs()` 算欧氏长度，零向量的布尔值为假。字节转义序列依赖本机表示。

**示例 11-2 · vector2d_v0.py 的基本特殊方法**

```python
from array import array
import math


class Vector2d:
    typecode = 'd'

    def __init__(self, x, y):
        self.x = float(x)
        self.y = float(y)

    def __iter__(self):
        return (i for i in (self.x, self.y))

    def __repr__(self):
        class_name = type(self).__name__
        return '{}({!r}, {!r})'.format(class_name, *self)

    def __str__(self):
        return str(tuple(self))

    def __bytes__(self):
        return (bytes([ord(self.typecode)]) +
                bytes(array(self.typecode, self)))

    def __eq__(self, other):
        return tuple(self) == tuple(other)

    def __abs__(self):
        return math.hypot(self.x, self.y)

    def __bool__(self):
        return bool(abs(self))
```

构造时把坐标转成 `float`，使不适合的实参尽早报错。`__iter__` 交出按 `x`、`y` 顺序产出值的迭代器。`__repr__` 通过实际类型取得类名，并用 `!r` 格式化坐标；`__str__` 直接显示坐标组成的元组。二进制前缀是 `typecode` 的单字节值，后面接两个坐标的 `array` 原生字节。 `math.hypot(x, y)` 是直角三角形的斜边长度；用其结果判定向量真值。

书中的脚注还给出一种等效写法。用生成器函数依次交出两个坐标，解包和 `tuple(v1)` 都会按这个顺序取值。第 17 章会进一步解释迭代器协议和 `yield`。

```python
def __iter__(self):
    yield self.x
    yield self.y
```


<aside class="fluent-callout" data-kind="note"><strong>教学版相等比较</strong>

`tuple(other)` 让相同元素的列表、元组也能与向量比较相等；不可迭代实参可能让比较抛出 `TypeError`。这会影响值类型的相等契约。第 16 章讨论何时返回 `NotImplemented`，让 Python 尝试另一侧的比较。

</aside>


## 构造、格式化与散列契约

### 替代构造器

既然能导出字节，就需要从字节还原。原书从 `array.array.frombytes` 得到命名灵感。标准库中的 `array.frombytes()` 实际是向现有数组追加原生字节的实例方法；这个向量版本用类方法创建新对象。 [Python 标准库 · array](https://docs.python.org/3.10/library/array.html#array.array.frombytes)

**示例 11-3 · 加入 frombytes 类方法**

```python
@classmethod
def frombytes(cls, octets):
    typecode = chr(octets[0])
    memv = memoryview(octets[1:]).cast(typecode)
    return cls(*memv)
```

第一个字节给出类型码，`memoryview.cast()` 将剩余字节解释为相应元素格式，解包后交给当前类构造。`octets[1:]` 在输入是 `bytes` 时会产生切片副本。本例采用原生字节序和浮点表示，适合同平台演示；跨机器协议还需固定字节序、长度和版本，并在解包前校验。完整例子里的 `frombytes` 以 `cls` 实例化，因此子类继承它时可以重建子类。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 保存的数据还要能被下一版读取</strong>

到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7db336c5ae-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E6%96%B0%E7%89%88%E5%9D%90%E6%A0%87%E8%AF%BB%E5%8F%96%E6%97%A7%E6%95%B0%E6%8D%AE">坐标协议升级实操</a>，用确切的字节串验证新版读取器如何兼容旧字段、给新增字段填默认值，以及怎样拒绝未知版本。

</aside>


### classmethod 与 staticmethod

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-6f698fe7a3-1/">概念 · 方法绑定与替代构造器</a>

作者指出，写作当时的 Python 官方教程没有介绍这两个装饰器。熟悉 Java 的读者可能会问，为何 Python 需要两个。区别在它们怎样绑定第一个实参。 `classmethod` 将访问它的类绑定成第一个参数，惯例写 `cls`，通过实例访问也会得到相应的类。`staticmethod` 不额外传入实例或类，只是把普通可调用对象放在类的名字空间里。

**示例 11-4 · 对照两类方法的参数**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; class Demo:</span>
<span class="terminal-input">...     @classmethod</span>
<span class="terminal-input">...     def klassmeth(*args):</span>
<span class="terminal-input">...         return args</span>
<span class="terminal-input">...     @staticmethod</span>
<span class="terminal-input">...     def statmeth(*args):</span>
<span class="terminal-input">...         return args</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; Demo.klassmeth()</span>
<span class="terminal-output">(&lt;class &#39;__main__.Demo&#39;&gt;,)</span>
<span class="terminal-input">&gt;&gt;&gt; Demo.klassmeth(&#39;spam&#39;)</span>
<span class="terminal-output">(&lt;class &#39;__main__.Demo&#39;&gt;, &#39;spam&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; Demo.statmeth()</span>
<span class="terminal-output">()</span>
<span class="terminal-input">&gt;&gt;&gt; Demo.statmeth(&#39;spam&#39;)</span>
<span class="terminal-output">(&#39;spam&#39;,)</span></code></pre>


作者认为替代构造器常需要 `classmethod`；单纯的辅助函数通常放在模块顶层也同样清楚。审阅者 Leonardo Rochael 则认为静态方法有更多实际用途，并推荐 Julien Danjou 的《The Definitive Guide on How to Use Static, Class or Abstract Methods in Python》。作者也推荐这篇文章，读后仍认为自己很少需要静态方法。

### 格式化显示

`format(value, spec)` 把说明交给对象类型的 `__format__`。在 `'{0.mass:5.3e}'` 中，`0.mass` 选择字段，而 `5.3e` 指定该值如何显示。f-string 的字段部分可以是表达式。若有 `!r`、`!s` 或 `!a`，会先转换值，再对转换结果应用格式说明。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; brl = 1 / 4.82</span>
<span class="terminal-input">&gt;&gt;&gt; brl</span>
<span class="terminal-output">0.20746887966804978</span>
<span class="terminal-input">&gt;&gt;&gt; format(brl, &#39;0.4f&#39;)</span>
<span class="terminal-output">&#39;0.2075&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; &#39;1 BRL = &#123;rate:0.2f&#125; USD&#39;.format(rate=brl)</span>
<span class="terminal-output">&#39;1 BRL = 0.21 USD&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; f&#39;1 USD = &#123;1 / brl:0.2f&#125; BRL&#39;</span>
<span class="terminal-output">&#39;1 USD = 4.82 BRL&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; format(42, &#39;b&#39;)</span>
<span class="terminal-output">&#39;101010&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; format(2 / 3, &#39;.1%&#39;)</span>
<span class="terminal-output">&#39;66.7%&#39;</span></code></pre>


汇率例子中，`rate` 选择实参，`1 / brl` 计算要显示的值，两处冒号后的 `0.2f` 才是格式说明。以 `{0.mass:5.3e}` 为例，左边 `0.mass` 用于定位第一个位置实参的 `mass` 属性，右边 `5.3e` 才交给格式化方法。f-string 左边可以写表达式。按作者的教学经验，初学时可先练只接收格式说明的 `format()`，再学习替换字段的 `!s`、`!r`、`!a` 等转换标记。格式字符串需要由别处提供时，`str.format()` 仍很有用。

不同类型可以自行解释格式说明。整数支持二进制和十六进制代码，浮点数支持定点及百分比。`datetime` 的格式代码与 `strftime()` 相同。下面用固定时间复现书中的输出。最后一行的 `PM` 来自当前区域设置，此处用 C 区域设置。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from datetime import datetime</span>
<span class="terminal-input">&gt;&gt;&gt; now = datetime(2022, 1, 1, 18, 49, 5)</span>
<span class="terminal-input">&gt;&gt;&gt; format(now, &#39;%H:%M:%S&#39;)</span>
<span class="terminal-output">&#39;18:49:05&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; &quot;It&#39;s now &#123;:%I:%M %p&#125;&quot;.format(now)</span>
<span class="terminal-output">&quot;It&#39;s now 06:49 PM&quot;</span></code></pre>


将示例 11-2 保存为 `vector2d_v0.py` 并导入 `Vector2d`。这一版继承 `object.__format__`，空说明会得到 `str(v1)`。给它非空说明会抛出 `TypeError`。下面是本机 CPython 3.10 的异常文本。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v1 = Vector2d(3, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; format(v1)</span>
<span class="terminal-output">&#39;(3.0, 4.0)&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; format(v1, &#39;.3f&#39;)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">TypeError: unsupported format string passed to Vector2d.__format__</span></code></pre>


接下来给向量定义自己的格式化逻辑，先把说明分别交给两个浮点坐标。

**示例 11-5 · 把说明分别应用到直角坐标分量**

```python
# inside the Vector2d class

def __format__(self, fmt_spec=''):
    components = (format(c, fmt_spec) for c in self)
    return '({}, {})'.format(*components)
```

把示例 11-5 的方法放进类定义后，重新创建 `v1`。空说明、定点和科学记数法都沿用浮点数的规则，各自应用到两个坐标。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v1 = Vector2d(3, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; format(v1)</span>
<span class="terminal-output">&#39;(3.0, 4.0)&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; format(v1, &#39;.2f&#39;)</span>
<span class="terminal-output">&#39;(3.00, 4.00)&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; format(v1, &#39;.3e&#39;)</span>
<span class="terminal-output">&#39;(3.000e+00, 4.000e+00)&#39;</span></code></pre>


接下来约定以 `p` 结尾时显示极坐标 `<r, θ>`。其中 `r = abs(self)` 是长度，`θ` 是弧度制的极角。去掉 `p` 后剩下的格式说明仍分别交给这两个浮点值。作者选 `p` 是为了避免与常见内置表示码混淆，不同类型可以自行解释同一个字符。

```python
# inside the Vector2d class

def angle(self):
    return math.atan2(self.y, self.x)
```

**示例 11-6 · 识别 p 后缀并显示极坐标**

```python
def __format__(self, fmt_spec=''):
    if fmt_spec.endswith('p'):
        fmt_spec = fmt_spec[:-1]
        coords = (abs(self), self.angle())
        outer_fmt = '<{}, {}>'
    else:
        coords = self
        outer_fmt = '({}, {})'
    components = (format(c, fmt_spec) for c in coords)
    return outer_fmt.format(*components)
```

同时加入 `angle()` 和示例 11-6 的新版 `__format__`，再试下面三个格式。也可以直接使用示例 11-11 的完整代码。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; format(Vector2d(1, 1), &#39;p&#39;)</span>
<span class="terminal-output">&#39;&lt;1.4142135623730951, 0.7853981633974483&gt;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; format(Vector2d(1, 1), &#39;.3ep&#39;)</span>
<span class="terminal-output">&#39;&lt;1.414e+00, 7.854e-01&gt;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; format(Vector2d(1, 1), &#39;0.5fp&#39;)</span>
<span class="terminal-output">&#39;&lt;1.41421, 0.78540&gt;&#39;</span></code></pre>


标准整数格式使用 `bcdoxXn` 中的代码，浮点数使用 `eEfFgGn%`，字符串使用 `s`。作者特意给极坐标选了未出现在这些列表里的 `p`。各类型独立解释代码，但同一个字母含义不同时，调用者容易误会。空的分量格式说明保留浮点数的默认显示。`.3ep` 和 `0.5fp` 分别用科学记数法和五位小数显示同一对极坐标。下一节给向量增加散列支持，让它能作为集合元素或字典键。


<aside class="fluent-callout" data-kind="tip"><strong>实操 · 格式说明最终交给谁</strong>

`f'{v:>10}'` 会按当前向量的规则对齐各个坐标，`f'{v!r:>24}'` 会把整个 `repr(v)` 右对齐。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-97de5cf34b-1/#%E5%B7%A5%E7%A8%8B%E5%AE%9E%E6%93%8D-%C2%B7-%E5%AF%B9%E9%BD%90%E6%95%B0%E5%80%BC%E6%88%96%E6%95%B4%E6%9D%A1%E8%B0%83%E8%AF%95%E6%96%87%E6%9C%AC">读数格式化实操</a> 验证两条路径。

</aside>


### 可哈希的 Vector2d

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-d7346223f3-1/">概念 · 值对象的相等与散列</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-10b821b8a1-1/">复习 · 可哈希性与字典查找</a>

之前版本定义了 `__eq__`，没有声明兼容的 `__hash__`，因此 `hash(v1)` 及 `{v1}` 会抛 `TypeError`。要让向量以坐标为值语义进入集合，必须让相等对象拥有相同散列，并在对象用作键期间保持比较和散列依据稳定。

将示例 11-2 保存为 `vector2d_v0.py`。先观察旧版定义相等比较后的默认行为。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from vector2d_v0 import Vector2d</span>
<span class="terminal-input">&gt;&gt;&gt; v1 = Vector2d(3, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; hash(v1)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">TypeError: unhashable type: &#39;Vector2d&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; set([v1])</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">TypeError: unhashable type: &#39;Vector2d&#39;</span></code></pre>


当前还能随意写 `v1.x = 7`。作者先改为只读属性，处理最常见的误改。双下划线字段用于类内部，公共属性只提供 getter。原有读取代码仍然写 `self.x`、`self.y`。

**示例 11-7 · 前置双下划线字段与只读属性**

```python
class Vector2d:
    typecode = 'd'

    def __init__(self, x, y):
        self.__x = float(x)
        self.__y = float(y)

    @property
    def x(self):
        return self.__x

    @property
    def y(self):
        return self.__y

    def __iter__(self):
        return (i for i in (self.x, self.y))

    # remaining methods: same as previous Vector2d
```

**示例 11-8 · 对坐标元组取散列**

```python
# inside class Vector2d:

def __hash__(self):
    return hash((self.x, self.y))
```

`__hash__` 返回整数。坐标也用于相等比较，所以按相同顺序组成元组取散列。不同对象可能散列碰撞；值相等时才要求散列一致。只读属性保护正常调用路径，与绝对不可变是两层要求。这里也可考虑新增 `__int__`、`__float__` 或 `__complex__` 以支持适合该类型的转换，作者将复数转换留作练习。 [Python 数据模型 · __hash__](https://docs.python.org/3.10/reference/datamodel.html#object.__hash__)

把后面的完整示例 11-11 保存为 `vector2d_v3.py`，再对照验证新版。异常末行采用 CPython 3.10.13 的显示，散列直接检查等值关系，集合转成排序后的坐标输出。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from vector2d_v3 import Vector2d</span>
<span class="terminal-input">&gt;&gt;&gt; v1 = Vector2d(3, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; v1.x, v1.y</span>
<span class="terminal-output">(3.0, 4.0)</span>
<span class="terminal-input">&gt;&gt;&gt; v1.x = 7</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">AttributeError: can&#39;t set attribute &#39;x&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; hash(v1) == hash(Vector2d(3, 4))</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; v2 = Vector2d(3.1, 4.2)</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(tuple(v) for v in &#123;v1, v2&#125;)</span>
<span class="terminal-output">[(3.0, 4.0), (3.1, 4.2)]</span></code></pre>


原书也直接在交互环境对 `v1`、`v2` 求散列，再显示含两个向量的集合。下面保留书中的一次输出。散列整数及集合的显示次序依运行环境而定；可运行的检查以同值向量散列相同、集合能容纳这两个不同向量为准。


<pre class="fluent-terminal"><code><span class="terminal-output">&gt;&gt;&gt; hash(v1), hash(v2)</span>
<span class="terminal-output">(1079245023883434373, 1994163070182233067)</span>
<span class="terminal-output">&gt;&gt;&gt; &#123;v1, v2&#125;</span>
<span class="terminal-output">&#123;Vector2d(3.1, 4.2), Vector2d(3.0, 4.0)&#125;</span></code></pre>


## 位置模式匹配与 Vector2d 实现

### 支持位置模式匹配

`Vector2d` 已能使用关键字类模式，因为运行时可通过名字访问属性。模式按书写顺序尝试，所以零向量须先于横向、竖向判定。

**示例 11-9 · 用关键字类模式判断方向**

```python
def keyword_pattern_demo(v: Vector2d) -> None:
    match v:
        case Vector2d(x=0, y=0):
             print(f'{v!r} is null')
        case Vector2d(x=0):
             print(f'{v!r} is vertical')
        case Vector2d(y=0):
             print(f'{v!r} is horizontal')
        case Vector2d(x=x, y=y) if x==y:
             print(f'{v!r} is diagonal')
        case _:
             print(f'{v!r} is awesome')
```

未声明 `__match_args__` 时，这个类还不能接受位置子模式。用旧版执行下列代码，错误在匹配阶段出现。原书列出的错误消息称传入了一个位置子模式，实际语法中 `_` 和 `0` 各占一个位置，CPython 3.10.13 报告两个。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from vector2d_v0 import Vector2d</span>
<span class="terminal-input">&gt;&gt;&gt; match Vector2d(1, 0):</span>
<span class="terminal-input">...     case Vector2d(_, 0):</span>
<span class="terminal-input">...         print(&#39;horizontal&#39;)</span>
<span class="terminal-input">...</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">TypeError: Vector2d() accepts 0 positional sub-patterns (2 given)</span></code></pre>


定义 `__match_args__ = ('x', 'y')` 后，位置按访问的属性名映射。这个顺序是公开契约，可以只声明部分属性。例如，若构造器把必填参数和可选参数都保存为实例属性，可以只为必填参数对应的属性提供位置匹配。在示例 11-10 运行前，使用示例 11-11 的新版 `Vector2d`。

**示例 11-10 · 用位置类模式判断方向**

```python
def positional_pattern_demo(v: Vector2d) -> None:
    match v:
        case Vector2d(0, 0):
            print(f'{v!r} is null')
        case Vector2d(0):
            print(f'{v!r} is vertical')
        case Vector2d(_, 0):
            print(f'{v!r} is horizontal')
        case Vector2d(x, y) if x==y:
            print(f'{v!r} is diagonal')
        case _:
            print(f'{v!r} is awesome')
```

`Vector2d(0)` 只检查 `x`；`Vector2d(_, 0)` 检查 `y`，下划线不绑定。带 `if x == y` 的守卫在结构匹配成功后计算。上述两例均需要 Python 3.10。

### 第 3 版 Vector2d 的完整代码

现在把各段拼起来。原书文档字符串内含可用 doctest 运行的例子，覆盖读属性、解包、文本与字节表示、反序列化、真值、格式、极角和散列。

把下方完整代码保存为 `vector2d_v3.py`，在该目录执行 `python3 -m doctest -v vector2d_v3.py`。字节显示示例沿用常见的小端平台，源码里的注释标出依赖机器的部分。

**示例 11-11 · vector2d_v3.py 完整实现**

```python
"""
二维向量。交互示例可以使用 doctest 运行。
字节显示采用两个 8 字节双精度浮点数的小端表示。

>>> v1 = Vector2d(3, 4)
>>> print(v1.x, v1.y)
3.0 4.0
>>> x, y = v1
>>> x, y
(3.0, 4.0)
>>> v1
Vector2d(3.0, 4.0)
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
>>> bool(v1), bool(Vector2d(0, 0))
(True, False)

从字节重建对象。

>>> v1_clone = Vector2d.frombytes(bytes(v1))
>>> v1_clone
Vector2d(3.0, 4.0)
>>> v1 == v1_clone
True

格式化直角坐标。

>>> format(v1)
'(3.0, 4.0)'
>>> format(v1, '.2f')
'(3.00, 4.00)'
>>> format(v1, '.3e')
'(3.000e+00, 4.000e+00)'

角度。

>>> Vector2d(0, 0).angle()
0.0
>>> Vector2d(1, 0).angle()
0.0
>>> epsilon = 10**-8
>>> abs(Vector2d(0, 1).angle() - math.pi/2) < epsilon
True
>>> abs(Vector2d(1, 1).angle() - math.pi/4) < epsilon
True

格式化极坐标。

>>> format(Vector2d(1, 1), 'p') # doctest: +ELLIPSIS
'<1.414213..., 0.785398...>'
>>> format(Vector2d(1, 1), '.3ep')
'<1.414e+00, 7.854e-01>'
>>> format(Vector2d(1, 1), '0.5fp')
'<1.41421, 0.78540>'

只读属性。

>>> v1.x, v1.y
(3.0, 4.0)
>>> v1.x = 123
Traceback (most recent call last):
  ...
AttributeError: can't set attribute 'x'

可哈希性。

>>> v1 = Vector2d(3, 4)
>>> v2 = Vector2d(3.1, 4.2)
>>> len({v1, v2})
2
"""

from array import array
import math

class Vector2d:
    __match_args__ = ('x', 'y')

    typecode = 'd'

    def __init__(self, x, y):
        self.__x = float(x)
        self.__y = float(y)

    @property
    def x(self):
        return self.__x

    @property
    def y(self):
        return self.__y

    def __iter__(self):
        return (i for i in (self.x, self.y))

    def __repr__(self):
        class_name = type(self).__name__
        return '{}({!r}, {!r})'.format(class_name, *self)

    def __str__(self):
        return str(tuple(self))

    def __bytes__(self):
        return (bytes([ord(self.typecode)]) +
                bytes(array(self.typecode, self)))

    def __eq__(self, other):
        return tuple(self) == tuple(other)

    def __hash__(self):
        return hash((self.x, self.y))

    def __abs__(self):
        return math.hypot(self.x, self.y)

    def __bool__(self):
        return bool(abs(self))

    def angle(self):
        return math.atan2(self.y, self.x)

    def __format__(self, fmt_spec=''):
        if fmt_spec.endswith('p'):
            fmt_spec = fmt_spec[:-1]
            coords = (abs(self), self.angle())
            outer_fmt = '<{}, {}>'
        else:
            coords = self
            outer_fmt = '({}, {})'
        components = (format(c, fmt_spec) for c in coords)
        return outer_fmt.format(*components)

    @classmethod
    def frombytes(cls, octets):
        typecode = chr(octets[0])
        memv = memoryview(octets[1:]).cast(typecode)
        return cls(*memv)
```

这个类是为演示多种特殊方法而写的。业务对象只需支持其使用场景要求的行为；公开库可以针对程序员自然会尝试的操作补相应的协议。

## 私有约定、实例布局与类属性

### Python 的私有与「受保护」属性

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-2f64fc08f0-1/">概念 · 名称改写与子类字段冲突</a>

设基类 `Dog` 内部用 `mood`，子类 `Beagle` 写了自己的同名字段。两段代码操作同一个实例时，子类就可能覆盖继承的方法要读取的状态。写成 `__mood` 后，Python 在生成代码前按标识符出现的类定义改写名称（name mangling）。两边分别得到 `_Dog__mood` 和 `_Beagle__mood`，因而能共存。规则针对至少两个前导下划线、结尾至多一个下划线的名字。`__repr__` 两端都有两个下划线，仍用原名。[Python 语言参考 · 标识符](https://docs.python.org/3.10/reference/expressions.html#identifiers-names)

继续使用示例 11-11 的无槽版 `Vector2d`，可以从实例字典观察两个坐标的存储名称。

**示例 11-12 · 查看名称改写后的实际字段**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v1 = Vector2d(3, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; v1.__dict__</span>
<span class="terminal-output">&#123;&#39;_Vector2d__x&#39;: 3.0, &#39;_Vector2d__y&#39;: 4.0&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; v1._Vector2d__x</span>
<span class="terminal-output">3.0</span></code></pre>


使用改写后的名字可以检查调试或序列化相关的问题，也能直接给这个名字赋值。这样会绕过公开的只读属性，并可能改变对象的相等与散列结果。名称改写的作用是减少误用，实际的权限检查由系统边界负责。

<img src="/images/fluent-python/307aed7ace2567bc.webp" alt="图11-1 带防误触盖的开关">

*图 11-1 · 带盖开关。防护盖隔开日常操作中的误触，类比内部属性与公开接口的约定。*

一些 Python 程序员觉得 `self.__x` 难读，更愿意写 `self._x`，由调用方遵守内部属性的约定。曾参与创建 pip、virtualenv 等项目的 Ian Bicking 在《Paste Style Guide》建议，担心撞名时可以显式加上类名，例如 `_MyThing_blahblah`，便于从源码直接看出实际名称。

单前导下划线不会改变常规属性查找。作者把这个惯例比作把常量写成全大写。Python 文档有时称这类字段为「受保护」属性，例如 `gettext` 的文档，也有人称它们为「私有」属性。模块顶层另有一条规则。模块没有声明 `__all__` 时，`from module import *` 跳过下划线开头的名字，显式导入仍可按名访问。

本例的坐标靠内部命名与只读属性减少意外修改，所以原文在「私有」和「不可变」上加了引号。下一节讨论 `__slots__`，它是一项改变内部存储布局的类属性，可能显著改变内存使用量，对公开接口的影响通常较小。

### 用 __slots__ 节省内存

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bee87abc2d-1/">概念 · 实例字典、槽位与弱引用</a>

普通自定义实例通常支持 `__dict__`。类创建时声明 `__slots__` 可为名字建立专用槽位，典型 CPython 实现用固定位置保存引用。在继承链未提供实例字典且本类也未明确请求时，实例不再拥有任意添加字段的实例字典。

<img src="/images/fluent-python/f049981f5dc72283.webp" alt="学习补图11-A 实例字典和槽位">

*学习补图 · 同样的公开字段 `x` 和 `y`，可由实例字典保存，也可由类声明的槽位保存。图用布局说明差异，实际内存用量取决于实现与负载。*

**示例 11-13 · Pixel 使用固定槽位**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; class Pixel:</span>
<span class="terminal-input">...     __slots__ = (&#39;x&#39;, &#39;y&#39;)</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; p = Pixel()</span>
<span class="terminal-input">&gt;&gt;&gt; p.__dict__</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">AttributeError: &#39;Pixel&#39; object has no attribute &#39;__dict__&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; p.x = 10</span>
<span class="terminal-input">&gt;&gt;&gt; p.y = 20</span>
<span class="terminal-input">&gt;&gt;&gt; p.color = &#39;red&#39;</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">AttributeError: &#39;Pixel&#39; object has no attribute &#39;color&#39;</span></code></pre>


槽声明须在创建类时就存在，后来改 `__slots__` 变量不会重建布局。列表和元组都能列出槽名，作者偏好用元组来表达声明完成后无须修改。槽属性仍用常规点号读写。

**示例 11-14 · 未再次声明槽的 OpenPixel**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; class OpenPixel(Pixel):</span>
<span class="terminal-input">...      pass</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; op = OpenPixel()</span>
<span class="terminal-input">&gt;&gt;&gt; op.__dict__</span>
<span class="terminal-output">&#123;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; op.x = 8</span>
<span class="terminal-input">&gt;&gt;&gt; op.__dict__</span>
<span class="terminal-output">&#123;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; op.x</span>
<span class="terminal-output">8</span>
<span class="terminal-input">&gt;&gt;&gt; op.color = &#39;green&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; op.__dict__</span>
<span class="terminal-output">&#123;&#39;color&#39;: &#39;green&#39;&#125;</span></code></pre>


子类仍继承 `x`、`y` 槽，但由于未声明自己的 `__slots__`，实例可能重新获得字典。设置 `x` 继续用父类的槽；`color` 则进入字典。若基类链都没有字典，子类可用 `__slots__ = ()` 不加字段，或在槽中列出自己增加的名字。

**示例 11-15 · ColorPixel 增加 color 槽**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; class ColorPixel(Pixel):</span>
<span class="terminal-input">...     __slots__ = (&#39;color&#39;,)</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; cp = ColorPixel()</span>
<span class="terminal-input">&gt;&gt;&gt; cp.__dict__</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">AttributeError: &#39;ColorPixel&#39; object has no attribute &#39;__dict__&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; cp.x = 2</span>
<span class="terminal-input">&gt;&gt;&gt; cp.color = &#39;blue&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; cp.flavor = &#39;banana&#39;</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">AttributeError: &#39;ColorPixel&#39; object has no attribute &#39;flavor&#39;</span></code></pre>


单元素元组记得逗号。槽位与实例字典可以共存。在槽中加入 `'__dict__'` 后，已有槽名仍把值存入槽位，动态添加的属性则存进字典。这也能满足 `cached_property` 对可写实例字典的需求。实际节省多少内存取决于固定属性、动态属性的数量及其使用方式。作者提醒，若没有实际收益，额外维护槽位和字典的复杂度就白费了。若想让尚未从父类获得弱引用能力的有槽实例支持 `weakref.ref()`，可加入 `'__weakref__'`。 [Python 数据模型 · __slots__](https://docs.python.org/3.10/reference/datamodel.html#object.__slots__)


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 查看缓存实际存在哪里</strong>

`cached_property` 会把计算结果写到实例字典里的同名键。只声明普通槽位时，首次读取会因为缺少可写实例字典而失败。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bee87abc2d-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E8%AE%A9%E6%A7%BD%E4%BD%8D%E5%92%8C%E7%BC%93%E5%AD%98%E5%B1%9E%E6%80%A7%E5%85%B1%E5%AD%98">传感器统计练习</a>，查看 `vars(record)`、验证计算结果的复用，并测试数据替换后的缓存失效。

</aside>


#### 简单测量槽位节省的内存

**示例 11-16 · 带槽的 Vector2d**

```python
class Vector2d:
    __match_args__ = ('x', 'y')
    __slots__ = ('__x', '__y')

    typecode = 'd'
    # methods are the same as previous version
```

`__match_args__` 仍列公共属性，用于类模式。`__slots__` 列的是实际承载状态的私有字段，二者可用不同的名字。

**示例 11-17 · 原书 mem_test.py 的千万对象实验记录**


<pre class="fluent-terminal"><code><span class="terminal-input">$ time python3 mem_test.py vector2d_v3</span>
<span class="terminal-output">Selected Vector2d type: vector2d_v3.Vector2d</span>
<span class="terminal-output">Creating 10,000,000 Vector2d instances</span>
<span class="terminal-output">Initial RAM usage:      6,983,680</span>
<span class="terminal-output">  Final RAM usage: 1,666,535,424</span>
<span class="terminal-output"></span>
<span class="terminal-output">real 0m11.990s</span>
<span class="terminal-output">user 0m10.861s</span>
<span class="terminal-output">sys 0m0.978s</span>
<span class="terminal-output"></span>
<span class="terminal-input">$ time python3 mem_test.py vector2d_v3_slots</span>
<span class="terminal-output">Selected Vector2d type: vector2d_v3_slots.Vector2d</span>
<span class="terminal-output">Creating 10,000,000 Vector2d instances</span>
<span class="terminal-output">Initial RAM usage:      6,995,968</span>
<span class="terminal-output">  Final RAM usage:    577,839,104</span>
<span class="terminal-output"></span>
<span class="terminal-output">real 0m8.381s</span>
<span class="terminal-output">user 0m8.006s</span>
<span class="terminal-output">sys 0m0.352s</span></code></pre>


作者的 `mem_test.py` 把模块名作为命令行实参，加载相应的 `Vector2d`，再用列表推导式创建 1,000 万个实例并打印内存用量。两次分别选普通向量与带槽向量。原报告最终进程使用量从约 1.55 GiB 降到约 551 MiB，后者用时也较短。这是原书的特定环境数据。脚本还负责加载模块、读取内存用量并格式化输出，完整代码在 fluentpython/example-code-2e 仓库中。

如果主要任务是批量数值计算，作者建议考虑 NumPy 数组。它们可以减少逐个创建 Python 对象的开销，并提供针对整组数据优化的运算。书中定义向量，是为了用具体对象讲解特殊方法。


<aside class="fluent-callout" data-kind="tip"><strong>本机小实验</strong>

在两个新的 CPython 3.10.13 进程中分别创建 30,000 个向量，一组普通实例，一组使用两个槽。用 `tracemalloc` 读到的 Python 追踪分配约为 **4.58 MiB** 和 **1.61 MiB**。两组复用相同的坐标值。这项测量包含实例列表等 Python 分配，与原书的进程 RAM 口径不同。

</aside>


#### __slots__ 的限制小结

- 基类没有实例字典时，子类须声明自己的 `__slots__`，才能维持无字典布局。若基类已经提供字典，子类仍会继承它。
- 实例没有字典时，只能把普通实例字段写入可用的槽位。加上 `'__dict__'` 可支持动态字段，内存收益取决于字段数量和用法。
- `cached_property` 要有可写的实例字典。如果继承链没有提供，可以声明 `'__dict__'` 槽。
- 若基类未提供弱引用能力，需要声明 `'__weakref__'` 槽，实例才能成为弱引用的目标。

### 覆盖类属性

`Vector2d.typecode` 默认是 `'d'`。方法里通过 `self.typecode` 读取，以允许普通实例选择自己的导出形式。若没有同名实例字段，查找会落到类属性；对带字典的实例写入普通同名字段，会遮蔽默认值。这里应使用示例 11-11 的无槽版本。

**示例 11-18 · 让一个实例用单精度导出**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from vector2d_v3 import Vector2d</span>
<span class="terminal-input">&gt;&gt;&gt; v1 = Vector2d(1.1, 2.2)</span>
<span class="terminal-input">&gt;&gt;&gt; dumpd = bytes(v1)</span>
<span class="terminal-input">&gt;&gt;&gt; dumpd</span>
<span class="terminal-output">b&#39;d\x9a\x99\x99\x99\x99\x99\xf1?\x9a\x99\x99\x99\x99\x99\x01@&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; len(dumpd)</span>
<span class="terminal-output">17</span>
<span class="terminal-input">&gt;&gt;&gt; v1.typecode = &#39;f&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; dumpf = bytes(v1)</span>
<span class="terminal-input">&gt;&gt;&gt; dumpf</span>
<span class="terminal-output">b&#39;f\xcd\xcc\x8c?\xcd\xcc\x0c@&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; len(dumpf)</span>
<span class="terminal-output">9</span>
<span class="terminal-input">&gt;&gt;&gt; Vector2d.typecode</span>
<span class="terminal-output">&#39;d&#39;</span></code></pre>


在原书平台上，`d` 的两个双精度分量加一字节前缀共 17 字节；`f` 则是 9 字节。设为 `f` 只改变导出，内存中的原有 `float` 坐标仍保留，只是单精度导出再读入时可能丢失精度。类属性仍是 `'d'`。

字节串的首字节保留 `typecode`，因此替代构造器能按导出时的格式读取坐标。也可以给类属性赋值，改变所有未遮蔽该默认值的实例。以下交互最后把类属性恢复为下一示例所需的默认值。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; original = Vector2d.typecode</span>
<span class="terminal-input">&gt;&gt;&gt; default_vector = Vector2d(1, 2)</span>
<span class="terminal-input">&gt;&gt;&gt; bytes(default_vector)[:1]</span>
<span class="terminal-output">b&#39;d&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; Vector2d.typecode = &#39;f&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; bytes(default_vector)[:1]</span>
<span class="terminal-output">b&#39;f&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; Vector2d.typecode = original</span></code></pre>


若希望长期并存两个不同默认值，可以定义子类来重设类属性。Django 基于类的视图也使用这类配置方法。

**示例 11-19 · 通过 ShortVector2d 定义另一种默认值**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from vector2d_v3 import Vector2d</span>
<span class="terminal-input">&gt;&gt;&gt; class ShortVector2d(Vector2d):</span>
<span class="terminal-input">...     typecode = &#39;f&#39;</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; sv = ShortVector2d(1/11, 1/27)</span>
<span class="terminal-input">&gt;&gt;&gt; sv</span>
<span class="terminal-output">ShortVector2d(0.09090909090909091, 0.037037037037037035)</span>
<span class="terminal-input">&gt;&gt;&gt; len(bytes(sv))</span>
<span class="terminal-output">9</span></code></pre>


`__repr__` 通过 `type(self).__name__` 取得实际类名，所以 `ShortVector2d` 继承同一方法就能显示自己的名字。

```python
# inside class Vector2d:

def __repr__(self):
    class_name = type(self).__name__
    return '{}({!r}, {!r})'.format(class_name, *self)
```

### 本章小结

本章用特殊方法和约定来构造行为符合 Python 使用习惯的类。示例 11-11 的第 3 版用到的语言特性比示例 11-2 的初版多，选哪一版取决于使用场景。《Python 之禅》主张，简单胜于复杂。应用里的对象应当以用户需求决定复杂度。供其他开发者使用的库，还可以实现 Python 使用者习惯的行为。例如，即使业务逻辑不需要判断两个对象是否相等，`__eq__` 也能让测试更容易写。

本章展示了第 1 章表 1-1 中的几组特殊方法。

- 字符串与字节表示用到 `__repr__`、`__str__`、`__format__` 和 `__bytes__`。
- 绝对值、真假判断和散列分别用到 `__abs__`、`__bool__` 和 `__hash__`。
- `__eq__` 支持相等比较，并与 `__hash__` 共同决定对象如何作为字典键或集合成员。

支持字节转换后，本章还实现了替代构造器 `Vector2d.frombytes()`。它的名字取自标准库 `array.array` 的实例方法。这提供了比较 `@classmethod` 与 `@staticmethod` 的机会。作者在本例用类方法取得实际调用的类。若一个函数不需要实例或类，模块级函数通常更简单。

`__format__` 接收格式规格，可以为类加入自定义格式。调用者可通过 `format(obj, format_spec)`、f-string 或 `str.format()` 的替换字段传入同一种格式规格。

为了让向量适合用作散列键，作者把坐标存入双下划线开头的字段，再公开只读属性，以减少意外修改。示例 11-8 与 11-11 都对坐标元组取散列。原书小结提到按位异或，译文以代码为准。

作者随后讨论了向量使用 `__slots__` 的收益和限制。当对象数量大到数百万时，才值得认真评估专用布局能省下多少内存。面向大量表格数据的任务也可考虑 pandas。最后一节通过给实例增加同名字段、在子类中重设类属性两种办法，改变 `self.typecode` 读到的配置。

本章多次根据标准对象的 API 作设计决定。作者在结尾把经验归成一句话：想写出符合 Python 习惯的对象，就观察真正的 Python 对象怎样工作。他还打趣，把这句话署成了「中国古谚」。

### 延伸阅读

- 《Python 语言参考》的数据模型是多数特殊方法的主参考。本章用到的方法大多集中在「3.3.1 基本定制」。 [Python 数据模型](https://docs.python.org/3.10/reference/datamodel.html)
- Alex Martelli、Anna Ravenscroft 和 Steve Holden 的《Python in a Nutshell》第三版深入讨论特殊方法。《Python Cookbook》第三版第 8 章有类和对象的相关做法。David Beazley 的《Python Essential Reference》第四版讨论 Python 2.6 和 3.0。自 Python 2.2 统一内置类型与自定义类以来，基础概念和许多数据模型 API 一直沿用。
- Hynek Schlawack 于 2015 年启动 attrs，减少手写对象协议的样板。第 5 章的数据类构建器也能生成部分方法，懂协议仍有助于理解这些工具生成了什么、判断是否需要采用这些工具，以及何时要覆盖自动生成的方法。
- 第 12 章会讲 `__index__`。想了解路径对象与字符串、字节路径的互操作，可以看文件系统路径协议。 [PEP 519](https://peps.python.org/pep-0519/)
- Bobby Woolf 1996 年的 Smalltalk 文章讨论 `printString` 与 `displayString`。本章借用其中面向开发者与面向使用者的区分来解释 `repr()` 和 `str()`。

### 作者题外话

#### 属性可以降低前期成本

初版向量公开 `x` 和 `y`。虽然向量可以解包，调用方也经常只想读取 `my_vector.x` 或 `my_vector.y`。后来加上只读属性，原来的读取语法仍适用，文档测试也验证了这个行为。Python 可以先提供简单属性，需要控制读写时再用 `property` 实现。实际接口如果已经承诺可写，改为只读会改变原有契约。

以 Java 风格的访问器为对照。调用方一旦直接读写公开字段，把字段换成访问器就会改变调用方式。作者转述《Python in a Nutshell》的示例，同一个增量操作在访问器风格和支持写入的属性上可以分别写成以下形式。

```python
my_object.set_foo(my_object.get_foo() + 1)
my_object.foo += 1
```

Wiki 的发明者、极限编程先驱 Ward Cunningham 曾问，能起作用的最简单做法是什么？作者借这句话提醒读者先关注当前目标。对尚无约束的字段，省去预先编写无实际作用的访问器，有助于把注意力放到当前需求上。

#### 私有属性里的防误用与权限边界

Perl 的作者 Larry Wall 打了个比方。他希望访客因为没收到邀请而留在客厅外，门后用不着摆一把枪。作者认为，Python 和 Perl 虽然有许多差异，但在对象私有性上有相近的态度。他给有 Java 背景的读者展示了一个当时的 Jython/Java 实验，用来讨论访问修饰符与运行环境的权限各自起什么作用。

**示例 11-20 · Confidential.java 定义私有字段**

```java
public class Confidential {

     private String secret = "";

     public Confidential(String text) {
         this.secret = text.toUpperCase();
     }
}
```

构造器把示例字符串转为大写，便于观察读到的是对象中的字段内容。

**示例 11-21 · 原书的 Jython 反射演示**

```text
#!/usr/bin/env jython
# NOTE: Jython is still Python 2.7 in late2020

import Confidential

message = Confidential('top secret text')
secret_field = Confidential.getDeclaredField('secret')
secret_field.setAccessible(True) # break the lock!
print 'message.secret =', secret_field.get(message)
```

原书记录的输出如下。


<pre class="fluent-terminal"><code><span class="terminal-input">$ jython expose.py</span>
<span class="terminal-output">message.secret = TOP SECRET TEXT</span></code></pre>


原书在讨论这段自编示例时，还比较了 Java 版 `Expose.java` 与 Jython 脚本的长度，并提到当时的 `SecurityManager` 部署方式。原书指出，使用 `SecurityManager` 的部署并不常见，早年浏览器中运行的 Java applet 是例外。作者借这个实验说明，在他讨论的部署条件下，访问修饰符的日常作用主要是防止误用。示例使用 Jython 的 Python 2 语法，本机未执行该脚本。现代 Java 的反射访问还取决于模块及包的开放条件。按 Java SE 25 文档，跨模块访问未对调用方开放的包时，`setAccessible(true)` 可能抛出 `InaccessibleObjectException`。[Java SE 25 · AccessibleObject](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/reflect/AccessibleObject.html#setAccessible(boolean))

### 本章重点自测

1. `repr()`、`str()`、`bytes()`、`format()` 各依赖哪个方法？
2. 为什么 `Vector2d.frombytes()` 最后使用 `cls(*memv)`？
3. 原生 `array` 字节为什么不宜未经设计直接当作跨系统协议？
4. `f'{v:.2fp}'` 中的 `p` 会怎样被处理？
5. 为什么定义了 `__eq__` 的旧版向量无法进入集合？新版要维护什么不变量？
6. `case Vector2d(_, 0)` 的第二个位置如何对应到 `y`？
7. 类内写 `self.__x` 与外面读公开属性 `obj.x` 有何区别？
8. 有槽基类的普通子类能否重新拥有 `__dict__`？这是否移除了继承的槽？
9. 想保留弱引用或 `cached_property` 的能力，各要检查什么？
10. 给无槽的 `v1.typecode` 赋 `'f'`，是否改变基类和其他实例？
11. 新格式增加了坐标的层号。读取旧版字节时，程序如何知道该按旧布局解码？谁决定缺少的层号取什么值？
12. 有槽实例怎样支持 `cached_property`？替换参与计算的原始数据后，为什么还需要处理实例字典里的同名键？
13. `f'{v:>10}'` 和 `f'{v!r:>24}'` 分别把格式说明交给哪个类型？填充空格的位置有何区别？
14. 父类和报表插件各自在自己的方法中写 `self.__cache`。父类方法收到插件实例时，会读哪一个缓存？把两处改成单下划线会发生什么？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. 分别为 `__repr__`、`__str__`、`__bytes__`、`__format__`。
2. 根据实际调用类构造对象，子类继承该方法时也能构造子类。
3. 字节序、C 类型布局和浮点精度依赖平台。本地格式也没有版本或健全的长度校验。
4. 向量去掉 `p`，计算长度和极角，分别按 `.2f` 显示。
5. 旧版没有提供兼容的 `__hash__`。相等对象须散列相同，用作键期间参与计算和比较的状态须稳定。
6. `__match_args__ = ('x', 'y')` 把第二个位置映射为属性 `y`。
7. 前者使用类定义里的名称改写，指向内部存储；后者经公开只读属性读取。
8. 可以。父类已有的槽仍然存在，新的动态字段可进入子类实例字典。
9. 需要查弱引用能力是否从父类继承或由 `__weakref__` 槽添加；`cached_property` 需要可写的实例字典。
10. 这创建一个实例属性，只改变这一个实例看到的普通同名配置。基类属性仍为 `'d'`。
11. 先确认存在版本字节，再根据它选择固定布局并验证长度。缺省层号由协议契约约定，由新版读取器在升级旧记录时补齐。
12. 让实例通过父类或显式声明获得可写的 `__dict__`。第一次计算会在字典中写入同名键，以后的读取直接复用该值。数据替换后删除这个键，下一次读取才会重新计算。
13. 前者交给向量自己的 `__format__`，它把宽度 10 应用于每个浮点分量。后者先计算 `repr(v)`，再把宽度 24 交给 `str.__format__`，空格补在整条调试文本之前。
14. 父类方法里的名称按父类改写，因此读取父类缓存。改用单下划线后，两个类写入同一个 `_cache`，后一次写入覆盖先前的值。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-82cd79100c-1/">第 12 章 序列的特殊方法</a>
