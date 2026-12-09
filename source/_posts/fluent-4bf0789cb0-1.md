---
title: 组合、委托与多态
date: '2026-12-09 08:45:00'
description: Python 学习笔记，组合、委托与多态。
cover: /images/covers/fluent-4bf0789cb0-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 44aa0ffef4470178
obsidian_day: '2026-12-09'
obsidian_order: 106
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>勾魂眼（第三世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/#A-Pythonic-Card-Deck">FrenchDeck</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0b72286df0-1/">对照 · 封装</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-06b72dd4a2-1/">对照 · 类与继承</a>

第 1 章的 `FrenchDeck` 把牌存进一个列表，实现 `__len__` 和 `__getitem__` 时，把具体工作交给列表。这一小段代码把几种工程思想连到了一起。

| 概念 | 严格含义 | 原书对应 |
| --- | --- | --- |
| 组合 | 对象的实现包含对其他对象的引用，以其作为组成部分 | `FrenchDeck` 持有 `_cards` |
| 委托 | 对象收到一个操作后，将部分或全部职责交给另一个对象 | `__getitem__` 把索引请求交给 `_cards` |
| 继承 | 在类的定义中建立派生类与基类关系，属性查找按 MRO 进行 | `FrenchDeck` 默认以 `object` 为基类 |
| 多态 | 同一调用在多种对象上有效，具体行为由接收对象及相应分派规则决定 | `len(deck)` 和 `len(list_obj)` 走各自的长度实现 |
| 契约 | 调用方可依赖的输入、结果、副作用和失败行为 | `len(deck)` 给出非负整数，整数索引越界时列表抛出 `IndexError` |

继承可用来表达具有可替换契约的类型关系。组合可以隐藏存储结构，按职责公开能力。持有部件之后，是否委托、委托哪些操作，由公开 API 决定。

## 工程案例 · 让库存处理两种输入

库存功能要从列表或导入批次中读取编号。它需要知道记录数，并遍历有效记录，不需要知道存储方式。

```python
class ImportBatch:
    def __init__(self, codes):
        self._codes = tuple(codes)

    def __len__(self):
        return len(self._codes)

    def __getitem__(self, index):
        return self._codes[index]

def count_valid(batch):
    return len(batch), sum(bool(code) for code in batch)

raw = ["A", "", "B"]
batch = ImportBatch(raw)
assert count_valid(raw) == count_valid(batch) == (3, 2)
raw.append("C")
assert count_valid(batch) == (3, 2)
```


<details class="fluent-callout" data-kind="solution"><summary>为什么这段代码可迁移到项目里</summary>

调用者 `count_valid` 要求两个能力：报告长度与遍历。列表直接提供这两项能力，`ImportBatch` 委托元组提供长度和下标，迭代可走旧式整数下标回退。给批次保存元组快照后，原列表的增删与批次隔离。这里的元素是字符串。若元素是可变字典，仍需决定调用方是否有权修改字段。

</details>


练习把 `ImportBatch` 改成用列表保存，继续保证输入列表增删不影响批次。用同一组断言检查调用方是否仍能使用公开 API。

[Python 数据模型 · 模拟容器类型](https://docs.python.org/3.10/reference/datamodel.html#emulating-container-types)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ffa313383e-1/">最小协议与接口隔离</a>
