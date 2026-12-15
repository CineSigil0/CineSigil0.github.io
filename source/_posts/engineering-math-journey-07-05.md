---
title: 奇偶、周期与收敛子列
date: 2026-12-14 10:31:00
description: 用模二和有限状态找周期，用严格递增的下标构造子列，并证明实数有界数列存在收敛子列。
categories: [工科数学分析]
tags: [中学数学之旅, 周期数列, 子列, 数列极限]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/nested-subsequence.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 整数项的奇偶与周期判定

### 奇偶是项的性质，奇偶下标指抽取位置

奇数列是每一项都为奇数的整数数列，偶数列是每一项都为偶数的整数数列。偶数项子列则从原数列抽取下标为 <script type="math/tex">2,4,6,\ldots</script> 的项，项值可以是任意实数。判断整数项奇偶时，把等式两边换成模 <script type="math/tex">2</script> 的余数即可。加法、减法、乘法都可以直接用余数运算。

给了通项时，可以因式分解再判断。例如 <script type="math/tex">a_n=n^2+3n+5=n(n+3)+5</script>。<script type="math/tex">n</script> 与 <script type="math/tex">n+3</script> 一奇一偶，乘积总是偶数，故每个 <script type="math/tex">a_n</script> 都为奇数。给了递推时，检查模 <script type="math/tex">2</script> 的初始状态和一步的转移。若递推依赖两项，就要比较连续两个余数。仅有一个余数重复无法确定后面的走向。

### 练习：斐波那契数的偶数项在哪些位置

令 <script type="math/tex">F_0=0</script>、<script type="math/tex">F_1=1</script>，且 <script type="math/tex">F_{n+2}=F_{n+1}+F_n</script>。判断哪些 <script type="math/tex">F_n</script> 为偶数。

<details class="math-callout" data-kind="hint">
<summary>提示 · 追踪连续两个余数</summary>

记录状态 <script type="math/tex">(F_n,F_{n+1})</script> 在模 <script type="math/tex">2</script> 下怎样变化，直到完整状态回到起点。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

模二状态依次为 <script type="math/tex">(0,1)\to(1,1)\to(1,0)\to(0,1)</script>，此后按同样规则重复。当前项为偶数恰在首坐标为零时，因此 <script type="math/tex">F_n</script> 为偶数当且仅当 <script type="math/tex">3\mid n</script>，包括 <script type="math/tex">n=0</script>。

</details>

### 识别周期的起点与最小正周期

若存在正整数 <script type="math/tex">T</script> 和 <script type="math/tex">n_0</script>，使 <script type="math/tex">a_{n+T}=a_n</script> 对所有 <script type="math/tex">n\ge n_0</script> 成立，则从 <script type="math/tex">n_0</script> 开始最终周期。若从第一项就成立，整个数列都按周期重复。选择最小的正周期后，任何其他周期 <script type="math/tex">T^{\prime}</script> 都是它的整数倍。设 <script type="math/tex">T^{\prime}=qT+r</script>，其中 <script type="math/tex">0\le r\lt T</script>。对充分大的 <script type="math/tex">n</script>，有 <script type="math/tex">a_{n+r}=a_{n+qT+r}=a_{n+T^{\prime}}=a_n</script>。若 <script type="math/tex">r\gt0</script>，它就是较小的正周期，与最小性矛盾。

在周期尾部，任意连续 <script type="math/tex">T</script> 项之和相同。窗口向前移动一步，删去 <script type="math/tex">a_n</script>，添入 <script type="math/tex">a_{n+T}</script>，两者相等。计算前 <script type="math/tex">N</script> 项和时，先单独计入周期开始前的有限前缀，再把剩余项数除以 <script type="math/tex">T</script>，分别处理整块和余项。

| 给出的条件 | 可得到的结论 | 仍需核对 |
| --- | --- | --- |
| 通项平移后恒等 | 得到一个周期 | 能否再缩短 |
| 有限状态按确定规则更新 | 此后最终循环 | 状态是否含后续所需的全部信息 |
| 周期尾部求长和 | 按完整周期和余项计算 | 从哪一项开始进入循环 |

对有限状态递推，列出的状态数比可选状态总数多时，必有重复。若下一状态完全由当前状态决定，重复之后的整个尾段都会重复。若还依赖下标，例如按奇偶交替使用不同递推式，就把下标奇偶也存入状态。通项有三角周期时，也要计算每步相位增量。例如 <script type="math/tex">\cos\bigl(\dfrac{n\pi}{3}\bigr)</script> 的相位平移六步正好增加 <script type="math/tex">2\pi</script>，然后再用前几项排除更小的周期。

### 练习：先去掉前缀，再分整周期

设 <script type="math/tex">a_1=9</script>，其后从 <script type="math/tex">a_2</script> 起按照 <script type="math/tex">1,-2,4</script> 循环。求前 <script type="math/tex">101</script> 项的和，并判断整个数列是否从第一项起就周期。

<details class="math-callout" data-kind="hint">
<summary>提示 · 把九单独记账</summary>

从第二项起有一百项。分别算整块和剩余项。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

一百项分成 <script type="math/tex">33</script> 个整块，余下一项 <script type="math/tex">1</script>。每块和为 <script type="math/tex">3</script>，总和为 <script type="math/tex">9+33\cdot3+1=109</script>。由于后续所有项均不同于 <script type="math/tex">9</script>，没有正步长能从第一项开始重复，所以它只有最终周期。

</details>

## 子列、聚点与有界数列的二分证明

### 用严格递增的下标取样

从 <script type="math/tex">a_n</script> 中选择 <script type="math/tex">n_1\lt n_2\lt\cdots</script>，得到子列 <script type="math/tex">a_{n_k}</script>。下标必须一直增大，项值则可以反复相同。若原列趋于 <script type="math/tex">L</script>，任意子列也趋于 <script type="math/tex">L</script>。理由是 <script type="math/tex">n_k\ge k</script>，所以只要 <script type="math/tex">k</script> 已超过原数列的误差门槛，<script type="math/tex">n_k</script> 也超过它。

反过来，一条收敛子列不足以判定原列。若能把所有下标分到有限多个收敛到同一值的子列中，就可取各组门槛中的最大值得到原列极限。最常用的情形是奇、偶两个下标组，先求两组极限，再比较。

![交替数列的偶下标项和奇下标项趋向不同高度](/images/engineering-math/alternating-subsequences.webp)

*在 <script type="math/tex">a_n=(-1)^n+\dfrac1n</script> 中，两组分别趋于 <script type="math/tex">1</script> 和 <script type="math/tex">-1</script>，原数列无法趋近同一个值。*

### Bolzano–Weierstrass 定理：每次保留有无穷多项的半区间

设实数列有界，先把所有项放入一个闭区间 <script type="math/tex">I_0=[a,b]</script>。二分后，至少一个闭半区间含无穷多个下标对应的项。保留这半边，再二分并重复，得到嵌套区间 <script type="math/tex">I_k=[\ell_k,r_k]</script>，长度为 <script type="math/tex">\dfrac{b-a}{2^k}</script>。

左端点非减且有上界，右端点非增且有下界。由实数完备性，两端点列都有极限。由于两端的距离趋于零，它们的极限同为 <script type="math/tex">L</script>。每个 <script type="math/tex">I_k</script> 含无穷多个下标，从中选择 <script type="math/tex">n_k\gt n_{k-1}</script>，就有
<script type="math/tex; mode=display">
\ell_k\le a_{n_k}\le r_k.
</script>
夹逼得到 <script type="math/tex">a_{n_k}\to L</script>。这个构造只保证存在一条收敛子列。以 <script type="math/tex">(-1)^n</script> 为反例，有界不意味着原列收敛。

![保留含无穷多项的半区间，并从中挑出下标递增的项](/images/engineering-math/nested-subsequence.webp)

*图中的点只示意有限个位置。证明里的「无穷多个」数的是下标，所以即便若干点重合，仍可继续选择更靠后的项。*

### 练习：振荡能否同时伴随收敛

设 <script type="math/tex">a_n=\dfrac{(-1)^n}{n}</script>。证明它趋于零，并判断是否单调。

<details class="math-callout" data-kind="hint">
<summary>提示 · 用绝对值比较误差</summary>

把允许误差记作 <script type="math/tex">\varepsilon</script>，问什么样的 <script type="math/tex">N</script> 能让任意 <script type="math/tex">n\gt N</script> 都满足 <script type="math/tex">\lvert a_n\rvert\lt\varepsilon</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

任给 <script type="math/tex">\varepsilon\gt0</script>，取正整数 <script type="math/tex">N\gt\dfrac1{\varepsilon}</script>。当 <script type="math/tex">n\gt N</script>，有 <script type="math/tex">\lvert a_n\rvert=\dfrac1n\lt\varepsilon</script>，故趋于零。前三项 <script type="math/tex">-1,\dfrac12,-\dfrac13</script> 先增后减，所以原列不单调。

</details>

### 用一个门槛同时满足两条误差

若两组误差各自在 <script type="math/tex">n\gt N_1</script> 和 <script type="math/tex">n\gt N_2</script> 时成立，取 <script type="math/tex">N=\max(N_1,N_2)</script> 就可同时使用两条结论。图中要求 <script type="math/tex">\dfrac1n\lt\dfrac14</script> 和 <script type="math/tex">\dfrac2n\lt\dfrac14</script>，可取 <script type="math/tex">N=8</script>，因为正式检查只看 <script type="math/tex">n\gt N</script>。若要证明两项之和趋于零，也可分别控制在 <script type="math/tex">\dfrac{\varepsilon}{2}</script> 以内，再使用不等式 <script type="math/tex">\lvert x+y\rvert\le\lvert x\rvert+\lvert y\rvert</script>。

![两条误差条件取各自门槛中较晚的一个](/images/engineering-math/common-epsilon-threshold.webp)

对指定候选 <script type="math/tex">L</script>，<script type="math/tex">a_n</script> 不趋于 <script type="math/tex">L</script> 表示存在某个固定 <script type="math/tex">\varepsilon_0\gt0</script>，使任取 <script type="math/tex">N</script>，仍能找到一个 <script type="math/tex">n\gt N</script> 满足 <script type="math/tex">\lvert a_n-L\rvert\ge\varepsilon_0</script>。这允许数列反复进入误差带。只要总能在任意靠后的位置找到一次离带，就不能证明它趋于 <script type="math/tex">L</script>。

[上一篇：数列递推、迭代与不动点](/notes/engineering-math-journey-07-04/) · [下一篇：极限预备：定义域、根式化简与不等式估计](/notes/engineering-math-limits-01/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
