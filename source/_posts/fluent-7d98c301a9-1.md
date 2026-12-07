---
title: Python 序列与行为协议
date: '2026-12-07 08:24:00'
description: Python 学习笔记，Python 序列与行为协议。
cover: /images/covers/fluent-7d98c301a9-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: a89336a9a2f620bb
obsidian_day: '2026-12-07'
obsidian_order: 85
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>墨海马（第一世代）</li><li>海刺龙（第一世代）</li><li>刺龙王（第二世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-1/">序列</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/#A-Pythonic-Card-Deck">回第 1 章 · FrenchDeck</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-4bf0789cb0-1/">工程应用 · 组合与委托</a>

**序列（sequence）**是一种有顺序的集合抽象，序列的元素具有从零开始的位置。Python 中的常见序列有 `list`、`tuple`、`str` 和 `range`。`dict` 虽然保留插入顺序，`d[k]` 的 `k` 是键，因此字典提供的是映射接口。

Python 认可具体操作的条件不同。实现了 `__getitem__` 和 `__len__` 的自定义类型，可以提供部分序列行为。它的实例是否满足 `isinstance(obj, collections.abc.Sequence)`，还取决于继承或注册关系。

| 写法 | 行为与条件 |
| --- | --- |
| `len(s)` | 调用长度协议，`__len__` 返回非负整数 |
| `s[i]` | 对普通实例启用下标协议，接收方决定怎样解释索引；负索引须由实现处理或委托 |
| `s[a:b:c]` | 把 `slice(a, b, c)` 作为下标；处理切片由接收方实现 |
| `iter(s)` | 对可迭代对象优先使用它的迭代协议；旧式序列回退从下标 0 逐项取值，遇到 `IndexError` 停止 |
| `item in s` | 优先使用成员检测协议，可回退到迭代或旧式整数索引 |
| `reversed(s)` | 优先使用 `__reversed__`，否则用长度和整数索引逆向访问 |
| `s.count(x)` / `s.index(x)` | 普通方法，类可以自行实现或从基类继承 |

把标准操作想象成读一排书。知道书有几本，并能取到第几本笔记，就能从两端阅读。取一整段书需要接收方理解「一段」这个指令。取书时越过最后一本，需要明确报告越界。

## 综合例题 · 平方数序列

实现一个按索引计算平方数的序列。先只实现非负整数索引，试着预测哪些操作仍能使用。

```python
from collections.abc import Sequence

class SquareSeq:
    def __init__(self, size):
        self.size = size

    def __len__(self):
        return self.size

    def __getitem__(self, index):
        if not isinstance(index, int):
            raise TypeError("本类只接收整数下标")
        if not 0 <= index < self.size:
            raise IndexError("索引越界")
        return index * index

squares = SquareSeq(5)
assert len(squares) == 5
assert list(squares) == [0, 1, 4, 9, 16]
assert 9 in squares
assert list(reversed(squares)) == [16, 9, 4, 1, 0]
assert not isinstance(squares, Sequence)

for index, expected_error in ((-1, IndexError), (slice(1, 3), TypeError)):
    try:
        squares[index]
    except expected_error:
        pass
    else:
        raise AssertionError(index)
```


<details class="fluent-callout" data-kind="solution"><summary>解析</summary>

迭代与反向遍历只需要有效范围内的整数索引。单独传入 `-1` 或切片时，解释器会向本类转交不同的下标值。要支持负索引，可以先把负数加上长度，再进行边界检查。要支持切片，可以使用 `index.indices(len(self))` 得到适合传给 `range` 的三个整数，再生成结果。用 `squares[:]`、`squares[::-1]` 和 `squares[-6]` 写三个独立检查。

</details>


[Python 数据模型 · 模拟容器](https://docs.python.org/3.10/reference/datamodel.html#emulating-container-types) · [collections.abc](https://docs.python.org/3.10/library/collections.abc.html)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a24f697728-1/">序列相等、散列与短路</a>
