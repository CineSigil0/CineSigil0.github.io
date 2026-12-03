---
title: 对象的创建与销毁
date: '2026-12-03 08:39:00'
description: Python 学习笔记，对象的创建与销毁。
cover: /images/covers/fluent-b04bdaeea1-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 8525e37b41985927
obsidian_day: '2026-12-03'
obsidian_order: 40
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>小磁怪（第一世代）</li><li>三合一磁怪（第一世代）</li><li>自爆磁怪（第四世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/">第 1 章</a>

---

# 🧠 一、严谨理论解释：Python 对象的创建与销毁

Python 的对象生命周期包括三个关键阶段：

## 创建对象：__new__ 与 __init__

### ⭐ **阶段 1：对象的创建（Creation）**

主要涉及三个步骤：

#### **① 分配内存：`__new__`**

- `__new__(cls, *args, **kwargs)` 是一个 **类方法**

- 负责：**创建对象实例 + 分配内存**

- 必须返回一个对象

- 通常用于不可变类型（`int`, `str`, `tuple`）的自定义行为


如果你调用：

```python
obj = MyClass()
```

Python 实际做：

```
MyClass.__new__(MyClass)
→ 分配内存，返回一个“空对象”
```

---

#### **② 初始化对象：`__init__`**

- `__init__(self, *args, **kwargs)` 是实例初始化方法

- 负责：**填充属性、初始化状态**

- 返回值必须是 None（不会改变对象）


执行顺序：

```
obj = MyClass.__new__(MyClass)
MyClass.__init__(obj)
```

---

#### **③ 返回对象**

最终创建完成，引用指向它。

---

## 使用对象：强引用与可达性

### ⭐ **阶段 2：对象的使用（in use）**

对象处于“活着”状态：

- 具有引用计数（reference count）

- 在 GC（垃圾回收器）管理范围内

- 保存属性（`__dict__`）

- 被变量、容器、栈帧引用

- 可能被方法绑定（函数变方法）


---

## 释放对象：引用计数和垃圾回收

### ⭐ **阶段 3：对象的销毁（Destruction）**

当对象**没有引用**时，就会被垃圾回收：

#### Python CPython 的垃圾回收由两部分组成：

##### ✔ **1. 引用计数（Reference Counting）**

对象创建时引用数＝1。

当发生：

- 引用变量增多 → 引用+1

- 引用变量超出作用域 → 引用−1

- 容器删除元素 → 引用−1


当引用计数 = 0：

> 对象立即被销毁。

---

##### ✔ **2. 循环引用 GC（分代回收）**

如果两个对象互相引用：

```
A → B
B → A
```

引用计数永远不会是 0<br>
CPython 会周期性用 GC 检测循环引用并释放它们。

---

#### ⚰️ 销毁对象时会调用：`__del__`

如果你定义：

```python
def __del__(self):
    print("对象被销毁")
```

它会在对象实际被回收时调用。

⚠️但**不推荐滥用 `__del__`**，原因后面会讲。

---

# 😀 二、人话解释：Python 对象的生命周期就像“生命三阶段”

想象 Python 的对象像一个人：

---

## 用示例串起对象生命周期

### 👶 1. 出生：`__new__` + `__init__`

- `__new__`：造身体（分配空间）

- `__init__`：给你穿衣服、起名字、初始化状态


---

### 🧑 2. 活着：被各种引用持有

你被：

- 清单、字典

- 局部变量

- 全局变量

- 参数传递

- 闭包捕获


这些“引用”所托举。

只要**有人记得你，你就活着**。

---

### 💀 3. 死亡：引用计数归零 → 垃圾回收

没有人再指着你（无引用），你就离开世界。

`__del__` = “临终遗言”，但不保证一定会被叫。

---

# 🆚 三、C 语言视角：Python 自动完成你本来要手写的所有事情

在 C 里，你必须：

- `malloc` 分配内存

- `free` 释放内存

- 小心内存泄漏

- 小心悬空指针

- 手工管理对象生命周期

- 手工处理循环引用


Python 帮你做了：

|工作|C|Python|
|---|---|---|
|分配内存|malloc|`__new__`（解释器自动调用）|
|初始化字段|手动赋值|`__init__`|
|释放内存|free|引用计数 + GC|
|防悬挂指针|自己避免|自动管理引用|
|循环引用检测|自己写算法|GC 自动做|
|析构函数|手写 free()|可选 `__del__`|

你只需要写你的类逻辑，不需要管生命周期琐事。

---

# 🧪 四、代码示例：对象创建流程

```python
class MyClass:
    def __new__(cls):
        print("分配内存：__new__")
        return super().__new__(cls)

    def __init__(self):
        print("初始化对象：__init__")
```

测试：

```python
obj = MyClass()
```

输出：

```
分配内存：__new__
初始化对象：__init__
```

---

# 🧪 五、演示对象销毁

```python
class Foo:
    def __del__(self):
        print("对象被销毁")

f = Foo()
del f   # 删除引用
```

⚠️ 在 CPython 中，大多数情况会立即打印，但不是 100% 保证。

---

# 🧪 六、为什么不推荐使用 `__del__`？

原因：

1. 如果对象参与循环引用，`__del__` 可能永远不会被调用

2. 如果 `__del__` 内抛异常，GC 会忽略

3. 对象销毁顺序不确定（尤其在程序退出时）

4. 影响垃圾回收性能


推荐替代方案：

- 上下文管理器 (`__enter__`/`__exit__`)

- `contextlib` 相关工具


---

# 🧬 七、深入理解：`__new__` 什么时候必须用？

通常：

- 不可变对象需要自定义创建过程

- 如 subclassing int、str、tuple


例子：让所有创建的 int 自动加 1：

```python
class WeirdInt(int):
    def __new__(cls, value):
        return super().__new__(cls, value + 1)

a = WeirdInt(10)
print(a)   # 11
```

---

# 🎯 八、为什么要讲对象创建与销毁？

Luciano（作者）给的理由很清晰：

#### ✔ 1. 首先理解创建/销毁，才能理解“数据模型”

包括：

- 元类（metaclass）

- 运算符重载

- 上下文管理器

- 容器协议

- 描述符

- 属性访问协议

- 方法绑定机制


这些都在对象生命周期之上。

---

#### ✔ 2. 要理解 `__new__` 和 `__init__` 的区别

才能写：

- 自定义不可变对象

- 自定义工厂类

- 单例模式

- 类缓存


---

#### ✔ 3. 理解 GC 是“Pythonic 编程”的基础

比如：

- 为什么引用计数很重要

- 为什么闭包会阻止对象销毁

- 为什么循环引用需要 generational GC

- 为什么写框架的人不使用 `__del__`


---

#### ✔ 4. 面对框架，你往往必须了解对象的生命周期

比如 Django / FastAPI / aiohttp：

- 请求对象什么时候创建？

- 会话对象什么时候销毁？

- 中间件的生命周期是什么？


这都是同一个思想：“对象的生命周期”。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1c65aa72f8-1/">对象的概念</a>
