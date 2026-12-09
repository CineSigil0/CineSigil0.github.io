---
title: 增强赋值、别名与原地更新
date: '2026-12-09 08:36:00'
description: Python 学习笔记，增强赋值、别名与原地更新。
cover: /images/covers/fluent-ab1f3f01f0-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: dbc1a3e80f18014b
obsidian_day: '2026-12-09'
obsidian_order: 97
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>幼基拉斯（第二世代）</li><li>沙基拉斯（第二世代）</li><li>班基拉斯（第二世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-43ba006e69-1/#%E5%A2%9E%E5%BC%BA%E8%B5%8B%E5%80%BC%E8%BF%90%E7%AE%97%E7%AC%A6">回第 16 章 · 增强赋值运算符</a>

**增强赋值**把一个运算与对同一左侧目标的写回组成一条语句。它先尝试诸如 `__iadd__` 的原地方法，再按规则回退到普通运算。**别名**指不同引用指向同一对象。若方法修改已有对象，其别名能观察到状态变化。若方法返回新对象，赋值只更新左侧目标，其余引用仍可指向旧对象。 [Python 语言参考](https://docs.python.org/3.10/reference/simple_stmts.html#augmented-assignment-statements)

## 实操 · 防止导入批次只追加一部分

批量输入可能在途中报错。先把待追加项目读到独立容器并完成业务检查，确认后再更新现有批次。这个范围只保证校验或输入消费失败时已有批次不被更新。

```python
from collections.abc import Iterable


class Batch:
    def __init__(self) -> None:
        self.order_ids: list[str] = []

    def __iadd__(self, incoming: Iterable[str]):
        if isinstance(incoming, str):
            raise TypeError("provide a batch of order IDs")
        pending = tuple(incoming)
        for order_id in pending:
            if not isinstance(order_id, str) or not order_id:
                raise ValueError("each order ID must be a non-empty string")
        self.order_ids.extend(pending)
        return self


batch = Batch()
alias = batch
batch += ["A1"]
assert batch is alias
assert alias.order_ids == ["A1"]


def interrupted():
    yield "A2"
    raise RuntimeError("import source interrupted")


try:
    batch += interrupted()
except RuntimeError:
    pass
else:
    raise AssertionError("failed import should be visible")
assert alias.order_ids == ["A1"]

record = ([1],)
try:
    record[0] += [2]
except TypeError:
    pass
else:
    raise AssertionError("tuple slot cannot be assigned")
assert record == ([1, 2],)
```

批次里的预读解决的是“读取来源到一半失败”。最后的元组实验展示另一个阶段：原地调用已修改列表，随后写回元组位置失败。检查失败后要不要回滚时，先定位异常发生在哪一步。


<aside class="fluent-callout" data-kind="question"><strong>练习</strong>

如果批次数量过大，预读会带来什么代价？另一种接口怎样表达失败后已处理的范围？

</aside>



<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

预读快照占用额外内存并消耗整个来源。可改为显式的流式导入方法，分批提交，并报告已处理数量或进度游标。调用者据此决定重试策略。

</details>


## 实操 · 只读属性上的增强赋值

订单对象公开了只读属性 `items`，但 getter 直接返回内部列表。先预测 `find_order().items += arrivals()` 会按什么顺序执行，以及报错后原来的列表别名还能看到什么。

```python
events: list[str] = []


class Order:
    def __init__(self) -> None:
        self._items = ['A1']

    @property
    def items(self) -> list[str]:
        events.append('get items')
        return self._items

    def snapshot(self) -> tuple[str, ...]:
        return tuple(self._items)


order = Order()
alias = order.items
events.clear()


def find_order() -> Order:
    events.append('find order')
    return order


def arrivals() -> list[str]:
    events.append('read arrivals')
    return ['A2']


try:
    find_order().items += arrivals()
except AttributeError:
    pass
else:
    raise AssertionError('expected assignment to a read-only property to fail')

assert events == ['find order', 'get items', 'read arrivals']
assert alias == ['A1', 'A2']
assert order.snapshot() == ('A1', 'A2')
```

解释器只求值一次 `find_order()`，读出原列表，再计算右侧并扩充列表。随后试图把结果写回同一属性，因 getter 没有对应的 setter 而报错。这里属性的只读约束只管绑定，业务对象若希望公开只读数据，可以提供 `snapshot()` 这样的元组快照。例中的元素是字符串，若元素本身可变，元组仍会持有它们的引用。 [Python 语言参考 · 增强赋值](https://docs.python.org/3.10/reference/simple_stmts.html#augmented-assignment-statements)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-d7346223f3-1/">值对象的相等与散列</a>
