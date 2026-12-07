---
title: 协程概念
date: '2026-12-07 08:23:00'
description: Python 学习笔记，协程概念。
cover: /images/covers/fluent-48e4d3ac2b-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: a6ebb654f4100b09
obsidian_day: '2026-12-07'
obsidian_order: 84
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>伊布（第一世代）</li><li>水伊布（第一世代）</li><li>雷伊布（第一世代）</li><li>火伊布（第一世代）</li><li>太阳伊布（第二世代）</li><li>月亮伊布（第二世代）</li><li>叶伊布（第四世代）</li><li>冰伊布（第四世代）</li><li>仙子伊布（第六世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/">第 1 章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-6e69ca9c36-1/#%E7%BB%8F%E5%85%B8%E5%8D%8F%E7%A8%8B">第 17 章</a>


## 可暂停的执行与协程状态

### 🧠 一、严谨理论解释：Python 协程是什么？

**协程**是能在执行中暂停并保留执行状态、以后从暂停处恢复的计算。这里区分两种 Python 中的用法。

- **经典协程**使用普通 `def` 中的 `yield`。创建的是生成器对象。驱动方可通过 `send()` 恢复它，并接收下一次产出的值，也可用 `close()` 请求结束。
- **原生协程**由不含 `yield` 的 `async def` 定义。调用得到可等待的协程对象，通常由 `await` 或运行框架驱动。它没有同步迭代器协议。`async def` 内含 `yield` 则定义异步生成器。

暂停的局部变量和执行位置会保留，恢复后可以继续使用。相关实操见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-9a19705877-1/">经典协程的 send、close 与返回值</a>。

---

### 😀 二、人话讲解：协程到底是什么？

协程不难，你可以把它想象成：

#### 🎬 **一部电影可以“暂停并继续拍”而不是一次性拍完**

普通函数像这样：

> 开始 → 执行 → 返回 → 结束<br>
> （一次性没法停）

生成器加上 yield：

> 开始 → 执行 → 暂停 → 恢复 → 暂停 → 恢复 → … → 完成

协程更强：

> 开始 → 暂停 → 等待外部值 → 接收值 → 继续执行<br>
> （还能接收外部消息）

它像：

- 游戏里的“存档 → 读档”

- 可暂停的微剧本

- 会接收你指令的 NPC

- “会停、会等你的函数”


---


## 协程如何交给调度器

### 三、协程与调度

在同一个 asyncio 事件循环线程中，别的任务通常要等当前任务让出控制权后才能执行。协程对象的暂停与恢复由运行时支持，任务能否并发取决于驱动方式。任务的内存和运行成本还取决于其保留的状态和使用的资源。

---


## 用 yield 和 send 交换数据

### 🧪 四、实例：用生成器写协程

最基础的协程来自生成器：

```python
def coroutine():
    print("Start")
    x = yield 1    # 第一次暂停点
    print("Received:", x)
    y = yield 2    # 第二次暂停点
    print("Received:", y)
```

执行：

```python
c = coroutine()
print(next(c))     # Start, 输出 1
print(c.send(100))  # Received: 100, 输出 2
try:
    c.send(200)    # Received: 200
except StopIteration:
    pass
```

你会看到：

##### ✔ next() 会启动协程

##### ✔ send(value) 可以把数据“塞进”协程

##### ✔ yield 接收外部值

这是普通函数永远做不到的。

---


## 原生协程、await 与迭代协议

### 🌀 五、现代 async/await 协程（重点）

现代协程不是生成器，是语法级别的：

```python
async def worker():
    print("A")
    await asyncio.sleep(1)
    print("B")
```

依次等待两次会先完成第一项再开始第二项，因此输出 `A B A B`。

```python
import asyncio

async def main():
    await worker()
    await worker()

asyncio.run(main())
```

若把两项一起交给 `await asyncio.gather(worker(), worker())`，两次等待可以重叠。在这个示例中通常会先看到两个 `A`，再看到两个 `B`。`await` 等待尚未就绪的可等待对象时可以让出控制权，已经就绪的对象也可能立刻完成。协程里调用会阻塞的同步代码仍会阻塞事件循环线程。

---

### ⚙️ 六、协程与迭代器的深度关系

同一个同步生成器对象既能由 `next()` 逐项驱动，也能在设计允许时通过 `send()` 把值送进暂停处。用普通生成器做迭代时，往往忽略 `yield` 表达式收到的值。经典协程则可以将它赋给局部变量。`throw()` 可向暂停处传入异常，`yield from` 可将控制委托给子生成器并接收其正常返回值。

原生协程使用 `await` 委托给可等待对象。学习这两种机制时，分别追踪谁恢复它、何时暂停、输出如何交给调用方。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7d98c301a9-1/">Python 序列与行为协议</a>
