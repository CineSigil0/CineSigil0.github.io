---
title: 字典缺键时的 get 与 setdefault
date: '2026-12-09 08:41:00'
description: Python 学习笔记，字典缺键时的 get 与 setdefault。
cover: /images/covers/fluent-fd82e0ac7e-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 52b988f881aaef8a
obsidian_day: '2026-12-09'
obsidian_order: 102
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>蛋蛋（第一世代）</li><li>椰蛋树（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e33d0a8ebf-1/#%E6%8F%92%E5%85%A5%E6%88%96%E6%9B%B4%E6%96%B0%E5%8F%AF%E5%8F%98%E5%80%BC">插入或更新可变值</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bd12865425-1/">先修 · 对象引用</a>

| 操作 | 键存在 | 键缺失 |
| --- | --- | --- |
| `d[key]` | 返回值 | 普通 `dict` 抛出 `KeyError` |
| `d.get(key, default)` | 返回值 | 返回默认值，字典保持原样 |
| `d.setdefault(key, default)` | 返回值 | 把默认值存入字典并返回它 |

函数调用前会先求值实参。因此调用 `d.setdefault(key, [])` 时，即使键存在，传进去的空列表也已经创建。若键已存在且对应值是 `None`，`setdefault` 会返回 `None`，不会替换它。

## 综合例题 · 按订单编号汇总状态日志

同一订单可以有多条状态，不同订单需要有彼此独立的历史记录。试着先写一个漏记首条状态的版本，再改正确。

```python
events = [(101, "已创建"), (202, "已创建"), (101, "已付款")]

history = {}
for order_id, status in events:
    history.get(order_id, []).append(status)
assert history == {}

for order_id, status in events:
    history.setdefault(order_id, []).append(status)
assert history == {101: ["已创建", "已付款"], 202: ["已创建"]}
assert history[101] is not history[202]
```


<details class="fluent-callout" data-kind="solution"><summary>每一步的对象去向</summary>

第一次 `get` 返回临时空列表，追加发生了，字典里却没有指向它的键。改成 `setdefault` 后，新键先关联一个列表，随后追加到这个列表。再次遇到 101 时，函数返回此前存入的那个列表。把默认列表移到循环外，会让多个缺失键引用同一列表，最后一个断言就能抓住这个错误。

</details>


[Python 内置类型 · dict](https://docs.python.org/3.10/library/stdtypes.html#mapping-types-dict)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-284f209bb1-1/">字典视图、只读代理与快照</a>
