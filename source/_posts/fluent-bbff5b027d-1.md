---
title: yield 的控制流与流式管道
date: '2026-12-13 08:02:00'
description: Python 学习笔记，yield 的控制流与流式管道。
cover: /images/covers/fluent-bbff5b027d-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: e1cb41faad778b4f
obsidian_day: '2026-12-13'
obsidian_order: 123
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>下石鸟（第九世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-6e69ca9c36-1/#%E7%94%9F%E6%88%90%E5%99%A8%E6%80%8E%E6%A0%B7%E5%B7%A5%E4%BD%9C">回第 17 章 · 生成器怎样工作</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-6e69ca9c36-1/#%E5%8F%AF%E6%8F%92%E6%8B%94%E7%9A%84%E7%94%9F%E6%88%90%E5%99%A8">回第 17 章 · 可插拔的生成器</a>

**生成器函数**是含 `yield` 的同步函数定义。调用得到生成器对象。**流式管道**把逐项取值、转换和消费连接起来，下游需要下一条输出时才拉取上游。上游可能为筛选读掉多条数据，因此按需不保证每次只读一条。 [Python 表达式参考](https://docs.python.org/3.10/reference/expressions.html#yield-expressions)

## 实操 · 从 CSV 读取前两笔有效订单

```python
import csv
from collections.abc import Iterable, Iterator
from io import StringIO
from itertools import islice


def accepted_ids(lines: Iterable[str], observed: list[str]) -> Iterator[str]:
    for row in csv.DictReader(lines):
        order_id = row["order_id"]
        observed.append(order_id)
        if row["status"] == "accepted":
            yield order_id


observed: list[str] = []
data = "order_id,status\nA1,accepted\nA2,rejected\nA3,accepted\nA4,accepted\n"
with StringIO(data) as file:
    stream = accepted_ids(file, observed)
    assert observed == []
    assert list(islice(stream, 2)) == ["A1", "A3"]
    assert observed == ["A1", "A2", "A3"]
    assert next(stream) == "A4"
```

函数调用时还没有读行。`islice` 拉两条有效记录，所以服务端来源实际被读到第三条。文件必须保持打开直到消费结束。装入 `list`、全局排序、分支步调差大的 `tee` 等步骤会改变内存上限。


<aside class="fluent-callout" data-kind="question"><strong>练习</strong>

把 `next(stream)` 移到 `with` 块外，为什么可能失败？

</aside>



<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

父作用域结束时文件已关闭。生成器下一次执行还要从同一文件取行，因此会在消费阶段出错。应把消费留在资源的生命周期内。

</details>


## 实操 · 核对成对输入再写入

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-6e69ca9c36-1/#%E5%90%88%E5%B9%B6%E5%A4%9A%E8%B7%AF%E6%9D%A5%E6%BA%90">回第 17 章 · 合并多路来源</a>

假设两个输入按约定顺序分别给出订单编号和金额，每个编号必须有对应金额。读到前几对时，还不知道两路总长度是否相同。对于能放进内存的一小批订单，先组装整批再写入，可以让调用方只接收通过长度检查的批次。

```python
from collections.abc import Iterable


def append_batch(
    ledger: list[tuple[str, int]],
    order_ids: Iterable[str],
    amounts_in_cents: Iterable[int],
) -> None:
    batch = list(zip(order_ids, amounts_in_cents, strict=True))
    ledger.extend(batch)


order_ids = ("A-11", "A-12", "A-13")
amounts_in_cents = (850, 1200)
pairs = zip(iter(order_ids), iter(amounts_in_cents), strict=True)
assert next(pairs) == ("A-11", 850)
assert next(pairs) == ("A-12", 1200)
try:
    next(pairs)
except ValueError:
    pass
else:
    raise AssertionError("长度不一致")

ledger = [("A-10", 500)]
try:
    append_batch(ledger, iter(order_ids), iter(amounts_in_cents))
except ValueError:
    assert ledger == [("A-10", 500)]
else:
    raise AssertionError("长度不一致")

append_batch(ledger, iter(order_ids[:2]), iter(amounts_in_cents))
assert ledger == [("A-10", 500), ("A-11", 850), ("A-12", 1200)]
```

`strict=True` 在迭代时校验长度。校验失败前已经读取的数据仍被消耗。这个函数只保证本例的列表在长度校验成功后才追加记录。如果两路还需要按业务编号核对，必须另外比较编号。输入很大且写入端是数据库时，可以把逐条写入放入同一个事务，校验通过后提交。[PEP 618](https://peps.python.org/pep-0618/)


<aside class="fluent-callout" data-kind="question"><strong>练习</strong>

把函数体改成 `ledger.extend(zip(order_ids, amounts_in_cents, strict=True))`，长度不一致时，列表里会多出什么？

</aside>



<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

`extend` 会先追加通过的前两对数据，直到下一次取项报错。因为列表的这次操作没有回滚机制，`ledger` 已经包含 `A-11` 和 `A-12`。

</details>


## 实操 · 用可替换的读取器逐条写出记录

订单事件有 CSV 和 JSON Lines 两种来源。读取器必须逐条交出含字符串 `order_id` 和 `status` 的记录。写入器只依赖这份约定，每次将一条记录序列化为一行 JSON。下面用内存输入和输出做小规模测试，实际使用时可传入已打开的文件。

```python
import csv
import json
from collections.abc import Callable, Iterable, Iterator
from io import StringIO
from typing import TypedDict


class OrderRecord(TypedDict):
    order_id: str
    status: str


def normalize(row: object) -> OrderRecord:
    if not isinstance(row, dict):
        raise ValueError('expected an order object')
    order_id, status = row.get('order_id'), row.get('status')
    if not isinstance(order_id, str) or not isinstance(status, str):
        raise ValueError('order_id and status must be strings')
    return {'order_id': order_id, 'status': status}


def read_csv(lines: Iterable[str]) -> Iterator[OrderRecord]:
    for row in csv.DictReader(lines):
        yield normalize(row)


def read_jsonl(lines: Iterable[str]) -> Iterator[OrderRecord]:
    for line in lines:
        yield normalize(json.loads(line))


def write_jsonl(
    records: Iterable[OrderRecord], write: Callable[[str], object]
) -> None:
    for record in records:
        write(json.dumps(record, ensure_ascii=False) + '\n')


def exercise(
    reader: Callable[[Iterable[str]], Iterator[OrderRecord]],
    text: str,
    *,
    header_lines: int = 0,
) -> str:
    events: list[tuple[str, int | str]] = []
    with StringIO(text) as source, StringIO() as target:
        def tracked_lines() -> Iterator[str]:
            for line_number, line in enumerate(source, start=1):
                if line_number > header_lines:
                    events.append(('read', line_number - header_lines))
                yield line

        def write(line: str) -> None:
            target.write(line)
            events.append(('write', json.loads(line)['order_id']))

        records = reader(tracked_lines())
        assert events == []
        write_jsonl(records, write)
        assert events == [
            ('read', 1), ('write', 'A1'),
            ('read', 2), ('write', 'A2'),
        ]
        return target.getvalue()


csv_output = exercise(read_csv, 'order_id,status\nA1,paid\nA2,open\n', header_lines=1)
jsonl_output = exercise(
    read_jsonl,
    '{"order_id":"A1","status":"paid"}\n{"order_id":"A2","status":"open"}\n',
)
assert csv_output == jsonl_output
assert [json.loads(line) for line in csv_output.splitlines()] == [
    {'order_id': 'A1', 'status': 'paid'},
    {'order_id': 'A2', 'status': 'open'},
]
```

两条输入路径交出相同的记录。测试直接记录读取器从输入迭代器索取的行，CSV 表头不计入事件。这两份测试输入都是一条记录占一行，所以可以用行号追踪实际读取顺序。若在写入前加上 `list(records)`，测试会观察到先读完才写。输出采用每行一个 JSON 值的格式，读取时应逐行解析。逐条写入也意味着后续坏行出现时，先前的输出可能已经存在。若下游要求整个文件成功后才可见，应把写出与发布分开处理。 [Python 标准库 · json](https://docs.python.org/3.10/library/json.html#json.dump)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1b1fe36588-1/">yield from 与深度优先遍历</a>
