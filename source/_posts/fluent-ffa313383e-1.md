---
title: 最小协议与接口隔离
date: '2026-12-11 08:46:00'
description: Python 学习笔记，最小协议与接口隔离。
cover: /images/covers/fluent-ffa313383e-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: e553a0775933f0a8
obsidian_day: '2026-12-11'
obsidian_order: 107
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>大颚蚁（第三世代）</li><li>超音波幼虫（第三世代）</li><li>沙漠蜻蜓（第三世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7bc61cf62b-1/#%E5%8D%8F%E8%AE%AE%E8%AE%BE%E8%AE%A1%E7%9A%84%E5%AE%9E%E8%B7%B5%E5%BB%BA%E8%AE%AE">回到第 13 章 · 协议设计的实践建议</a>

**接口隔离**要求各调用方依赖自己完成工作所需的接口。**静态协议**把这些依赖写成可由类型工具比较的成员与签名。实现符合协议需要具备兼容的成员类型，方法承诺的行为仍由文档和测试规定。 [PEP 544](https://peps.python.org/pep-0544/)

## 实操 · 让告警发送和连接检查单独演进

```python
from typing import Protocol


class Sender(Protocol):
    def send(self, message: str, /) -> None: ...


class CheckedSender(Sender, Protocol):
    def ready(self) -> bool: ...


class Recorder:
    def __init__(self) -> None:
        self.messages: list[str] = []

    def send(self, text: str) -> None:
        self.messages.append(text)


class StatusRecorder(Recorder):
    def __init__(self, online: bool) -> None:
        super().__init__()
        self.online = online

    def ready(self) -> bool:
        return self.online


def send_alert(sender: Sender, message: str) -> None:
    sender.send(message)


def send_when_ready(sender: CheckedSender, message: str) -> bool:
    if not sender.ready():
        return False
    send_alert(sender, message)
    return True


recorder = Recorder()
send_alert(recorder, "磁盘不足")
assert recorder.messages == ["磁盘不足"]

offline = StatusRecorder(online=False)
assert not send_when_ready(offline, "暂未发送")
assert offline.messages == []

online = StatusRecorder(online=True)
assert send_when_ready(online, "已发送")
assert online.messages == ["已发送"]
```

`send_alert` 只需要发消息。`send_when_ready` 还要能查连接状态。两者共用发送操作，同时普通记录器可继续服务第一种调用。位置专用标记 `/` 表明参数通过位置传递，调用者不能要求实现接受名为 `message` 的关键字。


<aside class="fluent-callout" data-kind="question"><strong>练习</strong>

在末尾添加 `send_when_ready(recorder, "错误示例")`。先用类型工具看报错，再从接口需求分析原因。还可以给发送方法声明异常契约，例如失败抛自己的 `DeliveryError`，并添加一组失败用例。

</aside>



<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

`Recorder` 缺少 `ready()`，因此无法满足 `CheckedSender`。让单纯发送的代码继续接收 `Sender`。异常语义需要实际运行测试，协议本身只表达成员和类型。

</details>


## 实操 · 用索引协议读取报表列

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7bc61cf62b-1/#numbers-%E7%9A%84-ABC-%E4%B8%8E%E6%95%B0%E5%80%BC%E5%8D%8F%E8%AE%AE">数值协议</a>

这里的报表列号从 0 开始，要求明确的整数位置。既可以传入 `int`，也可以传入实现 `__index__` 的列号对象。`SupportsIndex` 给检查器描述这个要求，`operator.index()` 在运行时取得索引。列号是否合法还要检查业务约定的范围。[Python 标准库 · operator.index](https://docs.python.org/3.10/library/operator.html#operator.index)

```python
from collections.abc import Sequence
from dataclasses import dataclass
from operator import index
from typing import SupportsIndex


@dataclass(frozen=True)
class ColumnNumber:
    offset: int

    def __index__(self) -> int:
        return self.offset


@dataclass(frozen=True)
class EstimatedColumn:
    estimate: float

    def __int__(self) -> int:
        return int(self.estimate)


def column_name(headers: Sequence[str], column: SupportsIndex) -> str:
    position = index(column)
    if not 0 <= position < len(headers):
        raise IndexError(f'column out of range: {position}')
    return headers[position]


headers = ('order_id', 'total', 'region')
assert column_name(headers, 0) == 'order_id'
assert column_name(headers, ColumnNumber(1)) == 'total'
assert int(EstimatedColumn(1.9)) == 1

try:
    column_name(headers, ColumnNumber(-1))
except IndexError:
    pass
else:
    raise AssertionError('negative column indices are not accepted')
```

在文件末尾加上 `column_name(headers, EstimatedColumn(1.9))`，先用静态检查器查看诊断，再直接运行。这个估算值只提供 `__int__`，运行到 `index(column)` 时会报 `TypeError`。如果把它换成 `int(column)`，就会静默选中第二列。满足 `SupportsIndex` 仍不代表列号在范围内，所以越界需要独立验证。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-5e80d9b82e-1/">actor、消息与状态归属</a>
