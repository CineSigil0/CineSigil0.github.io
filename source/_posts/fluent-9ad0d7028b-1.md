---
title: 策略模式与规则注入
date: '2026-12-02 08:33:00'
description: Python 学习笔记，策略模式与规则注入。
cover: /images/covers/fluent-9ad0d7028b-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 3d8f7650bc34bbcb
obsidian_day: '2026-12-02'
obsidian_order: 34
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>象征鸟（第五世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a162247a69-1/#%E6%A1%88%E4%BE%8B-%C2%B7-%E9%87%8D%E6%9E%84%E7%AD%96%E7%95%A5%E6%A8%A1%E5%BC%8F">策略模式</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a162247a69-1/#%E7%94%A8%E8%A3%85%E9%A5%B0%E5%99%A8%E5%A2%9E%E5%BC%BA%E7%AD%96%E7%95%A5%E6%A8%A1%E5%BC%8F">注册策略</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7dfd634861-1/">先修 · 回调接口</a>

**策略模式**用共同契约封装多个可替换的算法，让上下文把某项计算委托给选定的策略。这里的上下文负责流程，例如计算发货应收金额。策略只负责一项决策，例如根据包裹属性算运费。谁选策略、何时选，可以由调用方或配置层决定。

当契约只有一次调用时，可用 `Callable[[Shipment], int]` 表达。参数是包裹，回传金额以分计。静态类型只能表达整数，非负和业务限额是独立约定。若规则需要自带配置、持久状态或多种操作，可考虑可调用对象或协议。

## 综合练习 · 为报价流程注入运费策略

同一个报价流程，在线上按重量计费，在自提时免运费。比较多个可选渠道时，候选集合由调用方提供；没有候选意味着渠道不可用。缓存真实运费时还得把规则版本、地区或生效时间纳入缓存契约。

```python
from collections.abc import Callable, Iterable
from dataclasses import dataclass


@dataclass(frozen=True)
class Shipment:
    goods_cents: int
    grams: int


FeeRule = Callable[[Shipment], int]


def standard_fee(shipment: Shipment) -> int:
    return 500 if shipment.grams <= 1000 else 800


def pickup_fee(shipment: Shipment) -> int:
    return 0


def quote(shipment: Shipment, fee_rule: FeeRule) -> int:
    fee = fee_rule(shipment)
    if fee < 0:
        raise ValueError('fee must be nonnegative')
    return shipment.goods_cents + fee


def cheapest_quote(shipment: Shipment, rules: Iterable[FeeRule]) -> int:
    return min(quote(shipment, rule) for rule in rules)


parcel = Shipment(4200, 1000)
assert quote(parcel, standard_fee) == 4700
assert quote(Shipment(4200, 1001), standard_fee) == 5000
assert cheapest_quote(parcel, (standard_fee, pickup_fee)) == 4200
try:
    quote(parcel, lambda shipment: -1)
except ValueError:
    pass
else:
    raise AssertionError('negative fee should fail')
```

代码有三个可单测的层次：运费规则的门槛、报价对负数的防御、候选渠道的比较。试着加入同城策略，验证无需改动 `quote`，并在候选允许为空的场景明确用异常还是返回缺省值。

## 综合练习 · 给订单保留命中的折扣规则

结算日志需要同时记录折扣金额和规则编号。下面的规则序列按业务优先级排列，同额时先配置的规则获选。零折扣表示没有优惠，候选为空时也返回这个结果。每条规则接收同一个订单金额，以分为单位计算。

```python
from collections.abc import Callable, Sequence
from dataclasses import dataclass


@dataclass(frozen=True)
class DiscountRule:
    code: str
    calculate: Callable[[int], int]


@dataclass(frozen=True)
class AppliedDiscount:
    cents: int
    rule_code: str | None


def choose_discount(
    total_cents: int, rules: Sequence[DiscountRule]
) -> AppliedDiscount:
    if total_cents < 0:
        raise ValueError('total must be nonnegative')
    best = AppliedDiscount(0, None)
    for rule in rules:
        cents = rule.calculate(total_cents)
        if not 0 <= cents <= total_cents:
            raise ValueError(f'invalid discount for {rule.code}')
        if cents > best.cents:
            best = AppliedDiscount(cents, rule.code)
    return best


welcome = DiscountRule('WELCOME', lambda total: min(total, 150))
member = DiscountRule('MEMBER', lambda total: total // 10)

assert choose_discount(1500, [welcome, member]) == AppliedDiscount(150, 'WELCOME')
assert choose_discount(1500, [member, welcome]) == AppliedDiscount(150, 'MEMBER')
assert choose_discount(2000, [welcome, member]) == AppliedDiscount(200, 'MEMBER')
assert choose_discount(1500, []) == AppliedDiscount(0, None)
assert choose_discount(0, [welcome, member]) == AppliedDiscount(0, None)

broken = DiscountRule('BAD_RULE', lambda total: total + 1)
try:
    choose_discount(1500, [broken])
except ValueError as error:
    assert str(error) == 'invalid discount for BAD_RULE'
else:
    raise AssertionError('expected invalid discount to fail')
```

按顺序只计算每条规则一次。比较用 `>`，因此候选只能在金额更高时替换已经选中的规则。可以试着把它换成 `>=`，观察两个同额断言和零折扣断言如何失败。新增规则时，除了测试金额，还要在实际配置顺序下断言命中的规则编号。

## 综合练习 · 下单时固定购物车内容

下单后，购物车界面还可以增删商品。若已生成的订单直接持有那个列表，重新计算时就会读到修改后的内容。下面用商品行金额（单位为分）演示在订单边界保存快照。

```python
from collections.abc import Callable, Iterable, Sequence
from dataclasses import dataclass


@dataclass(frozen=True)
class Quote:
    line_cents: Sequence[int]

    def due(self, discount: Callable[[int], int]) -> int:
        total = sum(self.line_cents)
        return total - discount(total)


def capture_cart(line_cents: Iterable[int]) -> Quote:
    return Quote(tuple(line_cents))


def member_discount(total: int) -> int:
    return total // 10


cart = [1500, 500]
live = Quote(cart)
confirmed = capture_cart(cart)
assert live.due(member_discount) == confirmed.due(member_discount) == 1800

cart.append(1000)
assert live.due(member_discount) == 2700
assert confirmed.due(member_discount) == 1800
assert capture_cart(cart).due(member_discount) == 2700
```

`Sequence[int]` 描述代码可以使用的序列接口，参照的对象仍可以是列表。`frozen=True` 限制重绑字段。`capture_cart()` 额外建立元组，才把本例中的行金额与外部列表隔开。第 10 章的 `LineItem` 由字符串、整数和 `Decimal` 组成，按条目做元组快照也能固定这些行。如果业务记录还含有可变明细，需要另行决定快照涵盖哪些字段。[Python 标准库 · Frozen instances](https://docs.python.org/3.10/library/dataclasses.html#frozen-instances)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-6212681947-1/">插件注册与元类冲突</a>
