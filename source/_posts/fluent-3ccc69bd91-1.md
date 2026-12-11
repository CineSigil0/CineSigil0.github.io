---
title: MRO、super 与协作式方法
date: '2026-12-11 08:55:00'
description: Python 学习笔记，MRO、super 与协作式方法。
cover: /images/covers/fluent-3ccc69bd91-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: ab7d8a6c9f75a89a
obsidian_day: '2026-12-11'
obsidian_order: 116
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>好胜蟹（第七世代）</li><li>好胜毛蟹（第七世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ea4f2faee3-1/#%E5%A4%9A%E9%87%8D%E7%BB%A7%E6%89%BF%E4%B8%8E%E6%96%B9%E6%B3%95%E8%A7%A3%E6%9E%90%E9%A1%BA%E5%BA%8F">回第 14 章 · 多重继承与方法解析顺序</a>

**方法解析顺序**（MRO）是类与其祖先的一条线性排列，存放在 `Cls.__mro__`。它用于从类中查找属性。实例访问还涉及实例属性和描述符的优先级。以普通实例方法为例，`cls.__dict__` 中找到的函数会绑定给接收者；`super(C, self)` 则从 `type(self).__mro__` 中 `C` 的下一项开始查找。 [Python 的 super](https://docs.python.org/3.10/library/functions.html#super)

## 手算一次 C3

对于 `Leaf(A, B)`，两条父类顺序分别是 `[A, Root, object]` 和 `[B, Root, object]`。合并时再加上声明次序 `[A, B]`。每轮选择一个列表的首项，要求它不出现在任何列表首项以外的位置。取出后，从各列表的首位移去这个类，直到列表空了。选不到合格的首项时，定义会因 MRO 冲突失败。 [Python 的 MRO 说明](https://docs.python.org/3/howto/mro.html)

| 轮次 | 取出 | 当时的约束 |
| --- | --- | --- |
| 1 | A | A 在两个候选列表首部，满足声明顺序。 |
| 2 | B | Root 还在第二个列表的尾部，须等 B。 |
| 3 | Root | 两个祖先列表都来到 Root，取一次即可。 |
| 4 | object | 所有类都走到共同根。 |

把 `Leaf` 本身放在前面，结果是 `Leaf, A, B, Root, object`。MRO 保留基类声明的局部顺序，也遵循单调性。已经在父类的 MRO 中建立的两个祖先的先后关系，不应因为又定义了一个更深的子类而翻转。

## 实操 · 给调用链加日志和超时参数

<img src="/images/fluent-python/235018eedb9e3f49.webp" alt="学习补图14-A 协作方法的调用与返回">

图中“进入方法”对应发出调用，“返回结果”对应调用帧依次返回。日志 Mixin 只记录边界，超时 Mixin 补充参数，具体实现负责将参数用于传输；这个练习用列表记录实参，便于验证流程。

```python
class LogMixin:
    def run(self, route, *, timeout=None):
        self.events.append(("enter", route))
        try:
            return super().run(route, timeout=timeout)
        finally:
            self.events.append(("exit", route))


class TimeoutMixin:
    default_timeout = 3

    def run(self, route, *, timeout=None):
        if timeout is None:
            timeout = self.default_timeout
        return super().run(route, timeout=timeout)


class Core:
    def __init__(self):
        self.events = []

    def run(self, route, *, timeout=None):
        self.events.append(("dispatch", route, timeout))
        return 200


class Client(LogMixin, TimeoutMixin, Core):
    """Run the shared transport with logging and a default timeout."""


client = Client()
assert client.run("/orders") == 200
assert client.events == [
    ("enter", "/orders"),
    ("dispatch", "/orders", 3),
    ("exit", "/orders"),
]
manual = Client()
assert manual.run("/orders", timeout=9) == 200
assert manual.events[1] == ("dispatch", "/orders", 9)
assert [cls.__name__ for cls in Client.__mro__] == [
    "Client", "LogMixin", "TimeoutMixin", "Core", "object",
]
```

`Core.run` 是显式终点，因此日志的退出事件等它返回后才记录。将 Mixin 写在宿主基类前、保持方法签名兼容，是这套组合的前提。可以给每个组合类写一个顺序测试，并模拟异常验证 `finally` 的退出记录。


<aside class="fluent-callout" data-kind="question"><strong>练习</strong>

改成 `class Client(Core, LogMixin, TimeoutMixin)`。调用还有结果吗？哪些断言会抓到变化？

</aside>



<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

返回值仍是 200，`Core.run` 成为首个命中的方法。它直接结束调用链，事件只剩 `("dispatch", "/orders", None)`。单独验证返回值无法发现少了两层行为。

</details>


## 实操 · 两个 Mixin 各自初始化

沿用客户端场景，这次由两个 Mixin 保存追踪编号和超时。约定构造参数按关键字传入。每层的方法头接收自己的参数，余下参数通过 `**kwargs` 交给 MRO 中的下一层。终点 `ClientCore` 不接收额外关键字，因此拼错或多传的字段会暴露出来。

```python
class TraceInitMixin:
    def __init__(self, *, trace_id, **kwargs):
        super().__init__(**kwargs)
        self.trace_id = trace_id
        self.init_order.append('trace')


class TimeoutInitMixin:
    def __init__(self, *, timeout, **kwargs):
        super().__init__(**kwargs)
        self.timeout = timeout
        self.init_order.append('timeout')


class ClientCore:
    def __init__(self):
        super().__init__()
        self.init_order = ['core']


class TracedClient(TraceInitMixin, TimeoutInitMixin, ClientCore):
    pass


class ReverseClient(TimeoutInitMixin, TraceInitMixin, ClientCore):
    pass


normal = TracedClient(trace_id='T-17', timeout=3)
reverse = ReverseClient(trace_id='T-17', timeout=3)
assert (normal.trace_id, normal.timeout) == ('T-17', 3)
assert (reverse.trace_id, reverse.timeout) == ('T-17', 3)
assert normal.init_order == ['core', 'timeout', 'trace']
assert reverse.init_order == ['core', 'trace', 'timeout']


class StopsEarlyMixin:
    def __init__(self, *, trace_id, **kwargs):
        self.trace_id = trace_id


class BrokenClient(StopsEarlyMixin, TimeoutInitMixin, ClientCore):
    pass


broken = BrokenClient(trace_id='T-17', timeout=3)
assert broken.trace_id == 'T-17'
assert not hasattr(broken, 'timeout')
assert not hasattr(broken, 'init_order')

try:
    TracedClient(trace_id='T-17', timeout=3, unexpected=True)
except TypeError as error:
    assert 'unexpected' in str(error)
else:
    raise AssertionError('unexpected configuration was accepted')
```

前两种组合中，方法按 MRO 进入。由于每层都在 `super().__init__()` 返回后写入自己的字段，记录顺序从终点 `core` 开始再向外返回。反例能成功创建对象，却丢掉了超时状态及核心初始化。给框架新增 Mixin 时，测试应覆盖调用方真正使用的配置与状态。 [Python 3.10 标准库 · super](https://docs.python.org/3.10/library/functions.html#super)
## 实操 · 类方法保留实际调用类

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ea4f2faee3-1/#super-%E5%87%BD%E6%95%B0">super() 函数</a>

任务框架用类方法创建任务。区域处理 Mixin 负责规范字符串，后续工厂负责通过 `cls` 构造任务。先预测调用 `ScheduledJob.from_region(' EU ')` 后得到哪个类的实例，再运行以下代码。

```python
class Job:
    def __init__(self, region):
        self.region = region

    @classmethod
    def from_region(cls, region):
        return cls(region)


class NormalizeRegion:
    @classmethod
    def from_region(cls, region):
        return super().from_region(region.strip().lower())


class RegionalJob(NormalizeRegion, Job):
    pass


class ScheduledJob(RegionalJob):
    pass


job = ScheduledJob.from_region(' EU ')
assert type(job) is ScheduledJob
assert job.region == 'eu'

factory = super(NormalizeRegion, ScheduledJob).from_region
assert factory.__self__ is ScheduledJob
assert factory.__func__ is Job.from_region.__func__
```

无参 `super()` 在这里相当于 `super(NormalizeRegion, cls)`。它在 `ScheduledJob` 的 MRO 中从 `NormalizeRegion` 之后查找，找到 `Job.from_region`，并将这个类方法绑定到 `ScheduledJob`。最后两个断言分别核对绑定的类与实际执行的函数。

把 Mixin 中的委托改成 `return Job.from_region(region.strip().lower())`，再运行。区域仍能规范化，但工厂会在 `Job` 上绑定，返回的对象也会变成 `Job`。调用方依赖具体子类能力时，测试应核对返回对象的类型。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7f2c3afb6c-1/">property、校验与对象不变量</a>
