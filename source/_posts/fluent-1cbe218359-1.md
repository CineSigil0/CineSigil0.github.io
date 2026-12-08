---
title: 映射扩展点与契约测试
date: '2026-12-08 08:30:00'
description: Python 学习笔记，映射扩展点与契约测试。
cover: /images/covers/fluent-1cbe218359-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 62a61d79a013cb03
obsidian_day: '2026-12-08'
obsidian_order: 91
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>蘑蘑菇（第三世代）</li><li>斗笠菇（第三世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ea4f2faee3-1/#%E7%BB%A7%E6%89%BF%E5%86%85%E7%BD%AE%E7%B1%BB%E5%9E%8B%E7%9A%84%E9%99%B7%E9%98%B1">回第 14 章 · 继承内置类型的陷阱</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ea4f2faee3-1/#%E4%B8%8D%E5%8C%BA%E5%88%86%E5%A4%A7%E5%B0%8F%E5%86%99%E7%9A%84%E6%98%A0%E5%B0%84">回第 14 章 · 不区分大小写的映射</a>

**扩展点**是基类公开约定、允许实现方覆盖或配置的行为入口。**契约测试**把多个实现或多个入口都应满足的可见行为写成可执行断言。判断一个特性是否生效时，要沿公开入口逐一检查，不能仅凭存在同名方法推断内部会动态调用它。CPython 内置字典的多个入口正好展示了这一点。 [Python 3.10 的 collections.abc](https://docs.python.org/3.10/library/collections.abc.html)

## 实操 · 让配置键在构造、读写、批量更新时遵循同一规则

这里约定键为字符串，用 `casefold()` 统一大小写；同一归一化键重复出现时，后写的值覆盖先写的。 `MutableMapping` 让读写删除等原语明确经过同一归一化函数，并为 `get`、`update`、`pop` 等提供通用实现。

```python
from collections.abc import MutableMapping


class Settings(MutableMapping):
    def __init__(self, initial=()):
        self._data = {}
        self.update(initial)

    @staticmethod
    def _key(key):
        if not isinstance(key, str):
            raise TypeError("settings keys must be strings")
        return key.casefold()

    def __getitem__(self, key):
        return self._data[self._key(key)]

    def __setitem__(self, key, value):
        self._data[self._key(key)] = value

    def __delitem__(self, key):
        del self._data[self._key(key)]

    def __iter__(self):
        return iter(self._data)

    def __len__(self):
        return len(self._data)


cfg = Settings({"REGION": "east"})
assert cfg.get("region") == "east"
cfg.update([("Region", "west"), ("DEBUG", False)])
assert dict(cfg) == {"region": "west", "debug": False}
assert "Debug" in cfg
assert cfg.setdefault("DeBuG", True) is False
assert cfg.pop("dEbUg") is False
del cfg["REGION"]
assert len(cfg) == 0

cfg["Straße"] = 1
cfg["STRASSE"] = 2
assert list(cfg) == ["strasse"]
assert cfg["straße"] == 2
```

把最初的 `Settings({"REGION": "east"})` 和后续赋值分开验收。若使用只覆盖 `__setitem__` 的 `dict` 子类，两个入口可能得到不同结果。需要在日志中保留用户输入时，可同时存原始键和归一化键。对配置这种身份敏感的键，有些项目会拒绝归一化冲突，以便调用者发现错误。


<aside class="fluent-callout" data-kind="question"><strong>练习</strong>

为“输入键是整数”加失败用例。调用 `cfg.get("不存在")` 和 `cfg.get(123)` 应有何区别？

</aside>



<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

前者是合法字符串但没有对应值，`get` 返回默认值。后者违反字符串键的输入契约，`TypeError` 应传播。

</details>


## 实操 · 原地合并绕过了哪个扩展点

下面只关注字符串键，用 `UserDict` 模拟项目中已经继承下来的配置类。两份配置都从 `region='east'` 开始，也收到同一个大写键。一份经 `update()` 更新，另一份经 `|=` 更新。

```python
from collections import UserDict


class CasefoldingSettings(UserDict):
    def __setitem__(self, key: str, value: str) -> None:
        super().__setitem__(key.casefold(), value)

    def __getitem__(self, key: str) -> str:
        return super().__getitem__(key.casefold())


patch = {'REGION': 'west'}
normal = CasefoldingSettings({'region': 'east'})
normal.update(patch)
assert list(normal) == ['region']
assert normal['region'] == 'west'

merged = CasefoldingSettings({'region': 'east'})
merged |= patch
assert list(merged) == ['region', 'REGION']
assert merged.data['REGION'] == 'west'
assert merged['region'] == 'east'


class MergeableSettings(CasefoldingSettings):
    def __ior__(self, other):
        self.update(other)
        return self


fixed = MergeableSettings({'region': 'east'})
same_object = fixed
fixed |= patch
assert fixed is same_object
assert list(fixed) == ['region']
assert fixed['REGION'] == 'west'
```

CPython 3.10 的 `UserDict.__ior__()` 直接更新 `self.data`，所以归一化没有运行。合并写入的新键确实存在，但读取路径仍先按 `casefold()` 归一化，于是读到原来的记录。修订版让原地合并走同一套逐项写入，并检查返回的是原对象。这个练习覆盖构造、读取、`update()` 和 `|=`，其他入口也应按该类型公开的契约单独测试。 [CPython 3.10.13 · UserDict 源码](https://github.com/python/cpython/blob/v3.10.13/Lib/collections/__init__.py#L1037-L1044)
## 实操 · 分别验证计数元素和合并已有计数

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ea4f2faee3-1/#%E4%B8%8D%E5%8C%BA%E5%88%86%E5%A4%A7%E5%B0%8F%E5%86%99%E7%9A%84%E6%98%A0%E5%B0%84">不区分大小写的映射</a>

报表可接收两种来源。字符流要逐项计数，映射则已为每个键提供次数。`'aAa'` 和 `{'a': 2, 'A': 1}` 表示同一批数据，归一化后的总次数应一致。先把示例 14-8 和 14-9 依次保存到同一个 `uppermixin.py`，再在同一目录运行下面的脚本。

```python
from collections import Counter

from uppermixin import UpperCounter


from_elements = UpperCounter('aAa')
assert list(from_elements.items()) == [('A', 3)]
assert from_elements['a'] == 3

stored_counts = {'a': 2, 'A': 1}
from_mapping = UpperCounter(stored_counts)
assert list(from_mapping.items()) == [('a', 2), ('A', 1)]
assert from_mapping['a'] == 1


def normalize_counts(counts):
    normalized = Counter()
    for key, count in counts.items():
        normalized[key.upper()] += count
    return normalized


fixed = UpperCounter(normalize_counts(stored_counts))
assert list(fixed.items()) == [('A', 3)]
assert fixed['a'] == from_elements['a']
assert stored_counts == {'a': 2, 'A': 1}
```

初始计数器为空时，CPython 3.10 的映射输入直接交给 `dict.update()`。这次没有执行 Mixin 的下标写入，所以两个原始键都留在底层，而公开的下标读取总是查大写键。导入边界先把会合并的键转换成同一拼写，并相加已有计数，可以避免依赖这条内部写入路径。这里给字符串键约定了大写形式，其他项目可根据自己的字符匹配规则选择归一化方式。[CPython 3.10.13 · Counter.update](https://github.com/python/cpython/blob/v3.10.13/Lib/collections/__init__.py#L579-L609)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-417226b055-1/">用组合替代实现继承</a>
