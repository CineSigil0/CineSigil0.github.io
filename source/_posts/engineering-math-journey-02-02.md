---
title: 集合的数系与运算
date: 2026-12-03 09:02:00
description: 从运算封闭性理解数系扩张，用上确界和戴德金分割区分有理数与实数，再练习判定子集。
categories: [工科数学分析]
tags: [中学数学之旅, 集合, 实数]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/rational-cut.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 数系扩张与实数完备性

### 2.1.3 常用数集与数系的扩张

数学中常出现几类数集，它们的包含关系对应着数系在运算封闭性驱动下逐次扩张的过程. 所谓封闭性，是指集合中的元素经过某种运算后，结果仍属于该集合.

#### 2.1.3.1 从自然数到整数与减法封闭

自然数用于计数，即 <script type="math/tex">\mathbb N=\lbrace 0,1,2,3,\ldots\rbrace </script>. 在自然数集中，加法和乘法封闭，减法却不一定. 例如方程

<script type="math/tex; mode=display">
x+5=2
</script>

在自然数集中无解. 为使任意减法都有意义，我们引入负整数. 把正整数、<script type="math/tex">0</script>、负整数合并，得到整数集 <script type="math/tex">\mathbb Z=\lbrace \ldots,-2,-1,0,1,2,\ldots\rbrace </script>. 记号 <script type="math/tex">\mathbb Z</script> 来自德语 Zahlen（意为“数”）. 由定义有 <script type="math/tex">\mathbb N\subsetneq\mathbb Z</script>，例如 <script type="math/tex">-1\in\mathbb Z</script> 但 <script type="math/tex">-1\notin\mathbb N</script>.

#### 2.1.3.2 从整数到有理数与除法封闭

整数集解决了减法封闭问题，但除法又提出了新的要求. 方程

<script type="math/tex; mode=display">
3x=1
</script>

在整数集中无解. 为使除法封闭，即除数不为 <script type="math/tex">0</script> 时封闭，我们引入分数. 能写成两个整数之比的数构成有理数集 <script type="math/tex">\mathbb Q</script>，即

<script type="math/tex; mode=display">
\mathbb Q=\left\lbrace x\;\middle|\;x=\frac pq,\ p\in\mathbb Z,\ q\in\mathbb Z,\ q\ne0\right\rbrace .
</script>

记号 <script type="math/tex">\mathbb Q</script> 来自德语 Quotient（意为“商”）. 整数可看作分母为 <script type="math/tex">1</script> 的分数，因此 <script type="math/tex">\mathbb Z\subsetneq\mathbb Q</script>.

#### 2.1.3.3 从有理数到实数（补全数轴的完备性）

有理数集 <script type="math/tex">\mathbb Q</script> 在数轴上稠密. 任意两个不同有理数之间都有无穷多个有理数. 但这不意味着有理数填满了整个数轴. 毕达哥拉斯学派发现，边长为 <script type="math/tex">1</script> 的正方形对角线长度 <script type="math/tex">\sqrt2</script> 不能写成两个整数之比. 这类数称为**无理数**. 著名的无理数还有圆周率 <script type="math/tex">\pi</script> 和自然对数的底 <script type="math/tex">e</script>.

把有理数与无理数合并，得到能与数轴上的点一一对应的实数集 <script type="math/tex">\mathbb R</script>. 这个描述直观但不严格，既未说明为何不再有空隙，也未给出实数集的构造. 我们用戴德金分割给出严格定义.

设想捕捉数轴上一个点的精确位置. 我们把有理数集分成两个非空集合 <script type="math/tex">L</script> 和 <script type="math/tex">R</script>，使得 <script type="math/tex">L</script> 中每个数都小于 <script type="math/tex">R</script> 中每个数，这个有序对 <script type="math/tex">(L,R)</script> 称为有理数集的一个**分割**. 我们考察分割边界所在的位置.

情况一，边界落在有理数上. 我们取有理数 <script type="math/tex">q=3</script>，定义

- <script type="math/tex">L=\lbrace x\in\mathbb Q\mid x\le3\rbrace </script>，
- <script type="math/tex">R=\lbrace x\in\mathbb Q\mid x\gt 3\rbrace </script>.

在这个分割中，左集合 <script type="math/tex">L</script> 有最大元素 <script type="math/tex">3</script>，该元素标记了分割的位置.（我们也可定义 <script type="math/tex">L=\lbrace x\lt 3\rbrace </script>，<script type="math/tex">R=\lbrace x\ge3\rbrace </script>，此时右集合有最小元素. 边界点总会被其中一个集合包含.）

情况二，边界落在空隙中. 在 <script type="math/tex">\sqrt2</script> 所在的位置无法用有理数表示，我们只能依有理数的性质定义分割.

- <script type="math/tex">L=\lbrace x\in\mathbb Q\mid x\lt 0\text{ 或 }x^2\lt 2\rbrace </script>，
- <script type="math/tex">R=\lbrace x\in\mathbb Q\mid x\gt 0\text{ 且 }x^2\gt 2\rbrace </script>.

我们分析这个分割 <script type="math/tex">(L,R)</script> 的边界.

- <script type="math/tex">L</script> 没有最大元素. 任取 <script type="math/tex">x_0\in L</script> 接近 <script type="math/tex">\sqrt2</script>，总可找到 <script type="math/tex">x_1\in L</script> 使得 <script type="math/tex">x_0\lt x_1</script>.
- <script type="math/tex">R</script> 没有最小元素. 任取 <script type="math/tex">y_0\in R</script> 接近 <script type="math/tex">\sqrt2</script>，总可找到 <script type="math/tex">y_1\in R</script> 使得 <script type="math/tex">y_1\lt y_0</script>.

此时边界既不是 <script type="math/tex">L</script> 的最大元素，也不是 <script type="math/tex">R</script> 的最小元素，它落在有理数集的一个空隙中.

![有理数分割的边界](/images/engineering-math/rational-cut.webp)

**图 2.3**　左侧实心点表示该边界点属于 <script type="math/tex">L</script>；右侧空心点表示边界点在有理数集 <script type="math/tex">\mathbb Q</script> 中不被任何一个集合包含.

十九世纪德国数学家戴德金提出一种构造，直接用**分割本身定义数**，无需寻找填补空隙的数.

- 每一个有理数集的分割 <script type="math/tex">(L,R)</script> 就是**一个实数**.
- 若 <script type="math/tex">L</script> 有最大元素或 <script type="math/tex">R</script> 有最小元素，这个分割定义了一个**有理数**.
- 若 <script type="math/tex">L</script> 没有最大元素且 <script type="math/tex">R</script> 没有最小元素，这个分割定义了一个**无理数**.

于是，实数集 <script type="math/tex">\mathbb R</script> 可严格定义为有理数集 <script type="math/tex">\mathbb Q</script> 上所有分割的集合. 这个构造保证了实数轴的连续性与**完备性**，即不存在空隙.

<details class="math-callout" data-kind="note" open>
<summary>戴德金分割的边界约定</summary>

按原文此处允许的分法，把 <script type="math/tex">3</script> 放在 <script type="math/tex">L</script> 中和把 <script type="math/tex">3</script> 放在 <script type="math/tex">R</script> 中得到的是两对不同的集合，却表示同一个数 <script type="math/tex">3</script>。标准定义可统一要求 <script type="math/tex">L</script> 没有最大元素，这时有理数 <script type="math/tex">3</script> 只由 <script type="math/tex">L=\lbrace x\in\mathbb Q\mid x\lt 3\rbrace </script>、<script type="math/tex">R=\lbrace x\in\mathbb Q\mid x\ge3\rbrace </script> 表示。

</details>

##### 例题 2.3

用戴德金分割定义有理数 <script type="math/tex">q=\dfrac23</script>，并说明它与无理数分割的区别.

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　戴德金分割；左部最大值与右部最小值

**公式**

<script type="math/tex; mode=display">
L=\left\lbrace r\in\mathbb Q:r\le\frac23\right\rbrace ,\qquad R=\mathbb Q\setminus L
</script>

**读题与分析**　取左边包含分界的约定，直接用 <script type="math/tex">\dfrac23</script> 作为 <script type="math/tex">L</script> 的最大元素。比较无理数的分界时，两边都没有一个有理数能落在分界上。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　我们按有理数分割的特征构造

<script type="math/tex; mode=display">
L=\left\lbrace x\in\mathbb Q\;\middle|\;x\le\frac23\right\rbrace ,
\qquad
R=\left\lbrace x\in\mathbb Q\;\middle|\;x\gt \frac23\right\rbrace .
</script>

左集合 <script type="math/tex">L</script> 中，由定义 <script type="math/tex">\dfrac23\in L</script>，且 <script type="math/tex">L</script> 中任意元素 <script type="math/tex">p</script> 都满足 <script type="math/tex">p\le\dfrac23</script>，故 <script type="math/tex">\dfrac23</script> 是 <script type="math/tex">L</script> 的最大元素.

右集合 <script type="math/tex">R</script> 中，假设 <script type="math/tex">R</script> 有最小元素 <script type="math/tex">r_{\min}</script>，则 <script type="math/tex">r_{\min}\gt \dfrac23</script>. 我们取

<script type="math/tex; mode=display">
m=\frac12\left(r_{\min}+\frac23\right).
</script>

<script type="math/tex">m</script> 是有理数，且满足 <script type="math/tex">\dfrac23\lt m\lt r_{\min}</script>，因此 <script type="math/tex">m\in R</script> 且 <script type="math/tex">m\lt r_{\min}</script>，这与 <script type="math/tex">r_{\min}</script> 是最小元素矛盾，所以 <script type="math/tex">R</script> 没有最小元素.

为 <script type="math/tex">\dfrac23</script> 构造的分割 <script type="math/tex">(L,R)</script>，左集合有最大元素 <script type="math/tex">\dfrac23</script>，右集合没有最小元素；而为 <script type="math/tex">\sqrt2</script> 构造的分割，左右集合都不存在边界元素. 两者的区别在此. 有理数分割的边界被其中一个集合包含，没有产生空隙；无理数分割的边界则悬于两个集合之间，定义了一个空隙.

</details>

高中阶段常用的数集按包含关系排成如下链.

<script type="math/tex; mode=display">
\mathbb N\subsetneq\mathbb Z\subsetneq\mathbb Q\subsetneq\mathbb R
</script>

##### 上界、最大值、上确界

先看 <script type="math/tex">S=[0,1)</script>。把 <script type="math/tex">M</script> 当作数轴上的一条线：若集合中没有数越过它，<script type="math/tex">M</script> 就是上界，例如 <script type="math/tex">1</script>、<script type="math/tex">2</script> 都可以。把这条线尽量往左移，同时仍压住全部数，能到的最左位置是 <script type="math/tex">1</script>，叫上确界。最大值则问另一件事：集合里有没有一个实际成员比其他成员都不小？这里 <script type="math/tex">1</script> 没被收入集合，所以没有最大值。下面把这些观察写成对一般非空集合 <script type="math/tex">S</script> 可用的条件。

上确界 <script type="math/tex">\alpha=\sup S</script> 是所有上界中最小的一个。它有两个必须同时检查的性质：

1. 所有 <script type="math/tex">s\in S</script> 满足 <script type="math/tex">s\le\alpha</script>。
2. 任给 <script type="math/tex">\varepsilon\gt 0</script>，都能找到 <script type="math/tex">s\in S</script> 使 <script type="math/tex">\alpha-\varepsilon\lt s</script>。

第二条说任何向下挪动后的数都不能继续作为上界。

回到 <script type="math/tex">S=[0,1)</script>，现在验证 <script type="math/tex">1</script> 的确是最小上界。若把上界从 <script type="math/tex">1</script> 移到更小的 <script type="math/tex">M</script>，当 <script type="math/tex">M\lt 0</script> 时，取 <script type="math/tex">s=0</script> 就越过了它；当 <script type="math/tex">0\le M\lt 1</script> 时，取中点 <script type="math/tex">s=\dfrac{M+1}{2}</script>，仍在集合里并且大于 <script type="math/tex">M</script>。所以任何更小的线都压不住全部数。

实数完备性公理：实数中每个非空且上有界的集合都有实数上确界。<mark class="hl-trap">上确界存在不代表集合包含它</mark>。

##### 练习5 有理数的空缺

<mark class="hl-trap">难 · 提升思维</mark>

证明方程 <script type="math/tex">r^2=2</script> 没有有理根，并说明有理数的稠密性与该结论为何相容。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**读题与分析**

最简分数与奇偶性。

</details>

<details class="math-callout" data-kind="solution">
<summary>答案与解析</summary>

若

<script type="math/tex; mode=display">
r=\frac pq
</script>

为最简分数且 <script type="math/tex">r^2=2</script>，则 <script type="math/tex">p^2=2q^2</script> 迫使p为偶数；设p=2k，又得 <script type="math/tex">q^2=2k^2</script>，q也偶，与最简矛盾。稠密不保证逼近目标本身属于有理数。

</details>

## 集合包含关系与综合练习

### 2.1.4 集合间的基本关系

> **定义 2.2（子集与真子集）**　对于两个集合 <script type="math/tex">A</script> 和 <script type="math/tex">B</script>，若 <script type="math/tex">A</script> 中任意元素都属于 <script type="math/tex">B</script>，则称 <script type="math/tex">A</script> 是 <script type="math/tex">B</script> 的**子集**，记作 <script type="math/tex">A\subseteq B</script>.
>
> <script type="math/tex; mode=display">
> A\subseteq B\iff\forall x,\ (x\in A\implies x\in B).
> </script>
>
> 如果 <script type="math/tex">A\subseteq B</script>，且 <script type="math/tex">B</script> 中至少有一个元素不属于 <script type="math/tex">A</script>，则称 <script type="math/tex">A</script> 是 <script type="math/tex">B</script> 的**真子集**，记作 <script type="math/tex">A\subsetneq B</script>.

子集概念的两个直接推论是空集的地位与集合相等的判定.

> **命题 2.1（空集与相等）**　不含任何元素的集合称为**空集**，记作 <script type="math/tex">\varnothing</script>.
>
> - **空集的性质.** 空集是任何集合的子集.
> - **集合相等.** <script type="math/tex">A=B\iff A\subseteq B\text{ 且 }B\subseteq A</script>.

**证明**　按子集定义，<script type="math/tex">\varnothing\subseteq A</script> 等价于命题 <script type="math/tex">\forall x,\ (x\in\varnothing\implies x\in A)</script> 为真. 该蕴含命题的前提 <script type="math/tex">x\in\varnothing</script> 恒为假，因为空集不含任何元素. 在逻辑中，前提为假的蕴含命题恒为真，称为空虚的真，故 <script type="math/tex">\varnothing\subseteq A</script> 对任意集合 <script type="math/tex">A</script> 成立.

我们再证集合相等. 若 <script type="math/tex">A=B</script>，则任取 <script type="math/tex">x\in A</script> 都有 <script type="math/tex">x\in B</script>，任取 <script type="math/tex">x\in B</script> 都有 <script type="math/tex">x\in A</script>，所以 <script type="math/tex">A\subseteq B</script> 且 <script type="math/tex">B\subseteq A</script>. 反过来，若 <script type="math/tex">A\subseteq B</script> 且 <script type="math/tex">B\subseteq A</script>，则任意元素 <script type="math/tex">x</script> 满足

<script type="math/tex; mode=display">
x\in A\implies x\in B,\qquad x\in B\implies x\in A.
</script>

因而 <script type="math/tex">x\in A\iff x\in B</script> 对任意 <script type="math/tex">x</script> 成立，两个集合元素完全相同，故 <script type="math/tex">A=B</script>. □

##### 例题 2.4

已知集合 <script type="math/tex">A=\lbrace x\mid x^2-3x+2=0\rbrace </script>，集合 <script type="math/tex">B=\lbrace x\mid ax=2\rbrace </script>. 若 <script type="math/tex">A\cup B=A</script>，求所有使条件成立的实数 <script type="math/tex">a</script> 构成的集合.

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　并集为原集合的充要条件、一次方程的分类

**公式**

<script type="math/tex; mode=display">
A\cup B=A\quad\Longleftrightarrow\quad B\subseteq A
</script>

**读题与分析**　先解二次方程列出 <script type="math/tex">A</script>。参数为零时 <script type="math/tex">ax=2</script> 无解，空集也满足包含关系；非零时只要看唯一解 <script type="math/tex">\dfrac2a</script> 能否落在 <script type="math/tex">A</script> 中。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　<script type="math/tex">A\cup B=A</script> 等价于 <script type="math/tex">B\subseteq A</script>，即 <script type="math/tex">B</script> 的元素已全部在 <script type="math/tex">A</script> 中.

集合 <script type="math/tex">A</script> 由方程 <script type="math/tex">x^2-3x+2=0</script> 的解构成，因式分解得 <script type="math/tex">(x-1)(x-2)=0</script>，解得 <script type="math/tex">x=1</script> 或 <script type="math/tex">x=2</script>，所以 <script type="math/tex">A=\lbrace 1,2\rbrace </script>.

再讨论 <script type="math/tex">B=\lbrace x\mid ax=2\rbrace </script> 成为 <script type="math/tex">A</script> 的子集的条件.

当 <script type="math/tex">a=0</script> 时，方程变为 <script type="math/tex">0\cdot x=2</script>，无解，于是 <script type="math/tex">B=\varnothing</script>，而空集是任何集合的子集，所以 <script type="math/tex">a=0</script> 是解.

当 <script type="math/tex">a\ne0</script> 时，方程 <script type="math/tex">ax=2</script> 有唯一解 <script type="math/tex">x=\dfrac2a</script>，即 <script type="math/tex">B=\left\lbrace \dfrac2a\right\rbrace </script>. <script type="math/tex">B\subseteq A</script> 要求 <script type="math/tex">\dfrac2a\in\lbrace 1,2\rbrace </script>.

- 由 <script type="math/tex">\dfrac2a=1</script> 得 <script type="math/tex">a=2</script>.
- 由 <script type="math/tex">\dfrac2a=2</script> 得 <script type="math/tex">a=1</script>.

因此实数 <script type="math/tex">a</script> 的取值集合为 <script type="math/tex">\lbrace 0,1,2\rbrace </script>.

</details>

##### 例题 2.5

设集合 <script type="math/tex">A=\lbrace x\in\mathbb R\mid x^2-4x+3\le0\rbrace </script>，集合 <script type="math/tex">B=\lbrace x\in\mathbb R\mid 1-m\le x\le3+m\rbrace </script>. 若 <script type="math/tex">A\subsetneq B</script>，求实数 <script type="math/tex">m</script> 的取值范围.

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　二次不等式、闭区间的真包含

**公式**

<script type="math/tex; mode=display">
[u,v]\subseteq[s,t]\quad\Longleftrightarrow\quad s\le u\le v\le t
</script>

**读题与分析**　先求出固定区间 <script type="math/tex">A</script>，再分别比较左右端点。两个端点同时重合时两集合相等，应从参数范围中剔除。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　由不等式 <script type="math/tex">x^2-4x+3\le0</script> 即 <script type="math/tex">(x-1)(x-3)\le0</script> 得 <script type="math/tex">1\le x\le3</script>，于是 <script type="math/tex">A=[1,3]</script>.

<script type="math/tex">A\subsetneq B</script> 表示 <script type="math/tex">A\subseteq B</script> 且 <script type="math/tex">A\ne B</script>. 为使区间 <script type="math/tex">[1,3]</script> 被 <script type="math/tex">[1-m,3+m]</script> 覆盖，需要

<script type="math/tex; mode=display">
\begin{cases}
1-m\le1,\\
3+m\ge3,\\
1-m\le3+m,
\end{cases}
</script>

化为 <script type="math/tex">m\ge0</script>、<script type="math/tex">m\ge0</script>、<script type="math/tex">m\ge-1</script>，三者同时成立即 <script type="math/tex">m\ge0</script>.

再排除相等的情形. 若 <script type="math/tex">A=B</script>，则端点重合，由 <script type="math/tex">1-m=1</script> 与 <script type="math/tex">3+m=3</script> 解得 <script type="math/tex">m=0</script>，因此为使 <script type="math/tex">A\ne B</script>，必须 <script type="math/tex">m\ne0</script>.

结合两个条件得 <script type="math/tex">m\gt 0</script>.

</details>

##### 例题 2.6

已知集合 <script type="math/tex">A=\lbrace 0,1,a\rbrace </script>，<script type="math/tex">B=\lbrace -1,a+1,a^2\rbrace </script>. 若 <script type="math/tex">A=B</script>，求实数 <script type="math/tex">a</script> 的值.

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　集合相等与元素归属、重复元素

**公式**

<script type="math/tex; mode=display">
A=B\quad\Longleftrightarrow\quad A\subseteq B\ \text{且}\ B\subseteq A
</script>

**读题与分析**　<script type="math/tex">-1</script> 一定属于 <script type="math/tex">B</script>，所以也必须在 <script type="math/tex">A</script>。利用它与 <script type="math/tex">0,1</script> 都不同直接确定 <script type="math/tex">a</script>，然后把两个集合各自去重后再核对。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　集合相等表示两个集合的元素完全相同，与顺序无关. 我们从集合 <script type="math/tex">B</script> 中已知的 <script type="math/tex">-1</script> 入手，确定 <script type="math/tex">a</script>.

因为 <script type="math/tex">A=B</script>，所以 <script type="math/tex">-1\in A</script>. 而 <script type="math/tex">0\ne-1</script>，<script type="math/tex">1\ne-1</script>，故

<script type="math/tex; mode=display">
a=-1.
</script>

这只给出了必要条件，还需验证充分性. 把 <script type="math/tex">a=-1</script> 代入，得

<script type="math/tex; mode=display">
A=\lbrace 0,1,-1\rbrace ,\qquad B=\lbrace -1,0,1\rbrace .
</script>

由集合的无序性，两者元素相同，所以 <script type="math/tex">A=B</script> 成立.

因此 <script type="math/tex">a=-1</script>.

</details>

##### 练习1 边界不一定属于集合

<mark class="hl-condition">简单 · 理解概念</mark>

求 <script type="math/tex">S=(0,2)</script> 的一个上界、上确界和最大值（若存在）。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**读题与分析**

2是否是集合中的元素？

</details>

<details class="math-callout" data-kind="solution">
<summary>答案与解析</summary>

3、2都是上界，最小上界为2。最大值不存在，因为2不在S，任何 <script type="math/tex">s\lt 2</script> 还会被

<script type="math/tex; mode=display">
\frac{s+2}2
</script>

超过。

**把关键一步写出来。** 证明「最小」需要排除所有 <script type="math/tex">M\lt 2</script>。若 <script type="math/tex">M\le0</script>，集合里取 <script type="math/tex">1\gt M</script>；若 <script type="math/tex">0\lt M\lt 2</script>，取中点

<script type="math/tex; mode=display">
\frac{M+2}{2}
</script>

它仍在集合内且超过 <script type="math/tex">M</script>。所以只有 <script type="math/tex">2</script> 及更大的数可作上界。

</details>

##### 概念综合例题 · 中等：上确界、最大值与缺失极限点各说什么

*自编概念衔接题；难度为学习建议。*

设 <script type="math/tex">S=[0,1)\cup\lbrace 2\rbrace </script>，<script type="math/tex">a_n=1-\dfrac1n</script>（<script type="math/tex">n\ge1</script>）。求 <script type="math/tex">S</script> 的上确界、下确界、最大值与最小值。判断数列各项是否都属于 <script type="math/tex">S</script>，并比较 <script type="math/tex">\lim\limits_{n\to\infty}a_n</script> 与这些界值。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点和公式**

**上下界和确界。** 上确界要验证上界性以及可从集合内逼近。

<script type="math/tex; mode=display">
x\le s\quad(x\in A),\qquad\forall\varepsilon\gt 0\ \exists x\in A:\ x\gt s-\varepsilon
</script>

**读题与分析思路**

1. 先列候选界，再用反例或逼近序列论证它不能改小。是否能取到是另一条检查。

2. 先列全部候选位置，并检查边界或端点是否也能取值。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解析</summary>

sup S=2且2属于S，所以最大值2；inf S=0且0属于S，所以最小值0。
a_n从0开始，始终在[0,1)，趋1，但1不在S。这说明集合即使已有最大最小值，仍可能漏掉其中数列的极限点，不一定是闭集。
上确界记录整体最小上界，并不自动等于某条数列的极限。这个例子有两个不同现象：孤立的最大点2，以及被删去的聚点1。

</details>

##### 加练 1 · 给一个能把边界逼近的数

设 <script type="math/tex">S=\lbrace 2-\dfrac{1}{n}:n\ge1\rbrace </script>。证明 <script type="math/tex">\sup S=2</script>，并判断是否有最大值。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**读题与分析**

上界要验证所有项，最小性要排除任意更小候选。

</details>

<details class="math-callout" data-kind="solution">
<summary>完整解析</summary>

对所有 <script type="math/tex">n</script> 有

<script type="math/tex; mode=display">
2-\frac{1}{n}\lt 2
</script>

所以 <script type="math/tex">2</script> 是上界。

任给 <script type="math/tex">M\lt 2</script>，取正整数

<script type="math/tex; mode=display">
n\gt \frac{1}{2-M}
</script>

则 <script type="math/tex">2-\dfrac{1}{n}\gt M</script>。

故 <script type="math/tex">M</script> 无法当上界。每项都小于 <script type="math/tex">2</script>，而下一项严格大于它，所以最大值不存在。

</details>

### 页末短注｜词、符号与小例子

#### 现在要懂

**字母代表什么数。** 本书用 <script type="math/tex">\mathbb N</script> 表示含 <script type="math/tex">0</script> 的自然数，用 <script type="math/tex">\mathbb N^\ast </script> 表示从 <script type="math/tex">1</script> 开始的正整数。<script type="math/tex">-\dfrac23</script> 属于有理数集 <script type="math/tex">\mathbb Q</script>，<script type="math/tex">\sqrt2</script> 属于实数集 <script type="math/tex">\mathbb R</script>。

**包含关系与两层括号。** <script type="math/tex">\lbrace 2\rbrace \subseteq\lbrace 1,2\rbrace </script> 表示左边的每个元素也在右边；<script type="math/tex">2\in\lbrace 1,2\rbrace </script> 检查的是一个数。<script type="math/tex">\lbrace 2\rbrace \in\lbrace \lbrace 2\rbrace ,3\rbrace </script> 也成立，此时整个 <script type="math/tex">\lbrace 2\rbrace </script> 就是右边的一个元素。

**真子集的边界。** <script type="math/tex">[1,3]\subseteq[1,3]</script> 成立，而 <script type="math/tex">[1,3]\subsetneq[1,3]</script> 不成立。把右段延到 <script type="math/tex">4</script>，就得到 <script type="math/tex">[1,3]\subsetneq[1,4]</script>。

**“对运算封闭”问结果还在不在原集合。** 正整数里 <script type="math/tex">2+3=5</script> 仍是正整数，所以这一例支持加法封闭。用 <script type="math/tex">2-3=-1</script> 就能否定减法封闭，此时把负整数加进来，正是扩大数系所解决的问题。

**上确界的两条检查。** 对 <script type="math/tex">S=\lbrace 1,1.5,1.75,\ldots\rbrace </script>，先确认 <script type="math/tex">2</script> 大于每一项，再看比 <script type="math/tex">2</script> 小的数能否继续当上界。如 <script type="math/tex">1.9</script> 会被 <script type="math/tex">1.9375</script> 超过。最小的上界可以在集合外。

**<script type="math/tex">\forall</script>、<script type="math/tex">\implies</script> 与 <script type="math/tex">\iff</script> 怎样连着读。** 子集定义读成“每个 <script type="math/tex">x</script>，只要在 <script type="math/tex">A</script> 里，就也在 <script type="math/tex">B</script> 里”。<script type="math/tex">\implies</script> 只沿箭头读，如 <script type="math/tex">x=2</script> 推出 <script type="math/tex">x^2=4</script>。<script type="math/tex">\iff</script> 要两边都能推出，此例须把左边改成 <script type="math/tex">x\in\lbrace -2,2\rbrace </script>。完整的逻辑词表在映射页。

**空集为什么自动通过子集检查。** 检查 <script type="math/tex">\varnothing\subseteq\lbrace 1\rbrace </script>，只需要找“左边有、右边没有”的反例。左边连一个元素都没有，自然找不到反例，所以包含关系成立。原文把这种情况叫“空虚的真”。

**<script type="math/tex">\inf</script> 是最大的下界，和 <script type="math/tex">\sup</script> 的方向相反。** 对 <script type="math/tex">S=(0,2]</script>，<script type="math/tex">-1</script> 与 <script type="math/tex">0</script> 都是下界，但 <script type="math/tex">0</script> 才是最大的下界，所以 <script type="math/tex">\inf S=0</script>。因为 <script type="math/tex">0</script> 没收进 <script type="math/tex">S</script>，它没有最小值；右边的 <script type="math/tex">2</script> 收进去了，可以同时写 <script type="math/tex">\sup S=\max S=2</script>。

**<script type="math/tex">\varepsilon</script> 是先给定的允许距离。** 在上确界为 <script type="math/tex">1</script> 的 <script type="math/tex">[0,1)</script> 中，若给 <script type="math/tex">\varepsilon=0.1</script>，就要找一个大于 <script type="math/tex">0.9</script> 的集合成员，取 <script type="math/tex">0.95</script> 即可。若把距离改成 <script type="math/tex">0.01</script>，可以改找 <script type="math/tex">0.995</script>。每次先看给定的 <script type="math/tex">\varepsilon</script>。

#### 后面再学

**戴德金分割的分界。** 把有理数放在分界值 <script type="math/tex">2</script> 的两边，可把 <script type="math/tex">2</script> 放进左半边作为最后一个元素。用 <script type="math/tex">\sqrt2</script> 作分界，<script type="math/tex">1.4</script> 在左、<script type="math/tex">1.5</script> 在右，分界本身不在 <script type="math/tex">\mathbb Q</script>；两边都可以找到更贴近它的有理数。原书用它说明为什么需要补足数轴，初学先弄懂这个差别。

**稠密与完备。** <script type="math/tex">1.4</script> 与 <script type="math/tex">1.5</script> 之间可取 <script type="math/tex">\dfrac{1.4+1.5}{2}=1.45</script>，两个有理数之间总能这样再取。<script type="math/tex">\sqrt2</script> 可被有理数任意逼近，却没有有理数恰好等于它。完备性讨论的是这个被逼近的位置是否也属于所用数系。

**“分割”里先认左部、右部和边界。** 原书例题允许把分界数放进左部 <script type="math/tex">L</script>。当分界是 <script type="math/tex">2</script> 时，若按校注统一要求 <script type="math/tex">L</script> 没有最大元，就把小于 <script type="math/tex">2</script> 的有理数放进 <script type="math/tex">L</script>，把 <script type="math/tex">2</script> 与比它大的有理数放进右部 <script type="math/tex">R</script>。两种写法都定位到 <script type="math/tex">2</script>；统一约定是为了让每个数只有一种写法。

[下一篇](/notes/engineering-math-journey-02-03/)
