---
title: 重载与 API 类型契约
date: '2026-12-09 08:38:00'
description: Python 学习笔记，重载与 API 类型契约。
cover: /images/covers/fluent-cf75657d2d-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: a87c8ebf5152963d
obsidian_day: '2026-12-09'
obsidian_order: 99
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>绿毛虫（第一世代）</li><li>铁甲蛹（第一世代）</li><li>巴大蝶（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-18296e1b66-1/#%E9%87%8D%E8%BD%BD%E7%AD%BE%E5%90%8D">回第 15 章 · 重载签名</a>

**重载签名**为同一个可调用对象描述多组静态输入和输出。检查器借此把实参的形式与具体返回类型对应起来。在 Python 源模块里，最后的常规函数定义提供实现。它至少要能接收各分支允许的实参，返回值也应该兑现被选中签名的承诺。 [类型系统规范 · 重载](https://typing.python.org/en/latest/spec/overload.html)

## 实操 · 查找价格时分别处理默认值和缺失异常

```python
from decimal import Decimal
from typing import TypeVar, overload

D = TypeVar("D")
MISSING = object()
PRICES = {"A100": Decimal("4.20")}


@overload
def price_for(sku: str, /) -> Decimal: ...


@overload
def price_for(sku: str, /, *, default: D) -> Decimal | D: ...


def price_for(sku: str, /, *, default: object = MISSING) -> object:
    try:
        return PRICES[sku]
    except KeyError:
        if default is MISSING:
            raise
        return default


value: Decimal = price_for("A100")
maybe: Decimal | None = price_for("bad", default=None)

assert value == Decimal("4.20")
assert maybe is None
assert price_for("bad", default="缺货价") == "缺货价"

try:
    price_for("bad")
except KeyError as exc:
    assert exc.args == ("bad",)
else:
    raise AssertionError("missing SKU should fail without a default")
```

第一组签名返回价格或抛查找错误。第二组签名在找不到时允许返回指定类型的默认值。实现用哨兵区分省略与显式 `None`，用 `/` 和 `*` 让实现及重载保持相同的参数模式。


<aside class="fluent-callout" data-kind="question"><strong>练习</strong>

给定 `price_for("bad", default=None)`，为什么它不能直接加 `Decimal("1")`？用显式分支改写调用方。

</aside>



<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

先接住 `Decimal | None`，再用 `value is not None` 缩小到 `Decimal`。如果缺失会导致业务失败，可选择省略默认值，在调用边界处理 `KeyError`。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-c78ed19262-1/">注解驱动的字段构造与校验</a>
