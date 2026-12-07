---
title: 受管上下文
date: '2026-12-07 08:17:00'
description: Python 学习笔记，受管上下文。
cover: /images/covers/fluent-100c0fd1e0-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 23fd96bced7bb1a3
obsidian_day: '2026-12-07'
obsidian_order: 78
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>来电汪（第八世代）</li><li>逐电犬（第八世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/">第 1 章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0e5cc75362-1/#%E4%B8%8A%E4%B8%8B%E6%96%87%E7%AE%A1%E7%90%86%E5%99%A8%E4%B8%8E-with-%E5%9D%97">with 协议</a>

**上下文管理器最完整的概念：“受管上下文（managed contexts）”**。<br>
它把之前的：

- 上下文管理器

- `__enter__` / `__exit__`

- 异步上下文管理器

- 资源管理


全部统一到一个大的框架：**受管上下文（managed context）**。

---


## 受管上下文与资源的进入和退出

### 🧠 一、严谨定义：什么是“受管上下文”（managed context）？

**受管上下文 = 使用 `with` 或 `async with` 语句来管理资源生命周期的代码块。**

它包含：

- 一个上下文管理器（context manager）

- 一个语句块（suite / block）

- 进入上下文（entering the context）

- 退出上下文（exiting the context）

- 自动处理资源获取与释放


先看经典定义（来自 Python 数据模型）：

> **上下文管理器（context manager）是实现 `__enter__` 和 `__exit__` 的对象。**<br>
> 在 `with cm:` 中，Python 会创建一个“受管上下文”（managed context），并在进入/退出时自动调用上述两个方法。

而：

> **异步上下文管理器（async context manager）是实现 `__aenter__` 和 `__aexit__` 的对象。**<br>
> 用 `async with` 调用。

换句话说：

#### **with = 受管上下文的同步版**

#### **async with = 受管上下文的异步版**

---

### 😀 二、人话解释：受管上下文 ≈ “把重要的事情交给管家处理”

你把阅读视角换成生活抽象就非常好理解：

使用 `with` 就像雇佣了一个生活管家：

```python
with open('data.txt') as f:
    f.read()
```

- **进入上下文**：管家帮你打开文件

- **你在里面做事**：读文件

- **退出上下文**：管家帮你把文件关上

- **成功进入后离开代码块时**：Python 会调用 `__exit__()`，它负责实际执行收尾。


所以：

> **受管上下文 = “自动收尾的代码块”**

---

### 🆚 三、C 语言视角：为什么 Python 需要受管上下文？

你来自 C 背景，这部分你会秒懂。

在 C 里：

```c
FILE *fp = fopen("file.txt", "r");
...
fclose(fp);
```

你必须自己：

- 打开文件

- 管理错误

- 在所有 exit path 调用 fclose


甚至必须写：

```c
if (error) goto cleanup;
...
cleanup:
    if (fp) fclose(fp);
```

C 没有：

- 自动资源管理

- 自动错误处理

- 自动清理

- 自动调用析构器（只有 C++ 支持 RAII）


而 Python 的 `with`：

- **把 RAII（C++ 的资源自动管理）用协议化方式引入解释器**

- **只需要写一次 `__enter__` / `__exit__`，所有使用者统一受益**


---


## 同步与异步上下文的协议

### 🧱 四、Python 的 `with` 语句底层逻辑（非常重要！）

当你写：

```python
with EXPR as VAR:
    BLOCK
```

Python 实际做的是（等价伪代码）：

```python
mgr = EXPR
enter = type(mgr).__enter__
exit = type(mgr).__exit__
value = enter(mgr)
has_exception = False

try:
    VAR = value
    BLOCK
except BaseException as error:
    has_exception = True
    if not exit(mgr, type(error), error, error.__traceback__):
        raise
finally:
    if not has_exception:
        exit(mgr, None, None, None)
```

这意味着：

#### ✔ `__enter__` 在进入时自动调用

#### ✔ `__enter__` 成功后，离开时执行 `__exit__`

`as` 目标赋值也在退出协议保护之内。`return`、`break` 和 `continue` 离开时走 `finally`，并把三个 `None` 传给 `__exit__()`。如果进入本身抛出异常，这个管理器的退出方法不会执行。

#### ✔ `__exit__` 有权决定是否吞掉异常

这才叫做“受管上下文”。

---

### ⚙️ 五、Python 的 `async with` 底层逻辑（异步版）

当你写：

```python
async with EXPR as VAR:
    BLOCK
```

Python 实际运行伪代码是：

```python
mgr = EXPR
enter = type(mgr).__aenter__
exit = type(mgr).__aexit__
value = await enter(mgr)
has_exception = False

try:
    VAR = value
    BLOCK
except BaseException as error:
    has_exception = True
    if not await exit(mgr, type(error), error, error.__traceback__):
        raise
finally:
    if not has_exception:
        await exit(mgr, None, None, None)
```

`BLOCK` 表示可包含普通语句以及 `await` 的语句块。协议等待的是进入与退出方法返回的可等待对象。

---

#### ✔ 1. `__aenter__` / `__aexit__` 必须可 await

适用于：

- async 打开连接

- async 获取数据库 session

- async 获取锁（asyncio.Lock）

- async 事务管理


---

#### 块内操作可同步，也可等待

异步上下文只约定进入和退出时可等待。块内可同时出现普通语句和 await，直接调用阻塞 API 仍会占用事件循环线程。

适用于：

- 网络 IO

- 数据库 IO

- 文件 IO

- 任何 async 操作


---


## 同步和异步管理器的实现

### 🧪 六、同步上下文管理器完整示例

```python
class MyCtx:
    def __enter__(self):
        print("进入上下文：获取资源")
        return "hello"

    def __exit__(self, exc_type, exc, tb):
        print("退出上下文：释放资源")
        if exc:
            print("发生异常：", exc)
        return False  # 不吞异常

with MyCtx() as v:
    print("v =", v)
    # raise ValueError("Oops!")
```

输出：

```
进入上下文：获取资源
v = hello
退出上下文：释放资源
```

如果你取消注释：

```
进入上下文…
发生异常 ValueError...
退出上下文…
Traceback...
```

---

### 🧪 七、异步上下文管理器完整示例

```python
import asyncio

class AsyncCtx:
    async def __aenter__(self):
        print("Async enter")
        return "world"

    async def __aexit__(self, exc_type, exc, tb):
        print("Async exit")
        return False

async def main():
    async with AsyncCtx() as v:
        print("v =", v)

asyncio.run(main())
```

输出：

```
Async enter
v = world
Async exit
```

只要看到 `async with`，你就能判断：

> 这是一个自动管理 async resource 的受管上下文。

---


## 文件、锁、会话和资源栈

### 🔌 八、真实世界中的受管上下文示例（非常有用）

---

#### ① 文件

```python
with open("x.txt") as f:
    f.read()
```

自动关闭文件。

---

#### ② 锁

```python
from threading import Lock

lock = Lock()
with lock:
    critical_section()
```

自动 acquire / release。

---

#### ③ asyncio 异步锁

```python
lock = asyncio.Lock()

async with lock:
    await critical_task()
```

---

#### ④ 数据库 session（FastAPI 最常见）

```python
async with async_session() as session:
    await session.execute(...)
```

事务自动提交/回滚。

---

#### ⑤ aiohttp HTTP 客户端

```python
async with aiohttp.ClientSession() as session:
    async with session.get(url) as resp:
        text = await resp.text()
```

自动释放 TCP 连接、超时、资源。

---

#### ⑥ contextlib.ExitStack（复杂场景）

可同时管理多个上下文。

```python
from contextlib import ExitStack

with ExitStack() as stack:
    f1 = stack.enter_context(open("a"))
    f2 = stack.enter_context(open("b"))
```

在多文件、多连接场景下非常好用。

---

### 📘 九、为什么“受管上下文”如此重要？

作者想传达的核心思想：

#### ✔ 1. Python 的资源管理不是语法特例，而是“协议”

不是像 Java 那样搞“try-with-resources 语法特例”。<br>
而是把资源管理变成一种：

- 可扩展

- 可继承

- 可重载

- 可异步

- 统一抽象


的协议。

---

#### ✔ 2. `with` 与 `async with` 只是协议的语法糖

本质：

- 同步：`__enter__` / `__exit__`

- 异步：`__aenter__` / `__aexit__`


---

#### ✔ 3. 很多框架就是建立在这个“受管上下文”概念上

如：

- FastAPI 数据库 session

- SQLAlchemy 的事务

- aiohttp 的连接池

- asyncpg 连接

- AnyIO、Trio 的任务池

- pytest 的 resource fixture


你以后学框架时会经常遇到：

> “这个对象必须在 async with 里使用。”

---

#### ✔ 4. 这体现了 Python 数据模型的强大

你写一个方法名，解释器帮你处理整个上下文生命周期。

---

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-37235c64a7-1/">属性访问</a>
