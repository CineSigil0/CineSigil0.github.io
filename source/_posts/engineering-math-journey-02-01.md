---
title: 集合的概念与表示
date: 2026-12-03 09:01:00
description: 用韦恩图、区间和两个例题学会读集合条件、检查端点，并区分参数与元素。
categories: [工科数学分析]
tags: [中学数学之旅, 集合]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/venn-three-sets.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 集合的成员与表示方法

![三集合的韦恩图](/images/engineering-math/venn-three-sets.webp)

**图 2.1**　三集合的韦恩图：重叠区域表示交集

新高考选科后，学校要统计学生的选课情况，以便分班和安排教学资源. 设选物理、化学、地理的学生分别构成集合 <script type="math/tex">A,B,C</script>. 已知每个集合的人数，也知道两两交集与三者交集的人数. 至少选了一科的学生总数、只选了物理这一科的学生人数，都能用集合的运算不重不漏地算出.

本章引入集合与映射，用它们统一描述数集、函数定义域、方程解集等对象，并给出严谨表达推理的逻辑用语. 本章依次讨论.

- 集合的定义、表示方法、关系与运算.
- 常用数集及其扩张历程，特别是实数系的完备性.
- 逻辑用语，包括四种命题与量词否定.
- 充要条件与集合包含关系的等价转化.

章首图的选科问题，可以用本章的集合运算解决.

### 2.1 集合论初步

#### 2.1.1 集合的概念与性质

我们常常把若干对象汇集起来当作一个整体来研究. 动物园里的猫科动物群、一支球队的队员、太阳系中的行星，乃至所有小于 <script type="math/tex">10</script> 的素数，都是这样的例子.

这些例子中的总体、群体或全体，称谓不同，都是指由确定对象构成的整体. 为精确描述这样的整体，数学引入了集合.

> **定义 2.1（集合）** 把确定的、可互相区分的事物汇集成的整体称为**集合**. 构成集合的每个事物称为该集合的**元素**.

这个定义给出集合的三条基本性质.

- **确定性**　任意对象是否属于给定集合，答案必须明确. 例如，所有大于 <script type="math/tex">\pi</script> 的实数构成集合；世界上所有著名的数学家则不能，因为著名的标准模糊.
- **互异性**　集合中元素互不相同. 重复出现只计一次. 例如，方程 <script type="math/tex">(x-1)^2=0</script> 的解集是 <script type="math/tex">\lbrace 1\rbrace </script>.
- **无序性**　集合中元素没有顺序. 例如，<script type="math/tex">\lbrace 1,2,3\rbrace </script> 与 <script type="math/tex">\lbrace 3,1,2\rbrace </script> 是同一个集合.

通常用大写斜体字母 <script type="math/tex">A,B,C,\ldots</script> 表示集合，用小写斜体字母 <script type="math/tex">a,b,c,\ldots</script> 表示元素. 若 <script type="math/tex">a</script> 属于集合 <script type="math/tex">A</script>，记作 <script type="math/tex">a\in A</script>，读作 <script type="math/tex">a</script> 属于 <script type="math/tex">A</script>；若 <script type="math/tex">a</script> 不属于集合 <script type="math/tex">A</script>，记作 <script type="math/tex">a\notin A</script>，读作 <script type="math/tex">a</script> 不属于 <script type="math/tex">A</script>.

#### 2.1.2 集合的表示方法

**2.1.2.0.1　列举法**　若集合元素有限或规律明显，可把所有元素一一列出，并用花括号 <script type="math/tex">\lbrace \rbrace </script> 包起来. 例如，所有正偶数的集合写成 <script type="math/tex">\lbrace 2,4,6,8,\ldots\rbrace </script>.

**2.1.2.0.2　描述法**　描述法给出集合中元素共同满足的条件，以此定义集合，标准形式为 <script type="math/tex">\lbrace x\mid P(x)\rbrace </script>. 例如，方程 <script type="math/tex">x^2-9=0</script> 的解集写成 <script type="math/tex">\lbrace x\in\mathbb R\mid x^2-9=0\rbrace </script>.

**2.1.2.0.3　维恩图法**　英国数学家约翰·维恩用平面上的封闭曲线（通常是圆）表示集合及其关系，这种方法称为维恩图.

## 用集合条件求解与检验

### 例题 2.1

用列举法表示集合

<script type="math/tex; mode=display">
A=\left\lbrace d\;\middle|\;d=\frac{6}{5-a}\in\mathbb N^\ast ,\ a\in\mathbb Z\right\rbrace .
</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　集合的列举法与正因数

**公式**

<script type="math/tex; mode=display">
d(5-a)=6
</script>

**读题与分析**　分母必须是正整数，因为分子为正且商为正。先列出 <script type="math/tex">6</script> 的正因数作为分母，再求相应的商。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　集合 <script type="math/tex">A</script> 的元素是 <script type="math/tex">d</script>，它要同时满足两条.

1. <script type="math/tex">d</script> 是正自然数，即正整数（<script type="math/tex">d\in\mathbb N^\ast </script>）.
2. <script type="math/tex">d</script> 由整数 <script type="math/tex">a</script> 决定，<script type="math/tex">d=\dfrac{6}{5-a}</script>.

因为 <script type="math/tex">d</script> 是整数，分母 <script type="math/tex">(5-a)</script> 必须是 <script type="math/tex">6</script> 的整数因数；又因为 <script type="math/tex">d</script> 为正且分子为 <script type="math/tex">6</script>，分母 <script type="math/tex">(5-a)</script> 也必须是正数. 于是 <script type="math/tex">(5-a)</script> 是 <script type="math/tex">6</script> 的正因数，可能取值为 <script type="math/tex">1,2,3,6</script>.

我们将 <script type="math/tex">5-a</script> 依次取 <script type="math/tex">1,2,3,6</script> 代入. 当 <script type="math/tex">5-a=1</script> 时 <script type="math/tex">a=4</script>，<script type="math/tex">d=6</script>；当 <script type="math/tex">5-a=2</script> 时 <script type="math/tex">a=3</script>，<script type="math/tex">d=3</script>；当 <script type="math/tex">5-a=3</script> 时 <script type="math/tex">a=2</script>，<script type="math/tex">d=2</script>；当 <script type="math/tex">5-a=6</script> 时 <script type="math/tex">a=-1</script>，<script type="math/tex">d=1</script>.

因此 <script type="math/tex">A=\lbrace 1,2,3,6\rbrace </script>.

</details>

> **注 2.1（参数与元素的辨析）**
>
> 这里常见的错误是把满足条件的参数集合 <script type="math/tex">\lbrace -1,2,3,4\rbrace </script> 错当成集合 <script type="math/tex">A</script>. 描述法中，竖线左侧的变量才是集合的元素；本例中左侧变量为 <script type="math/tex">d</script>，参数 <script type="math/tex">a</script> 只是生成元素的工具，不属于集合.

### 例题 2.2

用列举法表示集合

<script type="math/tex; mode=display">
S=\lbrace y\mid y=x^2,\ -1\lt x\lt 2,\ y\in\mathbb Z\rbrace .
</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　平方函数在开区间上的取值、整数筛选

**公式**

<script type="math/tex; mode=display">
-1\lt x\lt 2\quad\Longrightarrow\quad0\le x^2\lt 4
</script>

**读题与分析**　先取 <script type="math/tex">x=0</script> 验证下端可取，再看 <script type="math/tex">x</script> 能否使平方等于 <script type="math/tex">4</script>。最后在得到的值域内逐个保留整数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　集合 <script type="math/tex">S</script> 的元素是满足 <script type="math/tex">y=x^2</script> 且 <script type="math/tex">-1\lt x\lt 2</script> 的整数 <script type="math/tex">y</script>. 求解时可以先去掉整数限制，求出 <script type="math/tex">y</script> 的连续取值范围，再从中挑出整数.

函数 <script type="math/tex">f(x)=x^2</script> 在区间 <script type="math/tex">(-1,2)</script> 上的变化分三段.

- 当 <script type="math/tex">x</script> 从 <script type="math/tex">-1</script> 趋近 <script type="math/tex">0</script> 时，<script type="math/tex">y</script> 从 <script type="math/tex">1</script> 减小到 <script type="math/tex">0</script>.
- 当 <script type="math/tex">x=0</script> 时，<script type="math/tex">y</script> 取最小值 <script type="math/tex">0</script>.
- 当 <script type="math/tex">x</script> 从 <script type="math/tex">0</script> 增大到 <script type="math/tex">2</script> 时，<script type="math/tex">y</script> 从 <script type="math/tex">0</script> 增大到 <script type="math/tex">4</script>.

于是当 <script type="math/tex">x</script> 遍历 <script type="math/tex">(-1,2)</script> 时，<script type="math/tex">y</script> 的取值范围是 <script type="math/tex">[0,4)</script>，其中 <script type="math/tex">0</script> 可取到，<script type="math/tex">4</script> 取不到.

![限制定义域的抛物线](/images/engineering-math/restricted-parabola.webp)

**图 2.2**　函数 <script type="math/tex">y=x^2</script> 在定义域 <script type="math/tex">x\in(-1,2)</script> 上的图像（加粗曲线）. 其值域为 <script type="math/tex">[0,4)</script>，其中整数点已在 <script type="math/tex">y</script> 轴上标出.

再加上 <script type="math/tex">y\in\mathbb Z</script> 的限制，<script type="math/tex">[0,4)</script> 中的整数只有 <script type="math/tex">0,1,2,3</script>. 因此 <script type="math/tex">S=\lbrace 0,1,2,3\rbrace </script>.

</details>

### 页末短注｜词、符号与小例子

#### 现在要懂

**花括号和竖线。** <script type="math/tex">\lbrace x\mid x\lt 3,\ x\in\mathbb N^\ast \rbrace </script> 读作“所有小于 <script type="math/tex">3</script> 的正整数”。竖线左边是要收集的对象，右边是必须同时满足的条件，所以这里收进 <script type="math/tex">1,2</script>。

**<script type="math/tex">\in</script>、<script type="math/tex">\notin</script> 和 <script type="math/tex">\varnothing</script>。** <script type="math/tex">2\in\lbrace 1,2\rbrace </script> 说的是数 <script type="math/tex">2</script> 在集合里。<script type="math/tex">\varnothing</script> 一个元素都没有，<script type="math/tex">\lbrace 0\rbrace </script> 里有一个数，<script type="math/tex">\lbrace \varnothing\rbrace </script> 有一个元素，这个元素是空集。

**元素、下标与编号。** 在 <script type="math/tex">A=\lbrace a_1,a_2,a_3\rbrace </script> 中，下面的 <script type="math/tex">1,2,3</script> 是位置编号。如果 <script type="math/tex">a_1=a_2=5</script>、<script type="math/tex">a_3=7</script>，集合还是只有 <script type="math/tex">5</script> 和 <script type="math/tex">7</script> 两个元素。

**同一范围用两种方式写。** <script type="math/tex">(-1,2]</script> 表示 <script type="math/tex">-1\lt x\le2</script>。圆括号排除端点，方括号包含端点。查漏时可分别代入 <script type="math/tex">-1,0,2</script>。

**“任意”和“至少一个”先找谁。** 在 <script type="math/tex">\lbrace x\mid x^2=1\rbrace </script> 中，要收的是 <script type="math/tex">x</script>，可以代入 <script type="math/tex">x=1</script> 和 <script type="math/tex">x=-1</script> 检查。若写 <script type="math/tex">\lbrace y\mid \exists x\in[-1,2],\ y=x^2\rbrace </script>，收的改成 <script type="math/tex">y</script>；例如 <script type="math/tex">y=4</script> 能收，因为找到 <script type="math/tex">x=2</script> 就够了。

**切勿把一条竖线的两种位置读反。** <script type="math/tex">\lbrace x\mid x\gt 0\rbrace </script> 中的竖线读“满足”，<script type="math/tex">|x|</script> 的两条竖线表示距零多远。以 <script type="math/tex">x=-2</script> 为例，<script type="math/tex">|-2|=2</script>，但 <script type="math/tex">-2</script> 不满足 <script type="math/tex">x\gt 0</script>。

**《例 2.1》里先认这三个数集。** <script type="math/tex">\mathbb Z</script> 是整数，<script type="math/tex">-2,0,3</script> 都在里面。<script type="math/tex">\mathbb N^\ast </script> 是正整数，只从 <script type="math/tex">1</script> 开始，所以 <script type="math/tex">0\notin\mathbb N^\ast </script>。<script type="math/tex">\mathbb R</script> 包括数轴上的所有实数，例如 <script type="math/tex">\dfrac12</script> 与 <script type="math/tex">\sqrt2</script>。<script type="math/tex">\mathbb N</script> 是否含 <script type="math/tex">0</script> 的约定见下一页，本书含 <script type="math/tex">0</script>。

**“正因数”和“能整除”怎么试。** 若分母是 <script type="math/tex">2</script>，<script type="math/tex">6</script> 除以 <script type="math/tex">2</script> 得整数 <script type="math/tex">3</script>，所以 <script type="math/tex">2</script> 是 <script type="math/tex">6</script> 的正因数。用 <script type="math/tex">4</script> 作分母只能得到 <script type="math/tex">\dfrac32</script>，用 <script type="math/tex">0</script> 则根本除不了。这就是例 2.1 为什么先筛分母。

**“交集”在韦恩图里画在哪里。** 先看章首的两圈。若 <script type="math/tex">A=\lbrace 1,2\rbrace </script>、<script type="math/tex">B=\lbrace 2,3\rbrace </script>，编号 <script type="math/tex">2</script> 同时属于两个圈，所以写在重叠处；<script type="math/tex">1</script> 只放进第一圈。“至少选一科”则把只在一圈和在重叠处的人都收进来。

**省略号要跟着前面的规律读。** <script type="math/tex">\lbrace 2,4,6,\ldots\rbrace </script> 表示接着按每次加 <script type="math/tex">2</script> 一直写，<script type="math/tex">8</script> 属于它。<script type="math/tex">\lbrace 2,4,\ldots,10\rbrace </script> 有指定末项，在 <script type="math/tex">10</script> 停下，所以 <script type="math/tex">12</script> 不在里面。

#### 后面再学

**章首先认识“实数的完备性”。** 例如 <script type="math/tex">1.4,1.41,1.414,\ldots</script> 都是有理数，追踪的边界却是 <script type="math/tex">\sqrt2</script>。数轴若只准用有理数，就会漏掉这个位置。下一页再看上确界和戴德金分割如何把这个现象说清。

[下一篇](/notes/engineering-math-journey-02-02/)
