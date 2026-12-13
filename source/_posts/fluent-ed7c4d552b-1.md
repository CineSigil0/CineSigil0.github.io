---
title: random.choice函数
date: '2026-12-13 08:57:00'
description: Python 学习笔记，random.choice函数。
cover: /images/covers/fluent-ed7c4d552b-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: ba4dca3149e114a4
obsidian_day: '2026-12-13'
obsidian_order: 118
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>老翁龙（第七世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/">第 1 章</a>

这里作者其实在强调一件**非常 Pythonic 的事**：

> 只要把自己的类做成“像序列一样”，<br>
> 标准库里很多工具（比如 `random.choice`）就能**直接用在你的对象上**，不需要再写一大堆重复方法。

`random.choice` 就是一个典型例子。

---


## 随机下标与序列协议

### 一、`random.choice` 严谨一点到底在干嘛？

函数签名大致是：

```python
import random
random.choice(seq)
```

**要求：**

- 参数必须是一个“序列”

- 更精确一点：<br>
    **只要对象实现了 `__len__` 和 `__getitem__`（从 `0` 到 `len-1` 的整数索引）就可以**


**内部做的事情（概念上）：**

```python
def choice(seq):
    # 1. 先拿长度
    n = len(seq)
    if n == 0:
        raise IndexError("Cannot choose from an empty sequence")

    # 2. 随机选一个索引 i ∈ [0, n-1]
    i = random.randrange(n)   # 或 randbelow(n)

    # 3. 返回这个位置上的元素
    return seq[i]
```

所以它关心的是：

- `len(seq)` 能不能调用

- `seq[i]` 能不能用整数索引访问


**完全不关心：**

- 你这个东西是不是 list

- 还是 tuple、str、自定义类

- 甚至不关心有没有 `append`、`pop` 等等


只要**有“长度”+“按下标取元素”这两个能力**，<br>
在它眼里你就是“一个序列”，可以被随机抽取元素。

---


## 用纸牌示例理解随机抽取

### 二、用“纸牌”这个例子看，就特别直观

书里的 `FrenchDeck` 大概是这样写的（简化版）：

```python
from collections import namedtuple

Card = namedtuple('Card', ['rank', 'suit'])

class FrenchDeck:
    ranks = [str(n) for n in range(2, 11)] + list('JQKA')
    suits = 'spades diamonds clubs hearts'.split()

    def __init__(self):
        self._cards = [Card(rank, suit)
                       for suit in self.suits
                       for rank in self.ranks]

    def __len__(self):
        return len(self._cards)

    def __getitem__(self, pos):
        return self._cards[pos]
```

你并没有写什么：

```python
def pick_random_card(self): ...
```

但你却可以直接：

```python
import random

deck = FrenchDeck()
card = random.choice(deck)
print(card)
```

**为什么可以？**

因为：

- `FrenchDeck` 实现了 `__len__` → `len(deck)` 可以用

- `FrenchDeck` 实现了 `__getitem__` → `deck[i]` 可以用


所以在 `random.choice` 看来：

> “哦，你就是一个合法序列，那我就可以随机选索引再 `deck[i]`。”

这就是作者反复强调的那个点：

> **只要你的类遵守“序列协议”，整个 Python 生态就把你当“序列”看待。**

你不用到处写“随机抽牌”“遍历牌组”“切片牌组”这些方法，全都有了。

---

### 三、人话版：`random.choice` 就是“从货架上随机拿一件”

想象你有一个货架（序列）：

- 货架上每个位置都有编号：0, 1, 2, …, n-1

- 你要随机拿一件，只需要两件事：

    1. 知道货架一共多长（`len`）

    2. 知道“给一个编号 i，就能拿到第 i 个物品”（`__getitem__`）


`random.choice` 的做法就是：

1. 先问你：**“你这货架有多长？”** → 调 `len(seq)`

2. 然后自己掷骰子，决定今天抽第几号 → `i = randrange(len(seq))`

3. 最后：**“帮我拿第 i 个。”** → 调 `seq[i]`


你这边只要保证：

- 货架能告诉别人“我有多少格”（`__len__`）

- 别人能按编号拿东西（`__getitem__`）


剩下随机这件事由 `random.choice` 做。

**Pythonic 的思想就是：会用一个通用工具，而不是每种货架写一个“随机拿”的方法。**

---


## Python 与 C 的随机抽取方式

### 四、和 C 视角对比一下，更好理解

在 C 里如果你想“随机抽一张牌”，你要做：

```c
int idx = rand() % deck_size;
struct Card card = deck[idx];
```

- 你得自己记住 `deck_size`

- 自己想怎么生成随机数

- 自己用索引访问数组


而 Python 把这逻辑抽象成了通用函数 `random.choice`：

- 长度怎么取？→ `len(seq)`

- 元素怎么取？→ `seq[i]`

- 只要把这两件事统一，任何顺序容器都可以被“随机抽”


所以你写一个 `FrenchDeck`，只要实现了序列协议，**别人就能用所有针对序列的工具来操作它**：

- `len(deck)`

- `deck[0]`、`deck[:3]`

- `random.choice(deck)`

- `reversed(deck)`

- `sorted(deck)`（如果元素可比较或指定 `key`）


你写的其实是一个“**完全集成到 Python 序列生态里的自定义类型**”。

---


## 支持的容器与安全随机

### 五、几个顺手的细节提醒（以后会遇到）

1. **不能用在纯“迭代器”上**<br>
    比如 `random.choice(some_generator)` 会出问题，因为生成器没有 `__len__` 和 `__getitem__`。

2. **不能直接用在 `set` / `dict` 上**<br>
    因为集合没有下标，字典的方括号按键查找而非按位置取元素。<br>
    要用的话，通常先变成序列：

    ```python
    random.choice(list(my_set))
    ```

3. **如果是安全性相关的随机（比如生成密码）**<br>
    不用 `random.choice`，而要用 `secrets.choice`（这是安全随机数模块）。


---

### 六、核心意思

> “我们需要专门写一个方法来随机抽一张牌吗？没必要。”

这句话背后真正的意思是：

- **不要老想着在类里什么都自己写一份方法**

- 先想：**“我能不能让这个类看起来像内置的某个抽象（比如序列）？”**

- 一旦你做到：

    - `__len__`

    - `__getitem__`


    你就自动获得：

    - 迭代（`for card in deck`）

    - 切片（`deck[:3]`）

    - 成员测试（`card in deck`）

    - `random.choice(deck)`

    - 以及一堆通用函数（`sorted`, `reversed`, 等等）


**这里用到的设计思路是：<br>
学会“靠数据模型和协议复用整个语言生态”，而不是到处写工具方法。**

---

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b767eeb914-1/">TCP 异步流、背压与连接生命周期</a>
