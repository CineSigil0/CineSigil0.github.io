---
title: 渐进式类型与运行时边界
date: '2026-12-04 08:54:00'
description: Python 学习笔记，渐进式类型与运行时边界。
cover: /images/covers/fluent-30c3affdf2-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: b34744e921a46e2a
obsidian_day: '2026-12-04'
obsidian_order: 55
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>怒鹦哥（第九世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-cedf2cb169-1/#%E5%85%B3%E4%BA%8E%E6%B8%90%E8%BF%9B%E5%BC%8F%E7%B1%BB%E5%9E%8B">渐进式类型</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-540a561d84-1/">先修 · 字段与运行时校验</a>

渐进式类型允许同一个程序里有可静态检查的代码，也有静态信息不完整的代码。`Any` 是静态未知类型，接受和传出的值在这条检查链上可能逃过验证。`object` 代表任意 Python 对象，代码仍需要先证明有哪些操作可用。外部数据作为 `object` 交给解析函数，可以迫使调用方或解析器显式做类型缩小。

处理一个接口字段可以分三步。静态标注表达代码间传递的类型；运行时校验检查这次收到的实际对象；测试验证有效输入、异常输入及边界的行为。三者分别回答不同问题。

## 综合练习 · 校验订单数量

接口约定只接受正整数。Python 的 `bool` 是 `int` 的子类，因此单用 `isinstance(raw, int)` 会接受 `True`。这里按业务规则显式拒绝。处理成功后返回 `int`，调用方可以直接计算金额。

```python
def parse_quantity(raw: object) -> int:
    if not isinstance(raw, int) or isinstance(raw, bool):
        raise TypeError('quantity must be an integer')
    if raw < 1:
        raise ValueError('quantity must be positive')
    return raw


def line_total(raw_quantity: object, unit_price_cents: int) -> int:
    return parse_quantity(raw_quantity) * unit_price_cents


assert line_total(3, 250) == 750
for invalid, error in [(True, TypeError), ('3', TypeError), (0, ValueError)]:
    try:
        parse_quantity(invalid)
    except error:
        pass
    else:
        raise AssertionError(f'Unexpected valid quantity: {invalid!r}')
```

`isinstance` 让静态工具在剩余分支把 `raw` 缩小为整数，并且真的在运行时做了检查。`raw < 1` 检查业务取值范围。进一步练习可以增加“最多 99 件”的规则，并用 99 和 100 分别覆盖边界两侧。

## 综合练习 · 类型断言与实际转换

订单系统收到字符串 `'3'`。比较 `cast(int, raw)` 和 `int(raw)` 的结果，再判断哪一个能继续参与整数运算。

```python
from typing import cast


raw = '3'
claimed_quantity = cast(int, raw)
assert claimed_quantity is raw

try:
    result = claimed_quantity + 1
except TypeError:
    pass
else:
    raise AssertionError(f'不应得到整数计算结果：{result!r}')

converted_quantity = int(raw)
assert converted_quantity + 1 == 4
```

`cast(int, raw)` 告诉检查器把表达式视为 `int`，运行时直接返回传入的对象，所以后面的加法依然是字符串加整数。`int(raw)` 会读取字符串内容并返回整数，遇到无法解释为整数的文本会抛 `ValueError`。如果接口规定只接受已经解码成整数的值，沿用上面的 `parse_quantity()`。如果接口允许字符串，就在边界明确转换，再检查取值范围。[Python 标准库 · typing.cast](https://docs.python.org/3.10/library/typing.html#typing.cast)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-2cb4849360-1/">解构与声明式匹配</a>
