---
title: Callable 的协变与逆变
date: '2026-12-11 08:48:00'
description: Python 学习笔记，Callable 的协变与逆变。
cover: /images/covers/fluent-93e7a4d544-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 6174042df010d823
obsidian_day: '2026-12-11'
obsidian_order: 109
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>索财灵（第九世代）</li><li>赛富豪（第九世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-cedf2cb169-1/#Callable-%E7%B1%BB%E5%9E%8B%E7%9A%84%E5%8F%98%E5%9E%8B">Callable 的变型</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7dfd634861-1/">先修 · 回调接口</a>

当 `UrgentTicket` 是 `Ticket` 的子类型，要求 `Callable[[], Ticket]` 时，可用 `Callable[[], UrgentTicket]` 替代。返回值仍符合调用方承诺，子类型方向和函数返回类型方向一致，这叫**协变**。

要求 `Callable[[UrgentTicket], None]` 时，用 `Callable[[Ticket], None]` 替代也安全。调用方只会给紧急工单，通用处理器接得住。这里参数类型的替换方向相反，这叫**逆变**。实际兼容性还要考虑参数个数及参数种类。

## 综合练习 · 把紧急工单交给通用输出

一个组件从可换的来源取工单，再送给可换的输出端。使用子类建立关系，可以直接看出变型，少受数值类型兼容特例的干扰。

```python
from collections.abc import Callable
from dataclasses import dataclass


@dataclass
class Ticket:
    number: str


@dataclass
class UrgentTicket(Ticket):
    page: str


def next_ticket(fetch: Callable[[], Ticket]) -> Ticket:
    return fetch()


def send_urgent(ticket: UrgentTicket, send: Callable[[UrgentTicket], None]) -> None:
    send(ticket)


def fetch_urgent() -> UrgentTicket:
    return UrgentTicket('P-17', 'on-call')


sent: list[str] = []


def send_generic(ticket: Ticket) -> None:
    sent.append(ticket.number)


assert next_ticket(fetch_urgent).number == 'P-17'
send_urgent(fetch_urgent(), send_generic)
assert sent == ['P-17']
```

尝试反过来，把要求 `UrgentTicket` 的处理器交给会发送任意 `Ticket` 的接口。检查器会拒绝，因为普通工单没有 `page`。这个反例说明要从调用方“可能传什么”推导兼容性，不能只看一次测试恰好传了哪种值。 [Python 类型规范 · Callable](https://typing.python.org/en/latest/spec/callables.html#assignability-rules-for-callables)

## 综合练习 · 替换通知回调时保留关键字

通知服务有时用 `urgent=True`，有时省略它。用回调协议写下这两种调用方式。实现可以接收更一般的消息类型，只要它仍支持这两种调用。

```python
from typing import Protocol


class NoticeSink(Protocol):
    def __call__(self, message: str, /, *, urgent: bool = False) -> None: ...


def announce(sink: NoticeSink) -> None:
    sink('backup complete')
    sink('disk space low', urgent=True)


events: list[tuple[object, bool]] = []


def record(value: object, /, *, urgent: bool = False) -> None:
    events.append((value, urgent))


announce(record)
assert events == [('backup complete', False), ('disk space low', True)]
```

把 `record()` 里的 `urgent` 改成 `priority`，并同步调整它的函数体，再运行。静态检查会在 `announce(record)` 报错，Python 则会在第二次调用 `sink()` 时抛出 `TypeError`。如果保留名字但移除默认值，第一次调用就会失败。第一项是仅限位置的参数，所以协议写 `message`、实现写 `value` 可以兼容。简单的 `Callable[[str, bool], None]` 表示两个位置实参，无法表达这份契约。[Python 类型规范 · 回调协议](https://typing.python.org/en/latest/spec/callables.html#callback-protocols)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-261a52f564-1/">collections模块</a>
