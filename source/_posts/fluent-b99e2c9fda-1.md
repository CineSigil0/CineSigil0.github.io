---
title: 异步任务的并发上限与成组清理
date: '2026-12-08 08:28:00'
description: Python 学习笔记，异步任务的并发上限与成组清理。
cover: /images/covers/fluent-b99e2c9fda-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 251843d12c797900
obsidian_day: '2026-12-08'
obsidian_order: 89
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>卡拉卡拉（第一世代）</li><li>嘎啦嘎啦（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a19ada9cbe-1/#%E7%94%A8%E4%BF%A1%E5%8F%B7%E9%87%8F%E9%99%90%E5%88%B6%E5%9C%A8%E9%80%94%E8%AF%B7%E6%B1%82">信号量</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a19ada9cbe-1/#%E5%BC%82%E6%AD%A5%E7%94%9F%E6%88%90%E5%99%A8%E5%87%BD%E6%95%B0">异步生成器</a>

**信号量**管理一组可重复使用的许可。进入 `async with semaphore` 需要先取得一个，离开时归还。请求在等待许可时尚未进入受保护区。**任务作用域**规定谁创建任务，谁负责等待它们完成，以及失败或提前退出时由谁发出取消请求并等清理结束。

<img src="/images/fluent-python/6905491104663237.webp" alt="学习补图21-A 信号量与在途请求">

## 综合练习 · 批量校验，拿到第一项就结束

模拟两条慢任务和一条快任务。只允许两条进入处理。消费者读到第一项后退出，用 `aclosing()` 立即走生成器的退出路径。下面写法兼容 Python 3.10。

```python
import asyncio
from contextlib import aclosing


async def completed_items(worker, keys):
    tasks = [asyncio.create_task(worker(key)) for key in keys]
    try:
        for completed in asyncio.as_completed(tasks):
            yield await completed
    finally:
        for task in tasks:
            if not task.done():
                task.cancel()
        await asyncio.gather(*tasks, return_exceptions=True)


async def main():
    limit = asyncio.Semaphore(2)
    second_started = asyncio.Event()
    blocked = asyncio.Event()
    active = 0
    peak = 0

    async def check(key):
        nonlocal active, peak
        async with limit:
            active += 1
            peak = max(peak, active)
            if active == 2:
                second_started.set()
            try:
                if key == 'first':
                    await second_started.wait()
                    return key, 'ok'
                await blocked.wait()
            finally:
                active -= 1

    async with aclosing(completed_items(check, ['first', 'slow-a', 'slow-b'])) as batch:
        async for task_id, result in batch:
            assert (task_id, result) == ('first', 'ok')
            break

    assert peak == 2
    assert active == 0
    async with limit:
        async with limit:
            assert limit.locked()


asyncio.run(asyncio.wait_for(main(), timeout=5))
```

快任务等待第二个工作开始后才返回，因此能确定峰值。消费者提前离开时，生成器取消其余任务，等待它们走清理路径。最后同时拿到两个许可，证明没有遗失许可。这里输入是固定的小批量，因此一次创建三个任务即可。若任务来自长期输入流，可以使用有界队列限制等待中的工作数量。 [Python · asyncio 同步原语](https://docs.python.org/3.10/library/asyncio-sync.html#asyncio.Semaphore) · [Python · aclosing](https://docs.python.org/3.10/library/contextlib.html#contextlib.aclosing)

## 综合练习 · 一项失败后等待另一项清理

用 Python 3.11 或更新版本运行这段独立程序。两个任务一起校验报表。一项已经占用资源并等待，另一项确认这个状态后抛出 `ValueError`。观察默认的 `gather()` 怎样传播异常，再看 `TaskGroup` 何时让控制流回到调用者。

```python
# Python 3.11+
import asyncio


async def inspect_slow(started: asyncio.Event, release: asyncio.Event,
                       closed: asyncio.Event) -> str:
    try:
        started.set()
        await release.wait()
        return 'slow: checked'
    finally:
        closed.set()


async def inspect_invalid(started: asyncio.Event) -> None:
    await started.wait()
    raise ValueError('invalid report')


async def main() -> None:
    started = asyncio.Event()
    release = asyncio.Event()
    closed = asyncio.Event()
    slow = asyncio.create_task(inspect_slow(started, release, closed))
    try:
        await asyncio.gather(slow, inspect_invalid(started))
    except ValueError as error:
        assert str(error) == 'invalid report'
        assert not slow.done() and not closed.is_set()
    else:
        raise AssertionError('expected gather to propagate the error')
    finally:
        release.set()
        await slow
    assert closed.is_set() and slow.result() == 'slow: checked'

    started = asyncio.Event()
    release = asyncio.Event()
    closed = asyncio.Event()
    try:
        async with asyncio.TaskGroup() as group:
            slow = group.create_task(inspect_slow(started, release, closed))
            group.create_task(inspect_invalid(started))
    except* ValueError as errors:
        assert [str(error) for error in errors.exceptions] == ['invalid report']
        assert slow.cancelled() and closed.is_set()
    else:
        raise AssertionError('expected the task group to report the error')


asyncio.run(asyncio.wait_for(main(), timeout=5))
```

`gather()` 报告错误时，慢任务仍在等待，因此它的所有者要明确决定继续还是取消。本例给它放行并等待结果。`TaskGroup` 已等慢任务因取消而执行 `finally`，之后才抛出异常组。这里的取消依赖任务在等待点响应。上下文退出等待所有任务收尾，并不会回滚已完成的文件写入或数据库操作。 [Python 3.11 · TaskGroup 和 gather](https://docs.python.org/3.11/library/asyncio-task.html#task-groups)
## 综合练习 · 辨认最先完成的任务

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a19ada9cbe-1/#asyncio-%E7%A4%BA%E4%BE%8B-%C2%B7-%E6%9F%A5%E8%AF%A2%E5%9F%9F%E5%90%8D%E8%A7%A3%E6%9E%90">查询域名解析</a>

两个查询已经创建为 Task。先提交的慢查询等一个事件，后提交的快查询直接完成。比较两种迭代方式交出来的对象。这个例子无需 DNS，也不靠睡眠猜测运行顺序。

```python
import asyncio
import sys


async def compare(*, async_iteration: bool) -> None:
    release = asyncio.Event()

    async def slow():
        await release.wait()
        return "slow"

    async def fast():
        return "fast"

    slow_task = asyncio.create_task(slow())
    fast_task = asyncio.create_task(fast())
    tasks = [slow_task, fast_task]
    completed = asyncio.as_completed(tasks)

    try:
        if async_iteration:
            results = []
            async for task in completed:
                results.append(task)
                release.set()
            assert results == [fast_task, slow_task]
            assert [task.result() for task in results] == ["fast", "slow"]
        else:
            iterator = iter(completed)
            first = next(iterator)
            assert all(first is not task for task in tasks)
            assert not fast_task.done()
            assert await first == "fast"
            release.set()
            assert await next(iterator) == "slow"
    finally:
        release.set()
        await asyncio.gather(*tasks, return_exceptions=True)


asyncio.run(compare(async_iteration=False))
if sys.version_info >= (3, 13):
    asyncio.run(compare(async_iteration=True))
```

普通迭代的 `next()` 得到一个等待入口。此例在调用 `next()` 后检查，两个任务还未运行到完成，真正的等待发生在 `await first`。Python 3.13 起，传入已有 Task 并使用异步迭代时，交出的是已经完成的原 Task，可以直接用作任务到输入映射的键。[Python 3.13 · as_completed](https://docs.python.org/3.13/library/asyncio-task.html#asyncio.as_completed)
## 综合练习 · 在请求上下文内关闭异步生成器

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a19ada9cbe-1/#%E5%AE%9E%E7%8E%B0%E4%B8%80%E4%B8%AA%E5%BC%82%E6%AD%A5%E7%94%9F%E6%88%90%E5%99%A8">实现一个异步生成器</a>

假设查询逐项交付结果。调用方拿到第一项便结束搜索，但生成器需要异步归还资源，并在清理日志中保留请求编号。用 `aclosing()` 把清理留在请求上下文退出之前。

```python
import asyncio
from contextlib import aclosing
from contextvars import ContextVar

request_id = ContextVar("request_id", default="outside")


async def rows(events):
    try:
        yield "first"
        yield "second"
    finally:
        await asyncio.sleep(0)
        events.append(("closed", request_id.get(), asyncio.current_task()))


async def handle_request():
    events = []
    token = request_id.set("query-42")
    try:
        async with aclosing(rows(events)) as source:
            async for row in source:
                assert row == "first"
                break
            assert events == []
        assert events == [("closed", "query-42", asyncio.current_task())]
    finally:
        request_id.reset(token)
    assert request_id.get() == "outside"


asyncio.run(handle_request())
```

`break` 结束循环时，生成器仍停在 `yield`。退出 `aclosing()` 的作用域会等待 `source.aclose()`，因此 `finally` 在调用者的任务中运行，仍能读到请求编号。生成器若另外创建了子任务，还需要由它自己的清理代码结束或等待这些任务。[Python 3.10 · aclosing](https://docs.python.org/3.10/library/contextlib.html#contextlib.aclosing)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bd12865425-1/">引用、别名与原地修改</a>
