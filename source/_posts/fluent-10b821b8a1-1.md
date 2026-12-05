---
title: 可哈希性与字典查找
date: '2026-12-05 08:58:00'
description: Python 学习笔记，可哈希性与字典查找。
cover: /images/covers/fluent-10b821b8a1-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 8da7865a6847a1e6
obsidian_day: '2026-12-05'
obsidian_order: 59
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>团珠蛛（第九世代）</li><li>操陷蛛（第九世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e33d0a8ebf-1/#%E4%BB%80%E4%B9%88%E6%98%AF%E5%8F%AF%E5%93%88%E5%B8%8C%E6%80%A7">什么是可哈希性</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1c65aa72f8-1/">先修 · 身份与相等</a>

对象可哈希，需要满足两项契约。第一，`hash(x)` 在对象存续期间保持稳定。第二，两个可哈希对象如果比较相等，它们的哈希码必须相等。反过来，即使哈希码相同，两个对象仍可能不相等。这叫**哈希碰撞**。

{% mermaid %}
flowchart TD
    A["传入键 k"] --> B["计算哈希码"]
    B --> C["定位并探查候选槽位"]
    C --> D{"遇到同一对象，或哈希码相同且键相等？"}
    D -->|是| E["返回对应值"]
    D -->|否| F{"已到可终止的空槽位？"}
    F -->|否| C
    F -->|是| G["确认缺键，交给当前操作处理"]
{% endmermaid %}

*这是便于手算的查找示意。CPython 对不同键和字典布局有专门路径，也会跳过删除留下的标记。*

## 综合例题 · 给订单组成稳定的键

同一个订单号可以出现在不同店铺。用「店铺编号、订单号」组成元组键。随后模拟两个不相等的对象哈希碰撞，观察它们是否会互相覆盖。

```python
orders = {("S1", 42): "待发货", ("S2", 42): "已收货"}
assert orders[("S1", 42)] == "待发货"

class Collision:
    def __hash__(self):
        return 0

first, second = Collision(), Collision()
assert hash(first) == hash(second) and first != second
table = {first: "甲", second: "乙"}
assert len(table) == 2 and table[first] == "甲"
```


<details class="fluent-callout" data-kind="solution"><summary>解析</summary>

元组中的字符串和整数都可哈希，因此可用作组合键。订单状态可以变，放在字典的值里即可。另一个实验中两个对象具有相同哈希码，继承的身份比较仍能区分它们，两个值因而可以共存。把订单键中的店铺编号换成列表，会在构造键时因列表不可哈希而抛出 `TypeError`。

</details>


[Python 术语表 · hashable](https://docs.python.org/3.10/glossary.html#term-hashable)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0c30cfc2ec-1/">框架概念</a>
