---
title: Future、结果顺序与超时
date: '2026-12-11 08:52:00'
description: Python 学习笔记，Future、结果顺序与超时。
cover: /images/covers/fluent-1ea619134c-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 0b24cef662bf9826
obsidian_day: '2026-12-11'
obsidian_order: 113
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>卡拉卡拉（第一世代）</li><li>嘎啦嘎啦（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e1c7f53d78-1/#Future-%E5%9C%A8%E5%93%AA%E9%87%8C">Future 在哪里</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e1c7f53d78-1/#%E8%AF%95%E9%AA%8C-Executor-map">有序产出</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-aa1a6ae04a-1/">先修 · 工作进程的生命周期</a>

**Future** 是对一次可能尚未结束的运算的引用。提交任务后可以查询它的状态，也可以等待结果。**提交顺序**描述执行器接到任务的先后。**完成顺序**描述任务实际结束的先后。输出接口还可以规定第三种顺序，例如 `Executor.map()` 即使有较后的工作已完成，也要先交付较前的输入。

**等待超时**约束的是当前等待调用。执行器 Future 处于运行中时，`cancel()` 返回假，工作仍可能继续。尚未开始时取消才可能成功。任务结束后还需区分返回值、异常和取消。 [Python 标准库 · Future](https://docs.python.org/3.10/library/concurrent.futures.html#future-objects)

<img src="/images/fluent-python/225d0a2cb3ef559b.webp" alt="学习补图20-A 提交顺序与完成顺序">

## 综合练习 · 慢批次中的已完成结果

批量检查两个报表。用事件控制报表 A 何时结束，先证明 B 已完成，同时 A 的一次零等待查询仍然超时。再获取真实结果，并检查任务的异常是否回到调用侧。

```python
from concurrent.futures import ThreadPoolExecutor, TimeoutError, as_completed
from threading import Event


release_a = Event()


def inspect_report(name):
    if name == 'A':
        if not release_a.wait(timeout=10):
            raise RuntimeError('A 未收到继续信号')
    elif name == 'bad':
        raise ValueError('日期字段缺失')
    return f'{name}: checked'


with ThreadPoolExecutor(max_workers=2) as executor:
    a = executor.submit(inspect_report, 'A')
    b = executor.submit(inspect_report, 'B')
    try:
        assert next(as_completed([a, b], timeout=5)) is b
        assert b.result() == 'B: checked'
        try:
            a.result(timeout=0)
        except TimeoutError:
            assert not a.done()
        else:
            raise AssertionError('A 应当仍在等待')
    finally:
        release_a.set()

    assert a.result(timeout=5) == 'A: checked'
    bad = executor.submit(inspect_report, 'bad')
    try:
        bad.result(timeout=5)
    except ValueError as error:
        assert str(error) == '日期字段缺失'
    else:
        raise AssertionError('任务异常应传给结果读取方')
    assert bad.done()
```

先按完成顺序拿到 B，就可以立即记录 B 的进度。若改成 `executor.map(inspect_report, ['A', 'B'])`，读取方会先等待 A，即使 B 已经完成。练习中用 `finally` 发送继续信号。若没有发出这个信号，退出执行器时还得等待工作的内部时限。

项目里可以实时消费乱序结果，并附上报表 ID。在最终导出时，再按原始列表重排。调用方的等待时限和工作函数自身的 I/O 时限应分开设置。

## 综合练习 · 关闭线程池时取消排队任务

线程池只有一个工作线程。用事件确认 A 已开始，再提交 B。A 会等主线程放行，因此调用 `shutdown()` 时，可以确定 B 仍在排队。

```python
from concurrent.futures import CancelledError, ThreadPoolExecutor
from threading import Event


started = Event()
release = Event()
b_executed = Event()


def inspect_a() -> str:
    started.set()
    if not release.wait(timeout=10):
        raise TimeoutError('A did not receive the release signal')
    return 'A: checked'


def inspect_b() -> str:
    b_executed.set()
    return 'B: checked'


with ThreadPoolExecutor(max_workers=1) as executor:
    a = executor.submit(inspect_a)
    try:
        if not started.wait(timeout=5):
            raise TimeoutError('A did not start')
        b = executor.submit(inspect_b)
        executor.shutdown(wait=False, cancel_futures=True)

        assert a.running() and not a.cancel()
        assert b.cancelled() and b.done()
        try:
            b.result()
        except CancelledError:
            pass
        else:
            raise AssertionError('expected B to be cancelled')

        try:
            executor.submit(inspect_b)
        except RuntimeError:
            pass
        else:
            raise AssertionError('closed executor accepted more work')
    finally:
        release.set()

    assert a.result(timeout=5) == 'A: checked'
    assert not b_executed.is_set()
```

关闭确认后，B 没有获得执行机会。A 仍占用工作线程，释放信号后才完成。外层的 `with` 负责等待线程池收尾，`finally` 保证失败路径也会发出释放信号。若业务要求尽早停止已经开始的线程任务，可以让工作函数主动检查停止事件，并给阻塞 I/O 设置自己的超时。 [Python 3.10 · Executor.shutdown](https://docs.python.org/3.10/library/concurrent.futures.html#concurrent.futures.Executor.shutdown)

## 综合练习 · 观察 map 何时读取输入

任务来自一个逐项生成编号的来源。先检查 `map()` 返回时，输入生成器已经走到了哪一步，再消费全部结果。默认版本可在 Python 3.10 执行，带缓冲的对照需要 Python 3.14 或更新版本。不需要网络或额外库。

```python
import sys
from collections.abc import Iterator
from concurrent.futures import ThreadPoolExecutor


def square(value: int) -> int:
    return value ** 2


def inspect_input(*, buffersize: int | None = None) -> tuple[list[int], list[int]]:
    requested: list[int] = []

    def input_ids() -> Iterator[int]:
        for value in range(1, 6):
            requested.append(value)
            yield value

    with ThreadPoolExecutor(max_workers=1) as executor:
        if buffersize is None:
            results = executor.map(square, input_ids())
        else:
            results = executor.map(square, input_ids(), buffersize=buffersize)
        before_first_result = requested.copy()
        ordered_results = list(results)

    assert requested == [1, 2, 3, 4, 5]
    return before_first_result, ordered_results


assert inspect_input() == ([1, 2, 3, 4, 5], [1, 4, 9, 16, 25])
if sys.version_info >= (3, 14):
    assert inspect_input(buffersize=2) == ([1, 2], [1, 4, 9, 16, 25])
```

两个分支都只有一个工作线程，输入读取进度却不同。工作线程数管同时执行的数量，`buffersize` 管 `map()` 中等待交付的任务缓冲。练习记录的是调用方首次消费结果前已经从来源取出的编号。它与线程执行有多快无关。需要支持 Python 3.10 或需要按完成顺序交付时，可参考 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-25b67289e3-1/">手动维护提交窗口的实操</a>。 [Python 3.14 · Executor.map](https://docs.python.org/3.14/library/concurrent.futures.html#concurrent.futures.Executor.map)

## 综合练习 · 在协程中等待线程结果

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e1c7f53d78-1/#Future-%E5%9C%A8%E5%93%AA%E9%87%8C">Future 在哪里</a>

假设现有同步组件已经向线程池提交了一项检查，异步调用方只拿到它返回的 Future。用 `asyncio.wrap_future()` 接到当前事件循环。下面特意让工作线程等到另一个协程运行之后才继续。

```python
import asyncio
from concurrent.futures import ThreadPoolExecutor
from threading import Event


def check(value: int, release: Event) -> int:
    if not release.wait(timeout=5):
        raise TimeoutError("event loop did not release the worker")
    if value < 0:
        raise ValueError("negative input")
    return value * 2


async def observe(pool: ThreadPoolExecutor, value: int) -> list[str]:
    release = Event()
    events = []
    submitted = pool.submit(check, value, release)
    wrapped = asyncio.wrap_future(submitted)

    async def mark_ready() -> None:
        assert not wrapped.done()
        events.append("loop progressed")
        release.set()

    notifier = asyncio.create_task(mark_ready())
    try:
        events.append("waiting")
        result = await wrapped
    except ValueError as error:
        assert str(error) == "negative input"
        events.append("failed")
    else:
        assert result == 14
        events.append("result received")
    finally:
        release.set()
        await notifier
    return events


with ThreadPoolExecutor(max_workers=1) as pool:
    assert asyncio.run(observe(pool, 7)) == [
        "waiting", "loop progressed", "result received"
    ]
    assert asyncio.run(observe(pool, -1)) == [
        "waiting", "loop progressed", "failed"
    ]
```

`await wrapped` 会在结果还未就绪时暂停当前协程。循环因此能运行 `mark_ready()`，为线程继续执行提供条件。线程的返回值和异常都能通过这个包装对象带回。若在循环线程直接调用未完成的 `submitted.result()`，循环会阻塞，通知任务得不到执行机会。[Python 3.10 · wrap_future](https://docs.python.org/3.10/library/asyncio-future.html#asyncio.wrap_future)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b3fdcc9e31-1/">getitem概念</a>
