---
title: 数学归纳法
date: 2026-12-10 10:31:00
description: 用起始步骤和递推证明处理无限多个命题，掌握求和、连乘和数列的不同表示。
categories: [工科数学分析]
tags: [中学数学之旅, 数学归纳法, 数列, 求和]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/rice-chessboard.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 起始、递推与归纳证明

棋盘第一格放一粒米，此后每一格放前一格的两倍。第 <script type="math/tex">n</script> 格有 <script type="math/tex">2^{n-1}</script> 粒，但要表达前 <script type="math/tex">n</script> 格的总量，就要处理从 <script type="math/tex">1</script> 到 <script type="math/tex">n</script> 的一段数据。归纳法适合证明关于每个整数 <script type="math/tex">n</script> 都成立的结论。

![棋盘上的米粒按格成倍增加](/images/engineering-math/rice-chessboard.webp)

先确定起点 <script type="math/tex">n_0</script>。证明 <script type="math/tex">P(n_0)</script> 后，任取整数 <script type="math/tex">k\ge n_0</script>，暂时接受 <script type="math/tex">P(k)</script>，再由它推出 <script type="math/tex">P(k+1)</script>。这样递推链从起点覆盖所有后续整数。若只有递推而没有起点，无法保证链上出现一个真的命题。若递推一次跨两格，例如 <script type="math/tex">P(k)\Rightarrow P(k+2)</script>，通常便要分别证明相邻的两个初始命题。

<details class="math-callout" data-kind="hint">
<summary>提示·写清新的一项是什么</summary>

设前 <script type="math/tex">n</script> 个正奇数之和为 <script type="math/tex">n^2</script>。写出 <script type="math/tex">n=k+1</script> 时左边与 <script type="math/tex">n=k</script> 时左边的差，只处理刚刚多出的那项。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开奇数和的归纳证明</summary>

当 <script type="math/tex">n=1</script> 时，第一项为 <script type="math/tex">1=1^2</script>。假设前 <script type="math/tex">k</script> 个正奇数之和为 <script type="math/tex">k^2</script>。第 <script type="math/tex">k+1</script> 个奇数为 <script type="math/tex">2k+1</script>，所以新的和为 <script type="math/tex">k^2+(2k+1)=(k+1)^2</script>。这证明所有正整数 <script type="math/tex">n</script> 都满足

<script type="math/tex; mode=display">
\sum_{j=1}^{n}(2j-1)=n^2.
</script>

</details>

### 假设可以覆盖所有缺格位置

边长为 <script type="math/tex">2^n</script> 的正方形棋盘去掉任意一格，能否用每块覆盖三个小格的 L 形骨牌铺满？当 <script type="math/tex">n=1</script> 时，剩下三格本身就能由一块铺满。假设边长为 <script type="math/tex">2^k</script> 时，无论缺格在哪都可以铺。

![每次递推把一个缺格棋盘拆成四个更小的缺格棋盘](/images/engineering-math/missing-square-induction.webp)

处理边长为 <script type="math/tex">2^{k+1}</script> 的棋盘时，把它分成四个同样大的象限。原缺格在其中一个象限。用一块 L 形骨牌覆盖其他三个象限各自靠中心的一格。这样四个象限各有一个无需再铺的位置，可以分别使用归纳假设。覆盖了任意缺格位置这一点，保证递推可以应用四次。

强归纳法允许在证明 <script type="math/tex">P(k+1)</script> 时使用从 <script type="math/tex">P(n_0)</script> 到 <script type="math/tex">P(k)</script> 的全部结论。当递推会用到多个较早下标，或拆出的规模大小不同，这种写法更直接。它与通常的归纳法依赖同一条从自然数起点向前推进的逻辑。

## 求和、连乘与数列的三种表示

### 识别指标、上下限和实际项数

<script type="math/tex">\sum_{k=m}^{n}a_k</script> 表示依次把 <script type="math/tex">a_m</script> 到 <script type="math/tex">a_n</script> 相加。<script type="math/tex">\prod_{k=m}^{n}a_k</script> 则把它们相乘。当 <script type="math/tex">m\le n</script> 时，项数为 <script type="math/tex">n-m+1</script>。指标 <script type="math/tex">k</script> 只是内部编号，改名不改变结果。平移下标时，通项和两个边界必须一起换。例如令 <script type="math/tex">j=k-1</script>，

<script type="math/tex; mode=display">
\sum_{k=1}^{n}a_k=\sum_{j=0}^{n-1}a_{j+1}.
</script>

求和允许逐项拆分，提取与指标无关的常数。连乘允许逐项把两个相同范围的积合并，但一般不能把每项中的加法这样拆开。空和约定为 <script type="math/tex">0</script>，空积约定为 <script type="math/tex">1</script>，从而递推或分段写到空范围时仍能使用同样的公式。

<details class="math-callout" data-kind="hint">
<summary>提示·展开头尾，观察中间如何消去</summary>

分别处理 <script type="math/tex">\sum_{k=1}^{n}\dfrac1{k(k+1)}</script> 与 <script type="math/tex">\prod_{k=1}^{n}\dfrac{k+1}{k}</script>。前者把一个分式拆成相邻两项的差，后者看相邻因子的分子与分母。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开裂项与连乘练习</summary>

<script type="math/tex">\dfrac1{k(k+1)}=\dfrac1k-\dfrac1{k+1}</script>。相邻两项相消后，和只剩 <script type="math/tex">1-\dfrac1{n+1}</script>。在连乘中，除了最前面的分母 <script type="math/tex">1</script> 与最后的分子 <script type="math/tex">n+1</script>，其他正整数都在分子和分母各出现一次，因此乘积为 <script type="math/tex">n+1</script>。

</details>

### 通项、递推与部分和描述的是同一个对象

| 表示方式 | 给出的数据 | 读取方法 |
| --- | --- | --- |
| 通项公式 | 下标和项之间的关系 | 给定 <script type="math/tex">n</script> 就直接计算 <script type="math/tex">a_n</script> |
| 递推关系 | 起始项与相邻项之间的规则 | 从初值逐步生成后续项 |
| 部分和 | 从第一项累计到第 <script type="math/tex">n</script> 项的和 <script type="math/tex">S_n</script> | 相邻部分和作差得到单项 |

棋盘每一格的米粒个数可写成 <script type="math/tex">a_n=2^{n-1}</script>，也可用 <script type="math/tex">a_1=1</script>、<script type="math/tex">a_{n+1}=2a_n</script> 递推。前 <script type="math/tex">n</script> 格的和为 <script type="math/tex">S_n=2^n-1</script>。这可以把原和乘 <script type="math/tex">2</script> 后再减去原和，中间各项抵消，只留下最高次幂与常数项。若约定 <script type="math/tex">S_0=0</script>，则对所有 <script type="math/tex">n\ge1</script> 都有 <script type="math/tex">a_n=S_n-S_{n-1}</script>。如果题目没有给出 <script type="math/tex">S_0</script>，第一项仍可单独从 <script type="math/tex">a_1=S_1</script> 取出。

[上一篇：正弦型函数与反三角函数](/notes/engineering-math-journey-06-06/) · [下一篇：等差数列、等比数列与差比求和](/notes/engineering-math-journey-07-02/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
