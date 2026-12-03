---
title: 对象可达性与资源释放
date: '2026-12-03 08:41:00'
description: Python 学习笔记，对象可达性与资源释放。
cover: /images/covers/fluent-380867c2ce-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 2fb6ad2dd7901d5f
obsidian_day: '2026-12-03'
obsidian_order: 42
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>榛果球（第二世代）</li><li>佛烈托斯（第二世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-19f2e12bc7-1/#del-%E4%B8%8E%E5%9E%83%E5%9C%BE%E5%9B%9E%E6%94%B6">del 与垃圾回收</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-172433ffc3-1/">对照 · 上下文管理器</a>

**可达**表示还能沿着活跃的名字、栈帧及其他存活对象的强引用找到某个对象。解除一个绑定，只是少了一条路径。互相引用的对象整体也可能已经无法从外部找到。弱引用允许观察目标，但不会让它仅凭这条弱引用保持存活。

**资源释放**关心文件、锁或连接何时结束占用。业务上往往需要确定的关闭位置，因此用上下文管理器处理正常和异常路径。即使文件对象仍被名字引用，也可以已经关闭。

## 工程案例 · 异常退出时文件仍会关闭

```python
from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as folder:
    path = Path(folder) / "event.txt"

    try:
        with path.open("w", encoding="utf-8") as file:
            file.write("已接收")
            raise ValueError("后续处理失败")
    except ValueError:
        assert file.closed
        assert path.read_text(encoding="utf-8") == "已接收"
```


<details class="fluent-callout" data-kind="solution"><summary>检查要点</summary>

`file` 名字在异常处理处仍可用。离开内层 `with` 时文件已经关闭，因此外部资源状态与 Python 对象是否还可达是两回事。这个例子也显示，关闭文件不会撤销已发生的写入。需要回滚时，另设事务或临时文件替换流程。

</details>


[Python 标准库 · weakref](https://docs.python.org/3.10/library/weakref.html) · [Python 语言参考 · with](https://docs.python.org/3.10/reference/compound_stmts.html#the-with-statement)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7a0e427345-1/">泛型变型与读写能力</a>
