---
title: 第 2 章 序列 · 5/15
date: '2026-11-29 08:17:00'
description: Python 学习笔记，第 2 章 序列。
cover: /images/covers/fluent-71859e2a3c-5.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 26f341df50d48c2a
obsidian_day: '2026-11-29'
obsidian_order: 18
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>晃晃斑（第三世代）</li></ol></nav>

## Unpacking Sequences and Iterables

（解包序列与可迭代对象）

解包之所以重要，是因为它避免了为从序列中取元素而使用下标——那样既啰嗦又容易出错。另外，解包可以作用在任何可迭代对象上——包括不支持下标（`[]`）语法的迭代器。唯一的要求是：在接收端，每个要绑定的变量都必须能从迭代对象那里得到**恰好一个**元素；除非你使用星号（`*`）收集多余的元素——36 页的 “Using * to Grab Excess Items” 会详细介绍这一点。

最显而易见的一种解包形式就是**并行赋值（parallel assignment）**：也就是把一个可迭代对象中的各个元素一次性赋给一组变量，例如：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; lax_coordinates = (33.9425, -118.408056)</span>
<span class="terminal-input">&gt;&gt;&gt; latitude, longitude = lax_coordinates   # 解包</span>
<span class="terminal-input">&gt;&gt;&gt; latitude</span>
<span class="terminal-output">33.9425</span>
<span class="terminal-input">&gt;&gt;&gt; longitude</span>
<span class="terminal-output">-118.408056</span></code></pre>


一个很优雅的解包用法，是在不借助临时变量的前提下，交换两个变量的值：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; b, a = a, b</span></code></pre>


解包的另一个用法，是在调用函数时，用 `*` 给参数加一个前缀：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; divmod(20, 8)</span>
<span class="terminal-output">(2, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; t = (20, 8)</span>
<span class="terminal-input">&gt;&gt;&gt; divmod(*t)</span>
<span class="terminal-output">(2, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; quotient, remainder = divmod(*t)</span>
<span class="terminal-input">&gt;&gt;&gt; quotient, remainder</span>
<span class="terminal-output">(2, 4)</span></code></pre>


上面这段代码还展示了另一种解包场景：让函数“方便地”返回多值；调用者可以用一种自然的方式来接收这些返回值。再看一个例子，`os.path.split()` 会把一个文件系统路径拆成 `(path, last_part)` 这两个部分组成的元组：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import os</span>
<span class="terminal-input">&gt;&gt;&gt; _, filename = os.path.split(&#39;/home/luciano/.ssh/id_rsa.pub&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; filename</span>
<span class="terminal-output">&#39;id_rsa.pub&#39;</span></code></pre>


只解包部分元素的另一种方式，就是使用 `*` 语法，马上就会看到。

---

### Using * to Grab Excess Items

（用 * 抓取多余的元素）

在函数参数中使用 `*args` 来接收任意数量的额外实参，是 Python 的经典特性。

在 Python 3 中，这个想法被扩展到了并行赋值中：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; a, b, *rest = range(5)</span>
<span class="terminal-input">&gt;&gt;&gt; a, b, rest</span>
<span class="terminal-output">(0, 1, [2, 3, 4])</span>
<span class="terminal-input">&gt;&gt;&gt; a, b, *rest = range(3)</span>
<span class="terminal-input">&gt;&gt;&gt; a, b, rest</span>
<span class="terminal-output">(0, 1, [2])</span>
<span class="terminal-input">&gt;&gt;&gt; a, b, *rest = range(2)</span>
<span class="terminal-input">&gt;&gt;&gt; a, b, rest</span>
<span class="terminal-output">(0, 1, [])</span></code></pre>


同一层解包目标至多有一个带 `*` 的目标，它可以出现在任意位置，并把多出的项收集成列表。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; a, *body, c, d = range(5)</span>
<span class="terminal-input">&gt;&gt;&gt; a, body, c, d</span>
<span class="terminal-output">(0, [1, 2], 3, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; *head, b, c, d = range(5)</span>
<span class="terminal-input">&gt;&gt;&gt; head, b, c, d</span>
<span class="terminal-output">([0, 1], 2, 3, 4)</span></code></pre>


---

### Unpacking with * in Function Calls and Sequence Literals

（在函数调用和序列字面量中使用 * 解包）

PEP 448 —— “Additional Unpacking Generalizations” 引入了更灵活的可迭代对象解包语法，在 “What’s New In Python 3.5?” 中有很好的一段总结。

在函数调用中，我们可以多次使用 `*`：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def fun(a, b, c, d, *rest):</span>
<span class="terminal-input">...     return a, b, c, d, rest</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; fun(*[1, 2], 3, *range(4, 7))</span>
<span class="terminal-output">(1, 2, 3, 4, (5, 6))</span></code></pre>


在定义列表、元组或集合字面量时，也可以使用 `*`，例如 “What’s New In Python 3.5?” 中的这些例子：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; *range(4), 4</span>
<span class="terminal-output">(0, 1, 2, 3, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; [*range(4), 4]</span>
<span class="terminal-output">[0, 1, 2, 3, 4]</span>
<span class="terminal-input">&gt;&gt;&gt; &#123;*range(4), 4, *(5, 6, 7)&#125;</span>
<span class="terminal-output">&#123;0, 1, 2, 3, 4, 5, 6, 7&#125;</span></code></pre>


PEP 448 还为 `**` 引入了类似的新语法，我们会在 80 页的 “Unpacking Mappings” 一节中看到。

最后，解包的一个强大特性，是它能够在**嵌套结构**中工作。

---

### Nested Unpacking

（嵌套解包）

解包赋值的“目标”本身也可以包含嵌套结构，比如 `(a, b, (c, d))` 这样的形式。如果右侧的值拥有同样的嵌套结构，Python 就会“做正确的事”。示例 2-8 展示了嵌套解包的实际表现。

**示例 2-8. 使用嵌套解包来访问经度**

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
    for name, _, _, (lat, lon) in metro_areas:
        if lon <= 0:
            print(f'{name:15} | {lat:9.4f} | {lon:9.4f}')

if __name__ == '__main__':
    main()
```

上面的元组每个都保存了一条记录，共四个字段，最后一个字段是一个“坐标对”。<br>
通过把最后一个字段的接收目标写成 `(lat, lon)`，我们就能在解包时直接拿到经纬度。<br>
条件 `lon <= 0` 选择经度为负的城市，也会包含经度等于 0 的记录。

示例 2-8 的输出类似：

```text
                |  latitude | longitude
Mexico City     |   19.4333 |  -99.1333
New York-Newark |   40.8086 |  -74.0204
São Paulo       |  -23.5478 |  -46.6358
```

解包赋值的目标也可以是列表，不过好的用例比较少。我只知道一个实用场景：当数据库查询返回“一条记录”的结果（例如 SQL 里用了 `LIMIT 1`）时，可以在接收时解包，同时确认结果中**确实只有一行**：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; [record] = query_returning_single_row()</span></code></pre>


如果返回的记录只有一个字段，也可以直接这么写：


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; [[field]] = query_returning_single_row_with_single_field()</span></code></pre>


上面两种列表式目标也可以分别写成 `(record,)` 和 `((field,),)`。使用圆括号的单元素解包目标时，要保留逗号。少写逗号时，括号可能只起分组作用，赋值仍能执行却少了一层解包。<sup><a href="#fn-934bdfe3df">15</a></sup>

接下来我们来看看**模式匹配（pattern matching）**，它在解包序列的基础上又提供了更强大的能力。

---

## Pattern Matching with Sequences

（对序列进行模式匹配）

Python 3.10 中最显眼的新特性，就是使用 `match/case` 语句进行模式匹配（pattern matching），其规范来自 PEP 634 —— _Structural Pattern Matching: Specification_。

Python 核心开发者 Carol Willing 在 “What’s New In Python 3.10” 的 _Structural Pattern Matching_ 部分写了一个很棒的模式匹配入门，你可能想先读一读那部分快速了解。本系列按“模式类型”来分章节介绍模式匹配：

- “Pattern Matching with Mappings” 在 81 页

- “Pattern Matching Class Instances” 在 192 页

第 669 页的 “Pattern Matching in lis.py: A Case Study” 会给出一个更完整的案例。

这里先看一个使用 `match/case` 处理序列的例子。想象你在实现一个机器人，它接收的命令是“单词 + 数字”的序列，比如 `BEEPER 440 3`。把这个命令拆分并解析之后，你可能得到一个列表：`['BEEPER', 440, 3]`。你可以用下面这样的方法来处理这样的消息：

**示例 2-9. 虚构的 Robot 类中的一个方法**

```python
def handle_command(self, message):
    match message:
        case ['BEEPER', frequency, times]:
            self.beep(times, frequency)
        case ['NECK', angle]:
            self.rotate_neck(angle)
        case ['LED', ident, intensity]:
            self.leds[ident].set_brightness(ident, intensity)
        case ['LED', ident, red, green, blue]:
            self.leds[ident].set_color(ident, red, green, blue)
        case _:
            raise InvalidCommand(message)
```

说明：

1. `match` 关键字后面的表达式叫做 **subject**（主题）；Python 会尝试把 subject 与各个 `case` 分支中的模式进行匹配。

2. `case ['BEEPER', frequency, times]` 这个模式会匹配“任意长度为 3 的序列”，但第一个元素必须是字符串 `'BEEPER'`；第二、第三个元素的值不限，并分别绑定到 `frequency` 和 `times`。

3. `case ['NECK', angle]` 会匹配任何“第一个元素为 `'NECK'`、总长度为 2 的序列”。

4. 第一条 `LED` 分支匹配以 `'LED'` 开头的三项序列。如果长度不符，就尝试下一个 `case`。
5. 第二条 `LED` 分支匹配五项，其中首项也是 `'LED'`。

6. `case _:` 是默认分支，会匹配所有没有被前面分支匹配到的 subject。特殊变量 `_` 会在后面解释。

`match/case` 看起来像 C 的 `switch/case`。<sup><a href="#fn-e9790ead9a">16</a></sup> Python 的 `match` 还能做**解构（destructuring）**，在检查结构的同时获取子项，可视为一种更灵活的解包。`destructuring` 是 Python 语境中的一个新术语，但在 Scala、Elixir 等支持模式匹配的语言文档中非常常见。

## 脚注

<div class="fluent-footnote" id="fn-934bdfe3df">

15. 感谢技术审读者 Leonardo Rochael 提供这个例子。

</div>

<div class="fluent-footnote" id="fn-e9790ead9a">

16. 作者认为 `if/elif/else` 足以代替 C 风格的 `switch/case`。它避免了分支继续落入下一分支和悬空 `else` 等问题。作者也批评部分语言沿用了这些早已暴露问题的设计。

</div>

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-6/">第 2 章 序列 · 6/15</a>
