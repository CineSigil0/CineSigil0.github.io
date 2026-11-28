---
title: 第 1 章 Python 数据模型 · 5/6
date: '2026-11-28 08:11:00'
description: Python 学习笔记，第 1 章 Python 数据模型。
cover: /images/covers/fluent-285eada9cf-5.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 3921c93e8d665e1d
obsidian_day: '2026-11-28'
obsidian_order: 12
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>冷水猴（第五世代）</li><li>冷水猿（第五世代）</li></ol></nav>

## Overview of Special Methods

《Python 语言参考》的 **“数据模型（Data Model）”** 章节列出了 80 多个特殊方法名称，其中超过一半用于实现算术、按位运算以及比较运算符。为了概览这些可用的特殊方法，请查看后面的表格。

**表 1-1** 展示了特殊方法名称，但不包括那些用于实现中缀运算符或核心数学函数（如 `abs`）的方法。后续笔记还会展开其中的异步方法与类定制钩子，例如：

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


## Why len Is Not a Method

核心开发者 Raymond Hettinger 用《Python 之禅》中的一句话解释过这个问题：**“实用性胜过纯粹性（practicality beats purity）。”**

前面介绍过许多内置类型的 `len(x)` 为什么很快。以 CPython 的内置列表为例，底层长度操作直接读取 C 结构体中的计数，省去了 Python 方法调用。获取集合中元素数量是一个极其常见的操作，因此必须对最基本、最常用的类型（如 `str`、`list`、`memoryview` 等）做到极高效率。

换句话说，`len` 并不是作为方法被调用的——它是 Python 数据模型的一部分，和 `abs` 一样由数据模型规定用法。实现 `__len__`，就能让自己的对象也支持 `len`。这在内置类型的效率和语言的一致性之间取得了平衡。《Python 之禅》里还有一句同样适用的话，**特殊情况也不足以破坏规则**。


<aside class="fluent-callout" data-kind="tip"><strong>把 abs 和 len 看成一元运算符</strong>

从这个角度看，`abs(x)` 和 `len(x)` 的函数调用形式就容易理解了，即使读者习惯了面向对象语言里的方法调用形式。Python 的直接前身 ABC 语言率先采用过不少 Python 后来拥有的特性。ABC 的 `#s` 相当于 `len(s)`。把 `#` 写在中间时，`x#s` 统计 `x` 在 `s` 中出现的次数，对应 Python 序列的 `s.count(x)`。

</aside>


## 本章总结

通过实现特殊方法，你的对象就能像内建类型一样表现，从而使 Python 社区所推崇的“Pythonic” 代码风格成为可能。

对 Python 对象而言，一个基本需求是拥有两个可用的字符串表示形式：

- 一个供调试和日志使用（`__repr__`）
- 一个供最终用户查看（`__str__`）

这也是为什么数据模型中包含 `__repr__` 和 `__str__`。

模拟序列行为（如前面的 `FrenchDeck` 示例）是特殊方法最常见的用途之一。例如，数据库访问库经常将查询结果包装为行为类似序列的集合。第 2 章介绍如何用好已有的序列类型，第 12 章会把这里的二维 `Vector` 扩展到任意维数，借此说明如何实现自己的序列。

运算符重载让 Python 能提供多种数值类型。从内置数值到标准库中的 `decimal.Decimal` 和 `fractions.Fraction`，都支持中缀算术运算。NumPy 的矩阵和张量也支持中缀运算。第 16 章将通过扩展 `Vector` 展示如何实现运算符，包括反向运算符和增强赋值。

后续章节会进一步介绍异步、迭代和属性访问等场景中的特殊方法。

## 延伸阅读

《Python 语言参考》的「数据模型」一章，是本章和后续章节可查阅的语言参考。 [Python 语言参考 · 数据模型](https://docs.python.org/3.10/reference/datamodel.html)

Alex Martelli、Anna Ravenscroft、Steve Holden 合著的《Python in a Nutshell》第三版（O’Reilly）深入介绍了数据模型。关于属性访问机制，除了 CPython 自己的 C 源码，也可以参照这本参考书的说明。Martelli 还在 Stack Overflow 回答过许多 Python 问题。

David Beazley 有两本书详细讲解 Python 3 的数据模型。《Python Essential Reference》第四版由 Addison-Wesley 出版，《Python Cookbook》第三版由他和 Brian K. Jones 合著、O’Reilly 出版。

Gregor Kiczales、Jim des Rivières、Daniel G. Bobrow 合著的《The Art of the Metaobject Protocol》（MIT Press）解释了元对象协议的概念。Python 数据模型就是一种元对象协议。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-6/">第 1 章 Python 数据模型 · 6/6</a>
