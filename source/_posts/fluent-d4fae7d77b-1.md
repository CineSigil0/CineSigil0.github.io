---
title: 第 7 章 函数是一等对象
date: '2026-11-30 08:10:00'
description: Python 学习笔记，第 7 章 函数是一等对象。
cover: /images/covers/fluent-d4fae7d77b-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 6e87c8b54748e60e
obsidian_day: '2026-11-30'
obsidian_order: 11
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>可可多拉（第三世代）</li><li>可多拉（第三世代）</li><li>波士可多拉（第三世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-19f2e12bc7-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-cedf2cb169-1/">下一章</a>

## 函数对象、高阶函数与 lambda

### 本章重点线索

- 从 `fact = factorial` 开始，分辨传递函数对象和执行函数调用。
- 从 `sorted(key=...)` 理解高阶函数如何把排序流程与排序规则分开。
- 从 `BingoCage` 观察带状态的可调用对象；用 `callable()` 判断对象是否支持调用。
- 从 `tag()` 读懂形参分类和实参解包；用 `operator` 与 `partial` 把已有逻辑接到新接口。

> 无论别人怎么看、怎么说，我从来没觉得 Python 深受函数式语言影响。我更熟悉 C 和 Algol 68 这样的命令式语言。虽然我把函数做成了一等对象，但我并没有把 Python 看作一门函数式编程语言。
>
> ——Guido van Rossum，Python 的「仁慈的终身独裁者」（BDFL），见其博客 The History of Python 的《Python 的“函数式”特性从何而来》。

在 Python 中，函数是一等对象。编程语言研究者用以下条件描述一等对象。

- 可以在运行时创建。
- 可以绑定到变量名或存入数据结构。
- 可以作为实参传给函数。
- 可以作为函数的结果返回。

整数、字符串和字典也都是 Python 的一等对象。这件事本身并不神秘。函数是一等对象，是 Clojure、Elixir 和 Haskell 等函数式语言的基本特性。这一能力也实用到被 JavaScript、Go 及 Java（从 JDK 8 起）采用。这些语言通常都不把自己称为函数式语言。Java 的对应机制是通过 lambda 或方法引用取得函数式接口的实例；它与 Python 的函数对象模型有所不同。

本章及原书第三篇的大部分内容，都探索把函数当作对象的实际用途。


<aside class="fluent-callout" data-kind="note"><strong>「一等函数」是简称</strong>

英文常把「函数是一等对象」简写成 first-class functions。这种说法容易使人以为函数内部还有等级。在 Python 里，所有函数都是一等对象。

</aside>


### 本章有哪些新增内容

第一版把「九类可调用对象」一节称为「七类可调用对象」。新增的两类是原生协程函数与异步生成器函数，分别引入于 Python 3.5 和 3.6。本章为了完整性列出它们，第 21 章详述。

「仅限位置的形参」也是新增小节，介绍 Python 3.8 起可用于自定义函数的语法。运行时访问函数标注的讨论移到。第一版写作时 PEP 484 尚在讨论，标注的用途并不统一。Python 3.5 引入了 PEP 484 的类型提示约定，所以现在把它放在类型提示的讨论里。Python 运行时仍允许标注存在而不自动执行类型检查。


<aside class="fluent-callout" data-kind="note"><strong>深入阅读</strong>

第一版关于函数对象内省的细节有些偏低层，影响本章主线。作者将这些内容并入配套网站的文章。[Introspection of Function Parameters](https://www.fluentpython.com/extra/function-introspection/)

</aside>


下面看 Python 函数为什么具备完整的对象能力。

### 把函数当作对象

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-d73907bbc2-1/">先修 · Python 函数</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-42dd33574b-1/">先修 · 调用栈与帧</a>

示例 7-1 在交互控制台定义函数、调用它、读它的 `__doc__` 属性，再查看函数对象本身的类型。

**示例 7-1 · 创建和测试函数，查看文档字符串与类型**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def factorial(n):</span>
<span class="terminal-input">...     &quot;&quot;&quot;returns n!&quot;&quot;&quot;</span>
<span class="terminal-input">...     return 1 if n &lt; 2 else n * factorial(n - 1)</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; factorial(42)</span>
<span class="terminal-output">1405006117752879898543142606244511569936384000000000</span>
<span class="terminal-input">&gt;&gt;&gt; factorial.__doc__</span>
<span class="terminal-output">&#39;returns n!&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; type(factorial)</span>
<span class="terminal-output">&lt;class &#39;function&#39;&gt;</span></code></pre>


执行 `def` 时，函数对象就在运行时被创建，名字 `factorial` 随之绑定到它。调用表达式 `factorial(42)` 会执行函数体。函数是 `function` 类的实例，`__doc__` 是它的属性之一。内置的 `help()` 生成帮助信息时会使用它，如图 7-1 所示。

<img src="/images/fluent-python/a0643cbca2e60b87.webp" alt="图7-1 函数帮助">

*图 7-1 · 在交互控制台调用 `help(factorial)`。帮助页显示函数签名 `factorial(n)`，说明取自文档字符串 `returns n!`。*

示例 7-2 展示函数作为一等对象的两个用法。可以把 `factorial` 绑定到另一个名字 `fact` 并通过这个名字调用，也可以把它传给 `map`。在单输入形式 `map(function, iterable)` 中，第二个实参可以是任意可迭代对象。每次取输出项，`map` 都从输入取出下一项并调用函数。原书正文写作 `range(10)`，下方的会话和结果实际使用 `range(11)`。

**示例 7-2 · 通过别名调用 factorial，把它作为实参传递**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; fact = factorial</span>
<span class="terminal-input">&gt;&gt;&gt; fact</span>
<span class="terminal-output">&lt;function factorial at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; fact(5)</span>
<span class="terminal-output">120</span>
<span class="terminal-input">&gt;&gt;&gt; map(factorial, range(11))</span>
<span class="terminal-output">&lt;map object at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; list(map(factorial, range(11)))</span>
<span class="terminal-output">[1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880, 3628800]</span></code></pre>


前两行展示函数对象的别名。表示形式中的十六进制地址随运行变化。后两次 `map` 创建各自的迭代器；最后一行的 `list()` 才消耗它来得到 0! 至 10!。可以把函数当作值传递，是函数式写法的基础。高阶函数是其中一个典型特征。

### 高阶函数

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7dfd634861-1/">概念 · 高阶函数与回调接口</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-1/#list-sort-%E4%B8%8E%E5%86%85%E7%BD%AE%E5%87%BD%E6%95%B0-sorted">复习 · sorted</a>

接受函数作为实参或返回函数的函数称为**高阶函数**。这里的 API 往往也接受遵守所需调用约定的其他可调用对象。上面的 `map` 就是高阶函数。内置函数 `sorted` 也是；它的可选参数 `key` 接收一个函数，为每项产生用来排序的键。比如按词长排序时，可以传入 `len`。

**示例 7-3 · 按单词长度排序**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; fruits = [&#39;strawberry&#39;, &#39;fig&#39;, &#39;apple&#39;, &#39;cherry&#39;, &#39;raspberry&#39;, &#39;banana&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(fruits, key=len)</span>
<span class="terminal-output">[&#39;fig&#39;, &#39;apple&#39;, &#39;cherry&#39;, &#39;banana&#39;, &#39;raspberry&#39;, &#39;strawberry&#39;]</span></code></pre>


任何能够接收一个元素并产生可互相比较的键的函数都可以用在这里。例如编写押韵词典时，可以按反转后的拼写排序。词本身保持原样，反转只用来构造排序键，所以两个以 berry 结尾的词会排到相邻的位置。

**示例 7-4 · 按反转后的拼写排序**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def reverse(word):</span>
<span class="terminal-input">...     return word[::-1]</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; reverse(&#39;testing&#39;)</span>
<span class="terminal-output">&#39;gnitset&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(fruits, key=reverse)</span>
<span class="terminal-output">[&#39;banana&#39;, &#39;apple&#39;, &#39;fig&#39;, &#39;raspberry&#39;, &#39;strawberry&#39;, &#39;cherry&#39;]</span></code></pre>


函数式编程中有几个著名的高阶函数，分别是 `map`、`filter`、`reduce` 和 `apply`。Python 2.3 弃用了 `apply`，Python 3 移除了它。要使用一组动态准备的实参调用函数，可以直接写 `fn(*args, **kwargs)`，相当于过去的 `apply(fn, args, kwargs)`。其余三个仍能使用，但它们的许多用途有更直观的表达方式。

#### map、filter 和 reduce 的现代替代写法

函数式语言通常提供这些操作，名字可能不同。Python 3 的 `map` 和 `filter` 仍是内置函数。列表推导式和生成器表达式出现后，用一条表达式就可以把筛选和变换写在一起，读者也能直接看出变换和过滤的规则。

**示例 7-5 · 用 map、filter 与列表推导式生成阶乘列表**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; list(map(factorial, range(6)))</span>
<span class="terminal-output">[1, 1, 2, 6, 24, 120]</span>
<span class="terminal-input">&gt;&gt;&gt; [factorial(n) for n in range(6)]</span>
<span class="terminal-output">[1, 1, 2, 6, 24, 120]</span>
<span class="terminal-input">&gt;&gt;&gt; list(map(factorial, filter(lambda n: n % 2, range(6))))</span>
<span class="terminal-output">[1, 6, 120]</span>
<span class="terminal-input">&gt;&gt;&gt; [factorial(n) for n in range(6) if n % 2]</span>
<span class="terminal-output">[1, 6, 120]</span></code></pre>


前两种从 0! 算到 5!，后两种只计算奇数的阶乘。第一种用 `map`，第二种用列表推导式完成同一件事。第四种在推导式里直接写奇数条件，省去了第三种 `filter` 所需的 `lambda`。在 Python 3，`map` 和 `filter` 返回惰性迭代器。生成器表达式也支持按需取值，适合直接替代这类惰性计算；在 Python 2，它们返回列表，所以列表推导式更接近当时的结果类型。


<aside class="fluent-callout" data-kind="note"><strong>术语校对</strong>

迭代器是共同类别。Python 3 的 `map` 和 `filter` 各自有自己的迭代器类型；生成器表达式会产生生成器对象。

</aside>


`reduce` 在 Python 2 是内置函数，Python 3 将它移入 `functools`。它常被用来累加，但 2003 年发布的 Python 2.3 已经提供了专门做加总的 `sum`。对这样的任务，`sum` 更简洁，性能也通常更好。

**示例 7-6 · 用 reduce 或 sum 把 0 到 99 加起来**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from functools import reduce</span>
<span class="terminal-input">&gt;&gt;&gt; from operator import add</span>
<span class="terminal-input">&gt;&gt;&gt; reduce(add, range(100))</span>
<span class="terminal-output">4950</span>
<span class="terminal-input">&gt;&gt;&gt; sum(range(100))</span>
<span class="terminal-output">4950</span></code></pre>


`reduce` 将两项操作应用于当前累计结果和下一项，直到消费完输入。这里用 `operator.add` 省去一个只做加法的小函数。同一任务用 `sum` 可直接表达。其他内置归约操作还包括：

- `all(iterable)` 在所有元素都为真值时返回 `True`。遇到假值即可停止，空输入返回 `True`。
- `any(iterable)` 在至少一个元素为真值时返回 `True`。遇到真值即可停止，空输入返回 `False`。

用持续演进的向量例子解释 `reduce`，第 630 页在讨论可迭代对象时汇总归约函数。向高阶函数传参时，有时需要临时写一个小函数，于是引出匿名函数。

### 匿名函数

`lambda` 在表达式中创建一个匿名函数。它的函数体必须是一个表达式，所以 `while`、`try` 和普通赋值语句 `=` 都不能直接放进去。赋值表达式 `:=` 在语法允许的位置可用，例如 `lambda x: (y := x + 1)`。代码一旦复杂到需要这类技巧，作者建议用 `def` 写出有名字的函数。

匿名函数最适合用作高阶函数的短小实参。下面重写押韵词典的例子，省去单独定义 `reverse`。

**示例 7-7 · 用 lambda 生成反转拼写的排序键**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; fruits = [&#39;strawberry&#39;, &#39;fig&#39;, &#39;apple&#39;, &#39;cherry&#39;, &#39;raspberry&#39;, &#39;banana&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(fruits, key=lambda word: word[::-1])</span>
<span class="terminal-output">[&#39;banana&#39;, &#39;apple&#39;, &#39;fig&#39;, &#39;raspberry&#39;, &#39;strawberry&#39;, &#39;cherry&#39;]</span></code></pre>


离开这种小范围，语法限制容易使匿名函数难以阅读，甚至无法表达要求。作者推荐 Fredrik Lundh 的重构步骤。


<aside class="fluent-callout" data-kind="tip"><strong>Fredrik Lundh 的 lambda 重构法</strong>

1. 写一句注释，说明这个 `lambda` 到底在做什么。
2. 从注释提炼一个能表达用途的名字。
3. 用这个名字和 `def` 写出函数。
4. 移除已被函数名表达的注释。

这组步骤出自《Functional Programming HOWTO》。

</aside>


`lambda` 是一种语法简写，求值时会创建函数对象，`def` 也创建同一类对象。下面概览其他可调用对象。

## 可调用对象与调用协议

### 九类可调用对象

调用运算符 `()` 也可用于函数以外的对象。可以用内置函数 `callable(obj)` 检查对象是否支持调用。原书按 Python 3.9 数据模型归纳出以下九类。对具体参数的适配仍要另行确认；即使 `callable(obj)` 为真，调用也可能报错。

| 类别 | 行为 |
| --- | --- |
| 用户定义的函数 | 用 `def` 或 `lambda` 创建。 |
| 内置函数 | 如 `len` 或 `time.strftime`；在 CPython 中，这些示例用 C 实现。 |
| 内置方法 | 如 `dict.get`；CPython 以 C 实现这类方法。 |
| 方法 | 类体内定义的普通函数，经实例访问时通常得到绑定方法，调用时会传入这个实例。 |
| 类 | 默认的类调用流程先请求 `__new__` 构造实例。若结果是该类的实例（包括子类实例），通常再通过 `__init__` 初始化，最后返回对象。调用表达式本身不需要 `new` 关键字。 |
| 类实例 | 类型提供 `__call__` 时，可用调用语法执行相应逻辑。 |
| 生成器函数 | 普通函数体出现 `yield` 时，调用得到生成器对象，再用迭代协议推进。 |
| 原生协程函数 | 用不含 `yield` 的 `async def` 定义；调用得到协程对象。Python 3.5 引入。 |
| 异步生成器函数 | `async def` 函数体含有 `yield`；调用得到异步生成器，常用 `async for` 推进。Python 3.6 引入。 |

类还可通过改变 `__new__` 影响返回值，原书在给了例子。生成器函数、原生协程函数和异步生成器函数的调用会得到需要继续驱动的对象。同步生成器通常交给迭代操作，原生协程和异步生成器通常在 `asyncio` 等异步运行环境中使用。调用这些函数得到的是负责控制后续执行的对象。应用数据在后续迭代、等待或驱动过程中才会产生。第 17 章介绍迭代器及生成器，第 21 章详述异步编程。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; abs, str, &#39;Ni!&#39;</span>
<span class="terminal-output">(&lt;built-in function abs&gt;, &lt;class &#39;str&#39;&gt;, &#39;Ni!&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; [callable(obj) for obj in (abs, str, &#39;Ni!&#39;)]</span>
<span class="terminal-output">[True, True, False]</span></code></pre>


### 用户定义的可调用类型

当类型实现 `__call__`，它的实例就可以像函数一样调用。下面的 `BingoCage` 接受可迭代对象，复制成自己的列表，把顺序洗乱，每次调用取走一个元素。`random.choice` 每次只选出一项，选中的位置仍留在原集合。这个抽奖箱则会移除已经选中的位置，因此只要初始值互不相同，耗尽前就不会抽到重复的值。

**示例 7-8 · bingocall.py，从打乱的列表中取出元素**

```python
import random


class BingoCage:

    def __init__(self, items):
        self._items = list(items)
        random.shuffle(self._items)

    def pick(self):
        try:
            return self._items.pop()
        except IndexError:
            raise LookupError('pick from empty BingoCage')

    def __call__(self):
        return self.pick()
```

`list(items)` 构造内部容器，所以洗牌只改变内部列表的位置顺序。它是<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-887b2ff8e8-1/">浅拷贝</a>，元素对象仍共享。抽空后，`pick()` 把底层的 `IndexError` 转成带明确消息的 `LookupError`。`bingo()` 会通过 `__call__` 转发到 `bingo.pick()`。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; bingo = BingoCage(range(3))</span>
<span class="terminal-input">&gt;&gt;&gt; first = bingo.pick()</span>
<span class="terminal-input">&gt;&gt;&gt; second = bingo()</span>
<span class="terminal-input">&gt;&gt;&gt; first in range(3) and second in range(3) and first != second</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; callable(bingo)</span>
<span class="terminal-output">True</span></code></pre>


原书的一次抽签先得到 `1`，再得到 `0`。每次运行的顺序可能不同，因此上面的交互检查结果在范围内且互不相同，并用 `callable(bingo)` 确认实例是可调用对象。实现 `__call__` 适合保存跨调用状态，如抽签池中尚未抽出的项目，也适合把复杂工作分解成多个方法。装饰器本身需要可调用，带缓存的装饰器也可能要保存昂贵计算的结果。函数式写法可以通过闭包保留状态。第 9 章详述闭包和装饰器。

## 参数绑定与函数式工具

### 从位置形参到仅限关键字的形参

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-2028749f45-1/">概念 · 函数签名与实参绑定</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-782fb18381-1/#%E5%87%BD%E6%95%B0%E3%80%81%E5%8F%82%E6%95%B0%E4%B8%8E%E5%9B%9E%E8%B0%83">速查 · 函数、参数与回调</a>

Python 的函数签名可以精细控制实参绑定方式。调用时可用 `*` 展开可迭代对象为位置实参，用 `**` 展开映射为关键字实参。定义中也使用这两个符号，作用是收集没有被普通形参接收的实参。下面用 `tag` 演示。

**示例 7-9 · tag 生成 HTML 元素，借 class_ 接收 class 属性**

```python
def tag(name, *content, class_=None, **attrs):
    """Generate one or more HTML tags"""
    if class_ is not None:
        attrs['class'] = class_
    attr_pairs = (f' {attr}="{value}"' for attr, value
                  in sorted(attrs.items()))
    attr_str = ''.join(attr_pairs)
    if content:
        elements = (f'<{name}{attr_str}>{c}</{name}>' for c in content)
        return '\n'.join(elements)
    else:
        return f'<{name}{attr_str} />'
```


<aside class="fluent-callout" data-kind="note"><strong>工程边界</strong>

这是演示形参语法的教学函数，直接拼接了输入文本。在应用中生成包含用户输入的 HTML，应使用支持自动转义的模板或具备上下文转义的渲染组件。

</aside>


**示例 7-10 · tag 的几种传参方式**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; tag(&#39;br&#39;)</span>
<span class="terminal-output">&#39;&lt;br /&gt;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; tag(&#39;p&#39;, &#39;hello&#39;)</span>
<span class="terminal-output">&#39;&lt;p&gt;hello&lt;/p&gt;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; print(tag(&#39;p&#39;, &#39;hello&#39;, &#39;world&#39;))</span>
<span class="terminal-output">&lt;p&gt;hello&lt;/p&gt;</span>
<span class="terminal-output">&lt;p&gt;world&lt;/p&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; tag(&#39;p&#39;, &#39;hello&#39;, id=33)</span>
<span class="terminal-output">&#39;&lt;p id=&quot;33&quot;&gt;hello&lt;/p&gt;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; print(tag(&#39;p&#39;, &#39;hello&#39;, &#39;world&#39;, class_=&#39;sidebar&#39;))</span>
<span class="terminal-output">&lt;p class=&quot;sidebar&quot;&gt;hello&lt;/p&gt;</span>
<span class="terminal-output">&lt;p class=&quot;sidebar&quot;&gt;world&lt;/p&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; tag(content=&#39;testing&#39;, name=&#39;img&#39;)</span>
<span class="terminal-output">&#39;&lt;img content=&quot;testing&quot; /&gt;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; my_tag = &#123;&#39;name&#39;: &#39;img&#39;, &#39;title&#39;: &#39;Sunset Boulevard&#39;,</span>
<span class="terminal-input">...           &#39;src&#39;: &#39;sunset.jpg&#39;, &#39;class&#39;: &#39;framed&#39;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; tag(**my_tag)</span>
<span class="terminal-output">&#39;&lt;img class=&quot;framed&quot; src=&quot;sunset.jpg&quot; title=&quot;Sunset Boulevard&quot; /&gt;&#39;</span></code></pre>


只提供标签名时，函数生成无正文的标签。标签名后面的额外位置实参收进元组 `content`，其余关键字实参收进字典 `attrs`。`class_` 只接受关键字实参。`tag(content='testing', name='img')` 里的 `name` 绑定到常规形参，而键 `content` 收进 `attrs`，因为 `*content` 专收位置实参。`tag(**my_tag)` 把映射的条目作为关键字实参，字符串键 `'class'` 可由 `**attrs` 接收。这里的 `'class'` 是映射的字符串键，不会被解释成 Python 的保留字。

<img src="/images/fluent-python/e5787d8bfcdf77bb.webp" alt="学习补图7-A 一次调用怎样绑定参数">

*学习补图 · `tag('p', '你好', class_='note', id=7)` 进入函数体前，`name='p'`、`content=('你好',)`、`class_='note'`、`attrs={'id': 7}`。*


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 两份配置怎样交给函数</strong>

`fn(**defaults, **overrides)` 在两份映射含相同键时会报 `TypeError`。若接口明确允许覆盖，可先用 `defaults | overrides` 合并，再把结果交给函数。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-2028749f45-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E9%BB%98%E8%AE%A4%E9%85%8D%E7%BD%AE%E4%B8%8E%E6%9C%AC%E6%AC%A1%E8%A6%86%E7%9B%96">报表配置实操</a>，检查参数绑定失败时函数体是否执行，以及默认值何时补齐。

</aside>


仅限关键字的形参是 Python 3 引入的特性。它们位于收集位置实参的形参之后，例如 `*content` 后面的 `class_`。如果不需要收集额外位置实参，也可以放一个单独的 `*`。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def f(a, *, b):</span>
<span class="terminal-input">...     return a, b</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; f(1, b=2)</span>
<span class="terminal-output">(1, 2)</span>
<span class="terminal-input">&gt;&gt;&gt; f(1, 2)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">TypeError: f() takes 1 positional argument but 2 were given</span></code></pre>


`b` 在这里是必传的。仅限关键字的性质限定传入方式；有没有默认值决定能不能省略。

#### 仅限位置的形参

从 Python 3.8 起，可在自定义函数签名里用 `/` 标出仅限位置的形参。内置函数早已可以采用这种形式。例如 `divmod(10, 4)` 返回 `(2, 2)`，`divmod(a=10, b=4)` 则抛出 `TypeError`。下面用同样的签名实现一个版本。

```python
def divmod(a, b, /):
    return (a // b, a % b)
```

`/` 左侧的形参只能按位置绑定。右侧形参继续按其各自的形式绑定。Python 3.7 及更早版本解析这种自定义签名时会报语法错误。若想让 `tag` 的 `name` 只从位置取得，可以这样改签名。

```python
def tag(name, /, *content, class_=None, **attrs):
    ...
```

此时 `tag(name='img')` 会因缺少位置形参而失败。若已经传了位置标签名，再传 `name='cover'`，后者可以被 `**attrs` 收集。可以用只返回绑定结果的短函数亲手观察。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; def inspect_tag(name, /, **attrs):</span>
<span class="terminal-input">...     return name, attrs</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; inspect_tag(&#39;img&#39;, name=&#39;cover&#39;)</span>
<span class="terminal-output">(&#39;img&#39;, &#123;&#39;name&#39;: &#39;cover&#39;&#125;)</span></code></pre>


这类签名的用途和更多例子可见 Python 3.8 更新说明及 PEP 570。余下内容讨论标准库中支持函数式写法的工具。[PEP 570 · 仅限位置的形参](https://peps.python.org/pep-0570/)

### 函数式编程工具包

Guido 说明，设计 Python 时并未把它定位成函数式编程语言。不过，凭借一等函数、模式匹配，以及 `operator` 和 `functools` 等标准库模块，仍可以在许多地方采用函数式写法。

#### operator 模块

函数式写法中，有时要把算术运算当作函数传递。比如要避开递归，靠连续相乘来算阶乘。原书从 `sum` 的类比出发，先用 `reduce` 搭配一个接受两数的乘法函数演示这一过程。

**示例 7-11 · 用 reduce 和匿名函数计算阶乘**

```python
from functools import reduce


def factorial(n):
    return reduce(lambda a, b: a * b, range(1, n + 1))
```

`operator` 把许多运算符对应的操作提供为函数，所以简单的 `lambda a, b: a * b` 可以写成 `operator.mul`。

**示例 7-12 · 用 reduce 和 operator.mul 计算阶乘**

```python
from functools import reduce
from operator import mul


def factorial(n):
    return reduce(mul, range(1, n + 1))
```


<aside class="fluent-callout" data-kind="note"><strong>校对及边界</strong>

保留原书两个练习的实现。它们需要 `n >= 1`；`n == 0` 时空输入且没有初始值，会引发 `TypeError`。要用归约算出 `0! == 1`，可先校验 `n` 再写 `reduce(mul, range(1, n + 1), 1)`。同版 Python 还提供 `math.prod()`（3.8 起，默认以 1 起算）和专用的 `math.factorial()`。

</aside>


`operator` 还能代替一些只取元素或属性的短小 `lambda`。 `itemgetter` 和 `attrgetter` 都是可调用对象工厂。 `itemgetter(1)` 生成一个取下标 1 的可调用对象，相当于 `lambda fields: fields[1]`。本例按国家代码（下标 1）排序。

**示例 7-13 · 用 itemgetter 按元组字段排序**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; metro_data = [</span>
<span class="terminal-input">...     (&#39;Tokyo&#39;, &#39;JP&#39;, 36.933, (35.689722, 139.691667)),</span>
<span class="terminal-input">...     (&#39;Delhi NCR&#39;, &#39;IN&#39;, 21.935, (28.613889, 77.208889)),</span>
<span class="terminal-input">...     (&#39;Mexico City&#39;, &#39;MX&#39;, 20.142, (19.433333, -99.133333)),</span>
<span class="terminal-input">...     (&#39;New York-Newark&#39;, &#39;US&#39;, 20.104, (40.808611, -74.020386)),</span>
<span class="terminal-input">...     (&#39;São Paulo&#39;, &#39;BR&#39;, 19.649, (-23.547778, -46.635833)),</span>
<span class="terminal-input">... ]</span>
<span class="terminal-input">&gt;&gt;&gt; from operator import itemgetter</span>
<span class="terminal-input">&gt;&gt;&gt; for city in sorted(metro_data, key=itemgetter(1)):</span>
<span class="terminal-input">...     print(city)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">(&#39;São Paulo&#39;, &#39;BR&#39;, 19.649, (-23.547778, -46.635833))</span>
<span class="terminal-output">(&#39;Delhi NCR&#39;, &#39;IN&#39;, 21.935, (28.613889, 77.208889))</span>
<span class="terminal-output">(&#39;Tokyo&#39;, &#39;JP&#39;, 36.933, (35.689722, 139.691667))</span>
<span class="terminal-output">(&#39;Mexico City&#39;, &#39;MX&#39;, 20.142, (19.433333, -99.133333))</span>
<span class="terminal-output">(&#39;New York-Newark&#39;, &#39;US&#39;, 20.104, (40.808611, -74.020386))</span></code></pre>


向 `itemgetter` 传入多个下标，返回的可调用对象会把所取的值组成元组，适合多键排序。例如下面得到以国家代码为第一项、城市名为第二项的排序键。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; cc_name = itemgetter(1, 0)</span>
<span class="terminal-input">&gt;&gt;&gt; for city in metro_data:</span>
<span class="terminal-input">...     print(cc_name(city))</span>
<span class="terminal-input">...</span>
<span class="terminal-output">(&#39;JP&#39;, &#39;Tokyo&#39;)</span>
<span class="terminal-output">(&#39;IN&#39;, &#39;Delhi NCR&#39;)</span>
<span class="terminal-output">(&#39;MX&#39;, &#39;Mexico City&#39;)</span>
<span class="terminal-output">(&#39;US&#39;, &#39;New York-Newark&#39;)</span>
<span class="terminal-output">(&#39;BR&#39;, &#39;São Paulo&#39;)</span></code></pre>


因为 `itemgetter` 使用 `[]`，它既支持序列，也支持映射及其他实现 `__getitem__` 的类型。 `attrgetter` 按名字读取属性。多个名字会得到元组。名字如果含点号，它会逐级沿属性访问。示例 7-14 创建嵌套的命名元组来展示这点。

**示例 7-14 · 用 attrgetter 处理由 metro_data 构造的命名元组列表**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from collections import namedtuple</span>
<span class="terminal-input">&gt;&gt;&gt; LatLon = namedtuple(&#39;LatLon&#39;, &#39;lat lon&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; Metropolis = namedtuple(&#39;Metropolis&#39;, &#39;name cc pop coord&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; metro_areas = [Metropolis(name, cc, pop, LatLon(lat, lon))</span>
<span class="terminal-input">...     for name, cc, pop, (lat, lon) in metro_data]</span>
<span class="terminal-input">&gt;&gt;&gt; metro_areas[0]</span>
<span class="terminal-output">Metropolis(name=&#39;Tokyo&#39;, cc=&#39;JP&#39;, pop=36.933, coord=LatLon(lat=35.689722, lon=139.691667))</span>
<span class="terminal-input">&gt;&gt;&gt; metro_areas[0].coord.lat</span>
<span class="terminal-output">35.689722</span>
<span class="terminal-input">&gt;&gt;&gt; from operator import attrgetter</span>
<span class="terminal-input">&gt;&gt;&gt; name_lat = attrgetter(&#39;name&#39;, &#39;coord.lat&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; for city in sorted(metro_areas, key=attrgetter(&#39;coord.lat&#39;)):</span>
<span class="terminal-input">...     print(name_lat(city))</span>
<span class="terminal-input">...</span>
<span class="terminal-output">(&#39;São Paulo&#39;, -23.547778)</span>
<span class="terminal-output">(&#39;Mexico City&#39;, 19.433333)</span>
<span class="terminal-output">(&#39;Delhi NCR&#39;, 28.613889)</span>
<span class="terminal-output">(&#39;Tokyo&#39;, 35.689722)</span>
<span class="terminal-output">(&#39;New York-Newark&#39;, 40.808611)</span></code></pre>


`LatLon` 表示经纬度，`Metropolis` 表示城市记录。列表推导式嵌套解包每条记录，用 `lat` 与 `lon` 生成 `coord`。访问 `metro_areas[0].coord.lat` 可取出第一条的纬度。循环用 `attrgetter('coord.lat')` 排序，再用前面建好的 `name_lat` 显示城市名和纬度。

原书使用 `dir()` 查看 `operator` 的名字，过滤以下划线开头的实现细节。在 CPython 3.10.13 上得到下列结果。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import operator</span>
<span class="terminal-input">&gt;&gt;&gt; [name for name in dir(operator) if not name.startswith(&#39;_&#39;)]</span>
<span class="terminal-output">[&#39;abs&#39;, &#39;add&#39;, &#39;and_&#39;, &#39;attrgetter&#39;, &#39;concat&#39;, &#39;contains&#39;, &#39;countOf&#39;, &#39;delitem&#39;, &#39;eq&#39;, &#39;floordiv&#39;, &#39;ge&#39;, &#39;getitem&#39;, &#39;gt&#39;, &#39;iadd&#39;, &#39;iand&#39;, &#39;iconcat&#39;, &#39;ifloordiv&#39;, &#39;ilshift&#39;, &#39;imatmul&#39;, &#39;imod&#39;, &#39;imul&#39;, &#39;index&#39;, &#39;indexOf&#39;, &#39;inv&#39;, &#39;invert&#39;, &#39;ior&#39;, &#39;ipow&#39;, &#39;irshift&#39;, &#39;is_&#39;, &#39;is_not&#39;, &#39;isub&#39;, &#39;itemgetter&#39;, &#39;itruediv&#39;, &#39;ixor&#39;, &#39;le&#39;, &#39;length_hint&#39;, &#39;lshift&#39;, &#39;lt&#39;, &#39;matmul&#39;, &#39;methodcaller&#39;, &#39;mod&#39;, &#39;mul&#39;, &#39;ne&#39;, &#39;neg&#39;, &#39;not_&#39;, &#39;or_&#39;, &#39;pos&#39;, &#39;pow&#39;, &#39;rshift&#39;, &#39;setitem&#39;, &#39;sub&#39;, &#39;truediv&#39;, &#39;truth&#39;, &#39;xor&#39;]</span></code></pre>


这 54 个名字大多望文可知。`iadd`、`iand` 等带 `i` 前缀的函数执行对应增强赋值的就地运算阶段。对象类型可以实现原地修改，例如列表的 `iadd`；如果原地运算不可用，Python 会走普通二元运算的回退规则。这些函数返回运算结果，增强赋值语句本身还会把结果写回目标。参见<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-de71fad850-1/">操作数栈与增强赋值</a>。

这里最后介绍 `methodcaller`。它也临时构造一个可调用对象，调用时按名字在传入的对象上找到方法，然后传入预先给定的实参。

**示例 7-15 · 用 methodcaller 调用方法并预设实参**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from operator import methodcaller</span>
<span class="terminal-input">&gt;&gt;&gt; s = &#39;The time has come&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; upcase = methodcaller(&#39;upper&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; upcase(s)</span>
<span class="terminal-output">&#39;THE TIME HAS COME&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; hyphenate = methodcaller(&#39;replace&#39;, &#39; &#39;, &#39;-&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; hyphenate(s)</span>
<span class="terminal-output">&#39;The-time-has-come&#39;</span></code></pre>


第一个调用是为了示范。如果只想把 `str.upper` 当作函数用，也可以从类上取得方法，直接把字符串传进去。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; str.upper(s)</span>
<span class="terminal-output">&#39;THE TIME HAS COME&#39;</span></code></pre>


第二个调用展示了部分应用，预先指定了 `replace` 的两个调用实参。生成的可调用对象仍要接收一个字符串作为方法的接收者。下一节介绍更通用的部分应用工具。

#### 用 functools.partial 预绑定实参

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a021a0756e-1/">概念 · 部分应用与接口适配</a>

`functools` 提供多个高阶函数，其中一个是前面见到的 `reduce`。另一个是 `partial`。给它一个可调用对象及部分实参，它会构造一个新的可调用对象。原函数的签名与回调接口需要的签名不一致时，可以用它填好部分实参，让回调方传剩下那些。

**示例 7-16 · 把接收两个实参的函数适配到一参数回调**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from operator import mul</span>
<span class="terminal-input">&gt;&gt;&gt; from functools import partial</span>
<span class="terminal-input">&gt;&gt;&gt; triple = partial(mul, 3)</span>
<span class="terminal-input">&gt;&gt;&gt; triple(7)</span>
<span class="terminal-output">21</span>
<span class="terminal-input">&gt;&gt;&gt; list(map(triple, range(1, 10)))</span>
<span class="terminal-output">[3, 6, 9, 12, 15, 18, 21, 24, 27]</span></code></pre>


这里把 `mul` 的第一个位置实参设置为 3。单输入 `map` 每次只给回调传一个值，所以可直接传入 `triple`。更实用的例子来自第 4 章的 Unicode 规范化。处理多语种文本时，常在存储或比较前用 `unicodedata.normalize('NFC', s)`。反复调用时，可以提前传入规范化形式。

**示例 7-17 · 用 partial 构造便捷的 Unicode 规范化工具**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import unicodedata, functools</span>
<span class="terminal-input">&gt;&gt;&gt; nfc = functools.partial(unicodedata.normalize, &#39;NFC&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; s1 = &#39;café&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; s2 = &#39;cafe\u0301&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; s1, s2</span>
<span class="terminal-output">(&#39;café&#39;, &#39;café&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; s1 == s2</span>
<span class="terminal-output">False</span>
<span class="terminal-input">&gt;&gt;&gt; nfc(s1) == nfc(s2)</span>
<span class="terminal-output">True</span></code></pre>


两项在控制台看起来相同，第二项实际由字母 e 和 U+0301 组合重音组成。参见<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ed225abe7a-1/">Unicode 规范化和搜索键</a>。`partial` 的第一个实参是原可调用对象，后面还可以同时提供位置实参和关键字实参。下面用示例 7-9 的 `tag` 展示两种实参如何一起预绑定。原书先显示 `tag` 的函数表示，后面再看 `picture.func`，可以用来确认预绑定仍指向同一个函数。在本章控制台里继续使用同一个 `tag`；若分文件练习，可保存为 `tagger.py` 后用 `from tagger import tag`。

**示例 7-18 · 将 partial 用于 tag**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; tag</span>
<span class="terminal-output">&lt;function tag at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; from functools import partial</span>
<span class="terminal-input">&gt;&gt;&gt; picture = partial(tag, &#39;img&#39;, class_=&#39;pic-frame&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; picture(src=&#39;wumpus.jpeg&#39;)</span>
<span class="terminal-output">&#39;&lt;img class=&quot;pic-frame&quot; src=&quot;wumpus.jpeg&quot; /&gt;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; picture</span>
<span class="terminal-output">functools.partial(&lt;function tag at 0x...&gt;, &#39;img&#39;, class_=&#39;pic-frame&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; picture.func</span>
<span class="terminal-output">&lt;function tag at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; picture.args</span>
<span class="terminal-output">(&#39;img&#39;,)</span>
<span class="terminal-input">&gt;&gt;&gt; picture.keywords</span>
<span class="terminal-output">&#123;&#39;class_&#39;: &#39;pic-frame&#39;&#125;</span></code></pre>


`picture` 预先给出第一个位置实参 `'img'` 和关键字实参 `class_='pic-frame'`。返回的是 `functools.partial` 对象，属性 `func`、`args` 和 `keywords` 分别给出原可调用对象、预置位置实参和预置关键字实参。按本笔记采用的 Python 版本，调用时补充的位置实参接在预置位置实参后面，调用时传入的同名关键字会覆盖预置值。原书脚注指出，CPython 首选 C 实现，在它不可用时可使用纯 Python 实现，从 Python 3.4 起有这一后备写法。


<aside class="fluent-callout" data-kind="note"><strong>版本补注 · 在位置实参中留空</strong>

Python 3.14 新增 `functools.Placeholder`。例如 `partial(pow, Placeholder, 2)` 会先留出 `pow` 的第一个位置，为第二个位置预填 `2`。调用时用位置实参填满预留位置，例如传 `5` 得到 `25`。[Python 3.14 · functools.partial](https://docs.python.org/3.14/library/functools.html#functools.partial)

</aside>


`functools.partialmethod` 提供类似的实参预绑定，面向类定义中的方法，会参与方法绑定。 `functools` 也提供用于装饰函数的高阶函数，例如 `cache` 和 `singledispatch`。第 9 章会介绍这些函数及自定义装饰器。

### 本章小结

本章探索了 Python 函数的一等对象地位。函数可以绑定到名字、传给其他函数、存入数据结构。框架和工具还可以利用函数属性取得信息。

高阶函数是函数式编程的基本工具，在 Python 中也很常见。 `sorted`、`min`、`max` 和 `functools.partial` 都是常用例子。列表推导式、生成器表达式，以及 `sum`、`all` 和 `any` 等内置归约工具，让一些过去用 `map`、`filter` 和 `reduce` 才能简洁表达的写法有了其他选择。

按本笔记的归纳，自 Python 3.6 起共有九类可调用对象，既包括 `lambda` 创建的简单函数，也包括实现 `__call__` 的类实例。生成器函数和协程函数调用后交出可继续驱动的对象。可调用性可用 `callable()` 查询。函数形参语法也很灵活，包括仅限关键字、仅限位置以及标注。 `operator` 的工具与 `functools.partial` 可以减少为简单操作专门写 `lambda` 的需要。

### 延伸阅读

后续章节继续讨论函数对象。第 8 章专讲函数参数和返回值的类型提示，第 9 章深入讨论装饰器及其背后的闭包机制，第 10 章用一等函数简化一些经典面向对象设计模式。

- 《Python 语言参考》「标准类型层次结构」介绍这些可调用类型及其他内置类型。 [Python 数据模型](https://docs.python.org/3.10/reference/datamodel.html#the-standard-type-hierarchy)
- David Beazley 和 Brian K. Jones 的《Python Cookbook》第三版第 7 章，从另一个角度介绍本章及第 9 章的大部分主题。
- 想了解仅限关键字的形参为何引入、可用在哪里，可以读 [PEP 3102](https://peps.python.org/pep-3102/)。
- A. M. Kuchling 的《Functional Programming HOWTO》适合入门，重点是迭代器和生成器，也是第 17 章的主题。 [Python 官方文档](https://docs.python.org/3.10/howto/functional.html)
- Stack Overflow 上「Python: Why is functools.partial necessary?」有 Alex Martelli 的回答，有信息也有趣味。他是《Python in a Nutshell》的合著者。
- 作者从「Python 是一门函数式语言吗？」出发，写成演讲《Beyond Paradigms》，在 PyCaribbean、PyBay 及 PyConDE 分享过。他特别推荐柏林场的幻灯片和录像，也是在这场会上认识了本笔记的两位技术审阅者 Miroslav Šedivý 和 Jürgen Gmach。

### 作者题外话

#### Python 是函数式语言吗？

大约在 2000 年，作者到美国 Zope Corporation 参加 Zope 培训，Guido van Rossum 顺道进了教室。他并非授课教师。在之后的问答环节，有人问 Python 哪些功能来自其他语言。Guido 回答，Python 里的好东西全是从别处偷来的。

布朗大学计算机科学教授 Shriram Krishnamurthi 在论文《Teaching Programming Languages in a Post-Linnaean Age》开篇质疑编程语言「范式」分类的教学价值。他的意思是，现代语言设计者并不受这种过时分类拘束，教学何必对它如此执着？论文明确举出 Python、Ruby 和 Perl。设计者按需要借鉴特性，形成很难归进林奈式分类层级的混合体。与其先给语言贴范式标签，Krishnamurthi 认为更有用的做法是把语言视为多种特性的组合。这个观点启发了作者的《Beyond Paradigms》演讲。

让函数成为一等对象，即使并非 Guido 的目标，也为 Python 中的函数式编程敞开了门。Guido 在《Python 的“函数式”特性从何而来》里说，`map`、`filter` 和 `reduce` 是引入 `lambda` 的动机。按 CPython 源码的 `Misc/HISTORY`，Amrit Prem 在 1994 年为 Python 1.0 一起贡献了它们。

`map`、`filter` 和 `reduce` 之类的函数最早出现在 Lisp。Lisp 把各种结构写成表达式，所以它的 `lambda` 几乎不限能写什么。Python 用以语句为主的语法，表达式中不能直接嵌套 `try` 这样的语句。这是作者写 `lambda` 时常想念的功能，也是他眼里 Python 语法可读性所付的代价。作者顺带提到网上粘贴代码丢失缩进的烦恼。Lisp 优点很多，不过在作者看来，可读性并非其中之一。

有趣的是，向另一门函数式语言 Haskell 借来的列表推导式，大大减少了使用 `map`、`filter` 和 `lambda` 的场合。除匿名函数语法的限制外，作者认为另一个较大的障碍是缺少尾调用消除。采用这种优化时，递归调用如果处于尾位置，执行器可以复用当前调用所占的栈空间。只有调用结果能直接作为当前函数的结果返回，才处在尾位置。Guido 在《Tail Recursion Elimination》一文里说明这种优化不适合 Python 的理由。除了技术论证，文章前三条最重要的理由谈的都是易用性。作者认为 Python 易用、易学、易教，有 Guido 的设计取舍在里面。Python 的设计目标并非成为一门函数式语言，但它借用了函数式语言里一些好用的做法。

#### 匿名函数的问题

除了 Python 特有的语法约束，匿名函数还有一个在各种语言里都会出现的缺点：它们没有能说明用途的名字。作者说这话半开玩笑。函数有名字，堆栈跟踪更容易读。匿名函数作为简写写起来有趣方便，但一旦层层嵌套，例如 Node.js 上某些 JavaScript 写法，调试和处理错误会变难。

作者认为 Python 的异步编程较有结构，可能正因为有限的 `lambda` 语法限制了滥用，促使程序员用更明确的写法。现代异步 API 中的 Promise、Future、Deferred 与协程，为脱离所谓的「回调地狱」提供了办法。作者拿三个异步术语开了句玩笑：他「答应」会在「将来」多写些异步编程，不过眼下只好「推迟」到第 21 章。

### 本章重点自测

1. `fact = factorial` 与 `fact = factorial(5)` 分别把什么绑定给 `fact`？
2. 为什么 `sorted(fruits, key=len)` 属于高阶函数的应用？排序结果中存的是什么？
3. 怎样用生成器表达式替代 `map(factorial, filter(lambda n: n % 2, range(6)))`？
4. 为什么 `callable(bingo)` 为真，但抽空后 `bingo()` 仍会失败？
5. 调用 `tag('p', 'hello', class_='sidebar', id=33)` 时，四类形参分别得到什么？
6. `def f(name, /, **attrs): ...` 能否接受 `f('img', name='cover')`？两个字符串分别去哪里？
7. 如何用 `itemgetter` 从字典记录构造两个排序键？若目标是对象的嵌套属性，哪个工具合适？
8. `partial(tag, 'img', class_='frame')(class_='wide')` 中，实际传给 `tag` 的 `class_` 是什么？
9. 为什么示例 7-12 对 `0!` 会报错？怎样用初始值修复？
10. `defaults` 和 `overrides` 都包含键 `limit`。想让本次配置优先，为什么 `run_report(**defaults, **overrides)` 会失败？应该怎样做？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. 前者绑定函数对象，后者调用函数，绑定返回的整数 120。
2. `sorted` 接收可调用的排序键。 `len` 给出用于比较的长度，结果保存原来的字符串。
3. `(factorial(n) for n in range(6) if n % 2)`。可用 `list()` 主动消费并收集结果。
4. 该类型实现了 `__call__`。抽空后可调用性依然存在，而业务操作会抛出 `LookupError`。
5. `name='p'`、`content=('hello',)`、`class_='sidebar'`、`attrs={'id': 33}`。
6. 可以。`'img'` 给仅限位置的 `name`，`'cover'` 作为 `attrs['name']`。
7. 例如 `itemgetter('priority', 'id')` 返回二元组；`attrgetter('coord.lat')` 读取点号路径上的属性。
8. `'wide'`。这次调用提供的同名关键字覆盖了预设值。
9. `range(1, 1)` 为空且 `reduce` 没有初始值。传入第三个参数 1，即 `reduce(mul, range(1, n + 1), 1)`。
10. 调用表达式收到两个名为 `limit` 的关键字，会在进入函数体前报错。先用 `options = defaults | overrides` 合并映射，再传入 `**options`，右侧映射的值会保留。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-cedf2cb169-1/">第 8 章 函数中的类型提示</a>
