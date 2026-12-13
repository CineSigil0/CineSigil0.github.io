---
title: yield from 与深度优先遍历
date: '2026-12-13 08:03:00'
description: Python 学习笔记，yield from 与深度优先遍历。
cover: /images/covers/fluent-1b1fe36588-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 145488640e124385
obsidian_day: '2026-12-13'
obsidian_order: 124
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>探探鼠（第五世代）</li><li>步哨鼠（第五世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-6e69ca9c36-1/#%E9%81%8D%E5%8E%86%E4%B8%80%E6%A3%B5%E6%A0%91">回第 17 章 · 遍历一棵树</a>

**委托**是让外层生成器把一个阶段交给另一个可迭代来源。`yield from sub` 逐项传递产出，并取得子生成器的终止值。**前序深度优先遍历**先访问节点本身，再各自走完一棵子树。对有限树，叶子没有子节点，就是递归的终点。 [PEP 380](https://peps.python.org/pep-0380/)

## 实操 · 列出分类路径，同时取得节点数

```python
from __future__ import annotations

from collections.abc import Generator
from dataclasses import dataclass


@dataclass(frozen=True)
class Category:
    label: str
    children: tuple[Category, ...] = ()


def visit(
    node: Category, parent: tuple[str, ...] = (),
) -> Generator[tuple[str, ...], None, int]:
    path = (*parent, node.label)
    yield path
    count = 1
    for child in node.children:
        count += (yield from visit(child, path))
    return count


root = Category("商品", (Category("图书", (Category("技术"),)), Category("家具")))
gen = visit(root)
paths = []
while True:
    try:
        paths.append(next(gen))
    except StopIteration as finished:
        assert finished.value == 4
        break

assert paths == [
    ("商品",), ("商品", "图书"), ("商品", "图书", "技术"), ("商品", "家具"),
]
```

外层子树产出路径与根节点的产出走同一流。每个子树正常结束时，把计数交给它的父层。 `list(visit(root))` 只能取得路径，因为列表构造不关心 `StopIteration.value`。深度很大的树可用显式栈。数据是图时，需另行决定节点是否去重和如何防止循环。


<aside class="fluent-callout" data-kind="question"><strong>练习</strong>

将树改成一个根带两个叶子，输出顺序和终止值分别是什么？

</aside>



<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

按声明顺序产出根、左叶路径、右叶路径，总数是 3。两个叶子分别返回 1，再由根累加自身。

</details>


## 实操 · 提前停止导出时关闭读取源

假设导出页面只预览第一行，随后关闭外层生成器。用 `StringIO` 代替文件。测试代码始终保留子生成器的引用，可以直接检查它究竟有没有被显式关闭。

```python
from collections.abc import Generator
from io import StringIO


def read_rows(stream: StringIO) -> Generator[str, None, None]:
    try:
        for row in stream:
            yield row.rstrip('\n')
    finally:
        stream.close()


def delegated(source: Generator[str, None, None]) -> Generator[str, None, None]:
    yield from source


def manual(source: Generator[str, None, None]) -> Generator[str, None, None]:
    for row in source:
        yield row


stream = StringIO('A7\nB4\n')
source = read_rows(stream)
preview = delegated(source)
assert next(preview) == 'A7'
preview.close()
assert stream.closed
assert list(source) == []

stream = StringIO('A7\nB4\n')
source = read_rows(stream)
preview = manual(source)
assert next(preview) == 'A7'
preview.close()
assert not stream.closed
assert next(source) == 'B4'
source.close()
assert stream.closed

stream = StringIO('A7\n')
source = read_rows(stream)
source.close()
assert not stream.closed
stream.close()
```

两个外层都只产出了第一行。委托版关闭时，子生成器收到关闭请求，`finally` 当即关闭读取源。手写转发版关闭自己的执行，持有子生成器的调用方仍可继续读。最后一个断言检验从未启动的生成器。它还未进入 `try`，直接关闭不会执行里面的 `finally`。若能控制真实文件何时打开，可将 `with open(...)` 放在生成器函数体中，需要读取时再打开。 [PEP 380 · Finalization](https://peps.python.org/pep-0380/#finalization)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-beb9a0fbff-1/">后记</a>
