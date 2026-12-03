---
title: 第 21 章 异步编程
date: '2026-12-01 08:24:00'
description: Python 学习笔记，第 21 章 异步编程。
cover: /images/covers/fluent-a19ada9cbe-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 8eaa266c5884a8d2
obsidian_day: '2026-12-01'
obsidian_order: 25
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>天秤偶（第三世代）</li><li>念力土偶（第三世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e1c7f53d78-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a15a21414c-1/">下一章</a>

## 事件循环、协程与异步查询

### 本章重点线索

- 跟踪从 `asyncio.run()` 出发的 `await` 调用链，分清创建协程、调度任务和等待结果。
- 把 HTTP 下载分成建连接、请求、落盘和退出。观察信号量、完成顺序和同步调用怎样影响这条链。
- 用同一份 Unicode 索引提供 HTTP 和 TCP 查询。对照连接、响应模型和流量控制各由哪层负责。
- 用异步迭代送出逐项结果，再用异步上下文管理器管理资源生命周期。
- 理解执行器取消与任务取消的边界，用结构化并发管理一组工作。

> 常见的异步编程方式有一道门槛。你得重写代码，消除所有会阻塞的步骤，否则此前费的工夫就可能白费。<br>
> ——Alvaro Videla 与 Jason J. W. Williams，《RabbitMQ in Action》第 4 章《Solving Problems with Rabbit: coding and patterns》，第 61 页

本章把三件紧密相关的事放在一起。第一是 `async def`、`await`、`async with` 和 `async for`。第二是支撑这些语法的原生协程、异步上下文管理器、异步可迭代对象、异步生成器与推导式。第三是 `asyncio` 和其他异步库。

先用 HTTPX 的异步 API 改写第 20 章的下载器，并把慢操作交给线程或进程执行器，避免占住事件循环。随后用两份小程序介绍服务端异步编程，其中一份使用 FastAPI。认识异步生成器函数、推导式与生成器表达式后，再用 David Beazley 创建的 Curio 改写一个示例。这样能看出它们是语言特性，可以由不同的库驱动。章末再讨论异步编程的长处和常见陷阱。

本章用到第 17 章的可迭代对象、生成器与经典协程，第 18 章的上下文管理器，以及第 19 章的并发模型。篇幅主要留给能说明各项机制的小例子。Yury Selivanov 重新组织了 `asyncio` 文档，将应用常用接口与编写 Web 框架、数据库驱动所用的底层 API 分开。原书脚注 2 说明，他还实现了 Python 中的 `async`/`await`，并撰写相关的 PEP 492、525 和 530。想进一步读整本笔记，可看本版技术审阅者 Caleb Hattingh 的《Using Asyncio in Python》。

### 本章有哪些新增内容

第一版写作时 `asyncio` 仍是暂定 API，`async` 和 `await` 关键字也尚未出现。第二版因此更新了全部示例，并增加域名解析脚本、FastAPI 服务和异步控制台实验。新的小节讲原生协程、`async with`、`async for`，以及支持这些语法的对象。章末关于异步如何工作、哪些条件下会变慢的讨论来自作者的实践经验，他认为使用 Python 或 Node.js 做异步编程都能从中受益。`asyncio.Future` 如今归在底层 API，第二版删减了旧版对此的部分讨论。

### 一些定义

| 类型 | 定义与驱动方式 |
| --- | --- |
| 原生协程函数 | 没有 `yield` 的 `async def`。调用返回协程对象，可由 `await`、任务或运行器驱动 |
| 经典协程 | 通过生成器的 `send()` 接收数据的用法，见第 17 章 |
| 基于生成器的协程 | 使用 `types.coroutine` 等机制让生成器参与 `await` 协议 |
| 异步生成器函数 | 函数体内含 `yield` 的 `async def`。调用得到可由 `async for` 驱动的异步生成器对象 |

带 `yield` 的 `async def` 从 Python 3.6 起定义异步生成器函数。它提供的异步生成器对象支持 `__anext__()`，等待该方法返回的对象即可取得下一项。通常在 `async def` 内使用 `await`。后面介绍的 `python3 -m asyncio` 也支持在交互提示符直接输入顶层 `await`。

原生协程可用 `await` 把一段工作委托给另一条原生协程。经典协程则在 `yield` 表达式中接收 `send()` 的数据，通过 `yield from` 委托给另一个生成器。普通经典协程不能直接用于 `await`。`@types.coroutine` 是从 Python 3.5 提供的桥接机制。即使函数体没有 `await`，一个不含 `yield` 的 `async def` 依然定义原生协程函数。

原书写作时，`@asyncio.coroutine` 已在 Python 3.8 弃用，后来于 3.11 移除。`types.coroutine` 是另一项接口，仍可让生成器参与等待协议。[PEP 492](https://peps.python.org/pep-0492/) · [PEP 525](https://peps.python.org/pep-0525/) · [Python 3.11 移除项](https://docs.python.org/3.11/whatsnew/3.11.html#removed)

### asyncio 示例 · 查询域名解析

假设你要开一个 Python 博客，想用 Python 关键字加 `.dev` 做域名，例如 `AWAIT.DEV`。原书让脚本一次探测多个较短的关键字域名。加号表示当时的机器可以通过 DNS 解析该域名。没有加号表示此次查询未成功，这只能作为线索，不能据此确定域名是否注册或可以买到。原书脚注举了两个当时的查询结果。作者查到 `true.dev` 的报价为每年 360 美元，`for.dev` 则已被注册却没有配置 DNS。下面是原书一次运行的 18 项记录，实际查询结果、显示先后和停顿会受环境影响。


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 blogdom.py</span>
<span class="terminal-output">  with.dev</span>
<span class="terminal-output">+ elif.dev</span>
<span class="terminal-output">+ def.dev</span>
<span class="terminal-output">  from.dev</span>
<span class="terminal-output">  else.dev</span>
<span class="terminal-output">  or.dev</span>
<span class="terminal-output">  if.dev</span>
<span class="terminal-output">  del.dev</span>
<span class="terminal-output">+ as.dev</span>
<span class="terminal-output">  none.dev</span>
<span class="terminal-output">  pass.dev</span>
<span class="terminal-output">  true.dev</span>
<span class="terminal-output">+ in.dev</span>
<span class="terminal-output">+ for.dev</span>
<span class="terminal-output">+ is.dev</span>
<span class="terminal-output">+ and.dev</span>
<span class="terminal-output">+ try.dev</span>
<span class="terminal-output">+ not.dev</span></code></pre>


**示例 21-1 · blogdom.py 查询适合 Python 博客的域名**

```python
#!/usr/bin/env python3
import asyncio
import socket
from keyword import kwlist

MAX_KEYWORD_LEN = 4


async def probe(domain: str) -> tuple[str, bool]:
    loop = asyncio.get_running_loop()
    try:
        await loop.getaddrinfo(domain, None)
    except socket.gaierror:
        return (domain, False)
    return (domain, True)


async def main() -> None:
    names = (kw for kw in kwlist if len(kw) <= MAX_KEYWORD_LEN)
    domains = (f'{name}.dev'.lower() for name in names)
    coros = [probe(domain) for domain in domains]
    for coro in asyncio.as_completed(coros):
        domain, found = await coro
        mark = '+' if found else ' '
        print(f'{mark} {domain}')


if __name__ == '__main__':
    asyncio.run(main())
```

`asyncio.get_running_loop()` 从 Python 3.7 起提供，当前线程没有正在运行的循环时会抛 `RuntimeError`。`loop.getaddrinfo()` 通过默认执行器调用同步地址查询，结果是由五元组组成的列表，包含地址族、套接字类型、协议、规范名称和套接字地址。这里只检查能否解析，保留原域名与布尔状态作为返回值，便于辨认先完成的查询。[Python · loop.getaddrinfo](https://docs.python.org/3.10/library/asyncio-eventloop.html#asyncio.loop.getaddrinfo)

`main()` 从 `keyword.kwlist` 中挑出不超过四个字符的关键字，再拼接 `.dev` 并转换为小写。列表推导式依次调用 `probe()`，得到本轮要运行的协程对象。程序入口用 `asyncio.run(main())` 让事件循环驱动主协程。这是命令行异步脚本的常见结构。当查询能充分重叠时，整批用时可以接近最慢的单项，而顺序版要为每项依次付出等待时间。实际并发度仍取决于解析器和执行器安排。

只调用 `probe(domain)` 会创建协程对象。Python 3.10 中，普通 `for` 遍历 `as_completed()` 时得到用于等待下一项结果的协程。此刻可能还没有任何查询结束，随后的 `await coro` 才会等到下一项。多个等待可以重叠，批次用时还受实际并发量、执行器和解析器影响。Python 3.13 起，也可用 `async for` 遍历 `as_completed()`。如果传入已有的 Task，异步迭代会交回该 Task 本身。见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b99e2c9fda-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E8%BE%A8%E8%AE%A4%E6%9C%80%E5%85%88%E5%AE%8C%E6%88%90%E7%9A%84%E4%BB%BB%E5%8A%A1">完成顺序与 Task 身份实操</a>。[Python 3.13 · as_completed](https://docs.python.org/3.13/library/asyncio-task.html#asyncio.as_completed)

#### Guido 阅读异步代码的方法

第一遍看调用关系时，可以暂时略去 `async` 和 `await`，先分清输入、返回值和异常从哪里来。第二遍把关键字加回来，标出可能暂停的位置。哪些协程直接由上游等待，哪些已被调度为独立任务，也要单独确认。直接等待一个协程不会自动创建并行任务。若调用链在首个挂起点前做了大量 CPU 工作，其他任务也会等。

以原书的 `probe('if.dev')` 为例，它先执行到 `await loop.getaddrinfo(...)`。如果地址查询还在等待，调用它的任务会暂停，事件循环此时可以推进 `probe('or.dev')`。前一项查询就绪后，循环恢复相应任务，原来的 `probe()` 才会接住可能的 `gaierror`，或带着域名和 `True` 返回。

#### 新概念 · 可等待对象

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-60a8c826f6-1/">先修 · async 与 await</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0475968bf4-1/">先修 · 事件循环与取消</a>

`await` 可以用于原生协程对象、合适的基于生成器的协程，以及实现 `__await__()` 协议并返回迭代器的对象。扩展还可通过 Python/C API 的 `am_await` 槽提供同一能力。`asyncio.Task` 是 `asyncio.Future` 的子类。事件循环只弱引用任务，因此使用 `create_task()` 启动需要完成的后台任务时，应由应用保留引用并管理其生命周期。如果被等待对象已就绪，当前任务可以立即继续。只有挂起时，事件循环才能在这段等待期间推进其他任务。[Python · 创建后台任务](https://docs.python.org/3.10/library/asyncio-task.html#asyncio.create_task)

`for` 有可迭代对象，`await` 也有可等待对象。应用里常见的两种是调用 `async def` 得到的原生协程，以及交给 `create_task()` 后得到的 `Task`。第 19 章的转轮先用 `create_task()` 让动画成为独立任务，再用 `await slow()` 取得监督协程接下来需要的结果。前一项可以和当前任务交错推进，后一项沿当前任务的调用链等待。库作者还会直接处理 `asyncio.Future`、扩展提供的等待槽，以及旧代码里的基于生成器的协程。PEP 492 说明，`await` 沿用了 `yield from` 的委托机制，同时会先验证目标是不是可等待对象。

第 20 章的 `concurrent.futures.Future` 不能直接 `await`，可以用 `asyncio.wrap_future()` 桥接。反过来，异步 Future 尚未完成时调用 `result()` 会报错，调用侧应直接等待它。 [Python · 可等待对象](https://docs.python.org/3.10/library/asyncio-task.html#awaitables)

## 异步下载、资源管理与执行器

### 用 asyncio 和 HTTPX 下载

这次仍下载第 20 章的 20 张图片，沿用它的主入口和文件保存函数。以 Python 3.10 为背景，`asyncio` 提供 TCP、UDP 等网络基础设施，标准库没有本例所需的异步 HTTP 客户端，因而继续使用 HTTPX。两个章节的下载器共置于原书仓库的 `20-executors/getflags` 目录，方便共享代码与数据。作者从文件末尾的入口讲起，先保留正常路径，等增强版再加入超时后的错误统计和进度显示。

**示例 21-2 · flags_asyncio.py 的入口和 supervisor**

```python
def download_many(cc_list: list[str]) -> int:
    return asyncio.run(supervisor(cc_list))

async def supervisor(cc_list: list[str]) -> int:
    async with AsyncClient() as client:
        to_do = [download_one(client, cc)
                 for cc in sorted(cc_list)]
        res = await asyncio.gather(*to_do)

    return len(res)

if __name__ == '__main__':
    main(download_many)
```

把示例 21-3 放在文件前半段，再接示例 21-2。第 20 章的 `flags.main()` 会像普通函数一样调用下载入口，因此 `download_many()` 保持同步，由它调用 `asyncio.run()` 驱动 `supervisor()`，等循环结束后取得计数。`supervisor()` 为所有下载共享一个 `AsyncClient`，并用 `async with` 界定连接池的使用范围。列表推导式为每个代码生成一个 `download_one()` 协程对象，`gather(*to_do)` 会安排执行。全部成功时，结果列表仍按传入顺序排列，取其长度就是下载项数。

默认情况下，第一个发生的异常会向外传播，其他任务并不因此自动取消。需要整组失败收尾时要显式管理任务，或使用支持结构化并发的框架接口。 [Python · gather](https://docs.python.org/3.10/library/asyncio-task.html#asyncio.gather)


<aside class="fluent-callout" data-kind="tip"><strong>版本补充 · 一项失败后怎样处理同组任务</strong>

需要在一项失败后取消其余工作时，Python 3.11 提供了 `asyncio.TaskGroup`。组内发生普通异常，退出时会请求取消其余任务，等待它们完成，再抛出异常组。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b99e2c9fda-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E4%B8%80%E9%A1%B9%E5%A4%B1%E8%B4%A5%E5%90%8E%E7%AD%89%E5%BE%85%E5%8F%A6%E4%B8%80%E9%A1%B9%E6%B8%85%E7%90%86">任务组失败实操</a>，用同一输入验证它与 `gather()` 的退场顺序。 [Python 3.11 · TaskGroup](https://docs.python.org/3.11/library/asyncio-task.html#task-groups)

</aside>


**示例 21-3 · flags_asyncio.py 的导入与下载函数**

```python
import asyncio

from httpx import AsyncClient

from flags import BASE_URL, save_flag, main

async def download_one(client: AsyncClient, cc: str):
    image = await get_flag(client, cc)
    save_flag(image, f'{cc}.gif')
    print(cc, end=' ', flush=True)
    return cc

async def get_flag(client: AsyncClient, cc: str) -> bytes:
    url = f'{BASE_URL}/{cc}/{cc}.gif'.lower()
    resp = await client.get(url, timeout=6.1,
                                  follow_redirects=True)
    return resp.read()
```

`await client.get()` 得到一个 HTTPX `Response`。普通 `get()` 已读入响应正文，因此示例可同步读取已缓冲的数据。流式下载则通常用 `async with client.stream(...)` 和异步字节迭代。这个基础版从原书保留了简化错误处理，后面的 21-6 补上状态检查和文件落盘卸载。 [HTTPX · 异步响应流](https://www.python-httpx.org/async/#streaming-responses)

#### 原生协程背后的生成器机制

<img src="/images/fluent-python/b4d5bbe458f6fea3.webp" alt="图21-1 await 调用链">

*图 21-1 · 运行器驱动应用协程，应用等待库协程，库最终等待底层事件。图示的是等待方向；低层通知就绪后，执行结果沿调用链返回。*

应用只写 `await`，调度器负责恢复协程。概念上可以类比第 17 章的 `yield from`：外层协程等待内层，内层继续等待另一层，调用链最终在计时或 I/O 等待处归还控制权。调度器驱动协程推进，并把值、异常或取消沿链传递。底层如何实现属于库的内部细节，有些部分可由 Python 或扩展模块实现。以这种组织运行的代码仍不能让阻塞函数自动变成可暂停函数。异步程序要审视整条热路径，尤其是网络、文件、解析和压缩。

原书沿下载调用链解释了改动范围。第 20 章的 `get_flag()` 调用同步 HTTPX。换成 `AsyncClient` 后，`get_flag()` 需要等待异步请求，调用它的 `download_one()` 也使用 `await`，再由 `supervisor()` 把每个下载协程交给 `gather()`。无法替换的阻塞函数，可以通过执行器移出事件循环线程。这里暂时保留的 `save_flag()` 就是后面要移出的同步写入。

### 异步上下文管理器

常见事务流程需要开始、提交或回滚。如果这些步骤包含网络通信，进入和退出都需要能够等待。示例保留原书提供的手写版，用来和 `async with` 对照。

**示例 21-4 · asyncpg 文档里的手动事务流程**

```python
tr = connection.transaction()
await tr.start()
try:
    await connection.execute("INSERT INTO mytable VALUES (1, 2, 3)")
except:
    await tr.rollback()
    raise
else:
    await tr.commit()
```

这段代码位于已有异步函数和数据库连接中。它的等价组织方式是让事务对象提供 `__aenter__()` 和 `__aexit__()`，把资源准备、回滚和提交装进协议。

```python
async with connection.transaction():
    await connection.execute("INSERT INTO mytable VALUES (1, 2, 3)")
```

两种写法都以一次事务为边界。普通 `with` 调用同步的 `__enter__()`、`__exit__()`，无法替调用者等待驱动的事务操作。`async with` 则等待 `__aenter__()` 和 `__aexit__()` 返回的可等待对象，事务开始、提交或回滚期间，其他任务可以继续推进。进入成功之后，退出方法可收到块内传播出的异常类型、实例和回溯。异步资源池可以复用连接，`AsyncClient` 也可用同一协议关闭连接池。[PEP 492 · 异步上下文](https://peps.python.org/pep-0492/#asynchronous-context-managers-and-async-with)

在 `asyncpg.Transaction` 中，进入方法等待事务开始，退出方法则根据是否收到异常来等待提交或回滚。书中 Caleb Hattingh 的旁注还指出，PostgreSQL 每条连接需要一个服务端进程，`asyncpg` 可在应用侧用连接池复用已有连接。Hattingh 指出，这样一些部署便可以省去 PgBouncer 之类的额外连接池工具。连接池解决本应用实例的复用问题，事务仍然使用已取得的连接。[asyncpg · 事务和连接池](https://magicstack.github.io/asyncpg/current/api/index.html#transactions)

同样的协议用在 `AsyncClient` 上。构建客户端、取得或释放资源时，可以通过异步进入和退出方法等待状态变化。后文「用异步生成器实现上下文管理器」还会用 `contextlib` 展示怎样用函数写出相同的进入与退出边界。

### 增强 asyncio 下载器

第 20 章的 `flags2` 系列共用命令行接口。程序在下载过程中显示进度条，结束时按结果类型汇总。异步版把这些行为移植过来，也要限制在途请求、把同步写磁盘移出循环。原书建议在本机分别改变请求数量、并发上限和服务响应条件，观察各组合的吞吐，而不是只跑一种并发数。下列输出来自原书模拟服务，本章验收使用本机固定响应重现成功和错误路径。

可用 `-h` 查看三个下载器共用的参数。`-a` 选择已知国家代码，`-e` 选择所有两字母组合，`-l` 限制本次处理数，`-m` 控制并发上限。第 20 章的本机测试端点包括 `LOCAL`、`DELAY` 和 `ERROR`。比较用时时应保持输入和服务模拟条件一致。

**示例 21-5 · flags2_asyncio.py 的原书会话**


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 flags2_asyncio.py -s ERROR -al 100 -m 100</span>
<span class="terminal-error">ERROR site: http://localhost:8002/flags</span>
<span class="terminal-output">Searching for 100 flags: from AD to LK</span>
<span class="terminal-output">100 concurrent connections will be used.</span>
<span class="terminal-output">100%|█████████████████████████████████████████| 100/100 [00:03&lt;00:00, 30.48it/s]</span>
<span class="terminal-output">--------------------</span>
<span class="terminal-output"> 52 flags downloaded.</span>
<span class="terminal-output"> 48 errors.</span>
<span class="terminal-output">Elapsed time: 3.31s</span></code></pre>


原书将这一轮的 48 个错误归为模拟服务触发的 HTTP 418 或超时。进度走完 100 项，表示每项都已得到一种结果，其中 52 项下载成功。

#### 使用 asyncio.as_completed 和线程

上一版用 `gather()` 把工作交给循环。成功时，它要等整批都完成才返回按输入顺序排列的列表。进度条则希望一项结束就更新一次。异步版的 `as_completed()` 在这里对应示例 20-16 的线程池接口。先看异步请求和单项错误处理，再看监督协程怎样使用它。

`gather()` 成功返回时一次性交付整组结果。进度条要随工作完成推进，因此这里换成 `as_completed()`。Python 3.10 的普通迭代产生用于等待下一个结果的协程。`await` 它可能需要等待，随后取得下一项状态或异常。它的对象身份也与第 20 章执行器版 `as_completed()` 返回原 Future 的做法不同。

**示例 21-6 · flags2_asyncio.py 的导入与单项任务**

```python
import asyncio
from collections import Counter
from http import HTTPStatus
from pathlib import Path

import httpx
import tqdm  # type: ignore

from flags2_common import main, DownloadStatus, save_flag

# low concurrency default to avoid errors from remote site,
# such as 503 - Service Temporarily Unavailable
DEFAULT_CONCUR_REQ = 5
MAX_CONCUR_REQ = 1000

async def get_flag(client: httpx.AsyncClient,
                   base_url: str,
                   cc: str) -> bytes:
    url = f'{base_url}/{cc}/{cc}.gif'.lower()
    resp = await client.get(url, timeout=3.1, follow_redirects=True)
    resp.raise_for_status()
    return resp.content

async def download_one(client: httpx.AsyncClient,
                       cc: str,
                       base_url: str,
                       semaphore: asyncio.Semaphore,
                       verbose: bool) -> DownloadStatus:
    try:
        async with semaphore:
            image = await get_flag(client, base_url, cc)
    except httpx.HTTPStatusError as exc:
        res = exc.response
        if res.status_code == HTTPStatus.NOT_FOUND:
            status = DownloadStatus.NOT_FOUND
            msg = f'not found: {res.url}'
        else:
            raise
    else:
        await asyncio.to_thread(save_flag, image, f'{cc}.gif')
        status = DownloadStatus.OK
        msg = 'OK'
    if verbose and msg:
        print(cc, msg)
    return status
```

请求结束才开始保存文件。文件系统操作可能阻塞，存储位于网络上时还可能等待远端 I/O。`await asyncio.to_thread(save_flag, ...)` 在线程中调用原同步函数，当前协程等待其结果，事件循环则可推进其他任务。仅当响应为 404 才转换成 `NOT_FOUND`。其他网络错误交给批次收集端，磁盘异常继续传播。需要兼容 Python 3.7 或 3.8 时，可用后文的 `run_in_executor()`。

#### 用信号量限制在途请求

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b99e2c9fda-1/">实操 · 限制并发和任务收尾</a>

<img src="/images/fluent-python/6905491104663237.webp" alt="学习补图21-A 信号量与在途请求">

*学习补图 21-A · 进入时占用一个许可。剩余许可为零的协程要等其他协程离开，发生异常时上下文退出也会归还已持有的许可。*

信号量可被多个协程共享。初始化为 `concur_req`，就能同时让相应数量的协程进入保护的代码块。`async with semaphore` 等待取得许可，退出归还它。这个计数衡量同时在途的工作，不能直接给出每秒请求量。它也不控制已经创建的任务数。长输入流可用固定工作者或有界队列管理待处理任务。

原书将信号量追溯到 Edsger W. Dijkstra 在 20 世纪 60 年代初提出的设计。锁、屏障等同步机制可以用信号量构造，标准库的 `threading`、`multiprocessing` 和 `asyncio` 各有适合自己的实现。第 20 章把 `concur_req` 用作工作线程上限。这里由 `supervisor()` 创建一个所有下载协程共享的信号量，把它传给每次 `download_one()`。

进入 `async with semaphore` 时等待 `acquire()`。计数大于零就扣一个许可，计数为零时只挂起当前任务。退出方法调用普通的 `release()`，归还许可并让等待者有机会继续。普通 `Semaphore` 允许额外释放，`BoundedSemaphore` 在计数将超过初始值时抛出 `ValueError`，方便发现多次释放。 [Python 3.10 · BoundedSemaphore](https://docs.python.org/3.10/library/asyncio-sync.html#asyncio.BoundedSemaphore)

**示例 21-7 · flags2_asyncio.py 的 supervisor 和同步入口**

```python
async def supervisor(cc_list: list[str],
                     base_url: str,
                     verbose: bool,
                     concur_req: int) -> Counter[DownloadStatus]:
    counter: Counter[DownloadStatus] = Counter()
    semaphore = asyncio.Semaphore(concur_req)
    async with httpx.AsyncClient() as client:
        to_do = [download_one(client, cc, base_url, semaphore, verbose)
                 for cc in sorted(cc_list)]
        to_do_iter = asyncio.as_completed(to_do)
        if not verbose:
            to_do_iter = tqdm.tqdm(to_do_iter, total=len(cc_list))
        error: httpx.HTTPError | None = None
        for coro in to_do_iter:
            try:
                status = await coro
            except httpx.HTTPStatusError as exc:
                error_msg = 'HTTP error {resp.status_code} - {resp.reason_phrase}'
                error_msg = error_msg.format(resp=exc.response)
                error = exc
            except httpx.RequestError as exc:
                error_msg = f'{exc} {type(exc)}'.strip()
                error = exc
            except KeyboardInterrupt:
                break
            else:
                error = None

            if error:
                status = DownloadStatus.ERROR
                if verbose:
                    url = str(error.request.url)
                    cc = Path(url).stem.upper()
                    print(f'{cc} error: {error_msg}')
            counter[status] += 1

    return counter

def download_many(cc_list: list[str],
                  base_url: str,
                  verbose: bool,
                  concur_req: int) -> Counter[DownloadStatus]:
    coro = supervisor(cc_list, base_url, verbose, concur_req)
    counts = asyncio.run(coro)

    return counts

if __name__ == '__main__':
    main(download_many, DEFAULT_CONCUR_REQ, MAX_CONCUR_REQ)
```

用第 20 章的公共模块，然后把 21-6、21-7 按顺序放进 `flags2_asyncio.py`。同步入口接收公共 `main()` 传入的参数，创建监督协程并把它交给 `asyncio.run()`，最终收回状态计数。监督协程先共用一个客户端、一组许可，再为每个国家代码建立下载协程。把 `as_completed()` 单独赋给 `to_do_iter`，这样可以按详细模式开关进度条。默认用 `len(cc_list)` 指定总量。

等待结果的 `try` 中，正常返回的是下载状态；HTTP 状态异常和网络异常进入各自的分支。`except ... as exc` 的临时绑定会在子句退出时清除，所以示例把异常存到 `error`，成功路径再置为 `None`。线程版曾用原 Future 作为字典键。书中这版普通迭代交出的等待对象有别于提交对象，所以详细模式改从异常的请求 URL 还原国家代码。它依赖示例的固定路径形状。若路径可能变化，工作任务可直接携带业务 ID。


<aside class="fluent-callout" data-kind="note"><strong>as_completed 的版本差异</strong>

书中的 Python 3.10 使用普通 `for`，每次得到的新协程与原 Task 的身份不同。Python 3.13 新增 `async for`；若传入的是 Task 或 Future，异步迭代可交回原对象。旧式普通迭代仍兼容。 [Python 3.13 · as_completed](https://docs.python.org/3.13/library/asyncio-task.html#asyncio.as_completed)

</aside>


#### 每次下载发起多项请求

如果希望保存国旗时使用国家名，就要发两次 HTTP 请求：第一次取图片，第二次取同目录的 `metadata.json`。在线程版本里可以连续调用两次，把代码、图片和名称都留在同一组局部变量中。过去写异步回调，常把一个回调套进另一个回调，才能让后一步看见前一步拿到的数据。原书称这种嵌套为 *pyramid of doom*。Python 和 JavaScript 都能用 `await` 将两步按执行顺序写在一起。

所列代码用下划线替换名称中的空格，实际上没有拼接国家代码。它将两次请求放入各自的信号量块。第一次请求失败时，无需再取元数据；两项都值得提前开始时，也可以让 `gather()` 并发调度两项请求。这样可以重叠两段网络等待，两项都成功时再一并取得结果。把持有许可的范围限定为单次 HTTP 操作，让其他在途请求有机会在两步之间推进。

**示例 21-8 · flags3_asyncio.py 的 get_country**

```python
async def get_country(client: httpx.AsyncClient,
                      base_url: str,
                      cc: str) -> str:
    url = f'{base_url}/{cc}/metadata.json'.lower()
    resp = await client.get(url, timeout=3.1, follow_redirects=True)
    resp.raise_for_status()
    metadata = resp.json()
    return metadata['country']
```

**示例 21-9 · flags3_asyncio.py 的 download_one**

```python
async def download_one(client: httpx.AsyncClient,
                       cc: str,
                       base_url: str,
                       semaphore: asyncio.Semaphore,
                       verbose: bool) -> DownloadStatus:
    try:
        async with semaphore:
            image = await get_flag(client, base_url, cc)
        async with semaphore:
            country = await get_country(client, base_url, cc)
    except httpx.HTTPStatusError as exc:
        res = exc.response
        if res.status_code == HTTPStatus.NOT_FOUND:
            status = DownloadStatus.NOT_FOUND
            msg = f'not found: {res.url}'
        else:
            raise
    else:
        filename = country.replace(' ', '_')
        await asyncio.to_thread(save_flag, image, f'{filename}.gif')
        status = DownloadStatus.OK
        msg = 'OK'
    if verbose and msg:
        print(cc, msg)
    return status
```

把这两个函数与示例 21-6 的公共部分及 21-7 的入口组成变体，用上述函数替换单项实现。原书用两个独立的信号量上下文，分别包住图像和元数据的请求，目的是尽量缩短每次持有许可的时间。也可以用 `gather()` 让两项请求同时在途，但本例图片取不到时无需再查名称，顺序等待就能省去这项请求。原书样本的国家名相对可控。实际下载系统应校验元数据字段以及由外部数据构造的文件名，给碰撞定义明确策略。这里保留原例的拼接方式，用本地样本检查两次请求和命名结果。

### 把工作交给执行器

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-4256002265-1/">实操 · 协作式取消与写文件</a>

HTTP 客户端能够等待网络响应，普通文件读写仍使用同步调用。访问磁盘往往比访问内存慢得多，使用网络附加存储时还可能进一步等待网络。若在循环线程上直接写文件，同一线程托管的其他任务都会等它返回。Python 3.9 加入 `asyncio.to_thread()` 来把函数交给线程池。若需支持作者当时提到的 3.7 或 3.8，可用执行器直接提交，再等待相应的 Future。

**示例 21-10 · 使用 run_in_executor 等待落盘**

```python
loop = asyncio.get_running_loop()
await loop.run_in_executor(None, save_flag, image, f'{cc}.gif')
```

这里补全了原书清单漏掉的 `await`。`run_in_executor()` 是普通方法，调用时提交工作并返回 Future。只调用这一行，当前协程可能在文件写好前就继续，也无法在这里接住写入异常。`to_thread()` 是协程函数，调用时只得到协程对象，等它被等待或调度后才提交工作。可运行 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-4256002265-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E4%BB%BB%E5%8A%A1%E5%9C%A8%E4%BB%80%E4%B9%88%E6%97%B6%E5%80%99%E6%8F%90%E4%BA%A4">线程提交时机实操</a>，分别观察两个入口。

传入 `None` 使用默认线程池。要传关键字参数，可先用 `functools.partial()` 绑定，`to_thread()` 则直接接受。原书建议由 `supervisor` 创建一个进程池供多个协程复用，把启动成本分摊到多次纯 Python 重计算上。


<aside class="fluent-callout" data-kind="tip"><strong>取消等待和停止工作是两个动作</strong>

运行中的线程任务通常继续执行。取消正在等待 `to_thread()` 的任务，只让该协程结束等待。实际工作需要自身的超时、停止信号或其他释放机制。关闭循环或执行器时，未结束的工作可能延迟整个程序退出。 [Python · 执行器与异步循环](https://docs.python.org/3.10/library/asyncio-eventloop.html#asyncio.loop.run_in_executor)

</aside>


`asyncio` 自己也使用执行器。前面 `loop.getaddrinfo()` 等待 DNS 时，底层调用了同步的 `socket.getaddrinfo()`。库可以把阻塞步骤藏在执行器里，对外仍提供统一的协程接口。原书举了当时 MongoDB 的 Motor 驱动。它用线程池承载数据库通信，对应用提供 `async`/`await` 接口。开发者 A. Jesse Jiryu Davis 在《Response to “Asynchronous Python and Databases”》中解释了这项设计。在他测量的数据库驱动场景里，采用线程池反而更快。这个例子说明，异步接口和内部实现可以分别选择，性能仍需按实际工作负载测量。

## 异步服务、迭代器与生成器

### 编写 asyncio 服务

后面两个程序用一份索引支持 Unicode 字符名查询。先看用 FastAPI 的 HTTP 服务，再看用标准库的 TCP 服务。搜索逻辑由 `charindex.py` 提供，可从原书仓库取到，正文主要讲它怎样接入两种服务。 [Mojifinder 原书目录](https://github.com/fluentpython/example-code-2e/tree/cf3161ca006b106bfc0ba698e9135e9cdfb51e55/21-async/mojifinder)

<img src="/images/fluent-python/34fffa8d8e7f9739.webp" alt="图21-2 Unicode 山字查询">

*图 21-2 · 原书的 mountain 查询找到了 8 个字符。图中只列三项；Unicode 版本升级或索引范围变化可能影响总数。*


<details class="fluent-callout" data-kind="example"><summary>展开原书 mountain 查询的完整结果</summary>


| 码点 | 字符 | Unicode 名称 |
| --- | --- | --- |
| `U+2636` | ☶ | TRIGRAM FOR MOUNTAIN |
| `U+26F0` | ⛰ | MOUNTAIN |
| `U+2F2D` | ⼭ | KANGXI RADICAL MOUNTAIN |
| `U+4DF3` | ䷳ | HEXAGRAM FOR THE KEEPING STILL MOUNTAIN |
| `U+1F3D4` | 🏔 | SNOW CAPPED MOUNTAIN |
| `U+1F69E` | 🚞 | MOUNTAIN RAILWAY |
| `U+1F6A0` | 🚠 | MOUNTAIN CABLEWAY |
| `U+1F6B5` | 🚵 | MOUNTAIN BICYCLIST |

</details>



<aside class="fluent-callout" data-kind="note"><strong>InvertedIndex 如何搜索</strong>

倒排索引通常将词映射到包含它的文档集合。在这个示例中，每个 Unicode 字符就是一份文档。原书中的 `InvertedIndex` 用 `defaultdict` 建索引，例如把 U+0037（DIGIT SEVEN）加入 `DIGIT` 和 `SEVEN` 两个条目。在 Python 3.9.1 自带的 Unicode 13.0.0 数据中，`DIGIT` 对应 868 个字符，`SEVEN` 对应 143 个，其中还有 U+1F556（CLOCK FACE SEVEN OCLOCK）和 U+2790（DINGBAT NEGATIVE CIRCLED SANS-SERIF DIGIT SEVEN）。

查询 `cat face` 时，分别找到 `CAT` 和 `FACE` 的集合，再取交集。示例中，`face` 有 171 项，`cat` 有 14 项，交集有 10 项。一个结果是 U+101EC（PHAISTOS DISC SIGN CAT），这个符号来自在克里特岛出土的费斯托斯圆盘。作者的终端字体缺少这个字形，所以截图显示为占位符。

</aside>


<img src="/images/fluent-python/5602958a11271786.webp" alt="图21-3 字符名倒排索引">

#### FastAPI Web 服务

FastAPI 建立在 Starlette 的 ASGI 能力之上。它从路由、类型和响应模型生成 OpenAPI 文档。`GET /search` 的路由路径没有包含 `q`，因此示例中的 `q: str` 是查询串参数，例如 `/search?q=cat`。由于没有默认值，省略 `q` 会返回 HTTP 422。根路由先发送 `form.html`，之后页面里的 JavaScript 请求搜索接口并用返回数据更新表格，每次查询都在同一个页面完成。这种组织方式叫作单页应用。`form.html` 共 81 行，其中 54 行 JavaScript 用于和服务器通信及填充表格，未使用前端框架。JSON 契约可以在 `/openapi.json` 检查，交互文档在 `/docs`。

<img src="/images/fluent-python/ca674332f5c6edbe.webp" alt="图21-4 OpenAPI 搜索接口契约">

*图 21-4 · `q` 是必填查询参数。成功返回 JSON 数组，数组中的每项有字符和名称两个字段。*

**示例 21-11 · web_mojifinder.py 的完整后端**

```python
from pathlib import Path
from unicodedata import name

from fastapi import FastAPI
from fastapi.responses import HTMLResponse
from pydantic import BaseModel

from charindex import InvertedIndex

STATIC_PATH = Path(__file__).parent.absolute() / 'static'

app = FastAPI(
    title='Mojifinder Web',
    description='Search for Unicode characters by name.',
)

class CharName(BaseModel):
    char: str
    name: str

def init(app):
    app.state.index = InvertedIndex()
    app.state.form = (STATIC_PATH / 'form.html').read_text()

init(app)

@app.get('/search', response_model=list[CharName])
async def search(q: str):
    chars = sorted(app.state.index.search(q))
    return ({'char': c, 'name': name(c)} for c in chars)

@app.get('/', response_class=HTMLResponse, include_in_schema=False)
def form():
    return app.state.form


```

将原书 `charindex.py` 与 `static/form.html` 放在脚本旁后，本地可用 `python3 -m uvicorn web_mojifinder:app --host 127.0.0.1 --port 8000` 启动。`web_mojifinder:app` 指模块名和其中的 ASGI 应用对象。原书在开发时加了 `--reload` 以便修改文件后重载。模块无需定义 `main()`，由 ASGI 服务器导入和驱动。原书脚注还列举了也能担任这个角色的 Hypercorn 和 Daphne。

`init()` 在模块加载时构建索引、读取 HTML，并将两者附加到 `app.state`。这样每个请求都能复用现有索引。示例的 `search()` 实际返回一个产出字典的生成器，`response_model=list[CharName]` 规定客户端最终收到的结构。Pydantic 用 `BaseModel` 子类中的类型标注做运行时验证。FastAPI 利用这个模型筛选、序列化结果，并生成文档。装饰器的 `response_model` 还允许函数返回类型标注描述实际交出的 Python 对象。

根路由用普通 `def` 返回缓存的 HTML，本例也可把不含 `await` 的 `search()` 写成普通函数。原书用 `async def` 演示 ASGI 框架怎样接入原生协程。实际端点访问数据库或远程服务时，可在协程里等待异步客户端。这里的同步查询仍占用运行它的线程。[FastAPI · 响应模型](https://fastapi.tiangolo.com/tutorial/response-model/)


<aside class="fluent-callout" data-kind="note"><strong>原书部署旁注</strong>

示例把静态页放在应用里，方便独立运行。原书列举了用反向代理或负载均衡器分发静态资源的做法，有条件时还可以使用 CDN。Traefik 是书中举的边缘路由器，负责接收请求并将其交给相应的组件。

</aside>


#### asyncio TCP 服务

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b767eeb914-1/">实操 · 两个本机客户端与收尾</a>

TCP 只提供有序字节流。这里建立简单的按行协议：服务端写入提示，客户端发一行查询，服务端回传若干结果行和汇总。每个连接有自己的 `StreamReader` 和 `StreamWriter`。原书使用 Telnet，普通本机文本测试也可用 Netcat。

<img src="/images/fluent-python/23e15a9fdfd1a023.webp" alt="图21-5 TCP 查询 fire">

*图 21-5 · 教材里的 fire 查询。此处展示结果节选。设置合适的终端字体可阅读字符；终端是否能显示某个字形不影响码点。*


<details class="fluent-callout" data-kind="example"><summary>展开终端里的全部 11 项</summary>



<pre class="fluent-terminal"><code><span class="terminal-output">?&gt; fire</span>
<span class="terminal-output">U+2632  ☲  TRIGRAM FOR FIRE</span>
<span class="terminal-output">U+2EA3  ⺣  CJK RADICAL FIRE</span>
<span class="terminal-output">U+2F55  ⽕  KANGXI RADICAL FIRE</span>
<span class="terminal-output">U+322B  ㈫  PARENTHESIZED IDEOGRAPH FIRE</span>
<span class="terminal-output">U+328B  ㊋  CIRCLED IDEOGRAPH FIRE</span>
<span class="terminal-output">U+4DDD  ䷝  HEXAGRAM FOR THE CLINGING FIRE</span>
<span class="terminal-output">U+1F525 🔥  FIRE</span>
<span class="terminal-output">U+1F692 🚒  FIRE ENGINE</span>
<span class="terminal-output">U+1F6F1 🛱  ONCOMING FIRE ENGINE</span>
<span class="terminal-output">U+1F702 🜂  ALCHEMICAL SYMBOL FOR FIRE</span>
<span class="terminal-output">U+1F9EF 🧯  FIRE EXTINGUISHER</span>
<span class="terminal-output">────────────────────────────────────────── 11 found</span></code></pre>


</details>


**示例 21-12 · TCP 服务器的启动与主入口**

```python
async def supervisor(index: InvertedIndex, host: str, port: int) -> None:
    server = await asyncio.start_server(
        functools.partial(finder, index),
        host, port)

    socket_list = cast(tuple[TransportSocket, ...], server.sockets)
    addr = socket_list[0].getsockname()
    print(f'Serving on {addr}. Hit CTRL-C to stop.')
    await server.serve_forever()

def main(host: str = '127.0.0.1', port_arg: str = '2323'):
    port = int(port_arg)
    print('Building index.')
    index = InvertedIndex()
    try:
        asyncio.run(supervisor(index, host, port))
    except KeyboardInterrupt:
        print('\nServer shut down.')

if __name__ == '__main__':
    main(*sys.argv[1:])
```

服务器用 `partial(finder, index)` 绑定共享索引，剩余参数就是 `start_server()` 传入的 reader 和 writer。默认情况下，`start_server()` 返回时已经开始接收连接，每个新连接会启动它自己的 `finder()`。主协程继续等待 `serve_forever()` 保持服务运行。省掉这一步，`supervisor()` 会直接返回，`asyncio.run()` 随即收尾。`main()` 在进入循环前构建索引，默认在本机回环地址监听。原书没有为构建索引另外启动线程。审阅者 Leonardo Rochael 提出，可以把构建交给执行器，使服务器早点开始监听；作者认为这项服务唯一的功能就是查询索引，因此提前接受请求的收益有限。示例中的 `cast` 来自原书写作时对 `Server.sockets` 的类型标注差异，只影响类型检查。原书脚注记载，typeshed 的 #5535 已在 2021 年 10 月关闭，但Mypy 当时还没有发布含此修正的新版本。

**示例 21-13 · 原书 TCP 服务端会话记录**


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 tcp_mojifinder.py</span>
<span class="terminal-output">Building index.</span>
<span class="terminal-output">Serving on (&#39;127.0.0.1&#39;, 2323). Hit Ctrl-C to stop.</span>
<span class="terminal-output"> From (&#39;127.0.0.1&#39;, 58192): &#39;cat face&#39;</span>
<span class="terminal-output">    To (&#39;127.0.0.1&#39;, 58192): 10 results.</span>
<span class="terminal-output">  From (&#39;127.0.0.1&#39;, 58192): &#39;fire&#39;</span>
<span class="terminal-output">    To (&#39;127.0.0.1&#39;, 58192): 11 results.</span>
<span class="terminal-output">  From (&#39;127.0.0.1&#39;, 58192): &#39;\x00&#39;</span>
<span class="terminal-output">Close (&#39;127.0.0.1&#39;, 58192).</span>
<span class="terminal-output">^C</span>
<span class="terminal-output">Server shut down.</span>
<span class="terminal-output">$</span></code></pre>


作者的机器在打印 `Building index.` 后约用 0.6 秒构建索引，之后 `supervisor()` 才报告监听地址。操作系统为 Telnet 客户端分配了临时端口 58192。客户端先查 `cat face`，再查 `fire`，服务端分别回送 10 项和 11 项。作者在客户端终端按下 Ctrl-C 后，服务端日志中的查询值为 `'\x00'`，这个值触发了该连接的退出分支。这个 `finder()` 关闭连接后，监听协程仍在等待新连接。最下面的 `^C` 来自服务端终端，它取消 `serve_forever()` 的等待，随后程序结束。

**示例 21-14 · 接收请求的 finder**

```python
import asyncio
import functools
import sys
from asyncio.trsock import TransportSocket
from typing import cast

from charindex import InvertedIndex, format_results

CRLF = b'\r\n'
PROMPT = b'?> '

async def finder(index: InvertedIndex,
                 reader: asyncio.StreamReader,
                 writer: asyncio.StreamWriter) -> None:
    client = writer.get_extra_info('peername')
    while True:
        writer.write(PROMPT)  # can't await!
        await writer.drain()  # must await!
        data = await reader.readline()
        if not data:
            break
        try:
            query = data.decode().strip()
        except UnicodeDecodeError:
            query = '\x00'
        print(f' From {client}: {query!r}')
        if query:
            if ord(query[:1]) < 32:
                break
            results = await search(query, index, writer)
            print(f'   To {client}: {results} results.')

    writer.close()
    await writer.wait_closed()
    print(f'Close {client}.')
```

`writer.write()` 向发送缓冲区排入字节。`await writer.drain()` 在流控要求暂停时等待缓冲回落。返回时表示发送方可以继续写。`await reader.readline()` 读到换行后返回一行，遇到 EOF 时也可能交付缓冲中的最后一段非空数据。只有缓冲已空又遇到 EOF 才返回 `b''`，单独的空行则是 `b'\n'`。可运行 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b767eeb914-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E5%8C%BA%E5%88%86%E5%88%86%E6%AE%B5%E3%80%81%E7%A9%BA%E8%A1%8C%E5%92%8C-EOF">读行边界实操</a>。[Python 3.10 · StreamReader.readline](https://docs.python.org/3.10/library/asyncio-stream.html#asyncio.StreamReader.readline)

原书处理函数把解码失败当作 `'\x00'`，并用首字符的码点是否小于 32 判断要不要结束。空白行经 `strip()` 后跳过搜索并进入下一轮。退出循环后先调用 `close()`，再等待 `wait_closed()`。需要覆盖传输异常的实现，可以在 `finally` 中管理该连接的关闭。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 先停止接纳新连接，再处理现有连接</strong>

`server.close()` 关闭监听套接字，已经接入的流仍可以继续读写。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b767eeb914-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E5%81%9C%E6%AD%A2%E7%9B%91%E5%90%AC%E5%90%8E%E5%AE%8C%E6%88%90%E5%9C%A8%E9%80%94%E8%AF%B7%E6%B1%82">TCP 服务停机实操</a>，验证新的连接请求会失败，已有客户端仍能读完响应。 [Python 标准库 · Server.close](https://docs.python.org/3.14/library/asyncio-eventloop.html#asyncio.Server.close)

</aside>


**示例 21-15 · 发送搜索结果的 search**

```python
async def search(query: str,
                 index: InvertedIndex,
                 writer: asyncio.StreamWriter) -> int:
    chars = index.search(query)
    lines = (line.encode() + CRLF for line
                in format_results(chars))
    writer.writelines(lines)
    await writer.drain()
    status_line = f'{"─" * 66} {len(chars)} found'
    writer.write(status_line.encode() + CRLF)
    await writer.drain()
    return len(chars)
```

将示例 21-14 放在文件顶部，再加入 21-15 和 21-12。查询结果按 UTF-8 编码，各字段以制表符隔开，例如 `b'U+0039\t9\tDIGIT NINE\r\n'`。同步的 `writer.writelines()` 接收这些字节，随后等待流控，再发送汇总行。索引查询仍在循环线程执行。大型结果可分段写，再按需等待 `drain()`。书中这个实现使用高层 Streams API，`asyncio` 也提供受 Twisted 启发的较低层 Transports and Protocols API。

### 异步迭代与异步可迭代对象

原生 `async for` 从 `__aiter__()` 得到异步迭代器。每次等待 `__anext__()` 返回下一项；遇到 `StopAsyncIteration` 才表示结束。类似同步协议，一个可迭代对象可以选择每次创建新迭代器，单个迭代器则保存迭代状态。

`__aiter__()` 是普通方法，调用时直接交出异步迭代器。迭代器自身通常也实现 `__aiter__()` 并返回 `self`。`__anext__()` 返回可等待对象，通常由协程方法生成。等待它可以得到下一项，也可能传播表示耗尽的 `StopAsyncIteration`。

原书引用 `aiopg` 的 PostgreSQL 游标示例。`await aiopg.create_pool(dsn)` 建立连接池。外层 `async with pool.acquire() as conn` 借出连接，内层 `async with conn.cursor() as cur` 打开游标。用 `await cur.execute("SELECT 1")` 发出查询，再用 `async for row in cur` 将各行加到列表。示例最后断言结果是 `[(1,)]`。实际查询可能返回成千上万行，具体缓存和读取策略由驱动决定。如果取下一行需要从网络等待更多数据，异步迭代可以把执行机会交回循环。[aiopg 文档](https://aiopg.readthedocs.io/en/stable/)

#### 异步生成器函数

相比手写 `__aiter__()` 和 `__anext__()`，`async def` 配合 `yield` 能直接表达异步生成器。`await` 等待工作，`yield` 将已获得的值交给消费者。原书把域名检查改造成异步序列，以便其他模块复用。

从 Python 3.8 起，可以在含有 `domainlib.py` 的目录运行 `python3 -m asyncio`。这个交互环境会导入 `asyncio` 并运行事件循环，支持在顶层输入 `await`、`async for` 与 `async with`。原书的启动提示中自动显示了 `>>> import asyncio`。

**示例 21-16 · 在异步 REPL 中试用 domainlib.py**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; await asyncio.sleep(3, &#39;Rise and shine!&#39;)</span>
<span class="terminal-output">&#39;Rise and shine!&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; from domainlib import *</span>
<span class="terminal-input">&gt;&gt;&gt; await probe(&#39;python.org&#39;)</span>
<span class="terminal-output">Result(domain=&#39;python.org&#39;, found=True)</span>
<span class="terminal-input">&gt;&gt;&gt; names = &#39;python.org rust-lang.org golang.org no-lang.invalid&#39;.split()</span>
<span class="terminal-input">&gt;&gt;&gt; async for result in multi_probe(names):</span>
<span class="terminal-input">...     print(*result, sep=&#39;\t&#39;)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">golang.org      True</span>
<span class="terminal-output">no-lang.invalid False</span>
<span class="terminal-output">python.org      True</span>
<span class="terminal-output">rust-lang.org   True</span>
<span class="terminal-input">&gt;&gt;&gt;</span></code></pre>


`asyncio.sleep(3, 'Rise and shine!')` 在计时器到期后返回第二个实参。单项 `probe()` 返回名为 `Result` 的具名元组，`multi_probe()` 则按完成情况交付多个这样的元组。域名状态与顺序是原书当时的记录。测试可用保留的 `.invalid` 后缀或本机解析替身。[RFC 6761](https://www.rfc-editor.org/rfc/rfc6761#section-6.4)

**示例 21-17 · 继续对比协程与异步生成器**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; probe(&#39;python.org&#39;)</span>
<span class="terminal-output">&lt;coroutine object probe at 0x10e313740&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; multi_probe(names)</span>
<span class="terminal-output">&lt;async_generator object multi_probe at 0x10e246b80&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; for r in multi_probe(names):</span>
<span class="terminal-input">...     print(r)</span>
<span class="terminal-input">...</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">TypeError: &#39;async_generator&#39; object is not iterable</span></code></pre>


异步生成器不支持普通 `for`。直接调用原生协程函数只会得到对象，若临时创建却不运行，练习时可以显式关闭它以避免未等待警告。

##### 实现一个异步生成器

**示例 21-18 · domainlib.py 的 probe 和 multi_probe**

```python
import asyncio
import socket
from collections.abc import Iterable, AsyncIterator
from typing import NamedTuple, Optional


class Result(NamedTuple):
    domain: str
    found: bool


OptionalLoop = Optional[asyncio.AbstractEventLoop]


async def probe(domain: str, loop: OptionalLoop = None) -> Result:
    if loop is None:
        loop = asyncio.get_running_loop()
    try:
        await loop.getaddrinfo(domain, None)
    except socket.gaierror:
        return Result(domain, False)
    return Result(domain, True)


async def multi_probe(domains: Iterable[str]) -> AsyncIterator[Result]:
    loop = asyncio.get_running_loop()
    coros = [probe(domain, loop) for domain in domains]
    for coro in asyncio.as_completed(coros):
        result = await coro
        yield result
```

`probe()` 收集单项状态。`multi_probe()` 开始被消费时获取一次事件循环，并传给同一批的各个查询。随后由 `as_completed()` 安排重叠的工作，再依次等待每个完成结果并用 `yield` 交给调用者。循环内的两行也可以写成 `yield await coro`。若消费者提前退出，原书版本的已安排工作仍可能继续。由生成器负责管理这些任务时，应保留任务引用并在 `finally` 中等待退出。调用方可用 `async with aclosing(...)` 确保提前停止时也等待生成器清理。见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b99e2c9fda-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E5%9C%A8%E8%AF%B7%E6%B1%82%E4%B8%8A%E4%B8%8B%E6%96%87%E5%86%85%E5%85%B3%E9%97%AD%E5%BC%82%E6%AD%A5%E7%94%9F%E6%88%90%E5%99%A8">异步生成器清理实操</a>。


**示例 21-19 · 用 domainlib 写命令行检查器**

```python
#!/usr/bin/env python3
import asyncio
import sys
from keyword import kwlist

from domainlib import multi_probe


async def main(tld: str) -> None:
    tld = tld.strip('.')
    names = (kw for kw in kwlist if len(kw) <= 4)
    domains = (f'{name}.{tld}'.lower() for name in names)
    print('FOUND\t\tNOT FOUND')
    print('=====\t\t=========')
    async for domain, found in multi_probe(domains):
        indent = '' if found else '\t\t'
        print(f'{indent}{domain}')


if __name__ == '__main__':
    if len(sys.argv) == 2:
        asyncio.run(main(sys.argv[1]))
    else:
        print('Please provide a TLD.', f'Example: {sys.argv[0]} COM.BR')
```

`domaincheck.py` 接收顶级域或后缀。`main()` 使用长度不超过四个字符的 Python 关键字，拼上后缀并转换为小写，再用一个异步循环消费 `multi_probe()` 产出的 `Result`。`Result` 是具名元组，既能按 `(domain, found)` 解包，也能访问同名属性。输出列靠制表符区分查到和未查到。这个结构把单个解析任务、结果迭代器和 CLI 分成可复用层次。

原书的 `net` 示例输出如下，缩进一列表示当时没有解析到的域名。


<pre class="fluent-terminal"><code><span class="terminal-input">$ ./domaincheck.py net</span>
<span class="terminal-output">FOUND           NOT FOUND</span>
<span class="terminal-output">=====           =========</span>
<span class="terminal-output">in.net</span>
<span class="terminal-output">del.net</span>
<span class="terminal-output">true.net</span>
<span class="terminal-output">for.net</span>
<span class="terminal-output">is.net</span>
<span class="terminal-output">                none.net</span>
<span class="terminal-output">try.net</span>
<span class="terminal-output">                from.net</span>
<span class="terminal-output">and.net</span>
<span class="terminal-output">or.net</span>
<span class="terminal-output">else.net</span>
<span class="terminal-output">with.net</span>
<span class="terminal-output">if.net</span>
<span class="terminal-output">as.net</span>
<span class="terminal-output">                elif.net</span>
<span class="terminal-output">                pass.net</span>
<span class="terminal-output">                not.net</span>
<span class="terminal-output">                def.net</span></code></pre>


##### 用异步生成器实现上下文管理器

`@asynccontextmanager` 从 Python 3.7 起提供，让一个恰好产出一次的异步生成器实现异步上下文协议。`yield` 前面是进入时的工作，产出值给到 `as`。退出时会推进生成器，若代码块失败，退出协议会把异常送回暂停的 `yield`。必须在失败路径执行的清理应放在 `finally`。下例是原书引用的 Caleb Hattingh 示例，用执行器处理同步的请求和统计更新。作者将取得循环的方式调整为 `get_running_loop()`。

**示例 21-20 · asynccontextmanager 与 run_in_executor**

```python
from contextlib import asynccontextmanager

@asynccontextmanager
async def web_page(url):
    loop = asyncio.get_running_loop()
    data = await loop.run_in_executor(
        None, download_webpage, url)
    yield data
    await loop.run_in_executor(None, update_stats, url)

async with web_page('google.com') as data:
    process(data)
```

这段代码展示了怎样在异步上下文管理器中把同步调用交给线程。`download_webpage`、`update_stats` 和 `process` 由应用实现。原书假设 `download_webpage` 使用同步的 Requests 库。学习时可换成本地函数。原书把统计更新放在 `yield` 后，只有正常流一定经过该行。若统计是必须维护的离开计数，可把它放到 `finally`。 [Python · asynccontextmanager](https://docs.python.org/3.10/library/contextlib.html#contextlib.asynccontextmanager)

##### 异步生成器与原生协程

| 写法 | 调用所得对象 | 常用驱动方法 |
| --- | --- | --- |
| `async def f(): return value` | 原生协程对象 | `await f()` |
| `async def g(): yield value` | 异步生成器对象 | `async for item in g()` |

异步生成器可以 `return` 结束，但不能用 `return value` 通报最后的结果。`yield from` 也不能用于原生异步函数；要逐项委托，可以写一层 `async for` 和 `yield`。

### 异步推导式和异步生成器表达式

PEP 530 把 `async for` 扩展到推导式，并允许在合适的异步上下文中用 `await`。异步生成器表达式构造的是惰性对象。可在普通函数中构造带 `async for` 的异步生成器表达式，再交给异步调用方消费。含挂起操作的容器推导式则要在能等待的上下文运行。 [PEP 530](https://peps.python.org/pep-0530/)

#### 定义与使用异步生成器表达式

在 `multi_probe()` 的结果上保留解析成功的域名，既可写成循环函数，也可写为生成器表达式。构造表达式时并不会立刻跑完异步输入。

```python
ok_names = (name async for name, ok in multi_probe(domains) if ok)
```

在异步函数内，使用 `async for name in ok_names` 即可消费。

#### 异步推导式

```python
async def collect(domains):
    found = [name async for name, ok in multi_probe(domains) if ok]
    statuses = {name: ok async for name, ok in multi_probe(domains)}
    return found, statuses
```

列表、集合、字典都能从异步源收集数据。推导式消费整个源后返回容器。PEP 530 的奇数筛选示例可写成 `[i async for i in source if i % 2]`。元素表达式和筛选条件也都可以等待协程，例如 `{name for name in names if (await probe(name)).found}`。括号让属性访问作用在等待结果上。

原书用同一份排序后的域名比较 `await asyncio.gather(*[probe(name) for name in names])` 与 `[await probe(name) for name in names]`。两者都按输入顺序给出列表。前者会调度多个查询，后者等当前查询返回才开始下一项。如果用 `return_exceptions=True` 收集异常，结果列表中的异常也需要逐项处理。要在单项失败时取消同组工作，可以用前面介绍的任务组。

### asyncio 之外的 async · Curio

`async` 和 `await` 属于 Python 语言，Curio 用另一套框架驱动同一种原生协程。`asyncio` 随 Python 3.4 发布，早期用 `yield from` 驱动协程。David Beazley 从已有 `async` 和 `await` 的语言版本出发设计 Curio，直接用异步上下文管理器和异步迭代器组织 `TaskGroup`。原书用第一个域名示例演示如何在作用域内创建任务和收集完成结果。

**示例 21-21 · 用 Curio 改写 blogdom.py**

```python
#!/usr/bin/env python3
from curio import run, TaskGroup
import curio.socket as socket
from keyword import kwlist

MAX_KEYWORD_LEN = 4


async def probe(domain: str) -> tuple[str, bool]:
    try:
        await socket.getaddrinfo(domain, None)
    except socket.gaierror:
        return (domain, False)
    return (domain, True)

async def main() -> None:
    names = (kw for kw in kwlist if len(kw) <= MAX_KEYWORD_LEN)
    domains = (f'{name}.dev'.lower() for name in names)
    async with TaskGroup() as group:
        for domain in domains:
            await group.spawn(probe, domain)
        async for task in group:
            domain, found = task.result
            mark = '+' if found else ' '
            print(f'{mark} {domain}')

if __name__ == '__main__':
    run(main())
```

`run()` 是 Curio 的入口，`TaskGroup` 管理组内任务。这个示例通过 Curio 的异步 socket 查询解析，用 `group.spawn()` 提交，再通过任务组的异步迭代取得已完成任务。原书还举了 `TaskGroup(wait=all)`，退出上下文后从 `g.results` 收集结果。结构化并发借鉴了结构化程序设计的想法，用一个作用域管理一组子任务的创建、结束及失败传播。

原书还介绍 Curio 怎样和线程协作。`await spawn_thread(func, ...)` 返回接口类似 `Task` 的 `AsyncThread`。线程里可以通过大写的 `AWAIT(coro)` 调用协程。`UniversalQueue` 和 `UniversalEvent` 可以让同一进程中不同线程上的 Curio 和 `asyncio` 互通。协程中使用这两类对象的方法时，需要在调用前加 `await`。

作者在 2021 年 10 月写作时提到 HTTPX 是首个兼容 Curio 的 HTTP 客户端，并推荐 Curio 仓库里的 WebSocket 和 Happy Eyeballs 示例。后一个示例实现 RFC 8305 的并发连接算法，允许在 IPv6 连接迟迟未成功时快速尝试 IPv4。作者当时尚未发现支持 Curio 的异步数据库库。Curio 也启发了 Nathaniel J. Smith 设计 Trio。在书中，标准库任务组还是未来方向，PEP 654 的动机已经提到 Trio 的 nursery。Python 3.11 把 `asyncio.TaskGroup` 加入标准库，它有自己的接口和异常传播规则。[PEP 654](https://peps.python.org/pep-0654/#motivation) · [Python 3.11 · TaskGroup](https://docs.python.org/3.11/library/asyncio-task.html#task-groups)

## 异步类型标注与模型边界

### 异步对象的类型提示

当函数写成 `async def probe(domain: str) -> tuple[str, bool]:`，箭头后的类型是 `await probe(...)` 的结果。若参数需要任何可等待对象，可用 `Awaitable[T]`；需要描述协程对象的完整协议时，用 `Coroutine[YieldType, SendType, ReturnType]`。

| 类型 | 数据方向与用途 |
| --- | --- |
| `Awaitable[T]` | 等待后得到 `T` |
| `Coroutine[Y, S, R]` | 原生协程对象的协议，`R` 为返回类型 |
| `AsyncIterable[T]` | 能提供异步迭代器 |
| `AsyncIterator[T]` | 异步取出 `T` |
| `AsyncGenerator[Y, S]` | 产出 `Y`，可经 `asend()` 送入 `S` |
| `AsyncContextManager[T]` | 进入时提供 `T`，可用 `typing.AsyncContextManager` 或 `contextlib.AbstractAsyncContextManager` |

从对象输出的参数通常处于协变位置。送入生成器或协程的参数是逆变位置。具体到异步生成器，`AsyncGenerator[Y, S]` 的 `S` 对应 `asend()`，是最后一个类型参数。对 `Coroutine[Y, S, R]`，`S` 对应 `send()`，位于中间。异步生成器只逐项产出，也就没有额外的终结返回值参数。Python 3.9 起常用迭代和等待协议可从 `collections.abc` 导入。[Python · collections.abc](https://docs.python.org/3.10/library/collections.abc.html) · [Python · contextlib](https://docs.python.org/3.10/library/contextlib.html)

### 异步的工作原理与局限

应用可以把异步调度的优势理解为缩短处于等待中的空闲。如果磁盘、数据库或网络还未响应，事件循环可以推进别的工作。原书借 Ryan Dahl 的演示，将不同设备的访问用一个放大的时间比例表示。

#### 在阻塞调用等待时推进其他任务

Node.js 的创建者 Ryan Dahl 在《Introduction to Node.js》里用文件和网络操作说明阻塞的代价。他的出发点是，执行线程等待 I/O 返回时无法推进同一线程上的其他工作。下表用 CPU 周期表示读取延迟，最后一列按同一倍率放大，便于比较。

**表 21-1 · 不同设备的读取延迟与等比例时间**

| 设备 | CPU 周期 | 按每周期 1 秒换算 |
| --- | ---: | ---: |
| L1 缓存 | 3 | 3 秒 |
| L2 缓存 | 14 | 14 秒 |
| 内存 | 250 | 250 秒 |
| 磁盘 | 41,000,000 | 约 1.3 年 |
| 网络 | 240,000,000 | 约 7.6 年 |

原书参照 Ryan Dahl 的《Introduction to Node.js》演示解释数量级差异。用一颗每秒十亿周期的假想 CPU 计算，忽略并行和重叠，同样一秒可容纳约 3.33 亿次三周期等待，或约 4 次表中的网络等待。按一周期放大为一秒，后者的一次读取便相当于约 7.6 年。实际延迟随设备和网络而变。这个对比说明，把等待期间的执行机会交回调度器，可以让其他工作继续推进。

#### 「I/O 密集型系统」的误区

即使大部分操作时间花在等待，一条业务链也可能包含同步 JSON 解析、模板填充、压缩或复杂运算。CPU 密集的部分会暂时占用事件循环。随着请求量增加，很多短时间计算叠加起来也能拉高等待延迟。

#### 避免 CPU 密集型陷阱

原书建议为有规模的 Python 系统建立自动化性能回归测试，尽早捕捉延迟增长。这个建议也适用于受全局解释器锁（GIL）限制的线程程序。等到开发团队日常使用时已经感觉系统变慢，修复往往需要改动更多组件。

1. 将 CPU 密集任务交给 Python 进程池。
2. 将任务交给外部任务队列。原书建议从项目早期就完成选型和接入，让团队遇到这类工作时有可用的执行路径。
3. 用 Cython、C、Rust 等可编译为机器码的工具重写热点，通过 Python/C API 接入，并在合适的计算区域释放 GIL。
4. 如果可以接受当前代价，把性能数据和决策记录下来，日后可以重新评估。原书把这类选择归入技术债。

判断时先测实际热点，再看传递任务的数据成本，以及调用方能否接受稍后取结果。

### 本章小结

本章开头引用《RabbitMQ in Action》提醒读者，异步程序若在事件循环上执行长时间阻塞的调用，其他任务也得等它结束。作者借这句话说明两点。架构上，可以把慢工作交给其他执行单元，简单时用线程，规模更大时也可用分布式任务队列。代码层面，一旦调用链需要等待异步函数，就可能需要在更多位置使用 `async def`、`await`、`async with` 和 `async for`，原先直接调用的同步库也要重新考虑如何接入。

第 19 章用转轮演示了基本现象。本章主要研究原生协程，先用 `blogdom.py` 同时查询多个域名，再介绍可等待对象。阅读 `flags_asyncio.py` 时，我们第一次在实际程序里看到异步上下文管理器。

更完整的下载器用 `asyncio.as_completed()` 按完成情况取得结果，并用 `loop.run_in_executor()` 将阻塞工作交给执行器。下载还需要限制同时进行的请求数，因此本章加入了信号量。

服务端部分使用同一份 Unicode 索引。一个版本用 FastAPI 提供 Web 服务，另一个版本只用 `asyncio` 和 TCP。随后讨论异步迭代与可异步迭代对象，包括 `async for`、Python 的异步交互环境、异步生成器、异步生成器表达式和异步推导式。

最后用 Curio 重写 `blogdom.py`，展示 Python 的异步语法可以配合不同的运行时。Curio 的例子也用到了结构化并发，让同组任务的生命周期更清楚。章末回到异步编程的主要吸引力，并说明即使程序经常等待 I/O，也仍要处理占用 CPU 的部分。

### 延伸阅读

- David Beazley 在 PyOhio 2016 的《Fear and Awaiting in Async》中现场编写了用 `.send(None)` 驱动协程的 `run()`，用少量代码展示协程的行为，演讲末尾才引出 Curio。当时的 Python 还不能在推导式中使用 `await`，同年发布的 Python 3.6 通过 PEP 530 加入了这一能力。
- Nathaniel J. Smith 的《Some thoughts on asynchronous API design in a post-async/await world》比较 Curio 和 `asyncio` 的 API 设计，《Notes on structured concurrency, or: Go statement considered harmful》讨论结构化并发。他还在 Stack Overflow 回答了 `asyncio` 和 Trio 的核心区别。
- `asyncio` 的官方文档从 2018 年起在 Yury Selivanov 推动下重组。作者推荐其中讲调试模式和常见错误的一节，以及 Caleb Hattingh 的《Using Asyncio in Python》。[Developing with asyncio](https://docs.python.org/3.10/library/asyncio-dev.html)
- 入门演讲包括 Miguel Grinberg 在 PyCon 2017 的《Asynchronous Python for the Complete Beginner》，以及 Michael Kennedy 的《Demystifying Python’s Async and Await Keywords》。后者还介绍了 `unsync`，用装饰器按任务种类交给 `asyncio`、线程或进程执行。
- Lynn Root 在 EuroPython 2019 的《Advanced asyncio: Solving Real-world Production Problems》中结合 Spotify 的工程经验讲生产问题。Łukasz Langa 从《Learn Python’s AsyncIO #1 — The Async Ecosystem》讲起，还在 PyCon 2020 的《AsyncIO + Music》中用音乐展示事件驱动编程。
- Damien George 给 MicroPython 加入 `async` 和 `await`。Matt Trentini 在 PyCon Australia 2018 演示了面向微控制器的 `uasyncio`。Tom Christie 的《Python async frameworks — Beyond developer tribalism》从更高层面讨论 Python 异步框架。
- Bob Nystrom 的《What Color Is Your Function?》讨论普通函数和协程的调用规则怎样影响调用链。他欣赏 Go 的函数在这方面使用统一模型。Ramalho 也欣赏这种做法，同时认为 Smith 对 Go 并发任务组织的批评有道理。 [What Color Is Your Function?](https://journal.stuffwithstuff.com/2015/02/01/what-color-is-your-function/)

### 题外话

#### 一个慢函数几乎掩盖了 uvloop 的加速

2016 年，Yury Selivanov 发布了可替换 `asyncio` 默认事件循环的 uvloop。他在发布文章里用压测工具 `wrk` 比较了多种语言及库写成的简单 HTTP 回显服务器。他报告 uvloop 方案在测试中相比 Node.js、gevent 等至少快一倍，并在特定条件下接近 Go 程序的性能。

原书列出了两个条件。Go 被配置为同一时刻只在一个线程上执行 Go 代码，Python 3.5 的服务则同时使用 uvloop 和 `httptools`。Go 1.5 之前，控制并行度的 `GOMAXPROCS` 默认是 1。这里限制的是 Go 代码的并行执行，进程仍可为系统调用等用途使用其他操作系统线程。 [Go 1.5 发布说明](https://go.dev/doc/go1.5#runtime) · [Go runtime · GOMAXPROCS](https://pkg.go.dev/runtime#GOMAXPROCS)

Selivanov 最先用 aiohttp 测试。结果发现，最慢的部分是当时用 Python 实现的 HTTP 头解析器，更换底层 I/O 循环带来的收益因此很小。为了解开这个瓶颈，他编写了 `httptools`，为 Node.js 所用的 C 解析库提供 Python 绑定。这个 HTTP 回显服务看起来大多在等待 I/O，但读取请求头后还有解析工作。只要解析占用循环线程，其他请求就得等它处理完。原书讨论的是 2016 年实验中的实现与配置。

#### 许多小开销累积起来

作者曾应邀诊断一个用 Python 2.7 和 Twisted 编写的系统。Python 为 Web 界面提供统一入口，整合以其他语言编写的既有库和命令行工具。这些工具起初没有按并发运行来设计。项目开发了一年多，尚未上线，团队已经发现整个系统在逐步变慢，却很难定位原因。

功能每增加一点，事件循环里的解析和格式转换也增加一点。找不到单一的瓶颈，因为开销分布在几个月里陆续加上的许多小函数中。修复将涉及重组系统和重写代码，可能需要任务队列、独立服务，或更适合并行计算的定制库。项目的决策者没有准备好继续投入，项目随后取消。作者还认为，团队当初若先交付最小可行产品，就能在持续添加功能时更早发现问题。

作者后来把这件事告诉 Twisted 的创始人 Glyph Lefkowitz。对方说，开始异步项目时，他会优先确定怎样把占用 CPU 的任务交给其他执行单元。本章前面的 CPU 陷阱一节就受到这次谈话的启发。

### 本章重点自测

1. `async def` 函数含 `yield` 与不含 `yield` 时，调用分别得到什么？
2. 已经完成的 Future 被 `await` 时一定会切换任务吗？
3. `gather()` 成功时的结果顺序与 `as_completed()` 有何区别？
4. 信号量有两个许可时，在哪里等待，在哪里归还？能否用它直接限制每秒请求数？
5. 只调用 `run_in_executor()` 未等待，会漏掉哪些结果？
6. 取消等待 `to_thread()` 的协程时，运行中的工作线程是否一定退出？
7. `async with` 的退出方法怎样收到块内异常？异步生成器管理器用什么保护必须执行的清理？
8. `writer.write()` 和 `await writer.drain()` 各负责什么？
9. 一个客户端断开后，TCP 服务为何还能处理另一个客户端？
10. 什么时候可用异步生成器来逐项交付？如何让提前退出走清理路径？
11. `async def f() -> int` 的 `int` 描述哪个值？
12. 为什么异步 Web 服务仍可能受 CPU 密集型函数拖慢？
13. Python 3.10 普通迭代 `as_completed()` 时，拿到的是原 Task 吗？
14. 两次请求分别获取信号量许可，怎样影响其他任务的运行机会？
15. 异步批次中，第一项抛出 `ValueError`，另一项仍在等待。什么时候适合用 `TaskGroup`，它会等到什么阶段才把错误交还给调用者？
16. TCP 服务调用 `server.close()` 后，已经接入的客户端还能收到响应吗？怎样确认停机过程中新的连接和已有连接受到的影响？
17. Python 3.13 起，若要根据已经完成的 Task 查字典取得原始域名，应该怎样提交和遍历？旧版也要支持时，可以怎样携带原始域名？
18. 依次调用 `run_in_executor()` 和 `to_thread()`，得到的对象都先放着。哪项工作已提交？另一项何时提交？
19. 客户端发来的两段字节分别是 `b'cat'` 和 `b' face\n\nfire'`，随后关闭发送端。顺序等待 `readline()` 会得到哪些结果？
20. 请求从异步生成器取到第一项后就退出循环。如果清理需要读取当前请求编号，`aclosing()` 应当放在请求上下文的哪一层？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. 含 `yield` 返回异步生成器对象，否则返回原生协程对象。
2. 不一定。结果已就绪时，可以直接取得值或异常。
3. `gather()` 交付与输入同序的列表；`as_completed()` 让收集者先取得已完成工作。
4. 无许可时等进入上下文，离开归还已经取得的许可。每秒请求数还需时间上的控制。
5. 当前协程可能过早宣布完成，也无法在此处接住工作异常。
6. 运行中的线程通常继续，停止需要该任务自身响应。
7. 退出接收异常的类型、实例与回溯。生成器式管理器可用包住 `yield` 的 `finally`。
8. `write()` 排入发送缓冲，`drain()` 让发送方等待流控条件允许继续写。
9. 每条连接有自己的读写流和处理任务，监听器仍在处理其他连接。
10. 用 `async for` 消费异步来源。提前退出时可用 `aclosing()`，并在生成器清理路径结束自己启动的任务。
11. 描述等待 `f()` 后得到的返回值。
12. 在循环线程执行的计算如果不暂停，其他任务必须等它结束。
13. 普通迭代交付用于等待下一项结果的协程，新对象与原 Task 身份不同。
14. 第一项完成就归还许可，其他等待工作能与第二项一起竞争许可。
15. 若批次约定一项失败就停止其余工作，可用 `TaskGroup`。它请求取消仍在运行的同组任务，等待任务退出，再以异常组报告失败。取消不会撤销已经执行的副作用。
16. 已接入的流可继续读写。可先确认一条连接已经被接受，再关闭监听，测试新的连接请求是否失败，并用原连接发请求、读完响应和 EOF。最后确认连接处理函数已清理各自的流。
17. 先创建 Task 并作为键登记，再用 `async for` 遍历 `asyncio.as_completed(tasks)`，可取得原 Task。兼容旧版时可用普通 `for`，在协程返回值里包含域名，与示例 21-1 一样。
18. `run_in_executor()` 调用时已提交工作，返回 Future。`to_thread()` 调用时返回协程对象，等到它被等待或由任务驱动后才提交。
19. 依次得到 `b'cat face\n'`、`b'\n'`、`b'fire'`、`b''`。首行跨越两段数据。最后一次的空字节串表示已达 EOF，空行自身含有换行符。
20. 把 `async with aclosing(...)` 放在请求上下文内。这个块退出时等待生成器完成清理，然后外层才撤销请求编号。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a15a21414c-1/">第 22 章 动态属性与特性</a>
