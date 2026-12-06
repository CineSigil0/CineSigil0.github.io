---
title: 实例字典、槽位与弱引用
date: '2026-12-06 08:14:00'
description: Python 学习笔记，实例字典、槽位与弱引用。
cover: /images/covers/fluent-bee87abc2d-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 4fe571d6ffe6cd7c
obsidian_day: '2026-12-06'
obsidian_order: 75
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>阿勃梭鲁（第三世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7183f2df2d-1/#%E7%94%A8-slots-%E8%8A%82%E7%9C%81%E5%86%85%E5%AD%98">__slots__</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-380867c2ce-1/">先修 · 对象可达性与资源释放</a>

`__slots__` 在类定义时为所列属性创建专用描述符。在 CPython 的典型有槽实例中，描述符读取对应位置保存的对象引用。要限制动态字段，继承链不能提供 `__dict__`，子类也要声明自己的槽或声明空元组。槽位属性仍可写，弱引用能力取决于布局有没有提供 `__weakref__`。

## 综合练习 · 大量固定字段记录与旁路索引

传感记录只有两个固定字段，旁路索引需要查询还活着的实例。把弱引用支持加入槽，弱索引就不会延长记录的生命周期。拓展某种传感器时，子类声明新增字段。

```python
from gc import collect
from weakref import WeakValueDictionary


class Reading:
    __slots__ = ('sensor_id', 'count', '__weakref__')

    def __init__(self, sensor_id: str, count: int) -> None:
        self.sensor_id = sensor_id
        self.count = count


class TimedReading(Reading):
    __slots__ = ('timestamp',)

    def __init__(self, sensor_id: str, count: int, timestamp: int) -> None:
        super().__init__(sensor_id, count)
        self.timestamp = timestamp


index: WeakValueDictionary[str, Reading] = WeakValueDictionary()
record = TimedReading('S-7', 42, 100)
index[record.sensor_id] = record
assert index['S-7'] is record
assert record.timestamp == 100
assert not hasattr(record, '__dict__')
record.count += 1
assert record.count == 43
del record
collect()
assert 'S-7' not in index
```

没有实例字典，仍可更新 `count`。释放最后一个强引用后，弱索引中的记录随回收而移除。做内存决策时，应在同一解释器和同一工作负载上比较整批记录，不能只用 `sys.getsizeof(instance)` 推算对象及其所有附属存储。

## 综合练习 · 让槽位和缓存属性共存

传感器记录用槽位保存采样数据。分析模块还希望按需计算平均值，并在同一份数据上复用结果。先验证只有一个普通槽的实例为什么读取失败，再看获得实例字典后，原始数据和缓存分别放在哪里。

```python
from functools import cached_property
from statistics import mean


class SlottedSamples:
    __slots__ = ('_samples',)

    def __init__(self, samples: tuple[float, ...]) -> None:
        self._samples = samples

    @cached_property
    def average(self) -> float:
        return mean(self._samples)


class CachedSamples(SlottedSamples):
    __slots__ = ('__dict__',)

    def replace_samples(self, samples: tuple[float, ...]) -> None:
        self._samples = samples
        vars(self).pop('average', None)


compact = SlottedSamples((1.0, 3.0))
try:
    compact.average
except TypeError as exc:
    assert '__dict__' in str(exc)
else:
    raise AssertionError('cached_property needs a writable instance dict')

record = CachedSamples((2.0, 4.0))
assert vars(record) == {}
record.replace_samples((1.0, 3.0))
assert record.average == 2.0
assert vars(record) == {'average': 2.0}
assert record.average is vars(record)['average']

record.replace_samples((6.0, 10.0))
assert vars(record) == {}
assert record.average == 8.0
assert vars(record) == {'average': 8.0}
```

`_samples` 继续使用继承来的槽，`average` 则在首次读取后出现在实例字典。后续读取找到同名键就直接返回。替换方法把旧值从字典中删除，尚未计算时也可调用替换方法。这个例子约定通过 `replace_samples()` 更新数据，且由单线程使用。 [Python 标准库 · cached_property](https://docs.python.org/3.10/library/functools.html#functools.cached_property)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-60a8c826f6-1/">使用await的异步编程</a>
