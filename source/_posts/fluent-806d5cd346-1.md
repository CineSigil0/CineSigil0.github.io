---
title: 容器类型
date: '2026-12-06 08:10:00'
description: Python 学习笔记，容器类型。
cover: /images/covers/fluent-806d5cd346-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 1595c1f39a2f0b79
obsidian_day: '2026-12-06'
obsidian_order: 71
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>狗仔包（第九世代）</li><li>麻花犬（第九世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/">第 1 章</a>

下面我们进入Python 学习笔记里非常重要的一章：


## 容器协议与内置类型

### 🧺 **容器类型（Container Types）**

容器是理解 Python 的数据模型、序列协议、迭代协议、对象模型的中心知识点之一。<br>
只要彻底理解容器，你就能理解：

- list/tuple/dict/set 为什么这么“魔法”

- 为什么 Python 能用 `for x in obj` 来遍历任意东西

- 为什么 `in`、`[]`、切片 都能无缝工作

- Python 的“一致性”到底体现在哪里

- 为什么 Python 比 C 更加抽象而统一


我依旧按你的学习方式来讲：

**严谨理论解释 → 通俗人话 → C 语言视角 → 深度示例 → Python 学习笔记 总结**

视觉直观图示（帮助你构建概念框架）：

---

### 🧠 一、严谨理论解释：什么是“容器类型”？

在 Python 的数据模型中：

> **容器（Container）是保存多个元素的对象，并且能通过“成员测试”（`in` 操作符）判断某个元素是否存在。**

数据模型要求：

容器必须实现：

```python
__contains__(self, item)    # 支持 "x in obj"
```

或至少提供：

- `__iter__` 供 in 遍历查找<br>
    或

- `__getitem__` 按索引遍历查找


##### 因此：

> **“容器”不是一个类，不是一个接口，而是一种协议——只要你实现对应方法，你就是容器。**

这是 Python 的“协议编程（protocol oriented design）”。

---

### 🧺 Python 内置容器类型分为两大类：

#### **一、序列型容器（Sequence Containers）**

**有序、有索引、可切片**

- `list`

- `tuple`

- `str`

- `bytes`

- `bytearray`

- `range`

- `array.array`

- `collections.deque`


特点：

- 支持 `obj[index]`

- 支持 `obj[start:stop:step]`

- 可迭代（iterable）

- 有长度（len）


#### **二、集合型容器（Set-like Containers）**

**无序、不允许重复、基于哈希**

- `set`

- `frozenset`


特点：

- 高效判断成员（O(1)）

- 没有索引

- 没有顺序

- 数学集合操作（并、交、差）


#### **三、映射型容器（Mapping Containers）**

**键 → 值（key → value）结构**

- `dict`

- `collections.OrderedDict`

- `collections.defaultdict`


特点：

- key 必须可哈希（hashable）

- 查找速度 O(1)

- `obj[key]` 查找值

- 可迭代键、值或键值对


#### **四、混合/特殊容器（Special Containers）**

如：

- `queue.Queue`

- `weakref.WeakKeyDictionary`

- `collections.Counter`

- `collections.UserDict`（可继承）


这些类型都实现了容器协议，只是行为稍特殊。

---


## 序列、集合与映射的使用场景

### 😀 二、人话讲解：容器到底是什么？

你可以这样理解：

> **容器就是能“装东西”的数据结构。<br>
> 能数一数里面有谁，并问一句“你在里面吗？”**

不同容器像不同类型的“收纳盒”：

##### List —— 自带位置编号的货架

有 0、1、2、3 号位置，可切片、可替换。

##### Tuple —— 不能改的展示柜

不能改、不能扩展，但可以随机访问。

##### Dict —— label → 物品 的贴标仓库

每个货物贴上标签（key），快速定位。

##### Set —— 不允许重复的标记桶

专门用来检测“是不是在里面”的高速容器。

容器的核心能力只有三个：

✔ 能放东西<br>
✔ 能找东西<br>
✔ 能遍历里面的东西

其余全部是语法糖。

---

### 🆚 三、C 语言视角：为什么 Python 容器那么强？

你来自 C 背景，这里可以让你瞬间理解 Python 容器的“跨时代差距”。

#### 在 C 里：

没有容器这种抽象概念，你有的是：

- 数组 (int arr[10])

- 指针 (int* p)

- 结构体 (struct X)

- 链表（struct Node*）

- 你自己写的哈希表

- 你自己写的树


C 每种结构的使用方式完全不同：

- 数组必须用索引

- 链表必须用 next 指针

- 哈希表必须用哈希函数

- 树必须递归或栈


使用体验完全不一致。

---

#### Python 容器的统一性：

在 Python 中：

```python
x in container
for item in container
len(container)
container[i]
```

**适用于所有容器。**

这是 Python“协议编程”的威力。

你不需要知道内部实现是：

- 数组

- 链表

- 哈希表

- 树

- Ring buffer

- Skip list


只要容器实现了协议，Python 就能对它执行“成员测试、迭代、切片”等操作。

> **Python 统一了所有容器的接口风格，使你能以同一种方式使用不同的数据结构。**

---


## 用特殊方法实现容器

### 🧪 四、实战：自己实现一个容器（只要实现几个方法）

下面这个类只实现三个方法：

```python
class MyContainer:
    def __init__(self, data):
        self.data = list(data)

    def __contains__(self, item):
        print("in -> 调用 __contains__")
        return item in self.data

    def __iter__(self):
        print("iter -> 调用 __iter__")
        return iter(self.data)

    def __getitem__(self, index):
        print("getitem -> 调用 __getitem__")
        return self.data[index]
```

测试：

```python
c = MyContainer([10, 20, 30])

print(20 in c)
for x in c:
    print(x)
print(c[1])
```

输出（顺序可能不同）：

```
in -> 调用 __contains__
True

iter -> 调用 __iter__
10
20
30

getitem -> 调用 __getitem__
20
```

##### 你实现了 3 个钩子方法 = 你就是一个容器

Python 自动把你的对象识别为：

- 可容纳元素

- 可迭代

- 可过滤

- 可做成员测试

- 可执行切片（如果你支持 slice）


**这就是“容器协议”的威力。**

---


## 迭代、成员测试与长度协议

### 🔬 五、容器在 Python 数据模型中的角色

Python 学习笔记强调：

##### ✔ 容器是数据模型的“基石”

是 Python 所有数据结构的基础。

##### ✔ 容器让 Python 具备“推断能力”

解释器能通过协议推断一个对象的功能：

- 实现 `__contains__` → 容器

- 实现 `__getitem__` → 序列

- 实现 `__iter__` → 可迭代

- 实现 `__len__` → 可测量


类之间不需要继承关系，也能被自动识别为容器。

##### ✔ 容器体现了 Python 的“鸭子类型”哲学

不关心你是谁，只关心你能做什么。

##### ✔ 容器决定了 Python 的 API 一致性

用户不需要学习不同的数据结构，只需学习通用协议。

---

### 容器协议的应用

书中的核心思想：

> **Python 中的容器不是类，而是“能力”。<br>
> 一个对象是否是容器，完全由它是否实现对应协议决定。**

而容器协议本质上是：

- `__contains__`

- `__iter__`

- `__getitem__`

- `__len__`


只要你实现这些方法，你就能创造出：

- 自定义列表

- 自定义映射（dict-like）

- 自定义集合

- 惰性容器（lazy container）

- Numpy 风格多维容器

- 数据库行/列容器

- 一切你想要的容器形态


Python 给你提供的是一个“容器框架”，而不是固定的数据结构。

---

### 容器协议的应用

你可以继续选择方向深入：

1. **序列容器（Sequence）内部协议详解**

2. **可变容器 vs 不可变容器（list vs tuple）**

3. **映射容器 dict 的底层哈希机制**

4. **集合 set 的哈希表实现**

5. **如何自己实现一个“字典”？（**getitem** + **setitem**）**

6. **容器与迭代器的协作机制（for 是怎样遍历容器的？）**


你想继续哪个方向？我可以按你的节奏讲得非常深入。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-848145d8dd-1/">上下文管理器的异常路径与文件替换</a>
