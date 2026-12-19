---
title: 极限与连续自测：递推、补点与相消
date: 2026-12-19 10:30:00
description: 把许多小量加起来再乘以项数，结果还会趋于零吗？从反例、调和级数部分和的面积估计出发，练习判断收敛速度与相消后的首项。
categories: [工科数学分析]
tags: [极限与连续, 递推数列, 可去间断, 无穷小]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/limit-harmonic-rectangles.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 小量求和、递推总量与对数界

把 <script type="math/tex">n</script> 个越来越小的数相加，再把结果放大 <script type="math/tex">n</script> 倍，最后还剩多少？先写下你准备怎样控制最大的那一项，再看第一题的两个问法能否用同一个估计回答。

### 一次估计能管住多少项

已知 <script type="math/tex">\lim_{t\to0}\dfrac{r(t)}{t}=0</script>。令

<script type="math/tex; mode=display">S_n=\sum_{k=1}^{n}r\left(\dfrac{k}{n^2}\right).</script>

证明 <script type="math/tex">S_n\to0</script>。进一步，<script type="math/tex">nS_n</script> 一定趋于零吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先找所有自变量的共同上界，再把 <script type="math/tex">|r(t)|</script> 与 <script type="math/tex">\varepsilon t</script> 比较。第二问可以试试平方函数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

给定 <script type="math/tex">\varepsilon\gt 0</script>，由条件可选 <script type="math/tex">\delta\gt 0</script>，使 <script type="math/tex">0\lt t\lt \delta</script> 时有 <script type="math/tex">|r(t)|\lt \varepsilon t</script>。取 <script type="math/tex">n</script> 足够大，使 <script type="math/tex">\dfrac1n\lt \delta</script>。从第一项到最后一项，<script type="math/tex">\dfrac{k}{n^2}</script> 都落在这个区间内。

<script type="math/tex; mode=display">\begin{aligned}|S_n|&\lt \dfrac{\varepsilon}{n^2}\sum_{k=1}^n k\\&=\varepsilon\dfrac{n+1}{2n}\le\varepsilon.\end{aligned}</script>

这就证明了第一问。若直接在不等式两边乘 <script type="math/tex">n</script>，右侧也会随 <script type="math/tex">n</script> 增大。检验一下这种放大的实际影响。

取 <script type="math/tex">r(t)=t^2</script>，它满足题设。用平方和公式得

<script type="math/tex; mode=display">\begin{aligned}nS_n&=\dfrac1{n^3}\sum_{k=1}^n k^2\\&=\dfrac{n(n+1)(2n+1)}{6n^3}\\&\longrightarrow\dfrac13.\end{aligned}</script>

因此第二问不能保证。这里每项最多只有 <script type="math/tex">\dfrac{1}{n^2}</script>，求和与外乘却各带来一次放大。

</details>

**改变条件。** 若在零附近还有 <script type="math/tex">|r(t)|\le3|t|^3</script>，第二问的答案怎样变化？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

用最大自变量直接估计各项，看看两次放大后还剩几个 <script type="math/tex">n</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

充分大的 <script type="math/tex">n</script> 下，每项绝对值至多为 <script type="math/tex">\dfrac3{n^3}</script>。于是

<script type="math/tex; mode=display">n|S_n|\le n^2\cdot\dfrac3{n^3}=\dfrac3n\to0.</script>

这次即使按最坏情况估计，三次方也足以抵消两次放大。

</details>

### 两列之间转移的量

从 <script type="math/tex">x_0=y_0=\dfrac12</script> 开始，按下式迭代。证明 <script type="math/tex">x_n\to0</script>。

<script type="math/tex; mode=display">\begin{aligned}x_{n+1}&=\dfrac{x_n}2+x_ny_n,\\y_{n+1}&=y_n-x_ny_n.\end{aligned}</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

第一行多出的 <script type="math/tex">x_ny_n</script> 正好从第二行扣掉。先求和，再查两项能否一直非负。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">s_n=x_n+y_n</script>。初始时 <script type="math/tex">s_0=1</script>，两项都非负。假设第 <script type="math/tex">n</script> 步仍有 <script type="math/tex">x_n,y_n\ge0</script> 且 <script type="math/tex">s_n\le1</script>，就有 <script type="math/tex">x_n\le1</script>。因此 <script type="math/tex">y_{n+1}=y_n(1-x_n)\ge0</script>，第一行也给出 <script type="math/tex">x_{n+1}\ge0</script>。

相加后得到

<script type="math/tex; mode=display">s_{n+1}=s_n-\dfrac{x_n}2\le1.</script>

归纳完成。总量有下界零，又单调不增，必有极限。因此相邻两项的差趋于零，即

<script type="math/tex; mode=display">x_n=2(s_n-s_{n+1})\to0.</script>

最后由 <script type="math/tex">y_n=s_n-x_n</script> 可知第二列也收敛。回看整个证明，只需知道总量收敛，无需求出它的极限值。

</details>

### 调和级数部分和的两个严格界

对哪些正整数 <script type="math/tex">n</script>，下列两个严格不等式同时成立？

<script type="math/tex; mode=display">\ln(n+1)\lt \sum_{k=1}^n\dfrac1k\lt 1+\ln n.</script>

![从一到六的五个单位区间，左端矩形覆盖曲线下的区域，右端矩形落在曲线下方](/images/engineering-math/limit-harmonic-rectangles.webp)

图中每个矩形宽为 <script type="math/tex">1</script>。左图用区间起点的高度，右图用终点的高度。在 <script type="math/tex">[k,k+1]</script> 上，曲线下的面积介于这两个矩形的面积之间。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先验 <script type="math/tex">n=1</script>。还没学积分时，可对 <script type="math/tex">u</script> 和 <script type="math/tex">-u</script> 分别使用 <script type="math/tex">e^u\gt 1+u</script>，其中 <script type="math/tex">u\ne0</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当 <script type="math/tex">n=1</script> 时右边取等号。以下设 <script type="math/tex">n\ge2</script>。对 <script type="math/tex">k\ge1</script>，记 <script type="math/tex">u=\ln(1+\dfrac1k)</script>。由 <script type="math/tex">e^u\gt 1+u</script> 得 <script type="math/tex">u\lt \dfrac1k</script>。再用 <script type="math/tex">e^{-u}\gt 1-u</script> 得 <script type="math/tex">u\gt 1-\dfrac{k}{k+1}</script>。合并为

<script type="math/tex; mode=display">\dfrac1{k+1}\lt \ln\dfrac{k+1}k\lt \dfrac1k.</script>

将中间的量写成 <script type="math/tex">\ln(k+1)-\ln k</script>。把右侧不等式从 <script type="math/tex">k=1</script> 加到 <script type="math/tex">n</script>，对数项只剩 <script type="math/tex">\ln(n+1)</script>，给出所求下界。

把左侧不等式加到 <script type="math/tex">n-1</script>，左边从 <script type="math/tex">\dfrac12</script> 开始，补回首项 <script type="math/tex">1</script> 才得到完整的和。右边相应变成 <script type="math/tex">1+\ln n</script>。因此答案是全部 <script type="math/tex">n\ge2</script>。

严格指数不等式也可以直接验证。函数 <script type="math/tex">e^u-1-u</script> 的导数在零左侧为负，在右侧为正，最小值恰好是零。若用图中的面积证明，只须把中间的对数差写成 <script type="math/tex">\int_k^{k+1}\dfrac1t\thinspace dt</script>。

</details>

### 两个条件辨析

**复合指数。** 对固定的 <script type="math/tex">a\gt 0</script>，求 <script type="math/tex">\lim_{x\to x_0}a^{\sin x}</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先写出指数趋于哪个数，再检查外层在这个数处的连续性。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由正弦连续，<script type="math/tex">\sin x\to\sin x_0</script>。函数 <script type="math/tex">t\mapsto a^t</script> 在 <script type="math/tex">\mathbb R</script> 上连续，所以答案为 <script type="math/tex">a^{\sin x_0}</script>。当 <script type="math/tex">a=1</script> 时也成立，此时函数恒为 <script type="math/tex">1</script>。

</details>

**否定无穷大。** 已知 <script type="math/tex">x\to x_0</script> 时 <script type="math/tex">|f(x)|</script> 不趋于正无穷。下面哪些推断一定成立？

| 条件 | 对乘积的推断 |
| --- | --- |
| A　<script type="math/tex">g\to0</script> | <script type="math/tex">fg\to0</script> |
| B　<script type="math/tex">g</script> 不趋于零 | <script type="math/tex">fg</script> 不趋于零 |
| C　<script type="math/tex">g</script> 在任意小邻域无界 | <script type="math/tex">\lvert fg\rvert\to+\infty</script> |
| D　<script type="math/tex">g</script> 在某邻域有界 | <script type="math/tex">\lvert fg\rvert</script> 不趋于正无穷 |

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

否定定义后，只需在任意小的去心邻域内找到一个使绝对值不超过固定常数的点。其余点可以很大。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

只有 D 成立。存在 <script type="math/tex">M\gt 0</script>，在任意小的去心邻域里都能找到 <script type="math/tex">|f(x)|\le M</script> 的点。若附近还有 <script type="math/tex">|g(x)|\le K</script>，这些点便满足 <script type="math/tex">|f(x)g(x)|\le KM</script>，足以否定乘积的绝对值趋于正无穷。

检验 A，取 <script type="math/tex">x_0=0</script>，在 <script type="math/tex">x\ne0</script> 时令

<script type="math/tex; mode=display">f(x)=\dfrac{\sin\frac1x}x,\;g(x)=x.</script>

沿 <script type="math/tex">x_k=\dfrac1{k\pi}</script> 有 <script type="math/tex">f(x_k)=0</script>，符合题设。但乘积 <script type="math/tex">\sin\left(\dfrac1x\right)</script> 一直振荡。

检验 B 和 C，都可取 <script type="math/tex">f\equiv0</script>。分别配上 <script type="math/tex">g\equiv1</script> 与 <script type="math/tex">g(x)=\dfrac1{x^2}</script>，两次乘积都恒为零。

</details>

## 连续补点、相消阶数与收敛速度

### 1　能从外层的极限还原输入吗

已知 <script type="math/tex">u_n\in[-2,2]</script>。以下四个条件各自能否保证 <script type="math/tex">u_n</script> 收敛？

1. <script type="math/tex">u_n^2</script> 收敛。
2. <script type="math/tex">u_n^2</script> 与 <script type="math/tex">u_n^3</script> 都收敛。
3. <script type="math/tex">\ln\left(3+\dfrac{u_n^3}{4}\right)</script> 收敛。
4. <script type="math/tex">u_n^2\to0</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

平方会丢掉符号，立方却能保留符号。反推时，还需核对极限值能不能代入反函数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一项不能。取 <script type="math/tex">u_n=(-1)^n</script>，平方恒等于 <script type="math/tex">1</script>，原数列有两个不同的子列极限。

第二项能。只用立方收敛就够了，因为立方根在 <script type="math/tex">\mathbb R</script> 上连续。

第三项也能。对数的真数在 <script type="math/tex">[1,5]</script> 内。记对数极限为 <script type="math/tex">L</script>，连续地取指数，再解出立方根，得到

<script type="math/tex; mode=display">\begin{gathered}3+\dfrac{u_n^3}4\to e^L,\\u_n\to\sqrt[3]{4(e^L-3)}.\end{gathered}</script>

第四项能。此时 <script type="math/tex">|u_n|=\sqrt{u_n^2}\to0</script>，任意符号都给出同一极限零。

</details>

### 2　补成连续后再求导

当 <script type="math/tex">x\ne0</script> 且充分接近零时，设

<script type="math/tex; mode=display">f(x)=\dfrac{\sqrt{1+2x}-1-x}{x^2}.</script>

令 <script type="math/tex">f(0)=a</script>。求使函数连续的 <script type="math/tex">a</script> 及此时的 <script type="math/tex">f^{\prime}(0)</script>。若改用其他 <script type="math/tex">a</script>，下式的值会变化吗？

<script type="math/tex; mode=display">\lim_{x\to0}\dfrac{f(x)+\frac12}{x}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把 <script type="math/tex">1+x</script> 看成整体乘共轭。区别在于，求导的差商必须减去实际点值。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

分子乘共轭后是 <script type="math/tex">1+2x-(1+x)^2=-x^2</script>。在去心邻域内约去 <script type="math/tex">x^2</script>，得

<script type="math/tex; mode=display">f(x)=-\dfrac1{\sqrt{1+2x}+1+x}.</script>

左右极限均为 <script type="math/tex">-\dfrac12</script>，故连续要求 <script type="math/tex">a=-\dfrac12</script>。此时右边的光滑表达式在零点也成立。分母在零点的值为 <script type="math/tex">2</script>，导数为 <script type="math/tex">1+1</script>，所以

<script type="math/tex; mode=display">f^{\prime}(0)=\dfrac{1+1}{2^2}=\dfrac12.</script>

题目末尾的极限只取 <script type="math/tex">x\ne0</script> 的值，对所有 <script type="math/tex">a</script> 都等于 <script type="math/tex">\dfrac12</script>。改了点值以后，真正的差商变成 <script type="math/tex">\dfrac{f(x)-a}x</script>，若函数不连续，当然也就不可导。

</details>

**用数字核对。** <script type="math/tex">\dfrac{x^2-1}{x-1}</script> 在 <script type="math/tex">x\ne1</script> 时等于 <script type="math/tex">x+1</script>。代入 <script type="math/tex">0.9</script> 和 <script type="math/tex">1.1</script> 分别得到 <script type="math/tex">1.9</script> 和 <script type="math/tex">2.1</script>。在 <script type="math/tex">1</script> 处填 <script type="math/tex">2</script> 就连续，填 <script type="math/tex">7</script> 仍有间断。两种填法都不改变附近的取值。

### 3　消掉三阶后还剩什么

求实数 <script type="math/tex">a,b,c</script>，使下面的差在 <script type="math/tex">x\to0</script> 时与 <script type="math/tex">x^4</script> 同阶，再求它与 <script type="math/tex">x^4</script> 的比值极限。

<script type="math/tex; mode=display">\begin{gathered}\ln(1+x+x^2)\\{}-(ax+bx^2+cx^3).\end{gathered}</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先乘出 <script type="math/tex">(1-x)(1+x+x^2)</script>。把对数拆开后，含 <script type="math/tex">x^3</script> 的那一项只需展开一次。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在零附近两个因子均为正，因此

<script type="math/tex; mode=display">\begin{gathered}\ln(1+x+x^2)\\=\ln(1-x^3)-\ln(1-x).\end{gathered}</script>

前项为 <script type="math/tex">-x^3+O(x^6)</script>，后项带上负号展开。合并后得到

<script type="math/tex; mode=display">\begin{gathered}x+\dfrac{x^2}2-\dfrac{2x^3}3\\{}+\dfrac{x^4}4+o(x^4).\end{gathered}</script>

只要前三阶中有一项没消去，除以 <script type="math/tex">x^4</script> 后就不会得到有限非零极限。因此唯一选择为

<script type="math/tex; mode=display">a=1,\quad b=\dfrac12,\quad c=-\dfrac23.</script>

第四阶的系数 <script type="math/tex">\dfrac14</script> 非零，正是所求比值极限。

</details>

### 4　递推收敛得有多快

设 <script type="math/tex">u_1\gt 0</script>，<script type="math/tex">u_{n+1}=1-e^{-u_n}</script>。证明 <script type="math/tex">u_n\to0</script>，并求 <script type="math/tex">\lim_{n\to\infty}nu_n</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先确定正性与单调性。若猜想 <script type="math/tex">u_n</script> 与 <script type="math/tex">\dfrac1n</script> 同阶，就看看倒数每步增长多少。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当 <script type="math/tex">u\gt 0</script> 时，<script type="math/tex">0\lt 1-e^{-u}\lt u</script>，所以数列正且递减。其极限 <script type="math/tex">\ell\ge0</script> 满足 <script type="math/tex">\ell=1-e^{-\ell}</script>。若 <script type="math/tex">\ell\gt 0</script>，右侧严格小于左侧，故 <script type="math/tex">\ell=0</script>。

在零附近有

<script type="math/tex; mode=display">1-e^{-u}=u-\dfrac{u^2}2+o(u^2).</script>

由此 <script type="math/tex">u_{n+1}\sim u_n</script>，且 <script type="math/tex">u_n-u_{n+1}\sim\dfrac{u_n^2}2</script>。记 <script type="math/tex">b_n=\dfrac1{u_n}</script>，得到

<script type="math/tex; mode=display">\begin{gathered}b_{n+1}-b_n\\=\dfrac{u_n-u_{n+1}}{u_nu_{n+1}}\to\dfrac12.\end{gathered}</script>

把前 <script type="math/tex">n-1</script> 个增量相加，除以 <script type="math/tex">n</script>。增量的算术平均趋于 <script type="math/tex">\dfrac12</script>，系数 <script type="math/tex">\dfrac{n-1}n\to1</script>，初值项 <script type="math/tex">\dfrac{b_1}n\to0</script>。于是 <script type="math/tex">\dfrac{b_n}n\to\dfrac12</script>，取倒数可得 <script type="math/tex">nu_n\to2</script>。

</details>

### 5　一个小积分与两个倒数

记 <script type="math/tex">A(x)=\int_0^x\ln(1+t^2)\thinspace dt</script>。求

<script type="math/tex; mode=display">\lim_{x\to0}\dfrac1x\left[\dfrac{1+A(x)}{\sin x}-\dfrac1x\right].</script>

![左侧是正弦和直线，右侧放大两条曲线的差，与三次项比较](/images/engineering-math/limit-sine-gap.webp)

左图中两条线在原点附近几乎重合。右图改画 <script type="math/tex">x-\sin x</script>，虚线为 <script type="math/tex">\dfrac{x^3}6</script>。通分以后，小积分还要乘一个 <script type="math/tex">x</script>。它会影响右图所示的三次项吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

用 <script type="math/tex">0\le\ln(1+t^2)\le t^2</script> 估计积分。<script type="math/tex">x\lt 0</script> 时记得积分方向。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

不论从哪一侧趋于零，取绝对值后都有 <script type="math/tex">|A(x)|\le\dfrac{|x|^3}3</script>。通分得到

<script type="math/tex; mode=display">\dfrac{x-\sin x+xA(x)}{x^2\sin x}.</script>

其中 <script type="math/tex">xA(x)=O(x^4)</script>，而

<script type="math/tex; mode=display">x-\sin x=\dfrac{x^3}6+o(x^3).</script>

分母与 <script type="math/tex">x^3</script> 等价，故极限是 <script type="math/tex">\dfrac16</script>。若最初直接用 <script type="math/tex">x</script> 替换减法中的 <script type="math/tex">\sin x</script>，恰好会丢掉决定答案的那一项。

</details>

[上一篇：极限证明方法：误差估计、Stolz 定理与积分换元](/notes/engineering-math-limits-08/) · [下一篇：函数极限进阶：斯特林公式与周期平均](/notes/engineering-math-limits-10/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
