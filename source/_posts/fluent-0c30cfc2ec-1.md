---
title: 框架概念
date: '2026-12-05 08:59:00'
description: Python 学习笔记，框架概念。
cover: /images/covers/fluent-0c30cfc2ec-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: e239bb5f5556f1ec
obsidian_day: '2026-12-05'
obsidian_order: 60
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>海星星（第一世代）</li><li>宝石海星（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/">第 1 章</a>

## 解释器与数据模型的调用约定

### 🧠 一、严谨理论解释：为什么说 Python 是一个“框架”？

框架（framework）的定义是：

> **由框架控制执行流程，我们只需填补某些“回调接口”，框架会在合适的时机自动调用我们写的代码。**

典型示例：

- Web 框架（Flask/Django）

- GUI 框架（Qt/Tk）

- 游戏引擎（Unity）


共同点：

> **我们从来不直接控制主循环（main loop）。**

我们写：

- 回调函数

- 钩子函数

- 特定命名的函数/方法


框架负责：

- 何时调用

- 调用顺序

- 调用参数

- 调用条件


**你写的不是程序，而是框架的一部分。**

---

### 🧩 Python 的数据模型 = Python 解释器的“框架 API”

Python 程序表面看起来是你在运行：

```python
obj[key]
obj + other
for x in obj:
```

实际上运行这些的是：

> **Python 解释器（CPython）作为“框架”，会自动调用你类里的魔术方法。**

比如：

#### ✨ `obj[key]`

解释器内部会自动做：

```python
obj.__getitem__(key)
```

#### ✨ `obj + other`

解释器内部会做：

```python
obj.__add__(other)
```

#### ✨ `len(obj)`

解释器内部会做：

```python
obj.__len__()
```

#### ✨ `for x in obj`

解释器：

```python
iterator = obj.__iter__()
next(iterator)
```

---

## 对象怎样接入语法与内置函数

### 🧙‍♂️ 二、人话解释：Python 是一个“约定俗成”的框架

Python 本身就是一个大型框架，你在写类时就像在“接入”这个框架。

你必须按框架要求写好特定命名的方法：

- `__getitem__`

- `__len__`

- `__iter__`

- `__next__`

- `__enter__` / `__exit__`

- `__call__`

- `__add__` / `__sub__`

- `__str__` / `__repr__`


这叫：

> **协议驱动行为（Protocol-Oriented Design）**

解释器不关心你的类继承了什么<br>
解释器只关心：

> “你有没有按名字实现这些接口？”

这就是“框架调用你写的方法”。

---

### 🆚 三、C 语言视角：为什么 C 不是框架，而是“你控制一切”？

你作为 EE + C 基础的学生，这个比喻你会更容易懂。

#### 在 C 中：

你必须写：

- 程序入口

- 控制流程（loop）

- 条件判断

- 状态机

- 手动调用函数


C 程序是你主导的。

---

#### 在 Python 中：

你只写类的“接口方法”，结构像这样：

```python
class MySeq:
    def __getitem__(self, index):
        ...
```

而后续流程：

- 迭代

- 切片

- for 循环

- 成员检测

- 索引访问


都是 **解释器自动调用** 的。

你写的不是“可执行逻辑”，而是“给解释器的插件”。

Python 的解释器就是主控逻辑（框架）。

这点和 C 完全不同。

---

## 索引、迭代与上下文协议的代码示例

### 🧪 四、代码示例：用魔术方法“接入”Python 框架

看一个你马上能懂的例子：

```python
class MyList:
    def __init__(self, data):
        self.data = data

    def __getitem__(self, index):
        print("getitem 被调用！", index)
        return self.data[index]
```

使用：

```python
ml = MyList([10, 20, 30])

print(ml[1])
```

输出：

```
getitem 被调用！ 1
20
```

这说明：

#### 🔥 当你写了 `__getitem__`

Python 框架就自动调用它了。

你不用：

- 调用它

- 注册它

- 配置它


只要方法名放对了，解释器就能识别。

---

### 🤖 五、更多例子：Python 框架的“隐式调用机制”

---

#### 1. for 循环自动找 `__iter__`

```python
class Numbers:
    def __iter__(self):
        yield 1
        yield 2

for x in Numbers():
    print(x)
```

你没有告诉 Python 如何 for<br>
Python 自己会问你：

> “你有没有 `__iter__`？”

---

#### 2. with 自动找 `__enter__` / `__exit__`

```python
class FileManager:
    def __enter__(self):
        print("open file")

    def __exit__(self, *args):
        print("close file")
```

---

#### 3. + 自动找 `__add__`

```python
class Vector:
    def __add__(self, other):
        return "你在做加法"
```

---

#### 4. 调用对象自动找 `__call__`

```python
class Func:
    def __call__(self):
        print("你执行了一个对象")
```

---

#### 5. 比较会自动找 `__eq__`, `__lt__`, …

---

**所有这些都是框架行为。**

---

## 动态类型、抽象基类与协议


数据模型约定了语法和内置操作怎样调用对象提供的方法。



#### ✔ Python 解释器是主角（就是框架）

你写类时，只是在实现解释器需要的 callback。

#### ✔ Python 的动态类型与接口约定

Python 在运行时检查操作与对象的兼容性，也提供抽象基类和静态结构协议。解释器还通过名称约定（`__getitem__`）来实现协议。

#### ✔ 魔术方法为“特殊语法”提供支持

索引、加法、比较、上下文管理……<br>
语言特性都是通过这些方法实现的。

#### ✔ 你写的每个类都是“Python 框架中的插件”

框架负责调用；你负责实现。

---

### 语法钩子如何由解释器调用

> **写 Python 类，不是在写程序，而是在写解释器会自动调用的“插件”。**<br>
> 数据模型就是“插件接口规范”。<br>
> 解释器就是“插件框架”。<br>
> 你写的 `__getitem__` 就是“注册在框架里的钩子函数”。

一旦理解了这一点，Python 的设计哲学会突然变得非常清晰。

---

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-9a9360eeae-1/">类创建时序与槽位布局</a>
