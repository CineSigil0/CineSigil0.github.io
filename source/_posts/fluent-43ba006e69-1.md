---
title: 第 16 章 运算符重载
date: '2026-12-01 08:19:00'
description: Python 学习笔记，第 16 章 运算符重载。
cover: /images/covers/fluent-43ba006e69-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: af7ee3f66f471fdd
obsidian_day: '2026-12-01'
obsidian_order: 20
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>变隐龙（第三世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-18296e1b66-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-6e69ca9c36-1/">下一章</a>

## 单目运算与向量加法

### 本章重点线索

- 从 `-v`、`+v` 和 `abs(v)` 看特殊方法怎样描述数值行为。
- 追踪异类型的 `a + b`，理解前向方法、反向方法和 `NotImplemented`。
- 给向量的加法、标量乘法和点积规定输入、尺寸与结果类型。
- 比较 `==`、`!=` 的身份回退和大小比较的失败方式。
- 用别名观察 `+=` 的原地更新与重新绑定，识别两者对调用方的影响。

> 我对运算符重载有些矛盾。我在 Java 中省略它，很大程度是因为在 C++ 中看过太多滥用。<br>
> ——Java 的设计者 James Gosling

复利可以写成下面的算式。这些位于两个操作数之间的符号叫中缀运算符。

```python
interest = principal * ((1 + rate) ** periods - 1)
```

Python 中可使用 `decimal.Decimal`，让十进制输入按明确的算术上下文计算，同时保留公式的写法。十进制输入可以精确表示，运算结果仍受精度与舍入规则约束。原书对照了 Java 中 `principal` 和 `rate` 为 `BigDecimal`、`periods` 为整数时的写法。

```java
BigDecimal interest = principal.multiply(BigDecimal.ONE.add(rate)
                                .pow(periods).subtract(BigDecimal.ONE));
```

符号与数学含义相符时，运算符重载能让表达式更接近问题本身。NumPy 等库也用同一套运算入口，让数组可直接出现在公式里。作者认为，对金融、科研等使用者而言，在易用的高级语言中保留熟悉的公式写法，可能也是 Python 在数据科学中广泛流行的一个原因。

第 1 章用入门向量演示过 `__add__` 和 `__mul__`。本章以第 12 章的多维向量为基础，继续讨论以下问题。

- 运算方法如何报告自己不支持某个操作数。
- 如何用鸭子类型或 ABC 检查接纳多种操作数。
- 丰富比较运算符有哪些独立规则。
- `+=` 等增强赋值如何回退，又如何提供定制实现。

第 11 章的二维向量也会回来作对照。例如最初版本的 `Vector2d(3, 4)` 可以与 `[3, 4]` 比较相等。本章会讨论何时应该给跨类型比较这样的含义。

### 本章有哪些新增内容

第二版的标量乘法尝试 `float()`，替代第一版的 `numbers.Real` 检查。Python 3.5 新增的矩阵乘法运算符 `@` 现已纳入主线，其中的点积例子按 `Sized` 和 `Iterable` 识别能力。延伸阅读新增了 Guido van Rossum 的文章，并举出文件路径和 Scapy 组合网络协议层等非数学例子。

### 运算符重载入门

运算符重载指类可以通过数据模型指定的特殊方法支持已有语法。诸如 `+`、`|` 是中缀运算符，`-` 作为前缀时是单目运算符。调用、属性访问和下标也有相应的数据模型入口，本章重点是算术和比较。运算符用得合适，可以让 API 和表达式更易读。滥用时会让调用者误解含义，甚至掩盖错误或性能瓶颈。可以在自定义类中实现特殊方法，不能直接改写内置类型自身的运算规则，也不能发明新运算符。`is`、`and`、`or`、`not` 的规则由解释器定义；布尔上下文可调用 `__bool__` 或 `__len__`，按位运算 `&`、`|`、`~` 则有自己的重载方法。

通常运算符会从操作数的类型查找特殊方法，和直接写 `a.__add__(b)` 的实例属性访问不同。类型不匹配时尤其需要区分这两种写法：直接调用返回方法的结果，运算符表达式还可能尝试右操作数的方法。 [Python 数据模型](https://docs.python.org/3.10/reference/datamodel.html#emulating-numeric-types)


<aside class="fluent-callout" data-kind="tip"><strong>按版本运行示例</strong>

以第 12 章示例 12-16 为底稿。把示例 16-1 的单目方法和 16-10 的最终加法放入类体得到 `vector_v6.py`，先运行 16-4、16-7 的演示时仅使用各自的临时加法。接着加入 16-11、16-12 的方法得到 `vector_v7.py`，再替换相等方法得到 `vector_v8.py`。二维向量使用第 11 章示例 11-11。入门方法列表也可回查 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-8672f3919d-1/">旧笔记 · 运算符重载</a>。

</aside>


### 单目运算符

| 写法 | 特殊方法 | 例子 |
| --- | --- | --- |
| `-x` | `__neg__` | `-(-2)` 得到 `2`。 |
| `+x` | `__pos__` | 对整数一般保留数值，其他类型可以按上下文处理。 |
| `~x` | `__invert__` | 对整数有 `~x == -(x + 1)`，因此 `~2` 得到 `-3`。 |
| `abs(x)` | `__abs__` | 给向量返回长度等合适的标量。 |

一般的单目运算按表达式求值，避免修改操作数。根据契约可以返回新对象，也可以在不可变且值相同的情况下返回自身。若提供按位取反，含义也要适配域。例如 pandas 用 `~` 对布尔筛选条件逐项取反。

**示例 16-1 · vector_v6.py，增加两个单目运算符**

```python
def __abs__(self):
    return math.hypot(*self)

def __neg__(self):
    return Vector(-x for x in self)

def __pos__(self):
    return Vector(self)
```

把这几个方法放进第 12 章 `vector_v5.py` 的 `Vector` 类体。类已有 `math` 导入、可迭代分量和接收迭代对象的构造器，因此能用生成器表达式产生逐项取负的分量，也能复制成一个值相等的新向量。没有实现 `__invert__`，`~v` 会抛 `TypeError`。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v = Vector([3, 4])</span>
<span class="terminal-input">&gt;&gt;&gt; -v</span>
<span class="terminal-output">Vector([-3.0, -4.0])</span>
<span class="terminal-input">&gt;&gt;&gt; +v</span>
<span class="terminal-output">Vector([3.0, 4.0])</span>
<span class="terminal-input">&gt;&gt;&gt; abs(v)</span>
<span class="terminal-output">5.0</span>
<span class="terminal-input">&gt;&gt;&gt; ~v</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">TypeError: bad operand type for unary ~: &#39;Vector&#39;</span></code></pre>


#### x 与 +x 何时不相等

`Decimal` 的一元正号把当前上下文的精度与舍入规则应用到该数。运算前后更换精度时，`+x` 可能改变数值。

**示例 16-2 · 改变 Decimal 上下文精度**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import decimal</span>
<span class="terminal-input">&gt;&gt;&gt; ctx = decimal.getcontext()</span>
<span class="terminal-input">&gt;&gt;&gt; ctx.prec = 40</span>
<span class="terminal-input">&gt;&gt;&gt; one_third = decimal.Decimal(&#39;1&#39;) / decimal.Decimal(&#39;3&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; one_third</span>
<span class="terminal-output">Decimal(&#39;0.3333333333333333333333333333333333333333&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; one_third == +one_third</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; ctx.prec = 28</span>
<span class="terminal-input">&gt;&gt;&gt; one_third == +one_third</span>
<span class="terminal-output">False</span>
<span class="terminal-input">&gt;&gt;&gt; +one_third</span>
<span class="terminal-output">Decimal(&#39;0.3333333333333333333333333333&#39;)</span></code></pre>


先以 40 位精度计算 `1 / 3`。降到 28 位后，原对象的值保持原样，`+one_third` 则重新按当前精度求值。若只在一小段代码里选择精度，可在 `decimal.localcontext()` 块中设置。

`Counter` 的加法按键相加，并从结果丢掉零和负计数。单目 `+` 可以理解为加上空计数器，得到只含正计数的新对象。

**示例 16-3 · 单目正号滤出 Counter 的正计数**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from collections import Counter</span>
<span class="terminal-input">&gt;&gt;&gt; ct = Counter(&#39;abracadabra&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; ct</span>
<span class="terminal-output">Counter(&#123;&#39;a&#39;: 5, &#39;b&#39;: 2, &#39;r&#39;: 2, &#39;c&#39;: 1, &#39;d&#39;: 1&#125;)</span>
<span class="terminal-input">&gt;&gt;&gt; ct[&#39;r&#39;] = -3</span>
<span class="terminal-input">&gt;&gt;&gt; ct[&#39;d&#39;] = 0</span>
<span class="terminal-input">&gt;&gt;&gt; ct</span>
<span class="terminal-output">Counter(&#123;&#39;a&#39;: 5, &#39;b&#39;: 2, &#39;c&#39;: 1, &#39;d&#39;: 0, &#39;r&#39;: -3&#125;)</span>
<span class="terminal-input">&gt;&gt;&gt; +ct</span>
<span class="terminal-output">Counter(&#123;&#39;a&#39;: 5, &#39;b&#39;: 2, &#39;c&#39;: 1&#125;)</span></code></pre>


输出的键顺序与计数及原容器的迭代顺序相关。本例保留大于零的三个键，原计数器仍保有零计数和负计数。

### 为向量加法重载 +

一般序列常用 `+` 拼接、用 `*` 重复。这里的 `Vector` 选择数学习惯，`+` 表示各对应分量相加。如果需要序列拼接或重复，可先用向量的迭代能力转成内置序列，再把结果交回向量构造器。原书给出这两种写法。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v1 = Vector([1, 2, 3])</span>
<span class="terminal-input">&gt;&gt;&gt; v2 = Vector([4, 5, 6])</span>
<span class="terminal-input">&gt;&gt;&gt; v_concatenated = Vector(list(v1) + list(v2))</span>
<span class="terminal-input">&gt;&gt;&gt; v_repeated = Vector(tuple(v1) * 5)</span></code></pre>


对于维度不同的向量，严格数学接口往往拒绝。这本笔记采用零补齐约定，适用于把缺失分量作为零的场景。例如 `Vector([3, 4, 5, 6]) + Vector([1, 2])` 得到分量 `[4, 6, 5, 6]`。 `zip_longest` 给缺失值填 `0.0`，生成器按分量计算并创建结果向量。

**示例 16-4 · Vector.__add__ 的第一版**

```python
# inside the Vector class

def __add__(self, other):
    pairs = itertools.zip_longest(self, other, fillvalue=0.0)
    return Vector(a + b for a, b in pairs)
```

其协作范围由实际操作决定：右操作数可为 `Vector`，也可以是二维向量或元组，只要能遍历并提供适合相加的值。将以下方法片段放回类体时，模块需要 `import itertools`。带完整方法的二维向量在第 11 章，章节中的原文件名为 `vector2d_v3.py`。

先用原书的两组输入检查向量加法。等长时逐项相加，本例参考信息检索等应用，在维数不同时给较短向量补零，保留较长向量的其余坐标。普通 `+` 返回新向量，两个输入仍可继续使用。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v1 = Vector([3, 4, 5])</span>
<span class="terminal-input">&gt;&gt;&gt; v2 = Vector([6, 7, 8])</span>
<span class="terminal-input">&gt;&gt;&gt; v1 + v2</span>
<span class="terminal-output">Vector([9.0, 11.0, 13.0])</span>
<span class="terminal-input">&gt;&gt;&gt; v1 + v2 == Vector([3 + 6, 4 + 7, 5 + 8])</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; v1 = Vector([3, 4, 5, 6])</span>
<span class="terminal-input">&gt;&gt;&gt; v3 = Vector([1, 2])</span>
<span class="terminal-input">&gt;&gt;&gt; v1 + v3</span>
<span class="terminal-output">Vector([4.0, 6.0, 5.0, 6.0])</span></code></pre>


**示例 16-5 · Vector 在左时可与其他可迭代对象相加**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v1 = Vector([3, 4, 5])</span>
<span class="terminal-input">&gt;&gt;&gt; v1 + (10, 20, 30)</span>
<span class="terminal-output">Vector([13.0, 24.0, 35.0])</span>
<span class="terminal-input">&gt;&gt;&gt; from vector2d_v3 import Vector2d</span>
<span class="terminal-input">&gt;&gt;&gt; v2d = Vector2d(1, 2)</span>
<span class="terminal-input">&gt;&gt;&gt; v1 + v2d</span>
<span class="terminal-output">Vector([4.0, 6.0, 5.0])</span></code></pre>


**示例 16-6 · 调换左右，第一版还无法处理**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v1 = Vector([3, 4, 5])</span>
<span class="terminal-input">&gt;&gt;&gt; (10, 20, 30) + v1</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  File &quot;&lt;stdin&gt;&quot;, line 1, in &lt;module&gt;</span>
<span class="terminal-error">TypeError: can only concatenate tuple (not &quot;Vector&quot;) to tuple</span>
<span class="terminal-input">&gt;&gt;&gt; from vector2d_v3 import Vector2d</span>
<span class="terminal-input">&gt;&gt;&gt; v2d = Vector2d(1, 2)</span>
<span class="terminal-input">&gt;&gt;&gt; v2d + v1</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  File &quot;&lt;stdin&gt;&quot;, line 1, in &lt;module&gt;</span>
<span class="terminal-error">TypeError: unsupported operand type(s) for +: &#39;Vector2d&#39; and &#39;Vector&#39;</span></code></pre>


#### 前向与反向分派

原书说明，数据模型文档把 `__radd__` 一类方法称为 reflected，数值库文档也使用 reverse。作者偏爱后一种说法，因为它和 forward 正好描述运算的两个方向。

对通常的异类型 `a + b`，解释器先尝试左边类型的 `__add__`。缺少该方法，或方法返回 `NotImplemented` 时，可以尝试右边类型的 `__radd__`。如果两种方案都不支持，通常抛出 `TypeError`。任何一个候选抛出异常都会中断这一轮分派。

<img src="/images/fluent-python/b56601f9febabc79.webp" alt="图16-1 加法的前向和反向分派">

*图 16-1 · 通常的异类型路径。右侧是真子类并提供不同反向实现时，它可以优先。算术的同类型情形不会再把右边的反向方法当作独立候选。*

如果 `type(b)` 是 `type(a)` 的真子类且提供不同的反向实现，就先给右边机会。这让子类可覆盖祖先处理混合运算的方式。这里的子类关系不考虑 ABC 的虚拟注册。算术两操作数类型相同时，左边若返回 `NotImplemented`，解释器不会再靠同类型的右侧反向方法求解。原图突出常见左先路径，完整例子见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-42b919a80b-1/">运算符分派与 NotImplemented</a>。


<aside class="fluent-callout" data-kind="tip"><strong>用返回值表达“此组合我不处理”</strong>

`NotImplemented` 是运算协议识别的单例。 `NotImplementedError` 是异常，抛出它会结束当前运算。应当用 `is NotImplemented` 判断这个值。Python 3.14 起，把它当布尔值求值会抛出 `TypeError`。 [Python 数据模型 · NotImplemented](https://docs.python.org/3/reference/datamodel.html#notimplemented)

</aside>



<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 转换异常前先确认是哪一步失败</strong>

右操作数不受支持时可返回 `NotImplemented`。已经接收操作数、却在读取金额或运算时发生错误，可能需要保留原始异常。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-42b919a80b-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E4%BF%9D%E7%95%99%E5%8F%97%E6%94%AF%E6%8C%81%E6%93%8D%E4%BD%9C%E6%95%B0%E7%9A%84%E5%86%85%E9%83%A8%E5%BC%82%E5%B8%B8">混合类型运算实操</a>，对照两种实现的异常和调用轨迹。

</aside>


**示例 16-7 · 加入反向的 __radd__**

```python
# inside the Vector class

def __add__(self, other):
    pairs = itertools.zip_longest(self, other, fillvalue=0.0)
    return Vector(a + b for a, b in pairs)

def __radd__(self, other):
    return self + other
```

在这套实数向量加法中，交换左右数值仍能得到相同结果，因此可以委托给已有加法。原书还给出另一种定义，把同一个函数同时用于前向与反向入口。

```python
# inside the Vector class, after defining __add__
__radd__ = __add__
```

这个赋值保存的是当时类体里的函数。若子类后来只覆盖 `__add__`，继承来的别名仍指向原实现。若设计的是拼接或减法等有顺序意义的操作，反向实现应按原来的顺序计算 `other 运算 self`。

对不能迭代的整数，第一版在构造 `zip_longest` 时失败。对可以迭代的字符串，它构造出了配对，直到向量构造器消费生成器时才因浮点与字符串相加失败。

**示例 16-8 · 右操作数不可迭代**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v1 + 1</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  File &quot;&lt;stdin&gt;&quot;, line 1, in &lt;module&gt;</span>
<span class="terminal-error">  File &quot;vector_v6.py&quot;, line 328, in __add__</span>
<span class="terminal-error">    pairs = itertools.zip_longest(self, other, fillvalue=0.0)</span>
<span class="terminal-error">TypeError: &#39;int&#39; object is not iterable</span></code></pre>


原书的末行错误来自旧版 `zip_longest`，提示第二个参数必须支持迭代。这里显示 CPython 3.10.13 的实际文字。

**示例 16-9 · 字符串能迭代，但元素不能相加**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v1 + &#39;ABC&#39;</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  File &quot;&lt;stdin&gt;&quot;, line 1, in &lt;module&gt;</span>
<span class="terminal-error">  File &quot;vector_v6.py&quot;, line 329, in __add__</span>
<span class="terminal-error">    return Vector(a + b for a, b in pairs)</span>
<span class="terminal-error">  File &quot;vector_v6.py&quot;, line 243, in __init__</span>
<span class="terminal-error">    self._components = array(self.typecode, components)</span>
<span class="terminal-error">  File &quot;vector_v6.py&quot;, line 329, in &lt;genexpr&gt;</span>
<span class="terminal-error">    return Vector(a + b for a, b in pairs)</span>
<span class="terminal-error">TypeError: unsupported operand type(s) for +: &#39;float&#39; and &#39;str&#39;</span></code></pre>


如果预期遇到某种不支持的操作数组合，让方法返回 `NotImplemented` 可以把匹配机会交给对方。示例用一处 `try/except TypeError` 覆盖整个构造路径，兼顾迭代和分量的错误。

**示例 16-10 · 加法与反向加法的最终清单**

```python
def __add__(self, other):
    try:
        pairs = itertools.zip_longest(self, other, fillvalue=0.0)
        return Vector(a + b for a, b in pairs)
    except TypeError:
        return NotImplemented

def __radd__(self, other):
    return self + other
```

这组代码用 EAFP 尝试所需操作。工程实现应确保捕获的 `TypeError` 确实表示输入类型不由此方法处理。范围过宽可能掩盖迭代器自身的错误。一次性迭代器也可能耗掉一部分，再回退时位置已改变。`return self + other` 可能再触发一次运算分派；若反向方法需要直接复用同一算法并保留其返回的 `NotImplemented`，可用 `return self.__add__(other)`。返回值与异常的细节见双链练习。


<aside class="fluent-callout" data-kind="tip"><strong>实操 · 回退后迭代器从哪里继续</strong>

返回 `NotImplemented` 可以让解释器尝试另一个实现，已经取出的元素不会自动回到迭代器。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-42b919a80b-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E5%8F%8D%E5%90%91%E6%96%B9%E6%B3%95%E5%8F%AA%E8%83%BD%E7%9C%8B%E5%88%B0%E6%9C%AA%E6%B6%88%E8%B4%B9%E7%9A%84%E6%95%B0%E6%8D%AE">一次性输入实操</a>，用示例 16-10 记录前向加法取了几项，以及反向方法还能读到什么。

</aside>


## 标量乘法与矩阵运算符

### 为标量乘法重载 *

`Vector([1, 2, 3]) * 10` 表示每个分量分别乘 10，结果为 `Vector([10.0, 20.0, 30.0])`。也可以写 `11 * v`，由反向方法处理。乘一个数和两个向量的点积是不同的操作。本笔记将后者交给 `@`。

最简单的写法是逐项执行 `n * scalar`。本向量用 `array('d')` 存储分量，必须得到可表示的浮点结果。第二版先尝试把标量转成 `float`，用鸭子类型接受不同的数值对象。把以下清单里的两个运算方法加入上一版类，而保留第 12 章的其余序列方法。

原书先给出两个基本调用。向量在右时解释器会尝试反向乘法。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v1 = Vector([1, 2, 3])</span>
<span class="terminal-input">&gt;&gt;&gt; v1 * 10</span>
<span class="terminal-output">Vector([10.0, 20.0, 30.0])</span>
<span class="terminal-input">&gt;&gt;&gt; 11 * v1</span>
<span class="terminal-output">Vector([11.0, 22.0, 33.0])</span></code></pre>


**示例 16-11 · vector_v7.py，增加标量乘法**

```python
class Vector:
    typecode = 'd'

    def __init__(self, components):
        self._components = array(self.typecode, components)

    # many methods omitted in book listing, see vector_v7.py
    # in https://github.com/fluentpython/example-code-2e

    def __mul__(self, scalar):
        try:
            factor = float(scalar)
        except TypeError:
            return NotImplemented
        return Vector(n * factor for n in self)

    def __rmul__(self, scalar):
        return self * scalar
```

整数、布尔值和分数都可走这个路径。`v * Fraction(1, 3)` 的分量会使用浮点近似。原书先前用 `numbers.Real` 检查，现改用转换以避免把具体的运行时数值塔当成静态标注的前提。转换比查名更接近实际操作，但本例会接受能解析为浮点的字符串。无效字符串会抛出 `ValueError`，极大的整数还可能触发 `OverflowError`，清单只捕获 `TypeError`。库需要自行约定是否接收文本、何时返回 `NotImplemented`、何时把有效类型的非法数值报告为错误。

也可以用第 13 章的 `typing.SupportsFloat` 做成员检查。作者在标量乘法中选择直接调用 `float()`，而下一节的点积会用 ABC 检查右操作数。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v1 = Vector([1.0, 2.0, 3.0])</span>
<span class="terminal-input">&gt;&gt;&gt; 14 * v1</span>
<span class="terminal-output">Vector([14.0, 28.0, 42.0])</span>
<span class="terminal-input">&gt;&gt;&gt; v1 * True</span>
<span class="terminal-output">Vector([1.0, 2.0, 3.0])</span>
<span class="terminal-input">&gt;&gt;&gt; from fractions import Fraction</span>
<span class="terminal-input">&gt;&gt;&gt; v1 * Fraction(1, 3)</span>
<span class="terminal-output">Vector([0.3333333333333333, 0.6666666666666666, 1.0])</span></code></pre>


### 让 @ 成为中缀运算符

`@` 一直用在装饰器之前。PEP 465 从 Python 3.5 起允许它作中缀矩阵乘法，数据模型的入口为 `__matmul__`、`__rmatmul__` 和 `__imatmul__`。它让矩阵公式可以沿用熟悉的中缀表示。NumPy 能用 `@` 处理符合其维度规则的数组。对于本章的一维实数向量，`@` 定义为点积。 [PEP 465](https://peps.python.org/pep-0465/)

以前，NumPy 中通常写 `numpy.dot(a, b)`。数值计算社区希望在长公式中直接写 `a @ b`。为此，Python 3.5 除了增加特殊方法入口，也让语法分析器接受中缀 `@`。在 3.4 中这样写会报语法错误。原书指出，写作时标准库自己的类型没有使用这三种方法，但自定义类型和 NumPy 等库可以实现它们。下方第一组向量的结果来自 `1*5 + 2*6 + 3*7`。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; va = Vector([1, 2, 3])</span>
<span class="terminal-input">&gt;&gt;&gt; vz = Vector([5, 6, 7])</span>
<span class="terminal-input">&gt;&gt;&gt; va @ vz</span>
<span class="terminal-output">38.0</span>
<span class="terminal-input">&gt;&gt;&gt; [10, 20, 30] @ vz</span>
<span class="terminal-output">380.0</span>
<span class="terminal-input">&gt;&gt;&gt; va @ 3</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-input">...</span>
<span class="terminal-error">TypeError: unsupported operand type(s) for @: &#39;Vector&#39; and &#39;int&#39;</span></code></pre>


**示例 16-12 · vector_v7.py，增加点积**

```python
class Vector:
    # many methods omitted in book listing

    def __matmul__(self, other):
        if (isinstance(other, abc.Sized) and
            isinstance(other, abc.Iterable)):
            if len(self) == len(other):
                return sum(a * b for a, b in zip(self, other))
            else:
                raise ValueError('@ requires vectors of equal length.')
        else:
            return NotImplemented

    def __rmatmul__(self, other):
        return self @ other
```

将运算方法放回同一个 `Vector` 类，模块顶部导入 `from collections import abc`。原书要求另一侧既可取长度又可迭代。检查通过但长度不同立即抛 `ValueError`。长度相同时用 `zip` 逐项相乘，再由 `sum` 累加，结果是标量。空向量与空向量的结果按清单是整数 `0`，需要统一浮点返回类型时可显式使用 `sum(..., 0.0)`。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; Vector([1, 2]) @ [3]</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">ValueError: @ requires vectors of equal length.</span>
<span class="terminal-input">&gt;&gt;&gt; Vector([]) @ []</span>
<span class="terminal-output">0</span></code></pre>


用 `Sized`、`Iterable` 检查所需能力是第 13 章所说的鹅类型。 `Vector` 不需要显式继承这两个类，方法就足以通过这里的结构检查。它仍不能证明每一项可乘、元素有稳定顺序、实际迭代长度等于 `len()`。工程上按调用方契约决定是否接收生成器、映射和其他可迭代对象。复数及矩阵的乘法也有不同规则，不能照抄本例交换操作数。参见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-282f1ad42d-1/">向量运算、维度契约与惰性求值</a>。


<aside class="fluent-callout" data-kind="tip"><strong>用 zip 的 strict 核对实际迭代次数</strong>

Python 3.10 起，`zip(a, b, strict=True)` 在消费时遇到两侧产出数量不同时会抛 `ValueError`。原书建议用它替换内层的长度比较，并改用 `try/except`。这里要区分尺寸检查和分量运算。若对整个乘积求和捕获 `ValueError`，分量乘法自己的异常也可能被误报成尺寸错误。

</aside>


#### 算术运算符回顾

常见中缀运算符和相应的三个入口如下。普通运算一般建立结果，增强赋值还要把返回值写回左侧目标。

**表 16-1 · 中缀运算符的前向、反向与原地方法**

| 运算符 | 前向 | 反向 | 原地 | 用途 |
| --- | --- | --- | --- | --- |
| `+` | `__add__` | `__radd__` | `__iadd__` | 加法或拼接 |
| `-` | `__sub__` | `__rsub__` | `__isub__` | 减法 |
| `*` | `__mul__` | `__rmul__` | `__imul__` | 乘法或重复 |
| `/` | `__truediv__` | `__rtruediv__` | `__itruediv__` | 真除法 |
| `//` | `__floordiv__` | `__rfloordiv__` | `__ifloordiv__` | 向下取整除法 |
| `%` | `__mod__` | `__rmod__` | `__imod__` | 取模 |
| `divmod()` | `__divmod__` | `__rdivmod__` | 无 | 同时返回整除商与余数 |
| `**` 或 `pow()` | `__pow__` | `__rpow__` | `__ipow__` | 幂运算 |
| `@` | `__matmul__` | `__rmatmul__` | `__imatmul__` | 矩阵乘法 |
| `&` | `__and__` | `__rand__` | `__iand__` | 按位与 |
| `\|` | `__or__` | `__ror__` | `__ior__` | 按位或 |
| `^` | `__xor__` | `__rxor__` | `__ixor__` | 按位异或 |
| `<<` | `__lshift__` | `__rlshift__` | `__ilshift__` | 左移 |
| `>>` | `__rshift__` | `__rrshift__` | `__irshift__` | 右移 |


<aside class="fluent-callout" data-kind="note"><strong>表中两处版本和入口说明</strong>

原书在 `divmod()` 行列了 `__idivmod__`，数据模型没有由增强赋值触发它的语法或入口，表中据此标为“无”。`pow(a, b, mod)` 的第三个参数可传给对应幂运算方法，三参数形式从 Python 3.14 起也会在需要时尝试 `__rpow__`。 [Python 数据模型 · 模拟数值类型](https://docs.python.org/3/reference/datamodel.html#emulating-numeric-types)

</aside>


## 丰富比较与增强赋值

### 丰富比较运算符

比较运算符没有单独的 `__rlt__` 或 `__req__`。正向和反向使用同一组方法，换边时根据运算含义选择对称方法。对 `a > b` 而言，换边后尝试的是 `b < a`。右侧类型是真子类时，优先给它的对应方法机会。

**表 16-2 · 丰富比较的常见调用顺序与最终回退**

| 运算 | 常规正向尝试 | 反向尝试 | 皆不支持时 |
| --- | --- | --- | --- |
| `a == b` | `a.__eq__(b)` | `b.__eq__(a)` | `a is b` |
| `a != b` | `a.__ne__(b)` | `b.__ne__(a)` | `a is not b` |
| `a > b` | `a.__gt__(b)` | `b.__lt__(a)` | `TypeError` |
| `a < b` | `a.__lt__(b)` | `b.__gt__(a)` | `TypeError` |
| `a >= b` | `a.__ge__(b)` | `b.__le__(a)` | `TypeError` |
| `a <= b` | `a.__le__(b)` | `b.__ge__(a)` | `TypeError` |

这里的回退只发生在两边都不处理时。比较方法可以抛出异常，也可以返回由域定义的结果，例如某些数组的逐项比较。原表将 `!=` 的最后一步写作 `not (a == b)`。一般情况下，解释器在两方都拒绝 `__ne__` 后直接用身份；从 `object` 继承的默认 `__ne__` 则先委托给相等实现，只有拿到具体结果才取反。这是两个层次。直接写 `self == other` 会重新触发一轮运算分派，不能把它当成 `object.__ne__` 的精确实现。 [Python 数据模型 · 丰富比较](https://docs.python.org/3.10/reference/datamodel.html#object.__lt__)


<aside class="fluent-callout" data-kind="tip"><strong>实操 · 同时测试等于和不等于</strong>

如果自定义 `__ne__` 一律返回 `NotImplemented`，两个值相等的不同实例仍可能在 `!=` 中按身份判为不同。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-42b919a80b-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E5%90%8C%E4%B8%80%E4%B8%9A%E5%8A%A1%E5%80%BC%E7%9A%84%E7%AD%89%E4%BA%8E%E4%B8%8E%E4%B8%8D%E7%AD%89%E4%BA%8E">比较契约实操</a>，对比两个版本的 `==` 与 `!=`。

</aside>


第 12 章的 `Vector.__eq__` 判断长度相同，再逐分量比较。只要对象能取长度和遍历，一些不同类型也会被判相等。保留其原实现可复现下列结果。

```python
# inside the Vector class
def __eq__(self, other):
    return (len(self) == len(other) and
            all(a == b for a, b in zip(self, other)))
```

**示例 16-13 · 与 Vector、Vector2d 及元组比较**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; va = Vector([1.0, 2.0, 3.0])</span>
<span class="terminal-input">&gt;&gt;&gt; vb = Vector(range(1, 4))</span>
<span class="terminal-input">&gt;&gt;&gt; va == vb</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; vc = Vector([1, 2])</span>
<span class="terminal-input">&gt;&gt;&gt; from vector2d_v3 import Vector2d</span>
<span class="terminal-input">&gt;&gt;&gt; v2d = Vector2d(1, 2)</span>
<span class="terminal-input">&gt;&gt;&gt; vc == v2d</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-input">...</span>
<span class="terminal-error">TypeError: object of type &#39;Vector2d&#39; has no len()</span>
<span class="terminal-input">&gt;&gt;&gt; t3 = (1, 2, 3)</span>
<span class="terminal-input">&gt;&gt;&gt; va == t3</span>
<span class="terminal-output">True</span></code></pre>



<aside class="fluent-callout" data-kind="note"><strong>原书给出 True，实际清单会报错</strong>

第 11 章 `Vector2d` 能迭代，却没有 `__len__`。因此早期的 `Vector.__eq__` 在 `len(other)` 处抛异常，右边没有机会参与。这一问题也可用作者配套的第 7 版向量复现。下一版先按类型判断，有意把此次比较交给二维向量，结果才是 `True`。 [作者第 7 版向量源码](https://github.com/fluentpython/example-code-2e/blob/master/16-op-overloading/vector_v7.py) · [二维向量源码](https://github.com/fluentpython/example-code-2e/blob/master/16-op-overloading/vector2d_v3.py)

</aside>


相等关系要符合业务预期。列表和元组即使内容相同，一般也不相等。本笔记下一版只主动处理 `Vector` 及其派生类，让别的类型有机会按自身契约判断。

**示例 16-14 · vector_v8.py，改进 __eq__ 的参与范围**

```python
def __eq__(self, other):
    if isinstance(other, Vector):
        return (len(self) == len(other) and
                all(a == b for a, b in zip(self, other)))
    else:
        return NotImplemented
```

**示例 16-15 · 重试三组比较**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; va = Vector([1.0, 2.0, 3.0])</span>
<span class="terminal-input">&gt;&gt;&gt; vb = Vector(range(1, 4))</span>
<span class="terminal-input">&gt;&gt;&gt; va == vb</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; vc = Vector([1, 2])</span>
<span class="terminal-input">&gt;&gt;&gt; from vector2d_v3 import Vector2d</span>
<span class="terminal-input">&gt;&gt;&gt; v2d = Vector2d(1, 2)</span>
<span class="terminal-input">&gt;&gt;&gt; vc == v2d</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; t3 = (1, 2, 3)</span>
<span class="terminal-input">&gt;&gt;&gt; va == t3</span>
<span class="terminal-output">False</span></code></pre>


对 `vc == v2d`，`Vector.__eq__` 先拒绝，然后右侧 `Vector2d.__eq__` 将两个对象都转换成元组后比较，仍为真。对 `va == t3`，`Vector` 与 `tuple` 都返回 `NotImplemented`，后备身份比较为假。`False` 代表这方已算出结果，`NotImplemented` 则保留对方表态的机会。原例也用 `!=` 验证三个结果分别为 `False`、`False`、`True`。

接着使用示例 16-15 的变量。此处继承的 `__ne__` 已能处理不等比较。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; va != vb</span>
<span class="terminal-output">False</span>
<span class="terminal-input">&gt;&gt;&gt; vc != v2d</span>
<span class="terminal-output">False</span>
<span class="terminal-input">&gt;&gt;&gt; va != (1, 2, 3)</span>
<span class="terminal-output">True</span></code></pre>



<aside class="fluent-callout" data-kind="info"><strong>跨类型相等也要核对散列</strong>

两个可能被当字典键使用的对象，只要比较相等，就须有相同散列值。按本库第 11 章与第 12 章的清单，两种向量仍可因 `Vector2d` 的逻辑跨类相等，却分别用元组散列与逐项异或。作者仓库的第 16 章目录中，二维向量仍用异或。混用不同版本时，应检验散列契约。作为工程值对象，应让两边采用一致的相等域及散列合成规则，或明确禁止散列。参见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-d7346223f3-1/">值对象的相等与散列</a>。

</aside>


### 增强赋值运算符

执行 `a += b` 时，如果存在原地方法 `__iadd__`，解释器优先尝试它。缺少原地方法或该方法返回 `NotImplemented` 时，再采用普通加法的协议。随后总要把运算结果写回左侧目标。对于一个简单变量，这可能只是重新绑定变量。属性或下标目标也会执行写回，且定位左侧目标时只求值一次。 [Python 语言参考 · 增强赋值](https://docs.python.org/3.10/reference/simple_stmts.html#augmented-assignment-statements)

本章向量没有 `__iadd__`、`__imul__`，普通运算产生新向量，因此它已经能用 `+=` 和 `*=`。旧对象仍可通过别名看到。以下用稳定的对象身份断言替代原书依进程变化的数值 ID。

**示例 16-16 · 向量的增强加法和乘法**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v1 = Vector([1, 2, 3])</span>
<span class="terminal-input">&gt;&gt;&gt; v1_alias = v1</span>
<span class="terminal-input">&gt;&gt;&gt; v1 += Vector([4, 5, 6])</span>
<span class="terminal-input">&gt;&gt;&gt; v1</span>
<span class="terminal-output">Vector([5.0, 7.0, 9.0])</span>
<span class="terminal-input">&gt;&gt;&gt; v1 is v1_alias</span>
<span class="terminal-output">False</span>
<span class="terminal-input">&gt;&gt;&gt; v1_alias</span>
<span class="terminal-output">Vector([1.0, 2.0, 3.0])</span>
<span class="terminal-input">&gt;&gt;&gt; added = v1</span>
<span class="terminal-input">&gt;&gt;&gt; v1 *= 11</span>
<span class="terminal-input">&gt;&gt;&gt; v1</span>
<span class="terminal-output">Vector([55.0, 77.0, 99.0])</span>
<span class="terminal-input">&gt;&gt;&gt; v1 is added</span>
<span class="terminal-output">False</span></code></pre>


<img src="/images/fluent-python/d8a52cacae540a74.webp" alt="学习补图16-A 增强赋值的两种结果">

*学习补图 16-A · 假设 a 与 alias 原先引用同一只含 1 的容器。列表执行 a += [2]，两个名字看到同一个更新后的列表。元组执行 a += (2,)，只把 a 重新绑定到新元组。*

原地特殊方法通常修改对象并返回 `self`，让旧别名观察到修改。语言仍会使用该方法的返回值，方法若忘了返回，左侧目标甚至可能被写成 `None`。对于不可变对象，通常只实现普通运算就够了。另一个值得观察的边界是元组成员的增强赋值：成员是可变对象时，修改可能已发生，之后对元组位置的写回却失败。实操见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ab1f3f01f0-1/">增强赋值、别名与原地更新</a>。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 只读属性里的对象仍可能发生变化</strong>

`order.items += incoming` 会读属性、执行增强运算，再尝试写回属性。若属性的 getter 返回内部列表，列表可先扩充，随后写回因没有 setter 而失败。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ab1f3f01f0-1/#%E5%AE%9E%E6%93%8D-%C2%B7-%E5%8F%AA%E8%AF%BB%E5%B1%9E%E6%80%A7%E4%B8%8A%E7%9A%84%E5%A2%9E%E5%BC%BA%E8%B5%8B%E5%80%BC">只读属性实操</a>，记录调用顺序并检查别名看到的内容。

</aside>


#### 给可变抽奖箱增加 + 和 +=

第 13 章的 `BingoCage` 掌管可变的抽签池。现在设计一个派生类：`+` 返回合并出的新抽奖箱，`+=` 装入现有抽奖箱。下面两段会话共用变量。先看将两个抽奖箱合成新实例的结果。

**示例 16-17 · 相加得到新的 AddableBingoCage**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; vowels = &#39;AEIOU&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; globe = AddableBingoCage(vowels)</span>
<span class="terminal-input">&gt;&gt;&gt; tuple(sorted(globe.inspect()))</span>
<span class="terminal-output">(&#39;A&#39;, &#39;E&#39;, &#39;I&#39;, &#39;O&#39;, &#39;U&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; globe.pick() in vowels</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; len(globe.inspect())</span>
<span class="terminal-output">4</span>
<span class="terminal-input">&gt;&gt;&gt; globe2 = AddableBingoCage(&#39;XYZ&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; globe3 = globe + globe2</span>
<span class="terminal-input">&gt;&gt;&gt; len(globe3.inspect())</span>
<span class="terminal-output">7</span>
<span class="terminal-input">&gt;&gt;&gt; void = globe + [10, 20]</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">TypeError: unsupported operand type(s) for +: &#39;AddableBingoCage&#39; and &#39;list&#39;</span></code></pre>


第一次查看同时核对五个元音，为了让检查不依赖随机抽取顺序，展示前先排序。从原箱抽掉一项后，还剩四项，加上另一个箱的三项，得到含七项的新箱。把列表作为 `+` 的右操作数则不支持。

**示例 16-18 · 用 += 向原有抽奖箱装载**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; globe_orig = globe</span>
<span class="terminal-input">&gt;&gt;&gt; len(globe.inspect())</span>
<span class="terminal-output">4</span>
<span class="terminal-input">&gt;&gt;&gt; globe += globe2</span>
<span class="terminal-input">&gt;&gt;&gt; len(globe.inspect())</span>
<span class="terminal-output">7</span>
<span class="terminal-input">&gt;&gt;&gt; globe += [&#39;M&#39;, &#39;N&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; len(globe.inspect())</span>
<span class="terminal-output">9</span>
<span class="terminal-input">&gt;&gt;&gt; globe is globe_orig</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; globe += 1</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">TypeError: right operand in += must be &#39;Tombola&#39; or an iterable</span></code></pre>


`+=` 支持另一个抽奖箱，也能接收列表之类的迭代对象，已有别名仍指向同一个箱。这个差异近似 `list + list` 与 `list += iterable` 的参数边界：前者做拼接表达式，后者扩充已有列表。在这个抽奖箱例子中，`+` 允许任意满足 `Tombola` ABC 的右操作数，范围包括其他实际或虚拟子类。它无需与左侧是同一具体类。

**示例 16-19 · bingoaddable.py，完整实现**

```python
from tombola import Tombola
from bingo import BingoCage


class AddableBingoCage(BingoCage):

    def __add__(self, other):
        if isinstance(other, Tombola):
            return AddableBingoCage(self.inspect() + other.inspect())
        else:
            return NotImplemented

    def __iadd__(self, other):
        if isinstance(other, Tombola):
            other_iterable = other.inspect()
        else:
            try:
                other_iterable = iter(other)
            except TypeError:
                msg = ('right operand in += must be '
                       "'Tombola' or an iterable")
                raise TypeError(msg)
        self.load(other_iterable)
        return self
```

从第 13 章借用示例 13-7 的 `tombola.py` 与示例 13-9 的 `bingo.py`。 `__add__` 从两个抽奖箱取得快照，合并并返回新对象。原基类的快照可能在取出与回装过程中改变内部次序，承诺是保留各元素和出现次数。 `__iadd__` 则取快照或用 `iter(other)` 获得迭代器，然后调用 `self.load()`，最后返回自身。参数完全不可迭代时抛出该操作的明确错误，不再尝试普通加法。

这里不实现 `__radd__`，因此一个仅支持 `Tombola`、未定义加法的对象放在左边时，表达式不一定可用。若项目要求两边交换也能合并，就应明确支持的相互类型与结果类型，再编写双向实现和测试。

脚注 7 还说明，`tuple(other)` 也能判断该输入是否可遍历，但会立即建立整个元组。`load()` 只需要遍历输入，因此通过 `iter(other)` 取得迭代器就足够。第 17 章会系统讲解 `iter()`。

### 本章小结

本章先回顾重载的范围。用户定义的类型可以为 Python 已有的运算符提供方法。内置类型本身的运算含义由语言及其实现决定，用户也不能用特殊方法自定义 `is`、`and`、`or` 或 `not` 这些运算符的执行规则。

向量先加入单目 `__neg__` 和 `__pos__`，再用 `__add__` 实现中缀加法。按通常的值语义，这些运算提供结果，同时保持原操作数的状态。处理不了某种操作数组合时，可以返回 `NotImplemented`，由解释器按规则考虑反向方法，例如 `__radd__`。图 16-1 展示了最常见的调用路径。

对于混合类型，本章用了两种判断方式。加法先尝试读取并相加，标量乘法先尝试 `float(scalar)`，两者都在相应的 `TypeError` 路径返回 `NotImplemented`。原书小结把标量乘法也归为 `isinstance()` 检查，第二版示例 16-11 实际已改用转换。点积用 `isinstance()` 检查右侧是否符合 `Sized` 和 `Iterable`。本例向量自身也因实现了 `__len__` 和 `__iter__`，能通过这两个 ABC 的结构检查。鸭子类型能接纳更多能完成操作的对象，按 ABC 检查则能提前明确一部分边界。ABC 可通过实际继承、虚拟注册或 `__subclasshook__` 识别实现。这是第 13 章所说的鹅类型。

丰富比较部分给向量加入 `__eq__`，并复用从 `object` 继承的 `__ne__`。比较运算符按自己的规则选择反向方法。两个候选都未实现时，`==` 和 `!=` 回退到对象身份，排序比较会报错。候选方法本身抛出的异常仍会传播。

最后讨论增强赋值。`a += b` 会尝试 `__iadd__`。该方法缺失或返回 `NotImplemented` 时，才按普通加法的方式计算，结果随后写回原目标。对于可变抽奖箱，本章加入原地添球的能力，类似列表用 `+=` 扩展。序列的 `+` 通常要求类型匹配，而列表的 `+=` 可以接收任意可迭代对象。设计这类接口时，还要说明结果类型及别名可以观察到的变化。

### 延伸阅读

- Python 的数据模型列出运算符方法、右侧子类优先与比较回退。数值塔文档还说明异类型算术如何协作。 [数据模型](https://docs.python.org/3.10/reference/datamodel.html#emulating-numeric-types) · [numbers 算术说明](https://docs.python.org/3.10/library/numbers.html#implementing-the-arithmetic-operations)
- `functools.total_ordering` 可从 `__eq__` 和至少一个排序方法补全比较。原书另推荐 Guido van Rossum 的《Why operators are useful》及 Trey Hunner 的元组比较文章。 [functools.total_ordering](https://docs.python.org/3.10/library/functools.html#functools.total_ordering)
- Python 3.4 引入的 `pathlib` 展示了运算符在算术以外的用途。比如 `Path('/etc') / 'init.d' / 'reboot'` 用 `/` 逐段构建文件系统路径。原书也举了 Scapy 用 `/` 组合协议层的例子。同一个符号能否提升可读性，要看用户是否能从所在领域预测含义。 [pathlib 运算符](https://docs.python.org/3.10/library/pathlib.html#operators)
- Smalltalk 原团队成员 Dan Ingalls 的《A Simple Technique for Handling Multiple Polymorphism》，以及 Kurt J. Hebel、Ralph Johnson 的《Arithmetic and Double Dispatching in Smalltalk-80》，介绍经典双分派。Python 解释器的运算符回退有自己的特殊规则；经典双分派则能用面向对象代码在更多场景分派。

原书还列出了章首及题外话的访谈出处。《The C Family of Languages: Interview with Dennis Ritchie, Bjarne Stroustrup, and James Gosling》刊于 2000 年的《Java Report》和《C++ Report》。

以下交互保留原书的路径例子，输出采用 macOS 或 Linux 的 POSIX 路径形式。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from pathlib import Path</span>
<span class="terminal-input">&gt;&gt;&gt; p = Path(&#39;/etc&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; q = p / &#39;init.d&#39; / &#39;reboot&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; q</span>
<span class="terminal-output">PosixPath(&#39;/etc/init.d/reboot&#39;)</span></code></pre>


### 题外话

#### 运算符重载的利与弊

Gosling 认为，可用的符号有限，想表达的操作却很多。如果一个库用 `+` 表示往列表中间插入元素，读者就得重新查清这个符号在此处的含义。访谈中他估计，一部分人因遇到过此类反直觉用法，强烈反对运算符重载。他也估计约一成使用者确实在正确使用这一特性，多是重视表达式写法的数值计算人员。复数、向量和矩阵的使用者已经熟悉 `a + b` 的含义，沿用它能帮助读者理解公式。

Python 允许用户类型实现已有运算符，也维持固定的符号和语法规则。作者认为，不让使用者自行定义 `<=>`、`:-)` 等符号，既让语法分析更简单，也免得读者为每个库另学一套记号。原书还提到，重载可能使昂贵操作看起来很轻。例如在系统编程中，一次简单的运算符调用背后可能有分配和复制。Go 和 Rust 对是否提供运算符重载做了不同选择。为自己的类型设计运算时，应让读者能从熟悉的符号推断大致语义，再用文档说明必要的输入限制与成本。

#### 瞥一眼惰性求值

示例 16-9 的异常栈还说明了生成器表达式的时机。下面重复同一失败会话，保留关键调用层。它仍运行第一版向量加法，尚未加入返回 `NotImplemented` 的异常处理。

**示例 16-20 · 再看字符串分量触发的异常**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; v1 + &#39;ABC&#39;</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  File &quot;&lt;stdin&gt;&quot;, line 1, in &lt;module&gt;</span>
<span class="terminal-error">  File &quot;vector_v6.py&quot;, line 329, in __add__</span>
<span class="terminal-error">    return Vector(a + b for a, b in pairs)</span>
<span class="terminal-error">  File &quot;vector_v6.py&quot;, line 243, in __init__</span>
<span class="terminal-error">    self._components = array(self.typecode, components)</span>
<span class="terminal-error">  File &quot;vector_v6.py&quot;, line 329, in &lt;genexpr&gt;</span>
<span class="terminal-error">    return Vector(a + b for a, b in pairs)</span>
<span class="terminal-error">TypeError: unsupported operand type(s) for +: &#39;float&#39; and &#39;str&#39;</span></code></pre>


<img src="/images/fluent-python/81d6c7ac796e9485.webp" alt="学习补图16-B 生成器表达式的求值时机">

*学习补图 16-B · zip_longest 已准备好配对，逐项相加要等 array 拉取生成器的分量时才发生。*

调用 `Vector(a + b for a, b in pairs)` 时，生成器对象已建好，最外层可迭代的取得也在这个阶段发生。计算每个 `a + b` 的表达式体仍然等待消费。 `Vector.__init__` 把生成器交给 `array`，它索取分量，才在 `<genexpr>` 帧里触发异常。若把生成器表达式换成列表推导式，则会尝试先构建完整的列表，因而在进入 `Vector.__init__` 前就失败。下一章会继续讨论迭代器和生成器。

### 本章自测

1. 只给某个实例赋值 `v.__add__ = ...`，表达式 `v + x` 会采用它吗？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

运算符的隐式特殊方法查找通常从类型进行，不走该实例字典。直接调用 `v.__add__(x)` 才是普通属性查找。

</details>


2. `abs(v)`、`-v`、`+v` 分别调用什么？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

分别对应 `__abs__`、`__neg__`、`__pos__`。本例取模返回标量，正负号返回向量。

</details>


3. 为什么同一个 `Decimal` 可能不等于 `+x`？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

一元正号应用当前算术上下文。精度或舍入设定改变时，重新计算出的结果可能不同。

</details>


4. 为什么自定义运算不支持某个右操作数时，应返回 `NotImplemented`？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

它是协议内的回退信号，允许另一方尝试。直接抛异常会中断分派。

</details>


5. 普通加法何时可能先尝试右边？同类型会反向重试吗？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

右边类型是真子类并提供不同的反向实现时，可以先尝试右边。同类型算术不会再因左侧放弃而尝试右边独立的反向候选。

</details>


6. 为什么零补齐的 `+` 和要求等长的 `@` 并不矛盾？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

它们各有公开契约。前者在该应用中把缺失分量当作 0，后者只对同维向量定义点积。

</details>


7. `float(scalar)` 和检查 `numbers.Real` 的接纳范围有何区别？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

转换依赖实际协议和可解析值，数字字符串也可能通过。运行时抽象类型检查表达的是另一套成员关系。业务应明确定义参数范围。

</details>


8. 比较的双方都返回 `NotImplemented` 之后，`==` 与 `<` 各怎么办？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

`==` 回退到身份，`<` 没有可用顺序，抛出 `TypeError`。

</details>


9. 即便 `Vector.__eq__` 只处理向量类，为什么和二维向量比较仍可能相等？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

左侧用 `NotImplemented` 拒绝，解释器还可以询问二维向量。二维向量把双方转成元组，再比较内容。

</details>


10. `__iadd__` 修改自身后没有写 `return`，`a += b` 会发生什么？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

修改已经发生。返回值是 `None`，表达式完成后的写回把 `a` 绑定成 `None`。旧别名还可能看到修改后的对象。

</details>


11. 为什么元组里的列表执行 `t[0] += [2]` 后可能既修改又报错？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

列表先经自己的原地方法扩充。解释器随后尝试把返回值赋回元组位置，该位置不支持赋值。

</details>


12. 把 `Vector(a + b for a, b in pairs)` 改成列表推导式，错误在哪个阶段出现？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

列表推导式必须先计算所有元素，遇到不兼容分量时，构造方法尚未执行。生成器表达式在构造方法消费分量时才执行那次加法。

</details>


13. 一个只读属性返回内部列表。对它执行 `+=` 报 `AttributeError` 后，原先拿到的列表别名可能看见什么？如果公开接口只允许读，该返回什么？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

别名可能已看到新增元素，因为列表的原地操作先执行，失败发生在属性写回阶段。可以返回不可变快照，例如元素均为字符串时返回元组。更新走显式的领域方法。

</details>


14. 加法方法已经识别出一种支持的费用对象，但读取费用时抛出 `TypeError`。把异常一律转成 `NotImplemented`，解释器下一步可能做什么？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

它可以尝试右侧的反向方法，最终可能返回另一份结果或给出泛化的运算错误。先判断是否支持操作数，再在计算中保留具体异常，可以让调用方区分不兼容的类型和费用数据本身的问题。

</details>


15. 左侧的向量加法已经从一次性数据源读出了两项，随后返回 `NotImplemented`。右侧反向方法还能从头读取吗？怎样验证？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

这次回退只改变由哪个方法继续处理运算，不回退数据源的游标。记录反向方法入口时已经读出的值，再比较反向方法自己读到的值，即可看出它从剩余位置继续。

</details>


16. 两个不同实例的 `__eq__` 认为它们编号相同。如果自己定义的 `__ne__` 在两侧都返回 `NotImplemented`，`==` 和 `!=` 会怎样？去掉自定义的 `__ne__` 呢？


<details class="fluent-callout" data-kind="solution"><summary>参考答案</summary>

`==` 按编号返回真，`!=` 在两候选都拒绝后按身份也返回真。沿用 `object.__ne__` 时，它会对相等方法算出的真值取反，于是 `!=` 返回假。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-6e69ca9c36-1/">第 17 章 迭代器、生成器与经典协程</a>
