---
title: property、校验与对象不变量
date: '2026-12-13 08:56:00'
description: Python 学习笔记，property、校验与对象不变量。
cover: /images/covers/fluent-7f2c3afb6c-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 37a3f70ffde8587a
obsidian_day: '2026-12-13'
obsidian_order: 117
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>卡拉卡拉（第一世代）</li><li>嘎啦嘎啦（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a15a21414c-1/#LineItem-%E7%AC%AC-2-%E7%89%88-%C2%B7-%E6%A0%A1%E9%AA%8C%E5%9E%8B%E7%89%B9%E6%80%A7">校验型特性</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a15a21414c-1/#%E7%BC%96%E5%86%99%E7%89%B9%E6%80%A7%E5%B7%A5%E5%8E%82">特性工厂</a>

**对象不变量**描述对象在公开操作完成后应满足的条件。它可能涉及一个字段，也可能要求多个字段之间满足关系。getter 提供读取，setter 可以把单项修改导向统一校验入口。如果规则同时依赖若干字段，应尽量先验证整项候选更新，再一次提交状态。

## 综合练习 · 修改折扣范围时保留原状态

折扣上下限以整数百分比记录，满足 `0 <= minimum <= maximum <= 100`。普通赋值走两个 setter。批量调整可以一次改变上下限，因而可以直接从 `(10, 20)` 调整到 `(30, 40)`。

```python
class DiscountRange:
    def __init__(self, minimum, maximum):
        self.set_bounds(minimum, maximum)

    def set_bounds(self, minimum, maximum):
        if type(minimum) is not int or type(maximum) is not int:
            raise TypeError('bounds must be integer percentages')
        if not 0 <= minimum <= maximum <= 100:
            raise ValueError('require 0 <= minimum <= maximum <= 100')
        self._bounds = (minimum, maximum)

    @property
    def minimum(self):
        return self._bounds[0]

    @minimum.setter
    def minimum(self, value):
        self.set_bounds(value, self.maximum)

    @property
    def maximum(self):
        return self._bounds[1]

    @maximum.setter
    def maximum(self, value):
        self.set_bounds(self.minimum, value)


discount = DiscountRange(10, 20)
try:
    discount.minimum = 30
except ValueError:
    assert (discount.minimum, discount.maximum) == (10, 20)
else:
    raise AssertionError('invalid range should fail')
discount.set_bounds(30, 40)
discount.maximum = 45
assert (discount.minimum, discount.maximum) == (30, 45)
try:
    DiscountRange(True, 45)
except TypeError:
    pass
else:
    raise AssertionError('boolean should not count as a percentage')
```

成员赋值可以继续保持直观，但成组变更有专用入口。把候选状态组装、校验并作为一个元组保存，可以防止这段代码在校验失败时留下部分修改。这个组织方式不提供多线程的业务级事务。公共模型中，可避免暴露绕过校验的底层写入操作。

## 综合练习 · 区分属性定义和读取失败

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a15a21414c-1/#%E4%BA%94%E4%B8%AA%E5%86%85%E7%BD%AE%E5%87%BD%E6%95%B0">回第 22 章 · 属性内省</a>

订单对象的 `total` property 读取一个写错名字的内部字段。假设报表拿 `hasattr(order, 'total')` 判断能否算总价，再用 `getattr()` 给缺失值设置默认值。看看坏掉的 getter 会怎样通过这两次探测。

```python
from inspect import getattr_static


class Order:
    def __init__(self, amount_cents):
        self._amount_cents = amount_cents

    @property
    def total(self):
        return self._ammount_cents


order = Order(1200)
assert not hasattr(order, 'total')
missing = object()
assert getattr(order, 'total', missing) is missing
assert getattr_static(order, 'total') is Order.total

try:
    order.total
except AttributeError as error:
    assert '_ammount_cents' in str(error)
else:
    raise AssertionError('expected the getter to fail')
```

直接读取会进入 getter，追踪异常能看到错误发生在读取 `_ammount_cents` 时。`getattr_static()` 不调用 getter，因此此处返回 property 对象。它也可能漏掉由 `__getattr__()` 动态生成的属性，适合用来检查静态定义。把 getter 中的字段改为 `_amount_cents` 后，报表应能从 `order.total` 取得 `1200`。 [Python 文档 · getattr_static](https://docs.python.org/3.10/library/inspect.html#inspect.getattr_static)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ed7c4d552b-1/">random.choice函数</a>
