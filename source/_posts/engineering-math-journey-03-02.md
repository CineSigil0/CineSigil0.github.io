---
title: 奇偶性
date: 2026-12-04 10:31:00
description: 用函数等式识别奇偶与周期，用割线、导数和詹森不等式理解凹凸性。
categories: [工科数学分析]
tags: [中学数学之旅, 函数, 奇偶性, 周期性, 凸性]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/function-parity.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 对称与周期：用等式读图像

### 判奇偶先核对定义域

只有定义域关于零对称，才能对每个 <script type="math/tex">x</script> 同时比较 <script type="math/tex">f(x)</script> 与 <script type="math/tex">f(-x)</script>。偶函数满足 <script type="math/tex">f(-x)=f(x)</script>，图像关于纵轴对称。奇函数满足 <script type="math/tex">f(-x)=-f(x)</script>，图像关于原点对称。若奇函数在零点有定义，则 <script type="math/tex">f(0)=0</script>。

![偶函数关于纵轴对称，奇函数关于原点对称](/images/engineering-math/function-parity.webp)

任一在对称定义域上的函数，都能唯一写成偶部加奇部。对原式及反向输入各写一遍，加起来分离偶部，减开来分离奇部。

<script type="math/tex; mode=display">
\begin{aligned}
f_{\mathrm{ev}}(x)&=\dfrac{f(x)+f(-x)}2,\\
f_{\mathrm{od}}(x)&=\dfrac{f(x)-f(-x)}2.
\end{aligned}
</script>

分别代入 <script type="math/tex">-x</script> 可直接核对两部分的奇偶性，再把它们相加便还原 <script type="math/tex">f(x)</script>。若已有一个偶部和一个奇部，它们必须满足这两个式子，因此分解唯一。对 <script type="math/tex">e^x</script> 应用该式，得到 <script type="math/tex">\cosh x=\dfrac{e^x+e^{-x}}2</script> 和 <script type="math/tex">\sinh x=\dfrac{e^x-e^{-x}}2</script>。

在共同的对称定义域上，两个同奇偶的函数相乘得到偶函数，奇乘偶得到奇函数。做商时还要排除分母为零的位置。复合前须检查内层取值在外层定义域内。若内层为奇函数、外层为偶函数，复合通常用 <script type="math/tex">g(-u)=g(u)</script> 直接证明为偶。

<details class="math-callout" data-kind="hint">
<summary>提示：对数函数的奇偶性</summary>

判定 <script type="math/tex">\log_a(\sqrt{x^2+1}+x)</script> 时，同时写出 <script type="math/tex">x</script> 与 <script type="math/tex">-x</script> 的真数，观察两者的乘积。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开对数与复合函数的例题</summary>

由于 <script type="math/tex">\sqrt{x^2+1}\gt|x|</script>，两个真数都大于零。它们的乘积为 <script type="math/tex">1</script>，所以对数值互为相反数。这个函数对所有实数有定义，且为奇函数，其中 <script type="math/tex">a\gt0</script>、<script type="math/tex">a\ne1</script>。

<script type="math/tex">h(x)=\dfrac{2^{|x|}-1}{2^{|x|}+1}\cos x</script> 为偶函数，因为绝对值与余弦都在 <script type="math/tex">x\mapsto-x</script> 时保持不变。再看 <script type="math/tex">g(u)=\ln\dfrac{1+u^2}{1-u^2}</script> 与 <script type="math/tex">h(x)=x^3\cos x</script>，外层在 <script type="math/tex">(-1,1)</script> 上为偶函数，内层为奇函数。实际定义域由 <script type="math/tex">|h(x)|\lt1</script> 决定，关于零对称，故复合为偶函数。

若定义在 <script type="math/tex">\mathbb R\setminus\lbrace 0\rbrace </script> 上的偶函数在 <script type="math/tex">x\gt0</script> 时取 <script type="math/tex">f(x)=x+\dfrac1x-2</script>，求 <script type="math/tex">f(x)=3</script> 时先解正半轴。由 <script type="math/tex">x^2-5x+1=0</script> 得到两个正根 <script type="math/tex">\dfrac{5\pm\sqrt{21}}2</script>，再补入它们的相反数。

</details>

### 平移对称与周期

若 <script type="math/tex">f(a+t)=f(a-t)</script>，图像以 <script type="math/tex">x=a</script> 为对称轴。若 <script type="math/tex">f(a+t)+f(a-t)=2b</script>，图像关于点 <script type="math/tex">(a,b)</script> 中心对称。先作关于 <script type="math/tex">x=a</script> 的反射，再作关于 <script type="math/tex">x=b</script> 的反射，输入的净变化为 <script type="math/tex">2(b-a)</script>。若两次反射都令函数值变号，两次符号变化正好抵消。

例如 <script type="math/tex">f(x-1)</script> 偶且 <script type="math/tex">f(x+1)</script> 奇时，原图像分别关于 <script type="math/tex">x=-1</script> 作镜像和关于 <script type="math/tex">(1,0)</script> 作中心反射。合成得到 <script type="math/tex">f(x+4)=-f(x)</script>，再平移一次得 <script type="math/tex">f(x+8)=f(x)</script>。这能证明 <script type="math/tex">8</script> 是周期。若要求最小正周期，还要排除更小的正候选。

![周期函数的图像在横向平移后重合](/images/engineering-math/function-period.webp)

### 和函数的周期与最小正周期

周期 <script type="math/tex">T\gt0</script> 要让定义域在平移下保持，并使 <script type="math/tex">f(x+T)=f(x)</script>。若两个函数存在公共周期，那么在共同定义域上，它们的和、差、积也具有这个周期。商还要排除分母为零的点。公共周期只是候选，合并后可能出现更短的周期。

![两种不可公度的周期在叠加图上的表现](/images/engineering-math/function-incommensurate.webp)

<details class="math-callout" data-kind="hint">
<summary>提示：用能保留的图像特征排除更短周期</summary>

周期平移必须保留全部最小值位置，也必须把跳跃点移到跳跃点。用这些位置先约束候选周期，再逐个代入。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开例题 3.19–3.22</summary>

- <script type="math/tex">|\sin x|+\cos(2x)</script> 两项共享周期 <script type="math/tex">\pi</script>。令 <script type="math/tex">u=|\sin x|</script>，和化为 <script type="math/tex">1+u-2u^2=(1-u)(1+2u)</script>。它恰在 <script type="math/tex">x=\dfrac\pi2+k\pi</script> 取最小值零，这些点相距 <script type="math/tex">\pi</script>，所以最小正周期是 <script type="math/tex">\pi</script>。
- <script type="math/tex">\sin(3x)+\cos(\dfrac52x)</script> 的两个角频率不同。若平移 <script type="math/tex">T</script> 后和不变，利用不同频率的正余弦线性无关，可分别要求 <script type="math/tex">3T\in2\pi\mathbb Z</script> 与 <script type="math/tex">\dfrac52T\in2\pi\mathbb Z</script>。最小正解是 <script type="math/tex">T=4\pi</script>。
- <script type="math/tex">\lbrace 2x\rbrace -\sin(\pi x)</script> 的跳跃点恰为 <script type="math/tex">\dfrac{k}{2}</script>。周期必为半整数，这时小数部分项已经不变，余下再要求 <script type="math/tex">\sin(\pi x)</script> 不变。因此最小正周期为 <script type="math/tex">2</script>。
- 若非常值函数满足 <script type="math/tex">f(a+b)+f(a-b)=2f(a)f(b)</script>，且 <script type="math/tex">f(1)=\dfrac12</script>，取 <script type="math/tex">b=0</script> 得 <script type="math/tex">f(0)=1</script>。对整数取 <script type="math/tex">b=1</script>，得到递推 <script type="math/tex">f(n+1)=f(n)-f(n-1)</script>，初值重复回到 <script type="math/tex">(1,\dfrac12)</script> 的步长为 6。因 <script type="math/tex">2024\equiv2\pmod 6</script>，所以 <script type="math/tex">f(2024)=f(2)=-\dfrac12</script>。

</details>

![小数部分的跳跃与正弦项的连续振荡](/images/engineering-math/function-fractional-part.webp)

周期函数的原函数还可能带来累积漂移。若 <script type="math/tex">f</script> 连续且以 <script type="math/tex">T</script> 为周期，令 <script type="math/tex">F(x)=\int_0^x f(t)\thinspace dt</script>，则 <script type="math/tex">F(x+T)-F(x)=\int_0^T f(t)\thinspace dt</script>。每周期积分为零时，<script type="math/tex">F</script> 也以 <script type="math/tex">T</script> 为周期。一般情况下，减去平均值对应的线性项 <script type="math/tex">\left(\dfrac1T\int_0^T f(t)\thinspace dt\right)x</script>，就留下一个周期函数。若给定 <script type="math/tex">F(x+T)=F(x)+C</script>，同样可减去 <script type="math/tex">\dfrac CT x</script> 去掉漂移。

## 凹凸与詹森不等式：比较弦、斜率与平均值

### 下凸看弦的位置

设 <script type="math/tex">x_1,x_2</script> 在同一区间 <script type="math/tex">I</script> 中，<script type="math/tex">t\in[0,1]</script>。下凸时，两点间的弦在图像上方，对应

<script type="math/tex; mode=display">
\begin{aligned}
f\bigl((1-t)x_1+tx_2\bigr)
\le{}&(1-t)f(x_1)\\
&+tf(x_2).
\end{aligned}
</script>

上凸时不等号反向。若 <script type="math/tex">x_1\ne x_2</script>、<script type="math/tex">0\lt t\lt1</script> 时总取严格不等号，就是严格凹凸。取 <script type="math/tex">t=\dfrac12</script> 可得到中点不等式。区间条件保证两点的加权平均也在定义域里。

![下凸曲线上的割线斜率逐步增大](/images/engineering-math/convex-secant.webp)

![用弦上的加权点读出下凸不等式](/images/engineering-math/convex-chord.webp)

对 <script type="math/tex">x_1\lt x_2\lt x_3</script>，下凸条件等价于相邻割线斜率前者不大于后者。可导时，可检查 <script type="math/tex">f^{\prime}</script> 是否单调不减。二阶可导时，<script type="math/tex">f^{\prime\prime}\ge0</script> 推出下凸，<script type="math/tex">f^{\prime\prime}\le0</script> 推出上凸。若要证明拐点，须检查候选点两侧凹凸性是否改变。仅由 <script type="math/tex">f^{\prime\prime}(x_0)=0</script> 不能推出拐点。

![下凸曲线上切线斜率沿横轴递增](/images/engineering-math/convex-tangent.webp)

<details class="math-callout" data-kind="solution">
<summary>展开例题 3.23：从二阶导数判断拐点</summary>

<script type="math/tex">f(x)=x^3-6x^2+5x+1</script> 满足 <script type="math/tex">f^{\prime\prime}(x)=6(x-2)</script>。左侧为负，故 <script type="math/tex">(-\infty,2)</script> 上凸，右侧为正，故 <script type="math/tex">(2,+\infty)</script> 下凸。又 <script type="math/tex">f(2)=-5</script>，拐点为 <script type="math/tex">(2,-5)</script>。对比 <script type="math/tex">x^4</script>，它在 <script type="math/tex">0</script> 处二阶导数也是零，但两侧仍都下凸。

</details>

### 把二点比较推广到加权平均

对下凸函数，取 <script type="math/tex">w_i\ge0</script> 且 <script type="math/tex">\sum_i w_i=1</script>，则詹森不等式给出

<script type="math/tex; mode=display">
f\left(\sum_{i=1}^n w_i x_i\right)
\le \sum_{i=1}^n w_i f(x_i).
</script>

证明可从两点情形归纳。若 <script type="math/tex">w_n\ne1</script>，将前 <script type="math/tex">n-1</script> 项先按除以 <script type="math/tex">1-w_n</script> 后的权重合成一个点，对它与 <script type="math/tex">x_n</script> 使用二点不等式，再用归纳假设处理合成点。若 <script type="math/tex">w_n=1</script>，两边相等。严格下凸且各权重为正时，等号要求所有 <script type="math/tex">x_i</script> 相同。上凸函数的不等号反向。

<details class="math-callout" data-kind="hint">
<summary>提示：均值不等式和三角形最大值</summary>

算术平均数和几何平均数之间可用 <script type="math/tex">\ln</script> 联系。三角形的三个内角平均为 <script type="math/tex">\dfrac\pi3</script>，先检验 <script type="math/tex">\sin x</script> 在 <script type="math/tex">(0,\pi)</script> 上的凹凸方向。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开例题 3.24–3.25</summary>

<script type="math/tex">\ln^{\prime\prime}x=-\dfrac1{x^2}\lt0</script>，向上凸。对正数 <script type="math/tex">x_1,\ldots,x_n</script> 使用等权詹森，再取指数，得到

<script type="math/tex; mode=display">
\sqrt[n]{x_1x_2\cdots x_n}
\le \dfrac{x_1+x_2+\cdots+x_n}{n}.
</script>

全相等时取等号。类似地，<script type="math/tex">\sin^{\prime\prime}x=-\sin x\lt0</script> 对 <script type="math/tex">0\lt x\lt\pi</script> 成立。三角形内角 <script type="math/tex">A+B+C=\pi</script>，因此

<script type="math/tex; mode=display">
\sin A+\sin B+\sin C
\le 3\sin\dfrac\pi3=\dfrac{3\sqrt3}2.
</script>

最大值在等边三角形处达到。

</details>

![固定乘积时，比较不同分配下的和](/images/engineering-math/fixed-product.webp)

应用不等式前先写可行范围，再检查等号点能否取到。例如给定 <script type="math/tex">xy=P\gt0</script> 且 <script type="math/tex">x,y\gt0</script>，则 <script type="math/tex">x+y\ge 2\sqrt P</script>，在 <script type="math/tex">x=y=\sqrt P</script> 时取等号。判断某点附近的高低用极值，比较整个定义域才涉及最值。函数有界也可能始终达不到上下界。作图遇到竖直或水平渐近线，用相应方向上的极限核对。

[上一篇：函数的概念](/notes/engineering-math-journey-03-01/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
