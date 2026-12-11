---
title: actor、消息与状态归属
date: '2026-12-11 08:47:00'
description: Python 学习笔记，actor、消息与状态归属。
cover: /images/covers/fluent-5e80d9b82e-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: b4dd7e250a2744c5
obsidian_day: '2026-12-11'
obsidian_order: 108
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>卡拉卡拉（第一世代）</li><li>嘎啦嘎啦（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-89d91b46cc-1/#%E9%A2%98%E5%A4%96%E8%AF%9D-%C2%B7-%E7%94%A8%E7%BA%A6%E6%9D%9F%E7%AE%A1%E7%90%86%E5%A4%8D%E6%9D%82%E6%80%A7">回第 19 章 · 用约束管理复杂性</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-aa1a6ae04a-1/">相关 · 工作进程与退出协议</a>

**actor** 是通过消息与外界交互的执行单元。它独占自己的可变状态，并逐条处理输入消息。发送者要修改状态，就发一条描述所需操作的消息。读取状态同样通过消息请求，接收方可以返回快照，让调用者无法直接改动正在使用的状态。

Python 的 `queue.Queue` 为线程安全地传递对象提供同步。在线程间传递对象时，队列传递引用。若发送方和接收方都修改同一个列表或字典，仍会共享可变状态。下面让消息只包含不可变值，并把字典放在工作线程的局部作用域。 [Python 标准库 · queue](https://docs.python.org/3.10/library/queue.html)

## 实操 · 通过消息更新和查询待处理计数

假设任务面板需要知道每支队伍有多少件待处理工作。发送一条增量消息后，可再发送一条查询消息。工作单元按队列顺序处理，查询结果应反映此前已处理的增量。

```python
from dataclasses import dataclass
from queue import Queue
from threading import Thread


@dataclass(frozen=True)
class Increment:
    team: str
    amount: int


@dataclass(frozen=True)
class Snapshot:
    pass


def count_pending(
    inbox: Queue[Increment | Snapshot | None],
    replies: Queue[tuple[tuple[str, int], ...]],
) -> None:
    counts: dict[str, int] = {}
    while True:
        message = inbox.get()
        if message is None:
            return
        if isinstance(message, Snapshot):
            replies.put(tuple(sorted(counts.items())))
        else:
            counts[message.team] = counts.get(message.team, 0) + message.amount


inbox: Queue[Increment | Snapshot | None] = Queue()
replies: Queue[tuple[tuple[str, int], ...]] = Queue()
worker = Thread(target=count_pending, args=(inbox, replies), daemon=True)
worker.start()
try:
    inbox.put(Increment('ops', 2))
    inbox.put(Increment('support', 1))
    inbox.put(Snapshot())
    first = replies.get(timeout=5)
    assert first == (('ops', 2), ('support', 1))

    inbox.put(Increment('ops', 3))
    inbox.put(Snapshot())
    assert replies.get(timeout=5) == (('ops', 5), ('support', 1))
    assert first == (('ops', 2), ('support', 1))
finally:
    inbox.put(None)
    worker.join(timeout=5)
    assert not worker.is_alive()
```

第一次查询返回时，工作线程已经处理了在它之前入队的两条增量。新的增量只改变工作线程内部的字典。旧结果由字符串、整数和元组组成，仍然保持原值。这份练习只有一个查询调用方。若多个调用方共享回应队列，需要带上请求 ID 或为每个请求提供独立的返回通道，才能把回应归给正确的调用者。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-93e7a4d544-1/">Callable 的协变与逆变</a>
