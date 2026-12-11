---
title: defaultdict 与缺键钩子
date: '2026-12-11 08:51:00'
description: Python 学习笔记，defaultdict 与缺键钩子。
cover: /images/covers/fluent-02be8e77ef-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 8c69dc758e3703ce
obsidian_day: '2026-12-11'
obsidian_order: 112
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>愿增猿（第九世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e33d0a8ebf-1/#%E8%87%AA%E5%8A%A8%E5%A4%84%E7%90%86%E7%BC%BA%E5%A4%B1%E9%94%AE">自动处理缺失键</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-fd82e0ac7e-1/">先修 · get 与 setdefault</a>

**工厂**是负责创建对象的可调用对象。传给 `defaultdict` 的 `default_factory` 在缺键时以零个实参调用。工厂成功返回后，新条目会存入字典，之后访问同一个键会取得已存入的值。用 `defaultdict(list)` 时，每个首次按下标访问的缺失键会得到一个独立列表。

| 对当前不存在的键操作 | 值从哪里来 | 字典变化 |
| --- | --- | --- |
| `d[key]` | 有工厂时执行 `default_factory()` | 成功时插入 |
| `d.get(key, fallback)` | 返回调用方指定的 `fallback` | 无变化 |
| `key in d` | 返回 `False` | 无变化 |
| `d.setdefault(key, fallback)` | 返回调用方指定的 `fallback` | 插入该对象 |

**缺键钩子** `__missing__` 是取值实现可调用的扩展点。普通 `dict` 子类若只重写 `__missing__`，用继承来的 `d[k]` 查不到键时才会触发它。能否被 `get` 和 `in` 触发，要看基类如何实现这些操作。

## 工程案例 · 分组写入，查询保持只读

按订单分组记录事件。只有收录事件时才应该创建新分组，查看没有记录的订单不应增加索引项。先预测四条断言，再运行。

```python
from collections import defaultdict

history = defaultdict(list)
for order_id, event in [(101, "已创建"), (202, "已创建"), (101, "已付款")]:
    history[order_id].append(event)

assert history[101] == ["已创建", "已付款"]
assert history[101] is not history[202]
assert history.get(999, []) == []
assert 999 not in history
```


<details class="fluent-callout" data-kind="solution"><summary>解析</summary>

写入使用 `[]`，缺键时工厂会建出该订单独有的列表。查询使用 `get`，因此 999 始终不出现在索引里。把查询改成 `history[999]` 后，最后一个断言会失败。这条断言验证的是查询不产生副作用。

</details>


[Python 标准库 · defaultdict](https://docs.python.org/3.10/library/collections.html#defaultdict-objects)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1ea619134c-1/">Future、结果顺序与超时</a>
