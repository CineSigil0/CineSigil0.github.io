---
title: 第 1 章 Python 数据模型 · 3/6
date: '2026-11-28 08:09:00'
description: Fluent Python 学习笔记，第 1 章 Python 数据模型。
cover: /images/covers/fluent-285eada9cf-3.webp
categories:
  - Python
tags:
  - Python
  - Fluent Python
series: Fluent Python
mathjax: true
obsidian_revision: 3921c93e8d665e1d
obsidian_day: '2026-11-28'
obsidian_order: 10
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>冷水猴（第五世代）</li><li>冷水猿（第五世代）</li></ol></nav>

## How Special Methods Are Used

关于特殊方法，首先要知道的一点是：它们是给 Python 解释器调用的，而不是给你直接调用的。你不会写 `my_object.__len__()`，而是写 `len(my_object)`；如果 `my_object` 是你自定义类的实例，那么 Python 就会去调用你实现的 `__len__` 方法。

对于 `list`、`str`、`bytearray` 等内置类型，以及 NumPy 数组等扩展类型，解释器可以走底层长度操作。原书以 C 实现的变长对象结构 `PyVarObject` 为例。这个 C 结构体使用具名字段存储对象头和长度信息。读取保存在 `ob_size` 中的计数，比分派到 Python 编写的方法更直接。<sup><a href="#fn-bb63850122">2</a></sup>


<aside class="fluent-callout" data-kind="note"><strong>学习补注 · CPython 的长度分派</strong>

`len()` 通过对象类型查找底层长度入口。CPython 3.10 的 `list` 读取 `ob_size`，而 Unicode 字符串通过自己的长度字段返回码点数。不同内置和扩展类型可以有自己的字段或计算方法。 [CPython 3.10.13 · PyObject_Size](https://github.com/python/cpython/blob/v3.10.13/Objects/abstract.c) · [列表长度](https://github.com/python/cpython/blob/v3.10.13/Objects/listobject.c) · [字符串长度](https://github.com/python/cpython/blob/v3.10.13/Objects/unicodeobject.c)

</aside>


在大多数情况下，对特殊方法的调用都是隐式的。比如，语句 `for i in x:` 会取得 `iter(x)`，这可能触发 `x` 的类型提供的 `__iter__`。对于没有 `__iter__` 的序列式对象，解释器可以改用 `__getitem__` 从索引 0 逐项读取，直到 `IndexError`。前面的 `FrenchDeck` 就走这个路径。

在日常代码中，特殊方法通常由你实现，由 Python 在用到时调用。大量使用元编程（metaprogramming）时，才比较常见到显式调用。作者举出的一个常见例外是 `__init__`：在子类的 `__init__` 中，可以用 `super().__init__(...)` 调用继承链上的初始化方法。

如果你确实需要调用某个特殊方法，通常更好的做法是调用相关的内建函数（比如 `len`、`iter`、`str` 等）。这些内建函数会去调用相应的特殊方法，但往往还会提供其他服务——而且对于内建类型来说，这样做比直接调用方法更快。例如第 17 章第 598 页的<a href="/fluent-python/" data-fluent-target="/notes/fluent-6e69ca9c36-1/#%E5%B8%A6%E5%8F%AF%E8%B0%83%E7%94%A8%E5%AF%B9%E8%B1%A1%E7%9A%84-iter">带可调用对象的 iter</a>。

接下来的几节，我们会看看使用特殊方法的一些最重要的场景：

- 数值类型的模拟
- 对象的字符串表示
- 对象的布尔值
- 容器类型的实现

### 模拟数值类型（Emulating Numeric Types）

有若干特殊方法可以让用户自定义的对象对 `+` 等运算符做出响应。我们会在第 16 章中更详细地讨论这些内容，不过这里的目标是通过另一个简单的例子，进一步说明如何使用特殊方法。

我们将实现一个类，用来表示二维向量——也就是数学和物理中用到的欧几里得向量（见图 1-1）。


<aside class="fluent-callout" data-kind="tip"><strong>向量能扩展到更多维数</strong>

内置的 `complex` 也能表示二维向量，而我们写的类可以推广到 n 维。原书这里指向第 17 章，实际的多维实现见<a href="/fluent-python/" data-fluent-target="/notes/fluent-82cd79100c-1/">第 12 章</a>。

</aside>


<img src="/images/fluent-python/959671d8488cd6fe.webp" alt="图1-1 二维向量加法彩色图">

*图 1-1 · 二维向量加法。蓝色与绿色箭头分别表示 `(2, 4)` 和 `(2, 1)`，紫色箭头是它们逐分量相加得到的 `(4, 5)`。据书内第 10 页重绘。*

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


我们还可以实现 `*` 运算符来完成标量乘法（scalar multiplication），也就是用一个数去乘一个向量，得到模按比例变化的新向量。如原书示例所示，乘以正数时方向相同。负标量会反转方向，乘以零得到零向量。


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

## 脚注

<div class="fluent-footnote" id="fn-bb63850122">

2. C 的 `struct` 是有命名字段的记录类型。

</div>

---

下一篇预告 · <a href="/fluent-python/" data-fluent-target="/notes/fluent-285eada9cf-4/">第 1 章 Python 数据模型 · 4/6</a>
