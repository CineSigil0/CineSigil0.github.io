---
title: getitem概念
date: '2026-12-11 08:53:00'
description: Python 学习笔记，getitem概念。
cover: /images/covers/fluent-b3fdcc9e31-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 1a067683f85e1928
obsidian_day: '2026-12-11'
obsidian_order: 114
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>敲音猴（第八世代）</li><li>啪咚猴（第八世代）</li><li>轰擂金刚猩（第八世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/">第 1 章</a>


## 下标访问与序列协议

### 🧠 一、严谨理论解释：`__getitem__` 是什么？

在 Python 数据模型中：

> **`__getitem__` 是普通实例实现下标访问的特殊方法。序列可以用它解释整数或切片，映射可以用它解释键。可接受的下标由类型规定。**

当 Python 执行：

```python
obj[key]
```

对普通自定义实例，隐式查找在对象的类型上进行。可近似理解为：

```python
type(obj).__getitem__(obj, key)
```

##### 它支持：

1. **整数索引**：<br>
    `obj[3]`

2. **切片对象（slice）**：<br>
    `obj[2:10:2]`<br>
    Python 会自动将 `2:10:2` 转换成一个 `slice` 实例，并传入 `__getitem__`：


```python
obj.__getitem__(slice(2, 10, 2))
```

3. **布尔掩码（用于 numpy 等）**

4. **复合 key（元组）**<br>
    如 `matrix[i, j]` 底层其实是：


```python
matrix.__getitem__((i, j))
```

---

### 📌 `__getitem__` 最重要的意义是什么？

> `__len__` 支持取长度。若无专门的迭代实现，`__getitem__` 可按从 0 开始的整数下标提供回退，越界时应抛出 `IndexError`。支持切片要求该方法能处理 `slice`，而成为 `collections.abc.Sequence` 的实例还涉及继承或注册。见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7d98c301a9-1/">序列与行为协议</a>。

这就是 Python 数据模型的“框架思想”。

---


## 整数、切片与元组索引

### 😀 二、人话解释：`__getitem__` 就是“按号码取货”

你可以把任何 Python 对象想象成一个“仓库”。

当你写：

```python
warehouse[5]
```

你就是在告诉仓库：

> “把编号是 5 的东西拿出来。”

仓库会调用它的“取货员工”——`__getitem__`

---

#### 🎒 当 key 是整数

是“直接拿第 i 个盒子”

#### 🎁 当 key 是切片

是“拿从 start 到 end 的一批盒子”

`slice(start, end, step)` 就像一份“取货单”。

#### 📦 当 key 是元组

是“根据多维坐标取货”

如 `m[1, 2]` → “取第 1 行第 2 列的东西”

---


## Python 与 C 的索引机制

### 🆚 三、C 语言视角：为什么 C 没有 `__getitem__` 的机制？

你作为 EE + C 背景，这里最关键。

在 C 里：

```c
arr[5]
```

其实只是一种语法糖：

```
*(arr + 5)
```

C 数组：

- 不支持切片

- 不支持布尔索引

- 不支持负索引

- 不支持元组索引

- 不支持自定义类型实现 []

- 索引行为无法自定义


但 Python：

```python
obj[5]            # 整数索引
obj[1:10:2]       # 切片
obj[-1]           # 负索引
obj[1, 2]         # 多维
obj[key]          # 任意类型 key
```

都是通过 `__getitem__` 自定义的。

> **Python 把 [] 变成了一个可扩展的“操作符钩子”。**

C 是死的，Python 是活的。

---


## 实现索引方法与切片

### 🧪 四、深入代码示例：自己写一个完整的“序列”

#### 1. 支持整数索引

```python
class MyList:
    def __init__(self, data):
        self.data = data

    def __getitem__(self, key):
        print("key =", key)
        return self.data[key]
```

测试：

```python
ml = MyList([10, 20, 30])
print(ml[1])
```

输出：

```
key = 1
20
```

解释器自动调用 `__getitem__`。

---

#### 2. 支持切片（非常关键）

```python
class MyRange:
    def __init__(self, n):
        self.n = n

    def __getitem__(self, key):
        if isinstance(key, slice):
            return [i for i in range(self.n)][key]
        return key * key  # 整数索引：返回平方
```

测试：

```python
r = MyRange(10)
print(r[3])        # 9
print(r[2:7:2])    # [2, 4, 6]
```

---

#### 3. 支持二维索引（元组 unpack）

```python
class Matrix:
    def __init__(self, data):
        self.data = data

    def __getitem__(self, key):
        row, col = key      # 自动拆包
        return self.data[row][col]
```

使用：

```python
m = Matrix([[1,2,3], [4,5,6]])
print(m[1, 2])     # 6
```

本质是：

```python
m.__getitem__((1,2))
```

---

### 🎯 五、深度理解：切片是如何传入 `__getitem__` 的？

如果你写：

```python
obj[2:10]
```

Python 会在解释前先把切片解释成：

```python
slice_obj = slice(2, 10, None)
obj.__getitem__(slice_obj)
```

所以你可以手动写：

```python
obj.__getitem__(slice(2, 10))
```

这让你能控制切片行为。

---

### 🚀 六、为什么 `__getitem__` 这么重要？

Luciano 强调：

##### ✔ `__getitem__` 是理解“序列协议”的入口

理解它 = 读懂 list, str, tuple, array 这些内建容器。

##### ✔ 你可以用它实现自定义容器

如：

- 环形缓冲区

- 自定义矩阵类型

- 文件片段读取器

- 延迟加载（lazy loading）的序列

- 可索引的数据库查询结果


##### ✔ 在 Python 的“框架式”语言模型中，`__getitem__` 是解释器自动调用的钩子

当你实现它时：

- for 自动可以使用

- in 自动可用

- 负索引自动可用

- 切片自动可用

- 多维索引自动可用


##### ✔ `__getitem__` 是你通向“协议驱动设计”的第一扇门

后面你会继续遇到：

- `__iter__`

- `__next__`

- `__contains__`

- `__len__`

- `__setitem__`


全部遵循同一个思想：

对于下标访问，Python 根据数据模型分派操作。能力包括方法所接受的输入、返回值和异常约定。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e635fc40d9-1/">JSON 属性视图与字段冲突</a>
