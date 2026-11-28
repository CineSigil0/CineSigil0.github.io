---
title: 第 1 章 Python 数据模型 · 4/6
date: '2026-11-28 08:10:00'
description: Python 学习笔记，第 1 章 Python 数据模型。
cover: /images/covers/fluent-285eada9cf-4.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 3921c93e8d665e1d
obsidian_day: '2026-11-28'
obsidian_order: 11
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>冷水猴（第五世代）</li><li>冷水猿（第五世代）</li></ol></nav>

## String Representation

`__repr__` 这个特殊方法会被内建函数 `repr` 调用，用来获取对象的字符串表示，以便查看。如果没有自定义的 `__repr__`，Python 控制台会把一个 `Vector` 实例显示成 `<Vector object at 0x10e100070>` 这样的形式。

交互式控制台和调试器会对求值后的表达式结果调用 `repr`；经典的 `%` 字符串格式化中，`%r` 占位符也会调用 `repr`；而在新的格式化字符串语法中（包括 f-string 和 `str.format` 方法），`!r` 转换标志同样会调用 `repr`。

在 `__repr__` 的 f-string 里，`!r` 会对每个显示的属性调用 `repr()`。这样就能区分 `Vector(1, 2)` 和 `Vector('1', '2')`，因为字符串的表示带引号。本例的向量运算要求坐标是数值。示例的构造方法没有校验参数，传入字符串也能创建实例，但求模等运算会失败。

`__repr__` 返回的字符串应该是**不含歧义**的，而且如果可能的话，最好能和“重新创建该对象所需的源代码”保持一致。这就是为什么我们的 `Vector` 的表示看起来就像是在调用类的构造函数（例如 `Vector(3, 4)`）。

与之相对，`__str__` 会被内建函数 `str()` 调用，并且会被 `print` 函数隐式使用。它应该返回一个适合给终端用户展示的字符串。

有时候，`__repr__` 返回的字符串本身就足够友好，这时你就不必再去实现 `__str__`——因为从 `object` 类继承下来的默认实现会在需要时回退调用 `__repr__`。如果对象还需要面向用户的显示格式，可以单独定义 `__str__`。


<aside class="fluent-callout" data-kind="tip"><strong>先实现哪一种字符串表示</strong>

习惯了其他语言的 `toString` 方法，容易写了 `__str__` 就收工。在 Python 中，如果只准备实现其中一个，作者建议优先实现 `__repr__`。Stack Overflow 的问答《What is the difference between __str__ and __repr__ in Python?》中，Alex Martelli 和 Martijn Pieters 都给出了解释。

</aside>


## Boolean Value of a Custom Type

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


## Collection API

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

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-5/">第 1 章 Python 数据模型 · 5/6</a>
