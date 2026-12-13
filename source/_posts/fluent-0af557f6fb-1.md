---
title: TypeVar 与 Protocol 的接口约束
date: '2026-12-13 08:00:00'
description: Python 学习笔记，TypeVar 与 Protocol 的接口约束。
cover: /images/covers/fluent-0af557f6fb-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 028228e538b59563
obsidian_day: '2026-12-13'
obsidian_order: 121
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>小火龙（第一世代）</li><li>火恐龙（第一世代）</li><li>喷火龙（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-cedf2cb169-1/#%E5%8F%82%E6%95%B0%E5%8C%96%E6%B3%9B%E5%9E%8B%E4%B8%8E-TypeVar">TypeVar</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-cedf2cb169-1/#%E9%9D%99%E6%80%81%E5%8D%8F%E8%AE%AE">静态协议</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-4bf0789cb0-1/">先修 · 组合、委托与多态</a>

类型变量可让一个签名的多个位置共享同一类型解。例如 `def first(rows: Sequence[T]) -> T` 保留元素类型。添加 `bound=P` 表示求出的类型必须可赋给上界 `P`。如果直接把返回标成 `P`，调用方只能依赖 `P` 承诺的能力。分别列出 `TypeVar('T', str, bytes)` 则是让解从指定候选选取。

静态 `Protocol` 用成员签名定义结构接口。类的成员兼容就能满足协议。成员的行为正确性仍由实现和测试保证，即使使用 `@runtime_checkable`，运行时检查也不会验证方法签名及业务语义。 [PEP 544](https://peps.python.org/pep-0544/)

## 综合练习 · 从任意记录里选出最高优先级

流程只依赖优先级读取操作。协议描述这个操作，类型变量让返回值保存完整的具体类型。普通类可以提供兼容的方法，无需添加基类。

```python
from collections.abc import Iterable
from dataclasses import dataclass
from typing import Protocol, TypeVar


class Prioritized(Protocol):
    def priority(self) -> int: ...


T = TypeVar('T', bound=Prioritized)


def pick_next(records: Iterable[T]) -> T:
    return max(records, key=lambda record: record.priority())


@dataclass(frozen=True)
class Ticket:
    number: str
    severity: int

    def priority(self) -> int:
        return self.severity


ticket = pick_next([Ticket('S-10', 1), Ticket('S-11', 3)])
assert ticket.number == 'S-11'
try:
    pick_next([])
except ValueError:
    pass
else:
    raise AssertionError('expected an empty-queue error')
```

`ticket` 的静态类型仍是 `Ticket`，所以可读取协议里没列出的 `number`。空队列则是值层面的条件。可以约定异常，也可以返回 `T | None`；后者要求调用方处理缺省情形。

## 综合练习 · 保留工单编号的具体类型

`TicketId` 是一个带业务方法的字符串子类。两段函数都把收到的对象原样返回。先判断静态检查器会给两个结果推断出什么类型，再运行代码验证对象身份。

```python
from typing import TypeVar


class TicketId(str):
    def queue(self) -> str:
        return self.split('-', 1)[0]


TextOrBytes = TypeVar('TextOrBytes', str, bytes)
TextT = TypeVar('TextT', bound=str)


def echo(value: TextOrBytes) -> TextOrBytes:
    return value


def preserve(value: TextT) -> TextT:
    return value


original = TicketId('ops-42')
echoed = echo(original)
preserved = preserve(original)
assert echoed is original and preserved is original
assert preserved.queue() == 'ops'
assert echo(b'ops-42') == b'ops-42'
```

`echo()` 的类型变量只可从 `str` 和 `bytes` 里选。输入是 `TicketId` 时，检查器选择 `str`，因此会拒绝 `echoed.queue()`。`preserve()` 的上界是 `str`，推断结果可以是 `TicketId`，所以 `preserved.queue()` 通过检查。另一方面，`bytes` 可传给 `echo()`，却超出 `preserve()` 的上界。运行中的 `return value` 在两例中都保留原对象。[Python 类型规范 · 泛型](https://typing.python.org/en/latest/spec/generics.html)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ed225abe7a-1/">Unicode 规范化和搜索键</a>
