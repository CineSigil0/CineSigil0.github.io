---
title: 计算属性的缓存与失效
date: '2026-12-04 08:53:00'
description: Python 学习笔记，计算属性的缓存与失效。
cover: /images/covers/fluent-194d686cf2-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: a5c3be6e7777ec4e
obsidian_day: '2026-12-04'
obsidian_order: 54
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>卡拉卡拉（第一世代）</li><li>嘎啦嘎啦（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a15a21414c-1/#%E7%AC%AC-5-%E6%AD%A5-%C2%B7-%E7%94%A8-functools-%E7%BC%93%E5%AD%98%E7%89%B9%E6%80%A7">缓存特性</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-521e772574-1/">先修 · 函数缓存</a>

**缓存**保留已算出的结果，使后续符合复用条件的请求可以直接取值。**失效**是把先前的结果撤出复用范围。它应与计算依赖的变化绑定。实例缓存跟着对象走，函数缓存则由函数包装器持有，可能保留实参实例的引用。

| 方法 | 缓存位置 | 常见失效方法 |
| --- | --- | --- |
| `cached_property` | 实例字典的同名字段 | 删除该字段后，下次读取重新计算 |
| `property` 叠 `cache` | getter 包装器的缓存 | `fget.cache_clear()` 清除整个缓存 |
| 明确的私有缓存字段 | 类自定义，例如 `_cached_total` | 在受控制的更新入口清理 |

## 综合练习 · 报价换行项后总价自动重算

先把价格以整数分保存，冻结输入容器中整数元素的排列。用计算次数验证一次命中，以及替换输入后重新计算。价格全部来自示例数据。

```python
from functools import cached_property


class Quote:
    def __init__(self, line_totals):
        self.replace_lines(line_totals)
        self.calculations = 0

    def replace_lines(self, line_totals):
        new_lines = tuple(line_totals)
        if any(type(value) is not int or value < 0 for value in new_lines):
            raise ValueError('line totals must be nonnegative integer cents')
        self._line_totals = new_lines
        self.__dict__.pop('total_cents', None)

    @cached_property
    def total_cents(self):
        self.calculations += 1
        return sum(self._line_totals)


quote = Quote([150, 250])
assert quote.total_cents == 400
assert quote.total_cents == 400 and quote.calculations == 1
quote.replace_lines([600])
assert 'total_cents' not in vars(quote)
assert quote.total_cents == 600 and quote.calculations == 2
try:
    quote.replace_lines([-1])
except ValueError:
    pass
else:
    raise AssertionError('negative cents must be rejected')
assert quote.total_cents == 600 and quote.calculations == 2
```

这段代码假定由一个执行流更新报价。`cached_property` 的公开名字可被直接赋值覆盖。如果业务接口需要拒绝这类赋值，可改为公开只读 `property` 加私有缓存字段。本例按受控更新入口失效。在多个线程同时读写时，需要把输入替换、失效和计算的同步规则一起设计。Python 3.12 起，`cached_property` 不再通过原来的每描述符锁避免竞争时重复计算。 [Python · cached_property](https://docs.python.org/3.12/library/functools.html#functools.cached_property)

## 综合练习 · 两个线程同时读取冷缓存

把这段程序保存为 `cached_property_race.py`，分别用 CPython 3.10 和 3.12 运行。第一个线程进入 getter 后等待释放信号。在 3.12 及以上，主线程等第二个线程也进入 getter 才释放，确保两个线程都遇到未命中。旧版本有描述符锁，因此只等第二个线程准备访问即可。

```python
import sys
from concurrent.futures import ThreadPoolExecutor
from functools import cached_property
from threading import Event, Lock


class Estimate:
    def __init__(self) -> None:
        self.calls = 0
        self.first_entered = Event()
        self.both_entered = Event()
        self.release = Event()
        self.calls_lock = Lock()

    @cached_property
    def total(self) -> int:
        with self.calls_lock:
            self.calls += 1
            self.first_entered.set()
            if self.calls == 2:
                self.both_entered.set()
        if not self.release.wait(timeout=10):
            raise TimeoutError('reader did not release the getter')
        return 400


estimate = Estimate()
second_attempt = Event()


def read_second() -> int:
    second_attempt.set()
    return estimate.total


older = sys.version_info < (3, 12)
with ThreadPoolExecutor(max_workers=2) as pool:
    first = pool.submit(lambda: estimate.total)
    try:
        assert estimate.first_entered.wait(timeout=5)
        second = pool.submit(read_second)
        assert second_attempt.wait(timeout=5)
        if not older:
            assert estimate.both_entered.wait(timeout=5)
    finally:
        estimate.release.set()
    assert first.result(timeout=5) == second.result(timeout=5) == 400

assert estimate.calls == (1 if older else 2)
assert estimate.total == 400
print(f'getter ran {estimate.calls} time(s)')
```

`calls_lock` 只保护实验计数，getter 释放这把锁后仍会等待，因此它没有把两个计算串行化。3.10 的描述符锁让第二次读取复用已写入的值。3.12 两次计算都进入 getter，最后完成的写入保留在实例字典。这里每次返回相同金额，因此只检查结果会漏掉重复计算。若业务要求一次性初始化，类本身要定义同步、缓存状态与失败后是否允许重试。 [Python 3.12 · cached_property](https://docs.python.org/3.12/library/functools.html#functools.cached_property)

## 综合练习 · 函数缓存如何延长实例生命周期

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a15a21414c-1/#%E7%AC%AC-5-%E6%AD%A5-%C2%B7-%E7%94%A8-functools-%E7%BC%93%E5%AD%98%E7%89%B9%E6%80%A7">回第 22 章 · 对比两种缓存位置</a>

设想程序不断创建短期报价对象。两种 getter 都只缓存金额 `400`，但 `cached_property` 把结果放进报价实例自己的字典，`@property` 叠 `@cache` 则由类上的 getter 包装器保存以 `self` 为实参的缓存条目。只要条目还在，缓存就对这个 `self` 持有强引用。 [Python 文档 · 函数缓存保存的引用](https://docs.python.org/3.14/library/functools.html#functools.lru_cache)

把下面整段代码存成脚本。先预测两次 `gc.collect()` 后各个弱引用会得到什么，再运行。`ref()` 返回 `None` 说明对象已回收，弱引用本身不会延长对象的生命周期。

```python
from functools import cache, cached_property
from gc import collect
from weakref import ref


class InstanceQuote:
    @cached_property
    def total(self):
        return 400


class CachedQuote:
    @property
    @cache
    def total(self):
        return 400


instance_quote = InstanceQuote()
cached_quote = CachedQuote()
assert instance_quote.total == cached_quote.total == 400
instance_ref = ref(instance_quote)
cached_ref = ref(cached_quote)

del instance_quote, cached_quote
collect()
assert instance_ref() is None
assert cached_ref() is not None

CachedQuote.total.fget.cache_clear()
collect()
assert cached_ref() is None
```

第一次回收时，仍可沿 `CachedQuote` → `total` → `fget` 的缓存条目找到原实例。清空后，这条引用消失，而且 `cache_clear()` 会清掉同一个包装器保存的所有报价条目。可以把 `cache_clear()` 那行注释掉再运行，观察最后一条断言失败。工程中如果多个实例可以共用报价结果，可以在缓存键中只放决定价格的稳定数据，例如商品编号和价目表版本，让缓存无需持有整个报价对象。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-30c3affdf2-1/">渐进式类型与运行时边界</a>
