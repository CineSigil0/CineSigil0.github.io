---
title: 使用await的异步编程
date: '2026-12-06 08:15:00'
description: Python 学习笔记，使用await的异步编程。
cover: /images/covers/fluent-60a8c826f6-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 624eba5aee51bc86
obsidian_day: '2026-12-06'
obsidian_order: 76
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>尼多兰（第一世代）</li><li>尼多娜（第一世代）</li><li>尼多后（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/">第 1 章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a19ada9cbe-1/#%E6%96%B0%E6%A6%82%E5%BF%B5-%C2%B7-%E5%8F%AF%E7%AD%89%E5%BE%85%E5%AF%B9%E8%B1%A1">可等待对象</a>


## 协程函数、await 与事件循环

### 一、严谨版：`async` / `await` 在 Python 里的精确定义

#### 1. 用 `async def` 定义协程函数

```python
async def foo():
    return 42
```

- 这个函数体不含 `yield`，因此调用会创建原生协程对象。函数体到被驱动时才执行。

    ```python
    c = foo()  # c 是 coroutine object，不是 42
    ```


想真正执行它，需要：

- `await foo()` （在另一个协程里）

- 或者在最外层：`asyncio.run(foo())`


> 协程函数 = 返回协程对象的函数<br>
> 协程对象 = 可以被调度、可以暂停/恢复的执行单元

`async def` 的函数体如果含 `yield`，它定义的是异步生成器函数，通常用 `async for` 驱动。

---

#### 2. `await expr` 是可能暂停的位置

`await` 后面必须是一个 **可等待对象（awaitable）**，包括：

- 协程对象（`foo()`）

- `asyncio` 提供的 Task / Future

- 实现了 `__await__` 协议的对象


`await x` 开始驱动 `x` 或等待它的完成。能立即得到结果时，当前任务直接继续。只有当下游不能继续推进并挂起时，当前任务才把执行机会交还给调度器。恢复后，`await x` 得到值，或在该位置抛出异常。`await` 调用链中的同步睡眠或重计算仍会阻塞运行它的线程。 [Python · 可等待对象](https://docs.python.org/3.10/library/asyncio-task.html#awaitables)

---

#### 3. 事件循环（Event Loop）：`asyncio` 的心脏

你会经常看到：

```python
import asyncio

async def main():
    ...

asyncio.run(main())
```

`asyncio.run()` 做的就是：

1. 创建一个事件循环（event loop）

2. 把 `main()` 这个协程丢进去

3. 不停地：

    - 找出“就绪的协程”

    - 在循环所在的线程里推进其中一个就绪任务

    - 遇到暂时无法完成的异步等待时，当前任务挂起

    - 等待 IO 完成之后再恢复


**这就是单线程协作式调度**。<br>
看起来像很多东西在“同时”跑，但其实是事件循环在安排谁先谁后。

---

#### 4. 同步调用和异步等待

- **同步调用**在当前执行路径中返回值或抛出异常。若调用需要等待网络并且采用阻塞式 I/O，当前线程会在这段时间等待。
- **异步等待**可以挂起当前任务。I/O 结果未就绪时，循环可以推进其他已就绪任务，收到完成通知后再恢复原任务。

---

### 二、人话版：一个送快递的比喻（非常好用）

想象你有一个送快递的小哥（一个线程）：

#### 同步风格（没有 async/await）：

你给他一堆任务：

1. 去 A 楼取件，等 10 分钟

2. 去 B 楼取件，等 12 分钟

3. 去 C 楼取件，等 8 分钟


**同步写法就像这样：**

```python
def get_a():
    time.sleep(10)  # 等待
def get_b():
    time.sleep(12)
def get_c():
    time.sleep(8)

def main():
    get_a()
    get_b()
    get_c()
```

小哥会：

- 在 A 楼门口干等 10 分钟

- 再在 B 楼门口干等 12 分钟

- 再在 C 楼门口干等 8 分钟


> CPU 此时就像这个小哥，IO 等待阶段都在发呆。

---

#### 异步风格（async/await + 事件循环）：

换一种干活方式：

- 小哥把三个取件单都贴给物业前台（底层 IO 系统）

- A 楼在准备 → 他去跑去 B 楼

- B 楼也在准备 → 他跑去 C 楼

- 谁准备好了，他就去拿一下


这个过程就是：

```python
import asyncio

async def get_a():
    await asyncio.sleep(10)

async def get_b():
    await asyncio.sleep(12)

async def get_c():
    await asyncio.sleep(8)

async def main():
    await asyncio.gather(get_a(), get_b(), get_c())
```

**重要区别：**

- 同步：等待 IO 时，线程闲着

- 异步：等待 IO 时，线程去干别的 IO


**本质：async/await 把“等待时间”变成可以利用的时间。**

---


## 用最小实验观察并发

### 三、C 视角：你在 C 里要做多少事，Python 帮你干了什么？

在 C 里想做异步 IO，一般有几条路：

1. 多线程 + 阻塞 IO

2. `select` / `poll` / `epoll` + 状态机

3. 第三方库（libuv 等）


如果你用 `select`/`epoll` 路线，本质要：

- 写一个事件循环（while+select）

- 手动维护一堆“状态对象”

- 手写状态机：

    - 连接中

    - 已连接

    - 发送中

    - 接收中

    - 关闭中


Python 的 `asyncio` 帮你干了几件大事：

1. 帮你封装了 epoll/select（事件循环）

2. 帮你用协程自动保存状态（不需要自己写状态机）

3. 用 `await` 把“回调地狱”变成像顺序代码一样可读


所以：

> **async/await = 用语法糖 + 协程替你写了“状态机 + 回调 + 调度”的那一堆脏活。**

---

### 四、最小可运行示例：看得见“并发”的效果

#### 1. 同步版（阻塞）

```python
import time

def do_task(name, delay):
    print(f"{name} start")
    time.sleep(delay)
    print(f"{name} end")

def main():
    start = time.time()
    do_task("A", 2)
    do_task("B", 2)
    end = time.time()
    print("total:", end - start)

if __name__ == "__main__":
    main()
```

输出（大约）：

```text
A start
A end
B start
B end
total: 4.00 秒左右
```

---

#### 2. 异步版（同样是“等 2 秒”，但并发执行）

```python
import asyncio
import time

async def do_task(name, delay):
    print(f"{name} start")
    await asyncio.sleep(delay)
    print(f"{name} end")

async def main():
    start = time.time()
    await asyncio.gather(
        do_task("A", 2),
        do_task("B", 2),
    )
    end = time.time()
    print("total:", end - start)

if __name__ == "__main__":
    asyncio.run(main())
```

输出（大约）：

```text
A start
B start
A end
B end
total: 2.00 秒左右
```

**你只用了一个线程，但完成了两倍的 IO 工作。**

这里 `asyncio.sleep` 模拟的是“等待网络/磁盘/数据库”的时间。

---


## 并发请求与工程约束

### 五、真实 IO 示例骨架：并发爬几个网页

用 `aiohttp` 的典型写法（不用现在记 API，只看 async/await 结构）：

```python
import asyncio
import aiohttp

URLS = [
    "https://www.python.org",
    "https://docs.python.org/3/",
    "https://www.baidu.com",
]

async def fetch(session, url):
    async with session.get(url) as resp:
        text = await resp.text()
        print(url, "长度:", len(text))

async def main():
    async with aiohttp.ClientSession() as session:
        tasks = [fetch(session, url) for url in URLS]
        await asyncio.gather(*tasks)

if __name__ == "__main__":
    asyncio.run(main())
```

整个流程：

1. `main()` 是协程，交给 `asyncio.run`

2. `fetch` 是协程，每个 URL 一个任务

3. `session.get()` 是异步 HTTP 请求

4. `await resp.text()` 等待服务器传输数据

5. 网络等待期间，事件循环会去跑其它任务


**对你来说就是一堆看起来“顺序写”的代码，对 Python 来说是高度异步调度。**

---

### 六、工程上三个一定要记住的规则

1. **`async` / `await` 只适合 IO 密集型**

    - 大量网络请求

    - 大量磁盘 IO

    - 等待数据库

    - 等待 redis / 消息队列


    如果是纯 CPU 计算（大矩阵乘法、图像处理），`asyncio` 并不能加速 —— 反而要用进程池或 C 扩展。

2. **`asyncio` 里不要用阻塞调用**<br>
    比如：

    - 不要在协程里用 `time.sleep()`

    - 不要在协程里用阻塞的 `requests.get()`<br>
        替代方案：

    - 用 `await asyncio.sleep()`

    - 用 `aiohttp` 这类异步库


    阻塞调用会让整个事件循环卡住，相当于把小哥绑在一个门口出不来。

3. **最外层只允许有一个 `asyncio.run()`**<br>
    常见结构：

    ```python
    async def main():
        ...

    if __name__ == "__main__":
        asyncio.run(main())
    ```


---


## 从 await 过渡到异步服务与迭代


你目前已经看过：

- 协程（基于生成器的那一套）

- 迭代器、生成器

- 数据模型中的“可恢复执行”概念


`async` / `await` 的定位大概是：

1. 把“生成器协程”的概念变成更清晰的语法：

    - `async def` 替代 `@coroutine` 的生成器

    - `await` 替代手写 `yield from` + Future 的组合

2. 用 `asyncio` 提供标准事件循环和异步 IO 原语：

    - 不用你自己写 select / epoll

    - 不用你自己维护状态机

3. 让“非阻塞 IO + 协程”成为一等公民，形成完整生态：

    - 异步 HTTP、数据库、消息队列、Web 框架（FastAPI）


你之后看 FastAPI 时会发现：视图函数经常写成：

```python
@app.get("/")
async def index():
    ...
```

这就是我们今天讲的东西在 Web 框架里的应用。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0475968bf4-1/">事件循环、阻塞调用与任务取消</a>
