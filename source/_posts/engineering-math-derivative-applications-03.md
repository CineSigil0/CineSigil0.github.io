---
title: 洛必达法则：适用条件与七类未定式
date: 2026-12-24 13:51:00
description: 比较函数之比和导数之比，逐项检查洛必达法则的条件，用幂指式与变上限积分练习主项消去。
categories: [工科数学分析]
tags: [导数的应用, 洛必达法则, 未定式]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/lhopital-ratio.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

当 <script type="math/tex">x\to+\infty</script> 时，分子 <script type="math/tex">x+\sin x</script> 和分母 <script type="math/tex">x</script> 都趋于正无穷。分别求导得到 <script type="math/tex">1+\cos x</script>，它在 <script type="math/tex">0</script> 与 <script type="math/tex">2</script> 之间来回振荡。原来的商也会一直这样振荡吗？

![原函数之比的振幅衰减，导数之比的振幅保持不变](/images/engineering-math/lhopital-ratio.webp)

*图 1　绿色实线表示原来的商，虚线是 <script type="math/tex">1\pm\frac1x</script>。橙线表示导数之比。两条曲线有相同的振荡中心，振幅却有不同的变化规律。*

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把分子拆成两部分，估计原式与 <script type="math/tex">1</script> 的距离。再把分子换成 <script type="math/tex">x+x\sin x</script>，看估计还能否成立。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

对 <script type="math/tex">x\gt 0</script>，

<script type="math/tex; mode=display">\left|\dfrac{x+\sin x}{x}-1\right|\le\dfrac1x.</script>

上界趋于零，所以原商趋于 <script type="math/tex">1</script>。把加号换成减号，原商仍趋于 <script type="math/tex">1</script>，导数之比 <script type="math/tex">1-\cos x</script> 仍然振荡。

若改成 <script type="math/tex">x+x\sin x</script>，约分得到 <script type="math/tex">1+\sin x</script>。取 <script type="math/tex">x_n=2n\pi+\frac\pi2</script> 和 <script type="math/tex">y_n=2n\pi+\frac{3\pi}2</script>，两列都趋于正无穷，函数值分别恒为 <script type="math/tex">2</script> 和 <script type="math/tex">0</script>，此时原商没有极限。

</details>

## 洛必达法则的条件与两种商型极限

### 先检查在哪一侧求极限

从同一侧向目标靠近。在足够小的单侧去心邻域内，要求 <script type="math/tex">f,g</script> 都可导，且 <script type="math/tex">g^{\prime}(x)\ne0</script>。目标在无穷远时，相应地检查足够远的那段区间。

接着核对下面两种情况之一。

| 情形 | 对原函数的要求 |
| --- | --- |
| 零比零 | <script type="math/tex">f(x)\to0</script> 且 <script type="math/tex">g(x)\to0</script> |
| 分母无界增长 | <script type="math/tex">\lvert g(x)\rvert\to+\infty</script> |

在这些条件下，若导数之比有极限 <script type="math/tex">L</script>，其中 <script type="math/tex">L</script> 可以是有限实数、<script type="math/tex">+\infty</script> 或 <script type="math/tex">-\infty</script>，就有

<script type="math/tex; mode=display">\dfrac{f^{\prime}(x)}{g^{\prime}(x)}\to L\ \Rightarrow\ \dfrac{f(x)}{g(x)}\to L.</script>

第二行包含通常的无穷比无穷型。采用这一版本时，可以暂时不知道分子的极限。若要得到双侧极限，需分别处理左右两侧，核对结果相同。

**箭头的方向很重要。** 开头的振荡例子说明，导数比没有极限时，这条法则无法给出判断。此时仍可通过分拆、夹逼或选取两列输入研究原商。

### 零比零只告诉我们什么

在 <script type="math/tex">x\to0</script> 时，<script type="math/tex">\frac xx</script> 与 <script type="math/tex">\frac{x^2}x</script> 都是 <script type="math/tex">\frac00</script> 型。去掉零点，前者恒为 <script type="math/tex">1</script>，后者等于 <script type="math/tex">x</script>，极限为零。若改成 <script type="math/tex">\frac x{x^2}</script>，从右边靠近时趋于正无穷，从左边靠近时趋于负无穷。

这里 <script type="math/tex">\frac00</script> 只记录两部分的趋向。决定结果的是它们趋近零的相对速度。例如对第二个式子分别求导，得到 <script type="math/tex">\frac{2x}1\to0</script>，与约分的结果一致。

**条件自检。** 求 <script type="math/tex">\lim_{x\to0}\frac{1+x}{2+x}</script>。直接代入和分别求导会得到什么？哪一个可以采用？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先看原分母趋向哪里，再判断上表是否有一行适用。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

连续性给出极限 <script type="math/tex">\frac12</script>。若分别求导，导数之比恒为 <script type="math/tex">1</script>。原分母趋于 <script type="math/tex">2</script>，不满足表中的任一条件，所以不能用导数比来确定这个极限。

</details>

### 零比零的证明，为什么能把端点补成零

以 <script type="math/tex">x\to a^+</script> 为例。已知 <script type="math/tex">f(x),g(x)</script> 都趋于零，导数之比趋于 <script type="math/tex">L</script>。怎样用[柯西中值定理](/notes/engineering-math-derivative-applications-01/)把两种商联系起来？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

去心极限与端点原来的取值无关。把两个函数在 <script type="math/tex">a</script> 处都补为零，再看端点增量。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

补定 <script type="math/tex">f(a)=g(a)=0</script> 后，两函数在 <script type="math/tex">[a,x]</script> 连续、内部可导。若 <script type="math/tex">g(x)=0</script>，罗尔定理会给出某个内点使 <script type="math/tex">g^{\prime}=0</script>，与条件矛盾。

由柯西中值定理，有 <script type="math/tex">a\lt \xi_x\lt x</script>，使

<script type="math/tex; mode=display">\dfrac{f(x)}{g(x)}=\dfrac{f^{\prime}(\xi_x)}{g^{\prime}(\xi_x)}.</script>

左边在 <script type="math/tex">x</script> 处取值，右边在 <script type="math/tex">\xi_x</script> 处取值。当 <script type="math/tex">x\to a^+</script> 时，<script type="math/tex">\xi_x</script> 也从右侧趋于 <script type="math/tex">a</script>，所以右边趋于 <script type="math/tex">L</script>。

左极限把区间换成 <script type="math/tex">[x,a]</script>。若 <script type="math/tex">x\to\pm\infty</script>，可令 <script type="math/tex">t=\frac1x</script>，分别转为 <script type="math/tex">t\to0^+</script> 或 <script type="math/tex">t\to0^-</script>。复合求导引入的公因子 <script type="math/tex">-\frac1{t^2}</script> 在导数比中约去。

</details>

### 分母趋于无穷时，固定一个有限的比较点

无穷远处没有可代入的端点值。此时如何让中值定理给出的增量比变回原来的商？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先把比较点 <script type="math/tex">c</script> 选在导数比已足够接近 <script type="math/tex">L</script> 的区间里，固定以后再让 <script type="math/tex">x</script> 向目标移动。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

先设 <script type="math/tex">L</script> 有限。任给 <script type="math/tex">\varepsilon\gt 0</script>，在目标一侧取一段区间，使导数比与 <script type="math/tex">L</script> 的距离小于 <script type="math/tex">\varepsilon</script>。在其中固定 <script type="math/tex">c</script>，再取比 <script type="math/tex">c</script> 更靠近目标的 <script type="math/tex">x</script>。

由于 <script type="math/tex">g^{\prime}</script> 处处非零，罗尔定理保证 <script type="math/tex">g(x)\ne g(c)</script>。令 <script type="math/tex">Q(x)=\frac{f(x)-f(c)}{g(x)-g(c)}</script>，柯西中值定理给出 <script type="math/tex">|Q(x)-L|\lt \varepsilon</script>。

将原商拆开，

<script type="math/tex; mode=display">\begin{aligned}\dfrac{f(x)}{g(x)}&=Q(x)\left(1-\dfrac{g(c)}{g(x)}\right)\\&\quad+\dfrac{f(c)}{g(x)}.\end{aligned}</script>

这里 <script type="math/tex">Q(x)</script> 有界，而 <script type="math/tex">|g(x)|\to+\infty</script>，所以原商与 <script type="math/tex">Q(x)</script> 之差趋于零。原商最终与 <script type="math/tex">L</script> 相距小于 <script type="math/tex">2\varepsilon</script>，由任意性得证。

若 <script type="math/tex">L=+\infty</script>，任取 <script type="math/tex">M\gt 0</script>，先让导数比大于 <script type="math/tex">2(M+1)</script>，则增量比也超过这个数。再让括号内的因子大于 <script type="math/tex">\frac12</script>，末项绝对值小于 <script type="math/tex">1</script>，原商就大于 <script type="math/tex">M</script>。若 <script type="math/tex">L=-\infty</script>，对 <script type="math/tex">-f</script> 用同样的论证即可。

</details>

## 从七类未定式到主项消去

### 怎样把剩下五类变成商

遇到乘积、差或变指数幂，先检查定义域，再做等价的代数变形。表中的符号描述极限形态。

| 形态 | 第一步 |
| --- | --- |
| <script type="math/tex">\frac00</script> | 查两者是否都趋零 |
| <script type="math/tex">\frac{\infty}{\infty}</script> | 查分母的增长和导数 |
| <script type="math/tex">0\cdot\infty</script> | 把一个因子移到分母取倒数 |
| <script type="math/tex">\infty-\infty</script> | 通分、取共轭或提取主项 |
| <script type="math/tex">1^\infty</script> | 取对数，保留底数与 1 的差 |
| <script type="math/tex">0^0</script> | 从正底数一侧研究对数 |
| <script type="math/tex">\infty^0</script> | 比较指数衰减与对数增长 |

每次想再次求导，都要把**当前**的分子、分母重新放回条件表。若能约分或直接代入，就先算完。对于多次相消的式子，[泰勒展开](/notes/engineering-math-derivative-applications-02/)往往能直接指明要保留的项。

### 零乘无穷与无穷相减

设 <script type="math/tex">\mu\gt 0</script>，计算 <script type="math/tex">\lim_{x\to0^+}x^\mu\ln x</script>。再求 <script type="math/tex">x\to+\infty</script> 时 <script type="math/tex">\sqrt{x^2+x}-x</script> 的极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

第一题把趋于零的幂移到分母。第二题先乘以共轭式，观察最高次项。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一题写成 <script type="math/tex">\frac{\ln x}{x^{-\mu}}</script>。分母趋于正无穷，导数 <script type="math/tex">-\mu x^{-\mu-1}</script> 在正半轴非零，导数比为

<script type="math/tex; mode=display">\dfrac{\frac1x}{-\mu x^{-\mu-1}}=-\dfrac{x^\mu}{\mu}\to0.</script>

所以原乘积趋于零。

第二题取共轭后，分子只剩 <script type="math/tex">x</script>。因为 <script type="math/tex">x\gt 0</script>，上下同除以 <script type="math/tex">x</script> 得

<script type="math/tex; mode=display">\begin{gathered}\sqrt{x^2+x}-x\\=\dfrac{x}{\sqrt{x^2+x}+x}\\=\dfrac1{\sqrt{1+\frac1x}+1}\to\dfrac12.\end{gathered}</script>

两个无穷大量的差已经转成可以直接取极限的商。

</details>

### 三类幂指式要先求对数

对最终为正的底数 <script type="math/tex">u</script>，写 <script type="math/tex">w=v\ln u</script>，则 <script type="math/tex">u^v=e^w</script>。求完 <script type="math/tex">w</script> 的极限后，还要取指数还原。若题目问的是 <script type="math/tex">u^v-1</script> 的大小，且 <script type="math/tex">w\to0</script>，还要保留首个非零项。

<script type="math/tex; mode=display">u^v-1=w\cdot\dfrac{e^w-1}w.</script>

第二个因子在 <script type="math/tex">w=0</script> 处可连续补为 <script type="math/tex">1</script>。因此在 <script type="math/tex">w</script> 非零的地方，差与 <script type="math/tex">w</script> 的比趋于 <script type="math/tex">1</script>。

**零的零次幂型。** 求 <script type="math/tex">x\to0^+</script> 时 <script type="math/tex">x^x</script> 的极限，并给出 <script type="math/tex">x^x-1</script> 的主项。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

取对数化为 <script type="math/tex">x\ln x</script>。求极限值和求差的主项，最后一步各是什么？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

对数为 <script type="math/tex">\frac{\ln x}{\frac1x}</script>。分母趋于正无穷且导数不为零，导数比是 <script type="math/tex">-x\to0</script>。所以 <script type="math/tex">x^x\to e^0=1</script>。再用 <script type="math/tex">e^w-1\sim w</script>，得到 <script type="math/tex">x^x-1\sim x\ln x</script>。由于 <script type="math/tex">x\ln x\lt 0</script>，函数从下方接近 <script type="math/tex">1</script>。

</details>

**一的无穷次幂型。** 求 <script type="math/tex">\lim_{n\to\infty}(1+\frac1n)^n</script>。怎样合法地用到导数？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

引入正实变量 <script type="math/tex">x</script>，先研究连续变量的极限，再让 <script type="math/tex">x</script> 只取正整数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">t=\frac1x</script>。当 <script type="math/tex">x\to+\infty</script> 时，对数为 <script type="math/tex">\frac{\ln(1+t)}t</script>，其中 <script type="math/tex">t\to0^+</script>。这是零比零型，分母导数为 <script type="math/tex">1</script>，导数比 <script type="math/tex">\frac1{1+t}</script> 趋于 <script type="math/tex">1</script>。取指数得 <script type="math/tex">e</script>。沿正整数子列仍有同一极限，整个过程没有对离散的 <script type="math/tex">n</script> 求导。

</details>

**无穷的零次幂型。** 当 <script type="math/tex">x\to+\infty</script> 时，先求 <script type="math/tex">x^{\frac1x}</script> 的极限。再研究 <script type="math/tex">x(x^{\frac1x}-1)</script> 与 <script type="math/tex">\ln x</script> 的差。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

令 <script type="math/tex">w=\frac{\ln x}x</script>。只知道两个量等价，还不能断定它们的差趋于零。再估计 <script type="math/tex">xw^2</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由分母趋于正无穷且导数比 <script type="math/tex">\frac1x\to0</script>，得 <script type="math/tex">w\to0</script>。所以 <script type="math/tex">x^{\frac1x}\to1</script>，且 <script type="math/tex">x(x^{\frac1x}-1)\sim\ln x</script>。

展开 <script type="math/tex">e^w=1+w+O(w^2)</script>，扣除首项后得

<script type="math/tex; mode=display">\begin{gathered}x(x^{\frac1x}-1)-\ln x\\=O\left(\dfrac{(\ln x)^2}x\right).\end{gathered}</script>

最后的商分母趋于正无穷，导数比为 <script type="math/tex">\frac{2\ln x}x=2w\to0</script>。因此差也趋于零。

</details>

### 一次求导后，约分就能结束

求 <script type="math/tex">\lim_{x\to0}\frac{\ln(1+x)-x}{x^2}</script>。能把 <script type="math/tex">\ln(1+x)</script> 直接换成等价的 <script type="math/tex">x</script> 吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分子恰好消掉一次项。先检查分母导数在哪些点非零，再把新分子通分。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在 <script type="math/tex">|x|\lt \frac12</script> 内有 <script type="math/tex">1+x\gt 0</script>。分子分母都趋于零，且在去心邻域可导，分母导数 <script type="math/tex">2x</script> 非零。导数比化为

<script type="math/tex; mode=display">\begin{gathered}\dfrac{\frac1{1+x}-1}{2x}\\=-\dfrac1{2(1+x)}\to-\dfrac12.\end{gathered}</script>

左右极限一致，故原极限为 <script type="math/tex">-\frac12</script>。这里 <script type="math/tex">\ln(1+x)\sim x</script> 只控制一次项。直接换掉会抹去真正决定答案的二次项 <script type="math/tex">-\frac{x^2}2</script>。

</details>

### 变上限积分，先扣除线性增长再找对数项

当 <script type="math/tex">x\gt 1</script> 时，记

<script type="math/tex; mode=display">\begin{aligned}B(t)&=\ln\left(1+\dfrac2t\right)-\dfrac2t+\dfrac2{t^2},\\A(x)&=\int_1^x t^3B(t)\thinspace\mathrm dt.\end{aligned}</script>

先求 <script type="math/tex">\lim_{x\to+\infty}\frac{A(x)}x</script>。再确定常数 <script type="math/tex">a</script>，使下式有有限极限，并求出这个极限。

<script type="math/tex; mode=display">\lim_{x\to+\infty}\dfrac{A(x)-ax}{\ln x}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把 <script type="math/tex">A(x)</script> 看作一段累积量。求导后，<script type="math/tex">B(x)</script> 的前两项已经抵消。乘回 <script type="math/tex">x^3</script>，哪一项会变成常数，哪一项积分后才会产生对数？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**第一步，求线性增长的系数。** 被积函数连续，由微积分基本定理有 <script type="math/tex">A^{\prime}(x)=x^3B(x)</script>。把 <script type="math/tex">\ln(1+u)</script> 展开到四次，令 <script type="math/tex">u=\frac2x</script>，前两项与括号中的修正项抵消，

<script type="math/tex; mode=display">\begin{gathered}B(x)=\dfrac8{3x^3}-\dfrac4{x^4}\\{}+O(x^{-5}),\\A^{\prime}(x)=\dfrac83-\dfrac4x\\{}+O(x^{-2}).\end{gathered}</script>

所以 <script type="math/tex">A^{\prime}</script> 最终有正的下界，<script type="math/tex">A(x)\to+\infty</script>。分母 <script type="math/tex">x</script> 趋于正无穷，导数为 <script type="math/tex">1</script>，洛必达法则给出 <script type="math/tex">\frac{A(x)}x\to\frac83</script>。

**第二步，确定唯一可能的 <script type="math/tex">a</script>。** 把待求的商拆成

<script type="math/tex; mode=display">\begin{gathered}\dfrac{A(x)-ax}{\ln x}\\=\left(\dfrac{A(x)}x-a\right)\dfrac{x}{\ln x}.\end{gathered}</script>

若 <script type="math/tex">a\ne\frac83</script>，括号趋于非零常数，另一因子趋于正无穷。因此只能选 <script type="math/tex">a=\frac83</script>。

**第三步，保留对数修正。** 对 <script type="math/tex">A^{\prime}</script> 的展开从一个充分大的固定点积到 <script type="math/tex">x</script>。余项由常数倍的 <script type="math/tex">\frac1{t^2}</script> 控制，累积后仍有界。故

<script type="math/tex; mode=display">\begin{gathered}A(x)-\dfrac83x\\=-4\ln x+O(1).\end{gathered}</script>

除以 <script type="math/tex">\ln x</script>，所求极限为 <script type="math/tex">-4</script>。

**验算。** 新分子趋于负无穷，分母趋于正无穷且导数 <script type="math/tex">\frac1x</script> 非零。再次使用洛必达法则，导数之比为 <script type="math/tex">x(A^{\prime}(x)-\frac83)\to-4</script>，结果一致。

</details>

第一问只看 <script type="math/tex">A^{\prime}</script> 的常数项，第二问把常数项扣掉后，原来趋于零的 <script type="math/tex">-\frac4x</script> 就成了关键。做这类题时，先在草稿上写出最后要除以什么，再决定展开到哪一项。

[上一篇：泰勒公式：展开阶数与余项估计](/notes/engineering-math-derivative-applications-02/) · [下一篇：函数图像：极值、凹凸与渐近线](/notes/engineering-math-derivative-applications-04/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
