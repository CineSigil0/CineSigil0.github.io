---
title: 势与对角线法
date: 2026-12-03 11:05:00
description: 用双射比较无限集合，枚举整数与有理数，用 Cantor 对角线法证明实数不可数并理解超越数为何存在。
categories: [工科数学分析]
tags: [中学数学之旅, 集合, 可数性]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/cantor-diagonal.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 用双射比较集合：可数集与枚举

### 2.4 势与对角线法 \*

有限集的大小用元素个数度量. 比较两个有限集合，只需数一数谁的元素多. 无限集没有元素个数可言，但 Cantor 发现，无限集之间仍有大小之分，有的无限集更大，有的无限集较小. 区分的工具是**势**，把双射当作配对的标准，两个集合能一一配对就视为等势. 本节用对角线法证明实数集比自然数集更大，并由此引出超越数的存在性.

#### 2.4.1 可数集

> **定义 2.13（可数集）**　若集合 <script type="math/tex">A</script> 与自然数集 <script type="math/tex">\mathbb N</script> 之间存在双射，则称 <script type="math/tex">A</script> 是**可数集**. 等价地说，<script type="math/tex">A</script> 可数当且仅当它的元素可以排成一个无穷序列
>
> <script type="math/tex; mode=display">
> a_1,a_2,a_3,\ldots
> </script>
>
> 使得每个元素恰好出现一次.

有限集也可视为可数集（序列在某项后停止）. 按此定义，<script type="math/tex">\mathbb N</script> 本身可数. 下面看两个不那么平凡的可数集.

##### 例题 2.20（整数集可数）

整数集 <script type="math/tex">\mathbb Z</script> 是可数集.

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　可数集与一一对应

**公式**

<script type="math/tex; mode=display">
0,1,-1,2,-2,3,-3,\ldots
</script>

**读题与分析**　从零起，按绝对值递增，每次列出一对正负整数。证明任给整数都在有限步骤后出现、每个整数只出现一次，就完成与自然数的配对。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开证明</summary>

**证明**　把整数按如下顺序排列：

<script type="math/tex; mode=display">
0,1,-1,2,-2,3,-3,\ldots
</script>

第 1 项是 <script type="math/tex">0</script>，第 <script type="math/tex">2n</script> 项是 <script type="math/tex">n</script>，第 <script type="math/tex">2n+1</script> 项是 <script type="math/tex">-n</script>（<script type="math/tex">n\ge1</script>）. 每个整数恰好出现一次，这给出了 <script type="math/tex">\mathbb N^+</script> 到 <script type="math/tex">\mathbb Z</script> 的双射，故 <script type="math/tex">\mathbb Z</script> 可数. □

</details>

##### 例题 2.21（有理数集可数）

有理数集 <script type="math/tex">\mathbb Q</script> 是可数集.

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　有理数的枚举、既约分数去重

**公式**

<script type="math/tex; mode=display">
q=\frac ab,\qquad a\in\mathbb Z,\ b\in\mathbb N^\ast ,\ \gcd(|a|,b)=1
</script>

**读题与分析**　用 <script type="math/tex">|a|+b</script> 把有理数分层，每层只有有限多个候选。每个有理数都在某一有限层出现，用既约分数和正分母确保不重复。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开证明</summary>

**证明**　每个正有理数可写成既约分数 <script type="math/tex">\dfrac pq</script>，其中 <script type="math/tex">p,q\in\mathbb N^+</script>. 把所有正有理数排成一张二维表，第 <script type="math/tex">p</script> 行第 <script type="math/tex">q</script> 列放置 <script type="math/tex">\dfrac pq</script>：

沿反对角线 <script type="math/tex">p+q=2,3,4,\ldots</script> 依次扫描，先取 <script type="math/tex">\dfrac11</script>，再取 <script type="math/tex">\dfrac12,\dfrac21</script>，再取 <script type="math/tex">\dfrac31,\dfrac22,\dfrac13</script>，依此类推. 扫描中跳过非既约分数，如 <script type="math/tex">\dfrac22</script>，每个正有理数恰好被取到一次. 这样得到正有理数集 <script type="math/tex">\mathbb Q^+</script> 的一个排列.

负有理数与正有理数一一对应（<script type="math/tex">q\mapsto -q</script>），把正、负有理数交替插入并补上 <script type="math/tex">0</script>，得到 <script type="math/tex">\mathbb Q</script> 的一个排列. 故 <script type="math/tex">\mathbb Q</script> 可数. □

</details>

![正有理数的反对角线](/images/engineering-math/rational-enumeration.webp)

**图 2.12**　正有理数 <script type="math/tex">\dfrac pq</script> 排成二维表，沿反对角线 <script type="math/tex">p+q=\text{常数}</script> 依次扫描.

可数集的并仍可数，只要参与合并的可数集本身可枚举.

> **定理 2.6（可数集的可数并）**　若 <script type="math/tex">A_1,A_2,A_3,\ldots</script> 是一列可数集，则 <script type="math/tex">\bigcup\limits_{k=1}^{\infty} A_k</script> 也是可数集.

**证明**　把每个 <script type="math/tex">A_k</script> 的元素排成序列 <script type="math/tex">a_{k,1},a_{k,2},a_{k,3},\ldots</script>，再像正有理数那样沿反对角线扫描二维表 <script type="math/tex">\lbrace a_{k,j}\rbrace </script>，跳过重复元素. 每个元素都会被扫到，合并后的集合可排成序列，故可数. □

## 构造遗漏项：实数不可数与超越数

#### 2.4.2 Cantor 对角线法

有理数在数轴上稠密，任意两个实数之间都有有理数. 稠密似乎意味着元素很多，但 <script type="math/tex">\mathbb Q</script> 仍可数. Cantor 用对角线法证明实数集 <script type="math/tex">\mathbb R</script> 不可数.

> **定理 2.7（实数集不可数）**　开区间 <script type="math/tex">(0,1)</script> 不可数，因而 <script type="math/tex">\mathbb R</script> 不可数.

**证明**　反证. 假设 <script type="math/tex">(0,1)</script> 可数，则其元素可排成序列 <script type="math/tex">r_1,r_2,r_3,\ldots</script>. 把每个 <script type="math/tex">r_n</script> 写成十进制小数（统一用不结尾全 9 的表示，避免 <script type="math/tex">0.4999\cdots=0.5000\ldots</script> 的歧义）：

<script type="math/tex; mode=display">
\begin{aligned}
r_1&=0.d_{11}d_{12}d_{13}\cdots\\
r_2&=0.d_{21}d_{22}d_{23}\cdots\\
r_3&=0.d_{31}d_{32}d_{33}\cdots\\[-2pt]
&\ \vdots
\end{aligned}
</script>

其中 <script type="math/tex">d_{nk}</script> 是 <script type="math/tex">r_n</script> 的第 <script type="math/tex">k</script> 位小数.

构造一个新数 <script type="math/tex">s=0.c_1c_2c_3\cdots</script>，其第 <script type="math/tex">n</script> 位 <script type="math/tex">c_n</script> 取与 <script type="math/tex">d_{nn}</script> 不同的值. 为避开歧义，规定

<script type="math/tex; mode=display">
c_n=
\begin{cases}
1,&d_{nn}\ne1,\\
2,&d_{nn}=1.
\end{cases}
</script>

这样 <script type="math/tex">c_n\in\lbrace 1,2\rbrace </script>，不取 <script type="math/tex">9</script>，小数 <script type="math/tex">s</script> 不以全 <script type="math/tex">9</script> 结尾，表示唯一.

![Cantor对角线构造](/images/engineering-math/cantor-diagonal.webp)

**图 2.13**　对角线构造：新数 <script type="math/tex">s</script> 的第 <script type="math/tex">n</script> 位 <script type="math/tex">c_n</script> 与 <script type="math/tex">r_n</script> 的第 <script type="math/tex">n</script> 位 <script type="math/tex">d_{nn}</script> 不同（圈出），故 <script type="math/tex">s</script> 与每个 <script type="math/tex">r_n</script> 都在某一位上相异.

对每个 <script type="math/tex">n</script>，<script type="math/tex">s</script> 的第 <script type="math/tex">n</script> 位 <script type="math/tex">c_n\ne d_{nn}</script>，而 <script type="math/tex">r_n</script> 的第 <script type="math/tex">n</script> 位是 <script type="math/tex">d_{nn}</script>，故 <script type="math/tex">s\ne r_n</script>. 序列 <script type="math/tex">r_1,r_2,r_3,\ldots</script> 中没有任何一项等于 <script type="math/tex">s</script>.

但 <script type="math/tex">s\in(0,1)</script>，因为 <script type="math/tex">s=0.c_1c_2c_3\cdots</script> 且每位取 <script type="math/tex">1</script> 或 <script type="math/tex">2</script>，有

<script type="math/tex; mode=display">
0\lt s\le0.222\cdots=\frac29\lt 1.
</script>

于是 <script type="math/tex">s</script> 属于 <script type="math/tex">(0,1)</script> 却不在序列中，与序列穷尽 <script type="math/tex">(0,1)</script> 的假设矛盾.

故 <script type="math/tex">(0,1)</script> 不可数. 而 <script type="math/tex">(0,1)\subset\mathbb R</script>，若 <script type="math/tex">\mathbb R</script> 可数则其子集 <script type="math/tex">(0,1)</script> 亦可数，矛盾，故 <script type="math/tex">\mathbb R</script> 不可数. □

对角线法的机制是，给定任意一个枚举，都能构造出一个不在其中的元素，只要沿对角线逐位取反. 枚举者无论怎样调整顺序，对角线数总能逃逸. 这把 <script type="math/tex">\mathbb R</script> 比 <script type="math/tex">\mathbb N</script> 更大这一断言从直觉提升为定理.

有理数集 <script type="math/tex">\mathbb Q</script> 在数轴上稠密，却可数；实数集 <script type="math/tex">\mathbb R</script> 不可数. 稠密与不可数是两个独立的性质，前者描述元素在局部如何分布，后者描述集合整体的规模.

#### 2.4.3 代数数与超越数

> **定义 2.14（代数数与超越数）**　若实数 <script type="math/tex">\alpha</script> 是某个整系数多项式方程
>
> <script type="math/tex; mode=display">
> a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0=0
> \qquad(a_n\ne0,\ a_i\in\mathbb Z)
> </script>
>
> 的根，则称 <script type="math/tex">\alpha</script> 为**代数数**. 不是代数数的实数称为**超越数**.

每个有理数 <script type="math/tex">\dfrac pq</script> 都是代数数，因为它是 <script type="math/tex">qx-p=0</script> 的根. <script type="math/tex">\sqrt2</script> 也是代数数，它是 <script type="math/tex">x^2-2=0</script> 的根.

> **定理 2.8（代数数可数）**　所有代数数构成的集合是可数集.

**证明**　整系数多项式 <script type="math/tex">a_nx^n+\cdots+a_0</script> 由系数序列 <script type="math/tex">(a_n,\ldots,a_0)</script> 决定. 固定次数 <script type="math/tex">n</script> 与高度 <script type="math/tex">h=|a_n|+\cdots+|a_0|</script>，满足 <script type="math/tex">h</script> 的多项式只有有限个. 按 <script type="math/tex">n</script>、<script type="math/tex">h</script> 从小到大排列，所有整系数多项式可排成序列，故多项式集合可数.

每个多项式只有有限个根，即次数为 <script type="math/tex">n</script> 的多项式至多 <script type="math/tex">n</script> 个实根. 可数个有限集的并仍可数（由定理 2.6），故代数数集合可数. □

> **定理 2.9（超越数的存在性）**　超越数存在，且超越数集合不可数.

**证明**　实数集 <script type="math/tex">\mathbb R</script> 不可数，代数数集合可数. 若超越数也可数，则 <script type="math/tex">\mathbb R=\text{代数数}\cup\text{超越数}</script> 是两个可数集的并，仍可数，与 <script type="math/tex">\mathbb R</script> 不可数矛盾. 故超越数集合不可数，超越数存在. □

这个论证是非构造性的，它证明了超越数极多，却没有指出任何一个具体的超越数. 具体判定一个数是否超越，往往极其困难. 以下两个结论在此只作陈述，不给证明.

> **定理 2.10（<script type="math/tex">e</script> 与 <script type="math/tex">\pi</script> 的超越性）**　自然对数的底 <script type="math/tex">e</script> 和圆周率 <script type="math/tex">\pi</script> 都是超越数.

Hermite 于 1873 年证明了 <script type="math/tex">e</script> 的超越性，Lindemann 于 1882 年证明了 <script type="math/tex">\pi</script> 的超越性. Lindemann 的结果同时解决了古希腊三大几何难题之一的“化圆为方”问题，即尺规作图无法作出与给定圆等积的正方形，因为 <script type="math/tex">\sqrt\pi</script> 是超越数，而尺规可作的数都是代数数.

### 页末短注｜词、符号与小例子

#### 现在要懂

**势与一一配对。** 两个集合能让元素一对一且无遗漏地配起来，就说它们等势。正整数和正偶数可以按 <script type="math/tex">n\mapsto2n</script> 配起来：<script type="math/tex">1</script> 配 <script type="math/tex">2</script>，<script type="math/tex">2</script> 配 <script type="math/tex">4</script>，依次继续。

**“既约”和 <script type="math/tex">\gcd</script> 是找不重复的分数写法。** <script type="math/tex">\gcd(2,4)=2</script>，说明 <script type="math/tex">2,4</script> 有大于 <script type="math/tex">1</script> 的公因数，<script type="math/tex">\dfrac24</script> 要约为 <script type="math/tex">\dfrac12</script>。因为 <script type="math/tex">\gcd(1,2)=1</script>，<script type="math/tex">\dfrac12</script> 已既约。规定分母为正还可以排除 <script type="math/tex">\dfrac{-1}{-2}</script> 这种重复写法。

**<script type="math/tex">\mathbb N^+</script> 与 <script type="math/tex">\mathbb N^\ast </script> 在本章都从 <script type="math/tex">1</script> 开始。** 例如从 <script type="math/tex">1</script> 给整数清单编号，第 <script type="math/tex">1</script> 项是 <script type="math/tex">0</script>。若习惯从 <script type="math/tex">0</script> 编号，可整体把编号减 <script type="math/tex">1</script>；元素的排列和“一次不漏”的要求都一样。

#### 后面再学

**可数时怎样列清单。** <script type="math/tex">\mathbb Z</script> 可排成 <script type="math/tex">0,1,-1,2,-2,\ldots</script>。有理数可按分子绝对值加正分母分层，再用既约形式去重，避免把 <script type="math/tex">\dfrac12</script> 与 <script type="math/tex">\dfrac24</script> 算成两个元素。

**对角线拿的是哪一位。** 先写三行示意 <script type="math/tex">0.123\ldots</script>、<script type="math/tex">0.244\ldots</script>、<script type="math/tex">0.371\ldots</script>；取第一行第一位、第二行第二位、第三行第三位，即 <script type="math/tex">1,4,1</script>。新数的这三位分别改成与之不同的数，就能确认新数至少和这三行各不同一位。

**无穷小数的两种写法。** <script type="math/tex">0.4999\ldots=0.5</script>。做对角线构造时统一选择末尾不全为 <script type="math/tex">9</script> 的写法；新数只用 <script type="math/tex">1,2</script> 作改变后的数字，可避免因同一个数有两种小数表示而误判。不可数的完整证明可等熟悉集合后回看。

**代数数和超越数属于拓展。** “代数数”是某个非零整系数多项式的根，例如 <script type="math/tex">\sqrt2</script> 满足 <script type="math/tex">x^2-2=0</script>。构造反例时不允许用恒等于零的多项式。<script type="math/tex">\pi</script>、<script type="math/tex">e</script> 属于超越数是更深的结论，读到此处先会区分定义。

**为什么计数时能把多项式分层。** 先限制次数和各整系数的绝对值。例如次数至多 <script type="math/tex">1</script>、系数只许是 <script type="math/tex">-1,0,1</script> 时，<script type="math/tex">ax+b</script> 只有有限种。逐层放开限制，就可以按顺序列出所有整系数多项式，每一个非零多项式又只有有限多个根。

**大并集 <script type="math/tex">\bigcup</script> 的上下标告诉你要合并多少个集合。** 若 <script type="math/tex">A_1=\lbrace 1,2\rbrace </script>、<script type="math/tex">A_2=\lbrace 2,3\rbrace </script>，<script type="math/tex">\bigcup\limits_{k=1}^2 A_k=\lbrace 1,2,3\rbrace </script>。上标是 <script type="math/tex">\infty</script> 时一路合并所有集合。二维表中 <script type="math/tex">a_{2,3}</script> 指第 <script type="math/tex">2</script> 个集合列出的第 <script type="math/tex">3</script> 项，用反对角线扫表可避免只顾第一行。

**“可数”和“有限”分清术语的两种习惯。** <script type="math/tex">\lbrace 1,2\rbrace </script> 只有两项，无法与全部正整数一一配对，但可以列完。有的写法把这样的有限集也归入“至多可数”，有的把“可数”只用于能列成无穷清单的集合。读定理时看作者具体采用哪一种。

**“非构造性证明”能确认存在，未必报出名字。** 若 <script type="math/tex">3</script> 个球只放进 <script type="math/tex">2</script> 个盒子，能证明有一盒至少放 <script type="math/tex">2</script> 个。手上没有摆放记录时，仍不确定是哪一盒。正文先比较可数与不可数来确认有超越数，给出某个具体数的证明是下一层任务。

[下一篇](/notes/engineering-math-journey-03-01/)
