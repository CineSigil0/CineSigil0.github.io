---
title: 工作进程、队列与退出协议
date: '2026-12-04 08:46:00'
description: Python 学习笔记，工作进程、队列与退出协议。
cover: /images/covers/fluent-aa1a6ae04a-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 0185643d87bec268
obsidian_day: '2026-12-04'
obsidian_order: 47
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>小炭仔（第八世代）</li><li>大炭车（第八世代）</li><li>巨炭山（第八世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-89d91b46cc-1/#%E8%87%AA%E5%B7%B1%E5%AE%9E%E7%8E%B0%E4%B8%80%E4%B8%AA%E8%BF%9B%E7%A8%8B%E6%B1%A0">进程池</a>

**工作进程**是在独立地址空间中反复取任务并执行的进程。队列的状态描述消息是否仍在缓冲区。一个工作进程取出任务后，该消息可能已离开队列，但任务仍在执行。**退出协议**要分别说明怎样停止领取新任务，怎样确认在途任务已有结果，以及父进程怎样等待子进程退出。

## 综合练习 · 接受零值，收齐结果后退出

任务有独立 ID，整数值 `0` 也属于正常输入。本例用 `None` 作为单独的停止消息，用 `('result', id, value)` 和 `('done', pid, None)` 区分结果与退出确认。复制到 `process_lab.py`，在终端运行 `python3 process_lab.py`。使用显式 `spawn`，因此启动逻辑放在主入口保护内。

```python
import multiprocessing as mp
import os
from time import monotonic


def worker(jobs, results):
    while True:
        job = jobs.get()
        if job is None:
            results.put(('done', os.getpid(), None))
            return
        job_id, value = job
        results.put(('result', job_id, value ** 2))


def run_batch(items):
    ctx = mp.get_context('spawn')
    jobs = ctx.Queue()
    results = ctx.Queue()
    workers = []
    try:
        for _ in range(2):
            proc = ctx.Process(target=worker, args=(jobs, results))
            proc.start()
            workers.append(proc)

        for job in enumerate(items):
            jobs.put(job)
        for _ in workers:
            jobs.put(None)

        values = {}
        stopped = set()
        deadline = monotonic() + 10
        while len(stopped) < len(workers):
            remaining = deadline - monotonic()
            if remaining <= 0:
                raise TimeoutError('worker batch timed out')
            kind, key, value = results.get(timeout=remaining)
            if kind == 'done':
                stopped.add(key)
            else:
                values[key] = value

        for proc in workers:
            proc.join(timeout=max(0, deadline - monotonic()))
            if proc.exitcode != 0:
                raise RuntimeError(f'worker {proc.pid} exit code: {proc.exitcode}')

        if len(values) != len(items):
            raise RuntimeError('missing job results')
        return [values[job_id] for job_id in range(len(items))]
    finally:
        for proc in workers:
            if proc.is_alive():
                proc.terminate()
            proc.join(timeout=2)
        jobs.cancel_join_thread()
        jobs.close()
        results.close()


if __name__ == '__main__':
    assert run_batch([3, 0, 2, 3, -4]) == [9, 0, 4, 9, 16]
    assert run_batch([]) == []
```

- 主进程为每个工作进程发送一条停止消息。单个工作进程依次发出自己所有的结果和退出确认。父进程收到所有确认，再检查退出码和结果数。
- 进程退出顺序和任务结果到达的顺序都可能变化。使用任务 ID 把结果还原成输入顺序，重复值由不同的 ID 区分。
- 若进程异常退出，有可能永远不会发出确认。本例给等待设置了总时限，正常路径等待进程退出。超时后的 `terminate()` 属于异常收尾，相关队列也随之废弃。强制终止可能破坏一个正在使用的共享队列。正式程序可用进程池执行器封装这类管理。 [Python · multiprocessing 编程指南](https://docs.python.org/3.10/library/multiprocessing.html#programming-guidelines)

## 综合练习 · 队列为空时任务还在执行

把下方代码单独保存为 `queue_in_flight.py` 并运行 `python3 queue_in_flight.py`。主进程只放入一条任务。工作进程取到它后设置 `claimed`，再等待 `release`。主进程收到领取信号后，先观察结果队列，再放行计算。

```python
import multiprocessing as mp
from queue import Empty


def compute(jobs, results, claimed, release):
    job_id, value = jobs.get(timeout=10)
    claimed.set()
    if not release.wait(timeout=10):
        raise TimeoutError('parent did not release this job')
    results.put((job_id, value**2))


def observe_in_flight():
    ctx = mp.get_context('spawn')
    jobs = ctx.Queue()
    results = ctx.Queue()
    claimed = ctx.Event()
    release = ctx.Event()
    worker = ctx.Process(target=compute, args=(jobs, results, claimed, release))
    worker.start()
    try:
        jobs.put(('A7', 7))
        if not claimed.wait(timeout=10):
            raise TimeoutError('worker did not claim the job')

        try:
            results.get_nowait()
        except Empty:
            print('任务已领取，结果尚未提交')
        else:
            raise AssertionError('worker published a result before release')

        release.set()
        assert results.get(timeout=10) == ('A7', 49)
    finally:
        release.set()
        worker.join(timeout=2)
        if worker.is_alive():
            worker.terminate()
            worker.join()
        jobs.close()
        results.close()
        jobs.join_thread()
        results.join_thread()

    if worker.exitcode != 0:
        raise RuntimeError(f'worker exit code: {worker.exitcode}')
    print('任务 A7 已完成，工作进程已退出')


if __name__ == '__main__':
    observe_in_flight()
```

唯一任务已被领取，此时没有新的生产者向任务队列写入，因而待办确实为空。通常运行中则不能靠 `Queue.empty()` 的瞬时返回值来证明任何任务已完成。例中结果的任务 ID 和工作进程退出码分别回答「哪项计算完成」与「执行单元怎样退出」。 [Python · multiprocessing.Queue](https://docs.python.org/3.10/library/multiprocessing.html#multiprocessing.Queue)

## 综合练习 · 子进程退出却没有结果

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-89d91b46cc-1/#%E5%A4%9A%E6%A0%B8%E8%B4%A8%E6%95%B0%E6%A3%80%E6%9F%A5%E7%9A%84%E4%BB%A3%E7%A0%81">多核质数检查</a>

如果只安排一个子进程做一次计算，可以用单向管道回传一个小结果。下面分别运行正常路径和发结果前退出的路径。把代码保存成 `worker_exit.py`，在终端运行 `python3 worker_exit.py`。

```python
import multiprocessing as mp


def compute_square(sender, value, *, fail):
    with sender:
        if fail:
            raise SystemExit(7)
        sender.send(value ** 2)


def run_job(value, *, fail):
    context = mp.get_context("spawn")
    receiver, sender = context.Pipe(duplex=False)
    with receiver, sender:
        worker = context.Process(
            target=compute_square, args=(sender, value), kwargs={"fail": fail}
        )
        worker.start()
        try:
            sender.close()
            if not receiver.poll(5):
                raise TimeoutError("waiting for worker output")
            try:
                result = receiver.recv()
            except EOFError:
                result = None

            worker.join(timeout=5)
            if worker.is_alive():
                raise TimeoutError("waiting for worker exit")
            return result, worker.exitcode
        finally:
            if worker.is_alive():
                worker.terminate()
                worker.join()
            worker.close()


if __name__ == "__main__":
    assert run_job(7, fail=False) == (49, 0)
    assert run_job(7, fail=True) == (None, 7)
```

父进程在启动后关闭自己持有的发送端。否则只要它还保留一个发送端，子进程退出后，接收端就未必能观察到 EOF。成功时 `recv()` 得到计算结果。失败时 `poll()` 也可能因连接关闭而就绪，随后的 `recv()` 才报告 EOF。最后用 `join()` 和 `exitcode` 检查进程退出状态。本例用 `None` 表示管道没收到业务结果，因为平方结果一定是整数。[Python 3.10 · Pipe 和 Connection](https://docs.python.org/3.10/library/multiprocessing.html#multiprocessing.Pipe)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-d73907bbc2-1/">函数概念</a>
