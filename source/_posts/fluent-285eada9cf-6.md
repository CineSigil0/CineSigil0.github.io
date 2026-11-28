---
title: 第 1 章 Python 数据模型 · 6/6
date: '2026-11-28 08:12:00'
description: Python 学习笔记，第 1 章 Python 数据模型。
cover: /images/covers/fluent-285eada9cf-6.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 3921c93e8d665e1d
obsidian_day: '2026-11-28'
obsidian_order: 13
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>冷水猴（第五世代）</li><li>冷水猿（第五世代）</li></ol></nav>

## 补充概念

### 数据模型还是对象模型

Python 文档称它为「Python 数据模型」，多数作者可能会叫它「Python 对象模型」。《Python in a Nutshell》第三版和 David Beazley 的《Python Essential Reference》第四版都是讲这个主题的好书，用的都是「对象模型」。维基百科给出的第一种定义，大意是某门编程语言中对象通常具备的性质。这正是 Python 数据模型所描述的内容。本系列沿用 Python 语言参考的叫法「数据模型」。

### 麻瓜的方法

《The Original Hacker’s Dictionary》对 *magic* 的定义包括两类情况。一类是还未解释、或过于复杂而难以解释的事。另一类是鲜为人知，却能使原本不可能之事成为可能的特性。

Ruby 社区把与特殊方法对应的机制称为 *magic methods*。Python 社区也有不少人沿用这个词。这些特殊方法都有公开的调用约定。Python 和 Ruby 都给用户开放了文档齐备的元对象协议，让你我这样的麻瓜也能模拟许多解释器核心开发者可以使用的特性。

可以用 Go 的早期语言规范对照这一点。有些 Go 对象拥有用户无法为自定义类型增添的语法能力。数组、字符串和映射可以写成 `a[i]`，却没有一个钩子能让自己从头定义的集合类型按同样的语法下标访问。当时 Go 也没有供用户实现的可迭代接口或迭代器对象，`for/range` 仅对五类内置结构适用，包括数组、字符串和映射。当时 Go 在这方面留给自定义类型的扩展面比 Python 和 Ruby 小。


<aside class="fluent-callout" data-kind="note"><strong>学习补注 · Go 后续版本</strong>

Go 1.22 为 `range` 增加了整数，1.23 又让符合签名约定的迭代函数可以作为 `range` 的表达式。下标运算仍按语言规范支持的类型执行，结构体不能靠自定义方法重载 `a[i]`。 [Go · 迭代函数](https://go.dev/doc/go1.23#language) · [Go · 下标表达式](https://go.dev/ref/spec#Index_expressions)

</aside>


### 元对象

《The Art of the Metaobject Protocol》（简称 AMOP）讨论的「元对象协议」有助于理解 Python 数据模型和其他语言中的类似机制。「元对象」指语言本身的构建块，「协议」在这里和接口同义。因此，元对象协议可以看作是「对象模型」的另一种说法，也就是核心语言构造的 API。

丰富的元对象协议让一门语言可以扩展到新的编程范式。AMOP 的第一作者 Gregor Kiczales 后来成为面向切面编程的先驱，也是 Java 扩展 AspectJ 的最初作者。面向切面编程在 Python 这样的动态语言中较容易实现，也已有框架采用它。例如 `zope.interface` 是构建 Plone 内容管理系统所用框架的一部分。

## 本章重点自测

1. 只实现 `__len__` 和整数下标时，`len`、反向迭代、切片各有什么前提？
2. 为什么 `FrenchDeck` 能复用列表的行为？修改内部数据结构时要保留什么？
3. `repr(x)` 和 `bool(x)` 各回答什么问题？没有 `__bool__` 时会怎样？
4. `for card in deck` 在没有 `__iter__` 的情况下怎样知道该停了？
5. 仿照图 1-1 写下 `Vector(3, 4) * -2` 的坐标和模。原示例能直接把 `-2` 放到左边吗？
6. 派生自 `Sequence` 时，通常至少实现哪两个方法？哪几个常见方法会由基类提供？
7. 把 `deck.__len__` 设成一个返回 `1` 的函数后，`deck.__len__()` 和 `len(deck)` 各返回什么？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. `len` 要求非负整数长度，反向迭代还要能读取有效整数下标。切片要求 `__getitem__` 能处理 `slice`。
2. 它持有列表，并把公开操作委托给列表。替换内部存储时要保持公开操作、返回结果和边界异常。
3. `repr` 给出便于检查对象的字符串。没有 `__bool__` 时，真值检查可使用 `__len__`，两者皆无时默认视为真。
4. 从整数索引 `0` 开始逐项调用下标协议，遇到 `IndexError` 时结束。
5. 坐标为 `(-6, -8)`，模为 `10.0`。原例没有 `__rmul__`，`-2 * Vector(3, 4)` 会抛出 `TypeError`。
6. 实现 `__len__` 和 `__getitem__`。基类提供 `__iter__`、`__reversed__`、`__contains__`、`index` 和 `count`。
7. 显式调用先找到实例属性，返回 `1`。隐式长度操作从类型查找特殊方法，仍返回 `52`。

</details>


---

第 1 章的 6 篇笔记已齐全。

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-1/">第 2 章 序列 · 1/15</a>
