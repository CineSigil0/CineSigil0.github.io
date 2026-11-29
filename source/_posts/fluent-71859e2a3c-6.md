---
title: 第 2 章 序列 · 6/15
date: '2026-11-29 08:18:00'
description: Python 学习笔记，第 2 章 序列。
cover: /images/covers/fluent-71859e2a3c-6.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 26f341df50d48c2a
obsidian_day: '2026-11-29'
obsidian_order: 19
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>晃晃斑（第三世代）</li></ol></nav>

作为解构的第一个例子，示例 2-10 用 `match/case` 重写了示例 2-8 的一部分。

**示例 2-10. 用 `match/case` 解构嵌套元组——需要 Python ≥ 3.10**

```python
metro_areas = [
    ('Tokyo', 'JP', 36.933, (35.689722, 139.691667)),
    ('Delhi NCR', 'IN', 21.935, (28.613889, 77.208889)),
    ('Mexico City', 'MX', 20.142, (19.433333, -99.133333)),
    ('New York-Newark', 'US', 20.104, (40.808611, -74.020386)),
    ('São Paulo', 'BR', 19.649, (-23.547778, -46.635833)),
]

def main():
    print(f'{"":15} | {"latitude":>9} | {"longitude":>9}')
    for record in metro_areas:
        match record:
            case [name, _, _, (lat, lon)] if lon <= 0:
                print(f'{name:15} | {lat:9.4f} | {lon:9.4f}')
```

在这里：

1. `match` 的 subject 是 `record` —— 即 `metro_areas` 列表中的每个元组。

2. 每个 `case` 子句由两部分组成：一个模式，再加上可选的 `if` 守卫条件。

对不含星号的序列模式，以下条件都满足时，模式匹配成功。

1. subject 是一个序列；

2. subject 与模式的元素数量相同；

3. 每一对对应位置上的元素都能匹配（包括嵌套结构）。

例如，示例 2-10 中的模式 `[name, _, _, (lat, lon)]` 可以匹配一个“包含四个元素的序列”，并要求其中最后一个元素本身又是一个“包含两个元素的序列”。

在写序列模式时，你既可以用元组语法，也可以用列表语法写出嵌套结构；在模式中，方括号与圆括号的含义是一样的。我这里把外层写成列表、内层经纬度写成 2 元组，只是为了避免括号太多而造成阅读困难。

序列模式对主体类型有要求，包括 `collections.abc.Sequence` 的实际或虚拟子类，以及解释器标记支持该协议的内置类型。`str`、`bytes` 和 `bytearray` 即便具备序列操作，也明确排除在序列模式之外。 [PEP 634 · 序列模式](https://peps.python.org/pep-0634/#sequence-patterns)

在 `match/case` 中，`str`、`bytes` 和 `bytearray` 的实例不会被当作序列处理。这样的 subject 会被视为“原子值”：就像整数 987 被当作一个整体，而不是由 9、8、7 三个数字组成的序列一样。如果在模式中把它们当作序列，可能会因为意外匹配而引入 bug。如果你确实想把这些对象当作序列匹配，可以在 `match` 的主体表达式中先把对象转换为元组，例如：

```python
match tuple(phone):
    case ['1', *rest]:   # 北美和加勒比
        ...
    case ['2', *rest]:   # 非洲及部分地区
        ...
    case ['3' | '4', *rest]:  # 欧洲
        ...
```

在标准库中，下列类型可以用作序列模式的 subject：

- `list`

- `tuple`

- `range`

- `memoryview`

- `array.array`

- `collections.deque`

与解包不同，模式不会对“非序列的可迭代对象”（如普通迭代器）做解构。

`_` 在模式中是个特殊符号：它匹配当前位置的任意单项，但不会绑定该值。普通捕获名在同一个模式中只能绑定一次，通配符 `_` 则可以重复写。

你可以用 `as` 关键字把某个模式的一部分整体绑定到一个变量上，例如：

```python
case [name, _, _, (lat, lon) as coord]:
```

如果 subject 是 `['Shanghai', 'CN', 24.9, (31.1, 121.3)]`，那么上述模式会匹配成功，并得到以下绑定：

|变量|绑定的值|
|---|---|
|name|`'Shanghai'`|
|lat|`31.1`|
|lon|`121.3`|
|coord|`(31.1, 121.3)`|

我们可以通过“加入类型信息”让模式更加具体。例如，下面这个模式匹配的结构和前面一样，但要求第一个元素必须是 `str` 的实例，最后那个二元组中的两个元素必须是 `float`：

```python
case [str(name), _, _, (float(lat), float(lon))]:
```

表达式 `str(name)` 和 `float(lat)` 看起来像是构造函数调用——在其他地方我们确实会用它们来做类型转换。但在模式中，这种语法表示“在运行期做类型检查”：这个模式会匹配一个长度为 4 的序列，要求第 0 个元素是 `str` 实例，第 3 个元素是由两个 `float` 组成的序列。同时，位置 0 上的 `str` 会绑定到变量 `name`，位置 3 上的那两个 `float` 会分别绑定到 `lat` 和 `lon`。同样的语法在这里表示类模式。`str(name)` 检验并绑定现有对象，类型不匹配时这个分支不成立。任意类怎样参与模式匹配，见第 5 章<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3cc2f7b41c-7/#%E5%AF%B9%E7%B1%BB%E5%AE%9E%E4%BE%8B%E5%81%9A%E6%A8%A1%E5%BC%8F%E5%8C%B9%E9%85%8D">对类实例做模式匹配</a>。

如果你想匹配一个序列，要求第一项是字符串、末项是由两个浮点数组成的内层序列，而中间可以有任意多项，可以这样写：

```python
case [str(name), *_, (float(lat), float(lon))]:
```

这里的 `*_` 匹配任意数量的元素，但不把它们绑定到变量上；如果写成 `*extra`，则会把这些元素绑定到 `extra`，类型是列表。

`case` 子句中还可以带一个可选的 `if` 守卫；模式成功后才会计算守卫，且可以使用刚绑定的变量，例如前面示例 2-10 中的那句：

```python
match record:
    case [name, _, _, (lat, lon)] if lon <= 0:
        print(f'{name:15} | {lat:9.4f} | {lon:9.4f}')
```

外层四项与嵌套的经纬度对都匹配后，才会计算 `lon <= 0`。守卫为真时，才会运行 `print`。

模式中的解构特性非常强大，有时一个 `case` 分支就足以表达原来需要多行 `if/elif` 的逻辑。Guido van Rossum 收集过一组他最喜欢的 `case/match` 示例，其中之一就叫作 “A very deep iterable and type match with extraction”。

作者并不认为示例 2-10 本身优于 2-8，两例只是对照同一任务的两种写法。接下来的示例会展示模式匹配在实际代码中的应用。

---

## Pattern Matching Sequences in an Interpreter

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-2cb4849360-1/">概念 · 解构与声明式匹配</a>

（在解释器中对序列做模式匹配）

斯坦福大学的 Peter Norvig 写过一个叫 _lis.py_ 的解释器，用来执行一种 Lisp 方言 Scheme 的子集，全部实现只用了 132 行优雅而易读的 Python 代码。我从 Norvig 用 MIT 许可发布的源码出发，把它升级到了 Python 3.10，以此展示模式匹配的用法。本节我们会把 lis.py 中用 `if/elif` 和解包实现的核心部分，改写为使用 `match/case` 的版本。

lis.py 中的两个主要函数是 `parse` 和 `evaluate`。<sup><a href="#fn-9004e13ade">1</a></sup>`parse` 会把带括号的表达式解析成 Python 列表。举两个例子：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; parse(&#39;(gcd 18 45)&#39;)</span>
<span class="terminal-output">[&#39;gcd&#39;, 18, 45]</span>
<span class="terminal-input">&gt;&gt;&gt; parse(&#39;&#39;&#39;</span>
<span class="terminal-input">... (define double</span>
<span class="terminal-input">...   (lambda (n)</span>
<span class="terminal-input">...     (* n 2)))</span>
<span class="terminal-input">... &#39;&#39;&#39;)</span>
<span class="terminal-output">[&#39;define&#39;, &#39;double&#39;, [&#39;lambda&#39;, [&#39;n&#39;], [&#39;*&#39;, &#39;n&#39;, 2]]]</span></code></pre>


求值器（evaluator）会接受这样的列表并执行。<br>
第一个例子是调用 `gcd` 函数，参数是 18 和 45，求得的是它们的最大公约数（结果为 9）。<br>
第二个例子定义了一个函数 `double`，带有一个参数 `n`，函数体是表达式 `(* n 2)`。在 Scheme 中，函数调用的结果就是函数体中**最后一个表达式**的值。

本节的重点是“如何在这里使用序列模式做解构”，因此不会讲解求值器的算法细节。关于 lis.py 的工作原理，请参见第 669 页的解释器案例。要运行上面的两条 `parse()` 调用，可以先加载<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0e5cc75362-3/#%E8%A1%A5%E9%BD%90%E8%A7%A3%E6%9E%90%E5%99%A8%E4%BB%A5%E8%BF%90%E8%A1%8C%E6%A1%88%E4%BE%8B">第 18 章的完整解析器</a>。

示例 2-11 是 Norvig 的求值器，经小幅调整和删节，只展示原来通过 `if/elif` 和解包识别的序列形状。

**示例 2-11 · 不使用 `match/case` 的模式匹配**

## 脚注

<div class="fluent-footnote" id="fn-9004e13ade">

1. Norvig 的原代码把这个函数命名为 `eval`。我将它改名为 `evaluate`，以免和 Python 的内置函数 `eval` 混淆。

</div>

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-7/">第 2 章 序列 · 7/15</a>
