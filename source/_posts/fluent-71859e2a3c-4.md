---
title: 第 2 章 序列 · 4/15
date: '2026-11-29 08:16:00'
description: Python 学习笔记，第 2 章 序列。
cover: /images/covers/fluent-71859e2a3c-4.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 26f341df50d48c2a
obsidian_day: '2026-11-29'
obsidian_order: 17
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>晃晃斑（第三世代）</li></ol></nav>

包含可变元素的元组可能成为 bug 的来源。正如我们在第 84 页 “What Is Hashable” 一节中会看到的：一个对象可哈希，要求其哈希值在生命周期内保持稳定，并使相等的对象拥有相同哈希值。元组中的元素若有不可哈希的对象，例如列表，那么该元组也不可哈希，不能用作字典键或集合元素。 [Python · 可哈希](https://docs.python.org/3.10/glossary.html#term-hashable)

下面用 `hash()` 和小函数 `fixed()` 区分下面两个元组。这个函数只检查这次哈希计算是否抛出 `TypeError`。自定义实例可以按身份比较和哈希，同时允许修改普通属性，因此这个函数无法证明对象深度不可变。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def fixed(o):</span>
<span class="terminal-input">...     try:</span>
<span class="terminal-input">...         hash(o)</span>
<span class="terminal-input">...     except TypeError:</span>
<span class="terminal-input">...         return False</span>
<span class="terminal-input">...     return True</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; tf = (10, &#39;alpha&#39;, (1, 2))</span>
<span class="terminal-input">&gt;&gt;&gt; tm = (10, &#39;alpha&#39;, [1, 2])</span>
<span class="terminal-input">&gt;&gt;&gt; fixed(tf)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; fixed(tm)</span>
<span class="terminal-output">False</span></code></pre>


关于这个问题，我们会在第 207 页 “The Relative Immutability of Tuples” 中进一步讨论。

尽管有上述警告，元组仍然被广泛用作不可变列表。它们在性能方面有一些优势，Python 核心开发者 Raymond Hettinger 在 StackOverflow 上回答 “Are tuples more efficient than lists in Python?” 这个问题时做过很好的解释。简要概括如下：

- 全由常量组成的元组可以在 CPython 编译时折叠为一个常量，运行时直接加载它。列表字面量每次求值会建立新的列表。在这类优化中，具体的压栈与构建指令会随版本和表达式改变。

- 若 `t` 已是普通的内置 `tuple` 实例，`tuple(t)` 返回它本身，无须复制。对于列表 `l`，`list(l)` 会新建列表并复用各元素的引用，得到浅拷贝。

- 因为长度是固定的，元组实例在分配内存时只会分配它刚好需要的空间；而 `list` 实例则会预留一些额外空间，以摊销未来 `append` 操作的成本。实际容量还取决于列表的构造和扩容方式。

- 元组中各元素的引用被存放在元组结构体中的一个数组里；而列表则只保存一个指针，指向存放这些引用的另一个数组。之所以要多这一层间接，是因为当列表长度超过当前分配的空间时，Python 需要重新分配引用数组以腾出新空间。这一层额外的间接访问会让 CPU 缓存的效果变差。

---

### 比较元组和列表的方法

当你把元组当作 `list` 的不可变版本使用时，了解它们在 API 上有多相似是很有帮助的。正如表 2-1 所示，两者共享许多读取操作，例如取下标、统计、查找与迭代。列表还支持原地改写和重排。就反向迭代而言，元组没有自己的 `__reversed__` 方法。

不过这只是一个优化细节：即使没有 `__reversed__`，直接调用 `reversed(my_tuple)` 也一样能正常工作。

**表 2-1 · 列表与元组的方法（略去 object 已提供的方法）**

| 方法 | list | tuple | 用途 |
| --- | --- | --- | --- |
| `s.__add__(s2)` | 有 | 有 | 拼接 |
| `s.__iadd__(s2)` | 有 |  | 原地拼接 |
| `s.append(e)` | 有 |  | 在末尾追加一项 |
| `s.clear()` | 有 |  | 删除全部元素 |
| `s.__contains__(e)` | 有 | 有 | 成员检测 |
| `s.copy()` | 有 |  | 浅拷贝 |
| `s.count(e)` | 有 | 有 | 统计出现次数 |
| `s.__delitem__(p)` | 有 |  | 删除位置 p 的元素 |
| `s.extend(it)` | 有 |  | 追加可迭代对象中的元素 |
| `s.__getitem__(p)` | 有 | 有 | 读取下标所指的项或切片 |
| `s.__getnewargs__()` |  | 有 | 为 `pickle` 提供优化序列化所需的构造实参 |
| `s.index(e)` | 有 | 有 | 返回元素第一次出现的位置 |
| `s.insert(p, e)` | 有 |  | 在原本位于 p 的元素之前插入 |
| `s.__iter__()` | 有 | 有 | 取得迭代器 |
| `s.__len__()` | 有 | 有 | 返回元素数 |
| `s.__mul__(n)` | 有 | 有 | 重复拼接 |
| `s.__imul__(n)` | 有 |  | 原地重复拼接 |
| `s.__rmul__(n)` | 有 | 有 | 反向运算符形式的重复拼接<sup><a href="#fn-bd9f216753">13</a></sup> |
| `s.pop([p])` | 有 |  | 移除并返回指定位置的项，默认末尾 |
| `s.remove(e)` | 有 |  | 删除第一次出现的指定值 |
| `s.reverse()` | 有 |  | 原地逆转顺序 |
| `s.__reversed__()` | 有 |  | 取得反向迭代器 |
| `s.__setitem__(p, e)` | 有 |  | 覆盖位置 p 的元素，或替换切片<sup><a href="#fn-51bb68ab5f">14</a></sup> |
| `s.sort(*, key=None, reverse=False)` | 有 |  | 按可选的 `key` 与 `reverse` 关键字实参原地排序 |

现在我们来讨论一种写出地道 Python 代码时非常重要的主题：**元组、列表以及可迭代对象的解包**。

## 脚注

<div class="fluent-footnote" id="fn-bd9f216753">

13. 第 16 章解释反向运算符。

</div>

<div class="fluent-footnote" id="fn-51bb68ab5f">

14. `__setitem__` 也用于替换子序列，见本章的「切片赋值」。

</div>

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-5/">第 2 章 序列 · 5/15</a>
