---
title: 第 18 章 with、match 和 else 语句块
date: '2026-12-01 08:21:00'
description: Python 学习笔记，第 18 章 with、match 和 else 语句块。
cover: /images/covers/fluent-0e5cc75362-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 6ccf9fe03e6f162d
obsidian_day: '2026-12-01'
obsidian_order: 22
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>斯魔茶（第九世代）</li><li>来悲粗茶（第九世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-6e69ca9c36-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-89d91b46cc-1/">下一章</a>

## 上下文管理与资源释放

### 本章重点线索

- 画出 `with` 的进入、执行和退出，区分管理器对象与 `as` 得到的值。
- 从 `yield` 的暂停点跟踪正常离开与异常离开。文件改写练习会实际验证失败时原内容是否保留。
- 把 Scheme 源码、抽象语法树、环境链和求值结果逐一对应。
- 用 `match` 表达语法规则，理解模式先绑定、守卫后判断的顺序。
- 读懂 `for`、`while` 和 `try` 的 `else`，写出范围明确的异常处理。

Raymond Hettinger 在 2013 年 PyCon US 主题演讲《What Makes Python Awesome》的 23:00–26:15 谈到，上下文管理器最终可能会和子程序一样重要，而人们才刚开始发掘它的用途。BASIC 等语言也有名为 `with` 的语句。它们用这个语句省去反复书写带点的属性访问。Python 的 `with` 则允许一个对象围绕语句块执行设置与收尾。

本章讲三个在其他语言中相对少见的控制流机制。上下文管理协议负责建立和撤销临时上下文，把容易遗漏的收尾集中起来，让 API 更好用，也减少重复代码。模式匹配能让代码直接表达一门语言的语法形状，适合实现模板或业务规则用的领域特定语言。循环和异常处理语句中的 `else` 可以明确写出主步骤正常完成之后要做什么。

### 本章有哪些新增内容

本版增加了用 `match` 改写 `lis.py` 求值器的案例，并更新 `contextlib` 一节，介绍 Python 3.6 之后增加的工具，以及 Python 3.10 文档介绍的带括号多上下文管理器写法。

### 上下文管理器与 with 块

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-100c0fd1e0-1/">先修 · 受管上下文</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-848145d8dd-1/">实操 · 异常路径与文件替换</a>

上下文管理器为 `with` 提供进入和退出协议，就像迭代器为 `for` 提供逐项取值协议。`with` 把常见的 `try/finally` 用法集中起来。成功进入后，正常走完、提前返回或因异常退出时都可以做清理。原书举了 `sys.exit()`，它抛出 `SystemExit` 以展开调用栈。锁、条件变量和信号量可以在退出时释放，`decimal.localcontext()` 可以恢复先前的计算环境，`unittest.mock.patch()` 可以还原测试中替换过的对象。SQLite 连接的上下文管理器负责提交或回滚已打开的事务，连接本身有独立的关闭操作。 [Python · sqlite3 连接上下文](https://docs.python.org/3.10/library/sqlite3.html#how-to-use-the-connection-context-manager)

<img src="/images/fluent-python/cb2ae3a9dee95c40.webp" alt="学习补图18-A with 的进入与退出">

*学习补图 18-A · 这条路径从成功进入开始。若 `__enter__` 抛出异常，本管理器的 `__exit__` 不会执行。若进入成功、`as` 目标的解包或赋值却失败，会调用 `__exit__` 并传入该异常。*

**示例 18-1 · 文件对象作为上下文管理器**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; with open(&#39;mirror.py&#39;, encoding=&#39;utf-8&#39;) as fp:</span>
<span class="terminal-input">...      src = fp.read(60)</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; len(src)</span>
<span class="terminal-output">60</span>
<span class="terminal-input">&gt;&gt;&gt; fp</span>
<span class="terminal-output">&lt;_io.TextIOWrapper name=&#39;mirror.py&#39; mode=&#39;r&#39; encoding=&#39;utf-8&#39;&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; fp.closed, fp.encoding</span>
<span class="terminal-output">(True, &#39;utf-8&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; fp.read(60)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">   File &quot;&lt;stdin&gt;&quot;, line 1, in &lt;module&gt;</span>
<span class="terminal-error">ValueError: I/O operation on closed file.</span></code></pre>


可将示例 18-3 保存为 `mirror.py` 后运行。这里显式指定 UTF-8，使输出不依赖环境的默认编码。文件示例的 `as fp` 给后续读取保留了对象引用。有些管理器仅执行设置与收尾，进入时会返回 `None`，这时可以省略 `as`。文本文件的 `read(60)` 读取最多 60 个字符，示例文件足够长，因此恰好返回 60 个。文件对象的 `__enter__()` 返回自身，因此 `fp` 恰好指向管理器。`with` 不引入独立的作用域，退出后 `fp` 仍可访问，只是 `TextIOWrapper.__exit__()` 已经关闭文件。下面的管理器会把一个字符串交给 `as`。

**示例 18-2 · 试用 LookingGlass**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from mirror import LookingGlass</span>
<span class="terminal-input">&gt;&gt;&gt; with LookingGlass() as what:</span>
<span class="terminal-input">...      print(&#39;Alice, Kitty and Snowdrop&#39;)</span>
<span class="terminal-input">...      print(what)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">pordwonS dna yttiK ,ecilA</span>
<span class="terminal-output">YKCOWREBBAJ</span>
<span class="terminal-input">&gt;&gt;&gt; what</span>
<span class="terminal-output">&#39;JABBERWOCKY&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; print(&#39;Back to normal.&#39;)</span>
<span class="terminal-output">Back to normal.</span></code></pre>


**示例 18-3 · mirror.py 中的 LookingGlass 类**

```python
import sys

class LookingGlass:

    def __enter__(self):
        self.original_write = sys.stdout.write
        sys.stdout.write = self.reverse_write
        return 'JABBERWOCKY'

    def reverse_write(self, text):
        self.original_write(text[::-1])

    def __exit__(self, exc_type, exc_value, traceback):
        sys.stdout.write = self.original_write
        if exc_type is ZeroDivisionError:
            print('Please DO NOT divide by zero!')
            return True
```

`__enter__()` 保存原有的 `sys.stdout.write`，临时换成逐次反转文本的 `reverse_write()`，并返回 `'JABBERWOCKY'`。退出时，Python 对管理器调用 `__exit__(exc_type, exc_value, traceback)`。正常退出以及 `return`、`break` 等非异常退出会传入三个 `None`。异常退出时传入异常类型、实例和回溯对象。这个例子先恢复输出，再对类型恰好为 `ZeroDivisionError` 的异常给出提示并返回真值。真值表示抑制异常，假值让异常继续传播。 [Python 语言参考 · with](https://docs.python.org/3.10/reference/compound_stmts.html#the-with-statement)

调用进入方法时，只有隐式的 `self`。退出方法也在同一个管理器对象上调用，示例 18-2 中的字符串只负责让块内代码取值。三个异常参数分别用于判断异常类别、查看具体错误和追踪发生位置。

| 参数 | 异常退出时收到的数据 |
| --- | --- |
| `exc_type` | 异常所属的类，例如 `ZeroDivisionError`。 |
| `exc_value` | 异常实例。构造异常时传入的消息等数据通常保存在 `.args`。 |
| `traceback` | 回溯对象，保存异常传播所经过的执行位置。 |

原书指出，这与手写 `try/finally` 在处理同一个逃出异常时，用 `sys.exc_info()` 取得的数据形状相同。`with` 把关于此次退出的数据直接交给管理器。


<aside class="fluent-callout" data-kind="tip"><strong>观察输出的方法</strong>

示例临时改写的是当前进程的 `sys.stdout.write`，适合单线程演示。测试里只想收集输出时，可用 `redirect_stdout(StringIO())`。重定向同样会影响进程当前的标准输出。

</aside>


**示例 18-4 · 不用 with 手工调用 LookingGlass**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from mirror import LookingGlass</span>
<span class="terminal-input">&gt;&gt;&gt; manager = LookingGlass()</span>
<span class="terminal-input">&gt;&gt;&gt; manager # doctest: +ELLIPSIS</span>
<span class="terminal-output">&lt;mirror.LookingGlass object at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; monster = manager.__enter__()</span>
<span class="terminal-input">&gt;&gt;&gt; monster == &#39;JABBERWOCKY&#39;</span>
<span class="terminal-output">eurT</span>
<span class="terminal-input">&gt;&gt;&gt; monster</span>
<span class="terminal-output">&#39;YKCOWREBBAJ&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; manager # doctest: +ELLIPSIS</span>
<span class="terminal-output">&gt;... ta tcejbo ssalGgnikooL.rorrim&lt;</span>
<span class="terminal-input">&gt;&gt;&gt; manager.__exit__(None, None, None)</span>
<span class="terminal-input">&gt;&gt;&gt; monster</span>
<span class="terminal-output">&#39;JABBERWOCKY&#39;</span></code></pre>


手动调用期间，交互解释器连 `True` 的文本表示也会反转。最后要亲自调用 `__exit__()` 才能恢复。`with` 替调用方组织这些步骤，让正常和异常离开都走相应路径。无须接收进入值时可以省略 `as`。Python 3.10 的文档介绍了新解析器支持的带括号多管理器写法。效果等同于按书写顺序嵌套。先进入的最后退出，后一个管理器进入失败时，异常会传给已成功进入的外层。若内层在退出时抑制异常，外层就按正常退出处理。见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-848145d8dd-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E5%BC%82%E5%B8%B8%E6%8A%91%E5%88%B6%E6%94%BE%E5%9C%A8%E5%93%AA%E4%B8%80%E5%B1%82">事务边界实操</a>。

```python
with (
    CtxManager1() as example1,
    CtxManager2() as example2,
    CtxManager3() as example3,
):
    ...
```

#### contextlib 工具

| 工具 | 作用 |
| --- | --- |
| `redirect_stdout(target)`、`redirect_stderr(target)` | 暂时改写标准输出或标准错误的去向 |
| `closing(resource)` | 给提供 `close()` 的对象加上退出时关闭的行为 |
| `suppress(ErrorType)` | 有意忽略指定类型及其子类的异常 |
| `nullcontext(value)` | 进入时原样返回 `value`，让可选上下文共用一段 `with` |
| `@contextmanager` | 用单次产出的生成器函数定义管理器工厂 |
| `AbstractContextManager` | 同步协议的抽象基类，提供默认的 `__enter__()` |
| `ContextDecorator` | 让适用的管理器也可包装整个同步函数调用 |
| `ExitStack` | 动态进入多个管理器，按后进先出顺序退出 |

`redirect_stderr` 从 Python 3.5 提供，`AbstractContextManager` 从 3.6 提供，`nullcontext` 从 3.7 提供。Python 3.7 也增加了 `AbstractAsyncContextManager`、`@asynccontextmanager` 和 `AsyncExitStack`，用于第 21 章的 `async with`。 [Python 标准库 · contextlib](https://docs.python.org/3.10/library/contextlib.html)


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 文件数量由输入决定</strong>

原书以同时打开任意数量的文件为例。用 `stack.enter_context(...)` 逐个登记已进入的上下文。后续文件打开失败时，前面的文件会在离开 `with ExitStack()` 时按逆序关闭。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-848145d8dd-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E6%89%93%E5%BC%80%E7%AC%AC%E4%B8%89%E4%B8%AA%E6%96%87%E4%BB%B6%E5%A4%B1%E8%B4%A5%E6%97%B6%E5%9B%9E%E6%94%B6%E5%89%8D%E4%B8%A4%E4%B8%AA">批量打开文件实操</a> 验证失败和成功两条路径。 [Python 标准库 · ExitStack](https://docs.python.org/3.10/library/contextlib.html#contextlib.ExitStack)

</aside>



<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 获取资源和使用资源在不同函数里</strong>

如果打开过程失败，让当前的栈清理已取得的资源。全部打开后，可以用 `pop_all()` 将退出回调移到新栈，再交给调用方。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-848145d8dd-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E6%8A%8A%E6%88%90%E5%8A%9F%E6%89%93%E5%BC%80%E7%9A%84%E6%96%87%E4%BB%B6%E4%BA%A4%E7%BB%99%E8%B0%83%E7%94%A8%E6%96%B9%E5%85%B3%E9%97%AD">资源交接实操</a> 验证返回后哪些文件仍然打开，以及调用方抛异常时由谁关闭。 [Python 标准库 · ExitStack.pop_all](https://docs.python.org/3.10/library/contextlib.html#contextlib.ExitStack.pop_all)

</aside>


#### 使用 @contextmanager

`@contextmanager` 把生成器函数包装成上下文管理器工厂。工厂调用创建管理器和生成器对象，生成器函数体到 `__enter__()` 推进它时才开始执行。正常进入必须产出一次，产出的值就是 `as` 的值。离开时恢复生成器，剩余代码应执行到结束。

原书把创建生成器对象列入 `__enter__()` 的步骤。CPython 3.10 在工厂调用时就创建了生成器对象，包装类名为 `_GeneratorContextManager`。进入时才用 `next(gen)` 执行到第一条 `yield`，将产出的值交给 `as`。正常退出时再用 `next(gen)` 推进，异常退出时通过 `throw` 将异常送回暂停点。这两条退出路径都要求生成器最终结束。异常送回暂停点后，生成器若处理了它并正常结束，包装器会向解释器报告异常已处理。要让调用方仍感知这个失败，就须继续将异常抛出。正常进入时如果生成器一次都没有产出，或正常退出时它再次产出，协议会报告 `RuntimeError`。下面可以跟踪三个阶段的可见动作。 [CPython 3.10.13 · contextlib 源码](https://github.com/python/cpython/blob/v3.10.13/Lib/contextlib.py)


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from contextlib import contextmanager</span>
<span class="terminal-input">&gt;&gt;&gt; phases = []</span>
<span class="terminal-input">&gt;&gt;&gt; @contextmanager</span>
<span class="terminal-input">... def stage():</span>
<span class="terminal-input">...     phases.append(&#39;enter&#39;)</span>
<span class="terminal-input">...     try:</span>
<span class="terminal-input">...         yield &#39;ready&#39;</span>
<span class="terminal-input">...     finally:</span>
<span class="terminal-input">...         phases.append(&#39;exit&#39;)</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; manager = stage()</span>
<span class="terminal-input">&gt;&gt;&gt; phases</span>
<span class="terminal-output">[]</span>
<span class="terminal-input">&gt;&gt;&gt; with manager as message:</span>
<span class="terminal-input">...     phases.append(message)</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; phases</span>
<span class="terminal-output">[&#39;enter&#39;, &#39;ready&#39;, &#39;exit&#39;]</span></code></pre>


**示例 18-5 · mirror_gen.py，用生成器实现上下文管理器**

```python
import contextlib
import sys

@contextlib.contextmanager
def looking_glass():
    original_write = sys.stdout.write

    def reverse_write(text):
        original_write(text[::-1])

    sys.stdout.write = reverse_write
    yield 'JABBERWOCKY'
    sys.stdout.write = original_write
```

**示例 18-6 · 试用 looking_glass()**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from mirror_gen import looking_glass</span>
<span class="terminal-input">&gt;&gt;&gt; with looking_glass() as what:</span>
<span class="terminal-input">...      print(&#39;Alice, Kitty and Snowdrop&#39;)</span>
<span class="terminal-input">...      print(what)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">pordwonS dna yttiK ,ecilA</span>
<span class="terminal-output">YKCOWREBBAJ</span>
<span class="terminal-input">&gt;&gt;&gt; what</span>
<span class="terminal-output">&#39;JABBERWOCKY&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; print(&#39;back to normal&#39;)</span>
<span class="terminal-output">back to normal</span></code></pre>


进入时生成器停在 `yield`，块内开始运行。正常离开时，生成器从 `yield` 之后继续。块内有异常逃出时，管理器会把该异常抛回生成器的暂停点。`yield` 后面紧跟的普通语句可能被跳过，所以示例 18-5 遇到异常可能留下反转输出的副作用。技术审阅者 Leonardo Rochael 提醒，管理器的作者无法预知调用方在块内会做什么。把恢复操作放进 `finally`，或者把 `yield` 放在管理资源的内层 `with` 中，都能覆盖两条路径。若用 `except` 捕获异常仅为记录日志，还要重新抛出它，调用方才会看到失败。

**示例 18-7 · mirror_gen_exc.py，处理异常并恢复输出**

```python
import contextlib
import sys

@contextlib.contextmanager
def looking_glass():
    original_write = sys.stdout.write

    def reverse_write(text):
        original_write(text[::-1])

    sys.stdout.write = reverse_write
    msg = ''
    try:
        yield 'JABBERWOCKY'
    except ZeroDivisionError:
        msg = 'Please DO NOT divide by zero!'
    finally:
        sys.stdout.write = original_write
        if msg:
            print(msg)
```

`ZeroDivisionError` 被这一版捕获后，生成器正常结束，所以调用者不会收到该异常。`finally` 先恢复输出再打印消息。其他异常仍会向外传播。类版本用类型标识比较，生成器版本的 `except` 还捕获 `ZeroDivisionError` 的子类。

**示例 18-8 · 把 looking_glass() 用作装饰器**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; @looking_glass()</span>
<span class="terminal-input">... def verse():</span>
<span class="terminal-input">...     print(&#39;The time has come&#39;)</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; verse()</span>
<span class="terminal-output">emoc sah emit ehT</span>
<span class="terminal-input">&gt;&gt;&gt; print(&#39;back to normal&#39;)</span>
<span class="terminal-output">back to normal</span></code></pre>


这里的 `looking_glass` 来自示例 18-5。原书鸣谢 Caleb Hattingh 提醒，`@contextmanager` 借助 `ContextDecorator` 支持这种用法。装饰后的 `verse()` 每次执行时都会生成新的受管上下文，调用前进入、调用后退出。单个生成器管理器实例直接交给 `with` 时只能用一次。实际需要应对异常时，可用示例 18-7 的版本。

Martijn Pieters 展示了一个用上下文管理器重新写入 CSV 的例子。管理器先把原文件改名为备份，再打开备份读入、在原路径写出。退出时关闭文件并处理备份。若块内抛出它所捕获的异常，管理器会尝试恢复备份。业务代码只需要操作行。 [Pieters 的 inplace 实现](https://www.zopatista.com/python/2013/11/26/inplace-file-rewriting/)

**示例 18-9 · 使用上下文管理器改写文件**

```python
import csv

with inplace(csvfilename, 'r', newline='') as (infh, outfh):
    reader = csv.reader(infh)
    writer = csv.writer(outfh)

    for row in reader:
        row += ['new', 'columns']
        writer.writerow(row)
```

本例中的 `inplace` 和 `csvfilename` 来自原文章上下文。独立练习见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-848145d8dd-1/">异常路径与文件替换</a>，用同一目录的临时文件验证提交、保留旧内容与清理。标准库的 `fileinput.input()` 也提供上下文管理接口。作者认为 Pieters 的接口更容易用于本例，因为可直接拿到独立的读、写句柄，并让管理器负责备份与恢复。

## 模式匹配与分支控制

### lis.py 中的模式匹配 · 案例

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-2cb4849360-1/">先修 · 解构与声明式匹配</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-eb249030d6-1/">实操 · 语法树与求值</a>

Peter Norvig 的 `lis.py` 用少量 Python 实现 Scheme 的一个小子集。第 2 章已经用其中的求值器演示过序列模式。本节会说明整个解释器如何工作，也会解释每条 `case` 匹配后具体做什么。作者选它有三个原因。Norvig 的实现展示了地道的 Python，Scheme 的简洁提供了语言设计的实例，而亲手跟踪一个解释器，有助于理解程序在不同语言里怎样执行。读完本节也可以把同样的思路用在模板和业务规则的解析上。 [原书完整 lis.py](https://github.com/fluentpython/example-code-2e/tree/master/18-with-match/lispy/py3.10)

#### Scheme 语法

在 Scheme 中，这些程序构件都写成表达式。这里没有 Python 那样的表达式与语句之分，也没有中缀运算符。这个子集使用 S 表达式。原子包括数字和符号，列表用括号括起若干表达式，可以嵌套。运算采用前缀写法，Python 的 `x + 13` 在这里写成 `(+ x 13)`。`(* (+ 2 3) 4)` 先计算内层加法再算外层乘法。函数调用 `(gcd x 13)` 和定义 `(define x 13)` 外形相似。后者接近 Python 的赋值语句 `x = 13`，但在 Scheme 中和 `if`、`quote` 一样属于有专门求值规则的形式。作者在脚注中说，适当缩进与编辑器通常足以帮助读者处理括号。更容易造成误读的是过程调用与特殊形式外形相同，求值行为却不同。阅读时可以先看列表首项，以区分不同规则。下面用递归的欧几里得算法计算两个正整数的最大公约数。

**示例 18-10 · Scheme 的最大公约数**

```scheme
(define (mod m n)
    (- m (* n (quotient m n))))

(define (gcd m n)
    (if (= n 0)
        m
        (gcd n (mod m n))))

(display (gcd 18 45))
```

**示例 18-11 · 用 Python 写同一个例子**

```python
def mod(m, n):
    return m - (m // n * n)

def gcd(m, n):
    if n == 0:
        return m
    else:
        return gcd(n, mod(m, n))

print(gcd(18, 45))
```

两种程序都输出 `9`。当 `n` 为零时返回 `m`，否则下一步把 `n` 和余数传给 `gcd`。本例用正整数，Python 的整除与 Scheme 的 `quotient` 在这个范围内一致。

日常 Python 代码可直接用 `%`，并用 `while` 写迭代版。这里保留两个函数，让 Python 代码和 Scheme 对照。注意两个版本的递归参数都是新计算出的值，函数并未修改原有变量。递归表达迭代、尽量少修改状态，是原书在这个例子中展示的函数式编程风格。

原书脚注指出，合理缩进和编辑器可以减轻 Lisp 括号多带来的阅读负担。更容易读错的是函数调用与 `(define …)`、`(if …)`、`(quote …)` 等特殊形式都用同一套括号外观，但求值规则不同。例如 `if` 只求值条件和选中的分支。

#### 导入与类型

**示例 18-12 · lis.py 的导入和类型别名**

```python
import math
import operator as op
from collections import ChainMap
from itertools import chain
from typing import Any, TypeAlias, NoReturn

Symbol: TypeAlias = str
Atom: TypeAlias = float | int | Symbol
Expression: TypeAlias = Atom | list
```

`TypeAlias` 和联合类型的 `|` 写法从 Python 3.10 起提供。`Symbol` 是 `str` 的别名，表示 Scheme 标识符。这个简化版没有单独的字符串数据类型。`Atom` 组合整数、浮点数和符号。`Expression` 允许原子或列表，列表里又能放表达式。根节点本身也可以是一个原子。Norvig 的后续实现 `lispy.py` 还支持字符串、语法宏、续延和正确尾调用，代码行数接近原版的三倍，阅读难度也更高。

#### 解析器

**示例 18-13 · lis.py 的主要解析函数**

```python
def parse(program: str) -> Expression:
    "Read a Scheme expression from a string."
    return read_from_tokens(tokenize(program))

def tokenize(s: str) -> list[str]:
    "Convert a string into a list of tokens."
    return s.replace('(', ' ( ').replace(')', ' ) ').split()

def read_from_tokens(tokens: list[str]) -> Expression:
    "Read an expression from a sequence of tokens."
    # more parsing code omitted in book listing
```

`tokenize()` 给括号两边加空格后再切分，把括号分成独立记号。在这个不支持字符串字面量的子集里，括号都表示结构边界。读到左括号便递归读取各子表达式，直到相应的右括号。其余记号先试着解析成整数，再试浮点数，最后作为符号。`+`、`set!` 和 `make-counter` 都可以作 Scheme 标识符。抽象语法树（AST）记录嵌套结构，外层列表和内层列表构成各级节点，原子构成叶子。原书省略了仓库里完整的递归解析函数，把篇幅留给解释器的其他部分。原书指出，解析器合计 36 行，其中递归读取记号的 `read_from_tokens()` 有 14 行。

<img src="/images/fluent-python/bc35a287fd0dd182.webp" alt="图18-1 Scheme 表达式与抽象语法树">

*图 18-1 · `lambda` 节点的两个部分是形参表 `(a b)` 与函数体 `(* (/ a b) 100)`。语法树描述表达式如何组成，计算结果随后由求值器产生。*


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; parse(&#39;1.5&#39;)</span>
<span class="terminal-output">1.5</span>
<span class="terminal-input">&gt;&gt;&gt; parse(&#39;ni!&#39;)</span>
<span class="terminal-output">&#39;ni!&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; parse(&#39;(gcd 18 45)&#39;)</span>
<span class="terminal-output">[&#39;gcd&#39;, 18, 45]</span>
<span class="terminal-input">&gt;&gt;&gt; parse(&#39;&#39;&#39;</span>
<span class="terminal-input">... (define double</span>
<span class="terminal-input">...      (lambda (n)</span>
<span class="terminal-input">...          (* n 2)))</span>
<span class="terminal-input">... &#39;&#39;&#39;)</span>
<span class="terminal-output">[&#39;define&#39;, &#39;double&#39;, [&#39;lambda&#39;, [&#39;n&#39;], [&#39;*&#39;, &#39;n&#39;, 2]]]</span>
<span class="terminal-input">&gt;&gt;&gt; parse(&#39;(lambda (a b) (* (/ a b) 100))&#39;)</span>
<span class="terminal-output">[&#39;lambda&#39;, [&#39;a&#39;, &#39;b&#39;], [&#39;*&#39;, [&#39;/&#39;, &#39;a&#39;, &#39;b&#39;], 100]]</span></code></pre>


##### 补齐解析器以运行案例

把示例 18-12 和 18-13、下面的解析器补全、示例 18-14 至 18-17，以及后文的 `Procedure` 放进同一个 `lis.py`。`standard_env()` 小节中的启动代码最后放，确保解释器的所有函数和类都已定义。下面的补全会覆盖示例 18-13 中节选的 `parse()` 和占位函数，并检查一个完整表达式之后是否还有多余记号。

```python
def parse(program: str) -> Expression:
    tokens = tokenize(program)
    result = read_from_tokens(tokens)
    if tokens:
        raise SyntaxError('unexpected tokens after expression')
    return result


def read_from_tokens(tokens: list[str]) -> Expression:
    if not tokens:
        raise SyntaxError('unexpected end of input')
    token = tokens.pop(0)
    if token == '(':
        items = []
        while tokens and tokens[0] != ')':
            items.append(read_from_tokens(tokens))
        if not tokens:
            raise SyntaxError('missing closing parenthesis')
        tokens.pop(0)
        return items
    if token == ')':
        raise SyntaxError('unexpected closing parenthesis')
    try:
        return int(token)
    except ValueError:
        try:
            return float(token)
        except ValueError:
            return token
```

#### 环境

用名字取值需要一套从符号到对象的映射。遇见嵌套作用域，还要能按顺序访问多层映射。`ChainMap` 读取时依次查找这些映射，写入时默认只改第一张。解释器额外提供 `change()`，用来实现 Scheme 的 `set!`，更新当前环境链中最先找到的已有绑定。

**示例 18-14 · lis.py 的 Environment 类**

```python
class Environment(ChainMap[Symbol, Any]):
    "A ChainMap that allows changing an item in-place."

    def change(self, key: Symbol, value: Any) -> None:
        "Find where key is defined and change the value there."
        for map in self.maps:
            if key in map:
                map[key] = value             # type: ignore[index]
                return
        raise KeyError(key)
```

举例说，局部映射有 `x` 时查找会先命中它。局部没有 `x` 则向外找。`env['x'] = value` 会在局部建立或替换绑定，`env.change('x', value)` 会修改最近的已有绑定，找不到时抛出 `KeyError`。这些映射按引用相连，外层绑定经更新后，捕获它的过程也能观察到新值。

示例用 `self.maps` 取得各层映射。原书的 `# type: ignore[index]` 对应写作时尚未解决的 typeshed issue #6042。`ChainMap` 被标成可变映射，但 `maps` 被写成一个装着普通 `Mapping` 的列表，因而 Mypy 会把单层映射的下标写入判为非法。这个例子运行时提供的是可写的字典。若调用方提供只读映射，`change()` 找到键后仍可能无法写入。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; inner_env = &#123;&#39;a&#39;: 2&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; outer_env = &#123;&#39;a&#39;: 0, &#39;b&#39;: 1&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; env = Environment(inner_env, outer_env)</span>
<span class="terminal-input">&gt;&gt;&gt; env[&#39;a&#39;]</span>
<span class="terminal-output">2</span>
<span class="terminal-input">&gt;&gt;&gt; env[&#39;a&#39;] = 111</span>
<span class="terminal-input">&gt;&gt;&gt; env[&#39;c&#39;] = 222</span>
<span class="terminal-input">&gt;&gt;&gt; env</span>
<span class="terminal-output">Environment(&#123;&#39;a&#39;: 111, &#39;c&#39;: 222&#125;, &#123;&#39;a&#39;: 0, &#39;b&#39;: 1&#125;)</span>
<span class="terminal-input">&gt;&gt;&gt; env.change(&#39;b&#39;, 333)</span>
<span class="terminal-input">&gt;&gt;&gt; env</span>
<span class="terminal-output">Environment(&#123;&#39;a&#39;: 111, &#39;c&#39;: 222&#125;, &#123;&#39;a&#39;: 0, &#39;b&#39;: 333&#125;)</span></code></pre>


**示例 18-15 · standard_env() 构造预定义环境**

```python
def standard_env() -> Environment:
    "An environment with some Scheme standard procedures."
    env = Environment()
    env.update(vars(math))   # sin, cos, sqrt, pi, ...
    env.update({
            '+': op.add,
            '-': op.sub,
            '*': op.mul,
            '/': op.truediv,
            # omitted here: more operator definitions
            'abs': abs,
            'append': lambda *args: list(chain(*args)),
            'apply': lambda proc, args: proc(*args),
            'begin': lambda *x: x[-1],
            'car': lambda x: x[0],
            'cdr': lambda x: x[1:],
            # omitted here: more function definitions
            'number?': lambda x: isinstance(x, (int, float)),
            'procedure?': callable,
            'round': round,
            'symbol?': lambda x: isinstance(x, Symbol),
    })
    return env
```

预定义环境类似 Python 为程序准备的内置名字。它导入 `math` 中的名称，把 `+` 等符号绑定给 `operator` 中的运算函数，并用 `lambda` 实现一些 Lisp 操作。例如 `append` 用 `chain` 串联多组元素，`procedure?` 绑定到 Python 的 `callable`，`round` 则沿用原名。完整清单可看原书仓库。把下面的补充放到 `lis.py` 最后，运行 `python3 lis.py`，即可逐条输入 Scheme 示例。这里的 `quotient` 绑定到 Python 整除，用于本章的正整数练习。

```python
base_standard_env = standard_env


def standard_env() -> Environment:
    env = base_standard_env()
    env.update({
        '=': op.eq,
        '<': op.lt,
        'quotient': op.floordiv,
        'display': lambda value: print(lispstr(value)),
    })
    return env


if __name__ == '__main__':
    repl()
```

#### REPL

**示例 18-16 · REPL 的实现**

```python
def repl(prompt: str = 'lis.py> ') -> NoReturn:
    "A prompt-read-eval-print loop."
    global_env = Environment({}, standard_env())
    while True:
        ast = parse(input(prompt))
        val = evaluate(ast, global_env)
        if val is not None:
            print(lispstr(val))

def lispstr(exp: object) -> str:
    "Convert a Python object back into a Lisp-readable string."
    if isinstance(exp, list):
        return '(' + ' '.join(map(lispstr, exp)) + ')'
    else:
        return str(exp)
```

REPL 指 Read、Eval、Print、Loop。每次读入一行，解析为 AST，在同一全局环境中求值，再打印结果。用 `define` 新建的全局绑定写入构建环境时提供的第一张空字典。定义与赋值返回 `None`，循环会略过打印。`lispstr()` 递归处理嵌套列表，例如将 `['+', 2, 3]` 格式化为 `'(+ 2 3)'`。原书解释这一段时将该格式化函数误写为 `parse`。

`NoReturn` 表示 `repl()` 不会正常返回。原版在命令行未提供脚本时由 `main()` 启动交互循环。当前教学版本没有捕获 EOF、键盘中断或缺少右括号等输入错误。使用章内拼装版本时，把每个完整的 Scheme 表达式写在一行。作者的 `mylis` 支持用后续提示符接着输入未完成的表达式，并处理部分输入错误。

#### 求值器

`evaluate()` 接收一棵表达式树和当前环境。模式决定它是在读字面量、查名字、处理特殊形式，还是调用过程。匹配按 `case` 顺序进行，相应的 `if` 守卫在模式已匹配并绑定后求值。

**示例 18-17 · lis.py 中用模式匹配实现的求值器**

```python
KEYWORDS = ['quote', 'if', 'lambda', 'define', 'set!']

def evaluate(exp: Expression, env: Environment) -> Any:
    "Evaluate an expression in an environment."
    match exp:
        case int(x) | float(x):
            return x
        case Symbol(var):
            return env[var]
        case ['quote', x]:
            return x
        case ['if', test, consequence, alternative]:
            if evaluate(test, env):
                return evaluate(consequence, env)
            else:
                return evaluate(alternative, env)
        case ['lambda', [*parms], *body] if body:
            return Procedure(parms, body, env)
        case ['define', Symbol(name), value_exp]:
            env[name] = evaluate(value_exp, env)
        case ['define', [Symbol(name), *parms], *body] if body:
            env[name] = Procedure(parms, body, env)
        case ['set!', Symbol(name), value_exp]:
            env.change(name, evaluate(value_exp, env))
        case [func_exp, *args] if func_exp not in KEYWORDS:
            proc = evaluate(func_exp, env)
            values = [evaluate(arg, env) for arg in args]
            return proc(*values)
        case _:
            raise SyntaxError(lispstr(exp))
```

##### 数字、符号与 quote

`int(x) | float(x)` 捕获其数值并返回。`Symbol(var)` 捕获字符串符号，求值结果是 `env[var]`。`['quote', x]` 的长度和首元素必须匹配，随后原样返回 `x`。原书用三种失败路径说明它的作用。查找未定义符号 `no-such-name` 会触发 `KeyError`，把以数字 99 开头的列表当作过程调用会失败，求值 `(/ 10 0)` 则会触发 `ZeroDivisionError`。例如 `(quote (/ 1 0))` 得到列表，除法不会执行。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; evaluate(parse(&#39;1.5&#39;), &#123;&#125;)</span>
<span class="terminal-output">1.5</span>
<span class="terminal-input">&gt;&gt;&gt; evaluate(parse(&#39;+&#39;), standard_env())</span>
<span class="terminal-output">&lt;built-in function add&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; evaluate(parse(&#39;ni!&#39;), standard_env())</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">KeyError: &#39;ni!&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; evaluate(parse(&#39;(quote (99 bottles of beer))&#39;), standard_env())</span>
<span class="terminal-output">[99, &#39;bottles&#39;, &#39;of&#39;, &#39;beer&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; evaluate(parse(&#39;(quote no-such-name)&#39;), standard_env())</span>
<span class="terminal-output">&#39;no-such-name&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; evaluate(parse(&#39;(quote (/ 10 0))&#39;), standard_env())</span>
<span class="terminal-output">[&#39;/&#39;, 10, 0]</span></code></pre>



<aside class="fluent-callout" data-kind="tip"><strong>语言为什么保留关键字</strong>

普通过程调用会先求值实参。例如 `(abs (f 10))` 会先执行 `(f 10)`。`(quote (f 10))` 则直接交回语法树，所以 `quote` 需要由求值器作为特殊形式识别。`lambda` 保存过程体供以后调用，`if` 决定哪条分支运行，`define` 和 `set!` 则建立或更新绑定。Python 的 `def`、`if`、`yield`、`import`、`del` 也分别参与不同的执行规则。

</aside>


##### if 与 lambda

`['if', test, consequence, alternative]` 恰好需要三个子表达式。先求值 `test`，再只求值被选中的分支。本解释器使用 Python 的真假规则。`['lambda', [*parms], *body] if body` 匹配形参序列并将余下表达式捕获为函数体，守卫要求函数体至少含一条。求值结果是一个 `Procedure`，它保存形参、函数体和定义当时可见的环境。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; evaluate(parse(&#39;(if (= 3 3) 1 0)&#39;), standard_env())</span>
<span class="terminal-output">1</span>
<span class="terminal-input">&gt;&gt;&gt; evaluate(parse(&#39;(if (= 3 4) 1 0)&#39;), standard_env())</span>
<span class="terminal-output">0</span>
<span class="terminal-input">&gt;&gt;&gt; f = evaluate(parse(&#39;(lambda (a b) (* (/ a b) 100))&#39;), standard_env())</span>
<span class="terminal-input">&gt;&gt;&gt; f</span>
<span class="terminal-output">&lt;lis.Procedure object at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; f(15, 20)</span>
<span class="terminal-output">75.0</span></code></pre>


若一个 `if` 分支需要组合多步，可用 `(begin exp1 exp2 ...)` 写成一个表达式。在这个解释器里，普通调用先按顺序求值所有实参，`begin` 再返回最后一个值。

Scheme 中用其他形式写出的过程，也可以用 `lambda` 定义。它可以包含多条过程体表达式，比 Python 的单表达式 `lambda` 更自由。示例中的星号模式只收集形参表和过程体，守卫只检查过程体非空。形参是否都为符号，还需额外检查。

##### define 与 set!

变量版 `define` 先求值右侧表达式，再将结果写入当前环境的第一层。过程版 `define` 把形如 `(define (% a b) ...)` 的表达式变成一个带名字的过程。等价的展开思路是定义 `%`，将其值设为求值 `(lambda (a b) ...)` 得到的对象。`set!` 通过 `change()` 修改已有绑定。可以把它和第 9 章的 `nonlocal` 对照看，Python 的 `nonlocal` 只接受符合词法作用域规则的外层函数绑定，这个解释器会沿自己的环境链查找。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; global_env = standard_env()</span>
<span class="terminal-input">&gt;&gt;&gt; evaluate(parse(&#39;(define answer (* 7 6))&#39;), global_env)</span>
<span class="terminal-input">&gt;&gt;&gt; global_env[&#39;answer&#39;]</span>
<span class="terminal-output">42</span></code></pre>


过程形式的 `define` 同样只收集形参，原书为保持实现简短，没有核对每一项是否为符号。若省掉 `set!`，环境可以用普通的 `ChainMap` 实现。原书以《计算机程序的构造和解释》第二版为例，直到第 220 页才引入 `set!`，说明函数式写法可以在引入可变状态之前完成相当多的工作。

**示例 18-18 · 定义一个名为 % 的百分比过程**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; global_env = standard_env()</span>
<span class="terminal-input">&gt;&gt;&gt; percent = &#39;(define (% a b) (* (/ a b) 100))&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; evaluate(parse(percent), global_env)</span>
<span class="terminal-input">&gt;&gt;&gt; global_env[&#39;%&#39;] # doctest: +ELLIPSIS</span>
<span class="terminal-output">&lt;lis.Procedure object at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; global_env[&#39;%&#39;](170, 200)</span>
<span class="terminal-output">85.0</span></code></pre>


第 9 章示例 9-13 用 `nonlocal` 保留计数和累计值。用这个 Scheme 子集，可以在创建过程时 `define` 两个局部名字，再让返回的过程在调用时用 `set!` 更新它们。

```scheme
(define (make-averager)
    (define count 0)
    (define total 0)
    (lambda (new-value)
        (set! count (+ count 1))
        (set! total (+ total new-value))
        (/ total count)))
(define avg (make-averager))
(avg 10)
(avg 11)
(avg 15)
```

后三行依次得到 `10.0`、`10.5`、`12.0`。在逐行读取的 REPL 中，可先把 `make-averager` 定义合成一行，再输入余下表达式。

##### 过程调用和语法错误

普通列表调用形如 `(func arg ...)`，第一项本身也可以是表达式。先求值函数位置，再按顺序求值参数，最后解包 `values` 调用得到的对象。守卫把保留字排除，使参数个数不对的 `if` 等形式落到 `SyntaxError`。例如 `((lambda (x) (* x x)) 5)` 的第一项是一张列表，用列表保存 `KEYWORDS` 可以直接做成员检查。`case _` 接住未匹配的输入。未定义的符号会在查环境时产生 `KeyError`，调用不可调用对象会产生 `TypeError`，这些都与语法形状不匹配的情况不同。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; evaluate(parse(&#39;(% (* 12 14) (- 500 100))&#39;), global_env)</span>
<span class="terminal-output">42.0</span>
<span class="terminal-input">&gt;&gt;&gt; evaluate(parse(&#39;(lambda is not like this)&#39;), standard_env())</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">SyntaxError: (lambda is not like this)</span></code></pre>


#### Procedure · 实现闭包的类

```python
class Procedure:
    "A user-defined Scheme procedure."

    def __init__(
        self, parms: list[Symbol], body: list[Expression], env: Environment
    ):
        self.parms = parms
        self.body = body
        self.env = env

    def __call__(self, *args: Expression) -> Any:
        local_env = dict(zip(self.parms, args))
        env = Environment(local_env, self.env)
        for exp in self.body:
            result = evaluate(exp, env)
        return result
```

新建过程时保存的是**定义环境**。调用时，用形参与实参创建新的局部映射，再把定义环境接到后面。参数先查本次调用的局部映射，自由变量沿外层环境查找。函数体按序运行，最后一项的值作为结果返回。即使创建过程的外层调用已返回，过程仍持有它需要的环境。配合 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b752251b41-1/">第 9 章闭包</a>，可以对照 Python 闭包单元和本示例显式保存的环境映射。

用 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-eb249030d6-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E8%87%AA%E7%94%B1%E5%8F%98%E9%87%8F%E4%BB%8E%E5%93%AA%E9%87%8C%E5%8F%96%E5%80%BC">定义环境实操</a>观察同名变量怎样查找。原书仓库还有 `run()` 和 `main()`，可根据命令行参数读取完整程序或进入 REPL。章内拼装版保留了可直接启动的 REPL。


<aside class="fluent-callout" data-kind="tip"><strong>练习里的参数检查</strong>

原版使用 `zip(self.parms, args)`，多出的实参会被截掉，缺失的形参没有局部绑定。工程化时应显式检查参数个数，可以用 `zip(..., strict=True)` 或在新建局部环境前检查长度。

</aside>


#### 使用 OR 模式

`case int(x) | float(x):` 属于 OR 模式，先试左侧再试右侧。各备选项必须绑定相同的名字，使守卫与分支体能在任意匹配成功的情况下读取 `x`。`case` 里的竖线表示语法模式，不会调用对象的 `__or__()`。OR 模式也能出现在子模式里。例如将构造过程的模式改成如下形式即可接受 `λ`。同时将新写法加入 `KEYWORDS`，就能让形状有误的 `λ` 表达式也由语法错误分支处理。[PEP 634 · OR 模式](https://peps.python.org/pep-0634/#or-patterns)

```python
# 放进 evaluate() 的 match 块
case ['lambda' | 'λ', [*parms], *body] if body:
    return Procedure(parms, body, env)
```

Unicode 中 `λ` 是 U+03BB，正式名称为 `GREEK SMALL LETTER LAMDA`。原书的脚注特意指出，字符名中的 `LAMDA` 少了字母 `B`。脚注引述的解释是，这种拼写遵循希腊方面提出的偏好。 [Unicode · 希腊文字符表](https://www.unicode.org/charts/PDF/U0370.pdf)

## 循环和异常处理中的 else

### 先做这件事，再做下一件事 · if 之外的 else

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e0e8ccbbcc-1/">实操 · 循环 else 与异常处理边界</a>

`else` 也能跟在 `for`、`while` 和 `try` 后面。可以把后续工作读作「主步骤正常完成后再做」。它省去了不少布尔标记和重复判断。

作者认为这里的 `else` 容易让人读成「否则」，语义却更接近「接着」。他设想过用 `then` 帮助表达顺序，但新增关键字会使把 `then` 当标识符的现有代码失效，这是语言设计要权衡的代价。

<img src="/images/fluent-python/834f3123585fd028.webp" alt="学习补图18-B 循环与 try 的 else">

*学习补图 18-B · 图中列的是典型路径。若 `return` 或传播中的异常使控制流离开语句，也会跳过 `else`。循环体里的 `continue` 可以推进循环，并在循环最终正常结束时到达循环的 `else`。*

- `for` 在迭代器耗尽后执行 `else`，包括零次循环的情况。针对该循环的 `break` 会跳过它。
- `while` 在循环条件变为假时执行 `else`，条件起初就是假也一样。
- `try` 的主体顺序执行到末尾才进入 `else`。被同一层 `except` 处理的异常仍然跳过 `else`。`else` 内新抛出的异常由外层调用方处理或继续传播，这一层的 `finally` 仍会执行。 [Python 语言参考 · 复合语句](https://docs.python.org/3.10/reference/compound_stmts.html)

循环里可用 `break` 表示找到目标，`else` 处理找遍仍未找到的情况。

```python
for item in my_list:
    if item.flavor == 'banana':
        break
else:
    raise ValueError('No banana flavor found!')
```

下面把两步都放在 `try` 主体里。两处抛出 `OSError` 都会被同一个异常处理器接住，日志无法准确归因。

```python
try:
    dangerous_call()
    after_call()
except OSError:
    log('OSError...')
```

把第二步挪进 `else`，就能把处理器的职责限定到第一步。

```python
try:
    dangerous_call()
except OSError:
    log('OSError...')
else:
    after_call()
```

EAFP 指先执行，再捕获预期异常，例如直接读 `mapping[key]` 并处理 `KeyError`。LBYL 指先检查前置条件再执行，例如先做 `key in mapping` 再读取。共享映射若在两步之间被修改，检查结果可能失效。一次读取再捕获异常可以消除这一处检查与取值之间的空隙；涉及多步一致性时需要根据场景使用锁或事务。`match` 的兜底可写成 `case _:`，用来处理前面各项均未匹配的输入。 [Python 术语表 · EAFP](https://docs.python.org/3.10/glossary.html#term-EAFP)

作者回忆，设计 `match` 时有人提议增加 `else`。除了 `case _:` 已能兜底，讨论中也未能就 `else` 应与 `match` 还是与 `case` 对齐达成一致。作者将缩进问题视为可能影响取舍的原因。

### 本章小结

本章从上下文管理器和 `with` 开始。除了自动关文件，还写了一个 `LookingGlass` 类，用 `__enter__()` 和 `__exit__()` 组织进入、退出和异常处理。Raymond Hettinger 在 2013 年的 PyCon 主题演讲中指出，任何过程前后都需要执行的一对步骤，都可以考虑用 `with` 提取共有逻辑。

随后浏览标准库的 `contextlib`。其中的 `@contextmanager` 用一个只产出一次的生成器实现进入和退出，省去了为简单场景编写管理器类的开销。我们用它重写了 `looking_glass`，再观察异常怎样从调用方抛回到暂停的 `yield`。

接着研究 Peter Norvig 的小型 Scheme 解释器 `lis.py`。这一版用 `match/case` 改写了核心求值函数 `evaluate()`。为了读懂它，我们先了解 S 表达式、解析器和交互循环，再用 `collections.ChainMap` 的子类 `Environment` 组织嵌套作用域。这个解释器把这些机制连接起来，也让我们看见语言为什么要保留关键字、作用域怎样影响名字查找，以及闭包怎样建立和使用。

本章还讨论了 `if` 之外的 `else`。循环耗尽且没有执行 `break` 时可进入循环的 `else`。在 `try` 中，`else` 负责主块正常完成之后的步骤，它内部的异常要由外层处理。

### 延伸阅读

- 《Python 语言参考》第 8 章覆盖各类复合语句。PEP 343 记录了 `with` 的引入与协议设计。 [复合语句](https://docs.python.org/3.10/reference/compound_stmts.html) · [PEP 343](https://peps.python.org/pep-0343/)
- 关于何时把后续操作放在 `try` 的 `else` 中，原书推荐 Hettinger 在 Stack Overflow 上对这一写法的解释。Martelli 等人的《Python in a Nutshell》第三版在异常一章讨论了 EAFP，并把「事后请求原谅比事先请求许可容易」这句格言归功于 Grace Hopper。
- Raymond Hettinger 在 2013 年 PyCon 的主题演讲及《Transforming Code into Beautiful, Idiomatic Python》中讨论了上下文管理器。原书也推荐 Jeff Preshing 用 Cairo 展示的绘图上下文，以及 Nikolaus Rath 的《On the Beauty of Python’s ExitStack》。`ExitStack` 来自 Rath 的构想，他将这套机制与 Go 的 `defer` 比较，认为它能更灵活地安排清理。
- 《Python Cookbook》第三版配方 8.3 使用上下文协议管理按需打开的网络连接，配方 9.22 展示计时和列表的事务式改写。列表例子在副本上工作，成功后再把结果应用到原列表。
- Peter Norvig 的两篇文章依次实现小型解释器和更完整的版本。作者的 `mylis` 进一步提供改进的 REPL、命令行与更多测试。学习 Scheme 时，原书还推荐 Racket。 [Norvig 的第一个解释器](https://norvig.com/lispy.html) · [更完整的解释器](https://norvig.com/lispy2.html) · [mylis](https://github.com/fluentpython/lispy)

### 题外话

#### 把两片面包提取出来

Hettinger 在 2013 年 PyCon 美国大会的主题演讲里回忆，第一次看到 `with` 的提案时，他觉得很难懂。作者最初也有类似感受，PEP 343 和不少其他提案一样，需要结合实例才能看出它解决了什么问题。

在 Hettinger 的类比里，两段流程的中间步骤相同，就可以把该步骤提成子程序，好比把同一种夹心放在不同的面包之间。`with` 处理另一种重复：进入和退出的步骤固定，中间允许放不同的业务逻辑。提取共同的进入与退出，就像预先准备好两片面包，每次再换不同的夹心。

Hettinger 鼓励听众多探索这条语句的用法，也承认自己在演讲中说得有些夸张。作者说，这个类比让他意识到 `with` 可以用在很多成对操作中。Hettinger 当时鼓励听众去找尚未被发现的用法，还设想其他语言会采用类似机制。原书指向该演讲约 23:00 至 26:15 的片段。

#### 用正确尾调用高效递归

当调用的结果会直接作为当前过程的结果时，该调用处于尾位置，调用对象也可以是另一个过程。示例 18-10 和 18-11 中，递归分支就是尾调用。而 `n * factorial(n - 1)` 需要等递归结果回来再乘以 `n`。

```python
def factorial(n):
    if n < 2:
        return 1
    return n * factorial(n - 1)


def factorial_tc(n, product=1):
    if n < 1:
        return product
    return factorial_tc(n - 1, product * n)
```

Scheme 要求实现提供正确尾调用，使连续尾调用无须为每次调用都保留一个待返回的栈帧。一些文章也把这种处理称为尾调用优化。对于用递归实现循环的程序，正确尾调用使反复迭代在空间上可行。只有调用确实处在尾位置时才能受益。

在 CPython 中，两种阶乘写法都会消耗调用栈。作者更喜欢较短的第一种写法，实际求阶乘可以直接用 `math.factorial()`。本章的 `lis.py` 没有实现正确尾调用，Norvig 更完整的 `lispy.py` 则实现了这一行为。

#### Python 和 JavaScript 对尾调用的取舍

Guido van Rossum 强调，若调试器只显示部分调用的栈帧，沿调用路径定位问题就更难。正确尾调用在 2015 年进入 ECMAScript 6 标准。按原书截至 2021 年 10 月的记录，Safari 使用的 WebKit 支持该特性，Chrome 和 Node.js 所用的 V8 则未实现。书中参考的兼容性表也显示，当时面向 JavaScript 的 TypeScript、ClojureScript 和 Babel 都未提供这项能力。作者看到的反对理由也多与调试有关：完整的调用轨迹对所有调试者都有用，而依靠尾递归写循环的人相对少。原书推荐 Graham Marlow 的《What happened to proper tail calls in JavaScript?》了解这场讨论。这段描述的是原书的实现快照。

递归仍适合遍历语法树之类自然递归的结构。Guido 在早先的文章中以约 1000 层的递归上限为例。这个数量通常足以递归走完普通语法树，但若为长列表里的每一项各增加一次递归调用，层数很快就会不够。作者认为，缺少正确尾调用比 `lambda` 的语法限制更影响在 Python 中采用函数式写法。

要看一个比 Norvig 的完整解释器更小的实现，可以读 `mylis_2`。它让 `evaluate()` 在循环里处理表达式。遇到处于尾位置的过程调用时，函数调用分支换成被调用过程的表达式和环境，下一轮直接处理该过程体。这样就能在 Python 中实现另一种语言的正确尾调用。作者说，他正是读了 Norvig 的代码才学会这一写法。它也表明，被解释语言的调用规则可以由解释器自行实现。 [作者的 lispy 源码](https://github.com/fluentpython/lispy)

#### Norvig 对模式匹配版 evaluate() 的看法

Norvig 建议为每个关键字设置一个 `case`，在分支里给语法错误提供更精确的提示，例如报告过程体为空。这样保留字在进入通用调用分支前就已经处理完，也就能移除通用分支的关键字守卫。作者说，给 `mylis` 增加功能时，很可能会采纳 Norvig 的建议。书中示例 18-17 则保留现有写法，因为它能和第 2 章的 `if/elif` 版本逐项对照，能展示更多模式匹配的功能，代码也更简洁。

### 本章重点自测

1. `with manager as value:` 中，`manager` 和 `value` 分别来自何处？
2. `__enter__()` 抛异常会调用同一对象的 `__exit__()` 吗？如果失败发生在 `as` 的解包时呢？
3. `__exit__()` 对异常返回真值会发生什么？嵌套管理器按什么顺序退出？
4. 为什么示例 18-5 遇到异常可能来不及恢复？`finally` 改变了什么？
5. 写出 `(* (/ a b) 100)` 的 Python AST，并说明什么时候才真正执行除法。
6. `(quote (/ 1 0))` 会执行除法吗？`if` 的两个候选分支都要计算吗？
7. 当前环境无 `x`，外层有 `x` 时，`define` 和 `set!` 分别改哪层？
8. 内部 `Procedure` 在创建它的外层调用结束后，如何读取那个调用的局部名字？
9. OR 模式的各备选项为什么要绑定同一组名字？守卫在哪一步执行？
10. 空迭代、每次都 `continue`、第一次就 `break`，哪些会走 `for` 的 `else`？
11. `try` 和 `else` 中分别抛出 `OSError`，同一层的 `except OSError` 能捕获哪次？
12. 同样是阶乘，为什么累积参数的写法处于尾位置？改成它会消除 CPython 调用栈增长吗？
13. 用 `ExitStack` 依次打开三个文件，第三个不存在。前两个的处理顺序是什么？业务块会执行吗？
14. 初始化函数需要打开多个文件，再让调用方继续使用。用 `ExitStack.pop_all()` 之后，哪个栈负责关闭？为什么不能把新栈丢掉？
15. 事务中插入第一条记录后，第二条校验失败。想保留这次失败的回滚，又让调用方继续处理下一批，事务和只抑制该校验异常的管理器该按怎样的顺序进入？
16. 本来捕获了 `factor = 2` 所在的环境。调用该闭包的函数有一个局部变量 `factor = 9`，随后定义环境中的值又被更新为 3。闭包每次会使用哪个值？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. `manager` 是 `with` 表达式得到的管理器。`value` 取自该管理器的 `__enter__()` 返回值。
2. 进入本身失败时不会调用；成功进入之后给目标解包失败时会调用，并传入异常。
3. 真值会抑制原异常。成功进入的管理器按进入次序的逆序退出。
4. 异常从暂停的 `yield` 处抛入，可能跳过其后的普通语句。`finally` 会沿正常和异常路径执行恢复。
5. `['*', ['/', 'a', 'b'], 100]`。求值器处理乘法实参时递归求值除法节点。
6. `quote` 原样返回子表达式。`if` 只求值选中的一个分支。
7. `define` 写当前环境第一层。`set!` 改最近已有绑定，这里是外层。
8. 过程保存定义环境的引用。调用时把本次参数映射接在它前面，随后沿链查找。
9. 分支体需要在任一备选项匹配成功后都能读取同一组名字。守卫在模式成功以后判断。
10. 前两种在最终耗尽时会执行 `else`。执行 `break` 跳过它。
11. 只捕获从同一层 `try` 主体传播出的那次。`else` 的异常继续向外传播。
12. 递归结果可直接返回，乘法发生在调用前。CPython 仍会为普通 Python 递归保留调用栈。
13. 第三个打开失败，业务块还未开始。退出时先关第二个，再关第一个，原来的 `FileNotFoundError` 向调用方传播。
14. 退出回调转移到新栈，原来的栈退出时已经没有这些回调了。调用方必须退出新栈的上下文或调用其 `close()`，才能保证按约定执行回调，回调不会因新栈被垃圾回收而自动执行。
15. 先进入抑制管理器，再进入事务。退出按逆序发生，事务先收到异常并回滚，随后外层抑制它。如果反过来，事务可能将已插入的记录提交。
16. 更新前用 2，更新后用 3。闭包沿定义环境的链查找自由变量，这里保存的是可变环境的引用。调用方的 9 不在那条链上。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-89d91b46cc-1/">第 19 章 Python 中的并发模型</a>
