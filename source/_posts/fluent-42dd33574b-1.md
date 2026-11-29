---
title: 调用栈与帧
date: '2026-11-28 08:05:00'
description: Python 学习笔记，调用栈与帧。
cover: /images/covers/fluent-42dd33574b-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: c512589440704330
obsidian_day: '2026-11-28'
obsidian_order: 3
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>噗隆隆（第九世代）</li><li>普隆隆姆（第九世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-782fb18381-1/#%E8%AF%BB%E6%87%82%E5%87%BD%E6%95%B0%E7%AD%BE%E5%90%8D">前置 · 函数签名</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-d73907bbc2-1/">函数对象</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-2/#A-Pythonic-Card-Deck">牌组调用</a>

<img src="/images/fluent-python/e664c7854f4fce20.webp" alt="调用栈卡片插画">

*直观类比。进入内层调用，相当于放上一张卡片。内层返回，相当于取下这张卡片，继续处理底下那张。*

每次普通 Python 函数调用都有一次独立的执行。**帧（frame）**是这一次执行的上下文，关联正在执行的代码、局部名字、全局命名空间和执行位置等信息。**调用栈（call stack）**描述当前执行路径上尚未返回的调用。调用者暂停，等被调用者返回后从调用处继续。

```python
def apply_discount(price, discount):
    return price - discount

def checkout(price):
    net_price = apply_discount(price, 5)
    return net_price + 2

print(checkout(30))  # 27
```


<aside class="fluent-callout" data-kind="note"><strong>图怎么读</strong>

每个格子代表一次正在执行或等待返回的 Python 调用。图只画模块与两个自定义函数，随后发生的 `print` 调用不在图中。参数名绑定到传入的对象，调用图没有描述对象实际分配在哪一块物理内存。

</aside>


{% mermaid %}
sequenceDiagram
    participant M as 模块
    participant C as checkout
    participant D as apply_discount
    M->>C: checkout(30)
    Note over C: price 指向 30
    C->>D: apply_discount(30, 5)
    Note over D: price 指向 30，discount 指向 5
    D-->>C: 返回 25
    Note over C: net_price 指向 25，再加 2
    C-->>M: 返回 27
{% endmermaid %}

执行 `price - discount` 时，调用栈由栈底向栈顶依次是 **模块 → checkout → apply_discount**。内层函数返回后，`checkout` 继续把 25 绑定给自己的 `net_price`。两个函数恰好都有名为 `price` 的局部变量，但绑定分别属于各自的帧。递归同样遵守这个规则，每次进入函数都有自己的参数绑定。

## 综合例题 · 追踪参数与异常

把 `apply_discount` 改成遇到 `discount > price` 就抛出 `ValueError`。预测 `checkout(3)` 的调用栈、错误从哪一行开始，以及 `net_price` 是否赋值。保存下面代码后运行，核对 traceback。

```python
def apply_discount(price, discount):
    if discount > price:
        raise ValueError("折扣超过价格")
    return price - discount

def checkout(price):
    net_price = apply_discount(price, 5)
    return net_price + 2

try:
    checkout(3)
except ValueError as error:
    import traceback
    names = [frame.name for frame in traceback.extract_tb(error.__traceback__)]
    assert names[-2:] == ["checkout", "apply_discount"]
    print(" -> ".join(names))
```


<details class="fluent-callout" data-kind="solution"><summary>解析</summary>

进入 `apply_discount` 前，`checkout` 暂停等待右侧表达式的结果。异常从内层抛出，调用方没有拿到返回值，因此赋值未完成。异常沿调用路径传播，直到外层 `except` 接住。排查项目报错时可以从 traceback 末尾找到抛错位置，再向上追踪传参。

</details>


返回后，帧离开活跃调用链。调试器、异常回溯等仍可能持有帧，因此「调用返回」与「帧或对象何时释放」是两回事。另见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-de71fad850-1/">操作数栈</a>，它解释一次执行中如何暂存运算数据。

[Python 数据模型 · Frame objects](https://docs.python.org/3.10/reference/datamodel.html#frame-objects)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-285eada9cf-1/">第 1 章 Python 数据模型 · 1/6</a>
