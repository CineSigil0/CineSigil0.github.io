---
title: JSON 属性视图与字段冲突
date: '2026-12-11 08:54:00'
description: Python 学习笔记，JSON 属性视图与字段冲突。
cover: /images/covers/fluent-e635fc40d9-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 979fb7f9b1812eab
obsidian_day: '2026-12-11'
obsidian_order: 115
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>独剑鞘（第六世代）</li><li>双剑鞘（第六世代）</li><li>坚盾剑怪（第六世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a15a21414c-1/#%E7%94%A8%E5%8A%A8%E6%80%81%E5%B1%9E%E6%80%A7%E6%8E%A2%E7%B4%A2%E7%B1%BB-JSON-%E6%95%B0%E6%8D%AE">FrozenJSON</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-08125ddc5c-1/">先修 · 读写契约</a>

**属性视图**给外部键提供一层 Python 属性访问。它要区分三条路径：正常定义的属性、可经点语法访问的外部字段，以及仍须通过下标读取的原始键。点语法受标识符和关键字约束。Python 的属性协议用 `AttributeError` 表示无法读取，映射协议用 `KeyError` 表示缺少键。

## 综合练习 · 让接口字段不和 items() 冲突

这个值来自完成 JSON 解码、未另行修改类型的输入。以映射接口保留所有原键。只有合法且不涉及内部名称的键才提供点访问，现有方法优先。构造时复制嵌套字典，把列表变成元组，便于让消费者只读取快照。

```python
from collections.abc import Mapping
from keyword import iskeyword
from types import MappingProxyType


def freeze(value):
    if isinstance(value, dict):
        return JsonView(value)
    if isinstance(value, list):
        return tuple(freeze(item) for item in value)
    return value


class JsonView(Mapping):
    __slots__ = ('_data',)

    def __init__(self, fields):
        data = {key: freeze(value) for key, value in fields.items()}
        object.__setattr__(self, '_data', MappingProxyType(data))

    def __getitem__(self, key):
        return self._data[key]

    def __iter__(self):
        return iter(self._data)

    def __len__(self):
        return len(self._data)

    def __getattr__(self, key):
        if key.startswith('_') or not key.isidentifier() or iskeyword(key):
            raise AttributeError(key)
        try:
            return self[key]
        except KeyError:
            raise AttributeError(key) from None

    def __setattr__(self, key, value):
        raise AttributeError('view is read-only')

    def __delattr__(self, key):
        raise AttributeError('view is read-only')


payload = {
    'class': 'release', 'class_': 'literal', 'items': ['x', 'y'],
    '2fa-enabled': True, 'owner': {'name': 'Lee'},
}
view = JsonView(payload)
assert view['class'] == 'release' and view.class_ == 'literal'
assert callable(view.items) and view['items'] == ('x', 'y')
assert view['2fa-enabled'] is True
assert not hasattr(view, 'missing')
assert getattr(view, 'missing', 'default') == 'default'
payload['owner']['name'] = 'Chen'
assert view.owner.name == 'Lee'
try:
    view.owner = 'replacement'
except AttributeError:
    pass
else:
    raise AssertionError('view should reject attribute writes')
```

字典中原有的 `class_` 不会被 `class` 改名覆盖。`items()` 保留为 Mapping 接口，真实数据通过 `view['items']` 完整取回。输入若包含非 JSON 对象，需要另外定义冻结策略和支持类型。若项目对外公开此 API，还应约定字段新增能否占用方法名。

## 综合练习 · 验证 Unicode 键在点访问时的冲突

接着上例运行。供应商同时使用两个看起来很像的字段名，分别是拉丁大写字母 `K`（U+004B）和开尔文符号 `K`（U+212A）。先检查它们是不是两个独立键，再观察编译后的点访问找的是哪个名字。

```python
from unicodedata import normalize


kelvin_sign = '\u212A'
assert kelvin_sign != 'K'
assert kelvin_sign.isidentifier()
assert normalize('NFKC', kelvin_sign) == 'K'

inventory = JsonView({'K': 'warehouse', kelvin_sign: 'unit'})
assert len(inventory) == 2
assert inventory['K'] == 'warehouse'
assert inventory[kelvin_sign] == 'unit'
assert getattr(inventory, kelvin_sign) == 'unit'

# The source identifier after the dot is U+212A.
assert inventory.K == 'warehouse'
assert inventory.K == 'warehouse'

unit_only = JsonView({kelvin_sign: 'unit'})
assert not hasattr(unit_only, 'K')
assert getattr(unit_only, kelvin_sign) == 'unit'
```

普通字符串和映射键保留传入的码点，源码标识符则会在解析时做 NFKC 归一化。因此即使一个外部键通过 `isidentifier()`，它的点语法拼写也可能指向另一个键。需要无损读取外部键时，可统一使用下标。如果还要为外部字段发布点访问接口，可先选定稳定的公开名字，在构建映射时检查归一化冲突，并保留原键。静默合并键会丢失原有字段。 [Python 语言参考 · 标识符](https://docs.python.org/3.10/reference/lexical_analysis.html#identifiers)
## 综合练习 · 直接写实例字典会绕过什么

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a15a21414c-1/#%E7%AC%AC-1-%E6%AD%A5-%C2%B7-%E7%94%B1%E6%95%B0%E6%8D%AE%E5%88%9B%E5%BB%BA%E5%B1%9E%E6%80%A7">由数据创建属性</a>

库存对象已经把「数量必须非负」写进 setter。收到外部字段后，比较 `__dict__.update()` 与通过属性赋值的行为。

```python
class Stock:
    def __init__(self, quantity: int) -> None:
        self.quantity = quantity

    @property
    def quantity(self) -> int:
        return self._quantity

    @quantity.setter
    def quantity(self, value: int) -> None:
        if value < 0:
            raise ValueError("quantity must be nonnegative")
        self._quantity = value


record = Stock(5)
payload = {"quantity": -1}
vars(record).update(payload)
assert vars(record)["quantity"] == -1
assert record.quantity == 5

try:
    record.quantity = payload["quantity"]
except ValueError:
    assert record.quantity == 5
else:
    raise AssertionError("setter should reject the negative quantity")
```

`vars(record).update(...)` 直接修改实例字典。它既没有调用 setter，也没有更新 getter 读的 `_quantity`。点访问仍由类上的 `property` 接管，因此这个对象同时保留了无效的原始字段和有效的库存属性。把原始字段转换成受校验的模型时，应显式传给构造器或相应的赋值接口。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3ccc69bd91-1/">MRO、super 与协作式方法</a>
