---
title: 集合运算与有限集计数
date: 2026-12-03 11:03:00
description: 用数轴与韦恩图读交、并、补，掌握集合运算律、区域换序、容斥与子集计数。
categories: [工科数学分析]
tags: [中学数学之旅, 集合, 容斥原理]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/venn-intersection.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 交集、并集、补集与区域表示

### 2.1.5 集合的基本运算

> **定义 2.3（交集）**　由所有既属于 <script type="math/tex">A</script> 又属于 <script type="math/tex">B</script> 的元素构成的集合，称为 <script type="math/tex">A</script> 与 <script type="math/tex">B</script> 的**交集**，记作 <script type="math/tex">A\cap B</script>.
>
> <script type="math/tex; mode=display">
> A\cap B=\lbrace x\mid x\in A\text{ 且 }x\in B\rbrace .
> </script>
>
> 交集对应逻辑关系中的**且**，即两个集合的公共部分.

##### 例题 2.7

已知集合 <script type="math/tex">A=\lbrace x\in\mathbb Z\mid x^2-2x-3=0\rbrace </script>，集合 <script type="math/tex">B=\lbrace x\in\mathbb R\mid x\gt 1\rbrace </script>. 求 <script type="math/tex">A\cap B</script>.

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　集合交集与整数根筛选

**公式**

<script type="math/tex; mode=display">
x^2-2x-3=(x-3)(x+1)
</script>

**读题与分析**　把 <script type="math/tex">A</script> 写成列举形式，接着用 <script type="math/tex">x\gt 1</script> 筛选。一个元素必须同时属于两个集合才留在交集中。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　先把集合化为列举法或区间等更直观的形式. 解方程 <script type="math/tex">x^2-2x-3=0</script>，因式分解得 <script type="math/tex">(x-3)(x+1)=0</script>，于是 <script type="math/tex">x=3</script> 或 <script type="math/tex">x=-1</script>，两个都是整数. 因此

<script type="math/tex; mode=display">
A=\lbrace -1,3\rbrace .
</script>

集合 <script type="math/tex">B</script> 是开区间 <script type="math/tex">(1,+\infty)</script>.

我们按交集定义检验 <script type="math/tex">A</script> 中的元素. <script type="math/tex">-1\in A</script>，但 <script type="math/tex">-1\ngtr1</script>，故 <script type="math/tex">-1\notin B</script>；<script type="math/tex">3\in A</script>，且 <script type="math/tex">3\gt 1</script>，故 <script type="math/tex">3\in B</script>.

同时属于两个集合的元素只有 <script type="math/tex">3</script>，所以 <script type="math/tex">A\cap B=\lbrace 3\rbrace </script>.

</details>

##### 例题 2.8

设集合 <script type="math/tex">A=\lbrace x\in\mathbb R\mid-2\le x\le5\rbrace </script>，集合 <script type="math/tex">B=\lbrace x\in\mathbb R\mid x^2-x-6\gt 0\rbrace </script>. 求 <script type="math/tex">A\cap B</script>.

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　二次不等式数轴分区、开闭端点

**公式**

<script type="math/tex; mode=display">
(x-3)(x+2)\gt 0
</script>

**读题与分析**　开口向上，因式同号时乘积为正。标出 <script type="math/tex">-2,3,5</script>，分别检查二次不等式与闭区间是否允许这些端点。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　涉及不等式的集合运算，常在数轴上分析.

集合 <script type="math/tex">A</script> 是闭区间 <script type="math/tex">[-2,5]</script>.

解 <script type="math/tex">B</script> 中的二次不等式 <script type="math/tex">(x-3)(x+2)\gt 0</script>，得 <script type="math/tex">x\lt -2</script> 或 <script type="math/tex">x\gt 3</script>. 因此

<script type="math/tex; mode=display">
B=(-\infty,-2)\cup(3,+\infty).
</script>

![数轴上的交集](/images/engineering-math/interval-intersection.webp)

**图 2.4**　利用数轴求 <script type="math/tex">A\cap B</script>.

公共区域位于 <script type="math/tex">3</script> 到 <script type="math/tex">5</script> 之间，端点单独判断. 左端点 <script type="math/tex">3\in A</script>，但 <script type="math/tex">B</script> 要求 <script type="math/tex">x\gt 3</script>，所以 <script type="math/tex">3\notin A\cap B</script>；右端点 <script type="math/tex">5\in A</script> 且 <script type="math/tex">5\gt 3</script>，所以 <script type="math/tex">5\in A\cap B</script>.

于是 <script type="math/tex">A\cap B=(3,5]</script>.

</details>

![维恩图中的交集](/images/engineering-math/venn-intersection.webp)

**图 2.5**　交集 <script type="math/tex">A\cap B</script> 的维恩图示意（阴影部分）

> **定义 2.4（并集）**　由所有属于 <script type="math/tex">A</script> 或属于 <script type="math/tex">B</script> 的元素构成的集合，称为 <script type="math/tex">A</script> 与 <script type="math/tex">B</script> 的**并集**，记作 <script type="math/tex">A\cup B</script>.
>
> <script type="math/tex; mode=display">
> A\cup B=\lbrace x\mid x\in A\text{ 或 }x\in B\rbrace .
> </script>
>
> 这里的**或**是包容性的，包含同时属于两者的情况.

##### 例题 2.9

已知集合 <script type="math/tex">A=\lbrace -1,3\rbrace </script>，集合 <script type="math/tex">B=\lbrace x\in\mathbb R\mid x\gt 1\rbrace </script>. 求 <script type="math/tex">A\cup B</script>.

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　点集与区间的并集

**公式**

<script type="math/tex; mode=display">
A\cup B=\lbrace x:x\in A\ \text{或}\ x\in B\rbrace
</script>

**读题与分析**　分别代入 <script type="math/tex">3</script> 与 <script type="math/tex">-1</script> 检查是否已经在 <script type="math/tex">B</script>。已有的点无须再列一遍，其余的点应并入。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　<script type="math/tex">A</script> 含整数 <script type="math/tex">-1</script> 和 <script type="math/tex">3</script>；<script type="math/tex">B</script> 是区间 <script type="math/tex">(1,+\infty)</script>.

![维恩图中的并集](/images/engineering-math/venn-union.webp)

**图 2.6**　并集 <script type="math/tex">A\cup B</script> 的维恩图示意（阴影部分）

合并时需遵循互异性. <script type="math/tex">3</script> 既属于 <script type="math/tex">A</script>，又满足 <script type="math/tex">3\gt 1</script>，因此已包含在 <script type="math/tex">(1,+\infty)</script> 中，无需单独列出；<script type="math/tex">-1</script> 只属于 <script type="math/tex">A</script>，需要单独列出.

于是

<script type="math/tex; mode=display">
A\cup B=\lbrace -1\rbrace \cup(1,+\infty).
</script>

</details>

##### 例题 2.10

设集合 <script type="math/tex">A=\lbrace x\in\mathbb R\mid-2\le x\le5\rbrace </script>，集合 <script type="math/tex">B=\lbrace x\in\mathbb R\mid x\lt -2\text{ 或 }x\gt 3\rbrace </script>. 求 <script type="math/tex">A\cup B</script>.

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　区间并集；支段接缝的覆盖

**公式**

<script type="math/tex; mode=display">
B=(-\infty,-2)\cup(3,+\infty)
</script>

**读题与分析**　画出三段范围。<script type="math/tex">-2</script> 左右靠闭区间接上，右支从 <script type="math/tex">3</script> 以后就与 <script type="math/tex">A</script> 重叠；检验接缝和端点有没有空缺。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　在数轴上把两个集合覆盖的区域合并. 集合 <script type="math/tex">A=[-2,5]</script>，集合 <script type="math/tex">B=(-\infty,-2)\cup(3,+\infty)</script>.

![数轴上的并集](/images/engineering-math/interval-union.webp)

**图 2.7**　利用数轴求 <script type="math/tex">A\cup B</script>. 集合 <script type="math/tex">A</script> 填上了 <script type="math/tex">B</script> 在 <script type="math/tex">[-2,3]</script> 之间的空缺.

合并后，<script type="math/tex">B</script> 覆盖 <script type="math/tex">(-\infty,-2)</script>，<script type="math/tex">x=-2</script> 不属于 <script type="math/tex">B</script> 但属于 <script type="math/tex">A</script>，故 <script type="math/tex">-2\in A\cup B</script>，再并上 <script type="math/tex">A</script> 覆盖的 <script type="math/tex">[-2,5]</script> 与 <script type="math/tex">B</script> 覆盖的 <script type="math/tex">(3,+\infty)</script>，得

<script type="math/tex; mode=display">
A\cup B=(-\infty,-2)\cup[-2,5]\cup(3,+\infty).
</script>

将 <script type="math/tex">(-\infty,-2)\cup[-2,5]</script> 合并为 <script type="math/tex">(-\infty,5]</script>，再与 <script type="math/tex">(3,+\infty)</script> 取并集即得 <script type="math/tex">\mathbb R</script>.

故 <script type="math/tex">A\cup B=\mathbb R</script>.

</details>

> **定义 2.5（补集）**　若所研究的集合都是某个给定集合 <script type="math/tex">U</script> 的子集，则称 <script type="math/tex">U</script> 为**全集**. 对于 <script type="math/tex">U</script> 的子集 <script type="math/tex">A</script>，由 <script type="math/tex">U</script> 中不属于 <script type="math/tex">A</script> 的元素构成的集合，称为 <script type="math/tex">A</script> 在 <script type="math/tex">U</script> 中的**补集**，记作 <script type="math/tex">\complement_U A</script>.
>
> <script type="math/tex; mode=display">
> \complement_U A=\lbrace x\mid x\in U\text{ 且 }x\notin A\rbrace .
> </script>
>
> 补集对应逻辑关系中的**非**，即从全集中去掉 <script type="math/tex">A</script> 的元素.

![维恩图中的补集](/images/engineering-math/venn-complement.webp)

**图 2.8**　补集 <script type="math/tex">\complement_U A</script> 的维恩图示意（阴影部分）

##### 例题 2.11

设全集 <script type="math/tex">U=\mathbb R</script>，集合 <script type="math/tex">A=\lbrace x\mid-1\lt x\le3\rbrace </script>. 求 <script type="math/tex">\complement_U A</script>.

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　实数全集中的补集与端点反转

**公式**

<script type="math/tex; mode=display">
\complement_{\mathbb R}A=\lbrace x\in\mathbb R:x\notin A\rbrace
</script>

**读题与分析**　到数轴上查看 <script type="math/tex">-1</script> 和 <script type="math/tex">3</script> 在原集合里的归属。原集合排除的点应进补集，原集合包含的点应从补集剔除。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　<script type="math/tex">\complement_U A</script> 是所有不满足 <script type="math/tex">-1\lt x\le3</script> 的实数，即

<script type="math/tex; mode=display">
x\notin(-1,3]\iff x\le-1\text{ 或 }x\gt 3.
</script>

端点开闭性取反. <script type="math/tex">x\gt -1</script> 的否定是 <script type="math/tex">x\le-1</script>，<script type="math/tex">x\le3</script> 的否定是 <script type="math/tex">x\gt 3</script>.

在数轴上表示如下.

![数轴上的补集](/images/engineering-math/interval-complement.webp)

**图 2.9**　集合 <script type="math/tex">A</script> 与其在 <script type="math/tex">\mathbb R</script> 中补集的数轴表示. 补集是数轴上去掉 <script type="math/tex">A</script> 后剩余的部分，端点开闭性与 <script type="math/tex">A</script> 相反.

因此

<script type="math/tex; mode=display">
\complement_U A=(-\infty,-1]\cup(3,+\infty).
</script>

</details>

##### 例题 2.12

设全集 <script type="math/tex">U=\mathbb Z</script>，集合 <script type="math/tex">A=\lbrace x\in\mathbb Z\mid x^2\le9\rbrace </script>. 求 <script type="math/tex">\complement_U A</script>.

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　整数全集中的补集

**公式**

<script type="math/tex; mode=display">
x^2\le9\quad\Longleftrightarrow\quad-3\le x\le3
</script>

**读题与分析**　平方不等式先给出连续的范围，再限定 <script type="math/tex">x\in\mathbb Z</script>。取补时只能在整数中找，最靠近原集合的两点是 <script type="math/tex">-4</script> 和 <script type="math/tex">4</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　全集是离散的 <script type="math/tex">\mathbb Z</script>，补集也只能由整数组成.

<script type="math/tex">x^2\le9</script> 等价于 <script type="math/tex">-3\le x\le3</script>. 加上 <script type="math/tex">x\in\mathbb Z</script>，得

<script type="math/tex; mode=display">
A=\lbrace -3,-2,-1,0,1,2,3\rbrace .
</script>

因此 <script type="math/tex">\complement_U A</script> 是所有不在 <script type="math/tex">A</script> 中的整数，即

<script type="math/tex; mode=display">
\complement_U A=\lbrace x\in\mathbb Z\mid x\lt -3\text{ 或 }x\gt 3\rbrace
=\lbrace \ldots,-5,-4\rbrace \cup\lbrace 4,5,\ldots\rbrace .
</script>

</details>

> **注 2.2（全集）**
>
> 全集决定了补集的形式. 若在同一条件下取实数全集 <script type="math/tex">A^{\prime}=\lbrace x\in\mathbb R\mid x^2\le9\rbrace </script>，则 <script type="math/tex">\complement_{\mathbb R}A^{\prime}=(-\infty,-3)\cup(3,+\infty)</script>；而本题全集是 <script type="math/tex">\mathbb Z</script>，补集只能是整数集合.

##### 图形先变成点的约束

要判断一个点在不在图形里，先把坐标代入。比如 <script type="math/tex">x^2+y^2=1</script> 是要求点离原点**恰好**一个单位，所以是圆周；换成 <script type="math/tex">x^2+y^2\le1</script>，圆周和里面的点都收进来，例如原点也合格。直线 <script type="math/tex">ax+by=c</script>、圆 <script type="math/tex">(x-h)^2+(y-k)^2=r^2</script>（<script type="math/tex">r\gt 0</script>）、椭圆 <script type="math/tex">\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1</script>（<script type="math/tex">a,b\gt 0</script>）都是用条件指定点的例子。

斜率式 <script type="math/tex">y=kx+b</script> 不能表示竖直线；一般式可表示。空间平面 <script type="math/tex">ax+by+cz=d</script> 的法向量为 <script type="math/tex">(a,b,c)\ne0</script>，它与平面内位移点积为0。多元函数和概率积分限需要这种区域语言。

##### 图解 · 两个变量的范围怎样从一张图读出

原书参数方程的出发点是让同一个参数决定点的两个坐标。整理区域时也可先固定一个坐标，再沿另一方向扫描。图以 <script type="math/tex">0\le y\le x\le2</script> 为例。竖切先固定 <script type="math/tex">x</script>，读出下边 <script type="math/tex">y=0</script>、上边 <script type="math/tex">y=x</script>；横切先固定 <script type="math/tex">y</script>，读出左边 <script type="math/tex">x=y</script>、右边 <script type="math/tex">x=2</script>。

遇到换序先把原范围画成不等式的交集，给两轴做投影，再选中间一条切片看它即将碰到哪两条边。若切片遇到的边会换，就在换边的位置分段。

![三角区域的两种切片](/images/engineering-math/triangle-slices.webp)

##### 练习1 边界还是里面

<mark class="hl-condition">简单 · 理解概念</mark>

求方程 <script type="math/tex">x^2+y^2=1</script> 与不等式 <script type="math/tex">x^2+y^2\le1</script> 所表示的点集，并分别判断原点是否属于相应点集。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**读题与分析**

等式只保留距离恰为1。

</details>

<details class="math-callout" data-kind="solution">
<summary>答案与解析</summary>

等式是单位圆周，不含原点；不等式是含边界单位圆盘，含原点。积分区域与边界曲线不能混。

**把关键一步写出来。** 用点到原点的距离 <script type="math/tex">\sqrt{x^2+y^2}</script> 判断。等号对应距离恰为 <script type="math/tex">1</script>；小于等于号包含距离小于 <script type="math/tex">1</script> 的点及边界。代入原点，距离是 <script type="math/tex">0</script>，只满足后者。

</details>

##### 练习4 三角区域换序

<mark class="hl-method">中等 · 衔接高等数学</mark>

设 <script type="math/tex">D=\lbrace (x,y):0\le x\le1,\ 0\le y\le x\rbrace </script>。按两种积分次序写出累次积分的上下限，并取被积函数为 <script type="math/tex">1</script> 计算 <script type="math/tex">D</script> 的面积。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**读题与分析**

一条竖线与一条横线分别扫过区域。

</details>

<details class="math-callout" data-kind="solution">
<summary>答案与解析</summary>

先y后x为

<script type="math/tex; mode=display">
\int\limits_0^1\int\limits_0^x dy\thinspace dx
</script>

先x后y为

<script type="math/tex; mode=display">
\int\limits_0^1\int\limits_y^1dx\thinspace dy
</script>

分别化为

<script type="math/tex; mode=display">
\int\limits_0^1x\thinspace dx,\qquad \int\limits_0^1(1-y)dy
</script>

结果都是 <script type="math/tex">\dfrac12</script>。上下限来自同一个三角形区域。

</details>

##### 概念综合例题 · 中等：一个三角形的两种切片表达

*自编概念衔接题；难度为学习建议。*

设 <script type="math/tex">D=\lbrace (x,y):x\ge0,\ y\ge0,\ x+2y\le2\rbrace </script>。求 <script type="math/tex">D</script> 的顶点和面积，并分别写出固定 <script type="math/tex">x</script> 与固定 <script type="math/tex">y</script> 时另一坐标的取值范围。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　同一区域的横、竖切片

<script type="math/tex; mode=display">
D=\lbrace (x,y):x\ge0,\ y\ge0,\ x+2y\le2\rbrace
</script>

**读题与分析**　先找斜线的两个截距。固定 <script type="math/tex">x</script> 就解 <script type="math/tex">y</script> 的上界，固定 <script type="math/tex">y</script> 就解 <script type="math/tex">x</script> 的上界。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解析</summary>

直线与坐标轴交于(2,0)、(0,1)，加原点形成直角三角形，面积为1。
固定x时

<script type="math/tex; mode=display">
0\le x\le2,0\le y\le1-\frac x2
</script>

固定y时

<script type="math/tex; mode=display">
0\le y\le1,0\le x\le2-2y
</script>

前者竖直扫、后者水平扫，描述的是同一个集合。
在积分中它们分别对应

<script type="math/tex; mode=display">
\int\limits_0^2\int\limits_0^{1-\frac{x}{2}}dy\thinspace dx,\qquad \int\limits_0^1\int\limits_0^{2-2y}dx\thinspace dy
</script>

结果均为1。先看不等式的方向，才能避免把三角形错取成外侧无界区域。

</details>

##### 加练 1 · 同一区域怎样换切片

把 <script type="math/tex">0\le x\le2,\ x^2\le y\le4</script> 改写为先选 <script type="math/tex">y</script>，再选 <script type="math/tex">x</script> 的表示。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**读题与分析**

<script type="math/tex">x</script> 非负，因此 <script type="math/tex">x^2\le y</script> 可以开平方。

</details>

<details class="math-callout" data-kind="solution">
<summary>完整解析</summary>

整个区域的 <script type="math/tex">y</script> 最小为 <script type="math/tex">0</script>，最大为 <script type="math/tex">4</script>。

固定其中一个 <script type="math/tex">y</script> 后，<script type="math/tex">x^2\le y</script> 且 <script type="math/tex">x\ge0</script> 等价于 <script type="math/tex">0\le x\le\sqrt y</script>。因为 <script type="math/tex">\sqrt y\le2</script>，原有上界 <script type="math/tex">2</script> 已自动满足。故范围为

<script type="math/tex; mode=display">
0\le y\le4,\ 0\le x\le\sqrt y
</script>

</details>

## 运算律、容斥与子集计数

### 2.1.6 集合的运算律

集合运算满足交换律、结合律、分配律等. 下面证明德摩根定律.

> **定理 2.1（德摩根定律）**　对于全集 <script type="math/tex">U</script> 及其任意子集 <script type="math/tex">A,B\subseteq U</script>，我们有
>
> <script type="math/tex; mode=display">
> \begin{aligned}
> \complement_U(A\cup B)&=(\complement_U A)\cap(\complement_U B)\\
> \complement_U(A\cap B)&=(\complement_U A)\cup(\complement_U B)
> \end{aligned}
> </script>

**证明**　我们用逻辑等价推导证明. 任取 <script type="math/tex">x\in U</script>.

<script type="math/tex; mode=display">
\begin{aligned}
x\in\complement_U(A\cup B)
&\iff x\notin(A\cup B) &&\text{（补集定义）}\\
&\iff\neg(x\in A\text{ 或 }x\in B) &&\text{（并集定义）}\\
&\iff(x\notin A)\text{ 且 }(x\notin B) &&\text{（逻辑德摩根律）}\\
&\iff(x\in\complement_U A)\text{ 且 }(x\in\complement_U B) &&\text{（补集定义）}\\
&\iff x\in(\complement_U A)\cap(\complement_U B) &&\text{（交集定义）}
\end{aligned}
</script>

因此第一式成立. 同理，对任意 <script type="math/tex">x\in U</script> 我们有

<script type="math/tex; mode=display">
\begin{aligned}
x\in\complement_U(A\cap B)
&\iff x\notin(A\cap B) &&\text{（补集定义）}\\
&\iff\neg(x\in A\text{ 且 }x\in B) &&\text{（交集定义）}\\
&\iff(x\notin A)\text{ 或 }(x\notin B) &&\text{（逻辑德摩根律）}\\
&\iff(x\in\complement_U A)\text{ 或 }(x\in\complement_U B) &&\text{（补集定义）}\\
&\iff x\in(\complement_U A)\cup(\complement_U B) &&\text{（并集定义）}
\end{aligned}
</script>

两个等式两边都是 <script type="math/tex">U</script> 的子集，且对任意 <script type="math/tex">x\in U</script> 给出相同的归属关系，故两式成立. □

##### 例题 2.13（导出容斥原理相关恒等式）

设 <script type="math/tex">A,B,C</script> 为有限集. 证明仅属于 <script type="math/tex">A</script> 的元素个数为

<script type="math/tex; mode=display">
\operatorname{card}(A)-\operatorname{card}(A\cap B)
-\operatorname{card}(A\cap C)+\operatorname{card}(A\cap B\cap C).
</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　容斥原理与仅属于一个集合的区域

**公式**

<script type="math/tex; mode=display">
|A\setminus(B\cup C)|=|A|-|(A\cap B)\cup(A\cap C)|
</script>

**读题与分析**　先把 <script type="math/tex">A</script> 内碰到 <script type="math/tex">B</script> 或 <script type="math/tex">C</script> 的点全部圈出。分别扣除两部分会把三重交集扣两次，因此要把它补回一次。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　我们取包含 <script type="math/tex">A\cup B\cup C</script> 的全集 <script type="math/tex">U</script>. 仅属于 <script type="math/tex">A</script> 的元素满足 <script type="math/tex">x\in A</script> 且 <script type="math/tex">x\notin B</script>、<script type="math/tex">x\notin C</script>，即

<script type="math/tex; mode=display">
A\cap(\complement_U B)\cap(\complement_U C).
</script>

由德摩根定律，

<script type="math/tex; mode=display">
(\complement_U B)\cap(\complement_U C)=\complement_U(B\cup C),
</script>

所以上述集合可写成

<script type="math/tex; mode=display">
A\cap\complement_U(B\cup C).
</script>

它的基数等于 <script type="math/tex">A</script> 中去掉 <script type="math/tex">A</script> 与 <script type="math/tex">B\cup C</script> 的交集部分.

<script type="math/tex; mode=display">
\operatorname{card}(A)-\operatorname{card}(A\cap(B\cup C)).
</script>

用分配律，<script type="math/tex">A\cap(B\cup C)=(A\cap B)\cup(A\cap C)</script>. 我们对右端应用二元容斥原理.

<script type="math/tex; mode=display">
\begin{aligned}
\operatorname{card}((A\cap B)\cup(A\cap C))
&=\operatorname{card}(A\cap B)+\operatorname{card}(A\cap C)\\
&\quad-\operatorname{card}((A\cap B)\cap(A\cap C))\\
&=\operatorname{card}(A\cap B)+\operatorname{card}(A\cap C)\\
&\quad-\operatorname{card}(A\cap B\cap C).
\end{aligned}
</script>

代回得

<script type="math/tex; mode=display">
\begin{aligned}
&\operatorname{card}(A\cap\complement_U(B\cup C))\\
&\quad=\operatorname{card}(A)
-\bigl(\operatorname{card}(A\cap B)+\operatorname{card}(A\cap C)
-\operatorname{card}(A\cap B\cap C)\bigr)\\
&\quad=\operatorname{card}(A)-\operatorname{card}(A\cap B)
-\operatorname{card}(A\cap C)+\operatorname{card}(A\cap B\cap C).
\end{aligned}
</script>

证毕.

</details>

##### 例题 2.14

设全集 <script type="math/tex">U=\mathbb R</script>，集合 <script type="math/tex">A=\lbrace x\mid x^2-2x-8\gt 0\rbrace </script>，<script type="math/tex">B=\lbrace x\mid-1\le x\le5\rbrace </script>. 求 <script type="math/tex">\complement_U(A\cup B)</script>.

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　德摩根律与一元二次不等式

**公式**

<script type="math/tex; mode=display">
\complement_U(A\cup B)=(\complement_U A)\cap(\complement_U B)
</script>

**读题与分析**　先因式分解 <script type="math/tex">x^2-2x-8</script> 找到两个边界。把“两个集合都不属于”转换成两个补区间的交集，最后单独核对 <script type="math/tex">-1</script> 是否留下。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　直接算 <script type="math/tex">A\cup B</script> 再求补集较繁琐，用德摩根定律更简单.

<script type="math/tex; mode=display">
\complement_U(A\cup B)=(\complement_U A)\cap(\complement_U B).
</script>

先求 <script type="math/tex">\complement_U A</script>. 由 <script type="math/tex">x^2-2x-8\le0</script> 得 <script type="math/tex">(x-4)(x+2)\le0</script>，于是 <script type="math/tex">-2\le x\le4</script>，即 <script type="math/tex">\complement_U A=[-2,4]</script>.

再求 <script type="math/tex">\complement_U B</script>. 由 <script type="math/tex">B=\lbrace x\mid-1\le x\le5\rbrace </script> 取补集得

<script type="math/tex; mode=display">
\complement_U B=\lbrace x\mid x\lt -1\text{ 或 }x\gt 5\rbrace =(-\infty,-1)\cup(5,+\infty).
</script>

于是

<script type="math/tex; mode=display">
(\complement_U A)\cap(\complement_U B)
=[-2,4]\cap\bigl(( -\infty,-1)\cup(5,+\infty)\bigr)
=[-2,-1).
</script>

</details>

##### 例题 2.15

某班级共 <script type="math/tex">50</script> 名学生，一次考试中有两道压轴题. 答对第一题的有 <script type="math/tex">30</script> 人，答对第二题的有 <script type="math/tex">28</script> 人，两题都答对的有 <script type="math/tex">15</script> 人. 问两题都未答对的学生有多少人？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　两集合容斥、全集中的剩余人数

**公式**

<script type="math/tex; mode=display">
|A\cup B|=|A|+|B|-|A\cap B|
</script>

**读题与分析**　把答对第一题、第二题的学生各记成一个集合。“两道都未答对”对应并集的外面，先扣掉两题都对的重复计数，再从全班人数中减去。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　设 <script type="math/tex">U</script> 为全班学生，<script type="math/tex">A</script> 为答对第一题的学生集合，<script type="math/tex">B</script> 为答对第二题的学生集合. 题意给出

<script type="math/tex; mode=display">
\operatorname{card}(U)=50,\quad\operatorname{card}(A)=30,\quad
\operatorname{card}(B)=28,\quad\operatorname{card}(A\cap B)=15.
</script>

两题都未答对的学生属于 <script type="math/tex">(\complement_U A)\cap(\complement_U B)</script>. 由德摩根定律，

<script type="math/tex; mode=display">
(\complement_U A)\cap(\complement_U B)=\complement_U(A\cup B).
</script>

因此所求人数为

<script type="math/tex; mode=display">
\operatorname{card}(\complement_U(A\cup B))
=\operatorname{card}(U)-\operatorname{card}(A\cup B).
</script>

用容斥原理得

<script type="math/tex; mode=display">
\begin{aligned}
\operatorname{card}(A\cup B)&=\operatorname{card}(A)+\operatorname{card}(B)-\operatorname{card}(A\cap B)\\
&=30+28-15=43.
\end{aligned}
</script>

所以两题都未答对的人数为 <script type="math/tex">50-43=7</script>.

</details>

##### 例题 2.16

设全集 <script type="math/tex">U=\mathbb R</script>，集合 <script type="math/tex">A=\lbrace x\mid x^2-9\gt 0\rbrace </script>，<script type="math/tex">B=\lbrace x\mid x^2-5x+4\le0\rbrace </script>. 求 <script type="math/tex">(\complement_U A)\cup(\complement_U B)</script>.

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　德摩根律与交集的补集

**公式**

<script type="math/tex; mode=display">
(\complement_U A)\cup(\complement_U B)=\complement_U(A\cap B)
</script>

**读题与分析**　分别解两个二次不等式，取它们公共的一段，再取反。留意 <script type="math/tex">A</script> 在 <script type="math/tex">3</script> 处开、<script type="math/tex">B</script> 在 <script type="math/tex">4</script> 处闭，因此取反时两端归属不同。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　一种办法是直接计算两个补集再取并集. <script type="math/tex">\complement_U A</script> 满足 <script type="math/tex">x^2-9\le0</script>，即 <script type="math/tex">-3\le x\le3</script>，所以 <script type="math/tex">\complement_U A=[-3,3]</script>；<script type="math/tex">\complement_U B</script> 满足 <script type="math/tex">(x-1)(x-4)\gt 0</script>，即 <script type="math/tex">x\lt 1</script> 或 <script type="math/tex">x\gt 4</script>，所以 <script type="math/tex">\complement_U B=(-\infty,1)\cup(4,+\infty)</script>. 于是

<script type="math/tex; mode=display">
\begin{aligned}
(\complement_U A)\cup(\complement_U B)
&=[-3,3]\cup(-\infty,1)\cup(4,+\infty)\\
&=(-\infty,3]\cup(4,+\infty).
\end{aligned}
</script>

另一种办法是先化简再借助德摩根定律. 由 <script type="math/tex">(\complement_U A)\cup(\complement_U B)=\complement_U(A\cap B)</script>，先把

<script type="math/tex; mode=display">
A=(-\infty,-3)\cup(3,+\infty),\qquad B=[1,4]
</script>

取交集得 <script type="math/tex">A\cap B=(3,4]</script>，再取补集得

<script type="math/tex; mode=display">
\complement_U(A\cap B)=(-\infty,3]\cup(4,+\infty).
</script>

两种办法结果相同.

</details>

### 2.1.7 有限集的计数

> **定义 2.6（集合的基数）**　有限集合的元素个数称为该集合的**基数**，记作 <script type="math/tex">\operatorname{card}(A)</script>.

基数度量有限集合的元素个数，由此可计算子集总数.

> **定理 2.2**　若 <script type="math/tex">\operatorname{card}(A)=n</script>，则 <script type="math/tex">A</script> 的子集个数为 <script type="math/tex">2^n</script>.

**证明**　设 <script type="math/tex">A=\lbrace a_1,a_2,\ldots,a_n\rbrace </script>. 我们构造 <script type="math/tex">A</script> 的任意子集 <script type="math/tex">S</script>，对每个元素 <script type="math/tex">a_i</script> 独立地选择 <script type="math/tex">a_i\in S</script> 或 <script type="math/tex">a_i\notin S</script>. 把这一组选择编码为长度为 <script type="math/tex">n</script> 的二进制序列 <script type="math/tex">(b_1,b_2,\ldots,b_n)</script>，其中

<script type="math/tex; mode=display">
b_i=\begin{cases}
1,&a_i\in S,\\
0,&a_i\notin S.
\end{cases}
</script>

这给出了 <script type="math/tex">A</script> 的幂集 <script type="math/tex">\mathcal P(A)</script> 到所有长度为 <script type="math/tex">n</script> 的二进制序列之间的双射.

每次选择有 <script type="math/tex">2</script> 种，<script type="math/tex">n</script> 次独立选择共有

<script type="math/tex; mode=display">
\underbrace{2\times 2\times\cdots\times 2}_{n\text{ 个}}=2^n
</script>

种结果，所以 <script type="math/tex">A</script> 的子集个数为 <script type="math/tex">2^n</script>. □

> **定理 2.3（容斥原理）**　对任意有限集合 <script type="math/tex">A,B,C</script>，我们有
>
> - <script type="math/tex">\operatorname{card}(A\cup B)=\operatorname{card}(A)+\operatorname{card}(B)-\operatorname{card}(A\cap B)</script>.
>
> <script type="math/tex; mode=display">
> \begin{aligned}
> \operatorname{card}(A\cup B\cup C)
> &=\operatorname{card}(A)+\operatorname{card}(B)+\operatorname{card}(C)\\
> &\quad-\operatorname{card}(A\cap B)-\operatorname{card}(A\cap C)-\operatorname{card}(B\cap C)\\
> &\quad+\operatorname{card}(A\cap B\cap C).
> \end{aligned}
> </script>

**证明**　二元情形. 把 <script type="math/tex">A\cup B</script> 分成三块互不相交的部分.

<script type="math/tex; mode=display">
A\cup B=(A\setminus B)\cup(B\setminus A)\cup(A\cap B).
</script>

三集合两两不交，故

<script type="math/tex; mode=display">
\operatorname{card}(A\cup B)
=\operatorname{card}(A\setminus B)+\operatorname{card}(B\setminus A)+\operatorname{card}(A\cap B).
</script>

又 <script type="math/tex">A=(A\setminus B)\cup(A\cap B)</script>，所以

<script type="math/tex; mode=display">
\operatorname{card}(A\setminus B)=\operatorname{card}(A)-\operatorname{card}(A\cap B).
</script>

同理，<script type="math/tex">\operatorname{card}(B\setminus A)=\operatorname{card}(B)-\operatorname{card}(A\cap B)</script>. 代入即得

<script type="math/tex; mode=display">
\operatorname{card}(A\cup B)=\operatorname{card}(A)+\operatorname{card}(B)-\operatorname{card}(A\cap B).
</script>

三元情形. 令 <script type="math/tex">D=B\cup C</script>，则 <script type="math/tex">A\cup B\cup C=A\cup D</script>. 由二元情形，

<script type="math/tex; mode=display">
\operatorname{card}(A\cup B\cup C)=\operatorname{card}(A)+\operatorname{card}(D)-\operatorname{card}(A\cap D).
</script>

对 <script type="math/tex">D</script> 再用二元情形，得

<script type="math/tex; mode=display">
\operatorname{card}(D)=\operatorname{card}(B\cup C)
=\operatorname{card}(B)+\operatorname{card}(C)-\operatorname{card}(B\cap C).
</script>

对 <script type="math/tex">A\cap D</script>，由分配律 <script type="math/tex">A\cap D=(A\cap B)\cup(A\cap C)</script>，再用二元情形，

<script type="math/tex; mode=display">
\operatorname{card}(A\cap D)
=\operatorname{card}(A\cap B)+\operatorname{card}(A\cap C)-\operatorname{card}(A\cap B\cap C).
</script>

把 <script type="math/tex">\operatorname{card}(D)</script> 与 <script type="math/tex">\operatorname{card}(A\cap D)</script> 代回并整理，得到

<script type="math/tex; mode=display">
\begin{aligned}
\operatorname{card}(A\cup B\cup C)
&=\operatorname{card}(A)+\operatorname{card}(B)+\operatorname{card}(C)\\
&\quad-\operatorname{card}(A\cap B)-\operatorname{card}(A\cap C)-\operatorname{card}(B\cap C)\\
&\quad+\operatorname{card}(A\cap B\cap C).
\end{aligned}
</script>

证毕. □

##### 从计数到二项式展开

排列要计顺序，组合不计。对 <script type="math/tex">0\le k\le n</script>，<script type="math/tex">A_n^k=\dfrac{n!}{(n-k)!}</script>，除去每组元素的 <script type="math/tex">k!</script> 种内部顺序便得 <script type="math/tex">\binom nk</script>。在 <script type="math/tex">\prod_{j=1}^n(a+b)</script> 中选 <script type="math/tex">k</script> 个 <script type="math/tex">b</script>，得到二项式定理。<script type="math/tex">\binom nk=\binom n{n-k}</script> 也允许按 <script type="math/tex">a</script> 的个数重新编号，但指数要一起交换。

### 页末短注｜词、符号与小例子

#### 现在要懂

**<script type="math/tex">\cap</script>、<script type="math/tex">\cup</script> 与 <script type="math/tex">\setminus</script>。** 取 <script type="math/tex">A=\lbrace 1,2\rbrace </script>、<script type="math/tex">B=\lbrace 2,3\rbrace </script>，<script type="math/tex">A\cap B=\lbrace 2\rbrace </script>，<script type="math/tex">A\cup B=\lbrace 1,2,3\rbrace </script>，<script type="math/tex">A\setminus B=\lbrace 1\rbrace </script>。“或”允许两件事同时成立。

**补集要指明全集。** <script type="math/tex">U=\lbrace 1,2,3\rbrace </script> 且 <script type="math/tex">A=\lbrace 2\rbrace </script> 时，<script type="math/tex">\complement_U A=\lbrace 1,3\rbrace </script>。若全集改为 <script type="math/tex">\mathbb Z</script>，补集还包括 <script type="math/tex">0,-1,4</script> 等整数。

**端点是否在结果中。** <script type="math/tex">[0,2]\cap(1,3]=\left(1,2\right]</script>。把 <script type="math/tex">1</script> 和 <script type="math/tex">2</script> 各代回原区间就能核对：<script type="math/tex">1</script> 缺席第二个区间，<script type="math/tex">2</script> 两边都有。

**计数符号与重复扣除。** <script type="math/tex">\operatorname{card}(A)</script> 或 <script type="math/tex">|A|</script> 表示集合元素个数。两组各有 <script type="math/tex">3</script> 人且共同有 <script type="math/tex">1</script> 人，合并只得到 <script type="math/tex">5</script> 人。三组时，三组都去的人先加三次、再随两两交集减三次，须补加一次。

**鸽巢与容斥在数什么。** <script type="math/tex">3</script> 个物件放进 <script type="math/tex">2</script> 个盒子，至少一个盒子有两件，这是鸽巢。设两组各 <script type="math/tex">2</script> 人且有 <script type="math/tex">1</script> 人重合，全部只有 <script type="math/tex">3</script> 人，这是用容斥消除重复计数。

**区间里的 <script type="math/tex">+\infty</script> 只说明右边没有尽头。** <script type="math/tex">(1,+\infty)</script> 就是所有 <script type="math/tex">x\gt 1</script>，<script type="math/tex">2</script> 和 <script type="math/tex">100</script> 都能取。<script type="math/tex">+\infty</script> 在这里用来写范围，没有一个取值叫 <script type="math/tex">+\infty</script>，这一端固定写圆括号。

**德摩根律先翻译成“都没有”或“至少缺一个”。** 若 <script type="math/tex">U=\lbrace 1,2,3\rbrace </script>、<script type="math/tex">A=\lbrace 1,2\rbrace </script>、<script type="math/tex">B=\lbrace 2,3\rbrace </script>，两组都参加的只有 <script type="math/tex">2</script>，所以“至少缺一组”的是 <script type="math/tex">1,3</script>，即 <script type="math/tex">\complement_U(A\cap B)</script>。反过来，“两组都没有参加”的人一个也没有，对应 <script type="math/tex">\complement_U(A\cup B)</script>。

**幂集 <script type="math/tex">\mathcal P(A)</script> 收的是子集。** 若 <script type="math/tex">A=\lbrace 1,2\rbrace </script>，幂集包含 <script type="math/tex">\varnothing,\lbrace 1\rbrace ,\lbrace 2\rbrace ,\lbrace 1,2\rbrace </script> 四个集合。给 <script type="math/tex">1,2</script> 两个位置分别记“选”为 <script type="math/tex">1</script>、“不选”为 <script type="math/tex">0</script>，例如编号串 <script type="math/tex">(1,0)</script> 对应只选 <script type="math/tex">\lbrace 1\rbrace </script>。这就是子集数为 <script type="math/tex">2^2</script> 的原因。

**阶乘 <script type="math/tex">!</script>、组合数与二项式展开。** <script type="math/tex">3!=3\cdot2\cdot1=6</script>，<script type="math/tex">0!=1</script> 是空乘积的约定。<script type="math/tex">\binom32=3</script> 表示从三样东西里挑两样，不区分先后。于是 <script type="math/tex">(a+b)^3</script> 中的 <script type="math/tex">ab^2</script> 来自三因子中选两处取 <script type="math/tex">b</script>，系数正好为 <script type="math/tex">3</script>。

**第一次看到 <script type="math/tex">\sum</script> 和 <script type="math/tex">\prod</script>，先把里面逐项写开。** <script type="math/tex">\sum\limits_{j=1}^3j=1+2+3</script>，<script type="math/tex">\prod\limits_{j=1}^3j=1\cdot2\cdot3</script>。<script type="math/tex">j</script> 每步加 <script type="math/tex">1</script>，下面写从哪项开始，上面写到哪项停止。运算法则在数列章再学。

#### 后面再学

**用横切、竖切读区域。** 在 <script type="math/tex">0\le y\le x\le1</script> 中，固定 <script type="math/tex">x=\dfrac34</script> 时，<script type="math/tex">y</script> 可以从 <script type="math/tex">0</script> 到 <script type="math/tex">\dfrac34</script>。固定 <script type="math/tex">y=\dfrac34</script> 时，<script type="math/tex">x</script> 可以从 <script type="math/tex">\dfrac34</script> 到 <script type="math/tex">1</script>。这是同一区域的两种写法，二重积分只是后面将用到的场合。

**区域 <script type="math/tex">D</script> 和 <script type="math/tex">\iint\limits_D</script> 怎样读。** <script type="math/tex">D</script> 是选中的点，例如 <script type="math/tex">0\le x\le1,\ 0\le y\le x</script> 在 <script type="math/tex">x=\dfrac12</script> 处留下 <script type="math/tex">0\le y\le\dfrac12</script>。<script type="math/tex">\iint\limits_D 1\thinspace \mathrm dA</script> 把 <script type="math/tex">D</script> 内一小块一小块的面积加起来，例中整个三角形的面积是 <script type="math/tex">\dfrac12</script>。现在先会从不等式找范围，二重积分的算法留到多元积分。

**“法向量”和“点积”。** 平面 <script type="math/tex">z=2</script> 上沿着 <script type="math/tex">x</script> 方向走一步，可以用位移 <script type="math/tex">(1,0,0)</script> 表示。竖直方向 <script type="math/tex">(0,0,1)</script> 与它垂直；对应坐标相乘再相加得 <script type="math/tex">0</script>。这个乘加结果叫点积，指出平面的垂直方向的向量叫法向量。现阶段先认方向，空间向量后学。

[下一篇](/notes/engineering-math-journey-02-04/)
