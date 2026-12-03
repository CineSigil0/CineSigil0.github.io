---
title: 第 6 章 对象引用、可变性与回收
date: '2026-11-30 08:09:00'
description: Python 学习笔记，第 6 章 对象引用、可变性与回收。
cover: /images/covers/fluent-19f2e12bc7-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: ff636ab6186b51b3
obsidian_day: '2026-11-30'
obsidian_order: 10
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>破破舵轮（第七世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3cc2f7b41c-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-d4fae7d77b-1/">下一章</a>

## 名称绑定、对象身份与别名

### 本章重点线索

- 先读赋值的右侧，跟踪名字如何绑定到对象。用 `is` 和 `==` 分别判断身份与内容。
- 画出容器的引用关系，判断浅拷贝后哪些修改会传播，哪些只影响一个外层容器。
- 从三辆巴士的例子区分可变默认实参、调用方别名和防御性复制。
- 用 `del` 和弱引用观察对象何时不可达，用 `with` 明确资源释放的时机。

> 「你很难过，」骑士焦急地说，「让我唱首歌安慰你吧。……这首歌的名字被叫作『黑线鳕的眼睛』。」
>
> 「哦，那是这首歌的名字，是吗？」爱丽丝努力表现出兴趣。
>
> 「不，你没明白，」骑士有些恼火，「那是别人对这个名字的称呼。歌名本身是『年迈的老人』。」
>
> ——改写自刘易斯·卡罗尔《爱丽丝镜中奇遇记》

爱丽丝与骑士的对话引出本章主题：对象与对象的名字是两回事。我们先用标签来理解 Python 变量，即使早已熟悉引用变量，这个比方也有助于向别人解释别名。接着讨论对象身份、值和别名，以及元组虽不可变、表现出来的值却可能变化的原因。由此引出浅拷贝与深拷贝，再看引用如何影响函数传参、可变默认值及如何妥善处理调用方传入的可变对象。最后介绍垃圾回收、`del` 和不可变对象的一些优化细节。

这一章或许有点干，但不少实际程序里的隐蔽错误都牵涉这些基础行为。

### 本章有哪些新增内容

本章的主题基础且稳定。第二版新增用 `is` 检查哨兵的例子，以及「如何选择 == 和 is」一节末尾关于误用 `is` 的提醒。本章原放在第四篇，作为「面向对象惯用法」的开头。作者认为它更适合给第二篇「数据结构」收尾，因此提前了。第一版的「弱引用」一节移到了 fluentpython.com。

### 变量如标签

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bd12865425-1/">概念 · 引用与别名</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-782fb18381-1/#%E5%AF%B9%E8%B1%A1%E5%BC%95%E7%94%A8%E4%B8%8E%E5%A4%8D%E5%88%B6">速查 · 对象引用与复制</a>

1997 年，作者在 MIT 上 Java 暑期课程。Lynn Stein 教授指出，把变量想作盒子反而会妨碍理解面向对象语言中的引用变量。Python 变量在这方面类似 Java 的引用变量。把变量理解为贴在对象上的名字，更容易预测赋值会发生什么。原书脚注记载，Lynn Andrea Stein 是获奖的计算机科学教育者，写作时在奥林工程学院任教。

**示例 6-1 · a 和 b 引用同一个列表**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; a = [1, 2, 3]</span>
<span class="terminal-input">&gt;&gt;&gt; b = a</span>
<span class="terminal-input">&gt;&gt;&gt; a.append(4)</span>
<span class="terminal-input">&gt;&gt;&gt; b</span>
<span class="terminal-output">[1, 2, 3, 4]</span></code></pre>


先构造列表并把 `a` 绑定到它，再把 `b` 绑定到同一个对象。通过 `a` 追加元素，通过 `b` 也能看见变化。如果给 `b` 的是一份列表副本，就解释不了这一结果。

<img src="/images/fluent-python/484e0ffa53ca6f29.webp" alt="图6-1 名字指向同一列表">

*图 6-1 · 执行 `b = a` 后，a 和 b 两个名字都指向原列表。右半图画的是追加 4 之前的状态。*

Stein 教授谈赋值时会有意区分两个说法。拿模拟里的跷跷板对象来说，她说「变量 `s` 指向跷跷板」，并避开「把跷跷板放进变量 `s`」这种容易让人想到盒子的说法。先有对象，随后才建立名字到对象的引用。由于「赋值」一词容易让人把方向弄反，作者改用「绑定」。执行 `x = ...` 时，Python 先求右侧的值。右侧可以新建对象，也可以取得已有对象。求值成功后，左侧名字 `x` 才绑定到得到的对象。示例 6-2 可以观察这个先后顺序。

**示例 6-2 · 右侧求值成功后才绑定名字**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; class Gizmo:</span>
<span class="terminal-input">...     def __init__(self):</span>
<span class="terminal-input">...         print(f&#39;Gizmo id: &#123;id(self)&#125;&#39;)</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; x = Gizmo()</span>
<span class="terminal-output">Gizmo id: ...</span>
<span class="terminal-input">&gt;&gt;&gt; y = Gizmo() * 10</span>
<span class="terminal-output">Gizmo id: ...</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">TypeError: unsupported operand type(s) for *: &#39;Gizmo&#39; and &#39;int&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; &#39;x&#39; in dir(), &#39;y&#39; in dir()</span>
<span class="terminal-output">(True, False)</span></code></pre>


第二个 `Gizmo` 已经创建，打印其 ID 是构造造成的副作用。乘法随后失败，所以这条语句没有创建 `y`。如果在语句前 `y` 已有绑定，右侧报错会使那份绑定继续保留。原书用下面的 `dir()` 输出核对 `x` 存在而 `y` 尚未出现。上面的交互用成员检测表达同一条件，具体名字受会话环境影响。


<pre class="fluent-terminal"><code><span class="terminal-output">&gt;&gt;&gt; dir()</span>
<span class="terminal-output">[&#39;Gizmo&#39;, &#39;__builtins__&#39;, &#39;__doc__&#39;, &#39;__loader__&#39;, &#39;__name__&#39;,</span>
<span class="terminal-output">&#39;__package__&#39;, &#39;__spec__&#39;, &#39;x&#39;]</span></code></pre>



<aside class="fluent-callout" data-kind="tip"><strong>读赋值语句的顺序</strong>

先读右侧，弄清得到的是新对象，还是已有对象的引用。再看左侧绑定了哪个名字或容器槽位。

</aside>


同一个对象可以有多个名字。发生这种情况时，便形成了别名。

### 身份、相等与别名

Lewis Carroll 是 Charles Lutwidge Dodgson 教授的笔名。两个名字指的是同一个人。用 Python 表示这一关系如下。

**示例 6-3 · charles 和 lewis 引用同一个对象**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; charles = &#123;&#39;name&#39;: &#39;Charles L. Dodgson&#39;, &#39;born&#39;: 1832&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; lewis = charles</span>
<span class="terminal-input">&gt;&gt;&gt; lewis is charles</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; id(charles), id(lewis)</span>
<span class="terminal-output">(..., ...)</span>
<span class="terminal-input">&gt;&gt;&gt; lewis[&#39;balance&#39;] = 950</span>
<span class="terminal-input">&gt;&gt;&gt; charles</span>
<span class="terminal-output">&#123;&#39;name&#39;: &#39;Charles L. Dodgson&#39;, &#39;born&#39;: 1832, &#39;balance&#39;: 950&#125;</span></code></pre>


元组里的两个 ID 在同一次运行中相同。通过 `lewis` 写入字典，与通过 `charles` 写入同一个字典效果一致。设想另有一人 Alexander Pedachenko，声称自己是出生于 1832 年的 Dodgson 教授。即使资料相同，仍是两个人。

<img src="/images/fluent-python/c8cedb136e20692b.webp" alt="图6-2 相等的字典与别名">

*图 6-2 · charles 和 lewis 绑定到同一个字典。alex 绑定到另一个内容相等的字典。图中以出生年份代表两字典相同的三个字段。*

**示例 6-4 · alex 与 charles 内容相等，身份不同**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; alex = &#123;&#39;name&#39;: &#39;Charles L. Dodgson&#39;, &#39;born&#39;: 1832, &#39;balance&#39;: 950&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; alex == charles</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; alex is not charles</span>
<span class="terminal-output">True</span></code></pre>


`dict.__eq__` 按条目定义相等。两个字典可有相同的内容，却是不同对象。`a is not b` 是否定身份检查的惯常写法。示例 6-3 中两个名字互为别名，`alex` 和 `charles` 则绑定到两个不同的字典。这两个字典在本例中值相等，但身份不同。

《Python 语言参考》的「对象、值与类型」说明，对象的身份在它的存续期内保持不变。`is` 比较身份，`id()` 返回表示身份的整数。CPython 用对象地址作为 ID，其他解释器可以采用别的表示。对象释放后，后来的对象可以复用同一个 ID，因此它不适合作为长期标识。 [Python 数据模型](https://docs.python.org/3.10/reference/datamodel.html#objects-values-and-types)

编程时常用 `is` 直接比较身份。技术审阅者 Leonardo Rochael 常在调试时用 `id()`。例如两个对象的 `repr()` 输出看起来一样，却需要判断它们是不是同一个对象。引用若分处不同栈帧，没法在一处直接写 `is` 来比较，就可以分别查看两个仍然存活的对象的 ID。

#### 如何选择 == 和 is

`==` 按类型实现的相等规则比较对象，`is` 比较身份。多数业务问题关心值是否相等，`==` 因此更常用。检查变量是否绑定到单例时，典型写法是 `x is None`，否定形式是 `x is not None`。独一无二的哨兵也按身份检查。

```python
END_OF_DATA = object()

def traverse(nodes):
    for node in nodes:
        if node is END_OF_DATA:
            return
        yield node
```

上面把原书哨兵片段补成了可运行的迭代函数。例如 `list(traverse([1, None, END_OF_DATA, 2]))` 得到 `[1, None]`，因为 `None` 在这里是有效数据。`is` 不能被类重载，直接比较身份。`==` 走富比较协议，可能根据 `NotImplemented` 尝试另一侧。若双方都未提供比较结果，最终按身份判断。`is` 无需调用这些方法，大型或嵌套容器的 `==` 则可能递归检查许多条目。判断业务值、字符串或整数是否相等时，用 `==`。

#### 元组的相对不可变性

元组、列表、字典和集合都保存对象引用。扁平序列如 `str`、`bytes` 和 `array.array` 则直接以紧凑方式保存相应的数据。元组的槽位固定，但槽位指向的可变对象仍可变。因而元组比较时看到的值可能发生变化。

**示例 6-5 · 改动内部列表后，两个元组不再相等**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; t1 = (1, 2, [30, 40])</span>
<span class="terminal-input">&gt;&gt;&gt; t2 = (1, 2, [30, 40])</span>
<span class="terminal-input">&gt;&gt;&gt; t1 == t2</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; last_id = id(t1[-1])</span>
<span class="terminal-input">&gt;&gt;&gt; t1[-1].append(99)</span>
<span class="terminal-input">&gt;&gt;&gt; t1</span>
<span class="terminal-output">(1, 2, [30, 40, 99])</span>
<span class="terminal-input">&gt;&gt;&gt; id(t1[-1]) == last_id</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; t1 == t2</span>
<span class="terminal-output">False</span></code></pre>


两次调用 `id(t1[-1])` 得到同一个身份。变化的是那个列表的内容，元组槽位仍然引用它。它也是第二章 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-1/#%E4%B8%80%E9%81%93-%E8%B5%8B%E5%80%BC%E8%B0%9C%E9%A2%98">增强赋值谜题</a> 和第三章 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e33d0a8ebf-1/#%E4%BB%80%E4%B9%88%E6%98%AF%E5%8F%AF%E5%93%88%E5%B8%8C%E6%80%A7">含列表的元组不可哈希</a> 的基础。

复制的意义依赖对象的边界。新外层容器往往与原容器相等，但是否需要复制内部对象，要看需求。

## 浅拷贝与函数参数传递

### 默认是浅拷贝

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-887b2ff8e8-1/">概念 · 浅拷贝、深拷贝与接口边界</a>

对列表调用 `list(l1)` 是最简单的复制方式之一。对其他不少可变内置容器，也可以把原容器交给同类型的构造器，得到新的外层容器。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; l1 = [3, [55, 44], (7, 8, 9)]</span>
<span class="terminal-input">&gt;&gt;&gt; l2 = list(l1)</span>
<span class="terminal-input">&gt;&gt;&gt; l2</span>
<span class="terminal-output">[3, [55, 44], (7, 8, 9)]</span>
<span class="terminal-input">&gt;&gt;&gt; l2 == l1</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; l2 is l1</span>
<span class="terminal-output">False</span></code></pre>


对内置列表，`l1[:]` 也能复制外层。两种写法都属于浅拷贝：构造新的外层容器，填入的仍是对原来各项的引用。共享这些引用能节省内存，内层对象都不可变时，也就不会发生一处修改、两处看到变化的情况。内层对象可变时，两边则可能看到同一次修改。


<aside class="fluent-callout" data-kind="tip"><strong>先预测再运行</strong>

作者强烈推荐用 Online Python Tutor 逐行看示例 6-6 的动画。他写这节时，预设示例的直达链接并不可靠，仍值得把代码复制过去。先猜哪些箭头会改变，再对照输出。

</aside>


**示例 6-6 · 浅拷贝一个含列表和元组的列表**

```python
l1 = [3, [66, 55, 44], (7, 8, 9)]
l2 = list(l1)
l1.append(100)
l1[1].remove(55)
print('l1:', l1)
print('l2:', l2)
l2[1] += [33, 22]
l2[2] += (10, 11)
print('l1:', l1)
print('l2:', l2)
```

执行 `l2 = list(l1)` 时得到图 6-3 的状态。`l1.append(100)` 只改外层的 `l1`。接着删除内层的 55，两边都看得到变化。`l2[1] += [33, 22]` 扩展共享列表。元组的 `+=` 则通过连接得到另一个元组，并把结果写回 `l2[2]`。

<img src="/images/fluent-python/f1066c2f424080c2.webp" alt="图6-3 浅拷贝后共享内层对象">

*图 6-3 · 执行 `l2 = list(l1)` 后，两个外层列表不同，下标 `1` 仍指向同一列表，下标 `2` 仍指向同一元组。图中省去了两边下标 `0` 的整数 `3`。原图由 Online Python Tutor 绘制。*

**示例 6-7 · 示例 6-6 的输出**

把示例 6-6 保存为 `shallow_copy.py`，运行后逐行对照下面的变化。


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 shallow_copy.py</span>
<span class="terminal-output">l1: [3, [66, 44], (7, 8, 9), 100]</span>
<span class="terminal-output">l2: [3, [66, 44], (7, 8, 9)]</span>
<span class="terminal-output">l1: [3, [66, 44, 33, 22], (7, 8, 9), 100]</span>
<span class="terminal-output">l2: [3, [66, 44, 33, 22], (7, 8, 9, 10, 11)]</span></code></pre>


<img src="/images/fluent-python/8b146dfb24c3d92a.webp" alt="图6-4 两个列表的最终引用关系">

*图 6-4 · 最终状态。两者继续共享 `[66, 44, 33, 22]`。`l1[2]` 仍是旧元组，`l2[2]` 指向拼接后的元组。图中只画出列表和元组槽位，两边开头的 `3` 和仅在 `l1` 末尾的 `100` 见上面的输出。原图由 Online Python Tutor 绘制。*

浅拷贝容易做，接下来看看需要更深层隔离时如何处理。

#### 任意对象的深拷贝与浅拷贝

浅拷贝有时就足够。有时则希望副本不再共享会被改动的内部对象。`copy` 模块提供 `copy()` 和 `deepcopy()`，可对各种对象按其复制协议进行浅拷贝和深拷贝。先定义一辆校车，可接送乘客。

**示例 6-8 · Bus 接乘客上车或让乘客下车**

```python
class Bus:

    def __init__(self, passengers=None):
        if passengers is None:
            self.passengers = []
        else:
            self.passengers = list(passengers)

    def pick(self, name):
        self.passengers.append(name)

    def drop(self, name):
        self.passengers.remove(name)
```

构建一辆车和两辆副本，其中 `bus2` 来自浅拷贝，`bus3` 来自深拷贝。再让乘客从第一辆车下车。

**示例 6-9 · copy 与 deepcopy 的区别**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import copy</span>
<span class="terminal-input">&gt;&gt;&gt; bus1 = Bus([&#39;Alice&#39;, &#39;Bill&#39;, &#39;Claire&#39;, &#39;David&#39;])</span>
<span class="terminal-input">&gt;&gt;&gt; bus2 = copy.copy(bus1)</span>
<span class="terminal-input">&gt;&gt;&gt; bus3 = copy.deepcopy(bus1)</span>
<span class="terminal-input">&gt;&gt;&gt; id(bus1), id(bus2), id(bus3)</span>
<span class="terminal-output">(..., ..., ...)</span>
<span class="terminal-input">&gt;&gt;&gt; bus1.drop(&#39;Bill&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; bus2.passengers</span>
<span class="terminal-output">[&#39;Alice&#39;, &#39;Claire&#39;, &#39;David&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; id(bus1.passengers), id(bus2.passengers), id(bus3.passengers)</span>
<span class="terminal-output">(..., ..., ...)</span>
<span class="terminal-input">&gt;&gt;&gt; bus3.passengers</span>
<span class="terminal-output">[&#39;Alice&#39;, &#39;Bill&#39;, &#39;Claire&#39;, &#39;David&#39;]</span></code></pre>


三辆车自身身份不同。第一辆车让 Bill 下车后，第二辆的乘客列表中也没有 Bill。检查 ID 会看到前两辆车的乘客列表是同一个，第三辆车的则不同。可在同一会话中直接检查关系。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; bus1 is bus2</span>
<span class="terminal-output">False</span>
<span class="terminal-input">&gt;&gt;&gt; bus1.passengers is bus2.passengers</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; bus1.passengers is bus3.passengers</span>
<span class="terminal-output">False</span></code></pre>


深拷贝在一般情况下并不简单。对象间可能有环，朴素递归遍历可能永远走不完。`deepcopy` 记住本轮已复制过的对象，因此可以处理这样的循环引用。

**示例 6-10 · deepcopy 可以复制带环的引用结构**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; a = [10, 20]</span>
<span class="terminal-input">&gt;&gt;&gt; b = [a, 30]</span>
<span class="terminal-input">&gt;&gt;&gt; a.append(b)</span>
<span class="terminal-input">&gt;&gt;&gt; a</span>
<span class="terminal-output">[10, 20, [[...], 30]]</span>
<span class="terminal-input">&gt;&gt;&gt; from copy import deepcopy</span>
<span class="terminal-input">&gt;&gt;&gt; c = deepcopy(a)</span>
<span class="terminal-input">&gt;&gt;&gt; c</span>
<span class="terminal-output">[10, 20, [[...], 30]]</span></code></pre>


`b` 引用 `a`，随后它自己又成了 `a` 的一项。`[...]` 指示显示时遇到了环。可以直接验证复制品保留了指回自身的关系。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; c is a</span>
<span class="terminal-output">False</span>
<span class="terminal-input">&gt;&gt;&gt; c[2][0] is c</span>
<span class="terminal-output">True</span></code></pre>


有时深拷贝也会过度。对象可能引用不应该复制的外部资源或单例。自定义类型可以实现 `__copy__()` 和 `__deepcopy__()` 来控制复制行为，详见标准库文档。深拷贝可以复用某些不可变对象，并不会保证任何对象的每一层都得到全新的身份。 [Python 标准库 · copy](https://docs.python.org/3.10/library/copy.html)


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 深拷贝保留本轮的共享关系</strong>

在一次 `deepcopy()` 中再次遇到已处理的普通列表时，会复用本轮的对应副本。若每条记录分别调用一次，彼此独立地复制这个列表。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-887b2ff8e8-1/#%E5%B7%A5%E7%A8%8B%E6%A1%88%E4%BE%8B-%C2%B7-%E6%95%B4%E6%89%B9%E5%A4%8D%E5%88%B6%E5%92%8C%E9%80%90%E7%8F%AD%E5%A4%8D%E5%88%B6">排班快照实操</a>，验证哪种方式符合排班系统的共享规则。

</aside>


引用共享也解释了函数参数的绑定方式，以及为何可变默认值容易出问题。

### 函数参数是引用

Python 的参数传递方式常被称为**共享传参**（call by sharing）。JavaScript、Ruby 等面向对象语言中也可见相似语义。Java 的对象引用实参也类似，Java 的基本类型则按值传递。可以想象每个形参得到相应引用的一份副本，调用时新建的局部名字与调用方访问的是同一个对象。

所以，函数可以原地修改收到的可变对象，但重新绑定局部参数名不会改动调用方的绑定。下面用 `+=` 分别处理整数、列表和元组，观察三种表现。

**示例 6-11 · 函数可能修改传入的可变对象**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def f(a, b):</span>
<span class="terminal-input">...     a += b</span>
<span class="terminal-input">...     return a</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; x = 1</span>
<span class="terminal-input">&gt;&gt;&gt; y = 2</span>
<span class="terminal-input">&gt;&gt;&gt; f(x, y)</span>
<span class="terminal-output">3</span>
<span class="terminal-input">&gt;&gt;&gt; x, y</span>
<span class="terminal-output">(1, 2)</span>
<span class="terminal-input">&gt;&gt;&gt; a = [1, 2]</span>
<span class="terminal-input">&gt;&gt;&gt; b = [3, 4]</span>
<span class="terminal-input">&gt;&gt;&gt; f(a, b)</span>
<span class="terminal-output">[1, 2, 3, 4]</span>
<span class="terminal-input">&gt;&gt;&gt; a, b</span>
<span class="terminal-output">([1, 2, 3, 4], [3, 4])</span>
<span class="terminal-input">&gt;&gt;&gt; t = (10, 20)</span>
<span class="terminal-input">&gt;&gt;&gt; u = (30, 40)</span>
<span class="terminal-input">&gt;&gt;&gt; f(t, u)</span>
<span class="terminal-output">(10, 20, 30, 40)</span>
<span class="terminal-input">&gt;&gt;&gt; t, u</span>
<span class="terminal-output">((10, 20), (30, 40))</span></code></pre>


整数 `x` 和元组 `t` 对应的调用方绑定保持原样。列表 `a` 的内容却变了，因为列表的增强加法支持原地扩展。下一个问题是参数默认值。

#### 可变对象作默认值的陷阱

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-8b39095b8b-1/">概念 · 函数默认值与调用时初始化</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-24fe1bac40-1/">对照 · 数据类的默认工厂</a>

带默认值的参数有助于 API 在向后兼容的情况下演进。问题在于，若函数修改了默认对象，后续调用可能看到上一次的改动。示例 6-12 从 `Bus` 改出一辆 `HauntedBus`：直接用 `passengers=[]`，想省掉构造器里的条件。

**示例 6-12 · 演示可变默认值风险的 HauntedBus**

```python
class HauntedBus:
    """一辆会出现幽灵乘客的巴士。"""

    def __init__(self, passengers=[]):
        self.passengers = passengers

    def pick(self, name):
        self.passengers.append(name)

    def drop(self, name):
        self.passengers.remove(name)
```

没有传乘客时，`passengers` 绑定到初始为空的默认列表，`self.passengers` 随即成为它的别名。调用 `append` 或 `remove`，就实际修改了函数对象保存的默认列表。下一段会话展示这一行为。

**示例 6-13 · 巴士上出现幽灵乘客**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; bus1 = HauntedBus([&#39;Alice&#39;, &#39;Bill&#39;])</span>
<span class="terminal-input">&gt;&gt;&gt; bus1.passengers</span>
<span class="terminal-output">[&#39;Alice&#39;, &#39;Bill&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; bus1.pick(&#39;Charlie&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; bus1.drop(&#39;Alice&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; bus1.passengers</span>
<span class="terminal-output">[&#39;Bill&#39;, &#39;Charlie&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; bus2 = HauntedBus()</span>
<span class="terminal-input">&gt;&gt;&gt; bus2.pick(&#39;Carrie&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; bus2.passengers</span>
<span class="terminal-output">[&#39;Carrie&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; bus3 = HauntedBus()</span>
<span class="terminal-input">&gt;&gt;&gt; bus3.passengers</span>
<span class="terminal-output">[&#39;Carrie&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; bus3.pick(&#39;Dave&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; bus2.passengers</span>
<span class="terminal-output">[&#39;Carrie&#39;, &#39;Dave&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; bus2.passengers is bus3.passengers</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; bus1.passengers</span>
<span class="terminal-output">[&#39;Bill&#39;, &#39;Charlie&#39;]</span></code></pre>


第一辆车用调用者明确传入的列表，观察到的上下车结果符合预期。第二辆车使用默认空列表，接上 Carrie 后改变了它。第三辆车也使用默认列表，所以一创建就已经有 Carrie。第三辆车接上 Dave，第二辆也看得到。它们共享列表，第一辆则持有另一份。

默认值表达式在执行函数定义时求值，通常发生在模块加载时，结果保存在函数对象上。省略实参的调用反复使用这个结果。执行完示例 6-13，可以验证幽灵乘客在哪里。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; dir(HauntedBus.__init__)  # doctest: +ELLIPSIS</span>
<span class="terminal-output">[&#39;__annotations__&#39;, &#39;__builtins__&#39;, &#39;__call__&#39;, ..., &#39;__defaults__&#39;, ...]</span>
<span class="terminal-input">&gt;&gt;&gt; HauntedBus.__init__.__defaults__</span>
<span class="terminal-output">([&#39;Carrie&#39;, &#39;Dave&#39;],)</span>
<span class="terminal-input">&gt;&gt;&gt; HauntedBus.__init__.__defaults__[0] is bus2.passengers</span>
<span class="terminal-output">True</span></code></pre>


这就是为何通常以 `None` 作为可能接收可变对象的参数的默认值。示例 6-8 中，省略乘客时创建新的空列表。如果提供了乘客列表，则另建一份副本。为什么显式传值也值得复制？下一节会解释。

#### 可变实参的防御性处理

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-887b2ff8e8-1/">工程应用 · 输入复制的边界</a>

函数需要修改收到的字典时，是否应该让调用方观察到副作用？要看契约，以及双方对此的预期。`TwilightBus` 把传入的乘客名单与调用方共享，破坏了调用者的预期。先从调用方看它的表现。

**示例 6-14 · 从 TwilightBus 下车，名字也从球队名单消失**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; basketball_team = [&#39;Sue&#39;, &#39;Tina&#39;, &#39;Maya&#39;, &#39;Diana&#39;, &#39;Pat&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; bus = TwilightBus(basketball_team)</span>
<span class="terminal-input">&gt;&gt;&gt; bus.drop(&#39;Tina&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; bus.drop(&#39;Pat&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; basketball_team</span>
<span class="terminal-output">[&#39;Sue&#39;, &#39;Maya&#39;, &#39;Diana&#39;]</span></code></pre>


五名队员搭车。放下 Tina 和 Pat 以后，他们从球队名单里消失了。这违反接口设计中的**最小惊讶原则**：下车并不会让某个人退出球队。

**示例 6-15 · TwilightBus 意外修改收到的实参**

```python
class TwilightBus:
    """一辆会让乘客从外部名单消失的巴士。"""

    def __init__(self, passengers=None):
        if passengers is None:
            self.passengers = []
        else:
            self.passengers = passengers

    def pick(self, name):
        self.passengers.append(name)

    def drop(self, name):
        self.passengers.remove(name)
```

没有传入乘客时，代码会新建空列表。但提供了 `basketball_team` 时，`self.passengers` 与调用者引用同一个列表。后面的 `remove`、`append` 改的是原列表。

原书在这里重列示例 6-8 中的构造器。把它替换到 `TwilightBus`，即可独立管理乘客名单。

```python
def __init__(self, passengers=None):
    if passengers is None:
        self.passengers = []
    else:
        self.passengers = list(passengers)
```

`list(passengers)` 会复制列表外层，也允许调用者传入元组、集合或其他可迭代对象，例如逐项读出的数据库结果。巴士内部始终有自己的列表，能使用 `remove` 和 `append`。


<aside class="fluent-callout" data-kind="tip"><strong>确认接口的修改边界</strong>

只有接口明确允许修改传入对象时，才把此副作用暴露给调用者。需要自己管理容器时，给容器建立恰当范围的副本。本例的元素是字符串，浅拷贝外层就足够。复制要消耗 CPU 时间与内存，应按需要隔离的状态决定范围。作者认为，接口如果容易制造隐蔽的错误，通常比多花一点时间或内存更难处理。

</aside>


现在看看 Python 最容易被误解的语句之一：`del`。

## 引用释放与不可变对象复用

### del 与垃圾回收

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-380867c2ce-1/">概念 · 对象可达性与资源释放</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-172433ffc3-1/">先修 · 上下文管理器</a>

《Python 语言参考》的「数据模型」说明，对象没有可供调用方直接执行的销毁操作。变得不可达后，它可以被垃圾回收。

`del` 是语句。常见写法是 `del x`。`del(x)` 也可以解析，因为括号只是把目标括起来。对名字执行 `del` 会解除绑定。如果这恰好移除了最后一个强引用，对象随后可能被回收。把名字重新绑定到别处，也可能让旧对象失去最后一个强引用。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; a = [1, 2]</span>
<span class="terminal-input">&gt;&gt;&gt; b = a</span>
<span class="terminal-input">&gt;&gt;&gt; del a</span>
<span class="terminal-input">&gt;&gt;&gt; b</span>
<span class="terminal-output">[1, 2]</span>
<span class="terminal-input">&gt;&gt;&gt; b = [3]</span></code></pre>


创建列表后，`a` 和 `b` 指向它。删除 `a` 这个绑定，`b` 仍可使用原列表。重新绑定 `b` 才移除了此例中最后一个指向原列表的名字绑定。这里讨论的是删除名字。像 `del mapping[key]` 这样的写法会请求容器删除条目，和容器本身的销毁也是两件事。


<aside class="fluent-callout" data-kind="note"><strong>关于 __del__</strong>

`__del__` 是终结钩子。直接调用这个方法不会销毁实例。解释器可能在终结时调用它，给实例一个释放外部资源的机会。正确编写这个钩子并不容易，日常代码也很少需要自定义它。普通资源管理优先使用上下文管理器，详见 Python 数据模型。 [Python 数据模型](https://docs.python.org/3.10/reference/datamodel.html#object.__del__)

</aside>


CPython 主要靠引用计数追踪对象。对普通对象，强引用计数降到零时通常会立即处理，有终结钩子时会尝试运行它。CPython 从 2.0 起也采用分代垃圾回收，用于找出内部互相引用、外部却已无法到达的一组对象。它们即使引用计数仍大于零，也可以被回收。一些其他 Python 实现的垃圾回收器不以引用计数为基础。不可达与立即执行终结之间没有跨解释器的时间保证。原书推荐 A. Jesse Jiryu Davis 的《PyPy, Garbage Collection, and a Deadlock》了解使用终结方法的经验。

示例 6-16 用 `weakref.finalize` 注册回调，观察对象结束其生命周期。

**示例 6-16 · 观察目标对象何时被回收**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import weakref</span>
<span class="terminal-input">&gt;&gt;&gt; s1 = &#123;1, 2, 3&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; s2 = s1</span>
<span class="terminal-input">&gt;&gt;&gt; def bye():</span>
<span class="terminal-input">...     print(&#39;...like tears in the rain.&#39;)</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; ender = weakref.finalize(s1, bye)</span>
<span class="terminal-input">&gt;&gt;&gt; ender.alive</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; del s1</span>
<span class="terminal-input">&gt;&gt;&gt; ender.alive</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; s2 = &#39;spam&#39;</span>
<span class="terminal-output">...like tears in the rain.</span>
<span class="terminal-input">&gt;&gt;&gt; ender.alive</span>
<span class="terminal-output">False</span></code></pre>


`s1` 与 `s2` 是别名。回调不能是该目标对象的绑定方法，也不能通过闭包或实参把它强引用住。删除 `s1` 后已有 `s2` 保持目标存活，终结器仍为活跃。随后重绑 `s2`，目标集合失去最后的强引用，CPython 执行回调，`ender.alive` 变为假。

将 `s1` 传给 `finalize` 后，后者用**弱引用**观察它。因此，即使 `finalize` 还在观察目标，只要目标没有其他强引用，也可以被回收。缓存可以利用同一性质保存对象的弱引用，使对象的寿命由缓存之外的使用者决定。`ender.alive` 表示终结器是否仍可运行。显式调用终结器也能使它变为不活跃，进程退出时仍活跃的终结器默认也会调用。示例 6-16 观察的是目标被回收时的那条路径。弱引用用在较专门的场合，作者因此把第一版的这一专题移到配套网站。 [Python 标准库 · weakref.finalize](https://docs.python.org/3.10/library/weakref.html#weakref.finalize) · [作者配套阅读 · Weak References](https://www.fluentpython.com/extra/weak-references/)

### 不可变对象的复用技巧


<aside class="fluent-callout" data-kind="note"><strong>选读</strong>

本节谈一些实现细节，其他 Python 实现乃至后续 CPython 版本都可能表现不同。理解它们有助于避免误用 `is`。

</aside>


作者曾惊讶地发现，给一个普通元组做全切片，或对它调用 `tuple`，都可以得到原来的对象。这种复用是可行的，因为元组本身的槽位不可修改。

**示例 6-17 · 用已有元组构造元组时可以返回原对象**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; t1 = (1, 2, 3)</span>
<span class="terminal-input">&gt;&gt;&gt; t2 = tuple(t1)</span>
<span class="terminal-input">&gt;&gt;&gt; t2 is t1</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; t3 = t1[:]</span>
<span class="terminal-input">&gt;&gt;&gt; t3 is t1</span>
<span class="terminal-output">True</span></code></pre>


`t2` 与 `t3` 都可以绑定到 `t1` 的同一个对象。`help(tuple)` 也说明，对普通元组调用构造器会返回原对象。类似的复用也能在 `str`、`bytes` 和 `frozenset` 中观察到。`frozenset` 不支持切片，但它的 `copy()` 可直接返回自身。这既节省开销，又保留与 `set` 相似的 API。

**示例 6-18 · 字符串字面量可能复用对象**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; t1 = (1, 2, 3)</span>
<span class="terminal-input">&gt;&gt;&gt; t3 = (1, 2, 3)</span>
<span class="terminal-input">&gt;&gt;&gt; t3 is t1</span>
<span class="terminal-output">False</span>
<span class="terminal-input">&gt;&gt;&gt; s1 = &#39;ABC&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; s2 = &#39;ABC&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; s2 is s1</span>
<span class="terminal-output">True</span></code></pre>


这是原书一次交互会话中的结果。将语句写在同一个编译单元时，解释器也可能合并两个元组常量。字符串字面量共享可以来自**驻留**（interning）等优化。CPython 还会预先创建并复用一些程序中常见的小整数，例如 `0`、`1` 和 `-1`，以减少重复创建。可观察到哪些对象被复用，取决于实现和执行环境。


<aside class="fluent-callout" data-kind="tip"><strong>提示</strong>

比较字符串或整数的值时使用 `==`。不要让程序的正确性依赖驻留、整数缓存或常量合并。

</aside>


这些优化节省内存和运行开销。原书作者还提醒，这类细节适合闲谈，不适合充当面试或认证题的核心，值得考查的 Python 知识还有很多。

### 本章小结

每个 Python 对象都有身份、类型和值。通常随时间变化的是可变对象的值。身份在对象存续期间保持稳定。某些对象确实允许在严格条件下重新赋值 `__class__`，但这属于特殊机制。

若两个不可变值相等，实际应用中通常不关心是否复用了同一对象。元组等不可变容器的槽位固定，却仍可能引用内容会变化的可变对象，因此整体观察到的值可以变化。`frozenset` 只接受可哈希的元素。可哈希性要求参与哈希与相等比较的语义稳定，但自定义元素仍可能具有不会影响这一契约的其他可变状态。

名字绑定带来这些实际影响。

- 简单赋值不会生成对象副本。
- 增强赋值可能生成新值并重新绑定目标，也可能原地修改已有对象。具体行为由类型和操作决定。
- 给已有名字绑定新对象，未必会影响此前指向的旧对象。若旧对象变得不可达，它可被回收。
- 函数参数可成为调用方对象的别名，因此函数可能改动可变实参。需要隔离时，可按契约复制必要层级，或选用合适的不可变表示。
- 默认值只在执行函数定义时求值。若后续调用原地改动共享的可变默认值，还会影响其他省略实参的调用。

CPython 通常在普通对象的引用计数归零时立即清理。无法从外部到达的引用环也可能被循环垃圾回收器处理。例如，一个类想追踪有哪些实例仍然存活，同时不延长任何实例的寿命。这时可以用 `weakref` 的 `WeakValueDictionary`、`WeakKeyDictionary`、`WeakSet` 或 `finalize`。详见作者配套的《Weak References》。

### 延伸阅读

《Python 语言参考》的「数据模型」开头说明对象身份与值。《Core Python》系列的作者 Wesley Chun 在 EuroPython 2011 的演讲《Understanding Python’s Memory Model, Mutability, and Methods》也讲了本章主题和特殊方法。Doug Hellmann 的《copy – Duplicate Objects》与《weakref—Garbage-Collectable References to Objects》涵盖复制和可回收引用。

`gc` 模块文档解释了 CPython 的分代垃圾回收器。文档称它是「可选的」垃圾回收器，因为 Python 的语言约定允许解释器推迟或省略垃圾回收，只要仍可达的对象不会被误回收。Pablo Galindo 在 Python 开发者指南的《Design of CPython’s Garbage Collector》中提供了深入介绍。PEP 442 讨论了 CPython 3.4 如何改进具有 `__del__` 的对象的终结处理。 [gc 模块](https://docs.python.org/3.10/library/gc.html) · [PEP 442](https://peps.python.org/pep-0442/)

维基百科有字符串驻留词条，也介绍了开篇引用的《Haddocks’ Eyes》。后者还被逻辑学和哲学著作引用，用来讨论名字是符号，可用于标识对象，也能给另一个名字命名。

### 作者题外话

#### 平等对待对象

作者先学了 Java，一直觉得它的 `==` 对对象不够顺手。程序通常更关心内容相等，而 Java 对引用类型的 `==` 检查是否指向同一对象。即便只是比较字符串，也常要用 `.equals`。从 `null` 调用它还会抛空指针异常。既然 Java 为字符串重载了 `+`，作者不禁问，为何不也为比较重载 `==`？

Python 把两件事分别交给 `==` 和 `is`。自定义类可以用 `__eq__` 指定实例的相等语义。沿用 `object` 的默认规则时，普通实例以身份为准。`None` 也是 Python 中的对象。这些差别是作者在 1998 年 9 月某个下午读完《Python 教程》、从 Java 转向 Python 的原因之一。

#### 可变性

如果所有 Python 对象都不可变，本章大部分讨论就不必这么复杂。对于两个将来都不会变化、值又相等的对象，通常共享或各存一份都一样，这也是驻留字符串可行的原因。状态可变时，身份与共享关系更容易影响程序结果。

纯函数式编程中的数据都不可变。向集合追加内容会得到新集合。Elixir 是一门易学、实用的函数式语言，其内置类型包括列表都不可变。Python 则允许自定义对象默认可变。如果需要设计真正不可变的值，应考虑每一层对外可见的状态，否则仍可能像含列表的元组，外层槽位固定，内部内容却改变。

多线程中直接修改共享对象且缺少适当同步，可能破坏数据。同步设计不当又可能死锁。Erlang 语言及其平台以提高高并发分布式应用的可用时间为目标，电信交换机就是一例。Elixir 运行在这个平台上，两者都选择了默认不可变的数据。

#### 对象销毁与垃圾回收

Python 没有直接销毁对象的操作。可随时强行销毁对象会让已有引用的行为难以定义。CPython 的引用计数便于实现，但单靠引用计数无法处理引用环。因此在 2000 年 10 月发布的 CPython 2.0 中增加了分代垃圾回收器。

原书先给出下面这条语句，说明 CPython 中短命文件对象可能在 `write()` 返回后立即关闭。这段代码会写入当前目录的 `test.txt`，在临时目录试验即可。

```python
open('test.txt', 'wt', encoding='utf-8').write('1, 2, 3')
```

Jython 和 IronPython 分别使用 Java 虚拟机与 .NET CLR 所提供的垃圾回收器。这些实现不靠 CPython 式的引用计数来决定回收时机，文件对象可能要过一段时间才被回收并关闭。使用 `with` 可以在退出代码块时关闭文件，也覆盖块内抛出异常的路径。原书推荐这样改写。

```python
with open('test.txt', 'wt', encoding='utf-8') as fp:
    fp.write('1, 2, 3')
```

作者从 Thomas Perl 的《Python Garbage Collector Implementations: CPython, PyPy and GaS》了解到这些实现差异。文件清理时机、缓冲刷新及写入是否已落盘是不同问题。

#### 参数传递：共享传参

有人把 Python 参数传递描述为「按值传递，只不过传的值是引用」。这能表达部分行为，却容易和旧语言里的按值复制整个实参、或按引用直接改变调用方变量混淆。在 Python 中，形参自己的绑定与调用方分开，两者可以共享同一个对象。对共享的可变对象原地修改，调用方能看见。重新绑定形参名，则不会重新绑定调用方的变量。作者在 Michael L. Scott 的《Programming Language Pragmatics》第 3 版第 8.3.1 节读到相关讨论后，采用了「共享传参」这个称呼。

### 本章重点自测

1. 执行 `b = a` 后，通过 `a` 追加元素，为什么 `b` 也看得见？如果改为 `a = []` 呢？
2. 两个字典 `a == b`，能否推出 `a is b`？用什么运算符检查专门的哨兵对象？
3. 一个元组中有列表，该列表能否被追加元素？为什么这可能影响元组相等比较？
4. 示例 6-6 中，哪个动作只改变外层槽位，哪个动作让两个外层列表都看到内层变化？
5. `deepcopy` 为什么不会在两个列表互相引用时无限递归？副本还应不应该有环？
6. 默认列表和显式传入的列表分别可能怎样被共享？如何针对两种情况设计修正？
7. 对两个绑定到同一对象的名字依次执行 `del`，分别会发生什么？若它参与引用环呢？
8. 为什么弱引用可以用于缓存？为何文件仍应通过 `with` 管理？
9. 两段代码用 `is` 比较相同的字符串，有时得到不同布尔值。业务代码应怎样比较？
10. 两个班次共用同一个人员列表。深拷贝整张排班表后，副本里的两个班次还会共用列表吗？如果每个班次分别调用 `deepcopy()` 呢？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. 两个名字引用同一列表，追加会原地改变它。赋新列表只改变 `a` 的绑定，`b` 继续引用原列表。
2. 相等只能说明类型的值比较通过。检查是否同一个哨兵用 `is`。
3. 可以。元组槽位保持引用同一个列表，列表内容改变后，元组按项比较的结果也可能改变。
4. `l1.append(100)` 只改 `l1` 外层；删除 55 和原地扩展都改共享列表。元组拼接新值只写回 `l2[2]`。
5. 复制过程记录本轮已处理的对象。再看到同一个来源时复用对应副本，因此保留回指而不无限重走。
6. 默认表达式只在函数定义时求值。用 `None` 或专用哨兵区分省略，在调用时建立列表。显式输入也可能与外部形成别名，按契约复制必要层级。
7. 第一次解除一个绑定。第二次可能移除最后一个强引用，但其他对象仍可能引用它。外部不可达的引用环可由循环垃圾回收器处理。
8. 弱引用允许观察对象又不延长其寿命。文件关闭应发生在可预测的代码边界，`with` 也负责异常路径。
9. 用 `==` 比较文本内容。身份测试的结果可能受驻留、编译单元与解释器优化影响。
10. 整体复制时，两处原引用在同一轮被处理，副本共用新列表。逐班调用时，每次使用独立的复制记录，会得到两个新列表。这两种路径都可与原排班表隔离。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-d4fae7d77b-1/">第 7 章 函数是一等对象</a>
