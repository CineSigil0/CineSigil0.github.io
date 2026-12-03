---
title: 动态属性的读取与写入契约
date: '2026-12-03 08:37:00'
description: Python 学习笔记，动态属性的读取与写入契约。
cover: /images/covers/fluent-08125ddc5c-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: a9a46f5fc41bdefd
obsidian_day: '2026-12-03'
obsidian_order: 38
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>猴怪（第一世代）</li><li>火暴猴（第一世代）</li><li>弃世猴（第九世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-82cd79100c-1/#Vector-%E7%AC%AC-3-%E7%89%88-%C2%B7-%E5%8A%A8%E6%80%81%E5%B1%9E%E6%80%A7%E8%AE%BF%E9%97%AE">动态属性访问</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-37235c64a7-1/">先修 · 属性访问</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a15a21414c-1/#%E7%94%A8%E5%8A%A8%E6%80%81%E5%B1%9E%E6%80%A7%E6%8E%A2%E7%B4%A2%E7%B1%BB-JSON-%E6%95%B0%E6%8D%AE">JSON 动态属性</a>

`__getattr__(self, name)` 是普通属性查找失败后的钩子。它可以从底层数据计算某个名字；不存在时应抛 `AttributeError`，以便 `hasattr()` 和带默认值的 `getattr()` 正确判断。若后来创建了同名实例属性，普通查找成功，后备钩子便不再执行。

公开一个动态别名时，要同时定义写入语义。可以拒绝同名赋值，也可以让写入更新同一来源。已知属性集合很小时，直接使用只读 `property` 往往更容易阅读。

## 综合练习 · 让报表旧字段名成为只读别名

报表仍以分保存金额。维护者曾把 `revenue` 改名为 `net_cents`，为旧消费者保留相同读取。新旧名读取同一来源，同时阻止别名被普通实例字段遮蔽。

```python
class Report:
    def __init__(self, net_cents: int) -> None:
        self.net_cents = net_cents

    def __getattr__(self, name: str) -> int:
        if name == 'revenue':
            return self.net_cents
        raise AttributeError(name)

    def __setattr__(self, name: str, value: object) -> None:
        if name == 'revenue':
            raise AttributeError('revenue is a read-only alias')
        super().__setattr__(name, value)


report = Report(1200)
assert report.revenue == report.net_cents
report.net_cents = 900
assert report.revenue == 900
assert getattr(report, 'missing', 0) == 0
try:
    setattr(report, 'revenue', 1)
except AttributeError:
    pass
else:
    raise AssertionError('the alias should stay read-only')
assert report.revenue == 900 and 'revenue' not in vars(report)
```

报表仍可以从公开的新字段更新。进一步练习是把别名改成同一位置的只读属性，验证现有调用和异常预期保持一致。实现通用的 `__setattr__` 时，把不需特殊处理的赋值委托给 `super()`，避免在方法内重复触发自己。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7db336c5ae-1/">对象表示与二进制协议</a>
