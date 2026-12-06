---
title: 切片对象与索引协议
date: '2026-12-06 08:09:00'
description: Python 学习笔记，切片对象与索引协议。
cover: /images/covers/fluent-cff32d2a66-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 645e38380e923b94
obsidian_day: '2026-12-06'
obsidian_order: 70
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>代拉基翁（第五世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-82cd79100c-1/#%E5%88%87%E7%89%87%E5%A6%82%E4%BD%95%E5%B7%A5%E4%BD%9C">切片如何工作</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-82cd79100c-1/#Vector-%E7%AC%AC-2-%E7%89%88-%C2%B7-%E5%8F%AF%E5%88%87%E7%89%87%E5%BA%8F%E5%88%97">可切片向量</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7d98c301a9-1/">先修 · 序列</a>

下标语法将键原样传给类型的 `__getitem__`。 `obj[a:b:c]` 的键是 `slice(a, b, c)`，`obj[a, b]` 的键是元组。 `operator.index(key)` 只接受提供无损整数索引的对象，不会把浮点数截断。 `slice.indices(length)` 给出可用于 `range()` 的三元组。反向访问时，停止位置可能是 `-1`。 [PEP 357](https://peps.python.org/pep-0357/)

## 综合练习 · 分页视图保留自己的类型

记录列表用元组保存。标准元组处理单项越界、切片边界和步长，外层视图决定切片返回什么。用一个实现了 `__index__` 的起始位置，验证业务类型也能参与索引。

```python
import operator
from collections.abc import Iterable
from dataclasses import dataclass


@dataclass(frozen=True)
class Position:
    offset: int

    def __index__(self) -> int:
        return self.offset


class AuditRows:
    def __init__(self, rows: Iterable[str]) -> None:
        self._rows = tuple(rows)

    def __len__(self) -> int:
        return len(self._rows)

    def __getitem__(self, key):
        if isinstance(key, slice):
            return type(self)(self._rows[key])
        return self._rows[operator.index(key)]


log = AuditRows(['open', 'update', 'close'])
assert log[Position(1)] == 'update'
assert list(log[Position(1):]) == ['update', 'close']
assert list(log[::-1]) == ['close', 'update', 'open']
assert isinstance(log[:1], AuditRows)
assert list(log[9:]) == []
try:
    log[1.0]
except TypeError:
    pass
else:
    raise AssertionError('float index should fail')
```

没实现 `__iter__` 时，`list(log)` 会从索引 0 开始读取，直到元组报 `IndexError`。若底层没有现成的切片支持，可以对 `range(*key.indices(len(self)))` 逐项构造结果。给子类增加构造参数时要核对 `type(self)(...)` 是否仍然成立。

## 综合练习 · 切片保留日志来源

服务日志有一个必填的 `source`，用来标明记录来自哪个服务。切片只选择日志行，来源仍要保留。父类统一实现下标和切片，子类负责用原来源重建结果。把下面这段单独保存并运行，再把 `LogRows.__getitem__` 中的切片分支改为 `return type(self)(self._rows[key])`，观察为什么会少一个参数。

```python
from operator import index


class LogRows:
    def __init__(self, rows):
        self._rows = tuple(rows)

    def __getitem__(self, key):
        if isinstance(key, slice):
            return self._with_rows(self._rows[key])
        return self._rows[index(key)]

    def _with_rows(self, rows):
        return type(self)(rows)


class ServiceLog(LogRows):
    def __init__(self, rows, *, source):
        super().__init__(rows)
        self.source = source

    def _with_rows(self, rows):
        return type(self)(rows, source=self.source)


log = ServiceLog(['start', 'ready', 'stop'], source='billing')
latest = log[-2:]
assert isinstance(latest, ServiceLog)
assert latest.source == 'billing'
assert list(latest) == ['ready', 'stop']
assert list(log) == ['start', 'ready', 'stop']

empty = latest[:0]
assert isinstance(empty, ServiceLog)
assert empty.source == 'billing'
assert list(empty) == []
```

`type(self)` 只确定了调用哪个类。额外的构造参数仍需由调用者提供。这里将「保留来源」作为切片操作的约定，所以连空切片也应保留来源。如果来源参与校验或权限判断，测试也应检查切片结果保留了该信息。

## 综合练习 · 对只能逐条读取的数据源实现切片

日志接口告诉你当前快照有多少条记录，但只提供按位置读一条记录的方法。实现一个读取切片的函数，记录它向底层请求了哪些位置。这个例子把选中的记录收集为列表，并假定读取期间这批记录的长度和顺序固定。

```python
from collections.abc import Callable


def read_slice(
    read_row: Callable[[int], str],
    length: int,
    key: slice,
) -> list[str]:
    positions = range(*key.indices(length))
    return [read_row(position) for position in positions]


rows = ['open', 'update', 'retry', 'validate', 'close']
requested: list[int] = []


def read_row(position: int) -> str:
    assert 0 <= position < len(rows)
    requested.append(position)
    return rows[position]


reverse = slice(None, None, -1)
assert reverse.indices(len(rows)) == (4, -1, -1)
assert read_slice(read_row, len(rows), reverse) == rows[::-1]
assert requested == [4, 3, 2, 1, 0]

requested.clear()
assert read_slice(read_row, len(rows), slice(None, -1, -1)) == []
assert requested == []

assert read_slice(read_row, len(rows), slice(30, -30, -2)) == rows[30:-30:-2]
assert requested == [4, 2, 0]

requested.clear()
try:
    read_slice(read_row, len(rows), slice(None, None, 0))
except ValueError:
    assert requested == []
else:
    raise AssertionError('slice step cannot be zero')
```

省略终点时，倒序切片走到首项之前才停止。直接写 `-1` 则指定最后一项作为排除边界，范围为空。把 `(4, -1, -1)` 再填回切片也会遇到同样的问题，所以它应传给 `range()`。越界会被裁剪，步长为零会在读任何记录前报错。 [Python 数据模型 · 切片对象](https://docs.python.org/3.10/reference/datamodel.html#slice-objects)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-806d5cd346-1/">容器类型</a>
