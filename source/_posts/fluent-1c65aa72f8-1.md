---
title: 对象的概念
date: '2026-12-03 08:40:00'
description: Python 学习笔记，对象的概念。
cover: /images/covers/fluent-1c65aa72f8-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 7e8cea7bb3162530
obsidian_day: '2026-12-03'
obsidian_order: 41
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>哭哭面具（第五世代）</li><li>迭失棺（第五世代）</li><li>迭失板（第八世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/">第 1 章</a>

> 在 Python 中，用 `len(collection)` 而不是 `collection.len()` 不是奇怪，<br>
> 它背后是一整套哲学——**Python 数据模型（Python Data Model）**。<br>
> 而理解“对象”在 Python 中的角色，就是理解这套哲学的入口。


---

# 🧠 一、严谨定义：Python 对象到底是什么？

Python 程序中的数据由对象及对象之间的关系表示。**身份、类型、值**是描述对象的三个维度。

- **身份（identity）**定位同一个对象。对象存续期间身份保持不变。用 `a is b` 比较是否同一对象，用 `id(a)` 取得身份标识。对象回收后，标识可能被重用。在 CPython 中，`id` 使用对象的内存地址。
- **类型（type）**规定对象支持的操作及值的范围。用 `type(a)` 查看实际类型，用 `isinstance(a, T)` 检查它是否属于某类或其子类，并遵循该类定义的额外匹配规则。
- **值（value）**是对象在其类型语义下所表示的数据。可变对象能原地改变状态。元组的不可变性固定的是它直接引用哪些对象。元组内层的列表仍可修改。

```python
items = [1]
alias = items
another = [1]
assert items is alias
assert items == another and items is not another
items.append(2)
assert alias == [1, 2]
assert another == [1]
```

跟踪原地修改及快照的工程例子见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bd12865425-1/">引用、别名与原地修改</a>。

---

# 😀 二、人话解释：“对象 = 盒子 + 标签 + 能力”

把Python对象想象成一个“活的盒子”：

- **身份（id）** = 这个盒子贴着的独特条码

- **类型（type）** = 盒子上标明：“我是牛奶盒/鞋盒/电源盒”，决定你能对它干什么

- **值（value）** = 盒子里具体装着什么


这跟 Java/C++ 里的对象不一样，Python 的对象非常灵活：

- 普通用户自定义类的实例通常可以添加属性，内置对象或采用 `__slots__` 的实例可能限制这个操作

- 你可以把方法当变量传来传去

- 类也可以动态创建

- 一切东西都是对象（包括类、函数、模块，甚至代码本身）


这是一种高度动态、松耦合的世界。

---

# 🆚 三、C 语言视角：这和你熟悉的“结构体 + 函数”完全不同

你会 C，对比就更直观：

|特性|C|Python|
|---|---|---|
|对象|C 标准称数据存储区域为对象，结构体是其中一类|数据模型中的对象具有身份、类型和值|
|类型绑定方式|静态、编译期|动态、运行时|
|内存管理|按存储期管理，动态分配可用 malloc/free|自动管理对象生存期，CPython 使用引用计数与循环垃圾回收|
|属性结构|结构体字段按类型定义|部分实例允许添加属性|
|方法|函数分开存放|方法绑定到对象|
|一切皆对象|❌|✔|

在 C 里你写：

```c
struct Point {
    int x;
    int y;
};
```

这是“死结构”。

Python 里：

```python
class Point:
    pass

p = Point()
p.x = 10
p.y = 20
p.color = "red"
```

你是给“对象”加功能，而不是修改类型本身。

Python 对象是**动态的**、**可反射**的、**可扩展**的。

---

# ⭐ 四、“len(collection)” 为什么才是 Pythonic？

——因为它基于“对象协议（protocol）”，不是方法调用

你会觉得奇怪：

为什么不写：

```
collection.len()
```

因为：

→ 那就要求每一个对象都必须有一个名为 `len()` 的方法。<br>
→ 这会让 API 各写各的、分裂、不统一。

Python 的思路完全不同：

### ⭐ **Python 不要求对象实现特定名字的方法，而是要求对象实现特定“行为协议”。**

`len(x)` 的动作是：

```
调用 x.__len__()
```

只要实现了 `__len__`，你就是“可测长度的对象”，外部统一用：

```python
len(x)
```

这就是 **数据模型（data model）** 的威力。

同样：

- `x[k]` → 调 `x.__getitem__(k)`

- `x[k] = v` → 调 `x.__setitem__(k)`

- `for e in x` → 调 `x.__iter__`

- `x + y` → 调 `x.__add__(y)`

- `str(x)` → 调 `x.__str__`

- `bool(x)` → 调 `x.__bool__`


所以：

> **Pythonic = 把自己的对象做成像内建类型一样，通过协议而不是方法名暴露行为。**

这样你才能：

- 用 `len()`

- 用 `random.choice()`

- 用切片

- 用排序

- 用解包

- 用加法运算符

- 用 for 循环

- 用 with

- 用 async with


而不需要：

- 每个类写自己的 `.length()`

- 每个类写自己的 `.shuffle()`

- 每个类写自己的 `.to_string()`


**统一的协议让整个语言变得高度一致、优雅、简短。**

---

# 🔥 五、对象与“Python 数据模型”之间的关系

数据模型为对象定义了：

> “你要想参与某种语法（切片、加法、迭代、with、await…），就必须实现某些特殊方法。”

比如：

- 想支持 `len(obj)` → 实现 `__len__`

- 想支持 `obj[i]` → 实现 `__getitem__`

- 想支持加法 → 实现 `__add__`

- 想让对象可迭代 → 实现 `__iter__`

- 想让对象支持 with → 实现 `__enter__` / `__exit__`

- 想支持 async with → 实现 `__aenter__` / `__aexit__`


你就会发现：

> **对象 + 数据模型 = Pythonic 的全部基础。**

对象是角色，数据模型是协议。

---

# 🎨 六、通俗比喻：Python 对象 = 参加“语言大会”的成员

你可以把 Python 对象想象成：

> 一个参加大会的“成员”（对象）

大会里有很多“工作组”（协议）：

- 长度协议（len）

- 容器协议（getitem、setitem）

- 迭代协议（iter）

- 数字协议（add、mul）

- 上下文管理协议（enter/exit）

- 协程协议（await）

- 字符串协议（str/repr）


对象可以选择：

- 加入某些工作组（实现协议）

- 不加入其他工作组


只要加入了某个协议，就能使用对应的语法。

比如：

加入 “长度协议”工作组 → 你能被 `len()` 调用<br>
加入 “迭代协议”工作组 → 你能被 for 循环遍历<br>
加入 “上下文管理协议” → 能用 `with`<br>
加入 “异步上下文协议” → 能用 `async with`

这就是 Python 的世界。

---

# 🧬 七、Pythonic 的精髓：**你的对象要像内建类型一样工作**

举个例子：`FrenchDeck`：

你实现：

```python
def __len__(self)
def __getitem__(self, pos)
```

Python 自动让你的类具有：

- 可迭代性

- 可切片

- 可随机抽取（random.choice）

- 可被 sorted

- 可被 reversed


你几乎一行逻辑都没写。

这就是：

> **Pythonic = 用数据模型让自定义对象融入整个语言生态，而不是自己造方法。**

---

# 📘 八、总结：对象在 Python 中的真正意义是什么？

最简洁的一句话：

> **Python 对象 = 拥有类型、身份和值的动态实体，<br>
> 能通过“数据模型协议”参与语言的各种语法。**

更长一点的：

- 对象是 Python 的最小行为单元

- 对象是动态的，不受静态语言限制

- 对象通过“特殊方法”与 Python 的语法机制对接

- 数据模型让你的对象能被整个 Python 生态使用

- “Pythonic 思维”就是：<br>
    **让对象看起来像内建类型一样使用，而不是写繁琐的方法。**


---

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-380867c2ce-1/">对象可达性与资源释放</a>
