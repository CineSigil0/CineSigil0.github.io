---
title: 上下文管理器概念
date: '2026-12-06 08:12:00'
description: Python 学习笔记，上下文管理器概念。
cover: /images/covers/fluent-172433ffc3-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 8843201e96d6a0f8
obsidian_day: '2026-12-06'
obsidian_order: 73
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>宝贝龙（第三世代）</li><li>甲壳龙（第三世代）</li><li>暴飞龙（第三世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/">第 1 章</a>

<img src="/images/fluent-python/9f6e99c488b9f4d5.webp" alt="Pasted image 20251127145457">


## with 协议与资源生命周期

### 🧠 一、严谨理论解释：什么是“上下文管理器”？

在 Python 的数据模型中：

> **上下文管理器是实现了 `__enter__` 和 `__exit__` 方法的对象，能够支持 `with` 语句来自动管理资源的获取与释放。**

也就是说：

##### 一个类只要实现：

```python
obj.__enter__()
obj.__exit__(exc_type, exc_value, traceback)
```

它就属于“上下文管理器协议（Context Management Protocol）”。

#### **`__enter__`** 的职责：

- 资源初始化（打开文件、连接数据库、获取锁）

- 返回 with 语句中的“as 变量”


#### **`__exit__`** 的职责：

- 资源回收（关闭文件、释放锁）

- 异常处理逻辑（是否吞掉异常）


`__exit__` 的三个参数：

|参数|含义|
|---|---|
|exc_type|异常类型|
|exc_value|异常对象|
|traceback|异常的追踪栈|

如果 `__exit__` 返回 True，则表示异常已处理，不继续抛出。

---

### 😀 二、人话版：上下文管理器是什么？

你可以把上下文管理器理解成：

> **一个能自动帮你“开门 → 使用 → 关门”的智能管家。**

使用：

```python
with open("data.txt") as f:
    f.read()
```

这背后的逻辑是：

1. “开门”（打开文件） → `__enter__`

2. “你在房间里做事”（代码块）

3. “关门”（关闭文件） → `__exit__`


无论代码块里：

- 成功执行

- 中间抛异常

- 提前 return


管家都一定会帮你关门。

##### 也就是说：

> **上下文管理器保证资源“有借有还”，不会忘记归还。**

为了防止资源泄漏，它是一种“必然执行 clean-up 的结构化编程方式”。

---


## 显式清理与多条退出路径

### 🆚 三、C 语言视角：为什么 C 没法做到 with？

C 程序常见的资源管理形式是：

```c
FILE *fp = fopen("data.txt", "r");
if (fp == NULL) return -1;

/* 使用资源 */

fclose(fp);  // 别忘了
```

问题：

##### ❌ 你必须显式 close

##### ❌ return 过早就忘记 close

##### ❌ 每个 exit path 都要重复写 clean-up

##### ❌ 异常不会自动清理（C 没有异常机制）

复杂函数可能要写：

```c
fp = fopen(...);
if(err1) goto CLEANUP;

buf = malloc(...);
if(err2) goto CLEANUP;

CLEANUP:
    if(fp) fclose(fp);
    if(buf) free(buf);
```

Python 的上下文管理器用：

```python
with open(...) as f:
    do something
```

**自动执行 clean-up。**<br>
不用 goto，不用手动 free，不会忘记 close，不怕异常提前跳出。

这就是高级语言的优势。

---


## 类和生成器的实现方式

### 🧪 四、代码示例：手写一个上下文管理器

#### 1. 用类实现

```python
class MyContext:
    def __enter__(self):
        print("进入：资源已获取")
        return "我是进入时返回的值"

    def __exit__(self, exc_type, exc_val, exc_tb):
        print("退出：资源已释放")
        if exc_type:
            print("出现异常：", exc_val)
        return False   # 不吞掉异常
```

使用：

```python
with MyContext() as val:
    print(val)
    raise ValueError("Oops!")
```

输出：

```
进入：资源已获取
我是进入时返回的值
出现异常： Oops!
退出：资源已释放
Traceback ...
```

即使抛异常也会执行 `__exit__`！

---

### 🪄 五、用生成器快速实现（上下文管理器捷径）

这也是Python 学习笔记介绍的重点：<br>
`contextlib.contextmanager`

```python
from contextlib import contextmanager

@contextmanager
def myctx():
    print("进入")
    yield "返回值"
    print("退出")
```

使用：

```python
with myctx() as v:
    print(v)
```

效果一样。

生成器把 `yield` 当作“上下文分界点”：

- yield 前 → `__enter__`

- yield 后 → `__exit__`


非常优雅。

---


## 进入、异常传递与退出顺序

### 🪐 六、上下文管理器内部怎么运作？（底层机制）

这段伪代码揭示 with 的真实含义：

```python
manager = EXPR
enter_func = manager.__enter__
exit_func = manager.__exit__

value = enter_func()

try:
    BLOCK
except Exception as e:
    if not exit_func(type(e), e, e.__traceback__):
        raise
else:
    exit_func(None, None, None)
```

你可以清晰地看到：

##### ✔ 上下文管理器把异常传给 `__exit__`

##### ✔ `__exit__` 决定是否吞掉异常

##### ✔ 无论如何都会执行退出操作

这比 try/finally 更高级、更语义化。

---

### 📘 七、为什么上下文管理器如此重要？

作者 Luciano 强调：

##### **上下文管理器是体现“协议编程 + 数据模型”的典型例子。**

它体现 Python 的核心理念：

- 行为由“协议”决定（实现方法而不是继承接口）

- with 是语法糖，但核心是 `__enter__` + `__exit__`

- 所有资源型对象都可以统一管理

- 结构化并安全地处理资源

- 构建“行为封装”的最佳模式（数据库会话、锁、网络连接）


你会在全 Python 生态看到大量上下文管理器：

- 打开文件：`open()`

- 锁：`threading.Lock()`

- 数据库事务：`with connection:`

- 改变工作目录：`with contextlib.chdir()`

- 捕获异常：`with pytest.raises():`

- 定时器：`with Timer():`

- 弹性/事务系统：`with transaction.atomic():`


作者认为：

> **上下文管理器 + 协程 + 迭代器 构成 Python 最强的控制流机制。**

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-27d59e4ed6-1/">什么是python的一致性特质</a>
