---
title: default_factory 与可变默认值
date: '2026-12-11 08:50:00'
description: Python 学习笔记，default_factory 与可变默认值。
cover: /images/covers/fluent-24fe1bac40-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 753b03b89b2af3f5
obsidian_day: '2026-12-11'
obsidian_order: 111
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>火稚鸡（第三世代）</li><li>力壮鸡（第三世代）</li><li>火焰鸡（第三世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3cc2f7b41c-1/#%E5%AD%97%E6%AE%B5%E9%80%89%E9%A1%B9">字段选项</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bd12865425-1/">先修 · 引用与别名</a>

<img src="/images/fluent-python/d2a8d5358e6a842e.webp" alt="数据类默认工厂与对象归属">

`default_factory` 是一个可用零实参调用的对象。对于构造器接收的字段，省略该字段时，生成的初始化过程才调用工厂。独立性取决于工厂每次返回什么，`list` 会每次产生新列表。显式传入可变对象时，构造器通常只保存引用。

## 工程案例 · 购物车之间不能串数据

```python
from dataclasses import dataclass, field

@dataclass
class Cart:
    items: list[str] = field(default_factory=list)

first = Cart()
second = Cart()
first.items.append("A")
assert first.items == ["A"] and second.items == []
assert first.items is not second.items

shared = []
third = Cart(shared)
fourth = Cart(shared)
third.items.append("B")
assert fourth.items == ["B"]
assert third.items is fourth.items
```


<details class="fluent-callout" data-kind="solution"><summary>检查要点</summary>

前两次省略字段，分别调用工厂。后两次显式传值，均绑定到 `shared`，因此发生共享。若业务规定调用方和购物车必须隔离，还需在边界拷贝输入。工厂保证的是默认路径。

</details>


## 工程案例 · 换购物车编号时哪些列表会重建

购物车接收调用者传入的商品列表，同时维护一个内部变更日志。运行前预测 `replace(cart, cart_id='B')` 是否会保留原商品和原日志，再和 `copy.copy()` 的结果比较。

```python
from copy import copy
from dataclasses import dataclass, field, replace


@dataclass
class Cart:
    cart_id: str
    items: list[str] = field(default_factory=list)
    change_log: list[str] = field(init=False, default_factory=list)


cart = Cart('A')
cart.items.append('tea')
cart.change_log.append('added tea')

empty = Cart('B')
assert empty.items == [] and empty.items is not cart.items
assert empty.change_log == [] and empty.change_log is not cart.change_log

renamed = replace(cart, cart_id='B')
assert renamed.items is cart.items
assert renamed.change_log == [] and renamed.change_log is not cart.change_log

snapshot = copy(cart)
assert snapshot is not cart
assert snapshot.items is cart.items and snapshot.change_log is cart.change_log

independent = replace(cart, items=list(cart.items))
independent.items.append('coffee')
assert cart.items == ['tea']
```

`replace()` 用原对象中未被替换的构造参数调用 `__init__()`。因此 `items` 会作为实参传入，`change_log` 由生成的 `__init__()` 调用工厂重新创建。对这个数据类执行 `copy()` 会浅拷贝实例状态，两个列表引用都会保留。需要商品独立且日志归零时，可以像最后几行那样显式传入新列表。此例商品都是不可变字符串，复制一层列表就足够。[Python 标准库 · Default factory functions](https://docs.python.org/3.10/library/dataclasses.html#default-factory-functions) · [Python 标准库 · replace](https://docs.python.org/3.10/library/dataclasses.html#dataclasses.replace)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-02be8e77ef-1/">defaultdict 与缺键钩子</a>
