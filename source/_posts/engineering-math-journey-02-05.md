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

### 等势、可数无限与有限集

若 <script type="math/tex">A</script> 与 <script type="math/tex">B</script> 之间存在双射，就说它们等势。有限集是否等势，可以比较元素个数。无限集合的真子集也可能和原集合等势，例如 <script type="math/tex">n\mapsto 2n</script> 把 <script type="math/tex">\mathbb N</script> 与非负偶数集一一配对。

这里把能同 <script type="math/tex">\mathbb N</script> 一一配对的集合称作**可数无限**。说一个集合**至多可数**时，允许它是有限的，也允许它是可数无限的。以下需要枚举时，关键是每个元素都能在某个有限步骤遇到，并且可以去掉重复。

### 练习 2.20：整数为何可数？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

从零出发，按绝对值递增，每达到一个新绝对值就依次记录正数和负数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

枚举为 <script type="math/tex">0,1,-1,2,-2,3,-3,\ldots</script>。取 <script type="math/tex">f:\mathbb N\to\mathbb Z</script>，可把这条编号规则写成

<script type="math/tex; mode=display">
f(n)=
\begin{cases}
\dfrac{n+1}{2}, & n\text{ 为奇数},\\[4pt]
-\dfrac n2, & n\text{ 为偶数}.
\end{cases}
</script>

每个正整数 <script type="math/tex">k</script> 的编号为 <script type="math/tex">2k-1</script>，每个负整数 <script type="math/tex">-k</script> 的编号为 <script type="math/tex">2k</script>，零单独由 <script type="math/tex">n=0</script> 对应。编号不同的整数互不相同，且每个整数都出现，因此 <script type="math/tex">f</script> 是双射。

</details>

### 练习 2.21：有理数为何可数？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把正有理数放进分子、分母的二维网格。逐行走会困在第一行，改按分子与分母之和递增的反对角线走。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

把每个正分数写成 <script type="math/tex">\dfrac pq</script>，其中 <script type="math/tex">p,q\in\mathbb N^*</script>。先看 <script type="math/tex">p+q=2</script> 的位置，再看 <script type="math/tex">p+q=3</script>，依次走下去。每条反对角线只含有限多个位置，所以任一给定分数都在有限步内到达。

只记录 <script type="math/tex">\gcd(p,q)=1</script> 的候选，像 <script type="math/tex">\dfrac22</script> 就跳过，因为 <script type="math/tex">\dfrac11</script> 已经表示同一个有理数。最后先放零，再在正有理数的枚举中为每项插入它的相反数，便覆盖了 <script type="math/tex">\mathbb Q</script>。

</details>

![分子和分母组成网格，按反对角线枚举正有理数](/images/engineering-math/rational-enumeration.webp)

同样的思路可处理可数个可数集的并。把第 <script type="math/tex">i</script> 个集合的第 <script type="math/tex">j</script> 项放在第 <script type="math/tex">(i,j)</script> 格，按 <script type="math/tex">i+j</script> 遍历，有空位或重复就略过。这样每个确实位于某一格的元素都有有限的访问次序。

## 构造遗漏项：实数不可数与超越数

### Cantor 对角线法

反设 <script type="math/tex">(0,1)</script> 内的实数能完全列成 <script type="math/tex">r_1,r_2,\ldots</script>。令 <script type="math/tex">d_{nk}</script> 为 <script type="math/tex">r_n</script> 的第 <script type="math/tex">k</script> 位小数。对具有两种写法的小数，统一采用不以无限个 9 结尾的表示，例如取 <script type="math/tex">0.5000\ldots</script>。

为保证新数和第 <script type="math/tex">n</script> 行不同，专门修改新数的第 <script type="math/tex">n</script> 位。令 <script type="math/tex">s=0.c_1c_2c_3\cdots</script>，并规定

<script type="math/tex; mode=display">
c_n=
\begin{cases}
1, & d_{nn}\ne1,\\
2, & d_{nn}=1.
\end{cases}
</script>

![新小数逐位避开每一行的对角数字](/images/engineering-math/cantor-diagonal.webp)

每位只取 1 或 2，故 <script type="math/tex">0\lt s\le\dfrac29\lt1</script>。对每个 <script type="math/tex">n</script>，<script type="math/tex">s</script> 的第 <script type="math/tex">n</script> 位与 <script type="math/tex">r_n</script> 的第 <script type="math/tex">n</script> 位不同，所以 <script type="math/tex">s\ne r_n</script>。新数在 <script type="math/tex">(0,1)</script> 内，却不在假设完整的清单里，反设矛盾。<script type="math/tex">(0,1)</script> 是 <script type="math/tex">\mathbb R</script> 的子集，所以 <script type="math/tex">\mathbb R</script> 也不可数。

<details class="math-callout" data-kind="hint">
<summary>提示：为什么不必比较每个小数的所有位？</summary>

把行号 <script type="math/tex">n</script> 和位号 <script type="math/tex">n</script> 配在一起。针对第 <script type="math/tex">n</script> 行，你只需要指出一个确定不同的位置。

</details>

<details class="math-callout" data-kind="solution">
<summary>检查：稠密能否推出不可数？</summary>

<script type="math/tex">\mathbb Q</script> 给出了反例。任取两个不同的实数，它们之间能找到有理数，所以有理数在数轴上稠密。上一部分已经给出了有理数的枚举。稠密讲的是任意小区间能否找到集合成员，可数性讲的是能否给所有成员编号。

</details>

### 代数数可数，超越数不可数

若实数 <script type="math/tex">\alpha</script> 是某个非零整系数多项式的根，就叫代数数。每个有理数 <script type="math/tex">\dfrac pq</script> 都是 <script type="math/tex">qx-p=0</script> 的根，<script type="math/tex">\sqrt2</script> 也是代数数，因为它满足 <script type="math/tex">x^2-2=0</script>。实数中其余的数称为超越数。

为了给代数数编号，先给多项式编号。固定次数 <script type="math/tex">n</script> 和高度 <script type="math/tex">h=|a_n|+\cdots+|a_0|</script>，每个整系数都只能从 <script type="math/tex">-h</script> 到 <script type="math/tex">h</script> 中取值。因此这组多项式有限。按 <script type="math/tex">n+h</script> 枚举这些有限组，就能遍历所有非零整系数多项式。次数为 <script type="math/tex">n</script> 的多项式至多有 <script type="math/tex">n</script> 个实根，故所有代数数合起来仍至多可数。它包含无限多个有理数，所以是可数无限的。

如果超越数也至多可数，代数数与超越数合起来就至多可数，这和 <script type="math/tex">\mathbb R</script> 不可数矛盾。这个证明给出了超越数的规模。<script type="math/tex">e</script> 和 <script type="math/tex">\pi</script> 是超越数的具体实例，证明它们各自超越需要更强的结论。

[上一篇：映射与逻辑用语](/notes/engineering-math-journey-02-04/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
