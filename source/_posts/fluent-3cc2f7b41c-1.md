---
title: 第 5 章 数据类构建器
date: '2026-11-30 08:08:00'
description: Python 学习笔记，第 5 章 数据类构建器。
cover: /images/covers/fluent-3cc2f7b41c-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: f1b655edfaf7d56e
obsidian_day: '2026-11-30'
obsidian_order: 9
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>鲤鱼王（第一世代）</li><li>暴鲤龙（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-da6bfa8260-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-19f2e12bc7-1/">下一章</a>

## 命名元组与数据类的选择

### 本章重点线索

- 用同一个坐标类比较三种构建器，分清元组兼容性、字段访问和对象比较。
- 观察普通类、`NamedTuple` 和 `dataclass` 怎样解释一条字段标注。练习区分静态检查与实际输入校验。
- 追踪 `default_factory`、`__post_init__`、`ClassVar` 与 `InitVar` 各自在哪一步生效。
- 判断何时直接传递数据记录，何时应把业务规则放回对象。最后用类模式匹配这些对象。

> 数据类像孩子。用来起步很好，但要像成熟的对象那样参与工作，就要承担一些责任。
>
> ——Martin Fowler、Kent Beck，《重构》第一版第 3 章「坏味道：数据类」，（Addison-Wesley 版）

Python 有几种方式可以定义一个简单的类，把若干字段放在一起，只提供少量附加功能，或完全不加。这种模式通常称为「数据类」。标准库的 `dataclasses` 是支持这种模式的一种工具。本章会讨论三种可以简化定义的类构建器。

- `collections.namedtuple` 自 Python 2.6 起可用，是最简单的方式。
- `typing.NamedTuple` 要求给字段加类型标注。Python 3.5 引入，3.6 增加 `class` 写法。
- `@dataclasses.dataclass` 是类装饰器。Python 3.7 引入，提供更多定制选项，也更复杂。

看完这三种构建器后，我们会讨论为什么「数据类」也可能是一个代码坏味道，也就是面向对象设计可能有问题的信号。


<aside class="fluent-callout" data-kind="note"><strong>TypedDict</strong>

`typing.TypedDict` 在 Python 3.9 的文档里紧挨着 `NamedTuple`，写法也相似。它描述的是字典记录应有哪些键以及各键对应的值类型。运行时构造的值是普通字典，类型标注不会替它校验字段。会详述。

</aside>


### 本章有哪些新增内容

这是Python 学习笔记第二版新增的一章。「经典命名元组」曾出现在第一版第 2 章，其余部分都是新增。先概览三种构建器。

### 数据类构建器概览

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-782fb18381-1/#%E6%95%B0%E6%8D%AE%E7%B1%BB%E4%B8%8E%E5%AD%97%E6%AE%B5">数据类操作速查</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-68db3758ea-1/">概念 · 命名元组与数据类如何选择</a>

考虑一个表示地理坐标的类。

**示例 5-1 · class/coordinates.py**

```python
class Coordinate:
    def __init__(self, lat, lon):
        self.lat = lat
        self.lon = lon
```

这个类能保存纬度和经度，但手写 `__init__` 很快就令人厌烦。字段略多时，每个字段名都要重复三遍。只写这些赋值，也没有自动得到我们期望的对象显示和比较行为。可将示例保存为 `coordinates.py`，在同一目录启动 Python 并运行 `from coordinates import Coordinate`，再试下面的比较。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; moscow = Coordinate(55.76, 37.62)</span>
<span class="terminal-input">&gt;&gt;&gt; moscow</span>
<span class="terminal-output">&lt;...Coordinate object at ...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; location = Coordinate(55.76, 37.62)</span>
<span class="terminal-input">&gt;&gt;&gt; location == moscow</span>
<span class="terminal-output">False</span>
<span class="terminal-input">&gt;&gt;&gt; (location.lat, location.lon) == (moscow.lat, moscow.lon)</span>
<span class="terminal-output">True</span></code></pre>


从 `object` 继承来的 `__repr__` 给不出坐标值，默认相等比较基于身份。要按坐标值比较，得显式取出两个属性。本章的构建器会生成必要的初始化、显示和相等比较行为，还会提供一些附加功能。


<aside class="fluent-callout" data-kind="note"><strong>生成行为的方式</strong>

两种命名元组构建器都会生成 `tuple` 的子类。`@dataclass` 通常在已有类上添加方法，也不改变它声明的基类。这三种工具都通过元编程为类补充方法和数据属性。两个命名元组工具确实生成元组子类，但添加这些成员的工作由构建器完成。对于命名元组，构造字段主要由 `__new__` 完成。

</aside>


`namedtuple` 是一个工厂函数。传入所需的类名和字段，就能得到一个元组子类。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from collections import namedtuple</span>
<span class="terminal-input">&gt;&gt;&gt; Coordinate = namedtuple(&#39;Coordinate&#39;, &#39;lat lon&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; issubclass(Coordinate, tuple)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; moscow = Coordinate(55.756, 37.617)</span>
<span class="terminal-input">&gt;&gt;&gt; moscow</span>
<span class="terminal-output">Coordinate(lat=55.756, lon=37.617)</span>
<span class="terminal-input">&gt;&gt;&gt; moscow == Coordinate(lat=55.756, lon=37.617)</span>
<span class="terminal-output">True</span></code></pre>


`repr` 现在会显示字段和值，`==` 也按元组元素比较。较新的 `typing.NamedTuple` 能做到这些，并为每个字段加入类型标注。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import typing</span>
<span class="terminal-input">&gt;&gt;&gt; Coordinate = typing.NamedTuple(&#39;Coordinate&#39;,</span>
<span class="terminal-input">...     [(&#39;lat&#39;, float), (&#39;lon&#39;, float)])</span>
<span class="terminal-input">&gt;&gt;&gt; issubclass(Coordinate, tuple)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; typing.get_type_hints(Coordinate)</span>
<span class="terminal-output">&#123;&#39;lat&#39;: &lt;class &#39;float&#39;&gt;, &#39;lon&#39;: &lt;class &#39;float&#39;&gt;&#125;</span></code></pre>



<aside class="fluent-callout" data-kind="note"><strong>笔记</strong>

原书还展示了 Python 3.10 支持的关键字字段声明 `typing.NamedTuple('Coordinate', lat=float, lon=float)`。作者认为它更易读，也可以将字段与类型的映射写成 `**fields_and_types` 展开传入。这种写法从 Python 3.13 起弃用，文档标明将在 3.15 移除。可改用上面的字段对列表，或下面的 `class` 写法。 [Python 3.14 · typing.NamedTuple](https://docs.python.org/3.14/library/typing.html#typing.NamedTuple)

</aside>


自 Python 3.6 起，可以在 `class` 里使用 `typing.NamedTuple`，字段标注沿用 PEP 526 的语法。这更容易读，也方便添加或覆盖方法。示例 5-2 把坐标显示为类似 `55.8°N, 37.6°E` 的文字。

**示例 5-2 · typing_namedtuple/coordinates.py**

```python
from typing import NamedTuple

class Coordinate(NamedTuple):
    lat: float
    lon: float

    def __str__(self):
        ns = 'N' if self.lat >= 0 else 'S'
        we = 'E' if self.lon >= 0 else 'W'
        return f'{abs(self.lat):.1f}°{ns}, {abs(self.lon):.1f}°{we}'
```


<aside class="fluent-callout" data-kind="note"><strong>笔记</strong>

`NamedTuple` 写在基类位置，但参与的是一种特殊的类构造过程。生成的 `Coordinate` 依然是 `tuple` 的子类。Python 3.10 中 `typing.NamedTuple` 是构建器，对它做 `issubclass(Coordinate, typing.NamedTuple)` 会抛 `TypeError`，可用 `issubclass(Coordinate, tuple)` 验证真实基类。元类见第 24 章。

</aside>


原书在此给出的历史交互输出如下。上面的版本说明交代了为何在 Python 3.10 重跑时，第一项会抛出 `TypeError`。


<pre class="fluent-terminal"><code><span class="terminal-output">&gt;&gt;&gt; issubclass(Coordinate, typing.NamedTuple)</span>
<span class="terminal-output">False</span>
<span class="terminal-output">&gt;&gt;&gt; issubclass(Coordinate, tuple)</span>
<span class="terminal-output">True</span></code></pre>


构造器参数按字段声明顺序出现。和 `NamedTuple` 一样，`dataclass` 也读取 PEP 526 风格的字段标注，并在类上自动生成方法。对比如下。

**示例 5-3 · dataclass/coordinates.py**

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class Coordinate:
    lat: float
    lon: float

    def __str__(self):
        ns = 'N' if self.lat >= 0 else 'S'
        we = 'E' if self.lon >= 0 else 'W'
        return f'{abs(self.lat):.1f}°{ns}, {abs(self.lon):.1f}°{we}'
```

两个类体相同，差异在定义类的写法。`dataclass` 是装饰器，无需继承特殊基类，也不要求专门的元类。此处的 `Coordinate` 直接继承 `object`。类装饰器与元类都是超出普通继承定制行为的机制，第 24 章会再介绍。

#### 主要特性

**表 5-1 · 三种构建器的常用功能，x 为相应实例**

| 特性 | namedtuple | NamedTuple | dataclass |
| --- | --- | --- | --- |
| 实例字段可直接重赋值 | 否 | 否 | 默认可以，`frozen=True` 时受限 |
| 直接用 `class` 声明字段 | 否 | 是 | 是 |
| 构造字典 | `x._asdict()` | `x._asdict()` | `dataclasses.asdict(x)` |
| 查看字段名 | `x._fields` | `x._fields` | `[f.name for f in dataclasses.fields(x)]` |
| 查看默认值 | `x._field_defaults` | `x._field_defaults` | `[f.default for f in dataclasses.fields(x)]` |
| 获取类的字段标注 | — | `x.__annotations__` | `x.__annotations__` |
| 生成修改后的新实例 | `x._replace(...)` | `x._replace(...)` | `dataclasses.replace(x, ...)` |
| 在运行时构造类 | `namedtuple(...)` | `NamedTuple(...)` | `dataclasses.make_dataclass(...)` |


<aside class="fluent-callout" data-kind="note"><strong>读取标注</strong>

表中保留原书的 `__annotations__` 写法。若代码要读取标注，Python 3.10 的 `inspect.get_annotations(type(x))` 提供专用入口，`eval_str=True` 时可求值字符串标注。也可用 `typing.get_type_hints(type(x))` 获取解析后的标注。两者对继承等情况的处理有差异，第 15 章会再讨论。

</aside>


**实例能否修改。** 两种命名元组生成的实例都是元组子类，不能重绑元素槽位。`dataclass` 默认允许修改字段，`frozen=True` 时正常字段赋值会抛异常。若字段值本身是列表等可变对象，仍要考虑这些对象是否会被修改。

**能否在类语句中声明。** `typing.NamedTuple` 与 `dataclass` 都支持普通的 `class` 声明形式，方便在同一处编写方法和文档字符串。`collections.namedtuple` 则以函数调用生成类。

**怎样获得字典。** 两种命名元组的 `_asdict()` 新建顶层字典，各项仍是原字段值。数据类的 `asdict()` 递归转换嵌套数据类和容器，其他对象按规则做深拷贝。 [Python 标准库 · dataclasses.asdict](https://docs.python.org/3.10/library/dataclasses.html#dataclasses.asdict)

**怎样取得字段名、默认值和类型。** 命名元组可查看类上的 `_fields` 与 `_field_defaults`。`dataclasses.fields()` 返回一个 `Field` 对象元组，保存每项的名称、默认值和默认工厂。表中 `f.default` 只读取普通默认值，有默认工厂时应另查 `f.default_factory`。带标注的两种构建器还可以按上面的办法读取类型元数据。

**怎样生成修改后的实例。** 给命名元组的 `x._replace(**kwargs)` 或数据类的 `dataclasses.replace(x, **kwargs)` 提供想改的字段，就会返回新实例。

**怎样在运行时生成类。** 类语句可读性较高，但类声明已写在程序中。框架若需要按运行时元数据生成记录类，可调用 `collections.namedtuple(...)`、`typing.NamedTuple(...)` 或 `dataclasses.make_dataclass(...)`。下面从最简单的一种讲起。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 两种字典转换会留下不同的引用</strong>

到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-68db3758ea-1/#%E5%B7%A5%E7%A8%8B%E6%A1%88%E4%BE%8B-%C2%B7-%E6%A3%80%E6%9F%A5%E5%AD%97%E5%85%B8%E8%BD%AC%E6%8D%A2%E5%90%8E%E7%9A%84%E5%BC%95%E7%94%A8%E4%B8%8E-JSON-%E5%BD%A2%E7%8A%B6">字典转换实操</a>，分别验证嵌套列表是否共享，以及坐标编码成 JSON 数组还是对象。

</aside>


### 经典命名元组

`collections.namedtuple` 为元组增加可读的类名、字段名和 `repr`。需要元组的地方也能使用命名元组。标准库的一些函数从普通元组改为返回命名元组后，调用者可以继续按位置访问，也可以按名称取字段。字段名存放在类上，原书指出 CPython 中同长度的命名元组实例与普通元组所需内存相同。

**示例 5-4 · 定义并使用城市记录**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from collections import namedtuple</span>
<span class="terminal-input">&gt;&gt;&gt; City = namedtuple(&#39;City&#39;, &#39;name country population coordinates&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; tokyo = City(&#39;Tokyo&#39;, &#39;JP&#39;, 36.933, (35.689722, 139.691667))</span>
<span class="terminal-input">&gt;&gt;&gt; tokyo</span>
<span class="terminal-output">City(name=&#39;Tokyo&#39;, country=&#39;JP&#39;, population=36.933, coordinates=(35.689722, 139.691667))</span>
<span class="terminal-input">&gt;&gt;&gt; tokyo.population</span>
<span class="terminal-output">36.933</span>
<span class="terminal-input">&gt;&gt;&gt; tokyo.coordinates</span>
<span class="terminal-output">(35.689722, 139.691667)</span>
<span class="terminal-input">&gt;&gt;&gt; tokyo[1]</span>
<span class="terminal-output">&#39;JP&#39;</span></code></pre>


创建命名元组类至少要提供类名和字段名。字段名可用一组字符串，也可用空格分隔的一段字符串。构造实例时各字段独立传入，可用位置实参或关键字实参。`tuple` 构造器接收的是单个可迭代对象。命名元组可按字段名或位置读取值，也沿用元组的相等与排序规则，例如 `__lt__` 使内容可比较的 `City` 实例可以参与排序。

**示例 5-5 · 字段元数据与字典转换，接着上例**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; City._fields</span>
<span class="terminal-output">(&#39;name&#39;, &#39;country&#39;, &#39;population&#39;, &#39;coordinates&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; Coordinate = namedtuple(&#39;Coordinate&#39;, &#39;lat lon&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; delhi_data = (&#39;Delhi NCR&#39;, &#39;IN&#39;, 21.935, Coordinate(28.613889, 77.208889))</span>
<span class="terminal-input">&gt;&gt;&gt; delhi = City._make(delhi_data)</span>
<span class="terminal-input">&gt;&gt;&gt; delhi._asdict()</span>
<span class="terminal-output">&#123;&#39;name&#39;: &#39;Delhi NCR&#39;, &#39;country&#39;: &#39;IN&#39;, &#39;population&#39;: 21.935, &#39;coordinates&#39;: Coordinate(lat=28.613889, lon=77.208889)&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; import json</span>
<span class="terminal-input">&gt;&gt;&gt; json.dumps(delhi._asdict())</span>
<span class="terminal-output">&#39;&#123;&quot;name&quot;: &quot;Delhi NCR&quot;, &quot;country&quot;: &quot;IN&quot;, &quot;population&quot;: 21.935, &quot;coordinates&quot;: [28.613889, 77.208889]&#125;&#39;</span></code></pre>


`_fields` 是字段名元组。`_make` 可从可迭代对象构造实例，等效于本例的 `City(*delhi_data)`。`_asdict` 给出便于序列化的顶层字典，内部坐标仍是命名元组，因此 JSON 编码后成为数组。示例 5-5 中把最后一个字段写成 `location`，这里与示例 5-4 的声明统一为 `coordinates`。


<aside class="fluent-callout" data-kind="note"><strong>笔记</strong>

至 Python 3.7，`_asdict()` 返回 `OrderedDict`。自 Python 3.8 起返回保持插入顺序的普通 `dict`。如需专用操作，可以写 `OrderedDict(x._asdict())`。

</aside>


自 Python 3.7 起，`namedtuple` 的仅限关键字参数 `defaults` 可以提供 N 个默认值，分别应用到最右边 N 个字段。

**示例 5-6 · 给坐标加一个带默认值的参考系字段**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; Coordinate = namedtuple(&#39;Coordinate&#39;, &#39;lat lon reference&#39;, defaults=[&#39;WGS84&#39;])</span>
<span class="terminal-input">&gt;&gt;&gt; Coordinate(0, 0)</span>
<span class="terminal-output">Coordinate(lat=0, lon=0, reference=&#39;WGS84&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; Coordinate._field_defaults</span>
<span class="terminal-output">&#123;&#39;reference&#39;: &#39;WGS84&#39;&#125;</span></code></pre>



<aside class="fluent-callout" data-kind="note"><strong>给命名元组挂接方法</strong>

第一章用 `Card = collections.namedtuple('Card', ['rank', 'suit'])` 构建牌的类型，再用 `spades_high` 排序。若想让排序规则成为 `Card` 的方法，可以先定义函数，再把它赋给类属性。下面会话沿用第一章的 `Card` 和 `FrenchDeck`。

**示例 5-7 · 向 Card 添加类属性和方法**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; Card.suit_values = dict(spades=3, hearts=2, diamonds=1, clubs=0)</span>
<span class="terminal-input">&gt;&gt;&gt; def spades_high(card):</span>
<span class="terminal-input">...     rank_value = FrenchDeck.ranks.index(card.rank)</span>
<span class="terminal-input">...     suit_value = card.suit_values[card.suit]</span>
<span class="terminal-input">...     return rank_value * len(card.suit_values) + suit_value</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; Card.overall_rank = spades_high</span>
<span class="terminal-input">&gt;&gt;&gt; lowest_card = Card(&#39;2&#39;, &#39;clubs&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; highest_card = Card(&#39;A&#39;, &#39;spades&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; lowest_card.overall_rank()</span>
<span class="terminal-output">0</span>
<span class="terminal-input">&gt;&gt;&gt; highest_card.overall_rank()</span>
<span class="terminal-output">51</span></code></pre>


给类挂上花色表，再把函数赋给 `overall_rank`。实例调用时仍会传入接收者，参数名无需叫 `self`。这种动态写法有时能派上用场。若可以直接写 `class`，作者认为把方法放在类体里更易读、易维护。Ruby 社区熟悉注入方法的做法，不过也有争议。Python 中的 `str`、`list` 等内置类型拒绝这样的赋值，原书作者认为这项限制反倒有益。

</aside>


### 带类型标注的命名元组

示例 5-6 可以用 `typing.NamedTuple` 重写。

**示例 5-8 · typing_namedtuple/coordinates2.py**

```python
from typing import NamedTuple

class Coordinate(NamedTuple):
    lat: float
    lon: float
    reference: str = 'WGS84'
```

每个实例字段都要有类型标注。`reference` 还有默认值。默认生成的方法大体与 `collections.namedtuple` 一样，这个版本还有字段类型元数据。下面先了解标注，再继续看数据类。

## 类型标注与 dataclass 字段

### 类型标注入门

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-540a561d84-1/">概念 · 类型标注、字段和运行时校验</a>

类型标注声明函数形参、返回值、变量或属性的预期类型。Python 解释器不会自动验证实参、返回值或赋值是否与标注相符。本节只介绍理解 `typing.NamedTuple` 和 `@dataclass` 声明所需的内容，主要用 `str`、`int` 和 `float` 等基本类型。函数签名和高级标注分别见第 8 章和第 15 章。

#### 运行时不会自动检查类型

可以把类型标注视为 IDE 和类型检查器能读取的文档。给字段写上 `float` 并不会让解释器拒绝其他值。

**示例 5-9 · Python 不会自动执行标注所描述的类型检查**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import typing</span>
<span class="terminal-input">&gt;&gt;&gt; class Coordinate(typing.NamedTuple):</span>
<span class="terminal-input">...     lat: float</span>
<span class="terminal-input">...     lon: float</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; trash = Coordinate(&#39;Ni!&#39;, None)</span>
<span class="terminal-input">&gt;&gt;&gt; print(trash)</span>
<span class="terminal-output">Coordinate(lat=&#39;Ni!&#39;, lon=None)</span></code></pre>


把同样的代码放进 `nocheck_demo.py`，运行时仍会显示这个没有意义的坐标，既没有异常也没有警告。标注主要服务于 Mypy 或 PyCharm 类型检查器等静态分析工具。它们可以分析源代码，而无需执行被检查的程序。要检验标注的效果，需要像运行 lint 工具那样主动运行类型检查器。原书运行 Mypy 时，它报告了两个问题。


<pre class="fluent-terminal"><code><span class="terminal-input">$ mypy nocheck_demo.py</span>
<span class="terminal-output">nocheck_demo.py:8: error: Argument 1 to &quot;Coordinate&quot; has incompatible type &quot;str&quot;; expected &quot;float&quot;</span>
<span class="terminal-output">nocheck_demo.py:8: error: Argument 2 to &quot;Coordinate&quot; has incompatible type &quot;None&quot;; expected &quot;float&quot;</span></code></pre>


Mypy 从定义知道两个字段都期望 `float`，调用位置传进了 `str` 和 `None`。在类型标注位置，`None` 是 `NoneType` 的简写。这使得标明函数返回 `None` 更直观。

#### 变量标注语法

`typing.NamedTuple` 与 `@dataclass` 都使用 PEP 526 的变量标注。基本写法为 `var_name: some_type`。关于可接受的类型，见 PEP 484。定义数据类时常用的有：

- 具体类，例如 `str` 或 `FrenchDeck`。
- 带参数的容器类型，例如 `list[int]` 或 `tuple[str, float]`。
- `typing.Optional[str]`，表示该字段可取 `str` 或 `None`。如果没有单独给出默认值，构造器仍可要求调用者传入这个参数。

也可以写 `var_name: some_type = a_value`。在命名元组或数据类声明中，这个值通常成为构造器省略该实参时使用的默认值。

#### 变量标注的含义

以 Python 3.10 的默认行为为背景。类体执行到变量标注时，标注会记录在 `__annotations__`。`typing.NamedTuple` 与 `@dataclass` 会读取标注来决定如何构建类。用同一组声明比较普通类、命名元组和数据类，可以区分标注记录、类属性和实例字段。


<aside class="fluent-callout" data-kind="note"><strong>版本补注 · 读取标注</strong>

Python 3.14 默认延迟求值标注。需要自省标注时，Python 3.10–3.13 可用 `inspect.get_annotations()`，3.14 起可用 `annotationlib.get_annotations()`。需要识别数据类的实际字段时，可直接调用 `dataclasses.fields()`。 [Python · 标注自省实践](https://docs.python.org/3.14/howto/annotations.html) · [Python · annotationlib](https://docs.python.org/3.14/library/annotationlib.html)

</aside>


**示例 5-10 · meaning/demo_plain.py，带标注的普通类**

```python
class DemoPlainClass:
    a: int
    b: float = 1.1
    c = 'spam'
```

`a` 只有标注，没有绑定类属性。`b` 有标注，也有值为 1.1 的类属性。`c` 只是一个类属性。执行定义，或把上面的类保存为 `demo_plain.py` 并在同一目录使用 `from demo_plain import DemoPlainClass`，然后在控制台查看。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; DemoPlainClass.__annotations__</span>
<span class="terminal-output">&#123;&#39;a&#39;: &lt;class &#39;int&#39;&gt;, &#39;b&#39;: &lt;class &#39;float&#39;&gt;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; DemoPlainClass.a</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">AttributeError: type object &#39;DemoPlainClass&#39; has no attribute &#39;a&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; DemoPlainClass.b</span>
<span class="terminal-output">1.1</span>
<span class="terminal-input">&gt;&gt;&gt; DemoPlainClass.c</span>
<span class="terminal-output">&#39;spam&#39;</span></code></pre>


新建 `o = DemoPlainClass()` 时，这三个名字都没有被设置成实例自身的属性。`o.a` 会抛 `AttributeError`，`o.b` 与 `o.c` 会按正常的属性查找过程读到类上的值。原书脚注也借此对比了 JavaScript 的 `undefined`，Python 不会为这条无赋值的标注制造一个占位值。

#### 检查 typing.NamedTuple 生成的类

**示例 5-11 · meaning/demo_nt.py，用 typing.NamedTuple 构建类**

```python
import typing

class DemoNTClass(typing.NamedTuple):
    a: int
    b: float = 1.1
    c = 'spam'
```

`a` 与 `b` 成为元组字段，后者的默认值为 1.1。`c` 仍是普通类属性。以下交互在载入定义后运行。若上一段用的是独立模块，可以把这段定义另存为 `demo_nt.py`，再使用 `from demo_nt import DemoNTClass`。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; DemoNTClass.__annotations__</span>
<span class="terminal-output">&#123;&#39;a&#39;: &lt;class &#39;int&#39;&gt;, &#39;b&#39;: &lt;class &#39;float&#39;&gt;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; DemoNTClass.a</span>
<span class="terminal-output">_tuplegetter(0, &#39;Alias for field number 0&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; DemoNTClass.b</span>
<span class="terminal-output">_tuplegetter(1, &#39;Alias for field number 1&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; DemoNTClass.c</span>
<span class="terminal-output">&#39;spam&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; DemoNTClass.__doc__</span>
<span class="terminal-output">&#39;DemoNTClass(a, b)&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; nt = DemoNTClass(8)</span>
<span class="terminal-input">&gt;&gt;&gt; nt.a</span>
<span class="terminal-output">8</span>
<span class="terminal-input">&gt;&gt;&gt; nt.b</span>
<span class="terminal-output">1.1</span>
<span class="terminal-input">&gt;&gt;&gt; nt.c</span>
<span class="terminal-output">&#39;spam&#39;</span></code></pre>


这里保留 CPython 3.10 实测的描述符显示，原书显示为带对象地址的 `_tuplegetter`。在类上，`a`、`b` 是描述符，可先把它们理解为通过点号读取元组对应位置的访问器。更完整的描述符机制见第 23 章。实例字段是只读的，符合元组不可原地修改的语义。创建实例时必须提供 `a`，可以省略 `b`。`nt.c` 通过类查找得到。试着给 `nt.a`、`nt.b`、`nt.c` 和 `nt.z` 赋值，可以观察几种 `AttributeError` 的差别。

#### 检查 dataclass 装饰后的类

**示例 5-12 · meaning/demo_dc.py，用 @dataclass 装饰类**

```python
from dataclasses import dataclass

@dataclass
class DemoDataClass:
    a: int
    b: float = 1.1
    c = 'spam'
```

`a` 与 `b` 被识别为实例字段，`b` 有默认值。`c` 仍是普通类属性。可直接执行类定义，或将它保存为 `demo_dc.py`，在同一目录使用 `from demo_dc import DemoDataClass` 载入。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; DemoDataClass.__annotations__</span>
<span class="terminal-output">&#123;&#39;a&#39;: &lt;class &#39;int&#39;&gt;, &#39;b&#39;: &lt;class &#39;float&#39;&gt;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; DemoDataClass.__doc__</span>
<span class="terminal-output">&#39;DemoDataClass(a: int, b: float = 1.1)&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; DemoDataClass.a</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">AttributeError: type object &#39;DemoDataClass&#39; has no attribute &#39;a&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; DemoDataClass.b</span>
<span class="terminal-output">1.1</span>
<span class="terminal-input">&gt;&gt;&gt; DemoDataClass.c</span>
<span class="terminal-output">&#39;spam&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; dc = DemoDataClass(9)</span>
<span class="terminal-input">&gt;&gt;&gt; dc.a</span>
<span class="terminal-output">9</span>
<span class="terminal-input">&gt;&gt;&gt; dc.b</span>
<span class="terminal-output">1.1</span>
<span class="terminal-input">&gt;&gt;&gt; dc.c</span>
<span class="terminal-output">&#39;spam&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; dc.a = 10</span>
<span class="terminal-input">&gt;&gt;&gt; dc.b = &#39;oops&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; dc.c = &#39;whatever&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; dc.z = &#39;secret stash&#39;</span></code></pre>


原书的代码旁注把 `a`、`b` 都称为由描述符管理，随后的控制台输出给出了实际结果。这个默认配置的数据类通过生成的 `__init__` 为 `dc` 设置 `a` 和 `b`，类上没有 `a`，类上的 `b` 是数值默认值。`dc.b = 'oops'` 照常成功。为 `dc.c` 赋值后，`dc` 优先读到自己的 `c`，`DemoDataClass.c` 仍为 `'spam'`。实例也可以现场增加 `z`。原书脚注将实例新增属性与第 3 章的共享键优化联系起来，具体内存行为取决于 CPython 版本和实例布局。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 选择字段的自省接口</strong>

动态加到实例上的 `c`、`z` 可以从 `vars(dc)` 看到，但不会自动被 `dataclasses.asdict()` 导出。构造参数中也可能出现只用于初始化的 `InitVar`。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-540a561d84-1/#%E5%B7%A5%E7%A8%8B%E6%A1%88%E4%BE%8B-%C2%B7-%E6%98%BE%E5%BC%8F%E5%8C%BA%E5%88%86%E6%9E%84%E9%80%A0%E3%80%81%E5%AD%98%E5%82%A8%E5%92%8C%E5%AF%BC%E5%87%BA">导出字段实操</a>，用同一个对象检查这几种视图。

</aside>


### 进一步了解 dataclass

#### 装饰器参数

前面的示例只用了少量选项。原书先给出六个选项的签名。开头的 `*` 表示后面的选项必须用关键字传入。

```text
@dataclass(*, init=True, repr=True, eq=True, order=False,
           unsafe_hash=False, frozen=False)
```

例如，写明六个默认值时，可以这样装饰类。

```python
@dataclass(init=True, repr=True, eq=True, order=False,
           unsafe_hash=False, frozen=False)
class Example:
    value: int
```

**表 5-2 · @dataclass 的关键字选项**

| 选项 | 含义 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `init` | 生成 `__init__` | `True` | 类已定义该方法时不覆盖。 |
| `repr` | 生成 `__repr__` | `True` | 类已定义该方法时不覆盖。 |
| `eq` | 生成 `__eq__` | `True` | 类已定义该方法时不覆盖。生成的方法对相同具体类型的实例按参与比较的字段判断。 |
| `order` | 生成 `__lt__`、`__le__`、`__gt__` 和 `__ge__` | `False` | 与 `eq=False` 组合会抛 `ValueError`。类自身已定义其中任何一个方法时会抛 `TypeError`。 |
| `unsafe_hash` | 强制生成 `__hash__` | `False` | 需理解相等与哈希契约。 |
| `frozen` | 限制字段赋值和删除 | `False` | 装饰器用生成的 `__setattr__` 和 `__delattr__` 模拟冻结。按通常方式给字段赋值或删去字段会抛出 `FrozenInstanceError`，它是 `AttributeError` 的子类。 |


<aside class="fluent-callout" data-kind="note"><strong>Python 3.10 补注</strong>

`match_args`、`kw_only` 和 `slots` 也是 Python 3.10 的装饰器参数。上表保留原书主要介绍的六项。 [Python 3.10 dataclasses 文档](https://docs.python.org/3.10/library/dataclasses.html)

</aside>


常见场合通常使用默认设置。比较常改的是 `frozen=True`，防止误写字段，以及 `order=True`，让合适的数据类实例可以排序。冻结约束作用在通常的赋值路径上，字段引用的可变对象仍可改变。由于 Python 对象的动态性，程序员还可以有意绕过冻结约束。作者指出，这类操作应当很容易在代码审查中发现。


<aside class="fluent-callout" data-kind="note"><strong>原书表 5-2 的继承细节</strong>

原书把继承来的比较方法也列在 `order=True` 的冲突条件里。按 CPython 3.10 的行为和标准库文档，冲突检查针对类自身的定义。父类提供的方法可以被子类新生成的方法覆盖。 [Python 3.10 · dataclass 参数](https://docs.python.org/3.10/library/dataclasses.html#dataclasses.dataclass)

</aside>


当 `eq` 与 `frozen` 同为真，装饰器默认按参与哈希的字段生成 `__hash__`。实际能否哈希仍取决于这些字段的值，例如列表不可哈希。默认的 `eq=True, frozen=False` 会把 `__hash__` 置为 `None`。若 `eq=False`，通常保留继承来的哈希规则。PEP 557 说明，`unsafe_hash=True` 适用于少数调用方能保证逻辑稳定的场合，贸然使用会破坏哈希容器所需的不变量。接下来看看字段级的定制。

#### 字段选项

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-24fe1bac40-1/">概念 · 工厂和对象归属</a>

实例字段通常成为生成的 `__init__` 参数。普通位置参数中，无默认值的字段不能跟在有默认值的字段后面。仅限关键字的参数另行处理。原书会在第 6 章解释，多个调用共享同一个可变默认值为何容易出错。数据类的直接列表默认值也会有同样风险，因此装饰器会拒绝如下定义。

**示例 5-13 · dataclass/club_wrong.py，类定义时抛出 ValueError**

```python
from dataclasses import dataclass

@dataclass
class ClubMember:
    name: str
    guests: list = []
```


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 club_wrong.py</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">ValueError: mutable default &lt;class &#39;list&#39;&gt; for field guests is not allowed: use default_factory</span></code></pre>


异常提示用 `default_factory`。

**示例 5-14 · dataclass/club.py，为每个成员构造独立列表**

```python
from dataclasses import dataclass, field

@dataclass
class ClubMember:
    name: str
    guests: list = field(default_factory=list)
```

工厂可以是函数、类或其他无需实参即可调用的对象。省略 `guests` 时，构造器才会调用工厂生成默认列表。这样每个使用默认值的成员都得到自己的列表。调用者若显式传入同一个列表，默认工厂不会替它复制。

<img src="/images/fluent-python/d2a8d5358e6a842e.webp" alt="数据类默认工厂与对象归属">

*学习补图 · 默认对象的归属。左边示意共享可变默认对象的风险，右边示意每次调用列表工厂得到新列表。上方连线代表字段持有的引用。*


<aside class="fluent-callout" data-kind="tip"><strong>检查保护范围</strong>

原书针对 CPython 3.10，装饰器拒绝 `list`、`dict`、`set` 等直接默认值，但并不能识别所有可变对象。Python 3.11 起改用不可哈希作为近似判据。需要独立的可变默认值时，应明确提供工厂。 [Python 3.11 dataclasses 文档](https://docs.python.org/3.11/library/dataclasses.html#mutable-default-values)

</aside>


**示例 5-15 · dataclass/club_generic.py，为列表元素加标注**

```python
from dataclasses import dataclass, field

@dataclass
class ClubMember:
    name: str
    guests: list[str] = field(default_factory=list)
```

`list[str]` 表示字符串列表。Python 3.9 起可以直接用内置的 `list` 写参数化标注，沿用旧版标注写法时可以导入 `typing.List`。原书说明，示例 5-14 和 5-15 的类定义均可通过其 Mypy 检查。裸 `list` 没有说明元素类型，`list[str]` 则让检查器判断往列表写入什么值，以及从列表取出的值能怎样使用。`default_factory` 是最常用的字段选项之一，下表还列出了其他选项。泛型和旧版本写法还会在第 8 章讨论。

**表 5-3 · field 函数的关键字选项**

| 选项 | 意义 | 默认值 |
| --- | --- | --- |
| `default` | 字段默认值 | `MISSING`，表示没有提供 |
| `default_factory` | 生成默认值的零实参可调用对象 | `MISSING` |
| `init` | 是否把字段加入生成的 `__init__` 参数 | `True` |
| `repr` | 是否在生成的 `__repr__` 中显示字段 | `True` |
| `compare` | 是否在生成的相等和顺序比较中使用 | `True` |
| `hash` | 是否在生成的哈希计算中使用 | `None`，随 `compare` |
| `metadata` | 附加信息的映射，由扩展代码读取，装饰器自身不使用 | `None` |

`MISSING` 是区别「没有提供」和「默认值就是 `None`」的哨兵对象。`default` 和 `default_factory` 至多提供一种。示例用下面的写法让 `athlete` 默认为假，但在 `repr` 中隐藏。

```python
from dataclasses import dataclass, field

@dataclass
class ClubMember:
    name: str
    guests: list = field(default_factory=list)
    athlete: bool = field(default=False, repr=False)
```


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 工厂何时再次运行</strong>

同时设置 `init=False` 和 `default_factory` 时，生成的 `__init__()` 每次都调用工厂。`replace()` 会调用构造器，原对象的这个字段值不会被传进去。可以用 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-24fe1bac40-1/#%E5%B7%A5%E7%A8%8B%E6%A1%88%E4%BE%8B-%C2%B7-%E6%8D%A2%E8%B4%AD%E7%89%A9%E8%BD%A6%E7%BC%96%E5%8F%B7%E6%97%B6%E5%93%AA%E4%BA%9B%E5%88%97%E8%A1%A8%E4%BC%9A%E9%87%8D%E5%BB%BA">购物车实操</a> 检查哪些列表被保留、共享或重新创建。 [Python 3.10 · Default factory functions](https://docs.python.org/3.10/library/dataclasses.html#default-factory-functions) · [Python 3.10 · replace](https://docs.python.org/3.10/library/dataclasses.html#dataclasses.replace)

</aside>


#### 初始化后处理

装饰器生成的 `__init__` 负责把实参或默认值设置到实例字段。有时还要做输入校验，或者根据已有字段算出新字段。如果定义了 `__post_init__`，生成的 `__init__` 会在最后调用它。如果类使用自己编写的 `__init__`，调用该钩子的时机由那段初始化代码决定。下面的 `HackerClubMember` 同时演示补齐字段与校验。

**示例 5-16 · dataclass/hackerclub.py，预期行为**

先把示例 5-14 保存为 `club.py`，示例 5-17 保存为 `hackerclub.py`，再在同一目录启动 Python 并运行 `from hackerclub import HackerClubMember`。可以显式指定 `handle`。省略时取姓名的第一部分。如果昵称已经被占用，构造失败。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; anna = HackerClubMember(&#39;Anna Ravenscroft&#39;, handle=&#39;AnnaRaven&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; anna</span>
<span class="terminal-output">HackerClubMember(name=&#39;Anna Ravenscroft&#39;, guests=[], handle=&#39;AnnaRaven&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; leo = HackerClubMember(&#39;Leo Rochael&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; leo</span>
<span class="terminal-output">HackerClubMember(name=&#39;Leo Rochael&#39;, guests=[], handle=&#39;Leo&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; leo2 = HackerClubMember(&#39;Leo DaVinci&#39;)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">ValueError: handle &#39;Leo&#39; already exists.</span>
<span class="terminal-input">&gt;&gt;&gt; leo2 = HackerClubMember(&#39;Leo DaVinci&#39;, handle=&#39;Neo&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; leo2</span>
<span class="terminal-output">HackerClubMember(name=&#39;Leo DaVinci&#39;, guests=[], handle=&#39;Neo&#39;)</span></code></pre>


`HackerClubMember` 从 `ClubMember` 继承 `name` 和 `guests` 并新增 `handle`。生成的文档字符串显示了构造器的形状。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; HackerClubMember.__doc__</span>
<span class="terminal-output">&quot;HackerClubMember(name: str, guests: list = &lt;factory&gt;, handle: str = &#39;&#39;)&quot;</span></code></pre>


`<factory>` 代表 `guests` 的默认值由可调用对象生成，本例为 `list`。要保留 `guests` 的默认值并提供昵称，可使用 `handle=`。想了解多层继承下的字段顺序，可参阅 `dataclasses` 文档的继承小节。作者认为，通常没有必要搭建一整套数据类继承层次，尤其要慎重对待继承具体类。这个例子用继承缩短代码，把重点放在昵称字段和初始化后的校验。继承的适用范围见第 14 章。

**示例 5-17 · dataclass/hackerclub.py，HackerClubMember 的实现**

将示例 5-14 保存为 `club.py`，本例从中导入父类。

```python
from dataclasses import dataclass
from club import ClubMember

@dataclass
class HackerClubMember(ClubMember):
    all_handles = set()
    handle: str = ''

    def __post_init__(self):
        cls = self.__class__
        if self.handle == '':
            self.handle = self.name.split()[0]
        if self.handle in cls.all_handles:
            msg = f'handle {self.handle!r} already exists.'
            raise ValueError(msg)
        cls.all_handles.add(self.handle)
```

`all_handles` 是共享类属性，`handle` 是默认空字符串的实例字段。`__post_init__` 先用 `self.__class__` 取得实例所属的类，再在昵称为空时取姓名的第一部分。若该类共享的集合已有此昵称，抛出 `ValueError`。校验成功后，才把新昵称加入集合。示例假定姓名包含至少一个单词。它能满足这段 doctest，但静态类型检查器希望看到共享集合的元素类型。

#### 带类型标注的类属性

原书用 Mypy 0.910 检查示例 5-17 时得到以下结果。


<pre class="fluent-terminal"><code><span class="terminal-input">$ mypy hackerclub.py</span>
<span class="terminal-output">hackerclub.py:37: error: Need type annotation for &quot;all_handles&quot; (hint: &quot;all_handles: Set[&lt;type&gt;] = ...&quot;)</span>
<span class="terminal-output">Found 1 error in 1 file (checked 1 source file)</span></code></pre>


原书的 Mypy 0.910 提示使用 `typing.Set`，但作者使用 Python 3.9，可以直接写内置的 `set[str]`。如果直接标注 `all_handles: set[str]`，`dataclass` 会把它当作实例字段。PEP 526 提供 `typing.ClassVar` 表示该标注声明的是类属性。

```python
from typing import ClassVar

# 放在 HackerClubMember 类体内：
# all_handles: ClassVar[set[str]] = set()
```

写成 `all_handles: ClassVar[set[str]] = set()`，类型检查器就知道这是一个由类共享的字符串集合，装饰器也不会把它加入实例字段。一般情况下，装饰器用标注识别字段，不检查字段值的类型。两类标注会改变字段处理方式，一类是 `ClassVar`，另一类是接下来讨论的 `InitVar`。

#### 仅用于初始化的变量

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-540a561d84-1/">实操 · 构造期间校验原始数量</a>

有时构造器需要额外实参，却不应把该值保存成实例字段。可以用 `dataclasses.InitVar`。下面的例子来自标准库文档，构造器接收数据库对象，并借它初始化一个字段。

**示例 5-18 · dataclasses 文档中的 InitVar 示例**

```python
from dataclasses import InitVar, dataclass
from typing import Optional

@dataclass
class C:
    i: int
    j: Optional[int] = None
    database: InitVar[Optional[DatabaseType]] = None

    def __post_init__(self, database):
        if self.j is None and database is not None:
            self.j = database.lookup('j')

c = C(10, database=my_database)
```

这里假设先有 `DatabaseType` 和 `my_database`，并且查找返回整数。只想练习初始化流程时，可以先运行下面的本地替身，再执行示例 5-18。

```python
class DatabaseType:
    def lookup(self, key: str) -> int:
        return {'j': 42}[key]


my_database = DatabaseType()
```

原书把 `j` 标注为 `int`、默认设为 `None`。这里用 `Optional` 明确写出空值也是合法值。`database` 是生成的构造器参数，并传给 `__post_init__`。它不被保存为实例字段，也不出现在 `dataclasses.fields` 中。定义 `__post_init__` 时，签名要接收这一参数。用上面的替身，`c.j` 会是 `42`。若写 `C(10, j=8, database=my_database)`，显式值 `8` 会保留。关于字段构建的完整规则，可继续阅读 `dataclasses` 文档和 PEP 526。 [Python 3.10 · Init-only variables](https://docs.python.org/3.10/library/dataclasses.html#init-only-variables) · [PEP 526](https://peps.python.org/pep-0526/)

## 记录建模与数据类的适用边界

### dataclass 示例：都柏林核心资源记录

都柏林核心定义了一套用于描述资源的术语，可以描述视频、图像和网页等数字资源，也可以描述书籍、光盘及艺术品等实物。原书引自维基百科的 Dublin Core 条目。其经典元素集中有 15 个可选元素。示例选用其中 8 个。像这样的资源记录通常比前面几个教学用的类拥有更多字段，这里用它展示数据类在较长定义中的用法。

**示例 5-19 · dataclass/resource.py，Resource 的定义**

```python
from dataclasses import dataclass, field
from typing import Optional
from enum import Enum, auto
from datetime import date as Date


class ResourceType(Enum):
    BOOK = auto()
    EBOOK = auto()
    VIDEO = auto()


@dataclass
class Resource:
    """媒体资源的描述。"""
    identifier: str
    title: str = '<untitled>'
    creators: list[str] = field(default_factory=list)
    date: Optional[Date] = None
    type: ResourceType = ResourceType.BOOK
    description: str = ''
    language: str = ''
    subjects: list[str] = field(default_factory=list)
```

`ResourceType` 定义可选的资源类别，默认是 `BOOK`。`identifier` 是唯一必填字段。从第一个带默认值的 `title` 开始，后续的普通字段也全部有默认值。日期可以是 `datetime.date` 或 `None`。两份列表都用工厂提供默认值。


<aside class="fluent-callout" data-kind="note"><strong>学习补注</strong>

Python 3.10 下，原例在类体中用 `date: Optional[date] = None`，会先绑定类属性 `date = None`，这会遮蔽导入的日期类型，使标注实际解析成 `NoneType`。译文把类型导入为 `Date`，保留字段名和运行时输出。

</aside>


**示例 5-20 · 创建一本笔记的资源记录**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; description = &#39;Improving the design of existing code&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; book = Resource(&#39;978-0-13-475759-9&#39;, &#39;Refactoring, 2nd Edition&#39;,</span>
<span class="terminal-input">...     [&#39;Martin Fowler&#39;, &#39;Kent Beck&#39;], Date(2018, 11, 19),</span>
<span class="terminal-input">...     ResourceType.BOOK, description, &#39;EN&#39;,</span>
<span class="terminal-input">...     [&#39;computer programming&#39;, &#39;OOP&#39;])</span>
<span class="terminal-input">&gt;&gt;&gt; book  # doctest: +NORMALIZE_WHITESPACE</span>
<span class="terminal-output">Resource(identifier=&#39;978-0-13-475759-9&#39;, title=&#39;Refactoring, 2nd Edition&#39;, creators=[&#39;Martin Fowler&#39;, &#39;Kent Beck&#39;], date=datetime.date(2018, 11, 19), type=&lt;ResourceType.BOOK: 1&gt;, description=&#39;Improving the design of existing code&#39;, language=&#39;EN&#39;, subjects=[&#39;computer programming&#39;, &#39;OOP&#39;])</span></code></pre>


生成的 `repr` 可以用，但字段较多时，逐行显示更容易读。想要的格式是：

```text
Resource(
    identifier = '978-0-13-475759-9',
    title = 'Refactoring, 2nd Edition',
    creators = ['Martin Fowler', 'Kent Beck'],
    date = datetime.date(2018, 11, 19),
    type = <ResourceType.BOOK: 1>,
    description = 'Improving the design of existing code',
    language = 'EN',
    subjects = ['computer programming', 'OOP'],
)
```

**示例 5-21 · dataclass/resource_repr.py，Resource 的 __repr__**

在模块顶部从 `dataclasses` 导入 `fields`，并把此方法放进 `Resource` 类体。

```python
def __repr__(self):
    cls = self.__class__
    cls_name = cls.__name__
    indent = ' ' * 4
    res = [f'{cls_name}(']
    for f in fields(cls):
        value = getattr(self, f.name)
        res.append(f'{indent}{f.name} = {value!r},')

    res.append(')')
    return '\n'.join(res)
```

先写类名与左括号，再用 `fields` 按声明顺序取字段。对各字段用 `getattr` 读值，用 `!r` 调用值的 `repr`，逐行添加缩进。最后加右括号并用换行拼接。保存更新后的类，再重复示例 5-20，即可在控制台看到上面列出的多行表示。作者用美国俄亥俄州都柏林的例子结束这趟构建器之旅，转而讨论系统怎样判断数据类是否用得过多。

### 数据类作为代码坏味道

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-eb5c1e229b-1/">概念 · 数据传输对象与领域规则</a>

不管数据类是手写的，还是用本章的工具生成的，它都有可能提示设计问题。Martin Fowler 和 Kent Beck 在《重构》第二版中整理了一批「代码坏味道」：那些看起来可能需要重构的代码模式。「数据类」一项说，有些类只包含字段和对应的读写方法，其他类却过多地深入操纵这些字段。

Fowler 在个人网站的《Code Smell》一文里也用数据类说明怎样对待坏味道。作者在原书中得到 Fowler 的同意后全文转载该文，并在脚注里说，同为 Thoughtworks 同事让取得许可只用了 20 分钟。


<aside class="fluent-callout" data-kind="note"><strong>Martin Fowler · 代码坏味道</strong>

代码坏味道是一种表面迹象，通常对应系统里更深层的问题。Kent Beck 在帮我写《重构》时提出了这个术语。

这个简短定义有两点值得留意。第一，味道按定义应该一眼就能发现，或者用我近来的说法，容易「闻」到。长方法就是好例子。只要看到十几行 Java，我的鼻子就会有所反应。

第二，闻到坏味道，未必真的有问题。有些长方法完全合适。要再深入看一层，才能知道背后是否存在问题。味道通常是提示问题的迹象，本身未必是问题。

好的坏味道既容易发现，又常把人引向值得探究的设计问题。只保存数据而没有行为的类就是一个例子。看见这种类，可以问自己哪些行为本该放在其中，然后通过重构把行为移回去。这些简单问题和最初几步改动，往往是把贫血对象变成真正承担职责的对象的关键。

经验尚浅的成员也很容易认出某些味道，即使他们暂时不知道怎么判断严重性或怎样修正。有人会在团队里挑选「本周坏味道」，让大家去找，并与资深成员一起讨论。一次练一个，是逐步提升团队编程能力的方式。

</aside>


面向对象的一个核心思想，是把数据和操作这些数据的行为放进同一个代码单元，也就是类。如果一个类到处被使用，自己却几乎没有行为，处理它的代码可能散落乃至重复在系统各处，给维护带来困难。Fowler 针对这类情况的做法，是把适当的职责移回对象本身。少有行为的数据类也有合理用处。下面两节分别讨论原型阶段的临时结构和用于跨越系统边界的中间表示。

#### 数据类作为脚手架

项目或新模块刚起步时，数据类可以先提供一个简单实现。随着规则逐渐明确，适合这个对象的行为可以逐步移入类里，减少其他对象代为操作的情况。脚手架通常是暂时的。发展到后来，自定义类甚至可以脱离起初使用的构建器。快速解题或试验性代码则可以一直保留这种简单结构。

#### 数据类作为中间表示

系统边界上也常用数据类暂存记录，例如准备导出为 JSON 或其他交换格式，或者刚接收进来的数据。本章的三种构建器都提供把实例转换成普通字典的办法。接收字典时，可以用 `**` 把键值对展开为构造器的关键字实参。为此，键名须与可接收的形参匹配，必填键也要齐备。所得字典与 JSON 对象很接近，字段值能否直接编码仍取决于它们的类型。

在这一场合，可以把这类实例当作不可变记录来使用，哪怕部分字段的值本身可变，也避免在中间表示阶段随手改动它们。否则，修改规则可能散布在各处。若导入或导出时需要转换值，可以提供自己的构造方法或转换方法，让规则集中在边界。下面转向类模式匹配，它不仅适用于此前见过的序列和映射。

## 用模式匹配解构实例

### 对类实例做模式匹配

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-2cb4849360-1/">前置 · 序列和映射的结构匹配</a>

类模式根据类型匹配实例，还可继续匹配它的属性。匹配对象可以是普通自定义类的实例。本章在第一次集中讲自定义类时介绍这一内容，作者认为，会使用已有类比会自行定义类更早派得上用场，所以把类模式放在首次集中讨论自定义类的这一章。类模式分为简单、关键字和位置三种写法。

#### 简单类模式

序列模式用过简单类模式作为子模式：

```python
match record:
    case [str(name), _, _, (float(lat), float(lon))]:
        result = name, lat, lon
```

它要求一个有四项的序列。第一项是 `str` 实例，最后一项匹配一个由两个 `float` 实例组成的二项序列。类模式看起来很像构造器调用。只检查类型、无需绑定变量时，可以写：

```python
match x:
    case float():
        do_something_with(x)
```

原书还用下列错误写法举例。

```python
match x:
    case float:  # 这里是捕获名字
        do_something_with(x)
```

`case float:` 是捕获模式。它匹配任意对象，并把对象绑定到名字 `float`。对于 `float(x)` 这样的单位置子模式，匹配的是对象本身。PEP 634 规定这条特殊规则适用于 `bool`、`bytearray`、`bytes`、`dict`、`float`、`frozenset`、`int`、`list`、`set`、`str`、`tuple`。原书清单少列了前两项。 [PEP 634 · Class Patterns](https://peps.python.org/pep-0634/#class-patterns)

对这些内置类型，像构造器参数一样写在括号内的子模式，作用于匹配对象或当前子结构中的相应对象本身。普通自定义类有不同的规则，子模式会作用到实例属性。

#### 关键字类模式

看一个城市类和五个实例。

**示例 5-22 · City 类及实例**

```python
import typing

class City(typing.NamedTuple):
    continent: str
    name: str
    country: str


cities = [
    City('Asia', 'Tokyo', 'JP'),
    City('Asia', 'Delhi', 'IN'),
    City('North America', 'Mexico City', 'MX'),
    City('North America', 'New York', 'US'),
    City('South America', 'São Paulo', 'BR'),
]
```

可以用关键字类模式收集亚洲城市，再用捕获子模式收集国家代码。

```python
def match_asian_cities():
    results = []
    for city in cities:
        match city:
            case City(continent='Asia'):
                results.append(city)
    return results


def match_asian_countries():
    results = []
    for city in cities:
        match city:
            case City(continent='Asia', country=cc):
                results.append(cc)
    return results
```

`City(continent='Asia')` 匹配 `continent` 为 `'Asia'` 的 `City`，其他属性不限。`country=cc` 将 `country` 属性绑定到 `cc`，也可写成 `country=country`。关键字类模式显式写出属性名，适用于有这些属性的类。位置写法更短，但类本身要声明位置与属性的对应关系。

#### 位置类模式

对示例 5-22，可以用位置模式得到相同结果。

```python
def match_asian_cities_pos():
    results = []
    for city in cities:
        match city:
            case City('Asia'):
                results.append(city)
    return results


def match_asian_countries_pos():
    results = []
    for city in cities:
        match city:
            case City('Asia', _, country):
                results.append(country)
    return results
```

`City('Asia')` 对第一个位置指定要求，后面省略。第二个函数把第三个位置绑定到 `country`。这里的「第一个」「第三个」由类属性 `__match_args__` 规定，在支持模式匹配的 Python 版本中，本章的命名元组构建器会自动提供它，默认配置的 `@dataclass` 也会生成它。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; City.__match_args__</span>
<span class="terminal-output">(&#39;continent&#39;, &#39;name&#39;, &#39;country&#39;)</span></code></pre>


`__match_args__` 里的名字依次对应位置子模式。会演示如何在不借助构建器时手写它。


<aside class="fluent-callout" data-kind="tip"><strong>提示</strong>

位置和关键字可写在同一个模式中，例如 `City('Asia', country=code)`。`__match_args__` 可以只列出部分属性。其他属性仍可以用关键字子模式去访问，且不能重复指定同一个属性。

</aside>


### 本章小结

本章主要介绍 `collections.namedtuple`、`typing.NamedTuple` 和 `dataclasses.dataclass`。它们可以根据工厂函数实参创建数据类，后两种还能根据带标注的类声明创建或增强记录类型。两种命名元组生成元组子类，支持按名称访问，并用 `_fields` 暴露字段名元组。

接着并排比较了三种构建器，说明如何转为字典、查看字段名称及默认值，或者从已有对象创建修改后的实例。这也引出了对类型标注的初步考察，重点是 PEP 526 规定的类体属性标注。解释器不自动依据这些标注检查类型，Mypy 等外部工具可用它们静态分析源代码。普通类、`NamedTuple` 和 `dataclass` 对相同标注的处理并不一样。

随后介绍 `@dataclass` 的常用选项，特别是 `field(default_factory=...)`，以及 `ClassVar`、`InitVar` 两种在数据类中有特殊用途的标注。都柏林核心资源记录是一个较长的例子，展示如何用 `dataclasses.fields` 遍历字段并实现可读的 `__repr__`。

数据类过度使用会把数据和相关业务规则分散开来，可能是职责放错位置的迹象。最后，我们演示了对实例的类模式匹配，这一机制不限于本章构建器生成的对象。

### 延伸阅读

Python 标准库的构建器文档都有不少简短的示例。PEP 557 的大部分文字已经进入 `dataclasses` 文档，但「Why not just use namedtuple?」「Why not just use typing.NamedTuple?」和设计理由等段落仍值得读。Eric V. Smith 在设计理由末尾回答了哪些场合不适合用数据类。如果 API 必须与元组或字典兼容，或者需要超出 PEP 484 与 PEP 526 的类型校验，以及值校验或转换，就要另外选择或实现这些机制。 [PEP 557 · Data Classes](https://peps.python.org/pep-0557/) · [dataclasses 文档](https://docs.python.org/3.10/library/dataclasses.html)

Geir Arne Hjelle 在 Real Python 写了 Python 3.7 数据类指南。Raymond Hettinger 在 PyCon US 2018 的演讲《Dataclasses: The code generator to end all code generators》介绍了这个工具。

需要校验等更多特性时，可以了解 Hynek Schlawack 领导的 `attrs`，它比 `dataclasses` 出现得更早，提供更丰富的功能。项目的出发点是替使用者编写对象协议所需的样板代码，让开发者专心写类自己的行为。Eric V. Smith 在 PEP 557 里承认受其影响，作者推测，这种影响很可能也包括 Smith 的一项关键决定，即用类装饰器完成生成，省去引入专门基类或元类的需要。Twisted 创始人 Glyph 的《The One Python Library Everyone Needs》是关于 `attrs` 的入门文章，`attrs` 文档还比较了其他方案。

Dave Beazley 还写过数据类生成器 `cluegen`。原书推荐阅读项目说明，其中介绍了促使他重做构建器的实际用例。作者说，听过 Beazley 演讲的人会熟悉他从基础机制出发做 Python 元编程的方式。作者尤其喜欢项目说明里体现的取舍：现成工具能更快解决眼前的问题，一套解题方法则更灵活，可以随着新需求继续延展。

有关数据类代码坏味道，原书认为 Martin Fowler 的《重构》第二版是最合适的参考。新版删除了本章题记那句「数据类像孩子」，却改用更接近 Python 的现代 JavaScript 举例，第一版使用 Java。Refactoring Guru 上也有数据类坏味道的说明。

### 作者题外话

《The Jargon File》里的 Guido 条目提到「Guido 的时间机器」。据说只要用户提出新特性，他就常常回答「昨晚刚实现了」。作者借这一典故谈 Python 的字段声明。

Python 长期缺少快速而标准的实例属性声明。Smalltalk 可以写成这样。

```smalltalk
Object subclass: #Point
    instanceVariableNames: 'x y'
    classVariableNames: ''
    package: 'Kernel-BasicObjects'
```

第二行列实例属性，第三行列类属性。Python 一直可以给有初始值的类属性赋值。寻找更常用的实例属性时，过去通常要读 `__init__`，还可能有属性由其他方法或外部代码创建。

现在有 `@dataclass` 了，作者也指出两个代价。第一，`dataclass` 要靠类型标注识别普通字段，虽然 PEP 484 的类型标注总体是可选的。若不喜欢这股趋势，可以考虑 `attrs`。第二，在普通类体里赋值会声明类属性，而装饰过的类会把带标注的声明用作实例字段。下面四种写法说明差别。

```python
@dataclass
class Spam:
    repeat: int

@dataclass
class SpamWithDefault:
    repeat: int = 99

@dataclass
class SpamWithClassAttribute:
    repeat = 99

@dataclass
class SpamWithTypedClassAttribute:
    repeat: ClassVar[int] = 99
```

前两个 `repeat` 是实例字段，第三个是普通类属性，第四个是带标注的类属性。作者认为这变成了「规则的例外的例外」，不够 Pythonic。他说自己没有参与 PEP 526 或 PEP 557 的讨论，但希望改用带点号的名字声明实例字段。

```text
@dataclass
class HackerClubMember:
    .name: str
    .guests: list = field(default_factory=list)
    .handle: str = ''

    all_handles = set()
```

上面是作者的语法提案草图，不能作为 Python 执行。带点号的名字表示实例字段，无点号的仍按类属性理解。为此需要修改语言文法。作者最后开玩笑说，希望能借 Guido 的时间机器回到 2017 年，把这个点子介绍给核心团队。

### 本章重点自测

1. 现有代码需要用下标访问记录，选择哪一种构建器最容易保持兼容？类型标注从何处获得？
2. 普通类体只写 `a: int`，解释器会自动创建 `a` 属性吗？换成 `@dataclass` 后发生什么？
3. `guests: list[str]` 能拦住传入的整数列表吗？外部输入需要怎样校验？
4. `field(default_factory=list)` 何时调用工厂？两个构造调用显式传同一个列表时，结果是否共享？
5. 如果把 `frozen=True` 的实例字段设为列表，还能执行列表的 `.append()` 吗？它一定可哈希吗？
6. `ClassVar`、`InitVar` 与普通字段怎样分别出现在构造参数和 `fields()` 中？
7. 订单金额和折扣校验散落在多个服务中，什么时候应收拢到对象内？何时保留简单数据记录即可？
8. `case float:` 与 `case float():` 的匹配有什么不同？
9. 把 `City` 的前三个字段调整顺序，位置类模式与关键字类模式分别会受什么影响？
10. 若两个记录都有一个列表字段，修改 `_asdict()` 或 `asdict()` 结果中的列表，会分别影响哪个原对象？把嵌套的命名元组改成数据类后，JSON 结构可能怎样变化？
11. 给一个普通数据类实例动态加上 `source_line`，为什么 `vars()` 能看到它，`asdict()` 的结果却没有这个键？
12. 购物车的 `items` 是普通构造字段，`change_log` 使用 `field(init=False, default_factory=list)`。用 `replace()` 只改编号后，两份列表分别会发生什么？浅拷贝又会怎样？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. 两种命名元组都支持元组下标。需要给字段附上标注时，用 `typing.NamedTuple` 并用 `typing.get_type_hints` 读取。
2. 普通类只多一条标注记录。数据类会把它识别成必填实例字段，并生成初始化逻辑。
3. 标注帮助静态检查。外部输入需要显式解析和运行时校验，可放在边界构造函数或 `__post_init__`。
4. 省略该字段时调用。若两个调用都传同一个列表，工厂不会运行，两实例可以继续引用同一列表。
5. 冻结限制重新绑定或删除字段。列表对象仍可被修改。生成的哈希若涉及该列表，调用 `hash()` 会失败。
6. 普通字段默认进入构造器及 `fields()`；`ClassVar` 两处都不进；`InitVar` 进构造器并传给 `__post_init__`，不进 `fields()`。
7. 同一业务规则反复出现在调用方，且关系到对象能否处于合法状态，就适合集中实现。只过系统边界、没有这些规则的记录，可保持简单。
8. 前者是对任意对象的捕获。后者通过类模式检查是否为 `float` 的实例。
9. 位置对应 `__match_args__`，字段顺序变化可能改变匹配含义。关键字按名字读取，只要属性名和语义稳定，字段声明顺序不会影响匹配。
10. 命名元组的 `_asdict()` 保留列表引用，原记录能看到修改。数据类的 `asdict()` 递归生成列表，修改转换结果不影响原列表。嵌套命名元组经默认 JSON 编码得到数组，嵌套数据类经 `asdict()` 展开后得到带字段名的对象。
11. 有实例字典时，`vars()` 直接读取它，因此动态属性也会出现。`asdict()` 只转换 `dataclasses.fields()` 列出的字段，声明之外的动态属性不在其中。
12. `replace()` 把原来的 `items` 传给构造器，仍共享商品列表。生成的初始化方法调用工厂重建空日志。`copy.copy()` 会保留此例中两个列表的引用。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-19f2e12bc7-1/">第 6 章 对象引用、可变性与回收</a>
