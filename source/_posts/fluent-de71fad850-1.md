---
title: 操作数栈与增强赋值
date: '2026-12-02 08:32:00'
description: Python 学习笔记，操作数栈与增强赋值。
cover: /images/covers/fluent-de71fad850-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 84d318d21865a5ae
obsidian_day: '2026-12-02'
obsidian_order: 33
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>电束木（第七世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-1/#%E4%B8%80%E9%81%93-%E8%B5%8B%E5%80%BC%E8%B0%9C%E9%A2%98">赋值谜题</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bd12865425-1/">先修 · 引用和原地修改</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-42dd33574b-1/">调用栈</a>

对 `target += value`，Python 会读取目标、执行增强运算，再把运算结果写回目标。目标只求值一次。存在可用的 `__iadd__` 时，会优先尝试它。该方法可以原地修改对象并返回这个对象，也可以返回另一个对象。没有该方法或它返回 `NotImplemented` 时，会走普通加法的运算规则。

在 CPython 中，一次执行会使用**操作数栈**保存指令消耗或产生的数据，例如对象的引用。上一页的**调用栈**描述哪些函数仍在执行或等待返回。两者的用途不同。

<img src="/images/fluent-python/c5c26914022e4c09.webp" alt="图2-5 元组增强赋值前后">

| 语义步骤 | 执行后 |
| --- | --- |
| 读取 `t[2]` | 得到原列表的引用，保留写回目标的信息 |
| 执行列表的原地加法 | 原列表已经扩展到 `[30, 40, 50, 60]` |
| 尝试写回 `t[2]` | 元组拒绝赋值，抛出 `TypeError` |
| 外层接住异常 | 原列表先前发生的修改仍可见 |

## 实验 · 看异常之前已经发生了什么

```python
from dis import dis

def update(record):
    record[1] += ["已审核"]

record = (123, ["已收件"])
shared_log = record[1]
dis(update)

try:
    update(record)
except TypeError:
    assert record[1] is shared_log
    assert shared_log == ["已收件", "已审核"]
    print("发生异常，日志仍然变了：", shared_log)
else:
    raise AssertionError("预期应抛出 TypeError")
```


<details class="fluent-callout" data-kind="solution"><summary>如何读 dis 输出</summary>

找到取下标、增强加法、写回下标三类操作。CPython 3.10 可看到 `BINARY_SUBSCR`、`INPLACE_ADD`、`STORE_SUBSCR`。其他版本的指令名称和偏移可能不同。若设计允许修改日志，可直接调用 `record[1].append("已审核")`。若需要保留原记录，先构造新日志，再构造一条新记录。练习为后一种写法添加断言，检查原对象内容保持原样。

</details>


[Python 语言参考 · 增强赋值](https://docs.python.org/3.10/reference/simple_stmts.html#augmented-assignment-statements) · [CPython 的 dis 模块](https://docs.python.org/3.10/library/dis.html)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-9ad0d7028b-1/">策略模式与规则注入</a>
