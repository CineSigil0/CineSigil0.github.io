---
title: 第 14 章 继承的利与弊
date: '2026-12-01 08:17:00'
description: Python 学习笔记，第 14 章 继承的利与弊。
cover: /images/covers/fluent-ea4f2faee3-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: a6d5622b2c4758d9
obsidian_day: '2026-12-01'
obsidian_order: 18
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>小火龙（第一世代）</li><li>火恐龙（第一世代）</li><li>喷火龙（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7bc61cf62b-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-18296e1b66-1/">下一章</a>

## 协作式 super 与内置类型继承

### 本章重点线索

- 从覆盖 `__setitem__` 看 `super()` 怎样继续寻找并绑定方法。
- 对照 `dict` 与 `UserDict`，追踪构造、下标和 `update()` 是否经过同一扩展点。
- 手算菱形继承中的 `ping()` 和 `pong()`，区分 MRO 列出的类和真正执行的调用。
- 观察大小写归一化、线程服务器和 Django 类视图怎样用 Mixin 复用行为。
- 练习根据契约、扩展点和状态归属在接口继承、实现继承与组合之间做选择。

> 我们需要一套更好的继承理论。这种需要至今仍在。继承和实例化把代码复用上的便利，与专门化、泛化、分类等多种语义上的目的混在了一起。<br>
> ——Alan Kay，《The Early History of Smalltalk》，发表于 1993 年 3 月的《SIGPLAN Notices》。作者感谢 Christiano Anderson 推荐这篇资料。

本章讨论从已有的类派生新类，重点是 `super()`、继承内置类型的陷阱、多重继承及方法解析顺序，以及 Mixin。多重继承允许一个类声明多个直接基类。C++ 支持继承多个实现，Java 和 C# 的类只继承一个类，但可实现多个接口。作者提到，早期 C++ 项目曾因多重继承的滥用而遇到麻烦，这也是 Java 有意省去多重类继承的背景。作者指出，到 2021 年，业界已经在反思继承的滥用：子类依赖基类的行为，基类中的修改可能影响多层下游代码。实践中仍需维护已有类层次，也会遇到要求继承指定扩展点的框架。本章从标准库、Django 和 Tkinter 观察这些权衡。

### 本章有哪些新增内容

本章主题所涉及的 Python 特性没有新增。第二版根据技术审阅者 Leonardo Rochael 和 Caleb Hattingh 等人的反馈，重写了开篇的 `super()` 介绍，替换多重继承的例子，以说明协作式方法。新增 Mixin 小节，实际案例从较简单的标准库实现讲到 Django 和 Tkinter。章末小结和延伸阅读也补充了何时可减少继承。

### super() 函数

子类覆盖方法后，可以把底层工作交给继承链中的下一个实现，再添加自己的逻辑。以下是标准库文档中的有序映射配方。一次写入把键值对存好，并把该键移动至末尾，因此迭代次序反映最近一次更新每个键的顺序。

```python
from collections import OrderedDict


class LastUpdatedOrderedDict(OrderedDict):
    """Store items in the order they were last updated."""

    def __setitem__(self, key, value):
        super().__setitem__(key, value)
        self.move_to_end(key)
```

`super().__setitem__` 先完成插入或替换，`move_to_end` 再调整位置。原书调整了标准库配方的文档字符串，把「最后新增」改为「最后更新」来符合实际行为。即使键已经存在，更新之后也会移到末尾。[Python 标准库 · OrderedDict 配方](https://docs.python.org/3.10/library/collections.html#ordereddict-examples-and-recipes)

下面用两个键验证这个区别。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; recent = LastUpdatedOrderedDict(a=1, b=2)</span>
<span class="terminal-input">&gt;&gt;&gt; list(recent.items())</span>
<span class="terminal-output">[(&#39;a&#39;, 1), (&#39;b&#39;, 2)]</span>
<span class="terminal-input">&gt;&gt;&gt; recent[&#39;a&#39;] = 3</span>
<span class="terminal-input">&gt;&gt;&gt; list(recent.items())</span>
<span class="terminal-output">[(&#39;b&#39;, 2), (&#39;a&#39;, 3)]</span></code></pre>


子类覆盖 `__init__` 后，Python 不会额外执行被覆盖的基类初始化方法。如果基类负责建立状态，子类需要在约定的位置调用 `super().__init__(...)`。作者用这一点提醒熟悉 Java 构造器的读者。

```python
def __init__(self, a, b):
    super().__init__(a, b)
    ...  # more initialization code
```

原书给出一个对照。把基类名字写进方法体，在这个简单例子里能工作。换基类时要改两处，加入另一个参与写入的基类时，硬编码的调用也会跳过中间层。

```python
from collections import OrderedDict


class NotRecommended(OrderedDict):
    """Counterexample with a hard-coded base class."""

    def __setitem__(self, key, value):
        OrderedDict.__setitem__(self, key, value)
        self.move_to_end(key)
```

Python 2 常写 `super(LastUpdatedOrderedDict, self)`。Python 3 一般可用无参形式，编译器与运行时会利用方法的上下文取得两项信息。

| 参数 | 作用 |
| --- | --- |
| `type` | 查找的起点。它通常是定义包含 `super()` 这个方法的类。查找从 MRO 中位于该类之后的位置开始。 |
| `object_or_type` | 实际接收者，决定在哪条 MRO 中查找。实例方法通常传 `self`，类方法通常传 `cls`。 |

`super()` 返回代理。查找普通实例方法时，描述符会把找到的实现绑定到原来的 `self`；查找类方法时，则仍把实际接收类作为 `cls`。显式指定两个参数，可以在测试中跳过 MRO 的一段，或临时绕过某个基类的行为。原书脚注提到也能只传第一个参数来创建未绑定代理，当时有人提议废弃这一少用的形式。若在嵌套函数里直接调用无参 `super()`，它不会自动沿用外层方法的首个参数。[Python 3.10 的 super](https://docs.python.org/3.10/library/functions.html#super)

到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3ccc69bd91-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E7%B1%BB%E6%96%B9%E6%B3%95%E4%BF%9D%E7%95%99%E5%AE%9E%E9%99%85%E8%B0%83%E7%94%A8%E7%B1%BB">协作式工厂实操</a>，可以验证查找从 Mixin 之后继续，工厂最终仍返回实际调用类的实例。

原书用下面的写法说明 `super` 两个参数分别放在哪里。这个配方也能在 Python 3 运行。

```python
from collections import OrderedDict


class LastUpdatedOrderedDict(OrderedDict):
    """Store items in the order they were last updated."""

    def __setitem__(self, key, value):
        super(LastUpdatedOrderedDict, self).__setitem__(key, value)
        self.move_to_end(key)
```

### 继承内置类型的陷阱

Python 2.2 起可以继承 `list`、`dict` 等内置类型。CPython 的内置类型用 C 实现，内部有直接访问存储的路径。外部操作可能使用覆盖的方法，同一对象上的另一个内置方法却可能绕过它。想知道某个路径怎么走，要看实现和约定。PyPy 的文档举了覆写 `dict.__getitem__` 的例子，继承来的 `get()` 并不会因此调用子类方法。PyPy 在部分路径上的委托行为有差异，作者认为有些路径更符合面向对象的分派预期，代价是与 CPython 存在不兼容。 [PyPy 与 CPython 的差异](https://doc.pypy.org/en/latest/cpython_differences.html#subclasses-of-built-in-types)

**示例 14-1 · 字典的构造与 update 绕过子类的 __setitem__**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; class DoppelDict(dict):</span>
<span class="terminal-input">...     def __setitem__(self, key, value):</span>
<span class="terminal-input">...         super().__setitem__(key, [value] * 2)</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; dd = DoppelDict(one=1)</span>
<span class="terminal-input">&gt;&gt;&gt; dd</span>
<span class="terminal-output">&#123;&#39;one&#39;: 1&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; dd[&#39;two&#39;] = 2</span>
<span class="terminal-input">&gt;&gt;&gt; dd</span>
<span class="terminal-output">&#123;&#39;one&#39;: 1, &#39;two&#39;: [2, 2]&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; dd.update(three=3)</span>
<span class="terminal-input">&gt;&gt;&gt; dd</span>
<span class="terminal-output">&#123;&#39;one&#39;: 1, &#39;two&#39;: [2, 2], &#39;three&#39;: 3&#125;</span></code></pre>


`DoppelDict` 在写入时把值包装成两个引用构成的列表，使差别易于观察。赋值语句 `dd['two'] = 2` 会调用覆盖的方法。初始化里的 `one` 和批量更新里的 `three` 走了 CPython 的字典写入路径，仍是普通整数。

面向对象里说的晚绑定，是指普通方法调用所用的实现，在运行时依据接收者来解析。调用方身处基类方法也不会改变接收者。然而 C 实现内部直接取值时，根本没有发出对应的 Python 方法调用。第 3 章中 `__missing__` 只在部分入口生效，便是同类问题。

**示例 14-2 · dict.update 复制数据时绕过 AnswerDict 的 __getitem__**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; class AnswerDict(dict):</span>
<span class="terminal-input">...     def __getitem__(self, key):</span>
<span class="terminal-input">...         return 42</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; ad = AnswerDict(a=&#39;foo&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; ad[&#39;a&#39;]</span>
<span class="terminal-output">42</span>
<span class="terminal-input">&gt;&gt;&gt; d = &#123;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; d.update(ad)</span>
<span class="terminal-input">&gt;&gt;&gt; d[&#39;a&#39;]</span>
<span class="terminal-output">&#39;foo&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; d</span>
<span class="terminal-output">&#123;&#39;a&#39;: &#39;foo&#39;&#125;</span></code></pre>


`ad['a']` 返回 42，然而 CPython 这个 `d.update(ad)` 复制到了字典实际存储的 `'foo'`。这里绕过的是另一个对象的覆盖方法。同一个字典上的 `ad.get('a')` 也有内置读取路径。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; ad.get(&#39;a&#39;)</span>
<span class="terminal-output">&#39;foo&#39;</span></code></pre>


因此，验证一个读入口后，还应直接测试每条对外承诺的读取路径。


<aside class="fluent-callout" data-kind="tip"><strong>选择为扩展设计的类</strong>

对外承诺映射、序列或字符串行为时，可考察 `collections.UserDict`、`UserList` 和 `UserString`。它们借助组合封装数据，能把多个入口集中到可覆盖的方法。仍需逐项验证你的契约覆盖了哪些入口。

</aside>


**示例 14-3 · 在 UserDict 子类上重复两个实验**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import collections</span>
<span class="terminal-input">&gt;&gt;&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; class DoppelDict2(collections.UserDict):</span>
<span class="terminal-input">...     def __setitem__(self, key, value):</span>
<span class="terminal-input">...         super().__setitem__(key, [value] * 2)</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; dd = DoppelDict2(one=1)</span>
<span class="terminal-input">&gt;&gt;&gt; dd</span>
<span class="terminal-output">&#123;&#39;one&#39;: [1, 1]&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; dd[&#39;two&#39;] = 2</span>
<span class="terminal-input">&gt;&gt;&gt; dd</span>
<span class="terminal-output">&#123;&#39;one&#39;: [1, 1], &#39;two&#39;: [2, 2]&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; dd.update(three=3)</span>
<span class="terminal-input">&gt;&gt;&gt; dd</span>
<span class="terminal-output">&#123;&#39;one&#39;: [1, 1], &#39;two&#39;: [2, 2], &#39;three&#39;: [3, 3]&#125;</span>
<span class="terminal-input">&gt;&gt;&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; class AnswerDict2(collections.UserDict):</span>
<span class="terminal-input">...     def __getitem__(self, key):</span>
<span class="terminal-input">...         return 42</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; ad = AnswerDict2(a=&#39;foo&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; ad[&#39;a&#39;]</span>
<span class="terminal-output">42</span>
<span class="terminal-input">&gt;&gt;&gt; d = &#123;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; d.update(ad)</span>
<span class="terminal-input">&gt;&gt;&gt; d[&#39;a&#39;]</span>
<span class="terminal-output">42</span>
<span class="terminal-input">&gt;&gt;&gt; d</span>
<span class="terminal-output">&#123;&#39;a&#39;: 42&#125;</span></code></pre>


改用 `UserDict` 后，构造和更新能使用 `DoppelDict2.__setitem__`。当普通字典从 `AnswerDict2` 更新时，这个对象本身不是字典的实际子类，走映射接口取值，因此得到 42。作者还把第 3 章的 `StrKeyDict` 改成直接继承 `dict`。为了满足同一组测试，需要额外实现 `__init__`、`get`、`update`，原先 16 行的例子增至 33 行。相应练习见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1cbe218359-1/">映射扩展点与契约测试</a>。

这里讨论的是 CPython 内置类型内部的委托路径。用 Python 编写的 `UserDict` 或 `MutableMapping` 可以把工作委托给公开接口中的方法，子类便有机会接管这些调用。具体支持哪些入口，仍以实现及测试为准。

原书脚注用 C++ 的术语作了一个类比。虚方法在运行时分派，非虚方法由静态类型决定调用目标。用户用 Python 定义的方法按名称动态查找；CPython 的某些 C 实现内置类型则会在内部直接调用已有操作。这是理解前面示例的类比，两种语言的分派实现各有自己的规则。原书把这个现象同第 3 章各映射方法对 `__missing__` 处理不一致的问题联系起来。

## 多重继承与 MRO

### 多重继承与方法解析顺序

两个直接基类可以提供同名方法。两者还可能拥有共同父类，形成菱形。一个类在继承图中出现多条可达路径时，Python 先求出一条一致的线性次序，作为查找的依据。一次操作实际经过哪些实现，还取决于每个实现是否继续委托。

<img src="/images/fluent-python/8eed84813e78a2e0.webp" alt="图14-1 菱形继承中的方法调用">

*图 14-1 · 菱形关系与两种实际执行路径。ping 会走到 Root，pong 在 B 停止。*

**示例 14-4 · diamond.py，Leaf、A、B 与 Root**

```python
class Root:
    def ping(self):
        print(f'{self}.ping() in Root')

    def pong(self):
        print(f'{self}.pong() in Root')

    def __repr__(self):
        cls_name = type(self).__name__
        return f'<instance of {cls_name}>'


class A(Root):
    def ping(self):
        print(f'{self}.ping() in A')
        super().ping()

    def pong(self):
        print(f'{self}.pong() in A')
        super().pong()


class B(Root):
    def ping(self):
        print(f'{self}.ping() in B')
        super().ping()

    def pong(self):
        print(f'{self}.pong() in B')


class Leaf(A, B):
    def ping(self):
        print(f'{self}.ping() in Leaf')
        super().ping()
```

根类定义 `ping`、`pong` 和便于调试的表示。`A` 的两个方法都会把工作向后传，`B.ping` 也会，`B.pong` 则在自己这里结束。`Leaf` 只覆盖 `ping`。四类里打印的 `self` 都是同一个实例。

**示例 14-5 · 分别调用 Leaf 的 ping 和 pong**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; leaf1 = Leaf()</span>
<span class="terminal-input">&gt;&gt;&gt; leaf1.ping()</span>
<span class="terminal-output">&lt;instance of Leaf&gt;.ping() in Leaf</span>
<span class="terminal-output">&lt;instance of Leaf&gt;.ping() in A</span>
<span class="terminal-output">&lt;instance of Leaf&gt;.ping() in B</span>
<span class="terminal-output">&lt;instance of Leaf&gt;.ping() in Root</span>
<span class="terminal-output"></span>
<span class="terminal-input">&gt;&gt;&gt; leaf1.pong()</span>
<span class="terminal-output">&lt;instance of Leaf&gt;.pong() in A</span>
<span class="terminal-output">&lt;instance of Leaf&gt;.pong() in B</span></code></pre>



<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; tuple(c.__name__ for c in Leaf.__mro__)</span>
<span class="terminal-output">(&#39;Leaf&#39;, &#39;A&#39;, &#39;B&#39;, &#39;Root&#39;, &#39;object&#39;)</span></code></pre>


`__mro__` 是保存类对象的元组，从当前类开始，通常以 `object` 结束。这里取出类名，省略模块前缀。普通情形下，`type` 用 C3 线性化计算它，兼顾本地基类顺序和各基类中已确定的相对顺序。这个菱形碰巧和一次广度优先排序相同，换类图后可能不同。`mro()` 方法与元类如何计算这个顺序有关，平时排查直接读 `__mro__` 即可。严谨的手算和练习见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3ccc69bd91-1/">MRO、super 与协作式方法</a>。[Python 的 MRO 说明](https://docs.python.org/3/howto/mro.html)

`leaf1.ping()` 从 `Leaf.ping` 进入，每次 `super().ping()` 从定义该实现的类之后继续找。虽然 `A` 只直接继承 `Root`，本次接收者是 `Leaf`，所以 `A.ping` 将调用推进到 `B.ping`。调用 `leaf1.pong()` 时，`Leaf` 没有定义 `pong`，从 `A` 开始，而 `B.pong` 会结束调用。改成 `Leaf(B, A)` 后，先遇见 `B.pong`，只有它运行。

用同一组基类定义反向版本，验证原书关于顺序的说明。下面保留 `Leaf` 自己的 `ping()` 实现，便于逐行比对。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from diamond import A, B</span>
<span class="terminal-input">&gt;&gt;&gt; class ReversedLeaf(B, A):</span>
<span class="terminal-input">...     def ping(self):</span>
<span class="terminal-input">...         print(f&#39;&#123;self&#125;.ping() in ReversedLeaf&#39;)</span>
<span class="terminal-input">...         super().ping()</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; tuple(cls.__name__ for cls in ReversedLeaf.__mro__)</span>
<span class="terminal-output">(&#39;ReversedLeaf&#39;, &#39;B&#39;, &#39;A&#39;, &#39;Root&#39;, &#39;object&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; leaf = ReversedLeaf()</span>
<span class="terminal-input">&gt;&gt;&gt; leaf.ping()</span>
<span class="terminal-output">&lt;instance of ReversedLeaf&gt;.ping() in ReversedLeaf</span>
<span class="terminal-output">&lt;instance of ReversedLeaf&gt;.ping() in B</span>
<span class="terminal-output">&lt;instance of ReversedLeaf&gt;.ping() in A</span>
<span class="terminal-output">&lt;instance of ReversedLeaf&gt;.ping() in Root</span>
<span class="terminal-input">&gt;&gt;&gt; leaf.pong()</span>
<span class="terminal-output">&lt;instance of ReversedLeaf&gt;.pong() in B</span></code></pre>


希望各层共同参与时，覆盖方法要遵循同一调用约定：参数能被链中的其他方法接收，返回值和副作用符合公共契约，适当时通过 `super()` 继续，并有明确的终点。在有意完全替换行为的扩展点，也可以停止链条，关键是让契约和测试反映这个决定。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 测到每一层初始化</strong>

两个 Mixin 的初始化参数不同，也可以约定都从关键字取参，每层接收自己的参数后用 `super().__init__(**kwargs)` 转发剩余项。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3ccc69bd91-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E4%B8%A4%E4%B8%AA-Mixin-%E5%90%84%E8%87%AA%E5%88%9D%E5%A7%8B%E5%8C%96">协作式初始化实操</a>，交换基类顺序、故意漏掉一次委托，再用断言定位缺失的状态。

</aside>


**示例 14-6 · diamond2.py，动态选择后续实现**

```python
from diamond import A

class U():
    def ping(self):
        print(f'{self}.ping() in U')
        super().ping()

class LeafUA(U, A):
    def ping(self):
        print(f'{self}.ping() in LeafUA')
        super().ping()
```


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; u = U()</span>
<span class="terminal-input">&gt;&gt;&gt; u.ping() # doctest: +ELLIPSIS</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-input">...</span>
<span class="terminal-error">AttributeError: &#39;super&#39; object has no attribute &#39;ping&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; leaf2 = LeafUA()</span>
<span class="terminal-input">&gt;&gt;&gt; leaf2.ping()</span>
<span class="terminal-output">&lt;instance of LeafUA&gt;.ping() in LeafUA</span>
<span class="terminal-output">&lt;instance of LeafUA&gt;.ping() in U</span>
<span class="terminal-output">&lt;instance of LeafUA&gt;.ping() in A</span>
<span class="terminal-output">&lt;instance of LeafUA&gt;.ping() in Root</span>
<span class="terminal-input">&gt;&gt;&gt; tuple(c.__name__ for c in LeafUA.__mro__)</span>
<span class="terminal-output">(&#39;LeafUA&#39;, &#39;U&#39;, &#39;A&#39;, &#39;Root&#39;, &#39;object&#39;)</span></code></pre>


单独创建 `U` 时，`U.ping()` 会先输出一行日志，再因找不到后续 `ping` 而报错。此时在 `U` 之后只有 `object`。组合为 `LeafUA(U, A)` 后，`U` 后面接上了提供所需方法的 `A` 和 `Root`。换成 `(A, U)` 时，MRO 中 `Root` 排在 `U` 之前，调用会在 `Root.ping` 终止。这是 Mixin 常用的组合机制。

<img src="/images/fluent-python/1a4e3536e36e5c8c.webp" alt="图14-2 Tkinter Text 的方法解析顺序">

*图 14-2 · Text.__mro__ 的线性顺序。Tkinter 的直接关系另见下表。*

| 子类 | 直接基类，按声明顺序 |
| --- | --- |
| `Text` | `Widget, XView, YView` |
| `Widget` | `BaseWidget, Pack, Place, Grid` |
| `BaseWidget` | `Misc` |
| `Misc, Pack, Place, Grid, XView, YView` | 分别继承 `object` |

**示例 14-7 · 打印 tkinter.Text 的 MRO**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def print_mro(cls):</span>
<span class="terminal-input">...     print(&#39;, &#39;.join(c.__name__ for c in cls.__mro__))</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; import tkinter</span>
<span class="terminal-input">&gt;&gt;&gt; print_mro(tkinter.Text)</span>
<span class="terminal-output">Text, Widget, BaseWidget, Misc, Pack, Place, Grid, XView, YView, object</span></code></pre>


`Text` 提供多行文本编辑，也使用 `Widget` 一系的控件行为和 `XView`、`YView` 的滚动行为。原书左图画直接继承，右图叠加 MRO。本页用表保存直接基类，用重绘图展示线性顺序。查找时经过 `Misc` 后会继续到 `Pack`，表中可以看到 `Pack` 属于 `Widget` 的直接基类。第 14-7 的代码只检查类的顺序，运行它无须创建窗口。

## Mixin 与实际项目中的继承

### Mixin 类

Mixin 是一种设计约定。它为采用多重继承的宿主类增加一组有关的行为，通常只覆盖少数方法，并依赖 MRO 中其他类提供的能力。这样设计的类通常不会作为具体类的唯一基类，也不会独立使用。Python 没有专门的 Mixin 关键字，惯用的类名后缀是 `Mixin`。Ruby 用模块实现类似复用，其他语言也有各自的 trait 或接口默认方法机制。

#### 不区分大小写的映射

这个例子把带 `upper()` 的键转换后再访问映射。字符串键用大写形式存储，普通数字原样保留。`_upper` 以 EAFP 尝试实际操作。四个覆盖的方法都保持映射方法的参数形状，使它们能沿 MRO 委托。

**示例 14-8 · uppermixin.py，定义 UpperCaseMixin**

```python
import collections

def _upper(key):
    try:
        return key.upper()
    except AttributeError:
        return key

class UpperCaseMixin:
    def __setitem__(self, key, item):
        super().__setitem__(_upper(key), item)

    def __getitem__(self, key):
        return super().__getitem__(_upper(key))

    def get(self, key, default=None):
        return super().get(_upper(key), default)

    def __contains__(self, key):
        return super().__contains__(_upper(key))
```

**示例 14-9 · 同一个 Mixin 组合两个映射类**

```python
class UpperDict(UpperCaseMixin, collections.UserDict):
    pass

class UpperCounter(UpperCaseMixin, collections.Counter):
    """Specialized 'Counter' that uppercases string keys"""
```


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; d = UpperDict([(&#39;a&#39;, &#39;letter A&#39;), (2, &#39;digit two&#39;)])</span>
<span class="terminal-input">&gt;&gt;&gt; list(d.keys())</span>
<span class="terminal-output">[&#39;A&#39;, 2]</span>
<span class="terminal-input">&gt;&gt;&gt; d[&#39;b&#39;] = &#39;letter B&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; &#39;b&#39; in d</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; d[&#39;a&#39;], d.get(&#39;B&#39;)</span>
<span class="terminal-output">(&#39;letter A&#39;, &#39;letter B&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; list(d.keys())</span>
<span class="terminal-output">[&#39;A&#39;, 2, &#39;B&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; c = UpperCounter(&#39;BaNanA&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; c.most_common()</span>
<span class="terminal-output">[(&#39;A&#39;, 3), (&#39;N&#39;, 2), (&#39;B&#39;, 1)]</span></code></pre>


在这两个组合里，`UpperCaseMixin` 放在前面，使覆盖先参与解析。比如 `UpperDict(UserDict, UpperCaseMixin)` 会优先遇到 `UserDict.__setitem__`。作者曾只覆盖下标，没有覆盖 `get`。这对 `UserDict` 仍有效，因为它继承的 `Mapping.get` 会访问 `self[key]`。

`Counter.__init__()` 会调用 `update()`。输入为字符流时，逐项计数要先用 `get` 读取当前次数，再写回。若沿用 `dict.get`，读时沿用原键，写时却将键转为大写。比如读小写 `a` 可能得到默认值 0，写入时却覆盖已经存在的 `A`。所以 Mixin 的 `get` 也必须转换键。[CPython 3.10.13 · Counter 源码](https://github.com/python/cpython/blob/v3.10.13/Lib/collections/__init__.py#L579-L609)


<aside class="fluent-callout" data-kind="note"><strong>例子的承诺有范围</strong>

原书演示的是构造、读取、写入、查成员与迭代计数。两种基类的删除、合并、`pop()` 等入口各有路径。示例没有覆盖所有原地操作。对 Unicode 用户输入还需约定是否采用 `casefold()`、如何处理归一化碰撞，以及对外保留哪个拼写。参见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1cbe218359-1/">映射扩展点与契约测试</a>。

</aside>



<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 更新成功，读取时却仍拿到旧值</strong>

在 CPython 3.10 中，`UserDict.update()` 逐项执行赋值，`UserDict.__ior__()` 则直接合并内部字典。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1cbe218359-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E5%8E%9F%E5%9C%B0%E5%90%88%E5%B9%B6%E7%BB%95%E8%BF%87%E4%BA%86%E5%93%AA%E4%B8%AA%E6%89%A9%E5%B1%95%E7%82%B9">配置合并实操</a>，用相同输入比较两条写入路径。

</aside>



<aside class="fluent-callout" data-kind="tip"><strong>工程实操 · 计数器有两种输入形式</strong>

字符流给的是待计数的元素，映射给的是各元素已有的计数。空的 `Counter` 从映射更新时还会走一个直接复制的分支。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-1cbe218359-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E5%88%86%E5%88%AB%E9%AA%8C%E8%AF%81%E8%AE%A1%E6%95%B0%E5%85%83%E7%B4%A0%E5%92%8C%E5%90%88%E5%B9%B6%E5%B7%B2%E6%9C%89%E8%AE%A1%E6%95%B0">计数导入实操</a>，检查存储键与公开读取结果是否一致。

</aside>


### 实际代码中的多重继承

《Design Patterns》主要用 C++ 举例，按作者的统计，原书唯一的多重继承示例是适配器模式中的类适配器。在 Python，类设计也不常依赖多重继承，但框架和接口库里有一些典型用法。

#### ABC 也能提供 Mixin 方法

`collections.abc` 中的 ABC 同时可以声明接口和提供默认实现。文档把后者称为 *mixin method*。`collections.UserDict` 继承的 `MutableMapping` 依赖抽象读写操作实现一部分通用方法，真正的子类补齐接口便可复用。第 13 章讨论过虚拟注册，它不会让类获得这些默认实现。Java 8 的接口也允许提供默认方法，实现机制各有规则。

#### ThreadingMixIn 与 ForkingMixIn

Python 3.7 起，`http.server` 在同步的 `HTTPServer` 之外提供 `ThreadingHTTPServer`，让请求在不同线程中处理。在浏览器打开连接但暂未发请求时，服务端仍可处理其他连接。Python 3.10 中这个类的主体只设置了 `daemon_threads = True`，主要行为来自基类：

```python
import socketserver
from http.server import HTTPServer


class ThreadingHTTPServer(socketserver.ThreadingMixIn, HTTPServer):
    daemon_threads = True
```

**示例 14-10 · Python 3.10 的 socketserver 摘录**

```python
class ThreadingMixIn:
    """Mixin class to handle each request in a new thread."""

    # 8 lines omitted in book listing

    def process_request_thread(self, request, client_address):
        ... # 6 lines omitted in book listing

    def process_request(self, request, client_address):
        ... # 8 lines omitted in book listing

    def server_close(self):
        super().server_close()
        self._threads.join()
```

原书保留了三个方法头和收尾方法的实现。它们展示了三种扩展方式。

| 方法 | 如何使用宿主服务器 |
| --- | --- |
| `process_request_thread` | 新增的方法，在线程中调用宿主提供的 `finish_request()`、`handle_error()` 和 `shutdown_request()`。 |
| `process_request` | 覆盖同步入口，改为启动线程，再把实际工作交给 `process_request_thread()`。 |
| `server_close` | 用 `super()` 先关闭服务器资源，再等待由混入类跟踪的工作线程。 |

`block_on_close` 控制关闭时是否等待。上面的 `ThreadingHTTPServer` 使用守护线程，因此默认不会在关闭时等待这些请求线程。停止 `serve_forever()` 循环由 `shutdown()` 负责。`ForkingMixIn` 则用 `fork()` 启动子进程，适用于支持该系统调用的 POSIX 平台。[Python 3.10 的 socketserver](https://docs.python.org/3.10/library/socketserver.html)

#### Django 通用视图的 Mixin

Django 的视图是接收 HTTP 请求对象并返回响应对象的可调用对象。从只有状态和跳转地址的重定向，到渲染多条商品记录的 HTML 页面，都可由视图完成。列表和详情视图经常一起使用，例如把搜索结果分成多页，每条结果链接到自己的详情页。早期 Django 已有处理这些用途的函数式通用视图。它们可以直接使用，但遇到与现成视图略有差异的需求，常得自己重新实现相应逻辑。Django 1.3 引入通用类视图，用基类、Mixin 及可直接使用的类提供更细的配置与覆盖点。本节按原书的 Django 3.2 版说明。作者推荐 Classy Class-Based Views 网站，可以查看每个类继承、覆盖或新增了哪些成员，再跳到文档与 GitHub 源码。

<img src="/images/fluent-python/1a9b3ba7b3b4d11f.webp" alt="图14-3 Django 基础视图">

*图 14-3 · django.views.generic.base 中五个类的关系，箭头指向基类。*

| 类 | 图中的直接父类 | 角色和代表方法 |
| --- | --- | --- |
| `View` | 无 | `as_view` 建立可调用入口，`setup` 准备请求状态，`dispatch` 分派到对应 HTTP 方法。 |
| `TemplateResponseMixin` | 无 | `render_to_response` 生成模板响应，`get_template_names` 提供候选模板。 |
| `ContextMixin` | 无 | `get_context_data` 准备模板上下文。 |
| `RedirectView` | `View` | `get_redirect_url` 计算目的地，多种 HTTP 处理方法可共享重定向行为。 |
| `TemplateView` | `TemplateResponseMixin, ContextMixin, View` | `get` 获取上下文并渲染。 |



<details class="fluent-callout" data-kind="info"><summary>查看原图的属性与方法</summary>

- `View` 的类属性为 `http_method_names`。图中列出 `__init__`、`as_view`、`setup`、`dispatch`、`http_method_not_allowed`、`options`。
- `TemplateResponseMixin` 的属性包括 `content_type`、`template_engine`、`template_name`、`response_class`，方法为 `render_to_response`、`get_template_names`。
- `RedirectView` 的属性包括 `pattern_name`、`permanent`、`url`、`query_string`，图中列出 `delete`、`get`、`get_redirect_url`、`head`、`options`、`patch`、`post`、`put`。
- `ContextMixin` 的图中方法为 `get_context_data`，`TemplateView` 的图中方法为 `get`。

</details>


`View.dispatch` 根据 HTTP 方法名称选择 `get`、`post` 等处理函数。子类只需提供它支持的方法，因此 `View` 不把每一种处理函数都设为必实现的方法。对 `TemplateView` 提交 POST 时，如果没有 `post`，框架返回 405。框架还可以将缺少专用处理器的 HEAD 交给 GET。把共同分派留在基类，把可变步骤交给子类，是模板方法思想的一种用法。如果返回重定向，一般只要计算目的地和构建重定向响应，无需模板 Mixin。 [Django 3.2 基础视图源码](https://github.com/django/django/blob/stable/3.2.x/django/views/generic/base.py)

<img src="/images/fluent-python/652b273c79126a33.webp" alt="图14-4 Django 列表视图">

*图 14-4 · ListView 把列表数据和模板响应组合为一个扩展点。每行右侧为左侧类的直接父类。*

| 子类 | 直接父类，按声明顺序 | 负责的工作 |
| --- | --- | --- |
| `ListView` | `MultipleObjectTemplateResponseMixin, BaseListView` | 组合类，原书源码只有文档字符串。 |
| `BaseListView` | `MultipleObjectMixin, View` | `get` 取出列表对象并构造响应所需数据。用于非模板响应时还需提供对应渲染逻辑。 |
| `MultipleObjectMixin` | `ContextMixin` | `get_queryset` 获取数据，`paginate_queryset` 分页，`get_context_data` 填充上下文。 |
| `MultipleObjectTemplateResponseMixin` | `TemplateResponseMixin` | `get_template_names` 按模型和后缀推导模板名称，默认后缀为 `_list`。 |



<details class="fluent-callout" data-kind="info"><summary>查看原图的列表与分页接口</summary>

- `MultipleObjectMixin` 的图中属性为 `allow_empty`、`context_object_name`、`model`、`ordering`、`page_kwarg`、`paginate_by`、`paginate_orphans`、`paginator_class`、`queryset`。
- 它的图中方法为 `get_allow_empty`、`get_context_data`、`get_context_object_name`、`get_ordering`、`get_paginate_by`、`get_paginate_orphans`、`get_paginator`、`get_queryset`、`paginate_queryset`。
- `MultipleObjectTemplateResponseMixin` 设置 `template_name_suffix`，并提供 `get_template_names`。 `BaseListView` 提供 `get`。

</details>


`ListView` 处理请求时，会把当前列表保存在 `self.object_list`。模板可遍历它来显示记录。`MultipleObjectMixin` 负责获取数据和分页，输入可以是查询集或满足所需操作的对象。如果希望返回 JSON，可从 `BaseListView` 扩展，提供自己的 `render_to_response()`。这个基类已组合请求分派、列表获取与上下文构造，JSON 响应可以沿用它们。[Django 3.2 列表视图源码](https://github.com/django/django/blob/stable/3.2.x/django/views/generic/list.py)

作者观察到，有些团队把通用视图当作现成组件使用，要做变体时仍从头编写视图函数。学习各个 Mixin 的职责需要时间，理清之后可省去重复的分页和模板代码，也能让团队沿用相同的模板名与上下文变量约定。

#### Tkinter 中的多重继承

Tkinter 是标准库中层次较深的例子，原书写作时已有约 25 年。作者在 Java 的 `java.awt`、`javax.swing` 以及 Squeak Smalltalk 的 Morphic 中也看到很深的层次。他认为 GUI 工具包是继承最有用的场景之一。许多控件经 `Widget` 获得共同能力，几类可滚动控件还带有额外 Mixin。图 14-2 展示了单个控件的顺序，图 14-5 将视角放宽到窗口和控件群。原书展示的是 `tkinter` 的基本控件，`tkinter.ttk` 还有其他带主题的控件。

<img src="/images/fluent-python/ee89dab8871138a7.webp" alt="图14-5 Tkinter 控件与混入类">

*图 14-5 · 用 Button、Entry、Text 举例说明 Widget 分支，另外区分独立窗口与视图混入。其余关系列在下表。*

| 子类或组 | 直接基类 |
| --- | --- |
| `Toplevel` | `BaseWidget, Wm` |
| `Tk` | `Misc, Wm` |
| `Widget` | `BaseWidget, Pack, Place, Grid` |
| `BaseWidget` | `Misc` |
| `Wm, Misc, Pack, Place, Grid, XView, YView` | 各自继承 `object` |
| `Canvas, Listbox, Text` | 各自继承 `Widget, XView, YView` |
| `Spinbox, Entry` | 各自继承 `Widget, XView` |
| `Button, Checkbutton, Frame, Label, LabelFrame, Menu, Menubutton, Message, PanedWindow, Radiobutton, Scale, Scrollbar` | 各自继承 `Widget` |
| `OptionMenu` | `Menubutton` |

原图还从 `Button` 画出了 `Studbutton` 和 `Tributton`。这两个类确实在 CPython 2.7 和 3.4 中继承 `Button`，CPython 3.5 的模块源码已无这两个名称，本机 3.10.13 也未提供。 [CPython 3.4.10 源码](https://github.com/python/cpython/blob/v3.4.10/Lib/tkinter/__init__.py) · [CPython 3.5.10 源码](https://github.com/python/cpython/blob/v3.5.10/Lib/tkinter/__init__.py)


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; print_mro(tkinter.Toplevel)</span>
<span class="terminal-output">Toplevel, BaseWidget, Misc, Wm, object</span>
<span class="terminal-input">&gt;&gt;&gt; print_mro(tkinter.Widget)</span>
<span class="terminal-output">Widget, BaseWidget, Misc, Pack, Place, Grid, object</span>
<span class="terminal-input">&gt;&gt;&gt; print_mro(tkinter.Button)</span>
<span class="terminal-output">Button, Widget, BaseWidget, Misc, Pack, Place, Grid, object</span>
<span class="terminal-input">&gt;&gt;&gt; print_mro(tkinter.Entry)</span>
<span class="terminal-output">Entry, Widget, BaseWidget, Misc, Pack, Place, Grid, XView, object</span>
<span class="terminal-input">&gt;&gt;&gt; print_mro(tkinter.Text)</span>
<span class="terminal-output">Text, Widget, BaseWidget, Misc, Pack, Place, Grid, XView, YView, object</span></code></pre>


`Toplevel` 表示单独的顶层窗口，通过 `Wm` 获取设置标题、边框等操作。表中的实际直接基类还包括 `BaseWidget`，原书后文有一处省略了它。`Toplevel` 本身是窗口，不能作为普通控件再挂到另一个容器，所以并不继承 `Widget`。`Widget` 继承的 `Pack`、`Place` 和 `Grid` 是三种布局管理器，负责安排窗口或容器内的控件，各有自己的放置规则。`Entry` 是单行文本，通过 `XView` 获取横向滚动。`Text` 再加上 `YView`，可纵向滚动。

作者举出 Java 的 AWT、Swing 和 Squeak 的 Morphic，也有较深的继承层次。他认为 GUI 工具包是继承较能发挥作用的地方，同时提醒读者，框架复用越多公共接口，查找一个具体方法时可能要面对的候选也越多。

## 用组合控制继承边界

### 应对继承

Alan Kay 所说的问题仍在：开发者很难用一套普适规则判断何时应该继承。经验、模式和惯例可供判断。即使每个类只有一个直接基类，层次也可能变得难以理解。作者给出七条实用建议。

#### 优先考虑对象组合

《Design Patterns》建议为对象保留所用部件的引用，再把工作委托给部件。例如可让控件持有一个布局对象，只在需要布局时调用它。新增一种布局就可以增加新的部件，控件接口无需继承所有布局方法，名称也更不易碰撞。组合能够替代一部分为复用而做的继承。类型层次里需要表达的接口关系则仍须用接口约定表达，可用 ABC 或静态协议建模。参见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-417226b055-1/">用组合替代实现继承</a>。

#### 分清每次使用继承的目的

继承接口意味着承诺子类型的行为。比方说，声明某种可变映射，可以让调用方按可变映射契约使用它。继承实现是为了共享已有代码。一次继承常兼有两者，声明的目的应当清楚。只需要共享实现时，可以试试委托或 Mixin。框架的接口继承宜从语义清楚的抽象类型开始。

#### 用 ABC 明确接口

如果类承担定义可替换接口的职责，用 `abc.ABC` 或 `typing.Protocol` 可在源码里表达其作用。作者建议把抽象基类建立在其他 ABC 上。继承多个接口在语义互相兼容、方法签名和 MRO 可协调时很常见；混入有状态实现则需要额外检查。第 13 章解释了运行时抽象检查和静态协议各自的保证。

#### 明确用 Mixin 提供复用

如果一个类只收集一组供其他类借用的方法，作者建议用 `Mixin` 后缀强调意图。维持小职责、少方法、少自身状态，宿主提供的依赖应写明。宿主在不同组合时，要检查基类顺序和协作终点，避免使 Mixin 本身承担完整业务对象的责任。于是接入方能从类声明和文档知道它提供什么、需要什么。

#### 给调用方提供组合好的类

聚合类是以组合若干基类的行为为主要职责的类。它可以没有自定义方法，也可以只补必要的配置。原书的 Django 例子如下，典型使用者继承 `ListView` 就能获得常用视图能力。

```python
from django.views.generic.list import BaseListView, MultipleObjectTemplateResponseMixin


class ListView(MultipleObjectTemplateResponseMixin, BaseListView):
    """
    Render some list of objects, set by self.model or self.queryset.
    self.queryset can be any iterable of items, not just a queryset.
    """
```

Tkinter 的 `Widget` 也是聚合接口的例子。四个基类的声明顺序在一个地方固定下来，新增控件的作者不必逐个拼装。在这里，“聚合类”沿用原书对类设计的称呼，它与 UML 所说通过成员持有对象的聚合关系是不同的概念。

#### 继承为扩展而设计的类

优先看文档或源码是否明确标出了覆盖点。 `socketserver.BaseServer` 有文档说明哪些方法预期由派生类覆盖。技术审阅者 Leonardo Rochael 提醒，复杂基类可能从其他调用路径略过覆写。隐藏在实现里的方法即使可调用，也可能没有稳定的扩展契约。PEP 591 从 Python 3.8 起提供 `typing.final`，用于声明类不应再有子类或方法不应再被覆盖。静态工具可报告违反该约束的代码。一般的 Python 运行时不据它拒绝声明。 `Final` 则用于表达某个名称或属性的绑定不应再赋值或被覆盖。 [PEP 591](https://peps.python.org/pep-0591/)

#### 谨慎派生具体类

具体类通常拥有内部状态及必须始终保持的约束。例如覆盖存储方法可能改变缓存、索引或计数的更新时机。即便覆盖方法调用了 `super()`，或者字段用了 `__name` 形式，仍可能破坏这些约束。作者引用 Scott Meyers 的经验准则，建议尽量把将被继承的接口放到抽象类，复用行为放进单独的 Mixin。已有框架明确开放的具体基类仍可继承，按其扩展契约编写测试即可。

#### Tkinter 的好处、问题与历史背景

Tkinter 从 Python 1.1 起进入标准库，封装 Tcl 的 Tk GUI 工具包。Tcl/Tk 的底层以大量函数提供功能，控件概念本身便于面向对象包装。 `Widget` 聚合了构造、销毁、Tk API 与三套布局方法，但这个公共接口放得很宽。其文档字符串把它称为内部类，作者认为，可以用 ABC 表达它实际上给所有控件规定的接口。更细的设计可以让控件持有布局管理器，由该对象提供布局行为。

`Tk` 继承 `Misc` 和 `Wm`，后者也在 `Toplevel` 的直接基类中。`Misc` 汇集超过一百种操作，所以按钮也带有剪贴板方法，滚动条也带有文本选择方法。作者建议按功能拆分，让控件只继承适用的方法。原书在当时用 `dir(tkinter.Button)` 数到 214 个属性。这个数会随着版本变化。日常创建控件时不一定需要理解完整继承树，新增控件或在众多属性中查找方法时才更容易感受到这一代价。

作者同时肯定 Tkinter 的稳定与灵活。 `tkinter.ttk` 提供带主题的控件，原来的 `Canvas` 和 `Text` 也能完成复杂交互，例如制作简单的拖拽绘图工具。框架设计的局部问题和使用这个框架的整体价值可以分别判断。

### 本章小结

本章先在单继承中回顾 `super()`，随后讨论派生内置类型的风险。在 CPython 中，用 C 实现的内置方法经常直接操作内部存储，只有少数路径会调用子类覆盖的方法。要定制列表、字典或字符串，可以先看 `collections` 里的 `UserList`、`UserDict` 和 `UserString`。它们包装相应的内置类型，再把操作委托过去，是标准库中使用组合的三个例子。所需行为与内置类型差异很大时，可以从合适的 `collections.abc` 抽象基类开始，写自己的实现。

多重继承部分先用 `__mro__` 解释同名方法怎样确定查找顺序，再追踪 `super()` 在继承图里如何选择下一实现。这个机制支持多个方法协作，从而让混入类参与同一个调用。随后用 `UpperCaseMixin` 演示如何给两种映射增加不区分大小写的行为。

标准库的 ABC 和 `socketserver` 的线程、进程混入类，都用到了多重继承或混入方法。Django 类视图和 Tkinter 展示了更复杂的用法。Tkinter 的层次很适合拿来分析遗留框架可能积累的复杂性。本章以七条应对继承的建议收尾，并把其中几条用到 Tkinter 的具体类上。

作者最后举了 Go 的例子。Go 可以在结构类型上定义方法，编译器用结构关系检查接口。这样的检查和 Python 3.8 引入的静态协议相近。Go 用嵌入语法组合结构或接口。作者借这套做法说明，即使没有类继承，类型仍可拥有方法，接口仍可约束可替换性。应用是否适合避开继承，也取决于框架已经规定了哪些扩展方式。

### 延伸阅读

- Michele Simionato 的 C3 说明介绍继承顺序、局部优先和单调性，适合看过本章菱形后再读。 [Python 的 MRO 说明](https://docs.python.org/3/howto/mro.html)
- 技术审阅者 Jürgen Gmach 推荐了 Hynek Schlawack 的《Subclassing in Python Redux》。Schlawack 编写了 `attrs`，也曾是 Glyph Lefkowitz 于 2002 年启动的 Twisted 项目的核心贡献者。他回顾了团队如何发现自己用继承用得太多，并从阅读代码的成本出发主张谨慎使用派生。作者赞同他的另一条经验，即很多任务一个函数就能解决。本笔记也因此先深入讲函数，让读者看到函数配合现有类能完成多少工作。
- Guido van Rossum 的《Unifying types and classes in Python 2.2》介绍了内置类型派生、`super()`、描述符和元类。当时这些特性可以通过直接或间接继承 `object` 选择启用，所得的类称为「新式类」，旧代码仍能运行。Python 3 的类都继承 `object`。Beazley 与 Jones 的《Python Cookbook》第 3 版配方 8.7 可作为实践起点，并顺着书内引用继续读 `super()` 与混入类的其他例子。
- Raymond Hettinger 的《Python’s super() considered super!》回应了 James Knight 关于 `super()` 限制的文章。Martijn Pieters 对单参数 `super()` 的回答还解释了它和描述符的关系，描述符将在第 23 章讨论。基本场景用法简洁，复杂继承图则会用到这些更深的机制。
- Michele Simionato 的《Setting Multiple Inheritance Straight》进一步实现了 trait，这种显式组合行为的做法源于 Self 语言。他还写过协作继承、混入类的风险和 `super()` 的系列文章。部分老文章使用 Python 2 的调用语法，关于多重继承的分析仍可参考。
- Grady Booch 等人的《Object-Oriented Analysis and Design with Applications》是脱离具体编程语言讲面向对象设计的读物。作者读过第一版，原书列出的是第三版，并特别指出它对多重继承的讨论较为平衡。
- Brandon Rhodes 的《The Composition Over Inheritance Principle》讨论如何通过组合组织设计。Augie Fackler 和 Nathaniel Manista 在 PyCon 2013 的演讲则提出围绕接口和处理这些对象的函数来组织系统，以减少类之间的耦合。作者认为这与 Go 的做法相近，两位演讲者讨论的是怎样在 Python 中采用这种组织方式。

### 题外话

#### 想清楚你真正需要哪些类

Alan Kay 回顾，团队曾强调继承，以便初学者在只有专家才能构建的框架上开展工作。作者由此区分应用和框架的常见任务。应用通常填入框架已经开放的扩展点，自己编写的类多半位于继承树的末端。

应用开发很少需要自己写一个供其他类继承的基类。若普通应用开始出现多层自建基类，作者提出四种可能：已有合适的库或框架组件可复用；所选框架把简单工作变复杂了，可以考虑换一个；把需求做复杂了，应回到简单的设计；或者你已经开始做一个新框架。几种情况可能同时发生。作者拿这点开玩笑：给简单问题一口气写出一串类，希望这份工作至少还有乐趣，或者有人付钱。

#### 内置类型绕过覆盖，是缺陷还是取舍

`dict`、`list` 和 `str` 是解释器的基础，也是日常代码中的常用类型。CPython 的实现让内部常用操作更直接，代价是派生类的覆盖可能只作用于部分入口。 作者设想，可以分别提供解释器内部使用的快速实现和面向外部扩展的版本。回头看，`UserDict`、`UserList`、`UserString` 已经通过包装提供了后一类接口。普通代码可直接使用高效内置类型，要定制行为时按场景选择适合的接口，并测试所有入口。

#### 不同语言里的继承

Alan Kay 所在团队设计的 Smalltalk 使用单继承。后来 Squeak、Pharo 等方言发展出 trait。C++ 让多实现继承进入主流，Java 选择单类继承，Java 8 增加接口默认方法；Scala、Rust、PHP 等语言各有 trait 机制。Ruby 可在类体中包含一个模块，把模块定义的方法纳入类的实现。这种混入能力由语言显式提供，无须让类继承多个父类。Go 能为结构类型定义方法，通过嵌入组合结构和接口；Julia 允许对抽象类型建立子类型，函数可用多个参数的类型共同分派。本段按原书的历史语境理解，各语言的 trait、接口与混入规则各不相同。

原书还举了 Groovy 和 Raku。Raku 原名 Perl 6。书的审读者 Leonardo Rochael 回顾，Perl 6 长期迟迟未到，让许多人对继续改进 Perl 失去动力。改名后，Perl 得以作为独立语言继续发展，无需再被当作等待替换的前一版本。原书写作时，Perl 已到 5.34。

### 本章自测

1. 为什么 `super(C, self).m()` 有时运行的实现来自 `C` 的兄弟类？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

查找发生在实际接收者的 MRO 中。定位到 `C` 后看后面的候选，有可能先找到共同子类声明的另一个基类。

</details>


2. 如果在 `A.ping` 改用 `Root.ping(self)`，`Leaf(A, B)` 的运行路径怎样变？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

路径为 `Leaf → A → Root`，显式调用了 `Root` 的实现，`B.ping` 无机会执行。

</details>


3. `Leaf(A, B)` 的 `pong` 为何到不了 `Root`？改成 `Leaf(B, A)` 呢？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

第一种先找到 `A.pong`，它委托到 `B.pong` 后停止。第二种先找到 `B.pong`，因此两种次序都到不了 `Root`，但第二种连 `A` 也不会执行。

</details>


4. 子类覆盖 `__init__` 后，怎样让基类完成自己的初始化？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

在正确的时机显式调用 `super().__init__(...)`，按继承链的参数和状态契约传递信息。普通情形下父类初始化不会因声明了继承而额外自动调用。

</details>


5. 为什么 `dd[key] = value` 会重复值，`dd.update(...)` 却可能不会？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

赋值语法可分派到覆盖的 `__setitem__`。CPython 的内置批量更新有直接操作存储的路径，因此需要单独测试或选择开放扩展点的类。

</details>


6. `UserDict` 版本为何更容易做到读写一致？该怎么写测试？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

它使用内部映射并让很多通用操作经由抽象接口。用相同的输入分别测试初始化、批量更新、下标、`get`、成员判断和删除，验证每条公开入口。

</details>


7. 单独调用 `U().ping()` 为什么失败，放进 `LeafUA` 后为什么能成功？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

`U` 自己的后续 MRO 只有 `object`，没有 `ping`。`LeafUA` 的 MRO 把 `A` 放到了 `U` 之后，于是找到了可协作的方法。

</details>


8. `ThreadingMixIn.process_request` 为什么不调用同步基类的同名实现？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

这个扩展点要改为在线程里处理同一个请求，再执行同步入口会改变流程，甚至造成重复处理。共享的请求逻辑由线程方法调用，资源关闭处仍采用 `super()` 协作。

</details>


9. Django 的 `ListView` 类体只有文档字符串，为什么依然有价值？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

它把响应模板与列表查询、分页、请求分派组合为稳定入口，使用者可以直接配置或派生，不必自己排列这些基类。

</details>


10. 你的订单报表只有一个导出步骤会改变，应怎样判断是否需要继承整套流程？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

若变化只是输出格式，可以给流程注入导出函数或导出组件，并共享独立的验证。须使用框架抽象扩展点时再按文档派生，覆盖该扩展点的行为，用契约测试守住输入、输出和副作用。

</details>


11. 两个 Mixin 分别负责 `trace_id` 和 `timeout`，怎样让它们交换基类顺序后仍能初始化两个字段？怎样发现某一层忘了继续委托？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

各层以关键字专用参数接收自己需要的值，并转发剩余关键字。给两种基类顺序分别构造对象，检查两个字段和初始化顺序。只确认构造成功，可能漏掉未被初始化的字段。

</details>


12. 一个 `UserDict` 子类用 `__setitem__` 统一键的大小写。为什么 `cfg.update({'REGION': 'west'})` 能更新已有配置，而 `cfg |= {'REGION': 'west'}` 之后用小写键可能还读到旧值？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

在 CPython 3.10 中，`update()` 逐项走覆盖过的写入方法。`|=` 直接合并内部字典，可能让大写键与原有小写键共存。可用两份独立初始配置，分别检查键集合和读取结果。若项目对外支持原地合并，也要给这条入口定义同样的归一化规则。

</details>


13. 调用 `ScheduledJob.from_region()` 后，`NormalizeRegion` 用 `super()` 找到了 `Job.from_region`。该工厂接收哪个类？把委托直接写成 `Job.from_region(...)` 会改变什么？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

经 `super()` 查找到的是 `Job` 的实现，类方法仍绑定到实际调用类 `ScheduledJob`，所以 `cls(...)` 构造它的实例。直接以 `Job` 调用会将 `cls` 绑定到 `Job`。

</details>


14. `UpperCounter('aAa')` 能得到三次计数，为什么 `UpperCounter({'a': 2, 'A': 1})` 用同一个键读时可能只得到 1？导入已经计数的映射时怎么保住总数？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

第一条路径逐项读取旧计数并写回，归一化能参与两步。第二条路径在初始计数器为空时直接复制键，留下两个拼写。读取把 `a` 统一为 `A`，只看到大写键下的 1。导入映射前先统一键，再累加归一化后相同的键。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-18296e1b66-1/">第 15 章 更多类型提示</a>
