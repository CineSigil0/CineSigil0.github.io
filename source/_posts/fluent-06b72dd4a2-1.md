---
title: 类的概念
date: '2026-12-05 08:01:00'
description: Python 学习笔记，类的概念。
cover: /images/covers/fluent-06b72dd4a2-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: f5d8595420c3ec23
obsidian_day: '2026-12-05'
obsidian_order: 62
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>球球海狮（第七世代）</li><li>花漾海狮（第七世代）</li><li>西狮海壬（第七世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/">第 1 章</a>

---
<img src="/images/fluent-python/c18fada69074be37.webp" alt="Pasted image 20251127145430">

## 类、实例与属性查找

### 🧠 一、严谨理论解释：Python 中的类是什么？

**类（class）**是定义一类实例结构与行为的对象。类可以被调用。对常规用户自定义类，调用通常由元类的 `__call__` 协调，先调用 `__new__` 创建对象。若所得对象是该类的实例，再运行其初始化方法 `__init__`。

执行 `class` 语句时，类体在专门的命名空间中执行，再由选定的元类构建类对象。普通类的默认元类通常是 `type`。类定义里没有写 `__init__` 时，通常会继承初始化方法；实例也只有在提供对应存储时才拥有 `__dict__`。

- **类属性**保存在类的命名空间中。
- **实例属性**属于具体实例。查找属性时，规则会考虑类的描述符、实例属性和基类。
- **实例方法**中常见的一种情况是从实例上取到类中定义的普通 Python 函数。此时会产生绑定方法，调用时自动传入该实例。
- **继承**在类定义中建立派生类与基类的关系。类属性按方法解析顺序 `__mro__` 搜索。覆盖方法时应保持调用者依赖的契约。见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-4bf0789cb0-1/">组合、委托与多态</a>。

### 😀 二、人话解释：Python 的类到底是什么？

你可以把 Python 的类理解成：

> **一个自动生产“对象”的工厂，而且工厂本身也是产品。**

它既是蓝图，又是对象。

类就像一个“制造手机的工厂”：

#### 🏭 工厂（类）

你可以在工厂里写各种“生产步骤”（方法）

#### 📱 手机（实例）

每次调用工厂，就产出一台手机：

```python
phone = PhoneFactory()
```

每台手机（实例）：

- 都有自己的电量、相册（实例属性）

- 共享工厂定义的“拍照功能”、“打电话功能”（方法）


而且：

#### 🧱 工厂本身也是个“可以操作的东西”

你可以：

- 给工厂加新功能（猴子补丁）

- 动态创建新工厂（元类 type）

- 替换工厂里的配件（方法）


这是 C++ 或 Java 做不到的动态性。

---

## 结构体与对象模型的对照

### 🆚 三、C 语言如何模拟“类”？——无法做到 Python 的灵活性

你有 C 背景，那么你可以从这个类比来看：

#### 🧊 C 中没有类，只有结构体：

```c
struct Point {
    int x;
    int y;
};
```

你想让 Point 支持方法，得写：

```c
void move(struct Point* p, int dx, int dy) {
    p->x += dx;
    p->y += dy;
}
```

你无法做到：

- 给结构体动态加方法

- 让函数自动绑定到对象（self）

- 改变类的生成过程

- 让类本身也是对象

- 让类通过继承自动获得行为


而 Python：

```python
class Point:
    def move(self, dx, dy):
        self.x += dx
        self.y += dy
```

并且还可以：

```python
Point.z = 0           # 动态加属性
Point.rotate = func   # 动态加方法
```

Python 类的动态性远超 C。

---

## 实例创建与方法绑定的代码示例

### 🧪 四、代码示例：类是“对象工厂”，实例是由它创建的对象

#### 1. 定义类

```python
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def move(self, dx, dy):
        self.x += dx
        self.y += dy
```

#### 2. 创建实例（通过“调用类”实现）

```python
p = Point(2, 3)
p.move(1, -1)
print(p.x, p.y)
```

---

#### 3. 类本身是对象

你可以检查：

```python
print(type(Point))   # <class 'type'>
print(type(p))       # <class '__main__.Point'>
```

说明：

- **类是 type 的实例**

- **实例是类的实例**


更猛的：

```python
Point.size = 10    # 给类动态加“类属性”
print(Point.size)
```

常规用户自定义类可以动态设置属性。内置类型可能限制修改。

---

#### 4. 方法其实是“描述符”，函数自动绑定 self

看这个：

```python
print(Point.move)  # function
print(p.move)      # bound method
```

当你通过实例访问方法时：

> Python 会自动把实例作为 self 绑定进去。

所以调用：

```python
p.move(10, 5)
```

等价于：

```python
Point.move(p, 10, 5)
```

这就是 **描述符协议（descriptor protocol）**<br>
Python 学习笔记的核心主题之一。

---

## 类对象、type 与元编程

### 🧱 五、更底层：类是由 type 创建的

下面的写法和 `class` 是等价的：

```python
def __init__(self, x, y):
    self.x = x
    self.y = y

def move(self, dx, dy):
    self.x += dx
    self.y += dy

Point = type("Point", (object,), {
    "x": 0,
    "y": 0,
    "__init__": __init__,
    "move": move,
})
```

> 类 = 类型对象<br>
> type = 元类（metaclass）

Python 的一切都是对象，这句话在类体系里体现得最完美。

---

### 类如何接入数据模型和对象协议

Luciano 认为：

> **理解类的本质 = 理解 Python 数据模型的核心。**

因为：

#### ✔ 类是对象

#### ✔ 描述符参与方法绑定和某些属性的访问

#### ✔ 类通过数据模型的“魔术方法”与 Python 深度集成

#### ✔ 类是协议与鸭子类型的重要场景

#### ✔ 类的动态特性是 Python 的灵魂（元编程）

并且：

- 运算符重载（`__add__`、`__len__`）

- 上下文管理器（`__enter__`、`__exit__`）

- 迭代器（`__iter__`、`__next__`）

- 可调用对象（`__call__`）

- 序列协议（`__getitem__` 等）


这些都是通过类 + 数据模型实现的。

类不是“语法糖”，而是整个对象系统的**骨架**。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-540a561d84-1/">类型标注、字段和运行时校验</a>
