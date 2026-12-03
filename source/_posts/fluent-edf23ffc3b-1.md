---
title: 第 9 章 装饰器与闭包
date: '2026-11-30 08:12:00'
description: Python 学习笔记，第 9 章 装饰器与闭包。
cover: /images/covers/fluent-edf23ffc3b-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: cf1f652d54261bc0
obsidian_day: '2026-11-30'
obsidian_order: 13
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>凯路迪欧（第五世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-cedf2cb169-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a162247a69-1/">下一章</a>

## 装饰器的执行时机与作用域

### 本章重点线索

- 遇到 `@decorator`，先问什么时候应用装饰器，哪个对象最后绑定到函数名。
- 跟踪 `series.append()` 和 `count += 1`，区分修改对象与重新绑定名字。
- 用 `__closure__` 和 `dis` 看见调用背后的变量绑定。
- 从计时包装器出发，理解参数转发、`wraps` 和装饰器叠放。
- 用缓存避免重复计算，用单分派让不同模块注册同一操作的实现。

> 有不少人不满意「装饰器」这个名字，主要因为它与 GoF 书中的用法不同。这个名字也许更多来自编译器领域：遍历语法树时为节点添加标注。<br>
> ——PEP 318《函数与方法的装饰器》

这里的 GoF 指 Gamma 等人合著的《Design Patterns》，出版于 1995 年。

函数装饰器允许在源码中给函数加标记，以增强它的行为。掌握这个机制需要理解闭包，也就是函数怎样保留对外层变量绑定的访问。Python 3.0 引入的 `nonlocal` 可能很少见。若始终采用以类为中心的写法，甚至一直用不到它。但自己写函数装饰器时，理解闭包后就能看出 `nonlocal` 的用处。闭包也用于事件回调，以及适合采用函数式写法的地方。

本章的目标是解释函数装饰器究竟怎样运行，从简单的注册装饰器讲到较复杂的带参装饰器。先看装饰语法何时执行、局部变量如何判定、闭包为何存在，以及 `nonlocal` 解决的具体问题。随后实现保留调用行为的包装器，使用标准库的 `cache`、`lru_cache`、`singledispatch`，最后实现带参数的装饰器。

### 本章有哪些新增内容

Python 3.9 新增了 `functools.cache`，写法比传统的 `lru_cache` 简单，本版先介绍它，再介绍 3.8 起简化的 `lru_cache` 用法。单分派一节扩充了从 Python 3.7 起可用的标注式注册。带参数的装饰器增加了一个基于类的例子。装饰器增强的策略模式移到了第二篇末尾的第 10 章，与其他用可调用对象实现的策略模式放在一起。

### 装饰器入门

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3367185111-1/">概念 · 装饰器的执行时机与包装契约</a>

函数装饰器是一个可调用对象。Python 将刚创建的函数作为实参传给它，并将它返回的对象绑定到原函数名。典型装饰器返回原函数或一个包装函数。用同样机制处理类，就是第 24 章讨论的类装饰器。

```python
@decorate
def target():
    print('running target()')
```

原书用下面两条语句说明最后的绑定效果。

```python
def target():
    print('running target()')

target = decorate(target)
```

真正的 `@decorate` 语法会先求值装饰器表达式，创建函数对象，应用装饰器，然后绑定 `target`。应用期间若读取 `target`，此时看到的是已有绑定（如果存在）。[Python 语言参考 · 函数定义](https://docs.python.org/3.10/reference/compound_stmts.html#function-definitions)

**示例 9-1 · 装饰器可以替换原函数**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def deco(func):</span>
<span class="terminal-input">...     def inner():</span>
<span class="terminal-input">...          print(&#39;running inner()&#39;)</span>
<span class="terminal-input">...     return inner</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; @deco</span>
<span class="terminal-input">... def target():</span>
<span class="terminal-input">...     print(&#39;running target()&#39;)</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; target()</span>
<span class="terminal-output">running inner()</span>
<span class="terminal-input">&gt;&gt;&gt; target</span>
<span class="terminal-output">&lt;function deco.&lt;locals&gt;.inner at 0x...&gt;</span></code></pre>


`deco` 返回内部函数 `inner`，所以之后调用 `target()` 会执行 `inner`。装饰器也能像其他可调用对象一样显式调用，在运行中改变程序行为时有时更方便。关键是把定义时应用装饰器与后来调用绑定后的函数区分开。

### Python 何时执行装饰器

模块顶层的定义在首次普通导入执行模块代码时运行，装饰器也随之应用。若被装饰的 `def` 在另一个函数体内，外层函数每次执行到该定义时都会应用一次。实际执行时机取决于控制流何时到达这条定义。

<img src="/images/fluent-python/a15e5655da05b08e.webp" alt="学习补图9-A 装饰器的两个时机">

*学习补图 · 装饰器表达式在执行定义时求值，图的上排从原函数创建开始。下排展示调用一个会转发的包装器时发生的事。*


<aside class="fluent-callout" data-kind="tip"><strong>实操 · 顶上那一行 `@` 什么时候执行</strong>

两行 `@` 牵涉三种顺序。表达式自上而下求值，装饰器自下而上应用。调用时先进入最终返回的可调用对象。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3367185111-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E5%8C%BA%E5%88%86%E6%B1%82%E5%80%BC%E3%80%81%E5%BA%94%E7%94%A8%E5%92%8C%E8%B0%83%E7%94%A8">工单处理器实操</a>，先预测三个阶段的事件顺序，再运行断言。

</aside>


**示例 9-2 · registration.py 模块**

```python
registry = []

def register(func):
    print(f'running register({func})')
    registry.append(func)
    return func

@register
def f1():
    print('running f1()')

@register
def f2():
    print('running f2()')

def f3():
    print('running f3()')

def main():
    print('running main()')
    print('registry ->', registry)
    f1()
    f2()
    f3()

if __name__ == '__main__':
    main()
```

`register` 把收到的函数加入列表并原样返回。以脚本运行时，先注册 `f1` 和 `f2`，之后运行 `main()`，打印注册表，再依次调用三个函数。


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 registration.py</span>
<span class="terminal-output">running register(&lt;function f1 at 0x...&gt;)</span>
<span class="terminal-output">running register(&lt;function f2 at 0x...&gt;)</span>
<span class="terminal-output">running main()</span>
<span class="terminal-output">registry -&gt; [&lt;function f1 at 0x...&gt;, &lt;function f2 at 0x...&gt;]</span>
<span class="terminal-output">running f1()</span>
<span class="terminal-output">running f2()</span>
<span class="terminal-output">running f3()</span></code></pre>


普通导入时只出现两条注册信息，`main()` 由 `if __name__ == '__main__'` 守卫。此时 `registration.registry` 持有 `f1`、`f2` 的引用；`f3` 没有装饰。

把示例 9-2 保存为 `registration.py`，从同一目录启动新的 Python 会话，可以直接检查导入时的输出与登记结果。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import registration</span>
<span class="terminal-output">running register(&lt;function f1 at 0x...&gt;)</span>
<span class="terminal-output">running register(&lt;function f2 at 0x...&gt;)</span>
<span class="terminal-input">&gt;&gt;&gt; registration.registry</span>
<span class="terminal-output">[&lt;function f1 at 0x...&gt;, &lt;function f2 at 0x...&gt;]</span></code></pre>


#### 注册装饰器

本例有两处教学上的简化：装饰器与目标函数放在同一模块，且装饰器直接返回原函数。在实际框架里，装饰器通常由另一模块提供，常用于登记路由处理器等可调用对象。例如，框架可把 URL 和负责处理相应 HTTP 请求的函数一起放进路由表。注册有时会返回原函数，有时还会替换它。第 10 章将把这个做法用于策略模式。大多数包装式装饰器会返回内部函数；理解它能怎样访问原函数，需要先看作用域。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 从框架入口验证包装是否生效</strong>

注册表会保存注册装饰器收到的函数对象。如果先登记原函数再加包装，模块里的函数名和注册表就会指向不同对象。此时直接调用函数能看到日志，经注册表调用却会跳过包装。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3367185111-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E8%B7%AF%E7%94%B1%E8%A1%A8%E9%87%8C%E5%AD%98%E7%9A%84%E6%98%AF%E5%93%AA%E4%B8%AA%E5%87%BD%E6%95%B0">路由注册练习</a>，用 `is` 和事件列表验证这条调用路径。

</aside>


### 变量作用域规则

**示例 9-3 · 读取局部变量和模块全局变量**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def f1(a):</span>
<span class="terminal-input">...     print(a)</span>
<span class="terminal-input">...     print(b)</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; f1(3)</span>
<span class="terminal-output">3</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  File &quot;&lt;stdin&gt;&quot;, line 1, in &lt;module&gt;</span>
<span class="terminal-error">  File &quot;&lt;stdin&gt;&quot;, line 3, in f1</span>
<span class="terminal-error">NameError: name &#39;b&#39; is not defined</span></code></pre>


参数 `a` 是局部名字。`f1` 中没有给 `b` 绑定值，所以会到模块全局与内置名字空间查找。此时查找失败。继续同一会话，给模块全局名字 `b` 赋值，再调用同一个函数。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; b = 6</span>
<span class="terminal-input">&gt;&gt;&gt; f1(3)</span>
<span class="terminal-output">3</span>
<span class="terminal-output">6</span></code></pre>


**示例 9-4 · 函数体内的赋值使 b 成为局部名字**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; b = 6</span>
<span class="terminal-input">&gt;&gt;&gt; def f2(a):</span>
<span class="terminal-input">...     print(a)</span>
<span class="terminal-input">...     print(b)</span>
<span class="terminal-input">...     b = 9</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; f2(3)</span>
<span class="terminal-output">3</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  File &quot;&lt;stdin&gt;&quot;, line 1, in &lt;module&gt;</span>
<span class="terminal-error">  File &quot;&lt;stdin&gt;&quot;, line 3, in f2</span>
<span class="terminal-error">UnboundLocalError: local variable &#39;b&#39; referenced before assignment</span></code></pre>


作者第一次看到这个结果时也很吃惊。他当时以为应当先打印全局的 6，因为赋值写在后面。实际上，尽管 `b = 9` 写在读取以后，编译器已经依据整个函数体把 `b` 判为局部名字。执行 `print(a)` 成功；下一行读取局部槽位时，该槽位尚无绑定，所以抛出 `UnboundLocalError`。作者对比了早期 JavaScript 中遗漏 `var` 可能无意写进全局的情况。Python 在这里用局部默认规则保护模块名字空间。

若确实希望在函数内改写模块的 `b`，可以声明 `global b`。执行下列代码会先打印 3、6，最后读到 9。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; b = 6</span>
<span class="terminal-input">&gt;&gt;&gt; def f3(a):</span>
<span class="terminal-input">...     global b</span>
<span class="terminal-input">...     print(a)</span>
<span class="terminal-input">...     print(b)</span>
<span class="terminal-input">...     b = 9</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; f3(3)</span>
<span class="terminal-output">3</span>
<span class="terminal-output">6</span>
<span class="terminal-input">&gt;&gt;&gt; b</span>
<span class="terminal-output">9</span></code></pre>


模块全局包括模块顶层绑定的名字；函数局部包括形参和函数体内绑定的名字。后面还要讨论包围函数中供内部函数使用的名字。

#### 对照字节码

`dis` 可以反汇编 CPython 的字节码。指令偏移和调用指令随版本变化。下列演示从当前 Python 3.10.13 的反汇编中筛选 `b` 的读写，和原书要找的指令相同。

**示例 9-5 · f1 读取模块全局名字**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from dis import get_instructions</span>
<span class="terminal-input">&gt;&gt;&gt; [(op.opname, op.argval) for op in get_instructions(f1) if op.argval == &#39;b&#39;]</span>
<span class="terminal-output">[(&#39;LOAD_GLOBAL&#39;, &#39;b&#39;)]</span></code></pre>


**示例 9-6 · f2 从局部槽读取并写入**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; [(op.opname, op.argval) for op in get_instructions(f2) if op.argval == &#39;b&#39;]</span>
<span class="terminal-output">[(&#39;LOAD_FAST&#39;, &#39;b&#39;), (&#39;STORE_FAST&#39;, &#39;b&#39;)]</span></code></pre>


`LOAD_GLOBAL` 与 `LOAD_FAST` 显示对同名变量采用两种访问方式。`STORE_FAST` 对应后面的局部赋值。用原书的 `from dis import dis`、`dis(f1)` 和 `dis(f2)` 可看到完整指令。两个函数都先加载 `print` 和局部参数 `a`，调用并丢弃返回值。接下来它们用不同的指令读取 `b`，`f2` 的局部写入排在这次读取之后。这里的 `LOAD` 和 `POP` 涉及当前帧中传递临时值的操作数栈。多层函数调用形成的调用栈见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-42dd33574b-1/">调用栈与帧</a>。[Python 标准库 · dis](https://docs.python.org/3.10/library/dis.html)


<details class="fluent-callout" data-kind="example"><summary>展开原书的完整反汇编</summary>

以下偏移是原书的 CPython 输出。上面的交互用当前版本的 `get_instructions()` 检查相同的作用域判定。


<pre class="fluent-terminal"><code><span class="terminal-output">&gt;&gt;&gt; dis(f1)</span>
<span class="terminal-output"> 2           0 LOAD_GLOBAL     0 (print)</span>
<span class="terminal-output">             3 LOAD_FAST       0 (a)</span>
<span class="terminal-output">             6 CALL_FUNCTION   1 (1 positional, 0 keyword pair)</span>
<span class="terminal-output">             9 POP_TOP</span>
<span class="terminal-output"></span>
<span class="terminal-output"> 3          10 LOAD_GLOBAL     0 (print)</span>
<span class="terminal-output">            13 LOAD_GLOBAL     1 (b)</span>
<span class="terminal-output">            16 CALL_FUNCTION   1 (1 positional, 0 keyword pair)</span>
<span class="terminal-output">            19 POP_TOP</span>
<span class="terminal-output">            20 LOAD_CONST      0 (None)</span>
<span class="terminal-output">            23 RETURN_VALUE</span>
<span class="terminal-output">&gt;&gt;&gt; dis(f2)</span>
<span class="terminal-output"> 2           0 LOAD_GLOBAL     0 (print)</span>
<span class="terminal-output">             3 LOAD_FAST       0 (a)</span>
<span class="terminal-output">             6 CALL_FUNCTION   1 (1 positional, 0 keyword pair)</span>
<span class="terminal-output">             9 POP_TOP</span>
<span class="terminal-output"></span>
<span class="terminal-output"> 3          10 LOAD_GLOBAL     0 (print)</span>
<span class="terminal-output">            13 LOAD_FAST       1 (b)</span>
<span class="terminal-output">            16 CALL_FUNCTION   1 (1 positional, 0 keyword pair)</span>
<span class="terminal-output">            19 POP_TOP</span>
<span class="terminal-output"></span>
<span class="terminal-output"> 4          20 LOAD_CONST      1 (9)</span>
<span class="terminal-output">            23 STORE_FAST      1 (b)</span>
<span class="terminal-output">            26 LOAD_CONST      0 (None)</span>
<span class="terminal-output">            29 RETURN_VALUE</span></code></pre>


</details>


也可以在运行代码前检查编译器是否把 `b` 归为局部名字。<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b752251b41-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E4%BB%8E%E7%AC%A6%E5%8F%B7%E8%A1%A8%E6%8E%92%E6%9F%A5%E5%B1%80%E9%83%A8%E5%8F%98%E9%87%8F%E9%94%99%E8%AF%AF">符号表实操</a>对照了一个自由变量与一个尚未绑定的局部变量。

## 闭包变量、nonlocal 与名称查找

### 闭包

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b752251b41-1/">概念 · 闭包单元与 nonlocal</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-42dd33574b-1/">先修 · 调用栈与帧</a>

作者指出，匿名函数和闭包很容易被一起学到。匿名函数让人更常写嵌套函数，而嵌套函数正是外层绑定派上用场的地方。`lambda` 和 `def` 都能创建闭包，是否捕获外层变量取决于函数体是否引用它。比如计算一种商品历来每日收盘价的平均值，每天追加一个价格，`avg` 要把它记入过去的所有值，再求累计平均。下面分别用类和函数构造一个可持续调用的 `avg`。

**示例 9-7 · average_oo.py，用类维护累计平均值**

```python
class Averager():

      def __init__(self):
          self.series = []

      def __call__(self, new_value):
          self.series.append(new_value)
          total = sum(self.series)
          return total / len(self.series)
```

`Averager()` 返回可调用实例。它把历史记录放在 `self.series` 中。执行上面的类定义，再在同一会话中逐个传入样本。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; avg = Averager()</span>
<span class="terminal-input">&gt;&gt;&gt; avg(10)</span>
<span class="terminal-output">10.0</span>
<span class="terminal-input">&gt;&gt;&gt; avg(11)</span>
<span class="terminal-output">10.5</span>
<span class="terminal-input">&gt;&gt;&gt; avg(12)</span>
<span class="terminal-output">11.0</span></code></pre>


**示例 9-8 · average.py，用高阶函数维护累计平均值**

```python
def make_averager():
    series = []

    def averager(new_value):
        series.append(new_value)
        total = sum(series)
        return total / len(series)

    return averager
```

**示例 9-9 · 调用 make_averager 返回的函数**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; avg = make_averager()</span>
<span class="terminal-input">&gt;&gt;&gt; avg(10)</span>
<span class="terminal-output">10.0</span>
<span class="terminal-input">&gt;&gt;&gt; avg(11)</span>
<span class="terminal-output">10.5</span>
<span class="terminal-input">&gt;&gt;&gt; avg(15)</span>
<span class="terminal-output">12.0</span></code></pre>


两种实现都在调用 `avg(n)` 时追加样本并返回新平均值。类实现把历史放进实例属性；函数实现里 `series` 是 `make_averager` 的局部名字，也是内部 `averager` 的自由变量。外层调用早已返回，内层函数仍能通过保存下来的单元格访问该绑定。

<img src="/images/fluent-python/9a8ae0435dcbf385.webp" alt="图9-1 闭包与自由变量">

*图 9-1 · 返回的 `avg` 持有 `series` 对应的闭包单元，单元持有列表引用。图中列表对应依次加入 10、11、12 的独立演示。*

代码对象的 `co_varnames` 记录局部变量名，`co_freevars` 记录自由变量名。

**示例 9-10 · 查看局部变量名和自由变量名**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; avg.__code__.co_varnames</span>
<span class="terminal-output">(&#39;new_value&#39;, &#39;total&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; avg.__code__.co_freevars</span>
<span class="terminal-output">(&#39;series&#39;,)</span></code></pre>


有自由变量需要从外层函数捕获时，函数的 `__closure__` 是闭包单元的元组，按位置与 `co_freevars` 对应。`cell_contents` 返回相应单元当前持有的对象。没有捕获这类变量时，`__closure__` 为 `None`。读取模块全局变量不需要闭包单元。

**示例 9-11 · 查看闭包单元及其内容**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; avg.__code__.co_freevars</span>
<span class="terminal-output">(&#39;series&#39;,)</span>
<span class="terminal-input">&gt;&gt;&gt; avg.__closure__</span>
<span class="terminal-output">(&lt;cell at 0x...: list object at 0x...&gt;,)</span>
<span class="terminal-input">&gt;&gt;&gt; avg.__closure__[0].cell_contents</span>
<span class="terminal-output">[10, 11, 15]</span></code></pre>


这里沿用示例 9-9 输入的 10、11、15。示例 9-11 的输出列为 10、11、12，与示例 9-9 的输入不一致。闭包跨越外层函数调用的结束，仍能访问相应的绑定。对同一个 `avg` 多次调用都会使用同一份历史，再执行一次 `make_averager()` 才会得到另一份历史。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 在循环里创建回调</strong>

一个函数中的 `for` 循环会反复更新同一个循环变量。循环里创建的几个回调如果都捕获这个变量，就会共享一个闭包单元。等循环结束才调用，各回调会读到最后一次绑定的值。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b752251b41-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E7%BB%99%E4%B8%8D%E5%90%8C%E9%98%9F%E5%88%97%E7%94%9F%E6%88%90%E5%9B%9E%E8%B0%83">队列回调练习</a>，用单元的身份和实际调用结果验证，再用函数工厂为每个回调建立独立的绑定。

</aside>


### nonlocal 声明

只维护数量和累计和就能计算平均值，本来无需保存全部历史。下面的第一次尝试会失败。

**示例 9-12 · 不保存历史的失败版本**

```python
def make_averager():
    count = 0
    total = 0

    def averager(new_value):
        count += 1
        total += new_value
        return total / count

    return averager
```

`count += 1` 包括读取和写回。没有声明 `nonlocal` 时，写回使 `count` 成为局部名字，读取时却还没值，因而抛出 `UnboundLocalError`。对 `total` 也是如此。前面的 `series.append()` 修改列表对象，未给 `series` 这个名字赋值，所以可以继续使用外层绑定。即使一个可变对象的 `+=` 会原地修改对象，增强赋值语句仍含对名字的写回。

执行示例 9-12 的定义后，工厂本身能正常返回。错误在调用它返回的 `avg` 时才发生。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; avg = make_averager()</span>
<span class="terminal-input">&gt;&gt;&gt; avg(10)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">UnboundLocalError: local variable &#39;count&#39; referenced before assignment</span></code></pre>


Python 3 引入的 `nonlocal` 表示读写最近的某个外层函数中已存在的绑定。

**示例 9-13 · 用 nonlocal 保存数量和累计值**

```python
def make_averager():
    count = 0
    total = 0

    def averager(new_value):
        nonlocal count, total
        count += 1
        total += new_value
        return total / count

    return averager
```

这个实现每次只更新累计值和计数。与按次遍历完整历史的版本相比，它只保留固定数量的状态，并省去每次重新求和。 [PEP 3104](https://peps.python.org/pep-3104/)

### 变量查找逻辑

编译普通函数时，编译器先判断函数中出现的 `x` 属于哪个作用域。原书在审阅者 Leonardo Rochael 的建议下把规则归纳如下。

1. 声明 `global x` 时，对 `x` 的写入发生于当前函数所属模块，读取也优先查该模块。若模块缺少这个名字，再查内置名字空间。
2. 声明 `nonlocal x` 时，读写最近一个有 `x` 绑定的词法包围函数。若找不到这个绑定，编译时会报 `SyntaxError`。
3. 若 `x` 是形参，或在本函数体内有绑定操作，就按局部变量处理。执行到读取时如果尚未有值，会报 `UnboundLocalError`。
4. 其余只读取的名字依次考虑词法包围函数、模块全局和内置名字空间。

这几层常简称为 LEGB，依次是 Local、Enclosing、Global、Builtins。全局名字空间按模块分开。[Python 语言参考 · 名字绑定与解析](https://docs.python.org/3.10/reference/executionmodel.html#naming-and-binding)

## 实现装饰器与标准库工具

### 实现简单的装饰器

示例 9-14 用 `time.perf_counter()` 取两个时点之差，并打印调用实参与返回值。

**示例 9-14 · clockdeco0.py，最简单的计时包装器**

```python
import time


def clock(func):
    def clocked(*args):
        t0 = time.perf_counter()
        result = func(*args)
        elapsed = time.perf_counter() - t0
        name = func.__name__
        arg_str = ', '.join(repr(arg) for arg in args)
        print(f'[{elapsed:0.8f}s] {name}({arg_str}) -> {result!r}')
        return result
    return clocked
```

`clocked` 捕获原函数 `func`，从而能在外层 `clock` 返回以后再调用它。包装函数接收任意数量的位置实参，将它们传给原函数，再返回原始结果。

**示例 9-15 · clockdeco_demo.py，用计时装饰器包装休眠和阶乘**

```python
import time
from clockdeco0 import clock

@clock
def snooze(seconds):
    time.sleep(seconds)

@clock
def factorial(n):
    return 1 if n < 2 else n*factorial(n-1)

if __name__ == '__main__':
    print('*' * 40, 'Calling snooze(.123)')
    snooze(.123)
    print('*' * 40, 'Calling factorial(6)')
    print('6! =', factorial(6))
```

调用 `factorial(6)` 时，六层递归调用依次返回，从最深的一层开始打印。每一层递归体都按模块中的当前 `factorial` 名字查找，因而每次都会经过包装器。以下耗时取自原书，实际运行时会变化。


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 clockdeco_demo.py</span>
<span class="terminal-output">**************************************** Calling snooze(.123)</span>
<span class="terminal-output">[0.12363791s] snooze(0.123) -&gt; None</span>
<span class="terminal-output">**************************************** Calling factorial(6)</span>
<span class="terminal-output">[0.00000095s] factorial(1) -&gt; 1</span>
<span class="terminal-output">[0.00002408s] factorial(2) -&gt; 2</span>
<span class="terminal-output">[0.00003934s] factorial(3) -&gt; 6</span>
<span class="terminal-output">[0.00005221s] factorial(4) -&gt; 24</span>
<span class="terminal-output">[0.00006390s] factorial(5) -&gt; 120</span>
<span class="terminal-output">[0.00008297s] factorial(6) -&gt; 720</span>
<span class="terminal-output">6! = 720</span></code></pre>


#### 它是怎样工作的

可以把定义理解为 `factorial = clock(factorial)`。最初的包装器中，`factorial.__name__` 读到 `'clocked'`。每次调用先记录开始时刻，再调用原函数，随后计算耗时、格式化日志、返回结果。原函数若抛异常，执行会在调用行中断，此版不会打印日志。如果需要失败也记录耗时，可以在包装器里使用合适的 `try/finally`。

将示例 9-14 和 9-15 分别保存为 `clockdeco0.py` 和 `clockdeco_demo.py`。导入演示模块后，可以从名字和闭包单元两处检查实际绑定。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import clockdeco_demo</span>
<span class="terminal-input">&gt;&gt;&gt; clockdeco_demo.factorial.__name__</span>
<span class="terminal-output">&#39;clocked&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; from clockdeco_demo import factorial</span>
<span class="terminal-input">&gt;&gt;&gt; factorial.__code__.co_freevars</span>
<span class="terminal-output">(&#39;func&#39;,)</span>
<span class="terminal-input">&gt;&gt;&gt; factorial.__closure__[0].cell_contents.__name__</span>
<span class="terminal-output">&#39;factorial&#39;</span></code></pre>


模块的 `factorial` 指向包装器 `clocked`。包装器通过闭包单元里的 `func` 调用原函数。原函数内的递归表达式 `factorial(n-1)` 从模块重新查找名字，因此每一层都会再次经过 `clocked`。

这版还遗漏了关键字实参转发，以及原函数的 `__name__`、`__doc__` 等元信息。改进版转发两类实参，并让 `functools.wraps` 更新包装函数与设置 `__wrapped__`，便于内省工具追踪。

**示例 9-16 · clockdeco.py，改进的计时装饰器**

```python
import time
import functools


def clock(func):
    @functools.wraps(func)
    def clocked(*args, **kwargs):
        t0 = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = time.perf_counter() - t0
        name = func.__name__
        arg_lst = [repr(arg) for arg in args]
        arg_lst.extend(f'{k}={v!r}' for k, v in kwargs.items())
        arg_str = ', '.join(arg_lst)
        print(f'[{elapsed:0.8f}s] {name}({arg_str}) -> {result!r}')
        return result
    return clocked
```


<aside class="fluent-callout" data-kind="tip"><strong>工程中的计时日志</strong>

原书为展示效果打印实参和返回值。业务代码可只记录函数名与耗时，避免记录个人数据或凭据。同步包装器测的是它包住的同步调用，协程或生成器的实际执行发生在进一步驱动时。

到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3367185111-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E8%AE%B0%E5%BD%95%E5%A4%B1%E8%B4%A5%E8%80%97%E6%97%B6%E5%B9%B6%E4%BF%9D%E7%95%99%E5%8E%9F%E5%BC%82%E5%B8%B8">工单计时练习</a>，用可控的时钟分别验证成功和失败的耗时。先预测失败路径的记录，再检查调用方收到的异常对象。

</aside>



<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 在写审计日志前检查参数</strong>

`@wraps` 设置 `__wrapped__`，`inspect.signature()` 默认沿这条链接查看原函数的签名。示例 9-16 的包装器实际仍以 `*args, **kwargs` 接收实参。对于遗漏必填参数的调用，包装器能先进入自己的函数体，等到调用原函数时才触发参数绑定错误。

到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3367185111-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E5%9C%A8%E5%89%AF%E4%BD%9C%E7%94%A8%E5%89%8D%E9%AA%8C%E8%AF%81%E8%B0%83%E7%94%A8%E7%AD%BE%E5%90%8D">签名与审计练习</a>，用 `Signature.bind()` 把检查放到写审计记录之前，并用事件顺序验证。[Python 文档 · Signature.bind](https://docs.python.org/3.10/library/inspect.html#inspect.Signature.bind)

</aside>


这种为原调用增加职责的写法能与设计模式作类比，作者在章末进一步区分两者。

### 标准库中的装饰器

`property`、`classmethod`、`staticmethod` 都适合装饰方法，分别在后面的属性验证和方法类型章节讨论。已经见过的 `functools.wraps` 用来构建行为良好的包装器。现在看同属 `functools` 的 `cache`、`lru_cache` 和 `singledispatch`。

#### 用 functools.cache 记忆化

记忆化（memoization）把先前调用的结果保存起来，再次用匹配的实参调用时直接复用结果。原书脚注特意提醒，术语是 `memoization`，与普通的 `memorization` 拼法不同。 `functools.cache` 从 Python 3.9 起提供无界缓存，等价于 `lru_cache(maxsize=None)`。Python 3.8 可以用不带括号的 `@lru_cache` 取得一个有默认容量上限的缓存，更早版本可写 `@lru_cache()`。需要严格保持无界行为时，可以显式给出 `maxsize=None`。

**示例 9-17 · 用直接递归计算 Fibonacci 数**

```python
from clockdeco import clock


@clock
def fibonacci(n):
    if n < 2:
        return n
    return fibonacci(n - 2) + fibonacci(n - 1)


if __name__ == '__main__':
    print(fibonacci(6))
```

运行时，除末尾的数值 8，其余输出均来自 `clock`。以 `fibonacci(6)` 为例，参数为 1 的子调用发生八次，参数为 2 的子调用发生五次。大量工作是重复计算。

下面保留原书记载的运行输出。耗时会随设备和运行条件变化，可用调用顺序和次数对照本机结果。


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 fibo_demo.py</span>
<span class="terminal-output">[0.00000042s] fibonacci(0) -&gt; 0</span>
<span class="terminal-output">[0.00000049s] fibonacci(1) -&gt; 1</span>
<span class="terminal-output">[0.00006115s] fibonacci(2) -&gt; 1</span>
<span class="terminal-output">[0.00000031s] fibonacci(1) -&gt; 1</span>
<span class="terminal-output">[0.00000035s] fibonacci(0) -&gt; 0</span>
<span class="terminal-output">[0.00000030s] fibonacci(1) -&gt; 1</span>
<span class="terminal-output">[0.00001084s] fibonacci(2) -&gt; 1</span>
<span class="terminal-output">[0.00002074s] fibonacci(3) -&gt; 2</span>
<span class="terminal-output">[0.00009189s] fibonacci(4) -&gt; 3</span>
<span class="terminal-output">[0.00000029s] fibonacci(1) -&gt; 1</span>
<span class="terminal-output">[0.00000027s] fibonacci(0) -&gt; 0</span>
<span class="terminal-output">[0.00000029s] fibonacci(1) -&gt; 1</span>
<span class="terminal-output">[0.00000959s] fibonacci(2) -&gt; 1</span>
<span class="terminal-output">[0.00001905s] fibonacci(3) -&gt; 2</span>
<span class="terminal-output">[0.00000026s] fibonacci(0) -&gt; 0</span>
<span class="terminal-output">[0.00000029s] fibonacci(1) -&gt; 1</span>
<span class="terminal-output">[0.00000997s] fibonacci(2) -&gt; 1</span>
<span class="terminal-output">[0.00000028s] fibonacci(1) -&gt; 1</span>
<span class="terminal-output">[0.00000030s] fibonacci(0) -&gt; 0</span>
<span class="terminal-output">[0.00000031s] fibonacci(1) -&gt; 1</span>
<span class="terminal-output">[0.00001019s] fibonacci(2) -&gt; 1</span>
<span class="terminal-output">[0.00001967s] fibonacci(3) -&gt; 2</span>
<span class="terminal-output">[0.00003876s] fibonacci(4) -&gt; 3</span>
<span class="terminal-output">[0.00006670s] fibonacci(5) -&gt; 5</span>
<span class="terminal-output">[0.00016852s] fibonacci(6) -&gt; 8</span>
<span class="terminal-output">8</span></code></pre>


**示例 9-18 · 添加缓存**

```python
import functools

from clockdeco import clock


@functools.cache
@clock
def fibonacci(n):
    if n < 2:
        return n
    return fibonacci(n - 2) + fibonacci(n - 1)


if __name__ == '__main__':
    print(fibonacci(6))
```

`@clock` 首先应用到原函数，`@functools.cache` 再包住那个包装器。在无并发的冷缓存演示里，每个 0 至 6 的参数只进入计时层一次，最终值仍是 8。命中外层缓存时直接返回，不会执行计时层。


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 fibo_demo_lru.py</span>
<span class="terminal-output">[0.00000043s] fibonacci(0) -&gt; 0</span>
<span class="terminal-output">[0.00000054s] fibonacci(1) -&gt; 1</span>
<span class="terminal-output">[0.00006179s] fibonacci(2) -&gt; 1</span>
<span class="terminal-output">[0.00000070s] fibonacci(3) -&gt; 2</span>
<span class="terminal-output">[0.00007366s] fibonacci(4) -&gt; 3</span>
<span class="terminal-output">[0.00000057s] fibonacci(5) -&gt; 5</span>
<span class="terminal-output">[0.00008479s] fibonacci(6) -&gt; 8</span>
<span class="terminal-output">8</span></code></pre>



<aside class="fluent-callout" data-kind="note"><strong>两个装饰器的顺序</strong>

`@alpha` 写在 `@beta` 上面时，应用关系可读作 `my_fn = alpha(beta(my_fn))`。两条装饰器表达式按书写顺序求值，得到的装饰器从下往上应用。应用顺序与以后调用时从哪一层进入是不同的问题。

</aside>


原书的 Intel Core i7 笔记本实验中，缓存版本计算 `fibonacci(30)` 的 31 次实际计算共用约 0.00017 秒。未缓存版本约用 12.09 秒，发生 2,692,537 次调用，其中 832,040 次计算参数 1。这些是原书记录；本章实操检查运行结果和调用次数。

缓存键会使用位置与关键字实参，因而这些值须可哈希。作者举例说，记忆化还可用于减少重复调用远程 API。短时间运行的命令行脚本更适合采用无界缓存，长期运行的进程宜用适当的 `maxsize` 限制条目数。若不同参数组合过多，无界缓存可能耗尽可用内存。缓存会持有实参和返回结果的引用；远程数据或配置发生变化时，还需要按业务规则处理旧结果。 [Python 标准库 · cache](https://docs.python.org/3.10/library/functools.html#functools.cache)

#### 使用 lru_cache

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-521e772574-1/">概念 · 缓存与单分派的工程边界</a>

LRU 是“最近最少使用”。有新结果要插入且容量用满时，先逐出最久未使用的条目。默认最多 128 项，限制的是条目数。`@lru_cache`（3.8 起）和 `@lru_cache()` 均可用默认参数。带参数可以写 `@lru_cache(maxsize=2**20, typed=True)`。

```python
from functools import lru_cache


@lru_cache
def costly_function(a, b):
    ...


@lru_cache()
def costly_function(a, b):
    ...


@lru_cache(maxsize=2**20, typed=True)
def costly_function(a, b):
    ...
```

这是同一函数的三种声明写法，练习时任选一种。原书建议容量取 2 的幂。标准库 API 支持其他非负整数，容量可以根据条目大小和访问规律来定。

- `maxsize=128` 控制容量。用 `None` 关闭逐出，得到无界缓存。省去维护访问顺序的开销后，它可以更快，但不会自动丢弃旧条目。
- `typed=True` 按直接实参类型区分缓存项。`typed=False` 可能共享某些相等但类型不同的实参键，有些类型仍会分开，不能假定 `f(1)` 与 `f(1.0)` 一定命中同一项。
- `cache_info()` 可看命中、未命中、容量与当前条目数，`cache_clear()` 可清空。

并发时缓存内部状态仍保持一致，但首个调用完成前，另一线程可能执行同一计算。缓存能减少重复工作，不提供单次执行的业务保证。这也是不应用它屏蔽副作用的原因。 [Python 标准库 · lru_cache](https://docs.python.org/3.10/library/functools.html#functools.lru_cache)

#### 单分派泛函数

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-521e772574-1/">概念 · 缓存与单分派的工程边界</a>

设想做 Web 调试工具，把不同的 Python 对象格式化成 HTML。先写一个适用于任意 Python 类型的版本。

```python
import html

def htmlize(obj):
    content = html.escape(repr(obj))
    return f'<pre>{content}</pre>'
```

接着考虑每种类型需要的专门格式。字符串使用 `<p>` 段落，并在换行前加 `<br/>`。整数同时显示十进制和十六进制，布尔值另作处理。列表渲染为 HTML 列表，每项按自身类型格式化。浮点数及 `Decimal` 则额外显示一个近似分数。

**示例 9-19 · htmlize() 对不同类型生成不同的 HTML**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; htmlize(&#123;1, 2, 3&#125;)</span>
<span class="terminal-output">&#39;&lt;pre&gt;&#123;1, 2, 3&#125;&lt;/pre&gt;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; htmlize(abs)</span>
<span class="terminal-output">&#39;&lt;pre&gt;&amp;lt;built-in function abs&amp;gt;&lt;/pre&gt;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; htmlize(&#39;Heimlich &amp; Co.\n- a game&#39;)</span>
<span class="terminal-output">&#39;&lt;p&gt;Heimlich &amp;amp; Co.&lt;br/&gt;\n- a game&lt;/p&gt;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; htmlize(42)</span>
<span class="terminal-output">&#39;&lt;pre&gt;42 (0x2a)&lt;/pre&gt;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; print(htmlize([&#39;alpha&#39;, 66, &#123;3, 2, 1&#125;]))</span>
<span class="terminal-output">&lt;ul&gt;</span>
<span class="terminal-output">&lt;li&gt;&lt;p&gt;alpha&lt;/p&gt;&lt;/li&gt;</span>
<span class="terminal-output">&lt;li&gt;&lt;pre&gt;66 (0x42)&lt;/pre&gt;&lt;/li&gt;</span>
<span class="terminal-output">&lt;li&gt;&lt;pre&gt;&#123;1, 2, 3&#125;&lt;/pre&gt;&lt;/li&gt;</span>
<span class="terminal-output">&lt;/ul&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; htmlize(True)</span>
<span class="terminal-output">&#39;&lt;pre&gt;True&lt;/pre&gt;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; htmlize(fractions.Fraction(2, 3))</span>
<span class="terminal-output">&#39;&lt;pre&gt;2/3&lt;/pre&gt;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; htmlize(2/3)</span>
<span class="terminal-output">&#39;&lt;pre&gt;0.6666666666666666 (2/3)&lt;/pre&gt;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; htmlize(decimal.Decimal(&#39;0.02380952&#39;))</span>
<span class="terminal-output">&#39;&lt;pre&gt;0.02380952 (1/42)&lt;/pre&gt;&#39;</span></code></pre>


在这组输出中，`object` 的实现是兜底，`bool` 即使是整数的子类型也能用单独实现。`Fraction` 显示为分数。递归处理序列时，内层元素仍各自分派。要运行此段交互命令，先载入下例的实现。

##### singledispatch 函数

Python 不会像 Java 那样按同名方法的多个签名选择实现。也可以写一条 `if/elif` 或 `match/case` 分支链，把调用转给 `htmlize_str`、`htmlize_int` 等函数。这样一来，模块使用者无法自行扩展，分派函数还会越写越长，并与每个专用实现紧密耦合。 `@singledispatch` 将普通函数变成泛函数入口，通过第一个位置实参的运行时类型在多个实现之间选择。因此称为**单分派**；若依赖多个参数的类型选择，则是多分派。其他模块也可以添加新的实现。 [PEP 443](https://peps.python.org/pep-0443/)

**示例 9-20 · 用 htmlize.register 登记各类实现**

```python
from functools import singledispatch
from collections import abc
import fractions
import decimal
import html
import numbers

@singledispatch
def htmlize(obj: object) -> str:
    content = html.escape(repr(obj))
    return f'<pre>{content}</pre>'

@htmlize.register
def _(text: str) -> str:
    content = html.escape(text).replace('\n', '<br/>\n')
    return f'<p>{content}</p>'

@htmlize.register
def _(seq: abc.Sequence) -> str:
    inner = '</li>\n<li>'.join(htmlize(item) for item in seq)
    return '<ul>\n<li>' + inner + '</li>\n</ul>'

@htmlize.register
def _(n: numbers.Integral) -> str:
    return f'<pre>{n} (0x{n:x})</pre>'

@htmlize.register
def _(n: bool) -> str:
    return f'<pre>{n}</pre>'

@htmlize.register(fractions.Fraction)
def _(x) -> str:
    frac = fractions.Fraction(x)
    return f'<pre>{frac.numerator}/{frac.denominator}</pre>'

@htmlize.register(decimal.Decimal)
@htmlize.register(float)
def _(x) -> str:
    frac = fractions.Fraction(x).limit_denominator()
    return f'<pre>{x} ({frac.numerator}/{frac.denominator})</pre>'
```

`@singledispatch` 提供默认实现，随后每个 `@htmlize.register` 登记一种类型。检查的是所注册的类型，函数名 `_` 不参与查找。3.4 起可显式写 `register(SomeType)`，3.7 起可从首形参标注读取。 `register` 返回收到的未包装函数，所以可以把多条注册叠在同一实现上，或独立测试该实现。原书的 Python 3.10 示例将 `Decimal` 和 `float` 分两次注册。

有适当的抽象基类时可登记抽象接口，例如 `numbers.Integral` 或 `collections.abc.Sequence`。这可以覆盖实际子类及适用的虚拟子类。而 `bool` 虽然也是 `numbers.Integral` 的子类型，却会找到更具体的匹配。源码中的注册顺序不影响这项选择。原书脚注 6 提到，Mypy 0.770 会报告多个函数同用 `_` 这个名字。若考虑第 8 章的 `Protocol`，静态结构兼容本身不构成运行时分派依据，必须满足运行时的子类检查条件。模块化扩展使处理器可以放在掌握具体类型的模块里。该模块得先执行，登记才会生效。 [Python 标准库 · singledispatch](https://docs.python.org/3.10/library/functools.html#functools.singledispatch)

原书脚注指出，数字抽象基类依然可以用于这里的运行时判断，例如 NumPy 提供多种与机器表示相关的整数和浮点类型，分派时可以借助相应的数值抽象基类。作者当时用 `_` 作为多份实现的名字，以强调这些名字与分派无关，也记录了 Mypy 0.770 会针对重复定义给出诊断。单分派的设计理由见 PEP 443，标注注册是之后增加的，标准库文档有对应示例。[PEP 443](https://peps.python.org/pep-0443/) · [Python 标准库 · singledispatch](https://docs.python.org/3.10/library/functools.html#functools.singledispatch)


<aside class="fluent-callout" data-kind="note"><strong>版本补充 · 何时可以用联合标注注册</strong>

原书脚注记录，Python 3.10 中用 `Union` 注册会抛出 `TypeError`。Python 3.11 起，`register` 支持以 `float | decimal.Decimal` 或等价的 `typing.Union` 标注一次登记两个类型。要兼容 3.10，可以沿用上例的两行 `@htmlize.register(...)`。维护时可用 `htmlize.dispatch(float)` 和 `htmlize.dispatch(decimal.Decimal)` 检查实际选中了哪个函数。 [Python 3.11 标准库 · singledispatch](https://docs.python.org/3.11/library/functools.html#functools.singledispatch)

</aside>



<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 注册新实现后仍返回旧结果</strong>

外层结果缓存命中时，调用会在进入单分派之前返回。即使 `dispatch(T)` 已经选中新实现，相同实参仍可能拿到此前存下的结果。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-521e772574-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E6%96%B0%E5%A4%84%E7%90%86%E5%99%A8%E5%B7%B2%E6%B3%A8%E5%86%8C%EF%BC%8C%E7%BB%93%E6%9E%9C%E4%B8%BA%E4%BB%80%E4%B9%88%E8%BF%98%E6%97%A7">工单格式热更新练习</a>，分别检查处理器选择和入口返回值。

</aside>


## 带参数装饰器的调用层次

### 带参数的装饰器

装饰表达式必须先得到一个接收原函数的可调用对象。若还想指定设置值，可增加一层工厂：调用工厂取得装饰器，再用装饰器接收目标函数。先复习简版的注册装饰器。

**示例 9-21 · 精简的 registration.py**

```python
registry = []

def register(func):
    print(f'running register({func})')
    registry.append(func)
    return func

@register
def f1():
    print('running f1()')

print('running main()')
print('registry ->', registry)
f1()
```

#### 带参数的注册装饰器

通过 `active=False` 可以停用注册。工厂返回的 `decorate` 从闭包读取 `active`。这里将注册表改成集合，方便增加、移除和查重。

**示例 9-22 · registration_param.py，注册工厂**

```python
registry = set()

def register(active=True):
    def decorate(func):
        print('running register'
              f'(active={active})->decorate({func})')
        if active:
            registry.add(func)
        else:
            registry.discard(func)

        return func
    return decorate

@register(active=False)
def f1():
    print('running f1()')

@register()
def f2():
    print('running f2()')

def f3():
    print('running f3()')
```

`@register(active=False)` 调用工厂后将 `decorate` 用于 `f1`。 `@register()` 使用默认设置，`f2` 进入集合；`f3` 没经过装饰。由于 `register` 是工厂，默认参数同样需要写括号。显式调用时，`register()(f3)` 添加函数，而 `register(active=False)(f2)` 将它从集合移除。

将示例保存为 `registration_param.py`。原书在进入示例 9-23 前先观察整模块导入时的登记结果。以下会话从一个新的 Python 进程开始，`registry` 的花括号表示集合。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import registration_param</span>
<span class="terminal-output">running register(active=False)-&gt;decorate(&lt;function f1 at 0x...&gt;)</span>
<span class="terminal-output">running register(active=True)-&gt;decorate(&lt;function f2 at 0x...&gt;)</span>
<span class="terminal-input">&gt;&gt;&gt; registration_param.registry</span>
<span class="terminal-output">&#123;&lt;function f2 at 0x...&gt;&#125;</span></code></pre>


试运行下一个示例时也从新的 Python 进程开始，使首次导入日志再次出现。

**示例 9-23 · 使用带参数的注册模块**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from registration_param import *</span>
<span class="terminal-output">running register(active=False)-&gt;decorate(&lt;function f1 at 0x...&gt;)</span>
<span class="terminal-output">running register(active=True)-&gt;decorate(&lt;function f2 at 0x...&gt;)</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(func.__name__ for func in registry)</span>
<span class="terminal-output">[&#39;f2&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; register()(f3)</span>
<span class="terminal-output">running register(active=True)-&gt;decorate(&lt;function f3 at 0x...&gt;)</span>
<span class="terminal-output">&lt;function f3 at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(func.__name__ for func in registry)</span>
<span class="terminal-output">[&#39;f2&#39;, &#39;f3&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; register(active=False)(f2)</span>
<span class="terminal-output">running register(active=False)-&gt;decorate(&lt;function f2 at 0x...&gt;)</span>
<span class="terminal-output">&lt;function f2 at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(func.__name__ for func in registry)</span>
<span class="terminal-output">[&#39;f3&#39;]</span></code></pre>


#### 带参数的计时装饰器

为计时日志加入格式参数后，会多出一个内层函数。为便于看清结构，原书沿用第一个计时器的参数和转发方式。

**示例 9-24 · clockdeco_param.py，带格式参数的计时装饰器**

```python
import time

DEFAULT_FMT = '[{elapsed:0.8f}s] {name}({args}) -> {result}'

def clock(fmt=DEFAULT_FMT):
    def decorate(func):
        def clocked(*_args):
            t0 = time.perf_counter()
            _result = func(*_args)
            elapsed = time.perf_counter() - t0
            name = func.__name__
            args = ', '.join(repr(arg) for arg in _args)
            result = repr(_result)
            print(fmt.format(**locals()))
            return _result
        return clocked
    return decorate

if __name__ == '__main__':

    @clock()
    def snooze(seconds):
        time.sleep(seconds)

    for i in range(3):
        snooze(.123)
```

`clock(fmt)` 把配置保留下来并返回 `decorate`，后者接收 `func` 后返回真正处理调用的 `clocked`。 `_result` 是原始结果，`result` 是打印用的表示。 `_args` 是实参元组，`args` 是打印用字符串。`fmt.format(**locals())` 使模板可从局部变量读取字段。审阅者 Miroslav Šedivý 指出，这种动态读取有时会让 linter 以为若干变量没被使用。作者可以把每个局部变量显式写成同名的关键字实参，例如 `elapsed=elapsed`，但认为这里更适合用 `locals()`。他把这个例子用来说明，使用静态检查工具时也要知道哪些提示可以有理由地忽略。

直接运行脚本时，未给 `clock()` 传格式，工厂使用默认模板。下两个脚本展示自定义格式。


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 clockdeco_param.py</span>
<span class="terminal-output">[0.12412500s] snooze(0.123) -&gt; None</span>
<span class="terminal-output">[0.12411904s] snooze(0.123) -&gt; None</span>
<span class="terminal-output">[0.12410498s] snooze(0.123) -&gt; None</span></code></pre>


**示例 9-25 · clockdeco_param_demo1.py，仅打印函数名和秒数**

```python
import time
from clockdeco_param import clock

@clock('{name}: {elapsed}s')
def snooze(seconds):
    time.sleep(seconds)

for i in range(3):
    snooze(.123)
```

原书的运行记录如下。


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 clockdeco_param_demo1.py</span>
<span class="terminal-output">snooze: 0.12414693832397461s</span>
<span class="terminal-output">snooze: 0.1241159439086914s</span>
<span class="terminal-output">snooze: 0.12412118911743164s</span></code></pre>


**示例 9-26 · clockdeco_param_demo2.py，记录实参并限制小数位**

```python
import time
from clockdeco_param import clock

@clock('{name}({args}) dt={elapsed:0.3f}s')
def snooze(seconds):
    time.sleep(seconds)

for i in range(3):
    snooze(.123)
```


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 clockdeco_param_demo2.py</span>
<span class="terminal-output">snooze(0.123) dt=0.124s</span>
<span class="terminal-output">snooze(0.123) dt=0.124s</span>
<span class="terminal-output">snooze(0.123) dt=0.124s</span></code></pre>


以上是原书记录的耗时。第一版的审阅者 Lennart Regebro 偏好用实现了 `__call__` 的类编写装饰器。作者也赞成在复杂情形采用这种写法，而教学上先用嵌套函数更容易看清原理。

#### 基于类的计时装饰器

类的构造步骤保存配置，实例的 `__call__` 接收要装饰的函数，再交出包装器。

**示例 9-27 · clockdeco_cls.py，用类实现计时装饰器**

```python
import time

DEFAULT_FMT = '[{elapsed:0.8f}s] {name}({args}) -> {result}'

class clock:

    def __init__(self, fmt=DEFAULT_FMT):
        self.fmt = fmt

    def __call__(self, func):
        def clocked(*_args):
            t0 = time.perf_counter()
            _result = func(*_args)
            elapsed = time.perf_counter() - t0
            name = func.__name__
            args = ', '.join(repr(arg) for arg in _args)
            result = repr(_result)
            print(self.fmt.format(**locals()))
            return _result
        return clocked
```

第一版审阅者 Lennart Regebro 建议用实现了 `__call__` 的类来写装饰器。作者认为，函数更适合解释这个特性的基本机制，复杂装饰器用类会更好维护。他还推荐 Graham Dumpleton 的文章和 `wrapt`。原书故意把类名写为小写 `clock`，以便替代示例 9-24。 `clock(my_format)` 产生保存了配置的实例，应用它时调用 `__call__`，返回的 `clocked` 在调用阶段访问原函数。这是用类来实现函数装饰器；给类本身加装饰的情况留到第 24 章。

### 本章小结

本章从简单的注册装饰器走到带多层嵌套的计时装饰器。框架可以用注册装饰器维护映射，第 10 章要用相同思路实现策略模式。要说清装饰过程，先区分定义与调用，再看变量作用域、闭包和 `nonlocal`。它们也有助于编写带回调的 GUI 和异步 I/O 程序，以及在适合的地方采用函数式写法。

参数化装饰器通常至少要写两层嵌套函数。若再使用 `functools.wraps` 来支持更复杂的用法，还可能多一层。复杂的场景还可用实现 `__call__` 的类。 `functools.wraps` 有助于包装器保持可内省，叠放装饰器时尤其方便。本章还通过 `cache`、`lru_cache` 和 `singledispatch` 展示标准库中可复用的模式。

### 延伸阅读

- Brett Slatkin 的《Effective Python》第二版第 26 条建议用 `functools.wraps` 保留包装对象的可内省性。原书为降低示例复杂度，只在部分例子里使用它。
- Graham Dumpleton 的装饰器系列从《How you implemented your Python decorator is wrong》讲起。他的 `wrapt` 包处理复杂的包装、内省、方法与描述符。第 23 章会讲描述符。
- David Beazley 和 Brian K. Jones 的《Python Cookbook》第三版第 9 章包含装饰器配方，例如 9.6 同时支持 `@clock` 和 `@clock()` 两种调用形式。
- Michele Simionato 的 `decorator` 包旨在简化装饰器。Python Wiki 的 Decorator Library 有许多例子，其中一些写法反映较早版本。
- Fredrik Lundh 的《Closures in Python》介绍闭包的术语。PEP 3104 说明怎样用 `nonlocal` 重新绑定既不在当前函数局部、也不在全局的名字。它比较了 Perl、Ruby、JavaScript 等语言的解决办法，以及 Python 当时几种设计选择的利弊。PEP 227 记录静态嵌套作用域从 Python 2.1 的可选功能成为 2.2 的标准行为，并解释闭包实现的设计取舍。 [PEP 3104](https://peps.python.org/pep-3104/) · [PEP 227](https://peps.python.org/pep-0227/)
- PEP 443 解释单分派泛函数设计。Guido 的《Five-Minute Multimethods in Python》用教学代码演示多分派。原书也提到 Morepath 作者 Martijn Faassen 的 Reg 项目。原书推荐它作为面向生产使用的多分派实现，并介绍 Morepath 是支持 REST 的模型驱动 Web 框架。 [PEP 443](https://peps.python.org/pep-0443/)

### 作者题外话

#### 动态作用域与词法作用域

当语言把函数当作一等对象，定义与调用可能出现在不同的环境。**动态作用域**按调用时的环境解析自由变量。假设 Python 用动态作用域且没有闭包，原书的 `avg` 就需要调用方事先提供 `series = []`。调用 10、11、12 后会积累三个值，但若调用方此时改为 `series = [1]`，再加入 5 就只得到 3.0。两个本应相互独立的平均值可能意外混用同名变量。

```text
假想语言的交互过程
>>> avg = make_averager()
>>> series = []
>>> avg(10)
10.0
>>> avg(11)
10.5
>>> avg(12)
11.0
>>> series = [1]
>>> avg(5)
3.0
```

作者认为，函数的使用者应当可以只依赖接口。动态作用域却迫使调用者理解内部实现，还要安排它依赖的环境。他在 George Grätzer 的《Practical LaTeX》中了解到 LaTeX 的变量用动态作用域，因而理解了自己过去遇到的困惑。他还提到 Emacs Lisp 的动态绑定。实现起来较简单，可能是早期 Lisp 采用它的原因。Paul Graham 的《The Roots of Lisp》用文字和可运行代码解释 John McCarthy 的论文《Recursive Functions of Symbolic Expressions and Their Computation by Machine, Part I》。作者把这篇论文比作贝多芬第九交响曲。Graham 指出，早期 Lisp 的第一个高阶函数例子就因动态作用域而出错。他猜测，McCarthy 在 1960 年可能还没有充分意识到动态作用域的影响。动态作用域仍在 Lisp 的实现中保留了很久，直到 Sussman 和 Steele 在 1975 年开发出采用词法作用域的 Scheme。词法作用域不会使求值器的定义复杂太多，但可能提高编译器的实现难度。

**词法作用域**按函数定义处的代码嵌套来解析名字。实现需要支持闭包，但更容易从源码推断名字的来源。现代 JavaScript 有词法作用域；原书把 `this` 作为类比，普通函数和箭头函数获得 `this` 的规则不同。Python 在 2.1 可选、2.2 默认启用静态嵌套作用域，使 `lambda` 和 `def` 都能捕获外层名字。作者说，早年的限制曾使 `lambda` 在函数式编程社区落下坏名声。2001 年 12 月发布的 Python 2.2 修复了闭包问题，但旧印象仍流传了很久。此后作者主要在意的是它的语法局限。

#### Python 装饰器与装饰器设计模式

《Design Patterns》把 Decorator 和 Component 定义为抽象类。具体装饰器包裹具体组件，动态赋予组件额外的职责，并遵循客户端熟悉的接口。这样可以灵活扩展功能。装饰器对象把请求转发给被包裹的组件，转发前后可插入操作，还可层层嵌套。

Python 的包装函数也可以实现这种效果。类比书里的角色，装饰器函数相当于具体 Decorator 类，内层函数相当于该类的实例，原函数则相当于被包装的 Component。内层函数接受和原函数相同的实参，把调用转给它。多层 `@` 让包装行为组合。不过 Python 装饰语法本身可以做更多事，例如简单登记，包裹关系则是设计模式的核心。若要表达原本由一族可互换组件组成的经典模式，作者通常会使用类来建模。

### 本章重点自测

1. 执行到 `@register def f(): ...` 时，`register` 和 `f` 的函数体分别何时执行？
2. `@alpha()` 在 `@beta()` 上面时，哪个表达式先求值？哪个装饰器先应用？如果两者都返回包装器，调用从哪层进入？
3. 模块有 `b = 6`，函数先 `print(b)` 后 `b = 9`，为何读不到 6？
4. `__code__.co_freevars` 和 `__closure__` 有什么对应关系？如何看一个单元的当前值？
5. 为什么 `series.append(x)` 无须 `nonlocal`，但 `count += 1` 需要？
6. 计时器用 `wraps` 后，为何还要 `func(*args, **kwargs)`？
7. 示例 9-18 命中缓存时会经过 `clock` 吗？交换两层会怎样？
8. 为什么设置 `maxsize` 后，还需单独考虑过期与结果失效？
9. 同时登记 `numbers.Integral` 和 `bool`，传入 `True` 时选哪一个？其他形参会影响选择吗？
10. `@clock('{name}')` 涉及哪三步？每一步接收什么？
11. `@observe` 写在 `@register` 上方时，模块直接调用有日志，路由调用却没有。注册表保存的是哪个对象？怎样检验修复？
12. 函数中的循环依次用 `name = 'email'` 和 `name = 'sms'` 创建 `lambda: name`，为什么循环结束后两次调用都得到 `'sms'`？怎样保留每个回调自己的队列名和无参签名？
13. 给单分派函数套一层 `lru_cache`，并缓存一次调用的结果。此时注册更具体的实现，为什么 `dispatch(T)` 已经返回新处理器，调用带缓存的入口却还能拿到旧结果？怎样验证并修复？
14. 内层函数先写 `return limit`，下一行才写 `limit = 20`。外层已有 `limit = 10`，为什么读取仍会失败？用哪个标准库工具可以提前看出作用域分类？
15. 改进版 `clock` 为什么漏掉失败调用的耗时？把计时记录移入 `finally` 后，如果记录代码也抛出异常，调用方会先收到哪一个？
16. 一个工单处理器要求 `actor` 只能按关键字传入。用了 `@wraps` 后，为什么少传 `actor` 的调用仍可能留下一条审计记录？如何排查并避免这条记录？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. 执行函数定义时，Python 创建函数对象并把它传给 `register`。示例 9-2 的 `register` 原样返回该对象，所以之后调用 `f()` 才执行函数体。如果装饰器返回包装器，原函数体是否执行取决于包装器是否调用它。
2. 先求值 `alpha()`，再求值 `beta()`。先把 `beta()` 产生的装饰器应用到原函数，再把 `alpha()` 产生的装饰器应用到前者的结果。调用从外层装饰器返回的包装器进入。
3. 赋值使编译器把 `b` 判为局部名字，第一次读取时尚未绑定，触发 `UnboundLocalError`。
4. 名字和单元元组按索引一一对应，`fn.__closure__[i].cell_contents` 可取得当前对象。
5. 前者读外层绑定并修改它引用的对象，后者还会对名字写回，需指明重新绑定外层的 `count`。
6. `wraps` 更新元信息和内省链。实参如何传给原函数，要由包装器显式实现。
7. 外层缓存命中时直接返回。把计时器移到外层就能观察每次调用，包括缓存命中。
8. 容量限制只决定能留多少项。数据更新后是否还有效，需要业务明确定义和实现。
9. 选 `bool`，它是更具体的匹配。单分派只按第一个位置实参的运行时类型选择。
10. 工厂接收格式，返回装饰器；装饰器接收原函数，返回包装器；包装器接收实际业务实参。
11. `register` 先收到并保存原函数。把 `@register` 放在 `@observe` 上方，注册表就会收到包装器。用 `routes[path] is handler` 核对引用，再走 `routes[path](...)` 检查事件和业务结果。
12. 两个回调共享外层 `name` 的单元，调用时都读到最终的绑定。每轮调用一次工厂 `make_callback(name)`，由工厂返回无参函数，可以让两个回调分别捕获不同调用中的参数绑定。
13. `dispatch(T)` 查询实现，外层 `lru_cache` 保存调用结果，两者各自维护状态。注册后用同一个实参检查入口返回值，并查看 `cache_info().hits`。清掉外层结果缓存可使下一次调用重新分派；也可以让入口每次分派，只缓存各处理器内部的稳定计算。
14. 编译器看到函数块内的赋值，就将 `limit` 判为局部变量。`return` 求值时它尚未有绑定，所以抛出 `UnboundLocalError`。用 `symtable` 可以从源码检查该符号是否被归为局部变量。
15. 原函数抛异常时，`result = func(*args, **kwargs)` 之后的计时与打印语句不会执行。`finally` 可以在调用退出时记录耗时。如果记录代码也抛异常，新异常会向调用方传播，原异常通常保存在它的 `__context__` 中。
16. `inspect.signature(handler)` 默认跟随 `__wrapped__`，返回对外展示的签名。用 `inspect.signature(handler, follow_wrapped=False)` 可查看本例的包装器签名 `(*args, **kwargs)`。缺少 `actor` 的调用可以先进入包装器，等转发到原函数时才报错。给包装器加上 `signature(func).bind(*args, **kwargs)`，并放在写日志之前，能让错误实参先触发 `TypeError`。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a162247a69-1/">第 10 章 一等函数与设计模式</a>
