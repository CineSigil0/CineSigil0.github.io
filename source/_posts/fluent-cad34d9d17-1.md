---
title: 抽象基类继承与虚拟注册
date: '2026-12-02 08:35:00'
description: Python 学习笔记，抽象基类继承与虚拟注册。
cover: /images/covers/fluent-cad34d9d17-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 66db320a25a9827f
obsidian_day: '2026-12-02'
obsidian_order: 36
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>粉蝶虫（第六世代）</li><li>粉蝶蛹（第六世代）</li><li>彩粉蝶（第六世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7bc61cf62b-1/#%E5%AE%9A%E4%B9%89%E5%92%8C%E4%BD%BF%E7%94%A8-ABC">回到第 13 章 · 定义和使用 ABC</a>

**抽象基类**是在类中声明接口、并允许真实子类共享实现的类。在 Python 中，`ABCMeta` 记录仍为抽象的成员，阻止这些类被实例化。**虚拟子类**可通过 ABC 的 `register` 或子类钩子被纳入子类判断。注册不增加实际继承，也不改变方法查找顺序。 [Python abc](https://docs.python.org/3.10/library/abc.html)

| 观察位置 | 真实继承 | 虚拟注册 |
| --- | --- | --- |
| `issubclass(Impl, Exporter)` | 通过 | 注册后通过 |
| `Impl.__mro__` | 有 Exporter | 无 Exporter |
| 能否共享 Exporter 的默认方法 | 可以 | 实现必须另行提供 |
| 是否由 Exporter 拦截缺少抽象方法的实例化 | 会 | 不会 |

## 实操 · 导出插件的契约测试

```python
from abc import ABC, abstractmethod


class Exporter(ABC):
    @abstractmethod
    def encode(self, records):
        """Return a string with one record on each line."""

    def empty_document(self):
        return self.encode([])


class TextExporter(Exporter):
    def encode(self, records):
        return "\n".join(records)


class LegacyWriter:
    def dump(self, records):
        return "\n".join(records)


Exporter.register(LegacyWriter)
assert isinstance(LegacyWriter(), Exporter)
assert Exporter not in LegacyWriter.__mro__
assert not hasattr(LegacyWriter(), "encode")
assert not hasattr(LegacyWriter(), "empty_document")


class LegacyAdapter(Exporter):
    def __init__(self, writer):
        self.writer = writer

    def encode(self, records):
        return self.writer.dump(records)


def check_contract(exporter):
    assert isinstance(exporter, Exporter)
    assert exporter.encode(["A", "B"]) == "A\nB"
    assert exporter.empty_document() == ""


check_contract(TextExporter())
check_contract(LegacyAdapter(LegacyWriter()))
```

按顺序读前四个断言。第一条通过意味着 ABC 认可其类别，第二条显示类的实际继承顺序，第三和第四条检查真正可用的操作。适配器把外部程序的 `dump` 转换为应用约定的 `encode`，所以两个插件都通过同一份行为测试。


<aside class="fluent-callout" data-kind="question"><strong>练习</strong>

把 `LegacyAdapter.encode` 的返回值改成列表。ABC 能实例化它吗？哪一条契约测试失败？如果团队以后要允许逗号分隔格式，哪些断言需要改为验证各导出格式的独立承诺？

</aside>



<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

ABC 仍能实例化，因为抽象成员已被覆盖。第一条关于输出格式的断言失败。公共契约可以只约定返回字符串和错误处理，各格式分别验证序列化结果。

</details>


## 实操 · 插件注册后的类别缓存失效

接着上例运行。假设启动时会检查导出插件，运行中还可以加载实现了相同接口的插件。先让普通缓存记住一次拒绝结果，再注册这个类，比较两条查询路径。

```python
from abc import get_cache_token
from functools import lru_cache


class VendorExporter:
    def encode(self, records):
        return "\n".join(records)

    def empty_document(self):
        return self.encode([])


@lru_cache(maxsize=32)
def cached_exporter_check(candidate: type) -> bool:
    return issubclass(candidate, Exporter)


def exporter_check_with_invalidation():
    token = get_cache_token()

    @lru_cache(maxsize=32)
    def lookup(candidate: type) -> bool:
        return issubclass(candidate, Exporter)

    def check(candidate: type) -> bool:
        nonlocal token
        current = get_cache_token()
        if current != token:
            lookup.cache_clear()
            token = current
        return lookup(candidate)

    return check


supports_exporter = exporter_check_with_invalidation()
assert not cached_exporter_check(VendorExporter)
assert not supports_exporter(VendorExporter)
before_registration = get_cache_token()

Exporter.register(VendorExporter)
assert get_cache_token() != before_registration
assert issubclass(VendorExporter, Exporter)
assert not cached_exporter_check(VendorExporter)
assert supports_exporter(VendorExporter)
check_contract(VendorExporter())
```

`get_cache_token()` 返回一个可比较的标记。注册关系变化后，查询函数发现标记不同，清空应用自己的结果缓存，再重新查询。注册其他 ABC 的虚拟子类也可能引起标记变化。这里演示单线程中的显式注册，标记用于检测 ABC 注册变化。应用若只做简单的类别检查，可以直接调用 `issubclass()`。类别检查通过后，仍用契约测试验证接口能按约定工作。 [Python 标准库 · get_cache_token](https://docs.python.org/3.10/library/abc.html#abc.get_cache_token)
## 实操 · 对三种抽奖箱运行同一套契约测试

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7bc61cf62b-1/#ABC-%E7%9A%84%E8%99%9A%E6%8B%9F%E5%AD%90%E7%B1%BB">ABC 的虚拟子类</a>

调用方关心的是抽取前后有哪些元素、重复项有没有保留、空箱怎样报告错误。抽取出来的顺序可以变化，所以测试用 `Counter` 比较每个值的出现次数。把章节示例 13-7、13-9、13-10、13-11 分别保存为 `tombola.py`、`bingo.py`、`lotto.py`、`tombolist.py`。再把下面保存为同目录下的 `check_tombola.py`，运行 `python3 check_tombola.py`。

```python
from collections import Counter

from bingo import BingoCage
from lotto import LottoBlower
from tombolist import TomboList


def check_tombola(make_box):
    original = [7, 7, 9]
    remaining = Counter(original)
    box = make_box(original)
    assert box.loaded() is True

    for _ in range(2):
        snapshot = box.inspect()
        assert isinstance(snapshot, tuple)
        assert Counter(snapshot) == remaining

    for _ in range(len(original)):
        item = box.pick()
        assert remaining[item] > 0
        remaining[item] -= 1
        assert Counter(box.inspect()) == +remaining

    assert original == [7, 7, 9]
    assert box.loaded() is False
    try:
        box.pick()
    except LookupError:
        pass
    else:
        raise AssertionError('empty tombola should raise LookupError')

    box.load(iter([0]))
    assert box.loaded() is True
    assert box.pick() == 0
    assert box.loaded() is False


for make_box in (BingoCage, LottoBlower, TomboList):
    check_tombola(make_box)
    print(f'{make_box.__name__}: passed')
```

`Counter` 的一元 `+` 只保留正计数。每次抽出一个值，测试都把期望计数减一，再用公开的 `inspect()` 检查剩余库存。这里还验证三个实现都没有修改调用方的列表。重新装入 0 后仍应报告有库存，因为 `loaded()` 判断的是元素个数。随机分布和并发行为需要各自的测试。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-164c513967-1/">迭代器概念</a>
