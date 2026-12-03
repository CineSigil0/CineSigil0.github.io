---
title: 第 19 章 Python 中的并发模型
date: '2026-12-01 08:22:00'
description: Python 学习笔记，第 19 章 Python 中的并发模型。
cover: /images/covers/fluent-89d91b46cc-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: fb0d3506b4cc4bd8
obsidian_day: '2026-12-01'
obsidian_order: 23
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>卡拉卡拉（第一世代）</li><li>嘎啦嘎啦（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0e5cc75362-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e1c7f53d78-1/">下一章</a>

## 并发术语与执行模型

### 本章重点线索

- 从并发和并行的区别出发，想清楚是谁在调度、执行单元共享什么，又怎样结束。
- 用同一个终端转轮比较线程、进程和协程。把 `await asyncio.sleep(3)` 换成 `time.sleep(3)`，观察谁失去了执行机会。
- 用一次质数检查辨别 CPU 密集型工作与 I/O 等待。用同一批输入比较顺序与多进程结果。
- 从任务队列、结果队列与退出消息搭建工作进程，追踪竞态条件和任务归属。
- 把本机的工作分发思路迁移到 Web 应用、工作进程与分布式任务队列。

> 并发关乎怎样同时应对多件事。并行关乎怎样在同一时刻做多件事。两者概念不同，却彼此相关。一个讲组织结构，一个讲实际执行。并发给出组织解法的方式，即使问题未必能并行求解，仍然可以这样组织。<br>
> ——Go 语言共同发明者 Rob Pike，《Concurrency Is Not Parallelism》第 8 张幻灯片

本章讨论如何让 Python 同时应对很多事情。这可能涉及并发编程，也可能涉及并行编程。连经常使用这些术语的学者，对两者的用法也有分歧。本章沿用章首 Rob Pike 的非正式定义。有些论文和书名说的是并行计算，正文主要讨论的却是如何组织并发工作。

按 Pike 的说法，并行是并发的一种特殊情形。并行执行的系统也在处理多项并发工作。许多并发系统靠交替执行推进任务。21 世纪初，运行 GNU/Linux 的单核机器已经能够同时管理上百个进程。一台四核笔记本平时也能同时运行两百多个进程。如果要让两百项各占一核的计算真正在同一时刻执行，就需要两百个核心。实际运行中，操作系统为数百个进程安排机会，即使四核 CPU 一次只能执行其中少数几个。

阅读本章无需预先学过并发或并行编程。先用一段概念介绍建立共同词汇，再通过简单例子比较 `threading`、`multiprocessing` 和 `asyncio`。最后约三成篇幅概览第三方工具、库、应用服务器和分布式任务队列，了解怎样提高 Python 应用的性能和扩展能力。本笔记主要讲语言核心特性，这些工具只能先介绍到这个层次。作者在第二版也把它们纳入进来，因为标准库只是 Python 并发和并行生态的一部分。他举出 YouTube、Dropbox、Instagram 和 Reddit，说明一些网站在起步阶段把 Python 作为主要语言，后来也做到了很大的规模。

脚注 2 中，作者回忆曾和巴西计算机科学先驱 Imre Simon 一起学习和工作。Simon 常批评两种容易让讨论失去精度的做法。一种是用不同的词说同一件事，另一种是拿同一个词表示不同的事物。Imre Simon（1943–2009）对自动机理论作出奠基性贡献，也是热带数学的开创者之一，也倡导自由软件和自由文化。

### 本章有哪些新增内容

本章是第二版新增章节。终端转轮来自第一版的异步编程章，这里改进后用于并列展示线程、进程和原生协程。其余内容大多是新写的，少量段落来自原先讨论 `concurrent.futures` 与 `asyncio` 的章节。「多核世界里的 Python」没有代码示例，目的是列出值得继续研究的工具，帮助你看到标准库之外的高性能并发与并行方案。

### 总体图景

并发编程有许多难点。作者从最基本的一个问题出发。启动一个线程或进程并不难，可启动以后，怎样持续知道它们的进展？这一节来自原书脚注 3 中 Bruce Eckel 的建议。他写过 Kotlin、Scala、Java 和 C++ 方面的书。

普通函数调用期间，调用方等着它返回，也能在调用点取结果或用 `try/except` 捕获异常。启动线程或进程后，创建者通常会继续执行。若需要知道何时完成、拿到结果或报告错误，要安排通信和生命周期管理，例如让工作单元把状态发回消息队列。启动有成本，持续等待并接收任务的一组工作单元可以把成本摊到多项工作上。还要决定谁发停止信号、怎样等待在途任务，以及怎样避免半写入的数据和仍打开的文件。

创建协程对象的开销通常较小。直接等待协程可以取得返回值，并在等待点接住异常。很多协程由异步框架启动，追踪它们的难度有时会和追踪线程或进程相近。取消意味着向任务发出请求，任务要在自己的清理路径上响应。接下来的实验还会看到，协程与启用 GIL 的 Python 线程并不适合直接承担本章这类纯 Python 的 CPU 密集型计算。长时间占据事件循环线程，会让其他任务也失去调度机会。因此，并发编程需要专门的概念和代码组织方式。

### 一些术语

本章和接下来的两章会反复用到下面这些词。这里说「并发处理」涵盖任务成功结束和失败退出。重点是调度器能在待处理的任务之间安排执行机会。原书也用「多任务处理」描述这种能力。

| 术语 | 含义 |
| --- | --- |
| 并发 | 组织多项待处理任务，让各项能够推进。执行可能交替，也可能部分时间并行 |
| 并行 | 多项计算在同一时间实际执行，可使用多核、GPU 或集群 |
| 执行单元 | 泛指能够独立推进的工作，如进程、线程、任务驱动下的协程。各有执行状态，协程可以共享一个线程 |
| 进程 | 正在运行的程序实例，通常有独立的虚拟地址空间与系统资源。通过管道、套接字等传消息时，需约定如何把数据编码为字节 |
| 线程 | 进程内的执行流。同进程线程共享地址空间，但各有调用栈，操作系统可抢占调度 |
| 协程 | 可暂停并在以后恢复的执行单元。原生协程由 `async def` 定义，事件循环在可暂停点切换任务 |
| 队列 | 用于传递任务、结果或控制消息，通常按先进先出取出。标准库分别提供线程、进程和异步版本 |
| 锁 | 协调对共享资源访问的同步对象。参与者需遵守同一加锁规则 |
| 争用 | 多个执行单元同时需求有限资源，例如锁、处理器时间或存储带宽 |

进程可以启动子进程。父进程与各个子进程通常有独立的虚拟地址空间。用管道、套接字或映射文件传递数据时，通道运送的是字节。要交接一个普通 Python 对象，通常得先把它编码成字节，在另一边重新构造。这有额外成本，而且有些对象没有合适的序列化方式。操作系统可以暂停一个进程并给其他进程安排执行机会。理论上，单个进程卡住也不会使整台机器停止调度。

一个进程始于主线程，可以再通过操作系统接口创建其他线程。共享内存让线程能直接访问同一份活着的 Python 对象。两个线程同时修改同一数据结构时，要处理更新交错可能破坏数据一致性的问题。线程也由操作系统抢占调度。相同任务下，一个线程通常比整个进程占用更少资源。

第 17 章介绍过用生成器实现的经典协程。原生协程由 `async def` 定义，第 21 章会进一步介绍。Python 协程通常在一个事件循环线程上交替推进。经典协程通过 `yield` 交回执行机会，原生协程可以在 `await` 确实暂停时交回执行机会。框架除了提供事件循环，也提供与它配合的非阻塞 I/O。以 `asyncio`、Curio 和 Trio 为例。一个任务若用阻塞代码长时间占住事件循环线程，同一循环上的其他任务都要等它释放控制权。相同任务下，协程通常又比线程轻量，实际开销取决于运行时和工作负载。

补充一点，进程也能通过 `multiprocessing.shared_memory` 显式映射共同的字节缓冲区。更新共享数据时，参与者需要遵循同一把锁的获取与释放规则。常见的互斥锁（mutex）用来限制同一时刻进入临界区的参与者。锁和队列的实现都取决于使用的并发模型。队列除传数据外，也可传错误码和停止信号。`queue` 与 `asyncio` 还提供后进先出队列 `LifoQueue` 和优先队列 `PriorityQueue`。多个执行单元也可能争用存储或 CPU 时间。做密集计算的单元争用 CPU 时，需要等调度器分配执行时间。

#### 进程、线程与 Python 的全局解释器锁

下面以原书实验用的、启用 GIL 的 CPython 为背景。

1. `multiprocessing` 和 `concurrent.futures` 可以启动 Python 子进程，`subprocess` 主要用于启动外部程序。
2. 进程启动后有一个主线程，应用可用 `threading` 或执行器增加线程。
3. GIL 保护引用计数等解释器内部状态。同一个受 GIL 保护的解释器，一次只有一个线程能执行 Python 字节码。
4. `sys.getswitchinterval()` 可查看切换间隔，`sys.setswitchinterval(s)` 可修改。CPython 3.10 的通常默认值是 0.005 秒，这是切换的目标间隔。实际切换点还受当前指令与操作系统调度影响。
5. 使用 Python/C API 的扩展可在执行合适的操作时主动释放 GIL。
6. 许多阻塞 I/O 调用及 `time.sleep()` 会释放 GIL，`zlib`、`bz2` 的压缩解压和一些 NumPy、SciPy 运算也能在部分工作期间释放它。系统调用是对操作系统内核服务的请求，是否释放 GIL 取决于调用处的实现。
7. 本机扩展可以创建直接执行本机代码的线程。它们可以在遵守数据所有权和同步要求的前提下访问 `bytearray`、`array.array` 或 NumPy 数组等暴露的缓冲区。访问 Python 对象本身仍需遵照解释器协议。
8. 网络任务经常在等待，线程可以把彼此的等待时间重叠起来。
9. 纯 Python 计算线程如果频繁争抢同一个 GIL，通常很难得到多核加速，还要支付调度成本。
10. 多个 Python 进程各自执行，可以把足够重且独立的计算分给不同核心。实际收益还取决于任务划分和通信开销。

脚注 5 中提到的系统调用，是用户态程序向操作系统内核请求服务的入口，例如 I/O、计时器和锁。脚注 6 里，作者把 `zlib` 与 `bz2` 的例子归于 Antoine Pitrou 在 `python-dev` 的讨论。Pitrou 也参与了 Python 3.2 的 GIL 时间片实现。原书脚注 7 指向 David Beazley 的《Generators: The Final Frontier》第 106 张幻灯片。他打趣说，Python 线程很擅长什么也不做。这里的等待让其他线程可以推进。

原书引用了 `threading` 文档「Thread Objects」一节的最后一段。文档强调，启用 GIL 的 CPython 中，即使有多个核心，同一个解释器一次也只有一个线程执行 Python 代码。一些为性能设计的库可以在本机代码中绕开这一限制。若希望纯 Python 计算利用多个核心，可用 `multiprocessing` 或 `ProcessPoolExecutor`。对于经常等待 I/O 的任务，线程仍然合适。 [Python 3.10 · threading](https://docs.python.org/3.10/library/threading.html#thread-objects)

文档称这是 CPython 实现细节，因为 Python 语言本身没有规定 GIL。以 2021 年 6 月的情况作对照。当时书中提到，Jython 和 IronPython 没有 GIL，仍主要跟进 Python 2.7。PyPy 当时的 2.7 和 3.7 版本则有 GIL。这些版本号用于理解原书写作时的背景。

同一个事件循环里的协程通常与事件循环共享一个线程。它们在这个线程上的切换取决于何时交回执行权。异步程序也可以用多线程。常见做法是让一个线程运行事件循环及其协程，将特定工作交给其他线程。第 21 章的「把任务委托给执行器」会展示这种安排。


<aside class="fluent-callout" data-kind="note"><strong>Python 版本补注</strong>

CPython 从 3.13 开始提供可选自由线程构建，3.14 将这一构建转为正式支持，默认构建仍启用 GIL。某些扩展可使自由线程解释器在运行时重新启用 GIL。本章实验和输出以 CPython 3.10 为准。 [Python 自由线程文档](https://docs.python.org/3.14/howto/free-threading-python.html) · [PEP 779](https://peps.python.org/pep-0779/)

</aside>


## 运行线程与判断 GIL 影响

### 并发版 Hello World

在一次怎样避开 GIL 的讨论里，Python 贡献者 Michele Simionato 发了一个很短的多进程程序。作者把它看作并发版的 Hello World。作者借英语里「一边走路一边嚼口香糖」的说法，形容程序能一边等待，一边继续做点别的事。原书基于这个程序写了线程、进程和 `asyncio` 三个版本，先看线程版。

#### 线程版转轮

示例启动一个会阻塞三秒的操作，同时在终端更新字符，提示程序仍在工作。转轮依次把 `\|/-` 中的字符写到同一位置。慢操作完成后，清空转轮所在行并显示 `Answer: 42`。原书脚注 9 提到，Unicode 的盲文点阵字符也适合做这种动画。这里选 ASCII 字符是为了让示例保持简单。

<img src="/images/fluent-python/aeac12846f2fa37e.webp" alt="图19-1 线程和协程的终端转轮">

*图 19-1 · `spinner_thread.py` 和 `spinner_async.py` 的输出相近。两者都会显示转轮对象的表示和 `Answer: 42`。截图时异步版本还在运行，正在显示 `/ thinking!`。三秒的慢操作结束后，答案会取代这一行。对象的地址、路径和任务名随运行环境变化。*

先读线程版。示例 19-1 给出运行转轮的 `spin()` 和模拟慢操作的 `slow()`，示例 19-2 再展示如何调用和协调它们。

**示例 19-1 · spinner_thread.py 的 spin 和 slow**

```python
import itertools
import time
from threading import Thread, Event

def spin(msg: str, done: Event) -> None:
    for char in itertools.cycle(r'\|/-'):
        status = f'\r{char} {msg}'
        print(status, end='', flush=True)
        if done.wait(.1):
            break
    blanks = ' ' * len(status)
    print(f'\r{blanks}\r', end='')

def slow() -> int:
    time.sleep(3)
    return 42
```

`spin()` 在单独的线程里运行。`itertools.cycle()` 每次给出一个字符，把四个字符用完后再从头来过。每帧开头的回车控制字符 `\r` 将光标移到本行起点。`end=''` 让 `print()` 留在这一行，`flush=True` 让输出立即刷新。转轮停下时，先用与旧内容等长的空格覆盖一遍，再把光标移回行首。

`slow()` 由主线程调用。可以把它想成一次等待网络回复的慢 API 调用。`time.sleep(3)` 暂停的是调用它的线程，在等待期间释放 GIL，所以第二个线程可以继续绘制转轮。`spin()` 与 `slow()` 由此并发执行。

Python 的 `threading` API 没有供调用者从外部强行终止线程的操作。本例在主线程与转轮线程之间共享一个 `threading.Event`。它的内部布尔标志初始为 `False`。另一个线程调用 `set()` 后，标志变成 `True`，正在等待的 `wait()` 返回 `True`。如果设置了等待上限，超时会返回 `False`。转轮用 `wait(.1)` 每约 0.1 秒查看一次，正常播放速度约为每秒十帧。缩短等待上限可以加快转轮，收到停止信号则立即退出循环。 [Python 3.10 · Event](https://docs.python.org/3.10/library/threading.html#threading.Event)

**示例 19-2 · spinner_thread.py 的 supervisor 和 main**

```python
def supervisor() -> int:
    done = Event()
    spinner = Thread(target=spin, args=('thinking!', done))
    print(f'spinner object: {spinner}')
    spinner.start()
    result = slow()
    done.set()

    spinner.join()
    return result

def main() -> None:
    result = supervisor()
    print(f'Answer: {result}')

if __name__ == '__main__':
    main()
```

把示例 19-1 和 19-2 按顺序保存到 `spinner_thread.py`。`Thread` 的 `target` 接收函数，`args` 接收它的位置实参元组。仅创建 `Thread` 对象时，线程还没有开始。原书在此打印 `<Thread(Thread-1, initial)>`，`initial` 表示尚未启动，线程名随版本和运行顺序变化。

`start()` 启动转轮，主线程随即调用 `slow()` 并保存返回值。`done.set()` 唤醒等待中的转轮，让它跳出循环并清屏。`join()` 等转轮线程真正结束，`supervisor()` 再把结果交给 `main()` 打印。作者把两个函数分开，是为了和后面的异步版结构一致。实际包装器可把置位及等待放进 `finally`，使 `slow()` 抛出异常时也能收尾。

#### 进程版转轮

`multiprocessing` 把转轮放进单独的 Python 子进程。在启用 GIL 的 CPython 中，父子进程各有自己的 GIL。只要调度器安排，多个进程就可以利用不同的核心。后面的自制进程池会展示这种安排对计算的影响。这里只是用转轮比较 API，两种方案的终端表现基本一致。进程版的基础 API 模仿 `threading`，所以这个简单例子只需改动少数位置。

**示例 19-3 · spinner_proc.py 中替换的部分**

```python
import itertools
import time
from multiprocessing import Process, Event
from multiprocessing import synchronize

def spin(msg: str, done: synchronize.Event) -> None:
    ...  # 函数体及 slow() 同示例 19-1

def supervisor() -> int:
    done = Event()
    spinner = Process(target=spin,
                      args=('thinking!', done))
    print(f'spinner object: {spinner}')
    spinner.start()
    result = slow()
    done.set()
    spinner.join()
    return result

# main() 同示例 19-2
```

复制线程版本成为 `spinner_proc.py`，替换导入、`spin()` 的签名和 `supervisor()`，保留其余函数与主入口。类型标注暴露了两套 API 的一个差异。`threading.Event` 是类，`multiprocessing.Event()` 这个入口是工厂，返回 `multiprocessing.synchronize.Event` 的实例。所以示例引入 `synchronize` 来写标注。`Process` 的基本调用与 `Thread` 相近，先配置 `target` 和 `args`，再 `start()` 和 `join()`。原书输出为 `<Process name='Process-1' parent=14868 initial>`，其中 `14868` 是运行脚本的父进程 ID。 [Python · multiprocessing](https://docs.python.org/3.10/library/multiprocessing.html)

两套 API 的底层实现差别很大，`multiprocessing` 也有更广的接口来应对进程隔离。常见启动方式中，`spawn` 会启动新的解释器，`fork` 则从当前进程派生。进程间用队列传普通 Python 对象时，通常要先序列化，再在另一侧重新构造，这会增加开销。本例在启动后主要传递的是「该停了」的事件状态，由底层操作系统信号量支持。脚注 10 将信号量描述为构建同步机制的基础，并指向第 21 章使用 `asyncio.Semaphore` 的例子。

Python 3.8 起还可以共享原始字节或使用 `ShareableList`。这种可变序列的长度固定，支持规定范围内的整数、浮点数、布尔值、`None`，以及放得进各自存储槽位的字符串和字节串。原书用每项约 10 MB 来描述字符串和字节项的上限，实际可放大小还取决于槽位容量。任意 Python 类实例仍需另行约定传输或共享方式。 [Python 3.10 · ShareableList](https://docs.python.org/3.10/library/multiprocessing.shared_memory.html#multiprocessing.shared_memory.ShareableList)

#### 协程版转轮

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0475968bf4-1/">实操 · 阻塞和取消</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-9a19705877-1/">先修 · 经典协程</a>

操作系统为进程和线程分配 CPU 时间。协程版则在应用里运行事件循环。循环推进已经就绪的任务，也监视任务发起的 I/O。当对应事件就绪时，循环再安排等待它的任务继续。事件循环、库提供的协程以及用户写的协程，通常都在同一个线程上执行。因此一个任务若迟迟不暂停，循环就没有机会推进其他任务。第 21 章会深入异步编程。这里先从 `main()` 看程序怎样进入循环，再看 `supervisor()` 怎样摆放各项工作。

**示例 19-4 · spinner_async.py 的 main 和 supervisor**

```python
def main() -> None:
    result = asyncio.run(supervisor())
    print(f'Answer: {result}')

async def supervisor() -> int:
    spinner = asyncio.create_task(spin('thinking!'))
    print(f'spinner object: {spinner}')
    result = await slow()
    spinner.cancel()
    return result

if __name__ == '__main__':
    main()
```

`main()` 是这份程序中唯一普通函数，其余都用 `async def` 定义。`supervisor()` 打印的任务表示类似 `<Task pending name='Task-2' coro=<spin() running at /path/to/spinner_async.py:11>>`。`pending` 说明任务还没完成。协程里面的路径和行号对应本机文件。

| 调用方式 | 作用 |
| --- | --- |
| `asyncio.run(coro())` | 从普通函数启动并管理事件循环。调用方等入口协程完成，取得它的返回值。这里的入口是 `supervisor()`。 |
| `asyncio.create_task(coro())` | 按此例的默认调度，把另一个协程登记为任务，调用点立即取得能查询状态或请求取消的 `Task`。当前任务不会因为这一行暂停。 |
| `await coro()` | 在当前任务中把控制交给被等待的协程。这个 `await` 的值来自被等协程的返回值。只有遇到尚未就绪的等待，才会把执行机会交回事件循环。 |

只写 `coro()` 会立即得到协程对象，函数体要等到被驱动时才运行。这个程序用 `create_task()` 安排 `spin()`，用 `await slow()` 得到答案，再用 `spinner.cancel()` 发出取消请求。只要转轮已启动并在等待，它下次被推进时就有机会收到 `CancelledError`。 [Python · Coroutine 与 Task](https://docs.python.org/3.10/library/asyncio-task.html)

**示例 19-5 · spinner_async.py 的 spin 和 slow**

```python
import asyncio
import itertools

async def spin(msg: str) -> None:
    for char in itertools.cycle(r'\|/-'):
        status = f'\r{char} {msg}'
        print(status, flush=True, end='')
        try:
            await asyncio.sleep(.1)
        except asyncio.CancelledError:
            break
    blanks = ' ' * len(status)
    print(f'\r{blanks}\r', end='')

async def slow() -> int:
    await asyncio.sleep(3)
    return 42
```

把示例 19-5 放在 19-4 前面，保存成 `spinner_async.py`。`spin()` 的两次更新之间用 `await asyncio.sleep(.1)` 暂停，`slow()` 用 `await asyncio.sleep(3)` 等三秒。事件循环可在这两种等待期间推进别的任务。线程版通过共享 `Event` 传递慢操作完成的通知。这里由 `supervisor()` 请求取消，转轮在 `await` 处捕获 `CancelledError`、跳出循环并清屏。

这个脚本的总体收尾由 `asyncio.run()` 完成。实际代码若要确认已启动的任务完成清理，需要等待它结束。见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0475968bf4-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E7%AD%89%E5%BE%85%E5%8F%96%E6%B6%88%E5%90%8E%E7%9A%84%E6%B8%85%E7%90%86">取消后的清理实操</a>。

##### 实验 · 让转轮停止

**示例 19-6 · 把异步等待换成 time.sleep**

```python
import time


async def slow() -> int:
    time.sleep(3)
    return 42
```

导入 `time`，换入 19-6 的 `slow()` 并重新运行。先看到转轮任务的表示，显示 `pending`。终端随后约三秒没有动画，最后打印 `Answer: 42` 并退出。这个对照适合亲自运行一次，以便看见阻塞同一个线程会造成什么。

**示例 19-7 · spinner_async_experiment.py 的 supervisor 和 slow**

```python
async def slow() -> int:
    time.sleep(3)
    return 42

async def supervisor() -> int:
    spinner = asyncio.create_task(spin('thinking!'))
    print(f'spinner object: {spinner}')
    result = await slow()
    spinner.cancel()
    return result
```

调用 `await slow()` 时，`slow()` 在当前任务中开始。它马上调用同步的 `time.sleep()`，占住事件循环线程。操作系统仍能调度别的进程或线程。这个例子里的事件循环需要等到睡眠返回才有机会继续。此时 `supervisor()` 先取消了仍处于 `pending` 状态的转轮任务，控制流没有进入 `spin()` 的函数体。改用 `await asyncio.sleep()` 等待计时器，事件循环便有机会调度转轮。


<aside class="fluent-callout" data-kind="warning"><strong>在事件循环里等待计时器</strong>

`time.sleep()` 会让事件循环所在的线程一起等待。在 `asyncio` 的协程中，若只需要等一段时间，就用 `await asyncio.sleep(delay)`，让循环有机会推进其他任务。

</aside>


<img src="/images/fluent-python/8f310d9d82e843f0.webp" alt="学习补图19-A await 与事件循环">

*学习补图 19-A · 下方思路也适用于异步定时器。等待结果尚未就绪时任务才暂停；如果结果已经就绪，`await` 可能立即继续。*


<aside class="fluent-callout" data-kind="note"><strong>greenlet 与 gevent</strong>

`greenlet` 长期用于支持轻量的合作式调度。它无需在每次切换处使用 `await` 或 `yield`，因此容易接入一部分既有的顺序代码。原书举例说，SQLAlchemy 1.4 的 ORM 在内部用 greenlet 实现与 `asyncio` 兼容的新异步接口。脚注 11 感谢审阅者 Caleb Hattingh 和 Jürgen Gmach 提醒作者补充这两个项目。

`gevent` 可以在运行时替换标准库的部分套接字接口。这样一来，仍采用同步调用写法的网络代码可以在等待 I/O 时协作切换。原书举出 Gunicorn，也提到采用这种方式改造数据库驱动等代码。选择兼容层时，应确认调用链实际使用了它能调度的 I/O。

</aside>


#### 对照两个 supervisor

**示例 19-8 · 线程版 supervisor**

```python
def supervisor() -> int:
    done = Event()
    spinner = Thread(target=spin,
                     args=('thinking!', done))
    print('spinner object:', spinner)
    spinner.start()
    result = slow()
    done.set()
    spinner.join()
    return result
```

**示例 19-9 · 异步版 supervisor**

```python
async def supervisor() -> int:
    spinner = asyncio.create_task(spin('thinking!'))
    print('spinner object:', spinner)
    result = await slow()
    spinner.cancel()
    return result
```

| 比较点 | 线程 | 协程任务 |
| --- | --- | --- |
| 启动 | 建立 `Thread`，再调用 `start()` | `create_task()` 登记任务 |
| 执行对象 | 可调用对象 | 协程对象 |
| 调度 | 由操作系统抢占调度 | 在同一循环中合作切换 |
| 停止 | 发送 `Event` 等信号，由工作代码检查 | `cancel()` 发出取消请求，任务响应后结束 |
| 等待结束 | `join()` | `await task`，可获得结果或错误 |

两个版本的行数相近，核心都在 `supervisor()`。每个 `Task` 驱动一个协程对象，可以和驱动普通可调用对象的 `Thread` 对照。在异步版里，`main()` 要先用 `asyncio.run()` 进入事件循环，`supervisor()` 才能在运行中的循环内调用 `create_task()`。在线程版里，`supervisor()` 直接调用普通函数 `slow()`。异步版用 `await` 驱动它的协程对象。

线程可被操作系统抢占。若共享数据更新需要好几个步骤，要用同步规则保护临界区，避免另一线程读到中间状态。单一事件循环在任务挂起时可以推进其他任务。同一线程上的一段连续代码通常不会被其他协程插入执行，但跨越 `await` 的多步操作仍可能看到别的任务更改了状态。任务可在首次运行前被取消。已启动的任务则可在暂停点响应 `CancelledError` 并执行清理。

刚才的 `time.sleep()` 只是等待。下一节把等待换成一项真正占用 CPU 的计算，再观察 GIL 和事件循环各自受到什么影响。

### GIL 的实际影响

在线程版示例 19-1 中，可以把 `slow()` 的 `time.sleep(3)` 换成 HTTP 请求。如果所调用的网络库在等网络回复时释放 GIL，转轮线程就能照常运行。异步版也可以把 `asyncio.sleep(3)` 换成 `await` 一个异步网络请求。只要库的协程在等待网络时交回控制权，事件循环就能继续推进转轮。

接下来把等待换成真正占用 CPU 的任务。示例 19-10 检查整数是不是质数，返回 `True` 或 `False`。用同一个函数分别替换三个版本里的慢操作，就能观察计算对调度的影响。

**示例 19-10 · primes.py 中的质数判断**

```python
import math


def is_prime(n: int) -> bool:
    if n < 2:
        return False
    if n == 2:
        return True
    if n % 2 == 0:
        return False

    root = math.isqrt(n)
    for i in range(3, root + 1, 2):
        if n % i == 0:
            return False
    return True
```

`math.isqrt(n)` 给出平方根向下取整的整数。若一个合数有非平凡因子，至少一个因子不会超过平方根。排除偶数后只枚举奇数因子。示例借用了 `ProcessPoolExecutor` 文档里的质数检查思路。作者在一台 2018 年的 15 英寸 MacBook Pro 上验证 `5_000_111_000_222_021` 是质数，约用 3.3 秒。该机配备六核、主频 2.2 GHz 的 Intel Core i7。

#### 小测验

令 `n = 5_000_111_000_222_021`。先想一想下面三个改动分别会怎样影响转轮，再复制脚本运行验证。作者说，其中有一问连他最初也答错了。

1. 在 `spinner_proc.py` 中，把 `time.sleep(3)` 换成 `is_prime(n)`。
2. 在 `spinner_thread.py` 中，把 `time.sleep(3)` 换成 `is_prime(n)`。
3. 在 `spinner_async.py` 中，把 `await asyncio.sleep(3)` 换成 `is_prime(n)`。


<details class="fluent-callout" data-kind="solution"><summary>查看原书答案</summary>

1. 进程版会动。转轮和检查在不同进程，可由操作系统独立调度。
2. 线程版通常也会动。虽然两个 Python 线程共享 GIL，转轮只需偶尔取得运行机会。它更新一帧后又等待。这个性质不足以让两份长期计算一起加速。
3. 默认调度下的协程版不会动。同步计算期间，当前任务没有把循环交回去。计算结束后，`supervisor()` 先取消转轮。

</details>


进程版依赖现代操作系统的抢占式调度。原书脚注 13 回忆，在 Windows NT 和 Mac OS X 出现之前，一些个人电脑系统仍采用合作式多任务。程序一直不交出执行机会时，用户有时只能重启机器。

作者最初预计线程版会停住，后来发现高估了 GIL 在这个例子里的影响。启用 GIL 的 CPython 会按切换间隔给其他线程争取执行机会，书中默认间隔约 5 毫秒。转轮一旦运行，只需输出一帧，然后又在 `done.wait()` 中阻塞并释放 GIL。这种负载下，主线程仍能用掉大部分执行时间。如果多个线程都长时间做纯 Python 计算，争用 GIL 和切换的成本就更容易体现。

在协程版，控制从 `supervisor()` 到 `slow()`，再到同步的 `is_prime()`。计算期间没有可暂停的等待点。等 `is_prime()` 返回，`slow()` 也返回，恢复执行的 `supervisor()` 会先取消转轮。转轮函数体一次都来不及执行，终端只会在计算结束后显示答案。

#### 用 sleep(0) 短暂让出控制

**示例 19-11 · 让质数检查偶尔让出事件循环**

```python
import asyncio
import math


async def is_prime(n):
    if n < 2:
        return False
    if n == 2:
        return True
    if n % 2 == 0:
        return False

    root = math.isqrt(n)
    for i in range(3, root + 1, 2):
        if n % i == 0:
            return False
        if i % 100_000 == 1:
            await asyncio.sleep(0)
    return True
```

把 `is_prime()` 改成协程，在循环里偶尔执行 `await asyncio.sleep(0)`，转轮就有机会刷新。候选因子的步长是 2，对应每经过约 100,000 的数值跨度就让出一次，也就是每约 50,000 次迭代。原书旁注给的是 50,000 次，随后正文把数值跨度写成了迭代次数。以示例里的循环条件为准。

让出执行权还要支付取模和调度成本，剩余计算也继续占用同一个事件循环线程。原作者观察到转轮变得平滑了，但同一输入的耗时从约 3.3 秒增至 4.9 秒，接近增加一半。这种写法可暂时改善响应。更长的 CPU 密集任务可以交给其他进程。第 21 章会用 `loop.run_in_executor()` 展示一种做法，本章后面也会介绍独立的任务队列。 [Python 3.10 · asyncio.sleep](https://docs.python.org/3.10/library/asyncio-task.html#asyncio.sleep)

## 进程池与多核执行

### 自己实现一个进程池

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-aa1a6ae04a-1/">实操 · 启动、收集结果与退出</a>

前面每次只有一项 CPU 密集计算。现在要同时安排多项任务，用队列分发输入并收集结果。第 20 章的 `ProcessPoolExecutor` 会把队列协调封装在标准库接口里。这里先自己搭一次，看看工作进程怎样接到任务、交回结果和结束。

给 20 个整数做质数检查，范围从 2 到 `10**16 - 1`，最大的数超过 `2**53`。数据包含大、小质数，以及有大、小质因子的合数。先运行顺序版建立参照，再让多个进程消费同一份任务列表。

#### 顺序版

将示例 19-10 和下列输入放进 `primes.py`，将示例 19-12 放进同目录的 `sequential.py`。把 19-13、19-14 按顺序拼成 `procs.py`。原书仓库也提供三个完整文件。 [原书 primes 示例目录](https://github.com/fluentpython/example-code-2e/tree/master/19-concurrency/primes)

```python
NUMBERS = [
    2,
    142702110479723,
    299593572317531,
    3333333333333301,
    3333333333333333,
    3333335652092209,
    4444444444444423,
    4444444444444444,
    4444444488888889,
    5555553133149889,
    5555555555555503,
    5555555555555555,
    6666666666666666,
    6666666666666719,
    6666667141414921,
    7777777536340681,
    7777777777777753,
    7777777777777777,
    9999999999999917,
    9999999999999999,
]
```

**示例 19-12 · sequential.py 的顺序质数检查**

```python
#!/usr/bin/env python3

"""
sequential.py: baseline for comparing sequential, multiprocessing,
and threading code for CPU-intensive work.
"""

from time import perf_counter
from typing import NamedTuple

from primes import is_prime, NUMBERS

class Result(NamedTuple):
    prime: bool
    elapsed: float

def check(n: int) -> Result:
    t0 = perf_counter()
    prime = is_prime(n)
    return Result(prime, perf_counter() - t0)

def main() -> None:
    print(f'Checking {len(NUMBERS)} numbers sequentially:')
    t0 = perf_counter()
    for n in NUMBERS:
        prime, elapsed = check(n)
        label = 'P' if prime else ' '
        print(f'{n:16} {label} {elapsed:9.6f}s')

    elapsed = perf_counter() - t0
    print(f'Total time: {elapsed:.2f}s')

if __name__ == '__main__':
    main()
```

`check()` 用两次 `perf_counter()` 的差值得到单项耗时，和 `is_prime()` 的布尔结果一起封装成 `Result`。主循环按输入顺序调用 `check()` 并打印三列。第一列是输入，第二列在质数时标 `P`，合数留空，第三列是本次检查耗时。总耗时用包住整个循环的另两次读数计算，约等于各检查用时之和，还包含打印等开销。原书这一趟是 40.31 秒。


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 sequential.py</span>
<span class="terminal-output">Checking 20 numbers sequentially:</span>
<span class="terminal-output">               2 P  0.000001s</span>
<span class="terminal-output"> 142702110479723 P  0.568328s</span>
<span class="terminal-output"> 299593572317531 P  0.796773s</span>
<span class="terminal-output">3333333333333301 P  2.648625s</span>
<span class="terminal-output">3333333333333333    0.000007s</span>
<span class="terminal-output">3333335652092209    2.672323s</span>
<span class="terminal-output">4444444444444423 P  3.052667s</span>
<span class="terminal-output">4444444444444444    0.000001s</span>
<span class="terminal-output">4444444488888889    3.061083s</span>
<span class="terminal-output">5555553133149889    3.451833s</span>
<span class="terminal-output">5555555555555503 P  3.556867s</span>
<span class="terminal-output">5555555555555555    0.000007s</span>
<span class="terminal-output">6666666666666666    0.000001s</span>
<span class="terminal-output">6666666666666719 P  3.781064s</span>
<span class="terminal-output">6666667141414921    3.778166s</span>
<span class="terminal-output">7777777536340681    4.120069s</span>
<span class="terminal-output">7777777777777753 P  4.141530s</span>
<span class="terminal-output">7777777777777777    0.000007s</span>
<span class="terminal-output">9999999999999917 P  4.678164s</span>
<span class="terminal-output">9999999999999999    0.000007s</span>
<span class="terminal-output">Total time: 40.31s</span></code></pre>


#### 进程版方案

原书运行了 12 个工作进程，检查同一批 20 个数，总耗时约 9.58 秒，相比 40.31 秒约快 4.2 倍。结果先完成先报告，同一个输入在两种程序中的行号可能不同。


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 procs.py</span>
<span class="terminal-output">Checking 20 numbers with 12 processes:</span>
<span class="terminal-output">               2 P  0.000002s</span>
<span class="terminal-output">3333333333333333    0.000021s</span>
<span class="terminal-output">4444444444444444    0.000002s</span>
<span class="terminal-output">5555555555555555    0.000018s</span>
<span class="terminal-output">6666666666666666    0.000002s</span>
<span class="terminal-output"> 142702110479723 P  1.350982s</span>
<span class="terminal-output">7777777777777777    0.000009s</span>
<span class="terminal-output"> 299593572317531 P  1.981411s</span>
<span class="terminal-output">9999999999999999    0.000008s</span>
<span class="terminal-output">3333333333333301 P  6.328173s</span>
<span class="terminal-output">3333335652092209    6.419249s</span>
<span class="terminal-output">4444444488888889    7.051267s</span>
<span class="terminal-output">4444444444444423 P  7.122004s</span>
<span class="terminal-output">5555553133149889    7.412735s</span>
<span class="terminal-output">5555555555555503 P  7.603327s</span>
<span class="terminal-output">6666666666666719 P  7.934670s</span>
<span class="terminal-output">6666667141414921    8.017599s</span>
<span class="terminal-output">7777777536340681    8.339623s</span>
<span class="terminal-output">7777777777777753 P  8.388859s</span>
<span class="terminal-output">9999999999999917 P  8.117313s</span>
<span class="terminal-output">20 checks in 9.58s</span></code></pre>


两段终端记录的 20 条结果和历史用时取自原书。顺序版补了当前示例的标题与时间单位。运行本机实验时请以自己的时间、进程数和结果到达顺序为准。

#### 理解耗时

每一行的耗时对应那个数。检查 `7777777777777753` 耗时约 8.39 秒，期间其他工作进程也在处理各自的输入。把各行耗时相加会重复计算重叠的区间，所以本次总耗时远小于单项耗时之和。另一方面，启动进程和进程间通信都有开销。原作者看到 12 个工作进程带来约 4.2 倍加速，认为已有明显收益，也比他一开始预期的低。

未指定工作进程数时，脚本使用 `multiprocessing.cpu_count()`。作者的 Intel 笔记本实际有六个物理核，启用超线程后，操作系统报告 12 个逻辑 CPU。同核的两个线程共享部分硬件资源。若一个线程在等缓存未命中的数据，另一个线程可能继续做计算。这组质数检查主要做整数运算，两个逻辑线程的收益比两个独立物理核心小得多。应用可用的 CPU 数还会受环境限制。 [Python 3.10 · cpu_count](https://docs.python.org/3.10/library/multiprocessing.html#multiprocessing.cpu_count)

#### 多核质数检查的代码

**示例 19-13 · procs.py 的导入、类型与工作函数**

```python
import sys
from time import perf_counter
from typing import NamedTuple
from multiprocessing import Process, SimpleQueue, cpu_count
from multiprocessing import queues

from primes import is_prime, NUMBERS

class PrimeResult(NamedTuple):
    n: int
    prime: bool
    elapsed: float

JobQueue = queues.SimpleQueue[int]
ResultQueue = queues.SimpleQueue[PrimeResult]

def check(n: int) -> PrimeResult:
    t0 = perf_counter()
    res = is_prime(n)
    return PrimeResult(n, res, perf_counter() - t0)

def worker(jobs: JobQueue, results: ResultQueue) -> None:
    while n := jobs.get():
        results.put(check(n))
    results.put(PrimeResult(0, False, 0.0))

def start_jobs(
    procs: int, jobs: JobQueue, results: ResultQueue
) -> None:
    for n in NUMBERS:
        jobs.put(n)
    for _ in range(procs):
        proc = Process(target=worker, args=(jobs, results))
        proc.start()
        jobs.put(0)
```

进程库负责调用 `worker()`，父进程没有一个普通函数的调用点可用来接收返回值。因此 `jobs` 队列接收要检查的整数，`results` 队列交回 `PrimeResult`。结果除了保存布尔值和计时，还保留原输入。这样结果乱序到达时，父进程仍知道每条报告对应哪个数。

`start_jobs()` 先把所有输入放进 `jobs`，再按 `procs` 创建并启动工作进程。它为每启动一个进程放一个 `0`。每个 `worker()` 在自己的进程中循环，`jobs.get()` 阻塞等待下一项。取到正整数就调用 `check()`，将结果送入 `results`。取到 `0` 时，`while` 循环结束。该工作进程再发送 `PrimeResult(0, False, 0.0)`，通知主进程自己已完成任务。

`multiprocessing.SimpleQueue()` 是上下文对象上绑定的工厂方法。创建队列调用它，写 `JobQueue`、`ResultQueue` 之类的类型别名则使用 `multiprocessing.queues.SimpleQueue` 类。原书写这个队列从 3.9 起提供，但在 CPython 3.8 的源码中已经可以找到。3.9 加入的是该队列的 `close()` 方法。 [CPython 3.8 源码](https://github.com/python/cpython/blob/v3.8.0/Lib/multiprocessing/context.py) · [Python 3.10 文档](https://docs.python.org/3.10/library/multiprocessing.html#multiprocessing.SimpleQueue)


<aside class="fluent-callout" data-kind="tip"><strong>循环、哨兵值与退出消息</strong>

哨兵值必须与公开数据区分。本例输入都是正整数，因此 `0` 可用作终止信号。若 `0` 也能作为业务数据，可以选 `None` 或带消息类型的结构。普通 `object()` 逐进程反序列化后会成为另一对象，跨进程不能用它的身份辨认消息。Python 的 `None` 与 `Ellipsis` 可以经过 pickle 往返后用身份辨认。

原书把这种命令工作进程退出的哨兵叫作 *poison pill*。脚注 14 说明选择 `0` 也简化了本例的类型标注，因为任务值和结果的 `n` 字段始终是整数。原书提到，标准库在不同地方使用多种哨兵，PEP 661 在写作时提出过统一方案。 [PEP 661](https://peps.python.org/pep-0661/)

</aside>


**示例 19-14 · procs.py 的主函数和结果报告**

```python
def main() -> None:
    if len(sys.argv) < 2:
        procs = cpu_count()
    else:
        procs = int(sys.argv[1])

    print(f'Checking {len(NUMBERS)} numbers with {procs} processes:')
    t0 = perf_counter()
    jobs: JobQueue = SimpleQueue()
    results: ResultQueue = SimpleQueue()
    start_jobs(procs, jobs, results)
    checked = report(procs, results)
    elapsed = perf_counter() - t0
    print(f'{checked} checks in {elapsed:.2f}s')

def report(procs: int, results: ResultQueue) -> int:
    checked = 0
    procs_done = 0
    while procs_done < procs:
        n, prime, elapsed = results.get()
        if n == 0:
            procs_done += 1
        else:
            checked += 1
            label = 'P' if prime else ' '
            print(f'{n:16} {label} {elapsed:9.6f}s')
    return checked

if __name__ == '__main__':
    main()
```

`main()` 用第一个命令行实参指定进程数，没有传就用 `cpu_count()`。它宣布本次的输入数量与进程数，开始计时，创建两个队列，启动工作进程，再调用 `report()`。`report()` 每收一条普通结果就打印并累加检查数量，遇到 `n == 0` 只增加完成进程数。收齐全部完成消息后返回检查数，主进程最后一起打印检查数量和总耗时。

`SimpleQueue.get()` 是阻塞读取。书中提到的非阻塞和超时参数属于 `multiprocessing.Queue.get()`。最外层的 `if __name__ == '__main__'` 防止 `spawn` 导入主模块时再运行一遍启动逻辑。

读者 Michael Albert 发现了早期发布版里的竞态条件：动作的先后次序一变，结果也可能跟着变。早期代码将 `jobs.empty()` 当成了结束条件。在这次检查前插入 `sleep(1)`，会更容易碰到队列已空、工作进程仍在计算的时序，父进程因而漏报。修订版改为收齐每个工作进程的完成消息。示例假设工作进程会正常发出消息。原书提醒，若父进程提前退出，使用进程同步原语的子进程有时会在重新打开内部资源时报告难懂的 `FileNotFoundError`。结果等待还需要超时或进程监控，避免工作进程异常退出后无限等待。可运行 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-aa1a6ae04a-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E5%AD%90%E8%BF%9B%E7%A8%8B%E9%80%80%E5%87%BA%E5%8D%B4%E6%B2%A1%E6%9C%89%E7%BB%93%E6%9E%9C">子进程无结果实操</a> 对照退出码和结果。第 20 章的进程池执行器会管理更多此类细节。[原书勘误说明](https://github.com/fluentpython/example-code-2e/blob/master/19-concurrency/primes/README.md)


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 确认任务已经领取，但还没有完成</strong>

到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-aa1a6ae04a-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E9%98%9F%E5%88%97%E4%B8%BA%E7%A9%BA%E6%97%B6%E4%BB%BB%E5%8A%A1%E8%BF%98%E5%9C%A8%E6%89%A7%E8%A1%8C">队列与在途任务实操</a>，用两个 `Event` 固定进程间顺序。父进程先确认唯一任务已被取走，再放行工作进程交回结果。这个实验不靠机器快慢或 `sleep()` 猜测进度。

</aside>


#### 试验更多或更少的进程

向 `procs.py` 传入一个整数就能指定工作进程数。原作者用 `python3 procs.py 2` 举例。如果机器至少有两个可用核心，系统也没有在忙别的任务，两名工作进程有可能把这组检查的耗时降到顺序版的约一半。先运行顺序版作为比较，再观察两个和六个工作进程的结果。


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 sequential.py</span>
<span class="terminal-input">$ python3 procs.py 2</span>
<span class="terminal-input">$ python3 procs.py 6</span></code></pre>


<img src="/images/fluent-python/d563b0c39990d1f8.webp" alt="图19-2 工作进程与耗时中位数">

原作者写道，他将工作进程数从 1 改到 20，每种设置运行 12 次，共 240 次。然后按进程数分组，对每组的运行时间取中位数，得到图 19-2。

*图 19-2 · 工作进程从 1 到 20 时的耗时中位数。最高是 1 个进程的 40.81 秒。最低是 6 个进程的 10.39 秒，图中用虚线标示。底图由 ImageGen 绘制，散点和轴刻度由计时数据生成。*


<aside class="fluent-callout" data-kind="note"><strong>公开测量记录</strong>

原书正文给出 240 次。作者仓库的日志与分析笔记都保存了每组 13 次、共 260 条记录，两份记录逐条相同。图中 20 个散点按公开记录重算。1、6 和 10 个进程时分别为 `40.81`、`10.39` 和 `12.51` 秒。

</aside>


<img src="/images/fluent-python/69691feda2c7e471.webp" alt="学习补图19-B 原书计时的三个读数">

作者原先预计超过 6 个进程后，CPU 争用会逐步拉长用时。实测中位数在 10 个进程时达到局部峰值，在 11 个进程时回落，13–20 个进程间变化较小。作者没有给出这段走势的原因。物理核、后台负载和任务大小都会改变曲线。本机实验可先确认结果一致，再按进程数组合比较多次测量的中位数。[原书测量记录](https://github.com/fluentpython/example-code-2e/blob/master/19-concurrency/primes/log-procs.txt) · [原书分析笔记](https://github.com/fluentpython/example-code-2e/blob/master/19-concurrency/primes/stats-procs.ipynb)

#### 线程版为何没有提速

原书的 `threads.py` 把进程替换成线程，几乎沿用相同的任务分发流程。这个纯 Python 算法让多个线程频繁竞争 GIL。操作系统切换线程时，需要保存和恢复寄存器、程序计数器和栈指针等状态。切换也可能影响缓存局部性，内存压力大时还可能牵涉换页。原书实验中，线程版比顺序版慢，增加线程继续增加开销。转轮实验里的辅助线程每次只做很少的工作，所以仍能维持交互反馈。第 20 章会讲执行器，第 21 章会讲 `asyncio`。

### 多核世界里的 Python

Herb Sutter 在 2005 年的《The Free Lunch Is Over》中描述了处理器行业的一次转向。Intel、AMD，以及采用 SPARC、PowerPC 等架构的厂商，在用传统办法提高处理器性能时已经遇到瓶颈。继续提高时钟频率和单条指令流的吞吐量越来越难，厂商于是转向超线程和多核。

Sutter 所说的「免费午餐」，是多年间只要换一代 CPU，同一份顺序代码往往就能跑得更快。开发者不用额外做什么。到 2004 年前后，时钟频率和顺序执行的优化空间趋缓。想利用新增的硬件资源，就要把可以同时推进的工作组织成并发代码。这是原书转入多核生态讨论的背景。

Python 在 20 世纪 90 年代初起步时，硬件仍能持续提升顺序执行速度，多核还主要是超级计算机领域的话题。在那样的条件下，采用 GIL 可以让单核解释器更简单，也方便编写使用 Python/C API 的扩展。原书脚注 18 推测，这些考虑或许也解释了 Ruby 的创建者松本行弘为何在其解释器中采用类似机制。

作者特意说的是「简单扩展」。把运算移到 C 或 Fortran 中，有时即使不为多核主动释放 GIL，也能取得很大收益。作者在大学作业中先用 Python 实现 LZW 压缩算法以核对规范，再用 C 实现，在那次实验中测得约 900 倍的差距。该比值来自一次具体实现和工作负载。作者认为，能较容易地写出扩展是许多 Python 扩展得以出现的原因之一。下面按原书写作时的 2021 年背景，讨论系统管理、数据科学和服务端开发各自怎样使用并发与并行。

#### 系统管理

Python 可用来管理大量服务器、路由器、负载均衡器和网络附加存储，也被用于软件定义网络和授权安全测试。大型云服务商及其用户社区提供了 Python 库与教学资料。

系统管理脚本常向远端发出配置命令，实际执行发生在远端设备，本地大部分时间在等回复。线程和协程都适合这种工作。第 20 章的 `concurrent.futures` 可以让同一操作在多个目标上同时推进。标准库之外，原书列出 Ansible、Salt 等工具，以及 Fabric 等库。它还引用 Facebook 生产工程团队在 2016 年的回顾。当时团队逐步把代码移出 Python 2，增加了对 Python 3.4 引入的 `asyncio` 的使用，并报告取得显著性能改善。工程上还要定义任务完成条件、失败处理和并发上限。

#### 数据科学

数据科学、人工智能和科学计算往往很耗 CPU。Python 用户可以使用以 C、C++、Fortran 或 Cython 等实现的数值库，其中不少可以调用多核 CPU、GPU 或异构集群。下面是以 2021 年为时间点选出的案例。

- **Project Jupyter** 提供 Jupyter Notebook 和 JupyterLab。这两个浏览器界面可以执行分析代码，也能把分析步骤和结果记录下来。界面由 Python 和 JavaScript 共同实现，计算内核可以用不同语言编写，也可以放到远程机器。异步消息库 ZeroMQ 把这些部件连起来。Jupyter 的名字取自最早支持的 Julia、Python 和 R。生态中的 Bokeh 借助浏览器和 JavaScript 引擎提供交互式图形，可探索较大的数据集，也可显示持续更新的数据流。
- **TensorFlow 与 PyTorch** 是原书引用的 O’Reilly 2021 年 1 月报告中，按其 2020 年学习资源使用情况排在前列的两个深度学习框架。两者都有 C++ 实现的计算部分，可以利用多核 CPU、GPU 和集群。原书记载，两者都支持其他语言，Python 是主要用户接口。TensorFlow 由 Google 创建并在内部使用，PyTorch 在原书中以 Facebook 为例。
- **Dask** 将计算分发给本机进程或集群，提供与 NumPy、pandas、scikit-learn 的常用操作相近的接口。可以从 JupyterLab 或 Jupyter Notebook 使用它。Dask 用 Bokeh 可视化数据，也用交互面板近实时显示数据和任务怎样沿进程或跨机器流动。书中推荐维护者 Matthew Rocklin 的 15 分钟演示，其中计算使用 AWS 上八台 EC2 实例、合计 64 个核心。

这些案例说明，数据科学工具可以让 Python 承担易读的分析接口，把跨核心或跨设备的计算交给更适合这个工作的实现。

#### 服务端 Web 与移动应用

Python 常用于 Web 应用和移动应用的后端 API。原书用 Google、YouTube、Dropbox、Instagram、Quora 与 Reddit 的例子追问，服务怎样能持续面对海量用户。答案涉及应用服务器和分布式系统的组织方式。

不过，原书先引用 Thoughtworks 2015 年 11 月的《Technology Radar》。有些团队只因为将来「可能需要扩展」，就选入复杂的工具、框架或架构。Twitter 和 Netflix 的负载曾经需要这些设计，也有相应的团队去维护。多数情况下，先选能解决手头问题的简单方案更容易落地。

真正进入大规模访问阶段时，架构要能通过增加应用实例来水平扩容。系统会涉及多个独立组件，每一部分可选择适合它的技术。分布式系统既有学术研究，也有基于研究与实践的教材。图 19-3 改绘自 Martin Kleppmann 的《Designing Data-Intensive Applications》第一张架构图。

<img src="/images/fluent-python/2c4f9b16a493d1f2.webp" alt="图19-3 数据密集型 Web 应用">

*图 19-3 · 用户请求进入应用。应用读取时先查缓存，未命中和写入走主数据库，搜索走全文索引，异步任务走消息队列。数据库变更处理可更新或失效缓存并刷新索引。后台工作进程消费队列，再与外部服务交互。原书改绘自 Martin Kleppmann 的《Designing Data-Intensive Applications》图 1-1。*

作者列举在项目中接触过的组件：memcached、Redis 和 Varnish 用于缓存，PostgreSQL 和 MySQL 用作关系型数据库，Apache CouchDB 和 MongoDB 用作文档数据库，Elasticsearch 和 Apache Solr 用来提供全文索引，RabbitMQ 和 Redis 用于传送消息。这些领域也有其他开源产品及云服务商提供的方案。

原书脚注 21 区分应用直接使用的缓存与 HTTP 缓存。后一种可以放在图 19-3 的顶部，为图片、CSS 和 JavaScript 等静态资源提供缓存。CDN 再把部分 HTTP 缓存部署到更靠近用户的数据中心。图本身适用于多种编程语言。下面两节聚焦 Python 服务中常见的两个位置。在应用代码之前放置应用服务器，在右侧的消息队列上构建一个更方便的任务分发接口。

#### WSGI 应用服务器

WSGI 定义了 Python Web 应用与服务器交接请求和响应的同步接口。在典型部署中，HTTP 服务器可以发送静态文件，并把动态请求转交给应用服务器。工作进程通过 WSGI 接口调用 Python 应用，多个进程可分配到不同的核心。

<img src="/images/fluent-python/30465299acc73e5f.webp" alt="图19-4 WSGI 请求分派">

*图 19-4 · 图中箭头示意请求方向。客户端先到 HTTP 服务器，应用服务器把动态请求分给多个工作进程。每个工作进程通过 WSGI 接口调用 Python 应用，响应沿对应路径返回客户端。*

图 19-4 的虚线框可以放进图 19-3 的「应用代码」位置，展开 HTTP 请求来到 Python 代码之前的分派过程。

原书列举了四种部署选择。以下是书中写作时的实践背景。

- **mod_wsgi** 与 WSGI 的历史一样长。原书把它列为使用 Apache HTTP Server 时的选择。`mod_wsgi-express` 是用来简化配置与启动的命令行入口，也便于放进当时常用的 Docker 容器。
- **Gunicorn 与 uWSGI** 在作者了解的项目中都常与 NGINX 一起使用。uWSGI 还提供应用缓存、任务队列和类似 `cron` 的周期任务，配置也更复杂。原书脚注 25 推荐 Peter Sperl 和 Ben Green 的生产配置文章，以及 Sperl 在 EuroPython 2019 的讲解，说明一些默认值未必适合常见部署场景。
- **NGINX Unit** 由 NGINX HTTP 服务器和反向代理的团队于 2018 年推出。原书指出，uWSGI 与 NGINX Unit 也能运行其他语言的应用，mod_wsgi 与 Gunicorn 则服务于 Python 应用。

用多个工作进程，可以让服务器把 Django、Flask、Pyramid 等框架里写成顺序代码的应用分配到不同 CPU 核心。Python Web 开发者往往无需直接编写线程和进程代码，是因为应用服务器替他们处理了这一层的并发。原书脚注也列出了口头读法，WSGI 可以逐字母读，也有人把它念得与 *whisky* 押韵。uWSGI 的小写 `u` 读成希腊字母 `μ` 的读音，原书把全名的发音比作把 *micro-whisky* 里的 `k` 换成 `g`。

WSGI 定义同步调用接口，服务器把环境映射交给应用，应用用 `start_response` 提交状态和响应头，再返回产出字节的可迭代对象。ASGI 定义异步消息接口，可以承载 HTTP 和 WebSocket 等协议。以 aiohttp、Sanic 和 FastAPI 为异步 Web 框架的例子，也提到 Django 和 Flask 当时正逐步加入异步功能。[PEP 3333](https://peps.python.org/pep-3333/) · [ASGI 规范](https://asgi.readthedocs.io/en/latest/specs/main.html)

#### 分布式任务队列

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-dbef3f91e6-1/">实操 · 后台任务与幂等</a>

应用服务器把请求交给一个 Python 进程后，通常希望它尽快响应，腾出位置处理下一条请求。生成报表、渲染 PDF 或发邮件却可能花较长时间。分布式任务队列让 Web 进程把工作放入消息队列，由工作进程在之后处理。工作进程可以在另外的机器上。原书举了提供 Python API 的开源项目 Celery 与 RQ，也提到云服务商的任务队列产品。

任务队列里常把双方称为生产者和消费者。例如 Django 视图生成 PDF 渲染请求，再由一个或多个工作进程取走任务。原书整理了 Celery 常见问题中的四类用法。

- 后台执行，例如先返回网页，再逐步补出耗时计算的结果。
- 在 Web 请求已经完成后继续做后续工作。
- 异步执行，失败时按约定重试。
- 按周期安排工作。

生产者把请求放进队列，消费者理解消息格式即可，双方无需直接互相调用。如果业务需要确认收到任务，可以在消息中保留必要的来源信息。随着需求增长，可以增加消费者来处理更多工作。实际容量还受消息代理、结果存储和下游服务限制。

对照前面的 `procs.py`，一个队列接收任务，另一个收集结果。Celery 和 RQ 在分布式环境也采用相似的分工。原书举 Redis 作为两者都能使用的消息和结果存储。Celery 还支持 RabbitMQ 或 Amazon SQS 等消息代理，以及其他用于保存结果的数据库。业务代码需要规定任务号怎样查询、如何标记失败，以及重试时怎样避免副作用重复。可运行 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-dbef3f91e6-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E6%8F%90%E4%BA%A4%E6%88%90%E5%8A%9F%E5%90%8E%E5%86%8D%E6%9F%A5%E8%AF%A2%E7%BB%93%E6%9E%9C">提交与查询实操</a>，观察 HTTP 响应和后台结果出现的先后。

### 本章小结

简要介绍并发理论后，本章分别用 `threading`、`multiprocessing` 和 `asyncio` 实现了终端转轮，展示 Python 的线程、进程与原生异步协程三种模型。

随后把转轮示例中的等待换成大整数的质数检查。同步计算占住了事件循环线程，异步版转轮便无法更新。线程版在本实验中仍能显示动画，因为 CPython 会在线程间切换，而转轮只需要每秒更新约十次。进程版则把动画放到独立进程，主进程负责质数检查。

下一组实验处理多个独立的质数任务，更容易看出并发与并行的差异。在启用 GIL 的 CPython 中，多个执行这段纯 Python 计算的线程无法同时执行 Python 字节码。本实验里，线程调度还有额外成本。工作进程各自运行解释器，可以利用多核，但需要承担进程启动、任务传递和结果收集的成本。

GIL 经常主导 Python 并发的讨论，不过影响取决于工作负载。很多系统管理脚本把时间花在外部命令或 I/O 上。数值计算和服务端开发也有符合各自需求的并行方案。原书最后介绍了两个服务端组件，即 WSGI 应用服务器和分布式任务队列。第 20 章继续讲执行器，第 21 章深入异步编程。

### 延伸阅读

#### 线程与进程并发

第 20 章的 `ThreadPoolExecutor` 和 `ProcessPoolExecutor` 把线程、进程、锁和队列等底层对象封装在执行器里。如果要学习怎样直接使用这些对象，原书推荐下面的资料。

- 原书推荐 Python 官方 multiprocessing 编程指南及 PEP 371。Brett Slatkin 的《Effective Python》、David Beazley 的《Python Essential Reference》和《Python in a Nutshell》也覆盖线程与进程。 [multiprocessing 编程指南](https://docs.python.org/3.10/library/multiprocessing.html#programming-guidelines) · [PEP 371](https://peps.python.org/pep-0371/)
- Jim Anderson 的《An Intro to Threading in Python》和 Doug Hellmann 的《The Python 3 Standard Library by Example》从底层对象讲起。原书还介绍了 Jesse Noller、Richard Oudkerk 对 `multiprocessing` 的贡献，以及 Jan Palach 的《Parallel Programming with Python》。
- Micha Gorelick 和 Ian Ozsvald 的《High Performance Python》第二版把一次质数检查的因子区间分给多个工作进程。这种分治做法常见于数据量大、可用核心多的科学计算。本章让每个工作进程负责一个完整输入，在处理许多独立用户任务时通信更简单。该书还介绍分析器、GPU、集群、Cython 和 Numba，并在最后一章收录实际案例。
- Matthew Wilkes 的《Advanced Python Development》用一个数据汇总应用演示线程与异步编程。这个应用类似 DevOps 监控或分布式传感器的数据收集器，能把短示例连到一个较完整的生产项目。
- Caleb Hattingh 的《Using Asyncio in Python》第二章题为《The Truth About Threads》。原书引述这章的两个观点：线程会增加推理难度，当同时有成千上万个任务时，线程也未必是高效的模型。这些挑战不限于 Python 或 GIL。Hattingh 也是本笔记第二版的技术审阅者。
- Allen Downey 的《The Little Book of Semaphores》提供从入门到很难的同步练习。有些题本来就无法按给定条件求解。

#### GIL

- Python 的 C API 文档从线程状态和全局解释器锁切入。原书还推荐 Guido van Rossum 的《It isn’t Easy to Remove the GIL》以及 `multiprocessing` 贡献者 Jesse Noller 的《Python Threads and the Global Interpreter Lock》两篇文章。
- Anthony Shaw 的《CPython Internals》从 C 实现层分析解释器，其「Parallelism and Concurrency」章涵盖线程、进程和扩展怎样借助 Python/C API 管理 GIL。
- David Beazley 的《Understanding the Python GIL》第 54 张幻灯片报告了 Python 3.2 新 GIL 算法在一项特定基准上的额外耗时。实现该算法的 Antoine Pitrou 在问题 7946 下指出，真实负载未必会出现明显影响。书中把这段讨论作为分析基准适用范围的例子。

#### 标准库之外的并发

- 《Full Stack Python》补充语言核心之外的生态，涉及开发环境、数据、Web 和 DevOps。《Distributed Computing with Python》从标准库讲到云服务商及高性能计算集群。
- Matthew Rocklin 在 2019 年 6 月的《Python, Performance, and GPUs》中回顾了如何从 Python 使用 GPU 加速器。Instagram 工程师 Min Ni 的《Web Service Efficiency at Instagram with Python》介绍服务效率的衡量指标，以及在当时每天部署 30 至 50 次的过程中怎样发现和诊断性能回退。
- 《Architecture Patterns with Python》讨论领域建模、事件驱动和服务架构。原书还列出基于进程的 lelo、python-parallelize，介绍历史上的 Stackless、greenlet，并记录了当时关于子解释器的讨论。Python 3.14 已加入相应的 Python 标准库接口。 [Architecture Patterns with Python](https://www.cosmicpython.com/) · [Python 3.14 多解释器文档](https://docs.python.org/3.14/library/concurrent.interpreters.html)
- Erlang、Elixir 和 Akka 是原书讲 actor 模型时的例子。原书也提到 Python 的 Thespian 和 Pykka。
- 原书回顾了 Stackless 在 EVE Online 等项目中的使用，以及 `greenlet` 与 `gevent` 的关系。关于并发模型，Mark Shannon 的比较表将 Python 的各种执行方式与 Tony Hoare 的 CSP 模型并列。原书所处阶段引用的是 PEP 554 的讨论，后来标准库的接口由 PEP 734 规定。[PEP 734](https://peps.python.org/pep-0734/)

原书提到，João S. O. Bueno 的 `lelo` 使用 `@parallel` 装饰器把调用工作交给另一个进程，Nat Pryce 的 `python-parallelize` 则提供 `parallelize` 生成器，把循环工作分配到多个 CPU。两者建立在 `multiprocessing` 上。Eric Snow 当时还维护 Multicore Python wiki，记录如何改进多核支持，以及原先假定只有一个解释器的扩展怎样适配子解释器。

#### Python 之外的并发与扩展

- 《RabbitMQ in Action》用 Python、PHP 和 Ruby 示例介绍 RabbitMQ 和 AMQP。即使打算用 Celery 封装 RabbitMQ，这本笔记对分布式消息传递、服务运维和调优的讲解也可以作为参考。
- Paul Butcher 的《Seven Concurrency Models in Seven Weeks》先用 Java 讲线程与锁，再借助 Java、Clojure、Elixir 和 C 等语言介绍其他模型。其中 CSP 示例用 Clojure，actor 示例用 Elixir。另有用 Scala 和 Akka 重讲 actor 的补充章节。原书还指出，Python 的 `threading` 和 `concurrent.futures` 接口受 Java 标准库影响。
- Unmesh Joshi 的《Patterns of Distributed Systems》总结了关键系统里的工程经验。Martin Kleppmann 先在 LinkedIn 和创业公司做过大规模数据基础设施，后在剑桥大学研究分布式系统。他的《Designing Data-Intensive Applications》每章都列有研究参考资料，并用图示帮助理解。
- Francesco Cesarini 在 OSCON 2016 用 Erlang/OTP 讲解可靠而可扩展的分布式系统。在讲演约第 9 分 35 秒，他说明其中多数设计思路适用于其他语言，Erlang 及其虚拟机上的语言可以减少一部分实现上的额外困难。讲座基于他与 Steve Vinoski 所写《Designing for Scalability with Erlang/OTP》的最后四章。
- Frank McSherry、Michael Isard 和 Derek G. Murray 在《Scalability! But at what COST?》中发现，有些图计算系统要用上数百个核心才超过扎实的单线程实现，有些在论文报告的所有配置中都没有超过单线程。作者想起一句老玩笑：「我的 Perl 脚本比你的 Hadoop 集群还快。」做分布式系统时，简单的实现依然值得保留为性能基线。 [论文原文](https://www.usenix.org/conference/hotos15/workshop-program/presentation/mcsherry)

### 题外话 · 用约束管理复杂性

作者最初用 TI-58 计算器学编程。它的语言类似汇编，所有变量都在全局范围内，控制流依靠跳转指令。条件跳转根据寄存器或标志的值，可以转到当前指令之前或之后的任意位置。自由度很大，出错时也很难判断程序是从哪里跳过来的，维护者改代码时缺少结构上的线索。

后来作者学了八位计算机自带的非结构化 BASIC。这里指的是早期 BASIC，Visual Basic 在很久以后才出现。它已经有 `FOR`、`GOSUB` 和 `RETURN`，但仍没有局部变量。`GOSUB` 会把返回行号压到栈上，让 `RETURN` 知道该跳到哪里。子程序可以从全局状态取输入，也可以把结果写回全局数据，但不能通过 `GOSUB` 传递参数。其他控制流仍要靠 `IF` 与 `GOTO` 拼出来。

转到 Pascal 时，作者不得不重新训练自己。结构化程序用控制语句组织有单一入口的代码块，数据也要通过函数参数显式传递。在 BASIC 中避不开的全局变量，在这种写法中要尽量减少。学习面向对象又带来信息隐藏与多态。作者记得，有时正在编写的方法触不到另一个对象里的信息，只能重新安排职责和数据的存放位置。后来学习函数式编程，不可变性又是一道更难适应的约束。适应后，这些规则让程序更容易推理。

作者引用 Paul Butcher 的《Seven Concurrency Models in Seven Weeks》，指出线程与锁的最大弱点在于难以编程。语言设计者也许容易提供这两种机制，实际写程序的人却很难从它们那里得到多少帮助。

- 线程可以共同访问任意共享的可变数据。
- 调度可能在一段看似简单的源代码执行期间切换线程。像 `a += 1` 这类读、计算、写回的表达式，需要按具体场景判断同步，不能把一行代码当作原子操作。
- 锁靠访问者共同遵守约定。如果一段代码跳过取锁，其他线程即使正确持锁，也无法阻止它直接修改同一份数据。

actor 模型给执行单元加上几条约束。

- 每个 actor 可以保存内部状态，并独占这份状态。
- actor 之间通过发送和接收消息交流。
- 消息传递值或可安全共享的不可变数据，避免把可变状态的引用交给对方。
- 每个 actor 一次处理一条消息，内部的状态转换按顺序执行。

Erlang 把 actor 称为 process。一个 Erlang process 可以是运行在自身循环中的轻量执行单元，同一台机器上可以有大量这样的执行单元。书中借此回到开头 Imre Simon 的提醒：actor 和 Erlang process 在这段讨论中指同类抽象，随后「process」又出现在操作系统进程这个不同概念里。

按照这套规则，也可以在线程之上写出 actor 风格的程序，如同能在 C 中沿用面向对象写法，也能在汇编中遵守结构化控制流。语言本身没有强制这些约束时，每位维护者都要主动遵守。Erlang 和 Elixir 用不可变数据和消息传递支撑这种工作方式，在这个模型下，actor 无需为彼此的共享状态加锁。

作者承认线程与锁对内核或数据库等底层工作仍很重要。他当时更愿意在应用层使用 actor，并保留改变观点的余地。CSP 也提供了相似的约束思路，Go 的 goroutine 可以通过 channel 传递数据并同步。Go 同时保留共享内存与锁。作者提到有书籍因性能考虑建议使用共享内存加锁，这也让团队必须自己约定如何共享和同步。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 让一个工作单元独占计数状态</strong>

到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-5e80d9b82e-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E9%80%9A%E8%BF%87%E6%B6%88%E6%81%AF%E6%9B%B4%E6%96%B0%E5%92%8C%E6%9F%A5%E8%AF%A2%E5%BE%85%E5%A4%84%E7%90%86%E8%AE%A1%E6%95%B0">actor 消息实操</a>，通过队列发送更新和查询，并验证查询返回的是快照，后续更新不会改动旧结果。

</aside>


### 本章重点自测

1. 单核机器怎样做到并发？什么条件下才构成并行？
2. 线程共享哪些资源？进程间队列为什么需要序列化？
3. `time.sleep()` 在主线程与事件循环线程中各产生什么影响？
4. 调用 `async def` 定义的函数会立刻运行函数体吗？`create_task()` 与直接 `await` 有何区别？
5. 启用 GIL 时，为什么 CPU 密集型质数检查仍可能让线程版转轮更新？
6. `await asyncio.sleep(0)` 对响应和吞吐各有什么影响？
7. 为什么工作进程要发回带输入编号的结果？
8. 为什么任务队列为空时还不能宣布结束？原书怎样修复？
9. 输入允许 `0` 时，怎样设计一条独立的终止消息？
10. 20 个任务各自的耗时总和为什么不能直接当成并行版总耗时？
11. WSGI 接口、HTTP 服务器和分布式任务队列各处在哪个环节？
12. 用户收到任务号后，如何区分已受理、任务成功和任务失败？
13. 工作进程发出「任务已领取」，但结果队列暂时取不到数据。此时主进程能确认哪些状态，还需要等待哪些信号？
14. 在 actor 风格的计数器里，为什么调用方通过消息取得不可变快照？如果直接收到内部字典，会丢掉哪项约束？
15. `task.cancel()` 已返回 `True`，任务正在 `finally` 中异步清理。此时 `task.done()` 能为假吗？调用方怎样确定清理是否结束？
16. 子进程还没发回结果就退出了。单向管道的读端报告 EOF，进程退出码为 7。父进程能从两个信号各自确认什么？
17. 提交报表返回 `202`，紧接着查询任务返回 `200` 和 `{"state": "queued"}`。此时能确认哪些结果？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. 调度器可在单核上轮流推进多个任务。并行要求同一时刻实际执行多项计算。
2. 同进程线程共享地址空间。消息跨进程时，普通 Python 对象要转换成可传输的表示，再在另一进程重建。
3. 它阻塞当前线程。主线程阻塞时其他线程可运行；事件循环线程阻塞时，同一循环上的任务暂时无从推进。
4. 调用先得到协程对象。`create_task()` 排队让它作为任务独立推进，直接 `await` 则把等待和结果绑定到当前执行路径。
5. 计算线程可在执行期间被切换，转轮只需要间歇取得 GIL，更新后继续等事件。
6. 它让其他任务有机会推进，但计算仍占用该线程，并增加调度开销。
7. 不同任务完成顺序会变化，回传输入或任务 ID 可以正确归属结果。
8. 队列空时可能还有任务正在执行。原书等待每个工作进程主动报告完成。
9. 用合法输入之外的值，或用带消息种类的结构，如 `('stop', None)`。
10. 多个进程可以在同一段墙钟时间工作。总耗时还包含排队、启动和收尾。
11. HTTP 服务器接网络请求，WSGI 对接应用服务器和同步 Python 应用，任务队列分发可以晚些执行的后台工作。
12. 给任务分配稳定 ID，提交后保存排队状态，执行结束再记录结果或失败，并通过查询接口返回对应状态。
13. 已确认该任务离开待办队列，但尚未拿到结果。还应等待对应任务的成功或失败消息，并另行确认工作进程已退出或仍可接收任务。
14. 不可变快照保存处理查询时的结果，后续更新不会改变它。若返回内部字典，调用方就能绕过消息队列修改状态，工作单元失去对状态的独占。
15. 可以为假，因为任务还没退出。调用方可等待 `await task`，按协议处理传回的 `CancelledError` 或正常结果，以观察任务达到最终状态。
16. EOF 表明发送端都已关闭，这次读取没有收到结果。退出码 7 表明子进程以非零状态退出。两者合起来可以报告任务失败，避免把通信结束当成计算完成。
17. 报表请求已受理，状态查询成功。正文表明任务仍在排队。需要继续通过任务号查询，直到任务返回成功结果或报告失败。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e1c7f53d78-1/">第 20 章 并发执行器</a>
