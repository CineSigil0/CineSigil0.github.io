---
title: 函数概念
date: '2026-12-04 08:47:00'
description: Python 学习笔记，函数概念。
cover: /images/covers/fluent-d73907bbc2-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: d7c4fd2ebb9a5751
obsidian_day: '2026-12-04'
obsidian_order: 48
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>雪童子（第三世代）</li><li>冰鬼护（第三世代）</li><li>雪妖女（第四世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/">第 1 章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-d4fae7d77b-1/#%E6%8A%8A%E5%87%BD%E6%95%B0%E5%BD%93%E4%BD%9C%E5%AF%B9%E8%B1%A1">第 7 章</a>

## 函数对象、调用协议与闭包

### 🧠 一、严谨理论解释：Python 中的“函数（Function）”

**用户自定义 Python 函数**由 `def` 或 `lambda` 产生。它是可调用对象，可以绑定到名字、传参、存入容器或作为返回值。普通用户函数具有 `__code__`、`__globals__` 等属性。若捕获了外围函数中的自由变量，`__closure__` 持有对应的单元格；否则通常是 `None`。内置函数的内部表示与属性集合可以不同。

**可调用对象**支持调用表达式 `obj(...)`，包括函数、类和实现了 `__call__` 的实例。对常规自定义实例，隐式调用通过类型上的特殊方法分派。参数合法性还要在实际调用时检查。调用生成器函数得到生成器对象，调用协程函数得到协程对象，两种结果均有各自的运行协议。

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-42dd33574b-1/">查看一次调用怎样执行</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-782fb18381-1/#%E8%AF%BB%E6%87%82%E5%87%BD%E6%95%B0%E7%AD%BE%E5%90%8D">先看函数签名</a>

### 😀 二、通俗风趣解读：Python 函数到底是什么？

你可以把 Python 的函数想象成：

> **一个装在盒子里的“可执行动作”。**

这个盒子有几个特点：

#### 🧱 1. “函数是东西”（对象）

你可以像搬砖一样把函数搬来搬去：

```python
f = print
f("hello")    # 和 print("hello") 一样
```

#### 🎁 2. 函数还能作为礼物送出去（返回值）

函数可以生成另一个函数：

```python
def outer():
    def inner():
        print("hi")
    return inner
```

这个内层函数可以被返回并在外部调用。它没有引用外围函数的局部变量。下面的 `adder` 则捕获了 `n`。

#### 🧳 3. 函数可以带行李（闭包变量）

你给一个函数塞点东西，它会一直记着：

```python
def make_adder(n):
    def adder(x):
        return x + n    # 记住了 n
    return adder
```

#### ⚙️ 4. 函数可以伪装成对象

你可以让对象像函数一样“被调用”：

```python
class Foo:
    def __call__(self):
        print("I am callable")

Foo()()    # 连续两个括号，第二个执行 __call__
```

#### 5. 函数和其他可调用对象

例如：

- 类（`MyClass()` 的普通调用由其元类参与）

- 装饰器产生的对象

- 偏函数 `partial()`


这表示 Python 并不关心“你是不是函数”，只关心：<br>
**你能不能被“（ ）”调用？**

---

## C 函数地址与 Python 函数对象

### 🔧 三、从 C 语言视角理解 Python 函数（非常重要）

你是 EE + 会 C，这一步最关键：<br>
Python 函数与 C 函数完全不是一个层级的东西。

---

### 📌 C：函数是“代码段的地址”

C 的函数本质上只是：

- 一段可执行指令（text segment）

- 可以用函数指针引用


例如：

```c
int add(int x, int y) {
    return x + y;
}

int (*fp)(int, int) = add;
fp(2, 3);
```

C 的函数不能：

- 动态生成

- 带闭包环境

- 存储额外状态

- 改变行为

- 被当作对象存储属性


也不能内嵌函数（除了 GNU 扩展），更没有“函数返回函数”机制。

---

### 📌 Python：函数是“对象 + 状态 + 代码 + 环境”

Python 函数包含：

- 引用计数（GC 管理）

- 状态（闭包）

- 默认参数

- 注解

- 文档

- 代码对象（字节码）

- 调用协议

- 作用域链


你甚至可以做到这种 C 完全做不到的事情：

```python
def f():
    pass

f.x = 10
f.y = "hello"

print(f.x, f.y)
```

函数当作对象随便塞属性。

---

## 函数赋值、传参、返回与可调用实例

### 🧮 四、用代码来理解“函数是对象”

#### 1. 函数可以被赋值

```python
def add(x, y):
    return x + y

f = add
print(f(3, 4))
```

---

#### 2. 函数可以作为参数传递

```python
def apply(fn, value):
    return fn(value)

print(apply(abs, -3))  # 3
```

---

#### 3. 函数可以作为返回值（闭包）

```python
def make_pow(n):
    def power(x):
        return x ** n
    return power

square = make_pow(2)
print(square(5))  # 25
```

---

#### 4. 对象实现 `__call__` 也能当函数用

```python
class Counter:
    def __init__(self):
        self.count = 0
    def __call__(self):
        self.count += 1
        print("Called", self.count, "times")

c = Counter()
c()
c()
```

这是 C 根本没有的抽象能力。

---

## 一等函数怎样支持抽象和复用


Luciano（作者）强调：

> 理解函数作为一等对象，是理解 Python 的关键入口。

后面所有高阶特性都依赖这一点：

- 高阶函数（map、filter）

- 装饰器（本质是“函数 → 新函数”）

- 闭包（带状态的函数对象）

- 协程 / async（特殊类型的函数对象）

- 迭代器（对象实现 `__next__` + `__iter__`）

- 上下文管理器（带状态行为的对象）


换句话说：

> **如果说序列是 Python 的“容器基石”，<br>
> 函数就是 Python 的“执行基石”。**

后续学习函数式编程时，会非常依赖今天这一节。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-8b39095b8b-1/">函数默认值与调用时初始化</a>
