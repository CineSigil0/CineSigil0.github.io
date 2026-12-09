---
title: 字典视图、只读代理与快照
date: '2026-12-09 08:42:00'
description: Python 学习笔记，字典视图、只读代理与快照。
cover: /images/covers/fluent-284f209bb1-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 88dded5db6f72c2c
obsidian_day: '2026-12-09'
obsidian_order: 103
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>啃果虫（第八世代）</li><li>苹裹龙（第八世代）</li><li>丰蜜龙（第八世代）</li><li>裹蜜虫（第九世代）</li><li>蜜集大蛇（第九世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e33d0a8ebf-1/#%E4%B8%8D%E5%8F%AF%E5%8F%98%E6%98%A0%E5%B0%84">不可变映射</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e33d0a8ebf-1/#%E5%AD%97%E5%85%B8%E8%A7%86%E5%9B%BE">字典视图</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bd12865425-1/">先修 · 引用、别名与原地修改</a>

**动态视图**提供对源字典的某一部分的读取，例如遍历所有键。现有视图可以反映源的后续变化。**只读代理**提供映射读取接口，并禁止通过代理新增、删除或替换顶层条目。**快照**记录某一时刻的数据，隔离范围取决于复制了哪些层。

{% mermaid %}
flowchart LR
    V["keys()：动态视图"] --> D["源字典"]
    P["MappingProxyType：只读代理"] --> D
    D --> A["嵌套列表"]
    C["dict.copy()：另一份顶层映射"] --> A
    S["按业务复制所需层级"] --> B["独立的嵌套数据"]
{% endmermaid %}

视图或代理的「只读」约束针对接口本身。通过接口拿到一个列表，仍可以改动这个列表。字典在枚举期间若增删条目，迭代器可能抛出 `RuntimeError`。需要稳定成员集合时，要在适当的时机取快照。

## 工程案例 · 订单配置的公开接口

一个组件希望读取当前配置，同时需要保留启动时使用过的一份状态。下面的状态中，哪些对象能共享？

```python
from types import MappingProxyType

settings = {"regions": ["CN"]}
keys = settings.keys()
public = MappingProxyType(settings)
shallow = settings.copy()
startup = {"regions": tuple(settings["regions"])}

settings["regions"].append("SG")
settings["timeout"] = 3

assert "timeout" in keys and public["timeout"] == 3
assert "timeout" not in shallow
assert shallow["regions"] == ["CN", "SG"]
assert startup["regions"] == ("CN",)
```


<details class="fluent-callout" data-kind="solution"><summary>解析</summary>

`keys` 和 `public` 都读取原字典，因此能看到新增的 `timeout`。`shallow` 自己拥有顶层条目，但其中的 `regions` 仍指向同一个列表。启动快照把区域转换为元组，其中的字符串也是不可变对象，所以后续追加区域不会改变这份启动记录。

</details>


[Python 内置类型 · 字典视图](https://docs.python.org/3.10/library/stdtypes.html#dictionary-view-objects) · [Python 标准库 · MappingProxyType](https://docs.python.org/3.10/library/types.html#types.MappingProxyType)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ade5187291-1/">字符、码点与编码边界</a>
