---
title: 高阶函数与回调接口
date: '2026-12-03 08:45:00'
description: Python 学习笔记，高阶函数与回调接口。
cover: /images/covers/fluent-7dfd634861-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 1fe561bbe209aba7
obsidian_day: '2026-12-03'
obsidian_order: 46
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>奈克洛兹玛（第七世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-d4fae7d77b-1/#%E9%AB%98%E9%98%B6%E5%87%BD%E6%95%B0">高阶函数</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-d73907bbc2-1/">先修 · 函数概念</a>

**高阶函数**接收函数作为实参，或返回函数作为结果。Python 中这类接口往往也允许其他可调用对象。**回调**是提供给另一个组件，由那个组件在约定时机按约定参数调用的可调用对象。运行可以是同步的，例如 `sorted(rows, key=rank)` 在排序过程中调用 `rank(row)`，也可以是事件发生时才运行。两者描述的对象不同：前者描述接收或产生函数的一方，后者描述被交给调用方的行为。

把函数当作配置传入时，四个问题决定接口能否接好。

| 问题 | `sorted(rows, key=rank)` 的约定 |
| --- | --- |
| 谁调用 | `sorted` 调用 `rank` |
| 传什么 | 一个待排序的元素 |
| 要什么结果 | 可与其他键比较的值 |
| 什么时候调用 | 在一次排序过程中，对每个输入元素计算一次键 |

`key=rank` 传入函数本身。写成 `key=rank()` 会先求值，把调用结果交给 `sorted`。如果返回的是数值，排序过程通常会在尝试调用该数值时失败。能通过 `callable(rank)` 只说明对象支持调用，参数和返回值仍需符合约定。

## 实操 · 用同一份订单生成两个队列

规则一给客服用，按优先级从高到低，同级按订单编号升序。规则二给账务用，按金额从高到低，同价按订单编号升序。队列构建函数复用同一流程，规则分别命名，便于单独测试。

```python
def by_priority(order):
    return -order['priority'], order['id']


def by_amount(order):
    return -order['amount'], order['id']


def queue_order_ids(orders, rank):
    return [row['id'] for row in sorted(orders, key=rank)]


orders = [
    {'id': 'B', 'priority': 2, 'amount': 10},
    {'id': 'A', 'priority': 2, 'amount': 20},
    {'id': 'C', 'priority': 1, 'amount': 20},
]
assert queue_order_ids(orders, by_priority) == ['A', 'B', 'C']
assert queue_order_ids(orders, by_amount) == ['A', 'C', 'B']
assert queue_order_ids([], by_amount) == []
assert [order['id'] for order in orders] == ['B', 'A', 'C']
```

第一项取负数，用默认升序实现降序效果。第二项作为平局规则，独立比较。先预测再运行。进一步练习是为金额缺失设计明确的校验或排序规则，再新增一个测试观察该规则是否生效。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-aa1a6ae04a-1/">工作进程、队列与退出协议</a>
