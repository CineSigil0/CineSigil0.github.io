---
title: 鸭子类型、快速失败与运行时检查
date: '2026-12-08 08:27:00'
description: Python 学习笔记，鸭子类型、快速失败与运行时检查。
cover: /images/covers/fluent-4ba8e1ad25-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: c39d25a351ce7e2c
obsidian_day: '2026-12-08'
obsidian_order: 88
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>无壳海兔（第四世代）</li><li>海兔兽（第四世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7bc61cf62b-1/#%E8%BF%90%E8%A1%8C%E6%97%B6%E5%8D%8F%E8%AE%AE%E6%A3%80%E6%9F%A5%E7%9A%84%E9%99%90%E5%88%B6">回到第 13 章 · 运行时协议检查的限制</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7bc61cf62b-1/#%E9%98%B2%E5%BE%A1%E5%BC%8F%E7%BC%96%E7%A8%8B%E4%B8%8E%E5%B0%BD%E6%97%A9%E5%A4%B1%E8%B4%A5">回到第 13 章 · 尽早失败</a>

**鸭子类型**用对象提供的操作来完成工作。在对象实际可用时，调用代码无需知道它的具体类。**EAFP** 先尝试约定操作，再处理明确预期的异常。**快速失败**指在发现输入或状态不满足前提时，及时报告具有定位价值的错误。运行时协议可提供粗略的成员判定。要判断操作是否能完成，还得执行操作或用更具体的规则检查。 [typing.runtime_checkable](https://docs.python.org/3/library/typing.html#typing.runtime_checkable)

## 实操 · 在导入边界只消费一次字段源

```python
def normalize_fields(raw):
    if isinstance(raw, str):
        raw = raw.replace(",", " ").split()

    try:
        iterator = iter(raw)
    except TypeError as exc:
        raise TypeError("字段须为字符串或可迭代对象") from exc

    names = []
    seen = set()
    for position, field in enumerate(iterator, start=1):
        if not isinstance(field, str) or not field.isidentifier():
            raise ValueError(f"第 {position} 个字段不是有效标识符：{field!r}")
        if field in seen:
            raise ValueError(f"字段重复：{field!r}")
        seen.add(field)
        names.append(field)

    return tuple(names)


class LegacyFields:
    def __getitem__(self, index):
        return ("name", "price")[index]


assert normalize_fields("name, price") == ("name", "price")
assert normalize_fields(iter(["name", "price"])) == ("name", "price")
assert normalize_fields(LegacyFields()) == ("name", "price")

try:
    normalize_fields(["name", 10, "price"])
except ValueError as exc:
    assert "第 2 个字段" in str(exc)
else:
    raise AssertionError("无效字段应触发错误")
```

字符串本身也可迭代。这个输入协议把字符串解释为包含分隔符的字段列表，所以先处理这一语义分支。随后用 `iter` 获取实际迭代器，连只实现下标协议的旧式对象也可接收。对类型不明的迭代源，不必先用 `isinstance(raw, Iterable)` 筛一遍。逐项处理放在异常捕获之外，数据源自身出错时仍能看到原始异常。


<aside class="fluent-callout" data-kind="question"><strong>练习</strong>

传入 `["name", "name", "price"]`，结果如何？如果这些字段将用于生成 Python 变量名，怎样拒绝 `"class"`？

</aside>



<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

第二个 `name` 会触发重复字段错误。`isidentifier()` 只验证标识符词法形式，关键字可在业务检查中再用 `keyword.iskeyword()` 拒绝。

</details>


## 实操 · 在消费之前检查迭代能力

订单导入要先确认输入可迭代，再按需清理编号的空格。以下两个函数都使用 `map()`。请先预测，把 `42` 传给它们时，哪个在调用处报错，哪个会等到第一次取值。

```python
def delayed_order_ids(source):
    yield from map(str.strip, source)


def prepare_order_ids(source):
    return map(str.strip, source)


delayed = delayed_order_ids(42)
try:
    next(delayed)
except TypeError:
    pass
else:
    raise AssertionError('expected the first pull to fail')

try:
    prepare_order_ids(42)
except TypeError:
    pass
else:
    raise AssertionError('expected the preparation call to fail')


read_ids = []
source_error = OSError('order stream interrupted')


def order_source():
    read_ids.append('read first')
    yield ' O-17 '
    raise source_error


orders = prepare_order_ids(order_source())
assert read_ids == []
assert next(orders) == 'O-17'
assert read_ids == ['read first']
try:
    next(orders)
except OSError as exc:
    assert exc is source_error
else:
    raise AssertionError('expected the source error')
```

`map()` 在创建时对输入获取迭代器，随后按需取得每个元素。普通函数 `prepare_order_ids()` 会立刻执行这一步。含 `yield from` 的函数先返回生成器，首次推进生成器时才创建 `map()`。准备成功只证明能取得迭代器，以后读取数据或清理单个值时仍可能报错。需要在写入前验证整批内容时，应先完成整批读取与校验，或用能够回滚的写入方式。

## 实操 · 为动态代理声明明确的接口

假设工单插件用代理转发操作。代理类只定义 `__getattr__`，运行时才向内部对象查询 `pick`。把下方代码保存为 `picker_proxy.py`，分别用 Python 3.10 和 3.12 执行，观察协议判定与实际调用。

```python
import sys
from typing import Protocol, runtime_checkable


@runtime_checkable
class TicketPicker(Protocol):
    def pick(self) -> str: ...


class TicketSource:
    def pick(self) -> str:
        return 'T-17'


class TicketProxy:
    def __init__(self, source: TicketSource) -> None:
        self.source = source

    def __getattr__(self, name: str):
        return getattr(self.source, name)


class TicketAdapter:
    def __init__(self, source: TicketPicker) -> None:
        self.source = source

    def pick(self) -> str:
        return self.source.pick()


source = TicketSource()
proxy = TicketProxy(source)
adapter = TicketAdapter(source)
assert proxy.pick() == adapter.pick() == 'T-17'
assert isinstance(adapter, TicketPicker)

passes = isinstance(proxy, TicketPicker)
expected = {(3, 10): True, (3, 12): False}
version = sys.version_info[:2]
if version in expected:
    assert passes == expected[version]
print(f'Python {version[0]}.{version[1]}: proxy={passes}, adapter=True')
```

在 CPython 3.10 中，成员检查会执行动态查找，代理经 `__getattr__` 返回内部对象的方法。3.12 改为静态查找，不触发这个回退。实际调用仍然走动态查找，两个版本都返回工单号。显式适配器把 `pick()` 的签名放在类定义中，也为错误处理、记录调用或验证返回值留出一个清晰的入口。 [Python 3.12 标准库 · runtime_checkable](https://docs.python.org/3.12/library/typing.html#typing.runtime_checkable)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b99e2c9fda-1/">异步任务的并发上限与成组清理</a>
