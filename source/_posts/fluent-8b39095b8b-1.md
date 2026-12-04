---
title: 函数默认值与调用时初始化
date: '2026-12-04 08:48:00'
description: Python 学习笔记，函数默认值与调用时初始化。
cover: /images/covers/fluent-8b39095b8b-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: cb32ccb00b8864ba
obsidian_day: '2026-12-04'
obsidian_order: 49
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>小福蛋（第四世代）</li><li>吉利蛋（第一世代）</li><li>幸福蛋（第二世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-19f2e12bc7-1/#%E5%8F%AF%E5%8F%98%E5%AF%B9%E8%B1%A1%E4%BD%9C%E9%BB%98%E8%AE%A4%E5%80%BC%E7%9A%84%E9%99%B7%E9%98%B1">可变默认值</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-24fe1bac40-1/">对照 · 数据类默认工厂</a>

执行 `def` 时，Python 求出默认实参表达式的值并把结果挂在函数对象上。调用方省略实参时，形参绑定到已保存的对象。若这个对象是列表，并且函数原地改了它，下次调用就可能看到变化。

若 `None` 有单独的业务含义，可用模块级 `object()` 作「未提供」哨兵，以 `is` 判断。若没有这种需求，用 `None` 并在函数体内初始化，一般更直观。

## 工程案例 · 批次收集器使用独立日志

未提供历史记录时，新建历史。若传了已有记录，构造器也为本批次创建一份可独立编辑的列表。

```python
def record_event(event, history=None):
    batch = [] if history is None else list(history)
    batch.append(event)
    return batch

assert record_event("已导入") == ["已导入"]
assert record_event("已校验") == ["已校验"]

initial = ["已创建"]
assert record_event("已付款", initial) == ["已创建", "已付款"]
assert initial == ["已创建"]
```


<details class="fluent-callout" data-kind="solution"><summary>两条不同的保护</summary>

在函数体内新建空列表，防止省略实参的调用之间共享数据。`list(history)` 则隔离外层，防止改动调用者显式传入的列表。把其中一个策略去掉，只能通过其中一部分断言。

</details>


[Python 语言参考 · 函数定义](https://docs.python.org/3.10/reference/compound_stmts.html#function-definitions)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-2028749f45-1/">函数签名与实参绑定</a>
