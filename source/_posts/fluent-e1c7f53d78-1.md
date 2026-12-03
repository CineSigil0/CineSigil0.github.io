---
title: 第 20 章 并发执行器
date: '2026-12-01 08:23:00'
description: Python 学习笔记，第 20 章 并发执行器。
cover: /images/covers/fluent-e1c7f53d78-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 10d23fb8676778f6
obsidian_day: '2026-12-01'
obsidian_order: 24
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>闪电鸟（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-89d91b46cc-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a19ada9cbe-1/">下一章</a>

## 线程池与并发下载

### 本章重点线索

- 从相同的下载任务比较顺序调用、线程池与协程，理解重叠 I/O 等待能节省什么时间。
- 把 `submit()`、`Future` 和 `result()` 连成一条线，明确结果和异常在哪一步回到主线程。
- 用进程池重写第 19 章的质数检查，观察提交、实际完成与结果产出的顺序。
- 把 `as_completed()` 接到进度条和逐项结果统计，遇到失败时仍知道是哪一项出了问题。
- 在本机练习同时控制正在运行的任务数量，以及已经提交、还未收集结果的任务数量。

> 对线程颇有微词的往往是系统程序员，他们考虑的场景，一般应用程序员可能一辈子也碰不到。……在应用程序员可能遇到的 99% 的场景里，启动一组彼此独立的线程，再通过队列收集结果，懂得这个简单模式就够了。<br>
> ——Michele Simionato，《Threads, processes and concurrency in Python: some thoughts》

本章聚焦 `concurrent.futures` 中的执行器。章首引语出自 Simionato 的《Threads, processes and concurrency in Python: some thoughts》。他用这篇文章给当时的多核热潮降温，并讨论线程等并发方式在应用开发中究竟有多实用。它们封装了 Simionato 所说的模式，把相互独立的任务分发给线程，再收回结果。同一套接口也可以使用进程，这对计算密集型任务更有用。上一章手工组织了工作进程，在这里可以直接使用执行器。

本章还引入 Future。这个对象表示一项异步执行的操作，与 JavaScript 的 Promise 有些相似。它既是 `concurrent.futures` 的基础，也是第 21 章要讨论的 `asyncio` 的基础之一。

### 本章有哪些新增内容

第二版把原章名从「用 Future 实现并发」改为「并发执行器」。执行器是本章更重要的高层接口。Future 比它更底层，只有在观察提交和结果收集时才会直接出现，其余许多示例都把它藏在了执行器内部。

HTTP 客户端示例统一改用 HTTPX，因为它同时提供同步和异步接口。Python 3.7 为 `http.server` 增加了多线程服务器，能同时响应多个客户端请求。第一版所用的标准库服务器只能逐项处理，作者需要另找工具来测试并发客户端。第二版因此简化了进度和错误处理实验的搭建。

上一章增加了线程、进程与调度的背景，也手工做了多核质数检查。本章的新示例将用进程池改写那段代码，展示执行器怎样减少程序需要自行管理的步骤。

### 并发 Web 下载

高效的网络 I/O 要尽量利用等待响应的时间。请求发给远端后，应用还可以去做别的工作。原书脚注举了一个现实成本：如果云主机按秒计费，CPU 闲等的时间也在账单里。

作者写了三个脚本，从网上下载同一组 20 张国旗。顺序版 `flags.py` 等前一张下载并保存后才请求下一张。`flags_threadpool.py` 用 `concurrent.futures`，`flags_asyncio.py` 用 `asyncio`。后二者能让多项请求处于在途状态，哪个响应先到，就先保存哪个文件。作者录过一段约 73 秒的演示，可以在 macOS Finder 里看见文件逐个出现。样本来自 `fluentpython.com`，该站点使用 CDN。下面的运行发生在缓存已经预热之后，刚开始运行时可能更慢。

**示例 20-1 · 三个下载脚本的原书运行记录**


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 flags.py</span>
<span class="terminal-output">BD BR CD CN DE EG ET FR ID IN IR JP MX NG PH PK RU TR US VN</span>
<span class="terminal-output">20 flags downloaded in 7.26s</span>
<span class="terminal-input">$ python3 flags.py</span>
<span class="terminal-output">BD BR CD CN DE EG ET FR ID IN IR JP MX NG PH PK RU TR US VN</span>
<span class="terminal-output">20 flags downloaded in 7.20s</span>
<span class="terminal-input">$ python3 flags.py</span>
<span class="terminal-output">BD BR CD CN DE EG ET FR ID IN IR JP MX NG PH PK RU TR US VN</span>
<span class="terminal-output">20 flags downloaded in 7.09s</span>
<span class="terminal-input">$ python3 flags_threadpool.py</span>
<span class="terminal-output">DE BD CN JP ID EG NG BR RU CD IR MX US PH FR PK VN IN ET TR</span>
<span class="terminal-output">20 flags downloaded in 1.37s</span>
<span class="terminal-input">$ python3 flags_threadpool.py</span>
<span class="terminal-output">EG BR FR IN BD JP DE RU PK PH CD MX ID US NG TR CN VN ET IR</span>
<span class="terminal-output">20 flags downloaded in 1.60s</span>
<span class="terminal-input">$ python3 flags_threadpool.py</span>
<span class="terminal-output">BD DE EG CN ID RU IN VN ET MX FR CD NG US JP TR PK BR IR PH</span>
<span class="terminal-output">20 flags downloaded in 1.22s</span>
<span class="terminal-input">$ python3 flags_asyncio.py</span>
<span class="terminal-output">BD BR IN ID TR DE CN US IR PK PH FR RU NG VN ET MX EG JP CD</span>
<span class="terminal-output">20 flags downloaded in 1.36s</span>
<span class="terminal-input">$ python3 flags_asyncio.py</span>
<span class="terminal-output">RU CN BR IN FR BD TR EG VN IR PH CD ET ID NG DE JP PK MX US</span>
<span class="terminal-output">20 flags downloaded in 1.27s</span>
<span class="terminal-input">$ python3 flags_asyncio.py</span>
<span class="terminal-output">RU IN ID DE BR VN PK MX US IR ET EG NG BD FR CN JP PH CD TR</span>
<span class="terminal-output">20 flags downloaded in 1.42s</span></code></pre>


每次运行先随着下载打印国家代码，最后一行报告总耗时。各运行三次后，原书给出的平均值依次为 7.18 秒、1.40 秒和 1.35 秒。两种并发版的平均时间接近，都比顺序版快约五倍。这里一共只有 20 个文件，每个几 KB。原作者指出，扩到几百次下载时，并发程序有时能达到顺序版吞吐的二十倍以上。这组历史数字反映当时的网络、缓存及并发设置。

顺序版按国家代码的字母顺序处理。并发版在单项工作完成时打印，因此每次输出顺序可能变化。作者把三个版本放在一起，想说明两个观察。对能够重叠等待的网络 I/O，线程或协程都能改善吞吐。客户端能主动限制在途请求时，这个样本里的两种并发方案表现相近。原书脚注 3 特别指出，面对大量连接的服务器还要考虑线程栈和上下文切换成本，协程较轻量，扩展性可能更好。下面先看顺序版和线程池版，异步客户端留到第 21 章。


<aside class="fluent-callout" data-kind="note"><strong>原书的测试环境</strong>

作者限定第一个示例只发 20 次请求。后文测试不同负载和失败响应时，改用 `http.server` 搭建本机服务，避免把实验流量加给公共服务。

</aside>


#### 顺序下载脚本

顺序版提供比较基线，同时也是其他脚本会导入的模块。作者先省去逐项错误处理，使读者能对照三种程序的结构。后半章再处理异常和进度报告。

**示例 20-2 · flags.py 的顺序下载**

```python
import time
from pathlib import Path
from typing import Callable

import httpx

POP20_CC = ('CN IN US ID BR PK NG BD RU JP '
            'MX PH VN ET EG DE IR TR CD FR').split()

BASE_URL = 'https://www.fluentpython.com/data/flags'
DEST_DIR = Path('downloaded')

def save_flag(img: bytes, filename: str) -> None:
    (DEST_DIR / filename).write_bytes(img)


def get_flag(cc: str) -> bytes:
    url = f'{BASE_URL}/{cc}/{cc}.gif'.lower()
    resp = httpx.get(url, timeout=6.1,
                     follow_redirects=True)
    resp.raise_for_status()
    return resp.content

def download_many(cc_list: list[str]) -> int:
    for cc in sorted(cc_list):
        image = get_flag(cc)
        save_flag(image, f'{cc}.gif')
        print(cc, end=' ', flush=True)
    return len(cc_list)

def main(downloader: Callable[[list[str]], int]) -> None:
    DEST_DIR.mkdir(exist_ok=True)
    t0 = time.perf_counter()
    count = downloader(POP20_CC)
    elapsed = time.perf_counter() - t0
    print(f'\n{count} downloads in {elapsed:.2f}s')

if __name__ == '__main__':
    main(download_many)
```

`httpx` 是第三方库，导入放在标准库之后并隔一个空行。`POP20_CC` 按原书发布时的人口顺序列出 20 个 ISO 3166 国家代码。`BASE_URL` 指定图片来源，`DEST_DIR` 指定本地保存位置。`save_flag()` 把收到的 `bytes` 写到指定目录下的文件。

`get_flag()` 用国家代码拼出小写 URL，调用 HTTPX，再用 `raise_for_status()` 让非 2xx 响应以异常显现。设置网络超时可以在服务迟迟不回应时结束等待。示例中的 6.1 秒适用于各网络超时类别，不能当作整批下载的总时限。HTTPX 默认不自动跟随重定向。作者在这里显式打开，方便以后把图片迁到别处，也用它对照 `requests` 的习惯。原书脚注指出，未预料的重定向有时会掩盖额外请求，给查错增加难度。 [HTTPX 快速入门](https://www.python-httpx.org/quickstart/) · [HTTPX 超时](https://www.python-httpx.org/advanced/timeouts/)

`download_many()` 按代码字母顺序逐项下载和保存。打印时，`end=' '` 用空格代替换行，`flush=True` 刷出尚未遇到换行的输出，读者就能在同一行看到进度。函数返回处理的代码数。

`main()` 把下载函数当成参数。它先用 `exist_ok=True` 确保目录存在，从调用下载函数之前开始计时，最后打印数量和耗时。脚本入口传入顺序版的 `download_many`，线程版和协程版可向同一个 `main()` 传入自己的下载函数。

国旗原来自美国政府出版的 CIA World Factbook。作者把公版图片复制到伴随站，避免示例流量直接打到原站。HTTPX 借鉴了 `requests` 的用法，同时提供同步和异步接口。本章使用同步一侧，第 21 章用异步客户端。标准库的 `urllib.request` 也能发请求，原书因为它只提供同步接口而选了 HTTPX。本机实验可把 `BASE_URL` 改为测试服务，并把 `DEST_DIR` 指向临时目录。

#### 用 concurrent.futures 下载

两类执行器都提供 `map()` 和 `submit()`。先看最短的改写，把一个下载函数交给线程池并映射到多个输入。

**示例 20-3 · flags_threadpool.py 的线程池下载**

```python
from concurrent import futures

from flags import save_flag, get_flag, main

def download_one(cc: str):
    image = get_flag(cc)
    save_flag(image, f'{cc}.gif')
    print(cc, end=' ', flush=True)
    return cc

def download_many(cc_list: list[str]) -> int:
    with futures.ThreadPoolExecutor() as executor:
        res = executor.map(download_one, sorted(cc_list))

    return len(list(res))

if __name__ == '__main__':
    main(download_many)
```

把 20-2 保存成 `flags.py`，把 20-3 保存在同目录的 `flags_threadpool.py`。这个文件只需从顺序版导入网络读取、写文件和入口三项逻辑，把顺序循环的一趟提成独立的 `download_one()`。每个工作线程都能调用这个函数，下载完成后返回国家代码。从顺序循环提取可独立调用的工作函数，是把既有顺序程序改成并发程序的一种办法。

用 `with` 管理执行器，离开时会调用 `shutdown(wait=True)`，等提交的工作结束。`executor.map()` 和内置的 `map()` 一样把一个函数应用于多个输入，这里由线程池分派调用。执行器还负责维护工作线程、分发待办任务并收集结果。对这个下载示例，应用代码只需要交出工作函数与输入。Python 3.10 的 `map()` 先安排工作，再返回按输入顺序提供值的迭代器。各线程自己打印国家代码，屏幕上的输出先后仍取决于工作进度。

返回语句中，`list(res)` 会逐次调用 `next()`。某个工作抛出了异常时，迭代到对应位置才会在主线程重抛。完整转换成功后，`len()` 取得结果数。脚本最后仍把这一版 `download_many` 交给 `flags.main()`。


<aside class="fluent-callout" data-kind="note"><strong>工作线程数与等待结果</strong>

CPython 3.10 的默认线程数按 `min(32, (os.cpu_count() or 1) + 4)` 计算。这个默认值至少给 I/O 等待留下五个工作线程，也给会释放 GIL 的计算留出利用多核的空间，同时用 32 封顶，避免在许多核的机器上隐式占用大量资源。线程池会先复用空闲线程。`max_workers` 限制工作线程数量，`map()` 仍可能预先提交整批输入。长输入流还可单独限制提交窗口。 [Python 3.10 · concurrent.futures](https://docs.python.org/3.10/library/concurrent.futures.html)

</aside>


#### Future 在哪里

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1ea619134c-1/">实操 · Future 与结果顺序</a>

上一例已经使用了 Future，只是应用代码没有直接碰到它。自 Python 3.4 起，标准库有两个同名类，`concurrent.futures.Future` 用于执行器，`asyncio.Future` 用于事件循环。两种对象都表示一项可能还没结束的操作。类似的抽象还有 Twisted 的 `Deferred`、Tornado 的 `Future` 和 JavaScript 的 Promise。

有了 Future，就能把待完成的操作放进容器，查询它是否结束，等它结束后取得值或异常。通常让框架创建和安排这些对象。例如给执行器的 `submit()` 传一个可调用对象，执行器负责调度并立即返回 Future。工作结束时由执行框架记录结果或失败，应用再通过公开接口查询、等待或请求取消。

- `done()` 会立即返回布尔值。完成包括成功、异常和取消。如果只想在任务完成时得知结果，常用完成回调来接收通知。
- `add_done_callback(fn)` 在完成时调用 `fn(future)`。`concurrent.futures` 回调在登记它的进程内执行，若对象已结束，登记时会立即调用。原书将它描述为在执行任务的线程或进程运行，但接口并未保证使用同一工作线程，进程池的结果回调也由父进程处理。`asyncio.Future` 的回调由事件循环安排。
- 对执行器 Future，`result(timeout=...)` 可以阻塞等待并在超时后抛 `TimeoutError`，超时本身不会停止工作。对 `asyncio.Future`，一般写 `await future`，未完成时直接调用 `result()` 会抛 `InvalidStateError`。
- 已完成时，`result()` 返回值，或者在调用处再抛出任务异常。已取消时会抛相应框架的 `CancelledError`。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 停止接单与中止工作是两件事</strong>

线程池的 `shutdown(wait=False, cancel_futures=True)` 会停止接受新任务，取消仍在排队的任务。正在运行的任务继续执行，`wait=False` 让关闭调用立即返回。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1ea619134c-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E5%85%B3%E9%97%AD%E7%BA%BF%E7%A8%8B%E6%B1%A0%E6%97%B6%E5%8F%96%E6%B6%88%E6%8E%92%E9%98%9F%E4%BB%BB%E5%8A%A1">线程池关闭实操</a>，验证待执行任务的取消状态和在途任务的最终结果。 [Python 3.10 · Executor.shutdown](https://docs.python.org/3.10/library/concurrent.futures.html#concurrent.futures.Executor.shutdown)

</aside>


有些接口直接给应用返回 Future。`map()` 则在内部使用它们。结果迭代器的 `__next__()` 到了某一项就调用相应的 `result()`，把任务返回值交给应用。要看清 Future 本身，原书把一次 `map()` 改成两个循环。第一个逐项 `submit()` 并保存 Future，第二个通过 `as_completed()` 取得已完成对象。改写后的下载函数长了一些，提交前后的状态可以直接打印。 [Python 3.10 · Future](https://docs.python.org/3.10/library/concurrent.futures.html#future-objects) · [Python 3.10 · asyncio.Future](https://docs.python.org/3.10/library/asyncio-future.html)

执行器返回的 Future 不能直接 `await`。如果同步代码已经向执行器提交了任务，可用 `asyncio.wrap_future()` 将结果接到当前事件循环。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1ea619134c-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E5%9C%A8%E5%8D%8F%E7%A8%8B%E4%B8%AD%E7%AD%89%E5%BE%85%E7%BA%BF%E7%A8%8B%E7%BB%93%E6%9E%9C">协程等待线程实操</a>，检查等待期间其他任务能否继续运行。[Python 3.10 · wrap_future](https://docs.python.org/3.10/library/asyncio-future.html#asyncio.wrap_future)

**示例 20-4 · 用 submit 和 as_completed 代替 map**

```python
def download_many(cc_list: list[str]) -> int:
    cc_list = cc_list[:5]
    count = 0
    with futures.ThreadPoolExecutor(max_workers=3) as executor:
        to_do: list[futures.Future] = []
        for cc in sorted(cc_list):
            future = executor.submit(download_one, cc)
            to_do.append(future)
            print(f'Scheduled for {cc}: {future}')

        for count, future in enumerate(futures.as_completed(to_do), 1):
            res: str = future.result()
            print(f'{future} result: {res!r}')

    return count
```

这段只定义 `download_many()`。保存到 `flags_threadpool_futures.py` 时，还需从 `concurrent` 导入 `futures`，从 `flags` 导入 `main`，从 `flags_threadpool` 导入 `download_one`，再按 20-3 的主入口调用 `main(download_many)`。切片挑出原列表人口最多的五个国家，再按字母顺序提交，限制为三个工作线程，以便看到排队状态。每次 `submit()` 都返回 Future，程序把它留在 `to_do`，并把代码和当时的状态一起打印。

第二个循环用 `as_completed(to_do)` 等已完成对象。对象一旦交付，紧随其后的 `future.result()` 就无需再等该任务结束。任务失败时，异常仍会在这一行重抛。程序打印 Future 和返回的国家代码，再把完成项计数交给 `main()`。章内给 `count` 加了初始值，空输入也返回 0。

**示例 20-5 · flags_threadpool_futures.py 的原书输出**


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 flags_threadpool_futures.py</span>
<span class="terminal-output">Scheduled for BR: &lt;Future at 0x100791518 state=running&gt;</span>
<span class="terminal-output">Scheduled for CN: &lt;Future at 0x100791710 state=running&gt;</span>
<span class="terminal-output">Scheduled for ID: &lt;Future at 0x100791a90 state=running&gt;</span>
<span class="terminal-output">Scheduled for IN: &lt;Future at 0x101807080 state=pending&gt;</span>
<span class="terminal-output">Scheduled for US: &lt;Future at 0x101807128 state=pending&gt;</span>
<span class="terminal-output">CN &lt;Future at 0x100791710 state=finished returned str&gt; result: &#39;CN&#39;</span>
<span class="terminal-output">BR ID &lt;Future at 0x100791518 state=finished returned str&gt; result: &#39;BR&#39;</span>
<span class="terminal-output">&lt;Future at 0x100791a90 state=finished returned str&gt; result: &#39;ID&#39;</span>
<span class="terminal-output">IN &lt;Future at 0x101807080 state=finished returned str&gt; result: &#39;IN&#39;</span>
<span class="terminal-output">US &lt;Future at 0x101807128 state=finished returned str&gt; result: &#39;US&#39;</span>
<span class="terminal-output"></span>
<span class="terminal-output">5 downloads in 0.70s</span></code></pre>


提交顺序按国家代码排序。从这次记录的 Future 表示可以看出，线程池有三个工作线程，前 3 项在打印时是 `running`，最后两项是 `pending`，还在等空闲线程。这些状态是在各行打印时分别观察到的。

结果区里，第一个 `CN` 是工作线程的 `download_one()` 打印的，同一行余下内容来自主线程的 `download_many()`。下一行中两个工作线程先后打印了 `BR` 和 `ID`，随后主线程打印出 `BR` 对应的 Future。重复运行可以观察结果到达次序的变化。原书还建议改成 5 个工作线程观察，或改成 1 个线程，让工作函数逐项执行。`as_completed()` 先交付已完成项。多个 Future 在开始遍历前就已完成时，相对次序仍不适合用作业务契约。


<aside class="fluent-callout" data-kind="tip"><strong>线程版与异步版的接点</strong>

书中接下来会用异步编程实现同一下载任务。线程池适合复用同步库，事件循环适合已有异步库的调用链。两种程序都需要管理并发规模、超时和任务归属。

</aside>


## 进程执行器与映射任务

### 用 concurrent.futures 启动进程

`concurrent.futures` 文档用「启动并行任务」概括这个模块的一面。`ProcessPoolExecutor` 将任务交给不同的 Python 进程，让可独立分解的纯 Python 计算有机会分布到多个核心。实参和结果一般要序列化，可调用对象与类型定义应能在子进程导入，主入口要用 `if __name__ == '__main__':` 保护。

线程池和进程池都实现 `Executor` 接口。按原书的对照，可在示例 20-3 的 `with` 语句里把 `ThreadPoolExecutor()` 换成 `ProcessPoolExecutor()`，提交和取结果的代码保持原样。下载主要在等网络，子进程占用的内存、较慢的启动和数据交接通常无法带来收益。这一节因此改用第 19 章的质数检查。进程池也接收 `max_workers`。本笔记使用的 Python 3.10 在传 `None` 时按系统报告的 CPU 数量确定默认池大小，具体还受平台限制。

#### 多核质数检查再实现

第 19 章的程序负责启动进程、发送任务、识别结束消息和收集结果。执行器隐藏了这些细节。这里继续使用上一章的 `primes.py`，从 `NUMBERS` 取输入，并把结果连同数字与计时放进 `PrimeResult`。

**示例 20-6 · proc_pool.py 以 ProcessPoolExecutor 改写 procs.py**

```python
import sys
from concurrent import futures
from time import perf_counter
from typing import NamedTuple

from primes import is_prime, NUMBERS

class PrimeResult(NamedTuple):
    n: int
    flag: bool
    elapsed: float

def check(n: int) -> PrimeResult:
    t0 = perf_counter()
    res = is_prime(n)
    return PrimeResult(n, res, perf_counter() - t0)

def main() -> None:
    if len(sys.argv) < 2:
        workers = None
    else:
        workers = int(sys.argv[1])

    executor = futures.ProcessPoolExecutor(workers)
    actual_workers = executor._max_workers # type: ignore

    print(f'Checking {len(NUMBERS)} numbers with {actual_workers} processes:')

    t0 = perf_counter()
    numbers = sorted(NUMBERS, reverse=True)
    with executor:
        for n, prime, elapsed in executor.map(check, numbers):
            label = 'P' if prime else ' '
            print(f'{n:16} {label} {elapsed:9.6f}s')

    time = perf_counter() - t0
    print(f'Total time: {time:.2f}s')

if __name__ == '__main__':
    main()
```

命令行没有指定进程数时，`workers` 用 `None`，把选择交给执行器。示例在 `with` 外先创建执行器，以便用内部属性 `_max_workers` 打印配置。Mypy 会对这个未公开的成员发出提示，所以原书加了 `# type: ignore`。实际应用可明确传入并记录 `max_workers`。进入上下文后，`map()` 把每项输入交给 `check()`，再按输入顺序提供 `PrimeResult`。这里的输入按降序排列，正好能与第 19 章按可用结果报告的程序对照。

**示例 20-7 · proc_pool.py 的原书输出**


<pre class="fluent-terminal"><code><span class="terminal-input">$ ./proc_pool.py</span>
<span class="terminal-output">Checking 20 numbers with 12 processes:</span>
<span class="terminal-output">9999999999999999     0.000024s</span>
<span class="terminal-output">9999999999999917 P 9.500677s</span>
<span class="terminal-output">7777777777777777     0.000022s</span>
<span class="terminal-output">7777777777777753 P 8.976933s</span>
<span class="terminal-output">7777777536340681     8.896149s</span>
<span class="terminal-output">6666667141414921     8.537621s</span>
<span class="terminal-output">6666666666666719 P 8.548641s</span>
<span class="terminal-output">6666666666666666     0.000002s</span>
<span class="terminal-output">5555555555555555     0.000017s</span>
<span class="terminal-output">5555555555555503 P 8.214086s</span>
<span class="terminal-output">5555553133149889     8.067247s</span>
<span class="terminal-output">4444444488888889     7.546234s</span>
<span class="terminal-output">4444444444444444     0.000002s</span>
<span class="terminal-output">4444444444444423 P 7.622370s</span>
<span class="terminal-output">3333335652092209     6.724649s</span>
<span class="terminal-output">3333333333333333     0.000018s</span>
<span class="terminal-output">3333333333333301 P 6.655039s</span>
<span class="terminal-output"> 299593572317531 P 2.072723s</span>
<span class="terminal-output"> 142702110479723 P 1.461840s</span>
<span class="terminal-output">               2 P 0.000001s</span>
<span class="terminal-output">Total time: 9.65s</span></code></pre>


在原书环境中，`max_workers=None` 让进程池按机器报告的 CPU 数量配置 12 个工作进程。`map()` 按输入顺序交付，输入又按降序排列。第一个数很快能找到因子，返回时间几乎可以忽略。第一个数有因子 9。第二个数是样本里最大的质数，要检查到平方根附近，因此它那一行约等了 9.5 秒才出现。

在这段时间里，其余进程仍继续检查其他输入。`7777777777777777` 能被 7 整除，很快就可判断。合数 `7777777536340681` 等于 `88_191_709 ** 2`，要检查很久才能找到因子。`7777777777777753` 则是质数。在图示的降序批次中，第一个数 `9999999999999999` 很快遇到小因子。第二项终于返回时，原书那次实验的其他工作进程已经各自完成了最后一项，随后的结果便连续打印。总体耗时与同一机器上上一章的 12 进程版接近。进程池 `map()` 还支持 `chunksize`，会影响多个输入怎样分组提交。

### 试验 Executor.map

并发程序的打印顺序容易让人误判程序停在哪里。用三个工作线程执行五次会打印时间戳的调用，把发起、完成和读取结果放在同一张终端记录里对照。

**示例 20-8 · demo_executor_map.py 观察线程池的 map**

```python
from time import sleep, strftime
from concurrent import futures

def display(*args):
    print(strftime('[%H:%M:%S]'), end=' ')
    print(*args)

def loiter(n):
    msg = '{}loiter({}): doing nothing for {}s...'
    display(msg.format('\t'*n, n, n))
    sleep(n)
    msg = '{}loiter({}): done.'
    display(msg.format('\t'*n, n))
    return n * 10

def main():
    display('Script starting.')
    executor = futures.ThreadPoolExecutor(max_workers=3)
    results = executor.map(loiter, range(5))
    display('results:', results)
    display('Waiting for individual results:')
    for i, result in enumerate(results):
        display(f'result {i}: {result}')

if __name__ == '__main__':
    main()
```

`display()` 为消息加上 `[HH:MM:SS]` 时间戳。每个 `loiter(n)` 用 `n` 个制表符缩进日志，打印开始、等待 `n` 秒、打印结束并返回 `n * 10`。调用 `executor.map()` 时就会安排这五项工作。三个线程分担五项任务，较早返回的线程可以继续领取下一项。主线程打印迭代器对象后再消费它，第一个 `next()` 对应输入 0，后面依次对应 1、2 等。每次取值要等当前位置的 Future 完成。可以把 `range(5)` 换成 `[3, 1, 0]`，并分别用一个和三个线程运行，观察已完成的结果何时才会出现。

**示例 20-9 · demo_executor_map.py 的原书输出**


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 demo_executor_map.py</span>
<span class="terminal-output">[15:56:50] Script starting.</span>
<span class="terminal-output">[15:56:50] loiter(0): doing nothing for 0s...</span>
<span class="terminal-output">[15:56:50] loiter(0): done.</span>
<span class="terminal-output">[15:56:50]      loiter(1): doing nothing for 1s...</span>
<span class="terminal-output">[15:56:50]              loiter(2): doing nothing for 2s...</span>
<span class="terminal-output">[15:56:50] results: &lt;generator object result_iterator at 0x106517168&gt;</span>
<span class="terminal-output">[15:56:50]                      loiter(3): doing nothing for 3s...</span>
<span class="terminal-output">[15:56:50] Waiting for individual results:</span>
<span class="terminal-output">[15:56:50] result 0: 0</span>
<span class="terminal-output">[15:56:51]      loiter(1): done.</span>
<span class="terminal-output">[15:56:51]                               loiter(4): doing nothing for 4s...</span>
<span class="terminal-output">[15:56:51] result 1: 10</span>
<span class="terminal-output">[15:56:52]              loiter(2): done.</span>
<span class="terminal-output">[15:56:52] result 2: 20</span>
<span class="terminal-output">[15:56:53]                       loiter(3): done.</span>
<span class="terminal-output">[15:56:53] result 3: 30</span>
<span class="terminal-output">[15:56:55]                               loiter(4): done.</span>
<span class="terminal-output">[15:56:55] result 4: 40</span></code></pre>


按原书的这次记录，可以把工作线程与读取结果的主线程分开追踪。

| 时间 | 工作线程 | 主线程 |
| --- | --- | --- |
| 15:56:50 | 0 很快结束，随后开始 1、2、3。 | 打印 `map()` 返回的迭代器，读取已经可用的第 0 项。 |
| 15:56:51 | 1 结束，空出的线程领取 4。 | 读取第 1 项，然后等待第 2 项。 |
| 15:56:52、15:56:53 | 2、3 先后结束。 | 先交付第 2 项，再交付第 3 项。 |
| 15:56:55 | 4 从 15:56:51 起等了四秒，随后结束。 | 交付第 4 项，迭代完成。 |

原书这次运行里，`loiter(0)` 结束得很早。`sleep(0)` 也可能给其他线程运行机会，具体的开始和结束顺序以实测为准。Python 3.10 的 `Executor.map()` 在交回结果迭代器之前会收集输入。拿到迭代器只说明提交阶段已返回，读取每个结果时仍可能等待。 [Python 3.10 · Executor.map](https://docs.python.org/3.10/library/concurrent.futures.html#concurrent.futures.Executor.map)


<aside class="fluent-callout" data-kind="note"><strong>版本补充 · Python 3.14 起可以限制预先提交</strong>

传入 `buffersize` 后，执行器可在缓冲区满时暂停读取输入，等结果交付后再继续。输出仍按输入顺序，较早的慢任务仍可能挡住后续交付。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1ea619134c-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E8%A7%82%E5%AF%9F-map-%E4%BD%95%E6%97%B6%E8%AF%BB%E5%8F%96%E8%BE%93%E5%85%A5">map 输入读取实操</a>，比较同一输入在默认设置与 `buffersize=2` 时的读取时机。 [Python 3.14 · Executor.map](https://docs.python.org/3.14/library/concurrent.futures.html#concurrent.futures.Executor.map)

</aside>


<img src="/images/fluent-python/225d0a2cb3ef559b.webp" alt="学习补图20-A 提交顺序与完成顺序">

*学习补图 20-A · 假设输入为 A、B、C，实际完成为 B、C、A。有序 `map()` 要等 A 后才能交付下一项，`as_completed()` 能先报告已完成项。*

`submit()` 可提交不同的可调用对象和参数。传给 `as_completed()` 的 Future 还可以来自多个执行器。要直接处理每项结果、让进度显示尽快更新或关联失败项时，这种写法更灵活。有序转换、输入与输出需要直接对齐时，`map()` 则更紧凑。

## 下载进度、异常与结果归属

### 带进度显示和错误处理的下载

第一批示例有意省去了逐项错误处理，方便对照顺序、线程、协程三种结构。为了测试不同失败情形，作者写了 `flags2` 系列。

| 文件 | 作用 |
| --- | --- |
| `flags2_common.py` | 三种下载器共用的设置和函数。`main()` 负责解析参数、计时与打印报告。原书把这部分当作支持代码，完整清单在仓库里。 |
| `flags2_sequential.py` | 顺序 HTTP 客户端，处理错误并显示进度。线程池版也调用它的 `download_one()`。 |
| `flags2_threadpool.py` | 通过 `ThreadPoolExecutor` 并发下载，在每项完成时更新进度并处理异常。 |
| `flags2_asyncio.py` | 用 `asyncio` 和 HTTPX 实现同样的功能，第 21 章再讲。 |

本节的并发、延迟与错误响应均可在本机测试。原书专门提醒，公共站点并发测试可能把服务压满，因此安排了能控制速度和响应类型的本机服务。 [示例目录](https://github.com/fluentpython/example-code-2e/tree/cf3161ca006b106bfc0ba698e9135e9cdfb51e55/20-executors/getflags)

<img src="/images/fluent-python/7a40c25138779caa.webp" alt="图20-1 线程池下载进度">

*图 20-1 · 上半幅重绘原书运行中的进度，下半幅重绘完成后的汇总。原图运行 `python3 flags2_threadpool.py -s ERROR -e -m 10`，用 10 个并发连接尝试 `AA` 到 `ZZ`。第一帧处理了 300/676 项（44%），已用约 8 秒，预计还需 10 秒，显示 `36.17 iters/sec`。最终成功 147 项、未找到 360 项、其他错误 169 项，总计 676 项，用时 18.10 秒。*

这组脚本最显眼的变化是 `tqdm` 提供的文本进度条。原书的 108 秒演示访问 676 个候选地址，其中 194 个有图片。作者估计顺序版将耗时五分钟以上，于是在第 32 秒中断，随后展示两个并发程序处理同一批地址。随后分别运行线程池版和异步版各三次，每次都在六秒内完成。这是原书演示中的运行记录。图 20-1 则是另一份终端记录的进行中和完成后两帧。

如果环境已有 `tqdm`，可先运行原书的小实验。它大约运行十秒，无需访问网络。进度条会在终端中重复刷新同一行。

```python
import time
from tqdm import tqdm

for i in tqdm(range(1000)):
    time.sleep(.01)
```

`tqdm` 接收可迭代对象，返回一个消费时会更新显示的迭代对象。为估计完成比例和剩余时间，它需要知道项目总数，可以从 `len()` 获取，也可以用 `total=` 传入。顺序版把国家代码表交给它。并发版想让进度随实际完成推进，所以分别使用 `futures.as_completed()` 和 `asyncio.as_completed()`，交付一项就让进度条向前走一项。三种脚本也共用一套命令行接口，任一脚本加 `-h` 都会列出这些选项。

**示例 20-10 · flags2 系列的帮助界面**


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 flags2_threadpool.py -h</span>
<span class="terminal-output">usage: flags2_threadpool.py [-h] [-a] [-e] [-l N] [-m CONCURRENT] [-s LABEL]</span>
<span class="terminal-output">                            [-v]</span>
<span class="terminal-output">                            [CC [CC ...]]</span>
<span class="terminal-output"></span>
<span class="terminal-output">Download flags for country codes. Default: top 20 countries by population.</span>
<span class="terminal-output"></span>
<span class="terminal-output">positional arguments:</span>
<span class="terminal-output">  CC                             country code or 1st letter (eg. B for BA...BZ)</span>
<span class="terminal-output"></span>
<span class="terminal-output">optional arguments:</span>
<span class="terminal-output">  -h, --help            show this help message and exit</span>
<span class="terminal-output">  -a, --all             get all available flags (AD to ZW)</span>
<span class="terminal-output">  -e, --every           get flags for every possible code (AA...ZZ)</span>
<span class="terminal-output">  -l N, --limit N       limit to N first codes</span>
<span class="terminal-output">  -m CONCURRENT, --max_req CONCURRENT</span>
<span class="terminal-output">                        maximum concurrent requests (default=30)</span>
<span class="terminal-output">  -s LABEL, --server LABEL</span>
<span class="terminal-output">                        Server to hit; one of DELAY, ERROR, LOCAL, REMOTE</span>
<span class="terminal-output">                        (default=LOCAL)</span>
<span class="terminal-output">  -v, --verbose         output detailed progress info</span></code></pre>


这些参数都是可选的。`-a` 选择文件中的已知国家代码，`-e` 选择所有两字母组合，`-l` 限制数量，`-m` 限制并发请求，`-v` 输出详细的单项日志。可以直接传两字母代码，也可传单字母前缀。测试时很有用的是 `-s` 或 `--server`，服务标签不区分大小写。

| 标签 | 原书使用的地址和场景 |
| --- | --- |
| `LOCAL` | 默认使用 `http://localhost:8000/flags`，由本机 HTTP 服务提供资源。 |
| `REMOTE` | 指向作者的公共站点。原书提到它由共享服务器托管并经过 Cloudflare CDN，缓存预热前后的下载速度可能不同。 |
| `DELAY` | 使用 `http://localhost:8001/flags`。由 `slow_server.py` 延迟响应，观察等待如何重叠。 |
| `ERROR` | 使用 `http://localhost:8002/flags`，在延迟之外加入模拟的 HTTP 错误。 |


<aside class="fluent-callout" data-kind="tip"><strong>搭建本地测试服务</strong>

在含有 `flags/` 资源目录及 `slow_server.py` 的示例目录里，`python3 -m http.server --bind 127.0.0.1` 可启动只接受本机连接的 `LOCAL`，默认端口为 8000。原书用 `python3 slow_server.py` 在 8001 启动 `DELAY`，可为请求加入 0.5–5 秒的随机延迟。原书用 `python3 slow_server.py 8002 --error-rate .25` 启动 `ERROR`，以约 25% 的概率返回模拟的 HTTP 418。图 20-1 的截图使用 8003，书中终端例和仓库配置使用 8002。独立练习页可以用一个本地服务复现固定的成功、404 和 503。[原书本地测试说明](https://github.com/fluentpython/example-code-2e/blob/cf3161ca006b106bfc0ba698e9135e9cdfb51e55/20-executors/getflags/README.adoc)

</aside>


默认情况下，三个脚本都向 `LOCAL` 请求人口最多的 20 个国家的国旗。每个脚本的默认并发连接数各不相同。以下是原书在自建服务上得到的历史输出。

**示例 20-11 · 使用 LOCAL 和默认的顺序参数**


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 flags2_sequential.py</span>
<span class="terminal-output">LOCAL site: http://localhost:8000/flags</span>
<span class="terminal-output">Searching for 20 flags: from BD to VN</span>
<span class="terminal-output">1 concurrent connection will be used.</span>
<span class="terminal-output">--------------------</span>
<span class="terminal-output">20 flags downloaded.</span>
<span class="terminal-output">Elapsed time: 0.10s</span></code></pre>


**示例 20-12 · 使用 DELAY 并选择 A、B、C 三个前缀**


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 flags2_threadpool.py -s DELAY a b c</span>
<span class="terminal-output">DELAY site: http://localhost:8001/flags</span>
<span class="terminal-output">Searching for 78 flags: from AA to CZ</span>
<span class="terminal-output">30 concurrent connections will be used.</span>
<span class="terminal-output">--------------------</span>
<span class="terminal-output">43 flags downloaded.</span>
<span class="terminal-output">35 not found.</span>
<span class="terminal-output">Elapsed time: 1.72s</span></code></pre>


**示例 20-13 · 使用 ERROR 演示异步版的错误汇总**


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 flags2_asyncio.py -s ERROR -al 100 -m 100</span>
<span class="terminal-error">ERROR site: http://localhost:8002/flags</span>
<span class="terminal-output">Searching for 100 flags: from AD to LK</span>
<span class="terminal-output">100 concurrent connections will be used.</span>
<span class="terminal-output">--------------------</span>
<span class="terminal-output">73 flags downloaded.</span>
<span class="terminal-output">27 errors.</span>
<span class="terminal-output">Elapsed time: 0.64s</span></code></pre>


示例 20-12 的三个前缀分别展开为 26 个代码，共 78 个候选地址。示例 20-13 的 `-al 100` 相当于 `-a -l 100`，从已知代码中取前一百个。`-m 100` 是请求的并发上限。随机产生的 27 个错误只代表当次实验。异步下载器的实现留在第 21 章。

#### flags2 示例中的错误处理

三个版本都把 `404` 当作单项下载的预期结果，由 `download_one()` 处理。其余异常传给外层批处理函数，在异步版则传给监督协程。先看顺序版共用的下载函数，再对照批量统计逻辑。

**示例 20-14 · flags2_sequential.py 的共用下载函数**

```python
from collections import Counter
from http import HTTPStatus

import httpx
import tqdm  # type: ignore

from flags2_common import main, save_flag, DownloadStatus

DEFAULT_CONCUR_REQ = 1
MAX_CONCUR_REQ = 1

def get_flag(base_url: str, cc: str) -> bytes:
    url = f'{base_url}/{cc}/{cc}.gif'.lower()
    resp = httpx.get(url, timeout=3.1, follow_redirects=True)
    resp.raise_for_status()
    return resp.content

def download_one(cc: str, base_url: str, verbose: bool = False) -> DownloadStatus:
    try:
        image = get_flag(base_url, cc)
    except httpx.HTTPStatusError as exc:
        res = exc.response
        if res.status_code == HTTPStatus.NOT_FOUND:
            status = DownloadStatus.NOT_FOUND
            msg = f'not found: {res.url}'
        else:
            raise
    else:
        save_flag(image, f'{cc}.gif')
        status = DownloadStatus.OK
        msg = 'OK'

    if verbose:
        print(cc, msg)

    return status
```

`tqdm` 的导入旁有一个 `# type: ignore`。书中脚注说明，当时的版本不提供该示例所需的类型信息。另一个导入 `DownloadStatus` 是支持模块定义的枚举，用来在批次结束时分类统计。

`get_flag()` 负责发请求并用 `raise_for_status()` 检查响应。`download_one()` 专门捕获 `HTTPStatusError` 并查看状态码。遇到 `404` 就设置 `NOT_FOUND`，其余状态异常原样抛回调用者。下载成功时进入 `try/except` 的 `else`，图片写好后才设置 `OK`。详细模式 `-v` 会把国家代码和状态说明也打印出来。返回给批处理函数的是枚举值。文件写入发生 `OSError` 时也会向上传播。可运行 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-25b67289e3-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E5%8C%BA%E5%88%86%E4%B8%8B%E8%BD%BD%E4%B8%8E%E5%86%99%E5%85%A5%E5%A4%B1%E8%B4%A5">下载与写入失败实操</a>，观察两类失败怎样交付。 [HTTPX 异常层次](https://www.python-httpx.org/exceptions/)

**示例 20-15 · flags2_sequential.py 的顺序 download_many**

```python
def download_many(cc_list: list[str],
                  base_url: str,
                  verbose: bool,
                  _unused_concur_req: int) -> Counter[DownloadStatus]:
    counter: Counter[DownloadStatus] = Counter()
    cc_iter = sorted(cc_list)
    if not verbose:
        cc_iter = tqdm.tqdm(cc_iter)
    for cc in cc_iter:
        try:
            status = download_one(cc, base_url, verbose)
        except httpx.HTTPStatusError as exc:
            error_msg = 'HTTP error {resp.status_code} - {resp.reason_phrase}'
            error_msg = error_msg.format(resp=exc.response)
        except httpx.RequestError as exc:
            error_msg = f'{exc} {type(exc)}'.strip()
        except KeyboardInterrupt:
            break
        else:
            error_msg = ''

        if error_msg:
            status = DownloadStatus.ERROR
        counter[status] += 1
        if verbose and error_msg:
            print(f'{cc} error: {error_msg}')

    return counter
```

先引入 20-14，再加入 20-15。要运行命令行入口，应在文件末尾保护性调用 `main(download_many, DEFAULT_CONCUR_REQ, MAX_CONCUR_REQ)`。辅助模块及资源文件的原始版本可从上方示例目录查到。

顺序版先排序，用 `Counter` 为 `OK`、`NOT_FOUND` 和 `ERROR` 计数。默认用 `tqdm` 包住国家代码序列，详细模式则直接遍历。单项调用返回时清空错误文案，按返回的状态计数。遇到未由 `download_one()` 处理的 HTTP 状态错误，批处理函数取出状态码和原因。连接失败等 `RequestError` 用异常信息和类型整理成文案。两类错误都计为 `ERROR`，详细模式把文案和当前国家代码一起打印。

在 `try` 主体内捕获 Ctrl-C 会跳出循环，把目前的计数返回给 `main()` 汇总。外围没有兜住其他异常，写入故障等意外错误会继续传播。中断也可能发生在获取下一项或清理时，原书的局部 `try` 只覆盖单项函数调用。接下来看这个流程怎样移到线程池。

#### 使用 futures.as_completed

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-25b67289e3-1/">实操 · 本机下载与有界提交</a>

要同时更新进度并处理每项请求的异常，线程池版将 `ThreadPoolExecutor` 与 `as_completed()` 配合使用。示例 20-16 是这个模块的完整清单。它定义了自己的 `download_many()`，单项下载和公共入口都从前面的模块导入。

**示例 20-16 · flags2_threadpool.py 的完整实现**

```python
from collections import Counter
from concurrent.futures import ThreadPoolExecutor, as_completed

import httpx
import tqdm  # type: ignore

from flags2_common import main, DownloadStatus
from flags2_sequential import download_one

DEFAULT_CONCUR_REQ = 30
MAX_CONCUR_REQ = 1000


def download_many(cc_list: list[str],
                  base_url: str,
                  verbose: bool,
                  concur_req: int) -> Counter[DownloadStatus]:
    counter: Counter[DownloadStatus] = Counter()
    with ThreadPoolExecutor(max_workers=concur_req) as executor:
        to_do_map = {}
        for cc in sorted(cc_list):
            future = executor.submit(download_one, cc,
                                     base_url, verbose)
            to_do_map[future] = cc
        done_iter = as_completed(to_do_map)
        if not verbose:
            done_iter = tqdm.tqdm(done_iter, total=len(cc_list))
        for future in done_iter:
            try:
                status = future.result()
            except httpx.HTTPStatusError as exc:
                error_msg = 'HTTP error {resp.status_code} - {resp.reason_phrase}'
                error_msg = error_msg.format(resp=exc.response)
            except httpx.RequestError as exc:
                error_msg = f'{exc} {type(exc)}'.strip()
            except KeyboardInterrupt:
                break
            else:
                error_msg = ''

            if error_msg:
                status = DownloadStatus.ERROR
            counter[status] += 1
            if verbose and error_msg:
                cc = to_do_map[future]
                print(f'{cc} error: {error_msg}')

    return counter


if __name__ == '__main__':
    main(download_many, DEFAULT_CONCUR_REQ, MAX_CONCUR_REQ)
```

默认并发数是 `DEFAULT_CONCUR_REQ = 30`，`MAX_CONCUR_REQ = 1000` 给这份教学脚本设了上限，避免用户无意创建过多线程。公共入口在待下载数量、命令行设置或默认值、程序上限中取最小值，用作 `max_workers`。

先按字母顺序遍历国家代码。线程池较小时，提交顺序可能使一段相邻代码陆续开始，完成顺序仍受 HTTP 响应影响。每次把 `download_one` 和它的实参一起交给 `submit()`，再用 `to_do_map[future] = cc` 保存任务归属。这样后来遍历 Future 时，即使看不到原参数，也能确定是哪一个国家代码出了错。

`as_completed()` 每次产生一个已完成的 Future。直接把这条迭代流交给 `tqdm`，并用 `total=len(cc_list)` 提供总项数，因为这个迭代器本身没有长度。404 和服务端失败都是已经处理过的请求，也会推进进度。进入循环体之后，`future.result()` 无需再等该任务结束，要么返回单项状态，要么在主线程重抛任务异常。统计逻辑与顺序版相同，区别在于顺序版手里已有当前国家代码，线程版要从 `to_do_map` 查回它。

这份教学实现会提交整批工作。等待下一项完成发生在 `for` 获取 Future 时，位于循环体内 `try` 之外。Ctrl-C 若发生在这个等待点，可能直接让控制流离开循环。随后退出执行器上下文时，默认会等待已提交的任务。若需要限制待办数量，可以少量提交、完成一项再补一项。预期的网络错误可归到当前输入，磁盘故障等其他异常则继续传播。

Future 到输入的字典是一种通用写法。你可以保存国家代码，也可以保存输入行号、文件名或任务 ID。完成顺序变了，仍可把状态报告给正确的输入。到这里，本章已分别看到执行器怎样协调大量 I/O 等待，以及进程池怎样把彼此独立的计算分到多个核心。

### 本章小结

本章先比较了两个并发 HTTP 客户端和一个顺序客户端。下载主要花时间等待网络，多个独立请求可以重叠等待，因此原书的两种并发实现都明显缩短了本次下载的总耗时。

接着观察执行器程序里的 Future，并指出它与 `asyncio.Future` 都能表示尚未结束的运算。两者的差异将在第 21 章进一步讨论。本章用 `Executor.submit()` 取得 Future，再用 `as_completed()` 遍历已经完成的项。

随后用 `ProcessPoolExecutor` 重写第 19 章的多核质数检查，让多个进程分担独立计算。执行器替应用管理进程和队列，不过启动、传输和调用的可序列化要求仍然存在。接着用一组只等待几秒并打印时间戳的任务观察线程池，区分工作实际结束与调用方取得结果的时机。

最后回到国旗下载。为了更新进度并处理各项错误，程序提交时用字典把 Future 与国家代码关联起来，之后从 `as_completed()` 取得 Future 时找回对应输入。这样进度按完成情况推进，每项结果或异常也能归到正确的请求。

### 延伸阅读

- Brian Quinlan 为标准库贡献了 `concurrent.futures`。他在 PyCon Australia 2010 的《The Future Is Soon!》没有用幻灯片，直接在 Python 控制台敲代码演示。讲演用一则短片说明动机。XKCD 作者 Randall Munroe 利用 Google Maps 绘制城市周边的驾车时间分布，无意间使服务过载。正式设计见 PEP 3148，Quinlan 在其中提到 Java `java.util.concurrent` 对这套接口的影响。 [PEP 3148](https://peps.python.org/pep-3148/)
- 第 19 章的延伸阅读里有线程、进程和同步原语的资料。其中的执行器用法可和 Python 标准库文档里的两个池示例对照看。 [Python 3.10 · concurrent.futures](https://docs.python.org/3.10/library/concurrent.futures.html)

### 题外话 · 避免直接管理线程

> 并发是计算机科学里最难的几个课题之一，通常还是能避就避。<br>
> ——David Beazley，PyCon 2009《A Curious Course on Coroutines and Concurrency》第 9 张幻灯片

Beazley 的引文出自 PyCon 2009 教程《A Curious Course on Coroutines and Concurrency》的第 9 张幻灯片。作者同时认同这句提醒与 Simionato 在章首对独立任务的观察。他在本科的并发课上写过 POSIX 线程程序，学到的一个经验是，应用开发者不必亲手管理每把锁和每条线程，就像平时不必手动调用 `malloc` 和 `free`。这些细节可以交给有经验和时间验证实现的基础设施维护者。开发应用时，通常用不着系统编程的每一项控制能力。

这也是作者看重执行器的原因。线程、进程与队列仍然在底层工作，应用通过更高层接口使用它们。执行器最擅长「易并行问题」，即子任务几乎无需相互通信就能各自完成。这已经覆盖许多应用程序的并发需求。对于必须协调共享状态的复杂问题，也还有更高层的选择。操作系统仍会使用线程，语言和框架则可以通过更容易正确使用的抽象减少应用代码直接操作线程和锁的需要。Paul Butcher 的《Seven Concurrency Models in Seven Weeks》介绍了多条这样的路线。

Go、Erlang、Elixir 和 Clojure 都是原书提到的例子。Erlang 从一开始就把并发放在设计中心，不过作者坦言，学惯了 Python 之后，他不喜欢 Erlang 的语法。曾是 Ruby on Rails 核心贡献者的 José Valim 为 Elixir 设计了另一套语法。和 Lisp、Clojure 一样，Elixir 支持语法宏，可以写出很有表现力的领域专用语言。宏也可能让不同项目形成各自的方言，彼此难以迁移。作者用 Lisp 的方言分化与 Common Lisp 的标准化经历说明这种代价，并期待 José Valim 能带领 Elixir 社区避免同样的分裂。原书认为数据库封装与查询生成库 Ecto 展示了宏可以怎样形成易用而灵活的数据库接口。

Go 采用另一组取舍。它没有宏、类继承或运算符重载，语法和元编程能力也较为克制。作者认为，这种限制帮助程序员预测代码行为和性能，对于高并发、关键业务的环境很有用。Go 在这类场景中瞄准的是原来常由 C++、Java 或 Python 承担的工作。他看好 Elixir 和 Go 的发展，也认为它们会吸引价值取向不同的用户。按他的观察，编程语言的历史上，限制更多的设计往往能吸引更多程序员。

### 本章重点自测

1. 下载任务主要花时间在等待网络，为什么几个线程可能比顺序执行更快？
2. `ThreadPoolExecutor` 和 `ProcessPoolExecutor` 分别适合怎样的负载？进程池有哪些额外成本？
3. `submit()` 的返回是什么？怎样把异常带回提交者？
4. `done()` 为真意味着成功吗？`result(timeout=...)` 超时会停止后台任务吗？
5. `map()` 的第二项很慢、第三项先完成时，消费方会先看到哪项？
6. 为什么示例 20-3 的终端打印顺序未必和 `map()` 的产出一致？
7. `as_completed()` 怎么和 Future 到输入的字典配合？
8. 怎样让进度条体现真实完成数？成功、404、其他失败是否都推进进度？
9. 20-14 为什么单独处理 404？磁盘写入失败由谁处理？
10. 设置 `max_workers=4` 后，Python 3.10 是否只会提交四项任务？
11. 为什么进程池示例要保护主入口，并将工作函数定义在模块级？
12. 运行有界下载练习时，怎样验证发生的错误属于正确的输入？
13. 一个工作线程正在处理 A，B 还在排队。调用 `shutdown(wait=False, cancel_futures=True)` 后，两个 Future 各会怎样？
14. Python 3.14 的 `map(..., buffersize=2)` 改变的是输入读取还是输出顺序？如何验证与默认行为的区别？
15. 在协程中已经拿到线程池的 Future。为什么要用 `await asyncio.wrap_future(future)`？直接调用尚未完成的 `future.result()` 会怎样？
16. HTTP 响应是 200，但目标路径恰好是目录。示例 20-16 会把这项计作 `NOT_FOUND` 或 `OK` 吗？异常在哪里出现？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. 多个线程可以重叠网络等待，总体不必依次等待全部响应。
2. 线程池适合许多阻塞等待，进程池适合足够重的独立计算。后者有进程启动、数据序列化与传输成本。
3. 返回 Future。调用其 `result()` 时，任务异常会在读取处再次抛出。
4. 已结束还可能是异常或取消。超时只说明本次等待没有见到结果。
5. 先看到第二项，`map()` 按输入顺序产出。
6. 打印发生在各个工作线程中，主线程取得结果则受输入顺序约束。
7. 提交后登记 `future_to_input[future] = item`，每个 Future 完成时先找回对应输入。
8. 用 `as_completed()` 的迭代推进。三类都属于已处理项。
9. 404 表示这个资源不存在，可以进入单独状态。写文件异常仍会从工作函数向上传播。
10. 该值只限制活跃工作线程数。要限制已提交且未收集的数量，应维护自己的提交窗口。
11. 子进程需要导入函数定义，主入口保护能阻止导入时递归创建进程。
12. 用已知会返回 404 和 503 的本地路径，断言结果中的输入 ID、状态和成功文件集合。
13. B 被取消，调用 B 的 `result()` 会抛 `CancelledError`。A 继续运行，调用方仍可读取 A 的结果。执行器也拒绝新提交。
14. 它限制未交付结果的提交缓冲，输出仍按输入顺序。用会记录已读取项的生成器，检查 `map()` 返回后、第一次读取结果前，默认调用已取完有限输入，带缓冲的调用仅取得前两项。
15. 包装后可以暂停当前协程，线程的返回值或异常会送回事件循环。直接调用未完成的 `result()` 会阻塞循环线程，其他协程在这段时间内无法推进。
16. 写入时会抛出 `OSError` 的子类，执行器通过该项 Future 把异常带回。示例的批处理没有捕获这类异常，因而在 `future.result()` 处继续传播，不会把它记成远端 404 或成功。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a19ada9cbe-1/">第 21 章 异步编程</a>
