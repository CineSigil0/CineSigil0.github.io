---
title: 封装概念
date: '2026-12-03 08:44:00'
description: Python 学习笔记，封装概念。
cover: /images/covers/fluent-0b72286df0-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: ca04e08d61e8dd6a
obsidian_day: '2026-12-03'
obsidian_order: 45
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>霹雳电球（第一世代）</li><li>顽皮雷弹（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/">第 1 章</a>

先把关键句说出来：

> 现在的 `FrenchDeck` **看起来像是不可变的序列**，<br>
> 但其实只是“通过封装，让你_正常用法_下改不动它”。

这背后讲的就是**封装（encapsulation）**这个面向对象的核心概念。

---

## 封装与 FrenchDeck 的现有接口

### 一、封装在理论上是什么？

教科书版定义：

> 封装 = 把**数据**和**操作这些数据的方法**“装在一起”，<br>
> 并通过**对外只暴露有限接口**来控制访问。

目的是：

- 外部代码只通过你设计好的“门”（方法/属性）访问数据

- 内部实现（用 list 还是 tuple，怎么存）可以随时改

- 外部代码不会因为你内部实现变化而崩掉

- 防止外部随意改内部状态，导致 bug


在 C / C++ 这种语言里，封装会通过 `private` / `public`、头文件等强制控制；<br>
在 Python 里，是**约定 + 数据模型 + 命名习惯**。

---

### 二、回到 `FrenchDeck`：目前的封装状态

典型实现（略写）：

```python
from collections import namedtuple

Card = namedtuple('Card', ['rank', 'suit'])

class FrenchDeck:
    ranks = [...]
    suits = [...]

    def __init__(self):
        self._cards = [Card(rank, suit)
                       for suit in self.suits
                       for rank in self.ranks]

    def __len__(self):
        return len(self._cards)

    def __getitem__(self, pos):
        return self._cards[pos]
```

#### 1. 从外部使用者视角看

- 你可以：

    - `len(deck)`

    - `deck[0]`

    - `for card in deck`

    - `random.choice(deck)`

- 你**不能**：

    - `deck[0] = Card(...)` → 会报错，因为没有 `__setitem__`

    - `del deck[0]` → 也不行，没有 `__delitem__`


所以从“正常用法”看：

> 这玩意儿像 tuple 一样：**你可以读，但不能改**<br>
> → 一种只读接口（read-only interface）。

这就是一种封装：<br>
**类通过限制公开操作提供只读访问，内部存储仍可变。**

---

#### 2. 但实际上它不是完全不可变

你完全可以“破坏封装”：

```python
deck._cards[0] = Card('7', 'clubs')   # 直接改内部 list
```

因为在 Python 里，单下划线 `_cards` 只是一个**约定**：

> “这是内部实现细节，请不要碰。”

不是强制的 private。

所以书里才说：

> “FrenchDeck 是不可变的，**除非你破坏封装，直接操作 `_cards`**。”

意思是：

- **“从抽象层面”**：`FrenchDeck` 不提供修改牌的 API

- **“从实现层面”**：内部用的是 list，真想改还是能改的


这就是 Python 风格的封装：<br>
**信任成年人，不是锁你房门，而是在门上贴个“非工作人员勿入”。**

---

## 洗牌怎样依赖可变序列协议

### 三、为什么说“不能洗牌”？——和 `random.shuffle` 的关系

现在的 `FrenchDeck` 实现了：

- `__len__`

- `__getitem__`


所以它是一个“只读序列”（immutable-style sequence）。

但 `random.shuffle` 需要的不是只读，是**可变序列**：

```python
random.shuffle(x)
```

要求：

- `x[i]` 可以读（`__getitem__`）

- `x[i] = something` 可以写（`__setitem__`）


内部类似这样：

```python
def shuffle(x):
    for i in reversed(range(1, len(x))):
        j = randrange(i + 1)
        x[i], x[j] = x[j], x[i]   # 这里用到了 __setitem__
```

而 `FrenchDeck` 没有实现 `__setitem__`，所以：

```python
random.shuffle(deck)  # 会失败
```

你只能绕过封装：

```python
random.shuffle(deck._cards)  # 直接洗内部 list
```

这就破坏了 class 提供的“整副牌”的抽象。

---

### 四、第 13 章的做法：通过一个 `__setitem__` 既保留封装、又能洗牌

书里说：

> “我们会通过添加一个只有一行代码的 `__setitem__` 方法来解决这个问题。”

大概会这么写：

```python
class FrenchDeck:
    ...
    def __setitem__(self, pos, card):
        self._cards[pos] = card
```

这有什么意义？

1. **对外接口层面**

    - 你的类现在正式实现了**可变序列协议**：

        - `__len__`

        - `__getitem__`

        - `__setitem__`

    - `random.shuffle(deck)` 就可以直接用了

2. **封装层面**

    - 洗牌这件事是通过序列协议（`__setitem__`）实现的

    - 外部并不知道 `_cards` 是 list、还是 array、还是别的类型

    - 你以后可以换实现，比如：

        ```python
        self._cards = array('H', ...)
        ```

        甚至改存储结构，只要 `__getitem__`/`__setitem__` 语义不变，<br>
        所有用到 `deck` 的代码都不用改。


> 这就是封装真正的价值：**外部依赖的是“抽象行为（协议）”，而不是具体实现。**

---

## 访问约定与封装边界

### 五、Python 里的封装：三层强度

顺便帮你把 Python 封装的“等级”梳理一下：

#### 1️⃣ 完全公开：`name`

- 任何人“正常用”的 API

- 文档会写清楚的部分


#### 2️⃣ 约定式内部属性：`_name`

- 意思是“这是内部细节，不保证将来不改”

- 像 `_cards` 就属于这一类

- **破封装 = 知道自己在干嘛；否则不要碰**


#### 3️⃣ 名字改写（name mangling）：`__name`

- 写成 `__attr` 时，Python 会在类内部变成 `_ClassName__attr`

- 一般用来避免子类无意覆盖，或者非常不想被外部碰的实现细节

- 仍然不是绝对安全（能访问 `_ClassName__attr`），但更“难碰到”


在 `FrenchDeck` 里作者只用 `_cards`，就是典型的：

> “你可以看到我怎么实现的，但请把它当作内部结构看待，不要依赖它。”

---

### 六、总结一下：这段话真正想告诉你什么？

原文意思拆开来说就是：

1. 目前的 `FrenchDeck` 通过**封装**，对外表现为“只读序列”：

    - 提供 `__len__`、`__getitem__`

    - 不提供修改方法

    - 从而**逻辑上不可变**

2. 我们**不应该**通过操作 `deck._cards` 来洗牌，那是在破坏封装。

3. 更好的做法是：

    - 给 `FrenchDeck` 增加一个转发到内部 `_cards` 的 `__setitem__`

    - 让它正式变成“可变序列”，这样 `random.shuffle(deck)` 就能直接用

    - 外部世界只依赖“序列协议”，不会依赖 `_cards` 的真实类型

4. 这就是 Python 数据模型 + 封装的威力：

    > **先通过协议（序列协议）定义你的抽象，再用标准库免费获得一堆功能（choice、shuffle、切片、迭代、排序…）。**

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7dfd634861-1/">高阶函数与回调接口</a>
