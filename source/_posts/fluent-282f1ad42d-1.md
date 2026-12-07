---
title: 向量运算、维度契约与惰性求值
date: '2026-12-07 08:22:00'
description: Python 学习笔记，向量运算、维度契约与惰性求值。
cover: /images/covers/fluent-282f1ad42d-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: e8f4f09cc5b837e7
obsidian_day: '2026-12-07'
obsidian_order: 83
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>无壳海兔（第四世代）</li><li>海兔兽（第四世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-43ba006e69-1/#%E8%AE%A9-%E6%88%90%E4%B8%BA%E4%B8%AD%E7%BC%80%E8%BF%90%E7%AE%97%E7%AC%A6">回第 16 章 · 让 @ 成为中缀运算符</a>

**维度契约**是参与计算的对象在长度或形状上的前提。对于实数向量的点积，两侧长度必须一致，结果是对应分量乘积之和。**惰性求值**把部分计算推迟到实际请求结果时。生成器表达式会先取得最外层迭代器，再于取项时计算表达式体。这样能避免中间列表，也会推迟其中的异常。

## 实操 · 用固定长度规则计算加权得分

这里公开只接收同类型的向量，分量用元组表示。普通运算建立结果，严格核对尺寸。如果业务允许缺失特征，先在输入边界明确补齐规则，避免无意把缺失当零。

```python
from dataclasses import dataclass


@dataclass(frozen=True)
class Features:
    values: tuple[float, ...]

    def __add__(self, other):
        if not isinstance(other, Features):
            return NotImplemented
        return Features(tuple(a + b for a, b in zip(
            self.values, other.values, strict=True,
        )))

    def __matmul__(self, other):
        if not isinstance(other, Features):
            return NotImplemented
        return sum(
            (a * b for a, b in zip(self.values, other.values, strict=True)),
            0.0,
        )


data = Features((2.0, 3.0))
weights = Features((10.0, 100.0))
assert data @ weights == 320.0
assert data + Features((1.0, 1.0)) == Features((3.0, 4.0))
assert type(Features(()) @ Features(())) is float

try:
    data @ Features((10.0,))
except ValueError:
    pass
else:
    raise AssertionError("dimension mismatch should fail")
```

`zip(..., strict=True)` 产生迭代器时还没有比对到底，消费时才发现一侧提前结束。真实的打分流程还需校验同一位置是否代表相同业务字段。长度相同是匹配这些坐标的必要条件。


<aside class="fluent-callout" data-kind="question"><strong>练习</strong>

执行 `pairs = zip((1, 2), (3,), strict=True)` 后，第一次和第二次 `next(pairs)` 分别怎样？

</aside>



<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

第一项是 `(1, 3)`。第二次索取时发现第二个序列提前耗尽，抛出 `ValueError`。创建 `pairs` 本身不会检查到结尾。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-48e4d3ac2b-1/">协程概念</a>
