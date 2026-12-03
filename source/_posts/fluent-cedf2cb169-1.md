---
title: 第 8 章 函数中的类型提示
date: '2026-11-30 08:11:00'
description: Python 学习笔记，第 8 章 函数中的类型提示。
cover: /images/covers/fluent-cedf2cb169-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 5d8b6083fe0c0379
obsidian_day: '2026-11-30'
obsidian_order: 12
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>盐石宝（第九世代）</li><li>盐石垒（第九世代）</li><li>盐石巨灵（第九世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-d4fae7d77b-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-edf23ffc3b-1/">下一章</a>

## 渐进式类型与静态检查

### 本章重点线索

- 先用 `show_count` 体验渐进式类型检查，区分静态诊断、实际输入校验和业务测试。
- 从 `Any`、`object`、`str | None` 学会表达接口对输入值的承诺。
- 用 `Iterable[T]`、`Sequence[T]` 和 `Mapping[K, V]` 表达函数实际依赖的操作。
- 用 `TypeVar` 保留输入与输出的类型关系，用 `Protocol` 表达结构约束。
- 读懂 `Callable` 的参数逆变和返回值协变，再给变长参数加标注。

> Python 会继续是一门动态类型语言。作者们无意让类型提示成为强制要求，哪怕只是约定俗成的要求。
>
> ——Guido van Rossum、Jukka Lehtosalo 和 Łukasz Langa，PEP 484「理由与目标」

作者认为，自 2001 年 Python 2.2 统一类型和类以后，类型提示是 Python 最大的变化。但不同用户获得的收益不同，所以应保留选择。PEP 484 给函数形参、返回值和变量的显式类型声明建立了语法与语义约定。开发工具可以据此静态分析代码，在执行测试之前发现部分缺陷。

对使用 IDE 和持续集成（CI）的职业开发者，这很有价值。Python 用户还包括科学家、交易员、记者、艺术家、创客、分析师和学生。他们可能没接触过静态类型、子类型或泛型，而且常在小团队甚至独立工作，投入与回报自然不同。做数据探索、创意编程或练习时，默认的动态类型仍然简洁而有表现力。本章专讲函数签名；第 15 章讲类的标注和 `typing` 的其他功能。本章还讨论鸭子类型和名义类型、常见标注类别（约占全章六成）、变长参数以及静态检查的局限。

### 本章有哪些新增内容

这是第二版新增的一整章。类型提示随 Python 3.5 发布，第一版当时已写完。考虑到静态类型系统的局限，作者认为 PEP 484 最好的主意是让类型检查可以渐进引入。

### 关于渐进式类型

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-30c3affdf2-1/">概念 · 渐进式类型与运行时边界</a>

微软的 TypeScript、Google 开发并供 Flutter SDK 使用的 Dart，以及 Facebook 的 HHVM 支持的 PHP 方言 Hack，也采用渐进式类型。Mypy 最早是 Jukka Lehtosalo 写的 Python 方言，曾有自己的解释器。Guido 建议他改做检查带标注 Python 源码的工具。

渐进式类型允许同一程序里有标注和无标注的部分。原书从三个方面说明它在 Python 中的用法。

- **可选。** 原书的 Mypy 默认不因函数缺少标注而发出警告。类型信息不明时，检查器可将其视为动态类型 `Any`。在渐进式检查中，`Any` 可以出现在期望其他类型的位置，其他类型的值也可以赋给它。
- **静态分析。** 标注供检查器、IDE 等工具使用。调用函数或给变量赋值时，解释器不会因此检查实际对象是否符合标注。
- **性能。** 截至作者 2021 年 7 月写作时，他没有见到 Python 运行时用这些标注优化字节码。PyPy 等即时编译器可以观察运行时实际出现的类型，据此生成优化的机器码。

<img src="/images/fluent-python/615dba0a8db19b5f.webp" alt="学习补图8-A 静态检查与运行时校验">

*学习补图 · 静态检查读取代码和标注；运行时校验读取这一次传入的值。*


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · `cast` 的结果还是原对象</strong>

`typing.cast(int, raw)` 可以改变检查器看待表达式的方式。字符串要变成整数，需要调用 `int(raw)` 等解析逻辑。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-30c3affdf2-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E7%B1%BB%E5%9E%8B%E6%96%AD%E8%A8%80%E4%B8%8E%E5%AE%9E%E9%99%85%E8%BD%AC%E6%8D%A2">类型断言实操</a>，观察一次静态检查通过、实际加法失败的调用。[Python 标准库 · typing.cast](https://docs.python.org/3.10/library/typing.html#typing.cast)

</aside>


有些约束容易表达，有些需要很长的标注，还有一些超出当时工具的能力。原书把递归 JSON 类型当作 2021 年工具支持有限的例子。作者认为，即使测试充分且运行正常，个别标注也可能很难令检查器满意。这样的代码仍可先交付。一个包可以完全不标注，也可以只给公共接口添加标注。导入第三方包或分析个别行遇到工具限制时，可使用局部配置或忽略注释。作者提醒，追求 100% 覆盖率可能使人只为数字标注，并让接口或实现变复杂。[Python 类型规范 · 渐进式类型](https://typing.python.org/en/latest/spec/concepts.html)

### 渐进式类型实战

从简单函数开始，顺着检查器的诊断逐步补标注。原书选用 Mypy 0.910，还提到 pytype、Pyright、Pyre 及 PyCharm 等工具。不同工具对未标注代码的推断、默认诊断级别及错误文字都有区别。作者选择 Mypy 是因为它广为人知，其他工具也可能更适合特定项目。例如原书提到，pytype 可以在没有类型标注的代码库中给出建议，也能生成标注，对未标注代码通常比 Mypy 宽松。本章保留原书的 Mypy 输出，并用已有 Pyright 检查选定典型案例。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; show_count(99, &#39;bird&#39;)</span>
<span class="terminal-output">&#39;99 birds&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; show_count(1, &#39;bird&#39;)</span>
<span class="terminal-output">&#39;1 bird&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; show_count(0, &#39;bird&#39;)</span>
<span class="terminal-output">&#39;no birds&#39;</span></code></pre>


**示例 8-1 · messages.py 中未标注的 show_count**

```python
def show_count(count, word):
    if count == 1:
        return f'1 {word}'
    count_str = str(count) if count else 'no'
    return f'{count_str} {word}s'
```

#### 开始使用 Mypy

原书先在练习目录安装 Mypy，再检查 `messages.py`。下面是书中 0.910 的命令与输出，安装步骤仅用于说明原实验环境。


<pre class="fluent-terminal"><code><span class="terminal-input">$ pip install mypy</span>
<span class="terminal-output">[省略安装输出]</span>
<span class="terminal-input">$ mypy messages.py</span>
<span class="terminal-output">Success: no issues found in 1 source file</span></code></pre>


默认设置下，Mypy 通常跳过整个无标注函数体。作者复核本章时，Mypy 的介绍仍称它是测试版，偶尔会出现破坏向后兼容性的变化。他在 2020 年 4 月起稿、2021 年 7 月复核，两次就已经得到过不同的诊断。接下来用 pytest 写两个测试函数，第一个参数化测试单数和复数，第二个测试零数量。

**示例 8-2 · 未标注的 messages_test.py**

```python
from pytest import mark

from messages import show_count

@mark.parametrize('qty, expected', [
    (1, '1 part'),
    (2, '2 parts'),
])
def test_show_count(qty, expected):
    got = show_count(qty, 'part')
    assert got == expected

def test_show_count_zero():
    got = show_count(0, 'part')
    assert got == 'no parts'
```

#### 提高 Mypy 的严格程度

`--disallow-untyped-defs` 要求每个函数的参数和返回值具备完整标注。原书报告三个错误和一条提示。


<pre class="fluent-terminal"><code><span class="terminal-input">$ mypy --disallow-untyped-defs messages_test.py</span>
<span class="terminal-output">messages.py:14: error: Function is missing a type annotation</span>
<span class="terminal-output">messages_test.py:10: error: Function is missing a type annotation</span>
<span class="terminal-output">messages_test.py:15: error: Function is missing a return type annotation</span>
<span class="terminal-output">messages_test.py:15: note: Use &quot;-&gt; None&quot; if function does not return a value</span>
<span class="terminal-output">Found 3 errors in 2 files (checked 1 source file)</span></code></pre>


迁移早期，作者用 `--disallow-incomplete-defs`。完全没标注的函数先放过；已经开始标注的函数要求补齐。原样检查时通过。将签名写成 `def show_count(count, word) -> str:` 后，输出改为形参缺注解。在现有函数体保持不动时，完整签名是 `def show_count(count: int, word: str) -> str:`。命令也可以通过全局或按模块配置简化。


<pre class="fluent-terminal"><code><span class="terminal-input">$ mypy --disallow-incomplete-defs messages_test.py</span>
<span class="terminal-output">Success: no issues found in 1 source file</span></code></pre>


加上返回值标注但还没加形参标注时，原书再次执行同一条命令：


<pre class="fluent-terminal"><code><span class="terminal-input">$ mypy --disallow-incomplete-defs messages_test.py</span>
<span class="terminal-output">messages.py:14: error: Function is missing a type annotation</span>
<span class="terminal-output">for one or more arguments</span>
<span class="terminal-output">Found 1 error in 1 file (checked 1 source file)</span></code></pre>


```ini
[mypy]
python_version = 3.9
warn_unused_configs = True
disallow_incomplete_defs = True
```

#### 默认参数值

英文的非规则复数无法通过统一加 `s` 处理，例如 `show_count(3, 'mouse', 'mice')` 应得 `'3 mice'`。作者先写测试，把希望支持的三实参调用写出来。把下面的函数加到 `messages_test.py`，其中的 `show_count` 由示例 8-2 导入。此阶段 `messages.py` 使用已有完整标注的双形参版本。

```python
def test_irregular() -> None:
    got = show_count(2, 'child', 'children')
    assert got == '2 children'
```

函数带有 `-> None`，原书的 Mypy 默认会检查其函数体。第一次检查发现三个实参超出了原签名所能接收的数量。


<pre class="fluent-terminal"><code><span class="terminal-input">$ mypy messages_test.py</span>
<span class="terminal-output">messages_test.py:22: error: Too many arguments for &quot;show_count&quot;</span>
<span class="terminal-output">Found 1 error in 1 file (checked 1 source file)</span></code></pre>


接着修改 `show_count`，允许提供可省略的第三个实参。修改后的版本通过了原书的静态检查。

**示例 8-3 · 带可省略复数参数的 show_count**

```python
def show_count(count: int, singular: str, plural: str = '') -> str:
    if count == 1:
        return f'1 {singular}'
    count_str = str(count) if count else 'no'
    if not plural:
        plural = singular + 's'
    return f'{count_str} {plural}'
```


<aside class="fluent-callout" data-kind="tip"><strong>冒号和等号表达不同的规则</strong>

`def hex2rgb(color=str) -> tuple[int, int, int]:` 把 `str` 类本身设成默认值。要声明参数类型，应写 `color: str`。有标注又有默认值时写 `plural: str = ''`；没有标注时按 PEP 8 写 `plural=''`。

原书的 Mypy 将这条错误报告为 `colors.py:24: error: Function is missing a type annotation for one or more arguments`。

</aside>


作者建议把这些规则交给工具。flake8 会报告风格问题，blue 采用 Black 的大部分规则重排源码，同时默认选单引号。接着作者解释了偏爱单引号的理由。CPython 的 `repr()` 会在合适时使用单引号，doctest 会比较实际表现形式。作者还提到，blue 的作者之一 Barry Warsaw 共同撰写了 PEP 8，自 1994 年起就是 Python 核心开发者。书稿在 2021 年 7 月复核时，他从 2019 年起就在 Python 指导委员会任职。若使用 Black，`-S` 可关闭字符串规范化，让已有引号样式保留下来。

#### 用 None 作默认值

上例的空串默认值符合 `str`。如果需要显式表示缺省，可以把默认值写成 `None`。原书给出的签名如下。

```python
from typing import Optional


def show_count(count: int, singular: str, plural: Optional[str] = None) -> str:
    ...
```

`Optional[str]` 描述允许传入的值，`= None` 则允许省略形参。只写 `plural: Optional[str]` 时，调用仍需要这个实参。Python 3.10 起也可用 `str | None = None`。作者认为 `Optional` 这个名字容易让人误以为可以省略实参。Haskell 和 Elm 的类似类型叫作 `Maybe`。从 `typing` 直接导入所需的名称，也能使签名更短。对可变实参，也可利用 `None` 触发调用时初始化，例如为每次调用创建独立列表。参见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-8b39095b8b-1/">函数默认值与调用时初始化</a>。

## 按操作定义类型与标注选择

### 类型由支持的操作界定

PEP 483 把一个类型看作一组值和可应用到这些值的一组操作。作者强调，实践中先看操作往往更有用。原书用如下函数提问：哪些对象可以完成 `x * 2`？

```python
def double(x):
    return x * 2
```

输入可以是 `int`、`complex`、`Fraction`、`numpy.uint32` 等数值，也可以是字符串、元组、列表、标准库数组或多维 NumPy 数组。原书用 `__mul__` 举例：如果左侧对象实现或继承了接受整数的乘法方法，`x * 2` 就有可能成立。完整的二元运算分派还包括反向方法，见第 16 章。再看下面的参数标注。此处先只讨论输入类型。

```python
from collections import abc


def double(x: abc.Sequence):
    return x * 2
```

静态检查器会报告乘法错误，因为 `Sequence` 的接口没有承诺乘法。即使有标注，Python 接到普通列表时仍能顺利运行，接到不支持这个运算的对象时才会报错。标注中的类型还无法简洁表达「1 至 1000 的整数」或「由三个字母组成的机场代码」之类的值域。枚举能列出允许的成员。NumPy 的 `uint8` 和 `int16` 则来自机器数值表示。原书用取值极少的 `NoneType`、`bool` 和值域很广的 `int`、`float`、`str` 作对照，说明为什么在这里用「能执行哪些操作」来讨论类型更实际。业务值域仍可由运行时校验约束。

**鸭子类型**在运行时依赖对象当前实际支持的操作。假如 `birdie.quack()` 可执行，这段代码便可将它当作鸭子。Smalltalk、Python、JavaScript、Ruby 采用类似习惯。**名义类型**依据类名和声明的继承关系等判断可替代性。C++、Java、C# 广泛采用它；在带标注的 Python 中，标成 `Bird` 的参数可以接收 `Duck` 实例，但函数体可依赖的是 `Bird` 声明的能力。检查器读源码，无须执行程序。后面的 `Protocol` 让静态检查也能按结构表达某些鸭子类型习惯。

作者特意选了一个简单到有些不真实的动物继承例子，方便只观察子类型关系。关于鸭子类型与结构类型的关系，本章稍后会讲 `Protocol`，第 13 章还会展开。

**示例 8-4 · birds.py**

```python
class Bird:
    pass

class Duck(Bird):
    def quack(self):
        print('Quack!')

def alert(birdie):
    birdie.quack()

def alert_duck(birdie: Duck) -> None:
    birdie.quack()

def alert_bird(birdie: Bird) -> None:
    birdie.quack()
```

原书中 `alert` 没有标注，Mypy 默认跳过其函数体。`alert_duck` 要求 `Duck`。`alert_bird` 的注解允许任意 `Bird`，方法体却要求 `quack`，因此原书得到如下诊断。


<pre class="fluent-terminal"><code><span class="terminal-input">$ mypy birds.py</span>
<span class="terminal-output">birds.py:16: error: &quot;Bird&quot; has no attribute &quot;quack&quot;</span>
<span class="terminal-output">Found 1 error in 1 file (checked 1 source file)</span></code></pre>


**示例 8-5 · daffy.py，用 Duck 调用三个函数**

```python
from birds import *

daffy = Duck()
alert(daffy)
alert_duck(daffy)
alert_bird(daffy)
```

三个调用本身符合各自签名，Mypy 仍会报告 `birds.py` 中的函数体问题。实际运行 `python3 daffy.py`，三个调用都会打印 `Quack!`，因为传入的是鸭子。把示例 8-4 和 8-5 分别保存为 `birds.py` 和 `daffy.py`，在同一目录执行。


<pre class="fluent-terminal"><code><span class="terminal-input">$ mypy daffy.py</span>
<span class="terminal-output">birds.py:16: error: &quot;Bird&quot; has no attribute &quot;quack&quot;</span>
<span class="terminal-output">Found 1 error in 1 file (checked 1 source file)</span></code></pre>



<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 daffy.py</span>
<span class="terminal-output">Quack!</span>
<span class="terminal-output">Quack!</span>
<span class="terminal-output">Quack!</span></code></pre>


**示例 8-6 · woody.py，改用普通 Bird**

```python
from birds import *

woody = Bird()
alert(woody)
alert_duck(woody)
alert_bird(woody)
```

Mypy 继续报告 `alert_bird` 的函数体问题，还指出调用 `alert_duck(woody)` 时传入了过于宽泛的类型。`Duck` 实例可作 `Bird` 使用，反向不成立。直接运行脚本，第一次调用异常就会中断，所以书里用交互控制台分别观察三个错误。


<pre class="fluent-terminal"><code><span class="terminal-input">$ mypy woody.py</span>
<span class="terminal-output">birds.py:16: error: &quot;Bird&quot; has no attribute &quot;quack&quot;</span>
<span class="terminal-output">woody.py:5: error: Argument 1 to &quot;alert_duck&quot; has incompatible type &quot;Bird&quot;;</span>
<span class="terminal-output">expected &quot;Duck&quot;</span>
<span class="terminal-output">Found 2 errors in 2 files (checked 1 source file)</span></code></pre>


**示例 8-7 · 三个运行时错误和 Mypy 能提供的帮助**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from birds import *</span>
<span class="terminal-input">&gt;&gt;&gt; woody = Bird()</span>
<span class="terminal-input">&gt;&gt;&gt; alert(woody)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">AttributeError: &#39;Bird&#39; object has no attribute &#39;quack&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; alert_duck(woody)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">AttributeError: &#39;Bird&#39; object has no attribute &#39;quack&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; alert_bird(woody)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">AttributeError: &#39;Bird&#39; object has no attribute &#39;quack&#39;</span></code></pre>


第一处缺少标注，原书配置下 Mypy 没有提前看到错误。第二处是错误的实参类型。第三处是函数依赖了标注未承诺的操作。即使某次传 `Duck` 跑通，这个签名仍会误导调用方。在十几行例子里容易沿着调用找到问题；在跨模块、经过多层调用的项目里，一路追查一个参数是从哪里传来的会很费劲，因此提前检查更有价值。作者以 Dropbox、Google、Facebook 为例：它们当时拥有数百万行 Python 代码，投入人员和工具在公司范围推广标注，并在 CI 中持续扩大类型检查的覆盖范围。后面会借助静态协议回到 `double()` 的问题。

### 可用于标注的类型

常见类别有 `Any`、普通类型和类、`Optional` 和 `Union`、泛型容器、抽象基类、可迭代对象、带类型变量的泛型、`Protocol`、`Callable` 以及 `NoReturn`。

#### Any 类型

在原书 Mypy 的默认模式里，调用方可把没有标注的 `double` 想象为显式声明了 `Any` 的版本。写出 `Any` 能说明这里缺少具体的静态类型信息。

```python
from typing import Any


def double(x: Any) -> Any:
    return x * 2
```

`Any` 允许检查器放行该运算。写 `object` 时，函数仍接受任意 Python 对象，但函数体只能依赖已声明的操作。

```python
def double(x: object) -> object:
    return x * 2
```


<pre class="fluent-terminal"><code><span class="terminal-input">$ mypy double_object.py</span>
<span class="terminal-output">double_object.py:2: error: Unsupported operand types for * (&quot;object&quot; and &quot;int&quot;)</span>
<span class="terminal-output">Found 1 error in 1 file (checked 1 source file)</span></code></pre>


较抽象的类型通常暴露较少的操作。沿 `object`、`Sequence`、`MutableSequence` 到 `list`，可依赖的操作逐渐增加。原书用「既在顶端又在底端」形容 `Any` 的双向兼容性。它让检查器放行静态类型未知的操作，也就让检查器失去了提前发现这部分非法操作的机会。按当前类型规范，`Any` 表示未知静态类型，能参与宽松的可赋值判断。工具放行后的操作仍要由实际对象完成。[Python 类型规范 · 类型系统概念](https://typing.python.org/en/latest/spec/concepts.html)

##### 子类型关系与渐进式相容

设 `T2` 继承 `T1`。声明参数为 `T1` 的函数可以接收 `T2()`，反向则不成立。麻省理工学院教授、编程语言设计者和图灵奖得主 Barbara Liskov 提出的替换原则还有一层行为要求：替换以后，原接口依赖的行为依旧成立。继承关系可以帮助静态推断，遵守行为契约还要看实现。

```python
class T1:
    ...


class T2(T1):
    ...


def f1(p: T1) -> None:
    ...


def f2(p: T2) -> None:
    ...


o1 = T1()
o2 = T2()
f1(o2)  # 符合签名
f2(o1)  # 静态类型错误，此处的空函数体仍能运行
```

以原书的用词，若 `T2` 是 `T1` 的子类型，则 `T2` 与期望的 `T1` 相容。所有类型都能赋给 `Any`，标成 `Any` 的表达式也可用于期望其他类型的位置。因此 `f3(p: Any)` 可接受 `object()`、`T1()` 或 `T2()`。若 `o4` 的静态类型是 `Any`，把它传给 `f1` 或 `f2` 时，检查器都可放行。当前类型规范把上面有方向的关系称作「可赋值」，此外还定义了对称的「一致性」。两种普通类型分别能与 `Any` 交互，不能由此推出它们存在子类型关系。类型推断可减少局部声明，例如已知 `len()` 返回 `int`，工具就能推断 `len(s) * 10` 的类型。[Python 类型规范 · 可赋值关系](https://typing.python.org/en/latest/spec/concepts.html#the-assignable-to-or-consistent-subtyping-relation)

#### 简单类型和类

`int`、`float`、`str`、`bytes` 和具体类可以直接标注，包括前文的 `FrenchDeck`、`Vector2d` 和本章的 `Duck`。抽象基类也可作为契约。Python 的数值标注有实用约定：静态上可把 `int` 用在期望 `float` 的位置，也可把 `int` 或 `float` 用在期望 `complex` 的位置。运行时这三个内置类之间没有这种名义继承，传入整数也不会自动转成浮点数。 [PEP 484 · 数值塔](https://peps.python.org/pep-0484/#the-numeric-tower)

#### Optional 和 Union

`Optional[str]` 是 `Union[str, None]` 的简写。Python 3.10 起也能写 `str | None` 或 `str | bytes`。由可用于运行时检查的类组成的联合，可作 `isinstance(x, int | str)` 或 `issubclass(cls, int | str)` 的第二个实参。`ord(c: str | bytes) -> int` 展示了参数接受多种类型的情况。长度还必须是 1，本章的标注无法写出这个约束。这个签名是原书的简化版，CPython 运行时也接受长度为 1 的 `bytearray`。词法分析器也可能要返回多种类型。

```python
from typing import Union


def parse_token(token: str) -> Union[str, float]:
    try:
        return float(token)
    except ValueError:
        return token
```

Python 3.10 起，返回类型也可以写成 `str | float`。在表达式求值器中，`parse_token('3.5')` 得到浮点数，`parse_token('total')` 得到字符串。调用方若要做只适用于其中一种类型的操作，须先判别结果。若传入 `str` 就返回 `str`，传入 `bytes` 就返回 `bytes`，简单的输入和输出联合丢掉了这种对应关系，宜用类型变量或重载。嵌套联合会摊平，重复项会被合并，例如 `Union[A, B, Union[C, D, E]]` 的意义和扁平形式相同。单项 `Union[int]` 会直接化简为 `int`。按数值静态兼容规则，对只需要浮点接口的形参写 `float` 已允许传入整数。[Python 标准库 · Union](https://docs.python.org/3.10/library/typing.html#typing.Union)

#### 泛型容器

Python 的许多容器可以混装元素。实际程序通常希望这些元素至少共有某项操作。泛型可带上类型参数限制接口所处理的元素。ABC 语言曾要求列表内所有元素与首项同型，Python 在运行时并无此限制。

**示例 8-8 · Python 3.9 起的 tokenize 标注**

```python
def tokenize(text: str) -> list[str]:
    return text.upper().split()
```

`list[str]` 承诺返回列表内的每项都是字符串。未指定参数的 `list` 在原书讨论的 Mypy 默认模型里可理解为 `list[Any]`。PEP 585 给标准容器加入下标式泛型写法，例如 `list`、`set`、`frozenset`、`deque`、`Container`、`Collection`、`Sequence`、`MutableSequence`、`Set` 和 `MutableSet`。元组与映射有更丰富的参数形式。Python 3.10 时，`array.array` 的构造类型码和数值范围很难在标注里完整表示；例如类型码 `'B'` 只能存 0 至 255 的整数，传入越界值可能触发 `OverflowError`。

##### 旧版兼容与已弃用的容器别名

在 Python 3.7 和 3.8 中，`from __future__ import annotations` 可以延后普通注解的求值，让工具读到 `list[str]`。这不等于旧版运行时能够计算任意位置的 `list[str]`。在 Python 3.6 和更早版本，可用 `typing.List`。

**示例 8-9 · Python 3.7 起，延后求值的 tokenize 标注**

```python
from __future__ import annotations

def tokenize(text: str) -> list[str]:
    return text.upper().split()
```

**示例 8-10 · Python 3.5 起，使用 typing.List**

```python
from typing import List

def tokenize(text: str) -> List[str]:
    return text.upper().split()
```

*表 8-1 · 一些容器类型与早期的同义标注。*

| 容器 | 早期的泛型标注 |
| --- | --- |
| `list` | `typing.List` |
| `set` | `typing.Set` |
| `frozenset` | `typing.FrozenSet` |
| `collections.deque` | `typing.Deque` |
| `collections.abc.MutableSequence` | `typing.MutableSequence` |
| `collections.abc.Sequence` | `typing.Sequence` |
| `collections.abc.Set` | `typing.AbstractSet` |
| `collections.abc.MutableSet` | `typing.MutableSet` |

原书用四步解释这段演进。

1. Python 3.7 加入 `from __future__ import annotations`，当时可在标注中写 `list[str]` 这样的表达式，由类型检查器解析。
2. Python 3.9 让标注里常用的标准容器直接支持参数化，求值 `list[str]` 无须上述导入。
3. `typing` 中重复的别名自 Python 3.9 起弃用。在 Guido van Rossum 的指导下，作者重组了 `typing` 文档的「Module Contents」并添加这些弃用注记。原计划把面向 Python 3.9 或更新版本的相关诊断留给静态检查器，解释器本身不会为此发出警告。
4. 原书预计 Python 3.9 发布约五年后可能移除重复别名，按当时节奏推算可能是 Python 3.14，作者还把它戏称为 Python Pi。


<aside class="fluent-callout" data-kind="note"><strong>版本补注 · 旧容器别名</strong>

Python 3.14 仍提供表 8-1 中的别名。当前文档说明暂未计划移除，解释器也不会为使用它们发出弃用警告。兼容旧代码时可以遇到它们，新代码可直接使用对应的容器类。[PEP 585](https://peps.python.org/pep-0585/) · [Python 3.14 · 已弃用的别名](https://docs.python.org/3.14/library/typing.html#deprecated-aliases)

</aside>


#### 元组类型

下面分别标注三种用法。元组可以作为固定字段的记录、字段有名字的记录，也可以作为长度不定的不可变序列。

##### 元组作为记录

固定长度的异构记录逐项标注。例如 `tuple[str, float, str]` 可标注由城市名、人口、国家组成的 `('Shanghai', 24.28, 'China')`。以下用两个浮点数表达经纬度。原书执行示例 8-11 后得到如下结果。


<pre class="fluent-terminal"><code><span class="terminal-output">&gt;&gt;&gt; shanghai = 31.2304, 121.4737</span>
<span class="terminal-output">&gt;&gt;&gt; geohash(shanghai)</span>
<span class="terminal-output">&#39;wtw3sjq6q&#39;</span></code></pre>


**示例 8-11 · coordinates.py 中的 geohash**

```python
from geolib import geohash as gh               # type: ignore

PRECISION = 9

def geohash(lat_lon: tuple[float, float]) -> str:
    return gh.encode(*lat_lon, PRECISION)
```

`*lat_lon` 展开成两个位置实参，另给出精度 9。原书使用 PyPI 的 `geolib`，导入行末尾的 `# type: ignore` 用来略过原书 Mypy 关于该库缺少类型标注的诊断。Python 3.9 以前可用 `typing.Tuple`。


<aside class="fluent-callout" data-kind="note"><strong>示例依赖</strong>

示例 8-11 和 8-12 用 `geolib` 计算 Geohash。这里用本地替身验证了两个包装函数交给编码器的纬度、经度和精度。Geohash 字符串沿用原书，当前环境未运行这个第三方包。

</aside>


##### 元组作为具名字段的记录

对于字段较多或反复使用的记录，作者推荐第 5 章的 `typing.NamedTuple`。

**示例 8-12 · 用 Coordinate 改写坐标例**

```python
from typing import NamedTuple

from geolib import geohash as gh      # type: ignore

PRECISION = 9

class Coordinate(NamedTuple):
    lat: float
    lon: float

def geohash(lat_lon: Coordinate) -> str:
    return gh.encode(*lat_lon, PRECISION)
```

`Coordinate` 是元组子类，实例可用于接收 `tuple[float, float]` 的位置。例如 `display()` 可以解包经纬度，再生成 `31.2°N, 121.5°E` 这样的显示文本。反过来，普通二元组无法提供 `lat`、`lon` 或 `._asdict()` 等该类能力。

```python
def display(lat_lon: tuple[float, float]) -> str:
    lat, lon = lat_lon
    ns = 'N' if lat >= 0 else 'S'
    ew = 'E' if lon >= 0 else 'W'
    return f'{abs(lat):0.1f}°{ns}, {abs(lon):0.1f}°{ew}'
```

##### 元组作为不可变序列

同类型、长度不定的元组用 `tuple[int, ...]`。这里的省略号是三个 ASCII 句点，长度可为零。原书写了至少一个元素，此处依据规范修正。Python 3.10 里的这套写法还不能直接描述长度任意、各位置类型不同的模式。未参数化的 `tuple` 可以理解为 `tuple[Any, ...]`。若长度固定且各位置类型不同，按位置列出每项类型。 [Python 类型规范 · 元组](https://typing.python.org/en/latest/spec/tuples.html)

`columnize()` 把序列整理成按行存储的表。每行是字符串元组，各行长度可能不同，返回类型为 `list[tuple[str, ...]]`。

**示例 8-13 · columnize.py**

```python
from collections.abc import Sequence

def columnize(
    sequence: Sequence[str], num_columns: int = 0
) -> list[tuple[str, ...]]:
    if num_columns == 0:
        num_columns = round(len(sequence) ** 0.5)
    num_rows, reminder = divmod(len(sequence), num_columns)
    num_rows += bool(reminder)
    return [tuple(sequence[i::num_rows]) for i in range(num_rows)]
```


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; animals = &#39;drake fawn heron ibex koala lynx tahr xerus yak zapus&#39;.split()</span>
<span class="terminal-input">&gt;&gt;&gt; table = columnize(animals)</span>
<span class="terminal-input">&gt;&gt;&gt; table</span>
<span class="terminal-output">[(&#39;drake&#39;, &#39;koala&#39;, &#39;yak&#39;), (&#39;fawn&#39;, &#39;lynx&#39;, &#39;zapus&#39;), (&#39;heron&#39;, &#39;tahr&#39;), (&#39;ibex&#39;, &#39;xerus&#39;)]</span></code></pre>


原书接着把表格逐行打印。格式说明符 `:10` 让每个词占至少 10 列宽。


<pre class="fluent-terminal"><code><span class="terminal-output">&gt;&gt;&gt; for row in table:</span>
<span class="terminal-output">...     print(&#39;&#39;.join(f&#39;&#123;word:10&#125;&#39; for word in row))</span>
<span class="terminal-output">...</span>
<span class="terminal-output">drake     koala     yak</span>
<span class="terminal-output">fawn      lynx      zapus</span>
<span class="terminal-output">heron     tahr</span>
<span class="terminal-output">ibex      xerus</span></code></pre>


原实现对空序列使用默认列数时会取到 0，除法随即失败。如果业务允许空序列，可以先返回空表，并另行校验负列数。

#### 泛型映射

映射有键和值两个参数，如 `dict[str, set[str]]`。Python 3.9 起，`dict` 及标准库中的相关映射支持这种形式。原书在这里改写第 4 章的字符名搜索，给第 21 章的服务器端使用做准备。倒排索引以名字中的单词为键，以包含该词的字符集合为值。

**示例 8-14 · charindex.py**

```python
import sys
import re
import unicodedata
from collections.abc import Iterator

RE_WORD = re.compile(r'\w+')
STOP_CODE = sys.maxunicode + 1

def tokenize(text: str) -> Iterator[str]:
    """return iterable of uppercased words"""
    for match in RE_WORD.finditer(text):
        yield match.group().upper()

def name_index(start: int = 32, end: int = STOP_CODE) -> dict[str, set[str]]:
    index: dict[str, set[str]] = {}
    for char in (chr(i) for i in range(start, end)):
        if name := unicodedata.name(char, ''):
            for word in tokenize(name):
                index.setdefault(word, set()).add(char)
    return index
```


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; index = name_index(32, 65)</span>
<span class="terminal-input">&gt;&gt;&gt; index[&#39;SIGN&#39;] == &#123;&#39;$&#39;, &#39;&gt;&#39;, &#39;=&#39;, &#39;+&#39;, &#39;&lt;&#39;, &#39;%&#39;, &#39;#&#39;&#125;</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; index[&#39;DIGIT&#39;] == set(&#39;0123456789&#39;)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; index[&#39;DIGIT&#39;] &amp; index[&#39;EIGHT&#39;]</span>
<span class="terminal-output">&#123;&#39;8&#39;&#125;</span></code></pre>


这里检查集合内容，所以输出不依赖集合的显示顺序。`tokenize` 是生成器函数，返回值标为 `Iterator[str]`。原书的 Mypy 曾对没有标注的空字典发出 `Need type annotation for 'index'`，于是明确写下键和值的类型。`:=` 将 `unicodedata.name()` 的结果赋给 `name`，然后判断同一个返回值的真值。结果是空串时，条件为假，索引不会更新。赋值表达式的更多规则见 PEP 572。如果字典用作记录，且值的类型由不同的字符串键决定，第 15 章会介绍 `TypedDict`。[PEP 572 · Assignment Expressions](https://peps.python.org/pep-0572/)

#### 抽象基类

> 发送时保守，接收时宽容。<br>
> ——Postel 鲁棒性原则

如果 `name2hex(name: str, color_map: Mapping[str, int]) -> str` 只读取颜色映射，调用者可提供 `dict`、`defaultdict`、`ChainMap` 或 `UserDict` 的实例。如果签名要求 `dict[str, int]`，`UserDict` 不能替代，因为它没有继承 `dict`。运行时 `dict` 是 `MutableMapping` 的虚拟子类，第 13 章解释虚拟子类。只读时 `Mapping` 足够，需要 `pop`、`setdefault` 或 `update` 时可以要求 `MutableMapping`。这分别体现了 Postel 原则的两面：输入容许更通用的接口，返回值则可尽量精确地表达承诺，例如 `tokenize` 确定返回可供调用者使用的列表，就标为 `list[str]`。如果只想公开稳定的只读接口，抽象返回类型也有用。

原书对照了下面两个签名。它们代表同一个参数的两种契约，选择时要看函数体实际需要哪些操作。

```python
from collections.abc import Mapping


def name2hex(name: str, color_map: Mapping[str, int]) -> str:
    ...
```

```python
def name2hex(name: str, color_map: dict[str, int]) -> str:
    ...
```

##### 数值塔的局限

`numbers` 按 PEP 3141 定义了从一般到具体的一列抽象基类。`Number`、`Complex`、`Real`、`Rational`、`Integral`。这些类适用于部分运行时检查，静态工具通常无法把它们当作内置数值之间的替代规则。作者给出三种办法：使用 `int`、`float`、`complex` 的静态约定，明确列出 `float | Decimal | Fraction` 等联合，或用 `SupportsFloat` 等协议表达能力。后者在第 13 章继续讨论。 [PEP 484 · 数值塔](https://peps.python.org/pep-0484/#the-numeric-tower)

#### Iterable

`math.fsum` 的类型存根接收 `Iterable[float]`。Typeshed 用 `.pyi` 文件为静态工具提供许多标准库与第三方接口的签名，其中不需要实现代码，近似 C 的头文件。原书版本的存根如下。按 PEP 484 的旧约定，`__seq` 表示仅限位置参数。

```text
def fsum(__seq: Iterable[float]) -> float:
```

**示例 8-15 · replacer.py**

```python
from collections.abc import Iterable

FromTo = tuple[str, str]

def zip_replace(text: str, changes: Iterable[FromTo]) -> str:
    for from_, to in changes:
        text = text.replace(from_, to)
    return text
```

把示例保存为 `replacer.py`。从同一目录启动解释器，再导入函数试用替换表。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; l33t = [(&#39;a&#39;, &#39;4&#39;), (&#39;e&#39;, &#39;3&#39;), (&#39;i&#39;, &#39;1&#39;), (&#39;o&#39;, &#39;0&#39;)]</span>
<span class="terminal-input">&gt;&gt;&gt; text = &#39;mad skilled noob powned leet&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; from replacer import zip_replace</span>
<span class="terminal-input">&gt;&gt;&gt; zip_replace(text, l33t)</span>
<span class="terminal-output">&#39;m4d sk1ll3d n00b p0wn3d l33t&#39;</span></code></pre>


`FromTo` 是类型别名，和 `tuple[str, str]` 表达同一类型。Python 3.10 可以用 PEP 613 的 `TypeAlias` 明确它是类型别名。Python 3.12 起也可写 `type FromTo = tuple[str, str]`。

```python
from typing import TypeAlias


FromTo: TypeAlias = tuple[str, str]
```

##### Iterable 和 Sequence 的选择

`fsum` 与 `zip_replace` 都要消费完输入才能交出结果。无限输入可能导致不终止，内存是否持续增长取决于算法和数据。传入生成器可省去事先构建大列表的开销。`columnize` 则既需要 `len()`，也需要切片，所以选 `Sequence`。在返回端可按接口承诺区分只保证可迭代的 `Iterable` 和可调用 `next()` 的 `Iterator`。第 17 章会详述。

#### 参数化泛型与 TypeVar

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0af557f6fb-1/">概念 · TypeVar 与 Protocol 的接口约束</a>

有了类型变量 `T`，就能写出输入元素和返回元素之间的关系。`sample` 打乱输入的列表副本，返回指定长度的一段。

**示例 8-16 · sample.py**

```python
from collections.abc import Sequence
from random import shuffle
from typing import TypeVar

T = TypeVar('T')

def sample(population: Sequence[T], size: int) -> list[T]:
    if size < 1:
        raise ValueError('size must be >= 1')
    result = list(population)
    shuffle(result)
    return result[:size]
```

传入整数元组时得到 `list[int]`；传入字符串时，因其可作 `Sequence[str]`，得到 `list[str]`。当请求数量大于输入长度，原例返回所有成员。PEP 484 最初希望用 `typing` 提供支持，`TypeVar('T')` 为 `Sequence[T]` 中的名字建立定义。Java、C#、TypeScript 则有各自声明泛型形参的语法。原书基于 Python 3.10，仍采用 `TypeVar` 写法。

另一个例子是众数。对 `[1, 1, 2, 3, 3, 3, 3, 4]`，`mode()` 返回 3。

**示例 8-17 · mode_float.py，输入按浮点数标注**

```python
from collections import Counter
from collections.abc import Iterable

def mode(data: Iterable[float]) -> float:
    pairs = Counter(data).most_common(1)
    if len(pairs) == 0:
        raise ValueError('no mode for empty data')
    return pairs[0][0]
```

这比标准库 `statistics.mode` 的完整实现简单。它能描述普通浮点输入，但无法保持实际元素类型，也没表达 `Counter` 的键必须可哈希。若只改成无约束的 `mode(data: Iterable[T]) -> T`，传入列表组成的可迭代对象也可能被静态视为可用，运行中却无法计数。

原书先展示数值，再展示文字类别，两次调用都交给标准库的 `statistics.mode()`。第二次说明为什么只约束为数值的签名不能完整描述它。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from statistics import mode</span>
<span class="terminal-input">&gt;&gt;&gt; mode([1, 1, 2, 3, 3, 3, 3, 4])</span>
<span class="terminal-output">3</span>
<span class="terminal-input">&gt;&gt;&gt; mode([&quot;red&quot;, &quot;blue&quot;, &quot;blue&quot;, &quot;red&quot;, &quot;green&quot;, &quot;red&quot;, &quot;red&quot;])</span>
<span class="terminal-output">&#39;red&#39;</span></code></pre>


##### 带取值约束的 TypeVar

原书先用 `NumberT` 让工具从列出的类型中求解。这曾是 2020 年 5 月 25 日 Typeshed 使用的签名。

```python
from collections.abc import Iterable
from decimal import Decimal
from fractions import Fraction
from typing import TypeVar


NumberT = TypeVar('NumberT', float, Decimal, Fraction)


def mode(data: Iterable[NumberT]) -> NumberT:
    ...
```

标准库的 `statistics.mode(['red', 'blue', 'blue', 'red', 'green', 'red', 'red'])` 也能返回 `'red'`。把 `str` 加进候选后，`NumberT` 名不副实，而且仍无法枚举所有可哈希类型。

##### 带上界的 TypeVar

将签名写成 `mode(data: Iterable[Hashable]) -> Hashable` 可以约束输入，却让结果只能用 `Hashable` 的接口处理。使用 `bound=Hashable`，既保留上界，又让工具把调用时得到的具体元素类型用于返回值。

**示例 8-18 · mode_hashable.py，保留可哈希元素的类型**

```python
from collections import Counter
from collections.abc import Iterable, Hashable
from typing import TypeVar

HashableT = TypeVar('HashableT', bound=Hashable)

def mode(data: Iterable[HashableT]) -> HashableT:
    pairs = Counter(data).most_common(1)
    if len(pairs) == 0:
        raise ValueError('no mode for empty data')
    return pairs[0][0]
```

显式列出的取值约束，要求解到列表中的一个类型；上界则允许该类型以及满足上界的更具体类型。上界也不能证明每个值在运行时一定哈希成功，例如内部含列表的元组仍可能报错。作者给 Typeshed 提交了这个签名，书中记录的生效日期为 2020 年 5 月 26 日。他也指出，`bound=` 指的是上界，容易与通常所说的名字绑定混淆。若命名为 `boundary=`，这层区别或许更清楚。 `covariant` 和 `contravariant` 两个形参则留到第 15 章。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 调用后还能使用子类的方法吗</strong>

若输入是 `str` 的子类，`TypeVar('T', str, bytes)` 会选 `str`。用 `TypeVar('T', bound=str)` 时，解可以是具体的子类。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0af557f6fb-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E4%BF%9D%E7%95%99%E5%B7%A5%E5%8D%95%E7%BC%96%E5%8F%B7%E7%9A%84%E5%85%B7%E4%BD%93%E7%B1%BB%E5%9E%8B">工单编号实操</a>，用同一个对象验证类型推断和运行时身份。

</aside>


##### 预定义的 AnyStr

本笔记版本中的 `AnyStr` 可理解为 `TypeVar('AnyStr', bytes, str)`。在同一签名多处复用它，目的是让输入和输出都根据一次调用选用 `bytes` 或都用 `str`。这与让每处各自接受 `str | bytes` 的含义不同。接下来用 `Protocol` 描述更一般的约束。


<aside class="fluent-callout" data-kind="note"><strong>版本补注 · `AnyStr`</strong>

`typing.AnyStr` 从 Python 3.13 起弃用，3.14 文档列出的移除版本是 3.18。兼容旧版时可声明自己的 `TypeVar('T', str, bytes)`，Python 3.12 起可用类型参数语法，例如 `def echo[T: (str, bytes)](value: T) -> T`。[Python 3.14 · AnyStr](https://docs.python.org/3.14/library/typing.html#typing.AnyStr)

</aside>


#### 静态协议

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0af557f6fb-1/">概念 · TypeVar 与 Protocol 的接口约束</a>

在 Smalltalk 及传统 Python 对象编程中，「协议」可以指一套非正式的接口约定。类型注解中的协议由 `typing.Protocol` 的子类表示，静态检查器可验证成员类型是否兼容。这类似 Go 的结构化接口：实现类只需具备匹配的成员，不必继承、注册或声明与协议的关系。第 13 章会对比这两种协议。 [PEP 544 · 结构化子类型](https://peps.python.org/pep-0544/)

设想写 `top(it, n)`，返回最大的一批元素。原书依次演示整数、单词和由长度及单词组成的元组。整数按大小排序，单词按字符串顺序排序，元组先看长度，再比较单词。

**示例 8-19 · 类型变量尚未定义的 top 草稿**

```python
def top(series: Iterable[T], length: int) -> list[T]:
    ordered = sorted(series, reverse=True)
    return ordered[:length]
```

困难在于如何限定 `T`。标成 `object` 就没有排序所需的操作；标成 `Any` 又让检查器漏掉不支持比较的输入。`sorted` 可以接收任意元素再通过 `key` 产生可比较的键，但这个版本没有提供 `key`。将普通 `object()` 放入列表后直接排序会报错。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; l = [object() for _ in range(4)]</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(l)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">TypeError: &#39;&lt;&#39; not supported between instances of &#39;object&#39; and &#39;object&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; class Spam:</span>
<span class="terminal-input">...     def __init__(self, n): self.n = n</span>
<span class="terminal-input">...     def __lt__(self, other): return self.n &lt; other.n</span>
<span class="terminal-input">...     def __repr__(self): return f&#39;Spam(&#123;self.n&#125;)&#39;</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; l = [Spam(n) for n in range(5, 0, -1)]</span>
<span class="terminal-input">&gt;&gt;&gt; l</span>
<span class="terminal-output">[Spam(5), Spam(4), Spam(3), Spam(2), Spam(1)]</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(l)</span>
<span class="terminal-output">[Spam(1), Spam(2), Spam(3), Spam(4), Spam(5)]</span></code></pre>


支持 `__lt__` 足以让这组 `Spam` 相互排序。作者喜欢这种直接在交互控制台探索鸭子类型的过程。类似于之前用 `Hashable` 表达哈希能力，可以自定义协议表达用于比较的操作。

**示例 8-20 · comparable.py 定义 SupportsLessThan**

```python
from typing import Protocol, Any

class SupportsLessThan(Protocol):
    def __lt__(self, other: Any) -> bool: ...
```

协议体列出方法签名，`...` 在这里省略实现。待检查类型需要具备兼容的签名。原例使用 `Any` 近似比较对象的类型，因此静态通过也不保证异类对象之间可比较。Python 排序使用小于比较，具体一次比较还可能走反向的富比较分派。

**示例 8-21 · top.py，用静态协议约束 LT**

```python
from collections.abc import Iterable
from typing import TypeVar

from comparable import SupportsLessThan

LT = TypeVar('LT', bound=SupportsLessThan)

def top(series: Iterable[LT], length: int) -> list[LT]:
    ordered = sorted(series, reverse=True)
    return ordered[:length]
```


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; top([4, 1, 5, 2, 6, 7, 3], 3)</span>
<span class="terminal-output">[7, 6, 5]</span>
<span class="terminal-input">&gt;&gt;&gt; words = &#39;mango pear apple kiwi banana&#39;.split()</span>
<span class="terminal-input">&gt;&gt;&gt; top(words, 3)</span>
<span class="terminal-output">[&#39;pear&#39;, &#39;mango&#39;, &#39;kiwi&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; word_lengths = [(len(word), word) for word in words]</span>
<span class="terminal-input">&gt;&gt;&gt; word_lengths</span>
<span class="terminal-output">[(5, &#39;mango&#39;), (4, &#39;pear&#39;), (5, &#39;apple&#39;), (4, &#39;kiwi&#39;), (6, &#39;banana&#39;)]</span>
<span class="terminal-input">&gt;&gt;&gt; top(word_lengths, 3)</span>
<span class="terminal-output">[(6, &#39;banana&#39;), (5, &#39;mango&#39;), (5, &#39;apple&#39;)]</span></code></pre>


接下来用 pytest 验证。把示例 8-20、8-21 分别保存为 `comparable.py` 和 `top.py`，再把示例 8-22 保存为同一目录中的 `top_test.py`。正确调用提供一个产生 `tuple[int, str]` 的生成器，错误调用提供普通 `object` 组成的列表。对后一种输入，测试应当捕获 `TypeError`。

**示例 8-22 · top_test.py 的部分测试**

```python
from collections.abc import Iterator
from typing import TYPE_CHECKING

import pytest

from top import top

# several lines omitted

def test_top_tuples() -> None:
    fruit = 'mango pear apple kiwi banana'.split()
    series: Iterator[tuple[int, str]] = (
        (len(s), s) for s in fruit)
    length = 3
    expected = [(6, 'banana'), (5, 'mango'), (5, 'apple')]
    result = top(series, length)
    if TYPE_CHECKING:
        reveal_type(series)
        reveal_type(expected)
        reveal_type(result)
    assert result == expected

# intentional type error
def test_top_objects_error() -> None:
    series = [object() for _ in range(4)]
    if TYPE_CHECKING:
        reveal_type(series)
    with pytest.raises(TypeError) as excinfo:
        top(series, 3)
    assert "'<' not supported" in str(excinfo.value)
```

`typing.TYPE_CHECKING` 在运行时为假，静态检查器则把它视作真。这样可以在检查时用 `reveal_type` 查看推断结果，Python 3.10 运行测试时也不会执行无导入的特殊调用。书中显式标出迭代器类型，避免报告显示冗长的生成器类型。即使删掉类型提示，这两项运行时测试也能得到同样的结果。下面的静态报告则显示 `TypeVar` 如何保留元素类型。


<aside class="fluent-callout" data-kind="note"><strong>版本补注 · `reveal_type`</strong>

原例靠检查器识别未导入的 `reveal_type`。从 Python 3.11 起，`typing` 提供同名函数。导入后在运行时调用它，会向标准错误打印实际类型并返回原对象。[Python 标准库 · reveal_type](https://docs.python.org/3.11/library/typing.html#typing.reveal_type)

</aside>


**示例 8-23 · 原书 Mypy 0.910 输出**


<pre class="fluent-terminal"><code><span class="terminal-input">$ mypy top_test.py</span>
<span class="terminal-output">top_test.py:32: note:</span>
<span class="terminal-output">    Revealed type is &quot;typing.Iterator[Tuple[builtins.int, builtins.str]]&quot;</span>
<span class="terminal-output">top_test.py:33: note:</span>
<span class="terminal-output">    Revealed type is &quot;builtins.list[Tuple[builtins.int, builtins.str]]&quot;</span>
<span class="terminal-output">top_test.py:34: note:</span>
<span class="terminal-output">    Revealed type is &quot;builtins.list[Tuple[builtins.int, builtins.str]]&quot;</span>
<span class="terminal-output">top_test.py:41: note:</span>
<span class="terminal-output">    Revealed type is &quot;builtins.list[builtins.object*]&quot;</span>
<span class="terminal-output">top_test.py:43: error:</span>
<span class="terminal-output">    Value of type variable &quot;LT&quot; of &quot;top&quot; cannot be &quot;object&quot;</span>
<span class="terminal-output">Found 1 error in 1 file (checked 1 source file)</span></code></pre>


三个报告分别确认 `series`、`expected` 和 `result` 的类型，原书的 Mypy 有时会打印兼容的旧式名字。第二个测试显示 `list[object]`，最后一行有意触发类型报错。原书把 `object*` 中的星号解释为当时 Mypy 标示推断类型的记号。它不属于 Python 的类型标注语法。


<aside class="fluent-callout" data-kind="note"><strong>工具版本差异 · 比较方法的参数种类</strong>

Pyright 1.1.410 的存根把 `tuple.__lt__` 的比较对象声明为仅限位置。示例 8-20 的原书协议允许用 `other=`，因此 Pyright 还会拒绝元组正例。若要在这版 Pyright 复现原书的正反例，可将协议的方法签名改成 `def __lt__(self, other: Any, /) -> bool: ...`。这样协议只要求位置调用，元组正例通过，`list[object]` 仍会报错。`sorted()` 的比较在运行时照常执行。[Python 类型规范 · 参数种类](https://typing.python.org/en/latest/spec/callables.html#parameter-kinds)

</aside>


协议的优势是可描述既有类及第三方类，符合签名的 `str`、`tuple`、`float` 等类型不用改源码就可满足它。普通鸭子类型本来也能这样写，只是对静态工具而言，原本隐含的需求现在可以显式检查。第 15 章讨论重载时还会把协议与类型变量结合。可以练习给前面的 `double()` 写一个约束 `__mul__` 的协议，原书参考解法在第 13 章。

#### Callable

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-93e7a4d544-1/">概念 · Callable 的协变与逆变</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7dfd634861-1/">先修 · 高阶函数与回调接口</a>

`Callable[[ParamType1, ParamType2], ReturnType]` 描述一个可调用对象。内部列表可含零个或多个位置参数类型。通常从 `collections.abc` 导入，旧版本可从 `typing` 导入。原书第 18 章的解释器会用到下面的签名。REPL 是读取、求值、打印、循环的缩写。

```python
from collections.abc import Callable
from typing import Any


def repl(input_fn: Callable[[Any], str] = input) -> None:
    ...
```

平时使用内置 `input`，测试时可传一个符合契约的替身。原书引用的 Typeshed 存根如下。它允许传入一个位置提示值，也允许省略。`Callable[[Any], str]` 则承诺调用方可以传入一个位置实参。上面的 `repl` 签名已去除原书 `input` 后多出的右方括号。

```text
def input(__prompt: Any = ...) -> str: ...
```

用 `Callable[[A, B], R]` 写出的形参按位置使用，无法指定关键字名和默认值。若只约束返回值，可写 `Callable[..., R]`。要具体约束关键字名和签名，可以声明带 `__call__` 的协议。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-93e7a4d544-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E6%9B%BF%E6%8D%A2%E9%80%9A%E7%9F%A5%E5%9B%9E%E8%B0%83%E6%97%B6%E4%BF%9D%E7%95%99%E5%85%B3%E9%94%AE%E5%AD%97">通知回调实操</a>，比较 `urgent` 名字及默认值改变后的调用结果。[Python 类型规范 · 回调协议](https://typing.python.org/en/latest/spec/callables.html#callback-protocols)

##### Callable 类型的变型

原书用温控系统示范：`update` 从探头读取温度，再调用显示组件。探头无实参并返回温度，显示组件接收一个温度并返回 `None`。

<img src="/images/fluent-python/06849c98fa2c16c7.webp" alt="学习补图8-B 回调的输入与输出">

*学习补图 · 替换回调时，它须接得住调用方可能给出的所有输入，并保证返回值满足调用方的预期。图中“更多”指接受范围。*

**示例 8-24 · 回调的协变和逆变**

```python
from collections.abc import Callable

def update(
        probe: Callable[[], float],
        display: Callable[[float], None]
    ) -> None:
    temperature = probe()
    # imagine lots of control code here
    display(temperature)

def probe_ok() -> int:
    return 42

def display_wrong(temperature: int) -> None:
    print(hex(temperature))

update(probe_ok, display_wrong)     # type error

def display_ok(temperature: complex) -> None:
    print(temperature)

update(probe_ok, display_ok)   # OK
```

`probe_ok` 返回整数，按 Python 数值标注约定可提供给期望 `float` 结果的调用方。返回类型沿着子类型可替代的方向变化，称为**协变**。

`display_wrong` 只接受整数，使用的 `hex` 不能处理浮点数。示例中碰巧传的是 42，运行能打印 `0x2a`，但 `update` 的签名允许换成返回 `42.5` 的探头，所以这个显示回调不符合接口，Mypy 会报告这一调用。`display_ok` 接受 `complex`，按照数值静态兼容规则也可以接收 `float`。一般来说，接口要一个能接收较窄类型的回调时，接受更宽类型的回调可替换它。参数方向相反，称为**逆变**。这里的数值类型是静态可赋值的特例，运行时不会自动转换。

用实参方向复述就是：能处理任意浮点输入的显示函数，也能供只传整数的调用方使用。反过来，要求整数的显示函数无法替换保证能处理浮点输入的显示函数。第 15 章会进一步讨论协变、逆变和不变。例如可变的 `list[T]` 通常不变。`list[int]` 无法赋给一个期待可以追加浮点数的 `list[float]` 变量； `list[complex]` 同样不能替代，因为使用方可能对元素执行大小比较。

#### NoReturn

`NoReturn` 标记一个不会正常返回的函数。例如 `sys.exit()` 会抛出 `SystemExit`。原书引用的存根如下。

```text
def exit(__status: object = ...) -> NoReturn: ...
```

双下划线表示静态意义上的仅限位置。等号后的省略号表示存在默认值，存根省略其细节。`object` 已包含 `None`，无需再写 `Optional[object]`。第 24 章示例 24-6 也用 `NoReturn` 标注一个构造详细消息并抛出 `AttributeError` 的方法。标准库中不少函数用这种方式标注正常路径不会返回，例如始终会抛出异常的错误处理函数。标为 `-> None` 的函数则可以正常完成，并返回 `None`。

## 参数签名与运行时测试

### 标注仅限位置和变长参数

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-2028749f45-1/">先修 · 函数签名与实参绑定</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-782fb18381-1/#%E5%87%BD%E6%95%B0%E7%B1%BB%E5%9E%8B%E6%8F%90%E7%A4%BA%E9%80%9F%E6%9F%A5">速查 · 函数类型提示</a>

回顾第 7 章的 `tag(name, /, *content, class_=None, **attrs)`。按示例补全标注。长签名按 blue 格式化工具的换行方式分行。

```python
from typing import Optional


def tag(
    name: str,
    /,
    *content: str,
    class_: Optional[str] = None,
    **attrs: str,
) -> str:
    ...
```

`*content: str` 约束每个被收集的位置值，函数体内 `content` 是 `tuple[str, ...]`。 `**attrs: str` 约束每个被收集的关键字值，函数体内 `attrs` 是 `dict[str, str]`。若不同值可为不同类型，可用联合；需要动态边界时也可使用 `Any`。这个签名只接收字符串形式的属性值，因此第 7 章的整型 `id=33` 在这里要写成 `id='33'` 才符合标注。

`/` 从 Python 3.8 起可用于自定义函数。PEP 484 的旧式写法是给参数名加双下划线。原书的 Mypy 理解两者。旧写法是检查器约定，解释器仍按常规形参处理 `__name`。

```python
from typing import Optional


def tag(
    __name: str,
    *content: str,
    class_: Optional[str] = None,
    **attrs: str,
) -> str:
    ...
```

### 不完美的类型与扎实的测试

大型代码库的维护者报告，静态检查提前发现了许多问题，让修复变得更便宜。作者熟悉的公司早在采用静态类型前就广泛推行自动测试。他在这里区分检查器的两种失误。

- **误报。** 运行正常的代码可能被工具报为错误。
- **漏报。** 某些代码通过检查，却在执行时发生错误。

作者也列出当时的工具限制。动态解包（如 `config(**settings)`）可能缺少可静态确定的键。属性、描述符、元类及其他元编程有时难于推断。新语法发布后，检查器也可能暂时拒绝新写法，甚至在分析时崩溃。原书提到，有些功能等了一年多才得到支持。对于键已知的映射，可以尝试用更精确的类型表示。具体能检出什么，仍受代码和工具版本影响。

普通的类型提示也无法保证「数量是大于零的整数」或「标签由 6 到 12 个 ASCII 字母组成」。此类业务规则仍需要运行时校验和测试。把检查器与测试运行器、lint 工具一起放进 CI，有助于从不同角度降低失败率。无论是否写了标注，测试都能直接操作 Python 代码的实际输入、输出和副作用。这个小节的标题和讨论受 Bruce Eckel 的《Strong Typing vs. Strong Testing》启发。文章还收录在 Joel Spolsky 编选的《The Best Software Writing I》（Apress）中。Eckel 喜欢 Python，也写过 C++、Java、Scala 和 Kotlin 方面的书。他在学习 Python 之前支持静态类型，后来认为，在双方都有充分单元测试的前提下，Python 程序同样可以达到 C++、Java 或 C# 程序的稳健程度，而 Python 的测试通常写得更快。第 15 章继续讲泛型类、变型、重载和类型断言。本笔记其他章节的许多例子也会继续使用标注。这里说的类型断言是 `cast()`，运行时不会替值做转换。

### 本章小结

本章先用 Mypy 的诊断引导给函数逐步添加标注，再对比传统鸭子类型和名义类型的适用场景。集合、元组及可调用对象等熟悉的类型，都能用泛型语法写得更精确。许多旧的 `typing` 集合名是为了标准类型尚不可参数化时准备的替代写法。

`Any`、`Optional`、`Union` 和 `NoReturn` 等特殊形式主要在静态分析中表达类型关系。类型变量兼顾约束与类型保留，`Protocol` 把隐含的鸭子类型约定写成可检查的结构。 `reveal_type` 可以显示工具推断出的类型。本章还覆盖了仅限位置和变长形参的标注。

类型提示技术复杂且持续演变，使用仍然是可选的。Guido 当时带头推进了 Python 类型提示，作者因此让这位卸任的 BDFL 说完本章最后一句话，也与题记呼应。原书脚注将其定位到《Type Hints by Guido van Rossum (March 2015)》视频的 13 分 40 秒处。

> 我不喜欢那种仿佛有义务随时添加类型提示的 Python。类型提示确实有它的位置，也有很多时候并不值得用。能够自行选择，是很好的事。<br>
> ——Guido van Rossum

### 延伸阅读

Bernát Gábor 在《The state of type hints in Python》主张，当单元测试值得写时，类型提示也值得用。作者喜爱测试，但探索性编程时认为两者都可能拖慢思路。他还推荐 Geir Arne Hjelle 的《Python Type Checking (Guide)》和 Claudio Jolowicz 的《Hypermodern Python Chapter 4: Typing》，后者也谈运行时类型验证。

想深入了解，Mypy 文档有教程、速查和常见问题，对其他检查器的用户也有价值。 `typing` 模块文档适合快速查阅，PEP 483 用可调用类型讲解变型，其他相关 PEP 面向核心开发者，读起来需要较多背景。第 15 章末的表 15-1 汇总截至 2021 年末的 PEP 背景。原书也推荐索引《Awesome Python Typing》。 [Mypy 文档](https://mypy.readthedocs.io/) · [PEP 483](https://peps.python.org/pep-0483/)

### 作者题外话

#### 骑车就好

Grant Petersen 在《Just Ride》里建议忘掉超轻但不舒服的自行车、耀眼的骑行服和硬底锁鞋。也可以放下没完没了地刷里程的念头，像小时候那样骑上车，享受骑行本身。作者借此说，如果编程只是工作中的工具、学习方式或爱好，未必需要到处加类型提示。动手写程序即可。

#### 类型对思维方式的影响

作者担心强制标注会影响 Python 编码风格。他承认多数 API 的使用者会受益于类型提示，不过 Python 的魅力之一是一个简单而有力的函数能胜过一整套 API。 `max()` 就是例子。第 15 章展示其标注需要 14 行，还不包括辅助的 `Protocol` 和 `TypeVar` 定义。如果库强制要求全面标注，他担心有些开发者会因此放弃设计这样灵活的函数。

他借用语言相对论的观点。强版本认为语言决定思想，弱版本认为语言只影响思考和决策。强版本一般被认为不成立，弱版本有实证支持。作者不知道针对编程语言的同类研究。学习不同范式的语言会让人变成更好的程序员，这个流行说法也还没有得到证明。他接着讲了自己的经验。最早使用的 Applesoft BASIC 没有直接的递归支持，要自己维护调用栈，他当时就很少考虑递归。后来写 Elixir 时又曾过度使用，直到发现 `Enum` 和 `Stream` 在内部代劳，应用层可以直接使用现成操作。练习 Elixir 也让他更常在 Python 和 Go 中采用函数式写法。

回到 Python 项目，作者认为，若 Kenneth Reitz 编写 requests 时必须标注所有函数，这个库的 API 也许会不同。Reitz 当时的目标是做一个易用、灵活、功能强的接口。他用 2020 年 5 月的 PyPI Stats 说明其影响力，当时 requests 排第四，日下载量约 260 万，排名第一的 urllib3 是其依赖之一。requests 的维护团队 2017 年决定不投入时间加标注。维护者 Cory Benfield 在一封邮件里认为，最符合 Python 习惯的 API 可能从这套类型系统中获得较少收益，因此更不容易采用。原书用 `requests.request()` 的 `files` 参数举例。下面保留旧式类型名 `basestring` 和 `file`，并把在两种容器形态里重复的联合完整展开。

```text
files: Optional[
    Union[
        Mapping[
            basestring,
            Union[
                Tuple[basestring, Optional[Union[basestring, file]]],
                Tuple[basestring, Optional[Union[basestring, file]], Optional[basestring]],
                Tuple[basestring, Optional[Union[basestring, file]], Optional[basestring], Optional[Headers]],
            ],
        ],
        Iterable[
            Tuple[
                basestring,
                Union[
                    Tuple[basestring, Optional[Union[basestring, file]]],
                    Tuple[basestring, Optional[Union[basestring, file]], Optional[basestring]],
                    Tuple[basestring, Optional[Union[basestring, file]], Optional[basestring], Optional[Headers]],
                ],
            ],
        ],
    ],
]
```

这段写法还依赖 `Headers` 的定义。以下是作者引用的历史草案，讨论的是标注成本，现代项目应查所用版本的接口。

```text
Headers = Union[
    Mapping[basestring, basestring],
    Iterable[Tuple[basestring, basestring]],
]
```

作者也举了 SQLAlchemy，说明元编程在当时给分析带来的压力。这些技术固然也会被滥用，但不少 Python 库好用，恰恰得益于这些动态能力。他关心学习系统的一次性成本，也关心持续维护标注的成本。动态解包若必须把实参逐项写出来，会令他想起早年的 Turbo Pascal。严格覆盖率还可能促使团队用代码生成减少样板。不同项目和场景容许例外是合理的。图灵奖得主、面向对象编程的先驱 Alan Kay 说，作为数学家，他很喜欢类型系统这个想法，但还没见过覆盖范围足够广的类型系统。作者因此感谢 Guido 将 Python 的类型标注做成可选功能，并主张按需使用，让团队为合理例外保留余地。

#### 鸭子类型的好处

作者习惯用鸭子类型思考。静态鸭子类型让开发者可以先做一部分检查，并保留不少灵活性。在 PEP 544 之前，他觉得整套标注方式不太符合 Python 的习惯；`typing.Protocol` 让这个局面取得平衡。

#### 泛型还是特化？

「泛型」一词在 Python 里听起来有些倒置。运行时一份普通列表可以装任意对象，而 `list[str]` 是更具体的静态承诺。在 Java 的历史语境里，这个词有另一层意思。Java 1.5 前，普通集合通过 `Object` 接收并返回引用，取出后若要按更具体的类型使用，就得做类型强制转换。数组当时已有自己的元素类型。到了 Java 1.5，集合可以用类型参数表达元素类型，因此称为泛型。

### 本章重点自测

1. 为什么 `def f(x: int) -> int` 无法保证收到的实际参数是正整数？
2. `Any` 和 `object` 都能接收各种对象。为什么只有其中一个可让检查器放过 `x * 2`？
3. `value: str | None` 与 `value: str | None = None` 在调用上有何区别？
4. 接口分别只需遍历、需要长度和切片、只要按键读取，应选择什么标注？
5. `tuple[int, ...]` 能否接收空元组？`tuple[int, str]` 呢？
6. `TypeVar('T', str, bytes)` 和 `TypeVar('T', bound=Hashable)` 分别约束什么？
7. 一个类可以在未继承某 `Protocol` 的情况下符合协议吗？
8. 为什么只接 `int` 的回调不能填入 `Callable[[float], None]` 的位置？
9. `*parts: str` 和 `**fields: int` 在函数体里分别是什么类型？
10. `-> NoReturn` 和 `-> None` 分别给调用方什么承诺？
11. `raw` 是字符串 `'3'`。执行 `n = cast(int, raw)` 后，`n + 1` 能得到 `4` 吗？如何让字符串真正参与整数运算？
12. 把 `TicketId` 传给用 `TypeVar('T', str, bytes)` 声明的原样返回函数后，为什么检查器不允许调用返回值的 `queue()`？怎样保留 `TicketId`？
13. 通知服务会用 `urgent=True` 调用回调。参数类型相同的两个实现分别写 `urgent` 和 `priority`，哪一个符合协议？若把 `urgent` 改成必填，会失去哪一种调用？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. 普通标注不会在运行时验证实参，`int` 也没有表达正数范围，需要校验和测试。
2. `Any` 表示该处类型动态未知，允许工具放宽运算检查。`object` 只保证其自身接口，没有承诺乘法。
3. 两者都允许显式传 `None`，加默认值的版本还允许省略。
4. 分别用 `Iterable[T]`、`Sequence[T]` 和 `Mapping[K, V]`。
5. 前者可以，是零个或多个整数的元组。后者需要恰好两项且位置类型确定。
6. 前者从列出的候选中选择一个类型，后者允许工具推断任何符合上界的类型。
7. 可以，类型检查器会对照要求的成员及各自类型。
8. 调用方可以交来浮点值，只接整数的回调不能处理这类输入。
9. `tuple[str, ...]` 和 `dict[str, int]`。
10. `NoReturn` 表示调用无法正常返回。`None` 表示允许正常完成，返回值是 `None`。
11. `cast()` 返回原对象，实际仍在做字符串与整数的加法，会抛出 `TypeError`。`int(raw)` 才会解析字符串，随后可以相加。接口有取值范围时，还要校验转换结果。
12. 取值约束只能从 `str` 和 `bytes` 中选择，这里会选择 `str`。若接口只处理 `str` 及其子类，可改为 `TypeVar('T', bound=str)`，让工具推断出 `TicketId`。
13. 能接收 `urgent` 的实现符合这个关键字要求。只接收 `priority` 的实现会拒绝 `urgent=True`。把 `urgent` 改成必填后，调用方不能省略它，因此也不符合原协议。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-edf23ffc3b-1/">第 9 章 装饰器与闭包</a>
