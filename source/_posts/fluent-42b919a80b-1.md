---
title: 运算符分派与 NotImplemented
date: '2026-12-08 08:33:00'
description: Python 学习笔记，运算符分派与 NotImplemented。
cover: /images/covers/fluent-42b919a80b-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: fadb0cdf504a470e
obsidian_day: '2026-12-08'
obsidian_order: 94
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>索罗亚（第五世代）</li><li>索罗亚克（第五世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-43ba006e69-1/#%E5%89%8D%E5%90%91%E4%B8%8E%E5%8F%8D%E5%90%91%E5%88%86%E6%B4%BE">回第 16 章 · 前向与反向分派</a>

**运算符分派**指解释器依据操作数的类型和运算符的规则选择方法。对通常的异类型加法，先尝试左侧的 `__add__`，左边不处理时再尝试右侧的 `__radd__`。右侧真子类的不同反向实现享有优先权。**NotImplemented** 是协议约定的单例返回值，表示当前方法不处理此次组合。方法抛出异常时，异常会传播，当前分派结束。 [Python 数据模型](https://docs.python.org/3.10/reference/datamodel.html#emulating-numeric-types)

## 实操 · 让价格能与明确的费用类型协作

价格与报价相加时汇总分值。手续费是另一种类型，让它的反向方法处理价格。促销价是报价派生类，为它定义另一种混合计算规则。用日志观察调用到了哪一个方法。

```python
events: list[str] = []


class Price:
    def __init__(self, cents: int) -> None:
        self.cents = cents

    def __add__(self, other):
        events.append("Price.__add__")
        if isinstance(other, Price):
            return Price(self.cents + other.cents)
        return NotImplemented


class Fee:
    def __init__(self, cents: int) -> None:
        self.cents = cents

    def __radd__(self, other):
        events.append("Fee.__radd__")
        if isinstance(other, Price):
            return Price(other.cents + self.cents)
        return NotImplemented


class PromoPrice(Price):
    def __radd__(self, other):
        events.append("PromoPrice.__radd__")
        if isinstance(other, Price):
            return Price(other.cents + self.cents - 100)
        return NotImplemented


assert (Price(1200) + Fee(100)).cents == 1300
assert events == ["Price.__add__", "Fee.__radd__"]

events.clear()
assert (Price(1200) + PromoPrice(600)).cents == 1700
assert events == ["PromoPrice.__radd__"]

assert Price(100).__add__("100") is NotImplemented
try:
    Price(100) + "100"
except TypeError:
    pass
else:
    raise AssertionError("invalid operand should be rejected")
```

`Price.__add__` 直接调用时可以返回单例。写成完整算式后，解释器负责下一步。数值规则改变时，测试应包含左右两种顺序、同类型、真子类与不支持的类型。这个示例使用整数分值，着重验证分派顺序。


<aside class="fluent-callout" data-kind="question"><strong>练习</strong>

把 `Price.__add__` 里的最后一行改为 `raise TypeError`。第一条运算会得到什么？

</aside>



<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

异常会立即传播，`Fee.__radd__` 没有机会运行。检查日志可看到只进入了 `Price.__add__`。

</details>


## 实操 · 保留受支持操作数的内部异常

接着上例运行。一个外部费用对象可能缺少金额。它带有一个旧的反向方法，用于复现缺失金额被当成零费用的后果。比较精确处理操作数与捕获整个计算过程这两种实现。

```python
class ImportedFee:
    def __init__(self, cents: int | None) -> None:
        self._cents = cents

    def read_cents(self) -> int:
        events.append('ImportedFee.read_cents')
        if self._cents is None:
            raise TypeError('fee is missing its integer amount')
        return self._cents

    def __radd__(self, other):
        events.append('ImportedFee.__radd__')
        if isinstance(other, Price):
            return Price(other.cents)
        return NotImplemented


class DeclaredPrice(Price):
    def __add__(self, other):
        if isinstance(other, ImportedFee):
            return Price(self.cents + other.read_cents())
        return super().__add__(other)


class BroadCatchPrice(DeclaredPrice):
    def __add__(self, other):
        try:
            return super().__add__(other)
        except TypeError:
            return NotImplemented


assert (DeclaredPrice(1200) + ImportedFee(100)).cents == 1300
assert (DeclaredPrice(1200) + Fee(100)).cents == 1300

broken_fee = ImportedFee(None)
events.clear()
assert (BroadCatchPrice(1200) + broken_fee).cents == 1200
assert events == ['ImportedFee.read_cents', 'ImportedFee.__radd__']

events.clear()
try:
    DeclaredPrice(1200) + broken_fee
except TypeError as exc:
    assert str(exc) == 'fee is missing its integer amount'
else:
    raise AssertionError('the missing fee should be reported')
assert events == ['ImportedFee.read_cents']
```

宽泛的捕获把「认识这个类型，但数据有错」转换成了「这次运算留给另一个候选」。右侧接手后返回了原价，运算表面成功，费用却漏算。按类型先分流，识别到 `ImportedFee` 后就让读取异常传播，同时保留其他费用类型已有的反向分派。测试既检查正确的金额和失败原因，也检查实际调用了哪些方法。 [Python 数据模型 · 数值运算](https://docs.python.org/3.10/reference/datamodel.html#emulating-numeric-types)
## 实操 · 反向方法只能看到未消费的数据

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-43ba006e69-1/#%E4%B8%BA%E5%90%91%E9%87%8F%E5%8A%A0%E6%B3%95%E9%87%8D%E8%BD%BD">向量加法</a>

数据源只提供一次扫描。使用章节提示组装 `vector_v6.py`，其中 `__add__` 必须采用示例 16-10。下面让右操作数的反向方法返回还没读出的值，用于观察分派过程。

```python
from vector_v6 import Vector


class PendingSamples:
    def __init__(self):
        self.read = []
        self.before_fallback = ()
        self._remaining = self._scan()

    def _scan(self):
        for value in (10, 'invalid', 30):
            self.read.append(value)
            yield value

    def __iter__(self):
        return self._remaining

    def __radd__(self, other):
        self.before_fallback = tuple(self.read)
        return tuple(self)


source = PendingSamples()
result = Vector([1, 2, 3]) + source
assert source.before_fallback == (10, 'invalid')
assert result == (30,)
assert source.read == [10, 'invalid', 30]
```

左侧先读到 10，再读到字符串。后一次分量相加抛出 `TypeError`，示例 16-10 将它转换为 `NotImplemented`。解释器随后调用右侧的 `__radd__()`，右侧只能继续读取剩余的 30。业务接口若承诺某类来源可以一次遍历，就要在消费前确定由谁处理。已经开始消费且发现数据非法时，应按接口契约报告失败，否则回退可能只处理尾部输入。
## 实操 · 同一业务值的等于与不等于

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-43ba006e69-1/#%E4%B8%B0%E5%AF%8C%E6%AF%94%E8%BE%83%E8%BF%90%E7%AE%97%E7%AC%A6">丰富比较运算符</a>

调度系统用同一个编号识别同一请求。两个不同实例可以表示相同的请求。下面用两种 `__ne__` 路径保留同一个 `__eq__`，检查结果。

```python
class RequestKey:
    def __init__(self, request_id):
        self.request_id = request_id

    def __eq__(self, other):
        if not isinstance(other, RequestKey):
            return NotImplemented
        return self.request_id == other.request_id


class DeclinesNotEqual(RequestKey):
    def __ne__(self, other):
        return NotImplemented


first = RequestKey('R-17')
same = RequestKey('R-17')
assert first is not same
assert first == same
assert (first != same) is False
assert first.__ne__(object()) is NotImplemented

left = DeclinesNotEqual('R-17')
right = DeclinesNotEqual('R-17')
assert left == right
assert left.__ne__(right) is NotImplemented
assert right.__ne__(left) is NotImplemented
assert (left != right) is True
```

第一组沿用 `object.__ne__`，它调用相等方法并对已算出的结果取反。第二组的两个候选都拒绝处理 `!=`，解释器于是用身份差异作结果。若业务约定 `!=` 应与 `==` 对应，可以让同一套测试覆盖相同编号的不同实例、不同编号以及不支持的类型。[Python 数据模型 · 丰富比较](https://docs.python.org/3.10/reference/datamodel.html#object.__ne__)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-8672f3919d-1/">运算符重载</a>
