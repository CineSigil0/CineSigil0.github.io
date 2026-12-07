---
title: 数据传输对象与领域规则
date: '2026-12-07 08:19:00'
description: Python 学习笔记，数据传输对象与领域规则。
cover: /images/covers/fluent-eb5c1e229b-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 557bf0caffdd470b
obsidian_day: '2026-12-07'
obsidian_order: 80
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>由克希（第四世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3cc2f7b41c-1/#%E6%95%B0%E6%8D%AE%E7%B1%BB%E4%BD%9C%E4%B8%BA%E4%BB%A3%E7%A0%81%E5%9D%8F%E5%91%B3%E9%81%93">数据类作为代码坏味道</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0b72286df0-1/">先修 · 封装</a>

数据传输对象通常明确描述系统边界上接收或发送的字段。业务对象还可以负责维护自己的合法状态。当金额、折扣、状态迁移等规则被不同调用方重复编写时，应检查这些规则能否集中到负责该状态的对象或服务。

## 工程案例 · 折扣不得大于订单金额

金额用整数分表示。导入记录保留输入数据，订单对象集中验证并计算实付金额。

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class ImportedOrder:
    order_id: str
    total_cents: int
    discount_cents: int

@dataclass(frozen=True)
class Order:
    order_id: str
    total_cents: int
    discount_cents: int

    def __post_init__(self):
        if not 0 <= self.discount_cents <= self.total_cents:
            raise ValueError("折扣必须在 0 到订单金额之间")

    def payable_cents(self):
        return self.total_cents - self.discount_cents

row = ImportedOrder("A001", 1000, 200)
order = Order(row.order_id, row.total_cents, row.discount_cents)
assert order.payable_cents() == 800

try:
    Order("A002", 100, 120)
except ValueError:
    pass
else:
    raise AssertionError("超出订单金额的折扣应被拒绝")
```


<details class="fluent-callout" data-kind="solution"><summary>设计检查</summary>

金额校验和计算都在订单对象里，调用方共享同一套规则。数据库操作、锁和跨订单规则通常还需要服务或事务。边界记录可以保留供应方的表示，进入业务对象前再完成校验或转换。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-4a8a505590-1/">数据描述符与属性查找优先级</a>
