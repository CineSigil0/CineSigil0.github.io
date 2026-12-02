---
title: 部分应用与接口适配
date: '2026-12-02 08:31:00'
description: Python 学习笔记，部分应用与接口适配。
cover: /images/covers/fluent-a021a0756e-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 44b68a77bf0f7d94
obsidian_day: '2026-12-02'
obsidian_order: 32
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>基格尔德（第六世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-d4fae7d77b-1/#%E7%94%A8-functools-partial-%E9%A2%84%E7%BB%91%E5%AE%9A%E5%AE%9E%E5%8F%82">functools.partial</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7dfd634861-1/">先修 · 高阶函数与回调接口</a>

**部分应用**是先指定某个可调用对象的一部分实参，得到一个新的可调用对象，随后再调用它提供剩余实参。以本笔记使用的 Python 3.10 为例，`partial(fn, *saved_args, **saved_kwargs)` 记录原可调用对象和实参。运行新对象时，位置实参追加在预设位置实参后面，同名关键字使用调用时的值。最终实参交给 `fn` 做常规绑定。参见 [Python 3.10 标准库](https://docs.python.org/3.10/library/functools.html#functools.partial)。

预设值如果是可变对象，`partial` 持有的是它的引用。建立适配器不会为这个值制作快照。关键字也可以被覆盖，适合表达默认配置。若某项配置必须由组件保证，可以定义一个只接收允许输入的具名包装函数。

## 实操 · 把报表行格式接到一参数流水线

上游 `map` 每次传一行。已有格式器还需要环境名，并支持一个分隔符。用部分应用在流水线外指定环境名，让适配器既能直接用作回调，也能在手工调用时替换分隔符。

```python
from functools import partial


def format_record(environment, row, *, separator=':'):
    return f"{environment}{separator}{row['id']}{separator}{row['status']}"


format_staging = partial(format_record, 'staging', separator='|')
rows = [
    {'id': 'R1', 'status': 'queued'},
    {'id': 'R2', 'status': 'done'},
]
assert list(map(format_staging, rows)) == ['staging|R1|queued', 'staging|R2|done']
assert format_staging(rows[0], separator='/') == 'staging/R1/queued'
assert format_staging.func is format_record
assert format_staging.args == ('staging',)
assert format_staging.keywords == {'separator': '|'}
```

再构造一个用于生产环境的适配器，检查两者可以同时处理同一批输入。若规则需要条件分支、上下文校验或严格限制关键字，写成具名包装函数更容易读懂和测试。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-de71fad850-1/">操作数栈与增强赋值</a>
