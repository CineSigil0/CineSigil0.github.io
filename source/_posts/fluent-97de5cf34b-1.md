---
title: 字符串表示与格式化
date: '2026-12-09 08:44:00'
description: Python 学习笔记，字符串表示与格式化。
cover: /images/covers/fluent-97de5cf34b-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 3dcc5ce2d8cc4fda
obsidian_day: '2026-12-09'
obsidian_order: 105
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>粉蝶虫（第六世代）</li><li>粉蝶蛹（第六世代）</li><li>彩粉蝶（第六世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/">第 1 章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7183f2df2d-1/#%E6%A0%BC%E5%BC%8F%E5%8C%96%E6%98%BE%E7%A4%BA">第 11 章格式化显示</a>


## repr、str 和 format 的调用规则

### 三个方法各自负责什么

字符串表示是对象提供的文本形式。开发者查看对象、用户阅读输出、调用方指定显示格式，分别对应以下入口。

| 方法 | 常见调用入口 | 约定 |
| --- | --- | --- |
| `__repr__` | `repr(obj)`、交互式解释器显示表达式结果 | 返回 `str`。通常包含足够的信息供开发者辨认类型和关键值。适合时可以写成能重建同值对象的 Python 表达式。 |
| `__str__` | `str(obj)`、`print(obj)` | 返回 `str`，可以采用便于读者理解的形式。默认的 `object.__str__` 会使用对象的 `__repr__`。 |
| `__format__` | `format(obj, spec)`、没有转换标记的 f-string 字段 | 接收格式说明 `spec` 并返回 `str`。类型决定如何解释格式说明。`object.__format__` 对空说明使用 `str(obj)`，对非空说明抛出 `TypeError`。 |

默认的对象表示可以含有类型名和地址信息。自己的 `__repr__` 可以直接显示业务字段。两个不同对象完全可以有相同的 `repr()`，而重建对象还取决于表达式所在的命名空间。把字符串解析为对象时，应使用针对输入格式的解析器。 [Python 数据模型 · 基本定制](https://docs.python.org/3.10/reference/datamodel.html#basic-customization)

### 看见格式说明走哪条路径

`format(obj, spec)` 相当于调用 `type(obj).__format__(obj, spec)`。f-string 中冒号前的表达式决定要显示的值，冒号后的内容决定格式说明。加上 `!r`、`!s` 或 `!a` 时，会先调用 `repr()`、`str()` 或 `ascii()`，格式说明随后交给生成的字符串。 [Python 标准库 · 格式字符串语法](https://docs.python.org/3.10/library/string.html#format-string-syntax)

| 表达式 | 调用路径 |
| --- | --- |
| `f'{obj:>10}'` | 将 `'>10'` 交给对象类型的 `__format__`。 |
| `f'{obj!r:>10}'` | 先取得 `repr(obj)`，再对整段文本使用 `str.__format__`。 |
| `f'{obj!s}'` | 先取得 `str(obj)`，再把空说明交给 `str.__format__`。 |

从 C 的 `printf` 转过来，可把 `format(obj, spec)` 理解为对象参与解释格式。像 `Vector` 这样的自定义类型也可以支持一个项目约定的显示格式。


## 二维向量的显示与格式协议

### 从二维向量看三种输出

把下面保存为 `vector_display.py`。先猜 `print(v)`、`repr(v)` 和 `format(v, 'polar')` 的结果，再运行断言。这里用完整的 `polar` 作代码，第 11 章的向量约定在说明末尾写 `p`。

```python
from math import atan2, hypot


class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __repr__(self):
        return f'Vector({self.x!r}, {self.y!r})'

    def __str__(self):
        return f'({self.x}, {self.y})'

    def __format__(self, spec):
        if spec == 'polar':
            radius = hypot(self.x, self.y)
            angle = atan2(self.y, self.x)
            return f'r={radius:.2f}, θ={angle:.2f}'
        return f'({self.x:{spec}}, {self.y:{spec}})'


v = Vector(3, 4)
print(v)
print(repr(v))
print(format(v, 'polar'))
assert str(v) == '(3, 4)'
assert repr(v) == 'Vector(3, 4)'
assert format(v, '>4') == '(   3,    4)'
assert format(v, 'polar') == 'r=5.00, θ=0.93'
```

`>4` 分别作用于两个坐标。每个整数由自己的格式化方法补足宽度，向量最后加上括号和逗号。把同一个 `v` 放进 REPL 输入行直接回车，可以观察解释器显示的 `repr(v)`。


## 调试输出的宽度与长度控制

### 工程实操 · 对齐数值或整条调试文本

命令行报表通常按数值列对齐。调试页面有时要按整条对象表示对齐。下面的 `Reading` 把格式说明传给测量值。先预测两个 f-string 的空格落在单位之前还是整条调试文本之前，再运行断言。

```python
class Reading:
    def __init__(self, value, unit):
        self.value = value
        self.unit = unit

    def __repr__(self):
        return f'Reading({self.value!r}, {self.unit!r})'

    def __str__(self):
        return f'{self.value} {self.unit}'

    def __format__(self, spec):
        return f'{self.value:{spec}} {self.unit}'


reading = Reading(3.25, 'ms')
assert str(reading) == '3.25 ms'
assert f'{reading:>8.2f}' == '    3.25 ms'
assert f'{reading!r:>24}' == "     Reading(3.25, 'ms')"

try:
    f'{reading!r:.2f}'
except ValueError:
    pass
else:
    raise AssertionError('expected an invalid numeric format for str')
```

`>8.2f` 到达 `Reading.__format__` 后，只有数值按宽度 8 和两位小数显示，单位随后拼上。`!r` 先生成 `"Reading(3.25, 'ms')"`，所以宽度 24 应用于整个字符串。把 `.2f` 也交给字符串会抛出 `ValueError`。做接口设计时，可分别约定用户显示、调试输出和用于机器交换的格式，避免让系统依赖调试文本的细节。

### 工程实操 · 限制长序列的默认显示

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-82cd79100c-1/#%E6%9B%B4%E9%80%82%E5%90%88%E5%A4%A7%E5%90%91%E9%87%8F%E7%9A%84%E6%A0%BC%E5%BC%8F%E8%BE%93%E5%87%BA">大向量的格式输出</a>

指标页面默认只预览前三个采样值。调用方可以用格式后缀 `*` 展开全部，例如 `.2f*` 表示完整显示，且每项保留两位小数。先预测四个采样值会出现几个数，能否看出有省略，再运行断言。

```python
from itertools import islice


class MetricSeries:
    preview_limit = 3

    def __init__(self, values):
        self._values = tuple(values)

    def __format__(self, spec):
        show_all = spec.endswith('*')
        if show_all:
            spec = spec[:-1]
            visible = self._values
        else:
            visible = islice(self._values, self.preview_limit)

        parts = [format(value, spec) for value in visible]
        if not show_all and len(self._values) > self.preview_limit:
            parts.append('...')
        return '[' + ', '.join(parts) + ']'


series = MetricSeries([0.5, 1, 2.25, 16])
assert f'{series:.2f}' == '[0.50, 1.00, 2.25, ...]'
assert f'{series:.2f*}' == '[0.50, 1.00, 2.25, 16.00]'
assert f'{MetricSeries([1, 2, 3]):.0f}' == '[1, 2, 3]'
assert format(MetricSeries([]), '.2f') == '[]'
```

默认分支用 `islice()` 只向格式化步骤提供前三项。这里将采样数据保存在元组中，可直接用长度判断是否需要省略号。显式展开会产生与数据量一起增长的字符串，适合调用方已经决定要查看完整内容的情况。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-4bf0789cb0-1/">组合、委托与多态</a>
