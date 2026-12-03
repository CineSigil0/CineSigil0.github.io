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

### 交集与并集

<script type="math/tex">A\cap B</script> 收下同时满足两边条件的元素，<script type="math/tex">A\cup B</script> 收下满足至少一边条件的元素。写成描述法时，把竖线右侧的联结词读清楚。

<script type="math/tex; mode=display">
\begin{aligned}
A\cap B&=\{x\mid x\in A\text{ 且 }x\in B\},\\
A\cup B&=\{x\mid x\in A\text{ 或 }x\in B\}.
\end{aligned}
</script>

![韦恩图中两圆的交叠区域](/images/engineering-math/venn-intersection.webp)

*交集只取两个圆的重叠区域。*

![韦恩图中两个圆覆盖的并集](/images/engineering-math/venn-union.webp)

*并集取两个圆覆盖的全部区域，重叠的部分只收一次。*

**练习 2.7–2.10。** 分别求下列交集或并集。

| 题号 | 集合条件 | 所求 |
| --- | --- | --- |
| 2.7 | <script type="math/tex">A</script> 是 <script type="math/tex">x^2-2x-3=0</script> 的整数根，<script type="math/tex">B=(1,+\infty)</script> | <script type="math/tex">A\cap B</script> |
| 2.8 | <script type="math/tex">A=[-2,5]</script>，<script type="math/tex">B</script> 是 <script type="math/tex">x^2-x-6\gt0</script> 的实数解集 | <script type="math/tex">A\cap B</script> |
| 2.9 | <script type="math/tex">A=\lbrace -1,3\rbrace </script>，<script type="math/tex">B=(1,+\infty)</script> | <script type="math/tex">A\cup B</script> |
| 2.10 | <script type="math/tex">A=[-2,5]</script>，<script type="math/tex">B=(-\infty,-2)\cup(3,+\infty)</script> | <script type="math/tex">A\cup B</script> |

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先把二次式因式分解，再把对应的点或区间画到数轴上。遇到两段的接缝，把端点代回原条件检查。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

- 2.7 中整数根是 <script type="math/tex">-1,3</script>，其中只有 <script type="math/tex">3\gt1</script>，结果为 <script type="math/tex">\lbrace 3\rbrace </script>。
- 2.8 中 <script type="math/tex">(x+2)(x-3)\gt0</script> 的解在两根之外。左支与 <script type="math/tex">[-2,5]</script> 没有公共点，右支给出 <script type="math/tex">(3,5]</script>。
- 2.9 中 <script type="math/tex">3</script> 已在区间里，只补入一个离散点，结果为 <script type="math/tex">\lbrace -1\rbrace \cup(1,+\infty)</script>。
- 2.10 中 <script type="math/tex">[-2,5]</script> 本身包含接缝 <script type="math/tex">-2</script>，右侧大于 <script type="math/tex">5</script> 的数由 <script type="math/tex">B</script> 覆盖，所以并集为 <script type="math/tex">\mathbb R</script>。

![在数轴上取两个集合的公共部分](/images/engineering-math/interval-intersection.webp)

![在数轴上合并重叠与相接的区间](/images/engineering-math/interval-union.webp)

</details>

### 全集、补集与差集

先规定全集 <script type="math/tex">U</script>。当 <script type="math/tex">A\subseteq U</script> 时，<script type="math/tex">\complement_U A</script> 只取 <script type="math/tex">U</script> 里不属于 <script type="math/tex">A</script> 的元素。差集 <script type="math/tex">A\setminus B</script> 则以 <script type="math/tex">A</script> 为取值范围。

<script type="math/tex; mode=display">
\begin{aligned}
\complement_U A&=\{x\in U\mid x\notin A\},\\
A\setminus B&=\{x\in A\mid x\notin B\}
              =A\cap\complement_U B.
\end{aligned}
</script>

![全集矩形内集合 A 之外的补集](/images/engineering-math/venn-complement.webp)

**练习 2.11–2.12。** 先对 <script type="math/tex">A=(-1,3]</script> 求实数补集，再对整数中满足 <script type="math/tex">x^2\le 9</script> 的元素求整数补集。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

实数区间先判断端点，整数问题先把平方不等式化成 <script type="math/tex">-3\le x\le 3</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

实数补集为 <script type="math/tex">(-\infty,-1]\cup(3,+\infty)</script>。整数补集为 <script type="math/tex">\lbrace x\in\mathbb Z\mid x\le-4\text{ 或 }x\ge4\rbrace </script>。两种情形都要把结果限制在题目规定的全集内。

![在数轴上检查实数补集的开闭端点](/images/engineering-math/interval-complement.webp)

</details>

### 把平面区域写成点集

几何方程也可以读成集合条件。单位圆的边界由 <script type="math/tex">x^2+y^2=1</script> 给出。把等号换成 <script type="math/tex">\le</script>，得到包含边界的整个圆盘。椭圆方程里的两项 <script type="math/tex">\dfrac{x^2}{a^2}</script> 和 <script type="math/tex">\dfrac{y^2}{b^2}</script> 分别按两个半轴缩放坐标，其中 <script type="math/tex">a,b\gt0</script>。

以 <script type="math/tex">0\le y\le x\le 2</script> 为例。固定 <script type="math/tex">x</script> 取竖切片，下端是 <script type="math/tex">y=0</script>，上端是 <script type="math/tex">y=x</script>。固定 <script type="math/tex">y</script> 取横切片，左端是 <script type="math/tex">x=y</script>，右端是 <script type="math/tex">x=2</script>。

<script type="math/tex; mode=display">
\begin{aligned}
T&=\{(x,y)\mid 0\le x\le2,\ 0\le y\le x\}\\
 &=\{(x,y)\mid 0\le y\le2,\ y\le x\le2\}.
\end{aligned}
</script>

![按横、竖切片读取三角区域的范围](/images/engineering-math/triangle-slices.webp)

画图换序时，先把区域投影到新的外层变量轴，再沿内层变量方向画线段，读入界和出界。如果切片的端点中途换到另一条边，就在换边的位置分段。

<details class="math-callout" data-kind="solution">
<summary>练习：边界与换序</summary>

点 <script type="math/tex">(\dfrac12,\dfrac12)</script> 属于三角形的斜边，因为坐标满足 <script type="math/tex">y=x</script>。若只取内部，则写 <script type="math/tex">0\lt y\lt x\lt 2</script>。横切时，任给 <script type="math/tex">0\lt y\lt2</script>，相应的范围是 <script type="math/tex">y\lt x\lt2</script>。

</details>

## 运算律、容斥与子集计数

### 用元素的归属验证运算律

交换律和结合律说明改变同种运算的次序或括号不会改变结果。吸收律说明 <script type="math/tex">A\cup(A\cap B)=A</script>、<script type="math/tex">A\cap(A\cup B)=A</script>。交对并、并对交均满足分配律。

<script type="math/tex; mode=display">
\begin{aligned}
A\cap(B\cup C)&=(A\cap B)\cup(A\cap C),\\
A\cup(B\cap C)&=(A\cup B)\cap(A\cup C).
\end{aligned}
</script>

德摩根律把对整体的否定分配给每项，同时交换交与并。证明第一式时，任取 <script type="math/tex">x\in U</script>，它在左边当且仅当它既不在 <script type="math/tex">A</script> 也不在 <script type="math/tex">B</script>。

<script type="math/tex; mode=display">
\begin{aligned}
\complement_U(A\cup B)&=(\complement_U A)\cap(\complement_U B),\\
\complement_U(A\cap B)&=(\complement_U A)\cup(\complement_U B).
\end{aligned}
</script>

用同一方法可检验 <script type="math/tex">A\cup\varnothing=A</script>、<script type="math/tex">A\cap U=A</script>、<script type="math/tex">A\cap(\complement_U A)=\varnothing</script>，以及 <script type="math/tex">\complement_U(\complement_U A)=A</script>。

<details class="math-callout" data-kind="solution">
<summary>练习 2.14、2.16：先合并条件再取补</summary>

**2.14** 中 <script type="math/tex">A</script> 由 <script type="math/tex">x^2-2x-8\gt0</script> 给出，故 <script type="math/tex">A=(-\infty,-2)\cup(4,+\infty)</script>。与 <script type="math/tex">B=[-1,5]</script> 取并后，唯一没覆盖的是 <script type="math/tex">[-2,-1)</script>。

**2.16** 中 <script type="math/tex">A=(-\infty,-3)\cup(3,+\infty)</script>，<script type="math/tex">B=[1,4]</script>。二者相交得 <script type="math/tex">(3,4]</script>，所以两补集的并为 <script type="math/tex">(-\infty,3]\cup(4,+\infty)</script>。

</details>

### 用容斥把重复计数扣回来

记 <script type="math/tex">\operatorname{card}(A)</script> 为有限集 <script type="math/tex">A</script> 的元素数。直接加上两个集合的基数会把重叠部分数两遍，因此要减去一次。三个集合时，两两交集各扣一次，三个集合共有的部分要再加回一次。

<script type="math/tex; mode=display">
\begin{aligned}
\operatorname{card}(A\cup B)
 &=\operatorname{card}(A)+\operatorname{card}(B)\\
 &\quad-\operatorname{card}(A\cap B).
\end{aligned}
</script>

<script type="math/tex; mode=display">
\begin{aligned}
\operatorname{card}(A\cup B\cup C)
 &=\operatorname{card}(A)+\operatorname{card}(B)\\
 &\quad+\operatorname{card}(C)\\
 &\quad-\operatorname{card}(A\cap B)\\
 &\quad-\operatorname{card}(A\cap C)\\
 &\quad-\operatorname{card}(B\cap C)\\
 &\quad+\operatorname{card}(A\cap B\cap C).
\end{aligned}
</script>

每个只在一组的元素计一次，在两组的元素先计两次再扣一次，在三组的元素计为 <script type="math/tex">3-3+1=1</script>。这逐类说明了公式为何成立。

<details class="math-callout" data-kind="hint">
<summary>提示：只属于 A 与一道题都没答对</summary>

「只属于 <script type="math/tex">A</script>」先从 <script type="math/tex">A</script> 扣掉 <script type="math/tex">A\cap(B\cup C)</script>。「两道题都未答对」从班级总人数中扣掉至少答对一道题的人数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开 2.13、2.15 的计算</summary>

<script type="math/tex; mode=display">
\begin{aligned}
\operatorname{card}(A\setminus(B\cup C))
 &=\operatorname{card}(A)-\operatorname{card}(A\cap B)\\
 &\quad-\operatorname{card}(A\cap C)\\
 &\quad+\operatorname{card}(A\cap B\cap C).
\end{aligned}
</script>

一班 50 人，两题各有 30 人、28 人答对，15 人两题都对。至少答对一道题的人数是 <script type="math/tex">30+28-15=43</script>，所以两题都未答对的有 <script type="math/tex">50-43=7</script> 人。

</details>

### 从幂集到组合数

有限集 <script type="math/tex">A</script> 有 <script type="math/tex">n</script> 个元素。作一个子集时，每个元素独立决定收下或排除。这给出了 <script type="math/tex">\mathcal P(A)</script> 与长度为 <script type="math/tex">n</script> 的零一序列之间的双射，故 <script type="math/tex">\operatorname{card}(\mathcal P(A))=2^n</script>。当 <script type="math/tex">n=0</script> 时只有空集这一种子集，结果仍为 <script type="math/tex">2^0=1</script>。

只选 <script type="math/tex">k</script> 个元素时，先把它们按顺序选出，再除去这 <script type="math/tex">k</script> 个元素的内部排列数。展开 <script type="math/tex">(a+b)^n</script> 时，选择哪 <script type="math/tex">k</script> 个因子提供 <script type="math/tex">b</script>，就决定了对应项的系数。

<script type="math/tex; mode=display">
A_n^k=\frac{n!}{(n-k)!},
\qquad
\binom nk=\frac{n!}{k!(n-k)!}.
</script>

<script type="math/tex; mode=display">
(a+b)^n=\sum_{k=0}^{n}\binom nk a^{n-k}b^k.
</script>

[上一篇：集合的数系与运算](/notes/engineering-math-journey-02-02/) · [下一篇：映射与逻辑用语](/notes/engineering-math-journey-02-04/)
