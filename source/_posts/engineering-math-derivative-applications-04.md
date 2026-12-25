---
title: 函数图像：极值、凹凸与渐近线
date: 2026-12-25 11:20:00
description: 从两条水平切线出发，用导数符号表判断极值与拐点，分方向求渐近线，再用图像讨论根数与最优产量。
categories: [工科数学分析]
tags: [导数的应用, 极值, 凹凸性, 渐近线]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/stationary-sign.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

沿着 <script type="math/tex">y=x^3</script> 和 <script type="math/tex">y=x^4</script> 从左往右走。到达原点时，两条切线都变水平了。再往前走一步，哪条曲线刚刚经过最低点？

![三次与四次幂函数在原点的水平切线和导数符号对比](/images/engineering-math/stationary-sign.webp)

*图 1　左图看高度，右图看斜率。右图里一条曲线只碰到横轴，另一条穿过横轴。*

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分别把 <script type="math/tex">-1</script> 和 <script type="math/tex">1</script> 代入 <script type="math/tex">3x^2</script> 与 <script type="math/tex">4x^3</script>，再看从左到右的符号。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

三次函数在零点两侧的斜率都为正。它经过原点后继续上升。四次函数的斜率由负变正，先降后升，原点是最低点。

若只给出 <script type="math/tex">f^{\prime\prime}(0)=0</script>，这两条曲线仍然无法区分。再加上 <script type="math/tex">-x^4</script>，原点还可以是最高点。

</details>

## 用导数符号判断极值、凹凸与拐点

### 驻点、极值点与最值点

若在 <script type="math/tex">x_0</script> 附近总有 <script type="math/tex">f(x)\le f(x_0)</script>，就称 <script type="math/tex">f(x_0)</script> 为局部极大值。把不等号反过来得到局部极小值。把比较范围扩大到题目允许的全部点，才是在找最大值或最小值。

可导且 <script type="math/tex">f^{\prime}(x_0)=0</script> 的点称为驻点。闭区间上的连续函数一定能取到最值。找最值时，除了驻点，还要看区间内的不可导点和两个端点。比如 <script type="math/tex">|x|</script> 的最低点恰好是尖点。

若 <script type="math/tex">f</script> 在内点 <script type="math/tex">x_0</script> 连续，在两侧的去心邻域可导，可以分左右两栏看斜率。

| 左侧导数 | 右侧导数 | 经过该点时 |
| --- | --- | --- |
| 正 | 负 | 严格极大 |
| 负 | 正 | 严格极小 |
| 正 | 正 | 继续上升 |
| 负 | 负 | 继续下降 |

表中正负都指严格符号。若只知道导数非负，常值段上的内点可能同时满足非严格极大、极小的定义。

**严格递增能否允许水平切线？** 在区间内，函数可导且单调不减，差商非负，取极限便有 <script type="math/tex">f^{\prime}\ge0</script>。反过来，对任意两点用[拉格朗日中值定理](/notes/engineering-math-derivative-applications-01/)，导数非负就能推出函数不减。

在此基础上，只要没有任何一段正长度的常值区间，函数就严格递增。因为若 <script type="math/tex">x_1\lt x_2</script> 却有相同函数值，中间所有值只能与它们相同。开头的 <script type="math/tex">x^3</script> 正好说明严格递增允许孤立的水平切线。

### 有极大值，两侧一定先增后减吗

取 <script type="math/tex">f(0)=0</script>，当 <script type="math/tex">x\ne0</script> 时令

<script type="math/tex; mode=display">f(x)=-x^2\left(2+\sin\dfrac1x\right).</script>

判断零点的极值类型，并检查零点两侧能否各找到一小段单调区间紧贴零点。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

判断极大值先比函数值。判断单调性再看导数中没有随 <script type="math/tex">x</script> 缩小的那一项。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

括号里的数至少为 <script type="math/tex">1</script>，所以非零点都有 <script type="math/tex">f(x)\lt 0</script>。零点是严格极大点，且由差商可得 <script type="math/tex">f^{\prime}(0)=0</script>。

在非零点，

<script type="math/tex; mode=display">\begin{gathered}f^{\prime}(x)=-2x\left(2+\sin\dfrac1x\right)\\{}+\cos\dfrac1x.\end{gathered}</script>

取 <script type="math/tex">x=\pm\frac1{n\pi}</script>，第一项趋于零，第二项在 <script type="math/tex">1</script> 和 <script type="math/tex">-1</script> 之间交替。零点两侧任意小的邻域内都有正、负两种斜率。先增后减足以判极大，但有极大值并不保证两边单调。

</details>

### 闭区间先画边界，再列候选点

先算 <script type="math/tex">x^2</script> 在 <script type="math/tex">[-1,2]</script> 上的最值。把 <script type="math/tex">-1,0,2</script> 代回，得到 <script type="math/tex">1,0,4</script>。若改成开区间 <script type="math/tex">(-1,2)</script>，最小值仍是零，而 <script type="math/tex">4</script> 只能无限靠近，取不到。候选点若有无穷多个，还要借助单调性或统一的界来比较。

**练习。** 求 <script type="math/tex">f(x)=x^3-3x</script> 在 <script type="math/tex">[-2,2]</script> 上的单调区间、最值与拐点。取得最值的位置都是驻点吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分别画两行符号表。第一行记录 <script type="math/tex">3(x^2-1)</script>，第二行记录 <script type="math/tex">6x</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

一阶导数在 <script type="math/tex">-1,1</script> 处为零。函数在 <script type="math/tex">[-2,-1]</script> 和 <script type="math/tex">[1,2]</script> 上递增，在 <script type="math/tex">[-1,1]</script> 上递减。代入两端和两个驻点，

<script type="math/tex; mode=display">\begin{gathered}f(-2)=f(1)=-2,\\f(-1)=f(2)=2.\end{gathered}</script>

最大值为 <script type="math/tex">2</script>，最小值为 <script type="math/tex">-2</script>，两者都能在端点取得。端点处导数均为 <script type="math/tex">9</script>。

二阶导数 <script type="math/tex">6x</script> 在零点由负变正，故 <script type="math/tex">(0,0)</script> 是拐点。此处斜率为 <script type="math/tex">-3</script>，没有水平切线。

</details>

**变式。** 参数 <script type="math/tex">a</script> 改变时，<script type="math/tex">x^2-2ax</script> 在 <script type="math/tex">[0,1]</script> 上的最值点怎样移动？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

配方后，比较允许区间里的点离 <script type="math/tex">a</script> 有多远。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

写成 <script type="math/tex">(x-a)^2-a^2</script>。当 <script type="math/tex">a\lt 0</script>，最近点是 <script type="math/tex">0</script>。当 <script type="math/tex">0\le a\le1</script>，最近点是 <script type="math/tex">a</script>。当 <script type="math/tex">a\gt 1</script>，最近点是 <script type="math/tex">1</script>。这些就是最小值点。

最远点必在两端。端点值为 <script type="math/tex">0</script> 与 <script type="math/tex">1-2a</script>。当 <script type="math/tex">a\lt \frac12</script>，最大值在 <script type="math/tex">1</script> 处取得。当 <script type="math/tex">a\gt \frac12</script>，最大值在 <script type="math/tex">0</script> 处取得。等号成立时两个端点都取到最大值。

</details>

### 二阶导数为零时，继续看哪一项

若 <script type="math/tex">f^{\prime}(x_0)=0</script>，由[泰勒公式](/notes/engineering-math-derivative-applications-02/)得

<script type="math/tex; mode=display">\begin{gathered}f(x_0+h)-f(x_0)\\=\dfrac12 f^{\prime\prime}(x_0)h^2+o(h^2).\end{gathered}</script>

若 <script type="math/tex">f^{\prime\prime}(x_0)\gt 0</script>，小的非零增量使函数值增加，故为严格极小。若二阶导数为负，则为严格极大。二阶导数为零时，继续找增量中第一个非零项 <script type="math/tex">ch^m</script>。偶次幂看系数正负，奇次幂在两侧异号，没有极值。

**拐点要另查凹向。** 这里按曲线在该点连续且两侧凹向改变来判断。若题目另要求存在切线，还需单独核对。比较下面四个例子。

| 函数 | 原点附近的实际情况 |
| --- | --- |
| <script type="math/tex">x^3</script> | 二阶导变号，有拐点 |
| <script type="math/tex">x^4</script> | 二阶导为零但不变号 |
| <script type="math/tex">x\lvert x\rvert</script> | 二阶导在零点不存在，两侧凹向改变 |
| <script type="math/tex">\frac1x</script> | 原点不属于曲线，不能算拐点 |

若 <script type="math/tex">f\in C^n</script>、<script type="math/tex">n\ge2</script>，在 <script type="math/tex">x_0</script> 的一至 <script type="math/tex">n-1</script> 阶导数都为零，第 <script type="math/tex">n</script> 阶导数非零，还可以把 <script type="math/tex">f^{\prime\prime}</script> 单独展开。它的首项是

<script type="math/tex; mode=display">\dfrac{f^{(n)}(x_0)}{(n-2)!}h^{n-2}.</script>

当 <script type="math/tex">n</script> 为偶数，两侧凹向相同，原函数有极值。当 <script type="math/tex">n</script> 为奇数，两侧凹向相反，原函数在此有拐点而无极值。

### 凸函数在弦下方，还是切线下方

取 <script type="math/tex">0\le\lambda\le1</script>，记 <script type="math/tex">z=\lambda x+(1-\lambda)y</script>。若任意两点都满足

<script type="math/tex; mode=display">f(z)\le\lambda f(x)+(1-\lambda)f(y),</script>

就称函数为凸函数，对应课堂中的“下凹”。曲线位于弦的下方或弦上。二阶可导时，这等价于 <script type="math/tex">f^{\prime\prime}\ge0</script>。凹函数对应“上凹”，弦不等式反向，且 <script type="math/tex">f^{\prime\prime}\le0</script>。

为什么切线又在另一边？若 <script type="math/tex">f^{\prime\prime}\ge0</script>，则 <script type="math/tex">f^{\prime}</script> 不减。取 <script type="math/tex">y\gt x</script>，割线斜率不低于 <script type="math/tex">f^{\prime}(x)</script>。取 <script type="math/tex">y\lt x</script>，割线斜率不高于 <script type="math/tex">f^{\prime}(x)</script>，乘上负的 <script type="math/tex">y-x</script> 后方向改变。两种情况都给出

<script type="math/tex; mode=display">f(y)\ge f(x)+f^{\prime}(x)(y-x).</script>

分别在两段上比较割线斜率可推出弦不等式。反过来，取中点，两端函数值之和减去两倍中点值非负。除以步长平方再取极限，就得到 <script type="math/tex">f^{\prime\prime}\ge0</script>。

例如 <script type="math/tex">e^x\ge1+x</script> 来自零点切线，而 <script type="math/tex">e^{\frac{u+v}2}\le\frac{e^u+e^v}2</script> 来自弦的中点。若给乘积取对数，先核对每个因子为正，再注意 <script type="math/tex">\ln x</script> 为凹函数，不等式方向相反。

### 严格凸与严格递增的导数

对开区间上可导的 <script type="math/tex">f</script>，记割线斜率为 <script type="math/tex">D(u,v)=\frac{f(v)-f(u)}{v-u}</script>。证明以下三种说法等价。

1. 每条弦的内部都严格高于曲线。
2. 任意 <script type="math/tex">u\lt w\lt v</script> 都有 <script type="math/tex">D(u,w)\lt D(w,v)</script>。
3. <script type="math/tex">f^{\prime}</script> 严格递增。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把弦在 <script type="math/tex">w</script> 处的高度写出来。取极限时严格号可能丢失，要在中间保留一次严格比较。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在 <script type="math/tex">w</script> 处写出严格弦不等式，两边乘以 <script type="math/tex">v-u</script>，移项并除以正数 <script type="math/tex">(w-u)(v-w)</script>，即得第 2 条。每步都可逆。

若第 3 条成立，分别在 <script type="math/tex">[u,w]</script>、<script type="math/tex">[w,v]</script> 用中值定理。中值点一个在 <script type="math/tex">w</script> 左边，一个在右边，导数严格递增就给出第 2 条。

反过来，取 <script type="math/tex">u\lt h\lt w</script>，由 <script type="math/tex">D(u,h)\lt D(h,w)</script>，令 <script type="math/tex">h\to u^+</script>，得 <script type="math/tex">f^{\prime}(u)\le D(u,w)</script>。同理 <script type="math/tex">D(w,v)\le f^{\prime}(v)</script>。合起来，

<script type="math/tex; mode=display">\begin{gathered}f^{\prime}(u)\le D(u,w)\\\lt D(w,v)\le f^{\prime}(v).\end{gathered}</script>

严格性来自中间那一步。因此 <script type="math/tex">x^4</script> 即使在零点二阶导数为零，仍然严格凸。

</details>

### 琴生不等式，把两点的弦推广到多点

若 <script type="math/tex">f</script> 在区间 <script type="math/tex">I</script> 上凸，<script type="math/tex">x_i\in I</script>，<script type="math/tex">\lambda_i\ge0</script> 且 <script type="math/tex">\sum_{i=1}^n\lambda_i=1</script>，证明

<script type="math/tex; mode=display">f\left(\sum_i\lambda_i x_i\right)\le\sum_i\lambda_i f(x_i).</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先把最后一个点放在一边，将其余各点的权重重新调整到和为一。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

删去零权重。只剩一个点时取等，两个点时就是凸性的定义。假定结论对 <script type="math/tex">n-1</script> 个点成立，将前面各点的权重改为 <script type="math/tex">\frac{\lambda_i}{1-\lambda_n}</script>，新均值记为 <script type="math/tex">z</script>。

总均值为 <script type="math/tex">(1-\lambda_n)z+\lambda_n x_n</script>。先对 <script type="math/tex">z,x_n</script> 用两点弦不等式，再用归纳假设估计 <script type="math/tex">f(z)</script>，乘回 <script type="math/tex">1-\lambda_n</script> 就恢复了原权重。证明只用凸性，有折点时同样成立。

以平方函数为例，给 <script type="math/tex">0,2</script> 各一半权重，先平均再平方得 <script type="math/tex">1</script>，先平方再平均得 <script type="math/tex">2</script>。

</details>

### 切线与横轴的交点为何越来越近

设 <script type="math/tex">f</script> 在 <script type="math/tex">[0,1]</script> 连续，内部满足 <script type="math/tex">f^{\prime}\gt 0</script>、<script type="math/tex">f^{\prime\prime}\gt 0</script>，且 <script type="math/tex">f(0)=0</script>、<script type="math/tex">0\lt x_1\lt 1</script>。数列满足

<script type="math/tex; mode=display">(x_{n+1}-x_n)f^{\prime}(x_n)=-f(x_n).</script>

证明各项为正并递减到零。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把等式看成切线方程。切点高于横轴，切线在横坐标为零时位于哪里？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

切点为 <script type="math/tex">(x_n,f(x_n))</script>，切线与横轴相交处的横坐标就是 <script type="math/tex">x_{n+1}</script>。在 <script type="math/tex">[0,x_n]</script> 用中值定理，存在 <script type="math/tex">0\lt \xi_n\lt x_n</script> 使

<script type="math/tex; mode=display">\begin{gathered}0\lt f(x_n)=x_nf^{\prime}(\xi_n)\\\lt x_nf^{\prime}(x_n).\end{gathered}</script>

因此切线在零点低于横轴，交点满足 <script type="math/tex">0\lt x_{n+1}\lt x_n</script>。由归纳，数列递减且有下界。

相邻两项之差趋于零，又有 <script type="math/tex">0\lt f^{\prime}(x_n)\le f^{\prime}(x_1)</script>。代回递推式得到 <script type="math/tex">f(x_n)\to0</script>。由于连续且严格递增，极限只能是零。

</details>

### 梯形面积多算了多少

设 <script type="math/tex">f\in C^2[0,1]</script>，且 <script type="math/tex">0\lt m\le f^{\prime\prime}(x)\le M</script>。用两端函数值的平均近似积分，记误差为

<script type="math/tex; mode=display">\begin{gathered}E=\dfrac{f(0)+f(1)}2\\{}-\int_0^1 f(x)\thinspace\mathrm dx.\end{gathered}</script>

证明 <script type="math/tex">\frac m{12}\le E\le\frac M{12}</script>，并找出两边取等的条件。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

端点弦的积分正好是梯形面积。给弦与曲线间的竖直距离找一个上下界。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">L(x)=(1-x)f(0)+xf(1)</script>。对每个内点 <script type="math/tex">x</script>，将 <script type="math/tex">f(t)-L(t)</script> 再减去 <script type="math/tex">kt(t-1)</script>，选择 <script type="math/tex">k</script> 使新函数在 <script type="math/tex">x</script> 处也为零。三处零点经过两轮罗尔，得 <script type="math/tex">2k=f^{\prime\prime}(\xi_x)</script>，因此

<script type="math/tex; mode=display">\begin{gathered}L(x)-f(x)\\=\dfrac{f^{\prime\prime}(\xi_x)}2 x(1-x).\end{gathered}</script>

先用 <script type="math/tex">m,M</script> 夹住右边，再积分。由于 <script type="math/tex">\int_0^1x(1-x)\thinspace\mathrm dx=\frac16</script>，便得到所求两界。

再看取等。令 <script type="math/tex">g(x)=f(x)-\frac{mx^2}2</script>。它是凸函数，端点弦与 <script type="math/tex">g</script> 的差连续非负，积分恰为 <script type="math/tex">E-\frac m{12}</script>。若下界取等，差只能处处为零，所以 <script type="math/tex">g</script> 为一次或常数函数。

下界取等当且仅当 <script type="math/tex">f(x)=\frac{mx^2}2+Ax+B</script>。对 <script type="math/tex">\frac{Mx^2}2-f(x)</script> 同样论证，上界取等当且仅当 <script type="math/tex">f(x)=\frac{Mx^2}2+Ax+B</script>。

</details>

## 分方向求渐近线，用图像判断根数与最优值

### 斜率有极限，还差一个截距

从定义域开始，标出断点和不可导点，再看对称性、周期与截距。把 <script type="math/tex">f^{\prime}</script> 和 <script type="math/tex">f^{\prime\prime}</script> 的符号分两行写，最后补上各端的极限，逐段连线。

- 若 <script type="math/tex">x\to c</script> 的某一侧有 <script type="math/tex">f(x)\to+\infty</script> 或 <script type="math/tex">-\infty</script>，则 <script type="math/tex">x=c</script> 是竖直渐近线。
- 若在正或负无穷方向有 <script type="math/tex">f(x)\to L</script>，对应水平渐近线 <script type="math/tex">y=L</script>。
- 若同一方向有 <script type="math/tex">f(x)-(ax+b)\to0</script>，且 <script type="math/tex">a\ne0</script>，则 <script type="math/tex">y=ax+b</script> 是该方向的斜渐近线。

以正无穷方向为例，将最后的差除以 <script type="math/tex">x</script> 就能确定斜率，再把线性项减掉才能确定截距。

<script type="math/tex; mode=display">\begin{aligned}a&=\lim_{x\to+\infty}\dfrac{f(x)}x,\\b&=\lim_{x\to+\infty}[f(x)-ax].\end{aligned}</script>

两个极限都有限时，第二式反过来就保证纵向距离趋于零。负无穷方向要重算。比如 <script type="math/tex">2x+\frac1x</script> 与 <script type="math/tex">2x</script> 的差趋于零，而 <script type="math/tex">x+\sqrt x</script> 虽然斜率极限为 <script type="math/tex">1</script>，减去 <script type="math/tex">x</script> 后却没有有限截距。

若外层还有 <script type="math/tex">\arctan</script>，内部趋于正负无穷时，整个函数只趋于 <script type="math/tex">\pm\frac\pi2</script>。能否画出竖直渐近线，要看最终函数的单侧极限。

### 两条曲线怎样分段画

![三次函数与有理函数的驻点、拐点和渐近线](/images/engineering-math/curve-branches.webp)

*图 2　左图的三次曲线可以一笔画完。右图在零点断开，两支都向上发散，远端却靠近同一条水平线。*

先遮住图，分别找出 <script type="math/tex">y=x^3-x^2-x+1</script> 和 <script type="math/tex">y=\frac{4(x+1)}{x^2}-2</script> 的极值点与拐点。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把一阶导数分解成因式。第二题还要在符号表上标出 <script type="math/tex">x=0</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

左图有 <script type="math/tex">y^{\prime}=(3x+1)(x-1)</script>，所以在 <script type="math/tex">-\frac13</script> 处极大，在 <script type="math/tex">1</script> 处极小。由 <script type="math/tex">y^{\prime\prime}=6x-2</script> 得拐点横坐标 <script type="math/tex">\frac13</script>。三个位置的纵坐标依次按从左到右排列为 <script type="math/tex">\frac{32}{27},\frac{16}{27},0</script>。

右图的导数为

<script type="math/tex; mode=display">\begin{gathered}y^{\prime}=-\dfrac{4(x+2)}{x^3},\\y^{\prime\prime}=\dfrac{8(x+3)}{x^4}.\end{gathered}</script>

在 <script type="math/tex">x=-2</script> 处由减变增，极小值为 <script type="math/tex">-3</script>。在 <script type="math/tex">x=-3</script> 处凹向改变，拐点纵坐标为 <script type="math/tex">-\frac{26}9</script>。两条渐近线是 <script type="math/tex">x=0</script> 和 <script type="math/tex">y=-2</script>。零点不在定义域内，左右两段不能连起来。

</details>

### 远端的小误差怎样改变截距

求 <script type="math/tex">f(x)=(x-1)e^{\frac\pi2+\arctan x}</script> 在正负无穷方向的渐近线。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

指数因子趋于常数，但它的误差还会乘上 <script type="math/tex">x</script>。保留到 <script type="math/tex">\frac1x</script> 这一阶。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在两侧分别用 <script type="math/tex">\arctan x=\pm\frac\pi2-\arctan\frac1x</script>，正无穷取正号，负无穷取负号。把两端的指数极限分别记为 <script type="math/tex">C=e^\pi</script> 和 <script type="math/tex">C=1</script>。则

<script type="math/tex; mode=display">\begin{gathered}f(x)=C(x-1)\\{}\cdot\left(1-\dfrac1x+o\left(\dfrac1x\right)\right)\\=Cx-2C+o(1).\end{gathered}</script>

右端渐近线为 <script type="math/tex">y=e^\pi(x-2)</script>，左端为 <script type="math/tex">y=x-2</script>。只把指数替换成极限，会漏掉一个 <script type="math/tex">-C</script>。

</details>

### 根式两端的直线与最小值

设 <script type="math/tex">f(x)=\sqrt{x^2+4}-ax</script>，<script type="math/tex">a</script> 为实数。求两端渐近线，讨论驻点和最小值。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先把根式与 <script type="math/tex">|x|</script> 相减，再算导数能取到的范围。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

有理化得 <script type="math/tex">\sqrt{x^2+4}-|x|=\frac4{\sqrt{x^2+4}+|x|}\to0</script>。右端直线为 <script type="math/tex">y=(1-a)x</script>，左端为 <script type="math/tex">y=(-1-a)x</script>。斜率为零时相应的直线水平。同理，<script type="math/tex">\sqrt{x^2+1}</script> 在右端应减 <script type="math/tex">x</script>，左端应加 <script type="math/tex">x</script>。

导数 <script type="math/tex">f^{\prime}(x)=\frac x{\sqrt{x^2+4}}-a</script> 严格递增，值域为 <script type="math/tex">(-1-a,1-a)</script>。仅当 <script type="math/tex">|a|\lt 1</script> 时有唯一驻点，并且

<script type="math/tex; mode=display">\begin{gathered}x_{\min}=\dfrac{2a}{\sqrt{1-a^2}},\\f_{\min}=2\sqrt{1-a^2}.\end{gathered}</script>

若 <script type="math/tex">|a|=1</script>，下确界为零但取不到。若 <script type="math/tex">|a|\gt 1</script>，函数向一个方向趋于负无穷。

还可用向量核验。将 <script type="math/tex">(x,2)</script> 与单位向量 <script type="math/tex">(a,\sqrt{1-a^2})</script> 作内积，得 <script type="math/tex">ax+2\sqrt{1-a^2}\le\sqrt{x^2+4}</script>。同向取等，位置与导数法一致。

</details>

### 约分后，缺口还在吗

求 <script type="math/tex">f_a(x)=\frac{x^2-a}{x-1}</script> 的渐近线与局部极值，其中 <script type="math/tex">x\ne1</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

用多项式除法先分出整式部分。即使余项为零，也保留原定义域。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

分解得到 <script type="math/tex">f_a(x)=x+1+\frac{1-a}{x-1}</script>。按远端差趋于零的定义，两端的渐近直线都是 <script type="math/tex">y=x+1</script>。仅当 <script type="math/tex">a\ne1</script> 时，<script type="math/tex">x=1</script> 是竖直渐近线。若 <script type="math/tex">a=1</script>，剩下的是挖去一点的直线。

由 <script type="math/tex">f_a^{\prime}(x)=1-\frac{1-a}{(x-1)^2}</script> 可知，<script type="math/tex">a\ge1</script> 时两支各自严格递增，没有极值。若 <script type="math/tex">a\lt 1</script>，记 <script type="math/tex">s=\sqrt{1-a}</script>。在 <script type="math/tex">1-s</script> 处导数由正转负，极大值为 <script type="math/tex">2-2s</script>。在 <script type="math/tex">1+s</script> 处由负转正，极小值为 <script type="math/tex">2+2s</script>。两点属于不同分支，不能把局部极值当成全局最值。

</details>

### 渐近线可以与曲线相交

设 <script type="math/tex">f_a(x)=x+\frac{x-a}{1+x^2}</script>。求渐近线与交点，并确定使函数在 <script type="math/tex">\mathbb R</script> 上单调不减的参数范围。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

将导数通分。要求分子在 <script type="math/tex">x</script> 和 <script type="math/tex">-x</script> 处同时非负，就能把参数写成绝对值。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

余项在两个无穷方向都趋于零，故渐近线为 <script type="math/tex">y=x</script>。令余项为零得交点 <script type="math/tex">(a,a)</script>。分母处处为正，没有竖直渐近线。

导数的分母为 <script type="math/tex">(1+x^2)^2</script>，分子为 <script type="math/tex">x^4+x^2+2ax+2</script>。在零点分子为正，配对其余点后条件等价于

<script type="math/tex; mode=display">|a|\le\inf_{x\gt 0}\dfrac{x^4+x^2+2}{2x}.</script>

右侧被取下确界的函数，其导数为 <script type="math/tex">\frac{3x^4+x^2-2}{2x^2}</script>。分子分解为 <script type="math/tex">(3x^2-2)(x^2+1)</script>，故在 <script type="math/tex">x=\sqrt{\frac23}</script> 处由减变增。代入得

<script type="math/tex; mode=display">|a|\le\dfrac{14}9\sqrt{\dfrac32}.</script>

边界参数只会产生孤立的导数零点，函数仍严格递增。超出范围就有一段导数为负。

</details>

### 水平线与图像有几个交点

先看 <script type="math/tex">xe^{-x}=a</script>，限制 <script type="math/tex">x\ge0</script>。导数为 <script type="math/tex">(1-x)e^{-x}</script>，曲线从零升到 <script type="math/tex">\frac1e</script>，再向零下降。当 <script type="math/tex">0\lt a\lt \frac1e</script> 时有两根，<script type="math/tex">a=0</script> 或 <script type="math/tex">a=\frac1e</script> 时各一根，其余没有。最右端无限接近零，不能多算一根。

**练习。** 设 <script type="math/tex">f(x)=e^{-|x|}(1+2|x|)</script>。求渐近线和极值，并讨论 <script type="math/tex">f(x)=k</script> 的不同实根个数。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先令 <script type="math/tex">t=|x|</script>，只画非负半轴。把交点还原成 <script type="math/tex">x</script> 时，零和正数有不同的原像个数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

两端都趋于零，所以水平渐近线为 <script type="math/tex">y=0</script>。关于 <script type="math/tex">t</script> 求导得到 <script type="math/tex">e^{-t}(1-2t)</script>，函数从 <script type="math/tex">1</script> 升到 <script type="math/tex">A=2e^{-\frac12}</script>，随后降向零。故 <script type="math/tex">x=0</script> 是局部极小点，<script type="math/tex">x=\pm\frac12</script> 同取全局最大值。

每个正的 <script type="math/tex">t</script> 对应两个 <script type="math/tex">x</script>，而 <script type="math/tex">t=0</script> 只对应一个。于是 <script type="math/tex">k\le0</script> 或 <script type="math/tex">k\gt A</script> 时无根。<script type="math/tex">0\lt k\lt 1</script> 时有两根。<script type="math/tex">k=1</script> 时有三根。<script type="math/tex">1\lt k\lt A</script> 时有四根。<script type="math/tex">k=A</script> 时有两根。

</details>

**再问一步。** 非常数函数在实轴上可导，两端都以 <script type="math/tex">y=L</script> 为水平渐近线。以下哪条一定成立？

- A　导数恰有一个零点。
- B　函数一定有最大值。
- C　函数至少有一个极值点。
- D　极值点只能有有限个。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

选一点使 <script type="math/tex">f(x_0)\ne L</script>。把区间向两边扩大，观察两个端点和这个点的高度关系。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

选 C。若 <script type="math/tex">f(x_0)\gt L</script>，可以找到一个包含 <script type="math/tex">x_0</script> 的闭区间，使两个端点的值都低于 <script type="math/tex">f(x_0)</script>。最大值只能在内部取得。若 <script type="math/tex">f(x_0)\lt L</script>，同理能找到内部极小点。

函数 <script type="math/tex">-\frac1{1+x^2}</script> 两端趋于零，却始终小于零，没有最大值，排除 B。函数 <script type="math/tex">\frac{\sin x}{1+x^2}</script> 在每个正半波内部都有极大点，排除 A 和 D。换成 <script type="math/tex">\frac1{1+x^2}</script> 则只有一个极值点。

</details>

### 正斜率多大，原点才是唯一零点

设 <script type="math/tex">k\gt 0</script>。先证明 <script type="math/tex">k\ge1</script> 时 <script type="math/tex">kx+\sin x</script> 只有一个实根，再求所有符合要求的正数 <script type="math/tex">k</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

利用奇性只找正根。把 <script type="math/tex">k</script> 单独留在一边，比较第一段正波峰与后面各段的上界。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当 <script type="math/tex">k\ge1</script>，导数 <script type="math/tex">k+\cos x\ge0</script> 且至多在孤立点为零，函数严格递增，原点是唯一零点。要判断更小的正数，把正根条件改写成 <script type="math/tex">k=-\frac{\sin x}x</script>。

第一段正波形在 <script type="math/tex">(\pi,2\pi)</script>。当 <script type="math/tex">x=\frac{3\pi}2</script>，高度已达 <script type="math/tex">\frac2{3\pi}</script>。而 <script type="math/tex">x\ge2\pi</script> 后高度至多为 <script type="math/tex">\frac1{2\pi}</script>，全局最高点一定在第一段。

导数符号取决于 <script type="math/tex">H(x)=\sin x-x\cos x</script>。这一段上 <script type="math/tex">H^{\prime}(x)=x\sin x\lt 0</script>，且 <script type="math/tex">H(\pi)\gt 0</script>、<script type="math/tex">H(\frac{3\pi}2)\lt 0</script>。故峰顶 <script type="math/tex">u</script> 是 <script type="math/tex">(\pi,\frac{3\pi}2)</script> 内满足 <script type="math/tex">\tan u=u</script> 的唯一点，峰高为 <script type="math/tex">-\cos u</script>。

第一段从零连续升至峰顶，所以仅当 <script type="math/tex">k\gt -\cos u</script> 时原点是唯一根。取等时已多出 <script type="math/tex">\pm u</script> 两个根。

</details>

### 八幅图，先标断点、转折位置和远端直线

![八幅函数图像与参数曲线的关键点、分支和渐近线](/images/engineering-math/curve-atlas.webp)

*图 3　橙点标出关键位置，虚线表示渐近线，空心点表示该处未取值。第三行的两幅图可以与图 2 对照。*

- **157**　<script type="math/tex">y=x+\frac4{x^2}</script> 在零点两侧都趋于正无穷。由 <script type="math/tex">y^{\prime}=1-\frac8{x^3}</script> 得右支最低点 <script type="math/tex">(2,3)</script>。两端始终从上方靠近 <script type="math/tex">y=x</script>。
- **344**　<script type="math/tex">y=\frac{2x^2}{(1-x)^2}</script> 在 <script type="math/tex">x=1</script> 断开，远端趋于 <script type="math/tex">2</script>。原点为最低点，<script type="math/tex">x=-\frac12</script> 处凹向改变。
- **345 与 346**　前者 <script type="math/tex">y=(x+6)e^{\frac1x}</script> 在零点没有定义，左极限为零，右极限为正无穷。后者 <script type="math/tex">y=\frac{x|x|}{1+x}</script> 在原点有定义，左右斜率都趋于零，凹向却改变了。
- **037 与 038**　前者在 <script type="math/tex">x=1</script> 与横轴相切，后者在零点有竖直渐近线。两者都要把驻点和拐点分开标。
- **347**　<script type="math/tex">y=\frac{\cos x}{\cos 2x}</script> 的分母在 <script type="math/tex">x=\frac\pi4+\frac{k\pi}2</script> 处为零，其中 <script type="math/tex">k\in\mathbb Z</script>。这些位置分子非零，每一支都应分开画。

**350 的交叉是怎样形成的？** 设 <script type="math/tex">x(t)=\frac{t^2}{t-1}</script>、<script type="math/tex">y(t)=\frac{t}{t^2-1}</script>，<script type="math/tex">t\ne\pm1</script>。求自交点和竖直切线的位置。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

让两个不同的参数 <script type="math/tex">s,t</script> 同时给出相同的横坐标和纵坐标。交叉相乘，约去非零的 <script type="math/tex">s-t</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

横坐标相等给出 <script type="math/tex">st=s+t</script>，纵坐标相等给出 <script type="math/tex">st=-1</script>。因此 <script type="math/tex">s,t</script> 是 <script type="math/tex">z^2+z-1=0</script> 的两个不同实根。代回得到自交点 <script type="math/tex">(-1,-1)</script>。

再看 <script type="math/tex">x^{\prime}(t)=\frac{t(t-2)}{(t-1)^2}</script>，它在 <script type="math/tex">0,2</script> 处为零。此时 <script type="math/tex">y^{\prime}(t)=-\frac{t^2+1}{(t^2-1)^2}</script> 均非零，故 <script type="math/tex">(0,0)</script> 和 <script type="math/tex">(4,\frac23)</script> 处均有竖直切线。横坐标改变运动方向时，要先按参数分支再讨论图像。

</details>

### 价格、产量和平均成本分别对谁求导

价格为 <script type="math/tex">p\gt 0</script>，销量为 <script type="math/tex">Q(p)\gt 0</script>，设 <script type="math/tex">Q^{\prime}(p)\lt 0</script>。用正值弹性 <script type="math/tex">\eta=-\frac{pQ^{\prime}(p)}{Q(p)}</script> 表示需求对价格变化的敏感程度。若采用带符号的弹性，数值会差一个负号。

收益 <script type="math/tex">R=pQ</script>。按价格求导用乘积法则。若局部可反解为 <script type="math/tex">p(Q)</script>，按产量求导用反函数法则。

<script type="math/tex; mode=display">\begin{aligned}\dfrac{\mathrm dR}{\mathrm dp}&=Q(1-\eta),\\\dfrac{\mathrm dR}{\mathrm dQ}&=p\left(1-\dfrac1\eta\right).\end{aligned}</script>

当 <script type="math/tex">\eta\gt 1</script>，小幅降价会提高收益。当 <script type="math/tex">\eta\lt 1</script>，小幅提价会提高收益。要讨论大幅调价，需要检查整个区间的导数符号。

利润 <script type="math/tex">\Pi=R-C</script> 在可导内点取得极大时，有 <script type="math/tex">R^{\prime}=C^{\prime}</script>，两者都对产量求导。若改问平均成本 <script type="math/tex">\frac{C(q)}q</script> 在何处最低，则要看

<script type="math/tex; mode=display">\left(\dfrac{C(q)}q\right)^{\prime}=\dfrac{qC^{\prime}(q)-C(q)}{q^2}.</script>

所以在内部的可导最低点，边际成本等于平均成本。若只给了连续的边际成本，还需用 <script type="math/tex">C(q)=C(0)+\int_0^q C^{\prime}(t)\thinspace\mathrm dt</script> 恢复固定成本。折扣分界点和产能端点要另算。

**练习。** 设 <script type="math/tex">Q=40-p</script>，<script type="math/tex">C=1600+Q^2</script>，<script type="math/tex">0\le Q\le40</script>。找出最大利润，判断能否盈利。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先把收益与成本都写成 <script type="math/tex">Q</script> 的函数，再用弹性公式核验。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

利润为 <script type="math/tex">40Q-2Q^2-1600</script>。导数 <script type="math/tex">40-4Q</script> 在 <script type="math/tex">Q=10</script> 处由正转负，此时 <script type="math/tex">p=30</script>，最大利润为 <script type="math/tex">-1400</script>。固定成本不改变驻点，却会影响盈利。

此时 <script type="math/tex">\eta=\frac{30}{10}=3</script>，边际收益为 <script type="math/tex">30(1-\frac13)=20</script>，恰等于 <script type="math/tex">C^{\prime}(10)</script>。

</details>

**两个市场。** 两地需求分别为 <script type="math/tex">\max(9-\frac p2,0)</script> 与 <script type="math/tex">\max(12-p,0)</script>。单位成本为 <script type="math/tex">2</script>，总固定成本为 <script type="math/tex">5</script>。统一定价和分别定价时，最大利润各是多少？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先标出两个销量归零的价格。每一段求出的顶点都要放回该段核对。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

统一价格时，总销量分三段，

<script type="math/tex; mode=display">\begin{gathered}Q(p)=\\\begin{cases}21-\frac32p,&0\le p\le12,\\9-\frac p2,&12\lt p\le18,\\0,&p\gt 18.\end{cases}\end{gathered}</script>

利润为 <script type="math/tex">(p-2)Q(p)-5</script>。第一段顶点在 <script type="math/tex">p=8</script>，利润为 <script type="math/tex">49</script>。第二段的抛物线顶点在 <script type="math/tex">10</script>，落在该段之外，实际利润从分界处的 <script type="math/tex">25</script> 向下走。最后一段亏损 <script type="math/tex">5</script>。故统一定价最大利润为 <script type="math/tex">49</script>。

分别定价时，两个市场各自的最优价格为 <script type="math/tex">10</script> 和 <script type="math/tex">7</script>，销量分别为 <script type="math/tex">4</script> 和 <script type="math/tex">5</script>。合计利润为 <script type="math/tex">8\cdot4+5\cdot5-5=52</script>。放宽定价条件后，原有方案仍可使用，最优值应当至少和原来一样大。

</details>

[上一篇：洛必达法则：适用条件与七类未定式](/notes/engineering-math-derivative-applications-03/) · [下一篇：曲率与密切圆：从切线转角到曲率半径](/notes/engineering-math-derivative-applications-05/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
