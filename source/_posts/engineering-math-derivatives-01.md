---
title: 导数的概念：从割线斜率到局部线性近似
date: 2026-12-20 10:31:00
description: 从抛物线上的两点算起，辨别尖角、振荡和垂直切线，练习用差商判断拼接点与高阶导数。
categories: [工科数学分析]
tags: [导数与微分, 差商, 局部线性, 达布定理]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/derivative-secant-step.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 差商怎样给出切线和局部线性近似

固定抛物线 <script type="math/tex">y=x^2</script> 上的点 <script type="math/tex">P=(1,1)</script>，再取横坐标为 <script type="math/tex">1+h</script> 的点 <script type="math/tex">Q</script>。当 <script type="math/tex">Q</script> 沿曲线走向 <script type="math/tex">P</script>，两点距离越来越小，割线的斜率会趋于多少？

![左图的两点相距一个单位，右图将第二点移近基点，并画出极限位置的切线](/images/engineering-math/derivative-secant-step.webp)

左图红色虚线对应 <script type="math/tex">h=1</script>，斜率是 <script type="math/tex">3</script>。右图把步长减为 <script type="math/tex">0.2</script>，红线已经接近绿色虚线。先算正步长，再让第二点从左边靠近。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先写出两点的高度差。只有在 <script type="math/tex">h\ne0</script> 时才能约去分母中的 <script type="math/tex">h</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

高度差是 <script type="math/tex">(1+h)^2-1=2h+h^2</script>，因此割线斜率为

<script type="math/tex; mode=display">\dfrac{2h+h^2}h=2+h.</script>

取 <script type="math/tex">h=1,0.2,-0.1</script>，斜率依次为 <script type="math/tex">3,2.2,1.9</script>。左右两侧都趋于 <script type="math/tex">2</script>。切线过 <script type="math/tex">P</script>，故方程为 <script type="math/tex">y=1+2(x-1)</script>。真正重合时不能用同一个点确定割线，斜率由重合前的极限给出。

</details>

**换一条曲线。** 对 <script type="math/tex">y=|x|</script>，把基点放到原点。为什么从两侧得到不同的答案？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

横向步长有正负，高度差却总是非负。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

差商为 <script type="math/tex">\dfrac{|h|}h</script>。当 <script type="math/tex">h\lt 0</script> 时它等于 <script type="math/tex">-1</script>，当 <script type="math/tex">h\gt 0</script> 时等于 <script type="math/tex">1</script>。两条直线各有确定的斜率，在接点却找不到共同的斜率。

</details>

### 固定基点与改变步长

固定 <script type="math/tex">x_0</script>，令 <script type="math/tex">h=\Delta x</script>，纵向增量为 <script type="math/tex">\Delta y=f(x_0+h)-f(x_0)</script>。如果下面的极限存在且为有限实数，就称 <script type="math/tex">f</script> 在 <script type="math/tex">x_0</script> 可导。

<script type="math/tex; mode=display">\begin{gathered}f^{\prime}(x_0)\\=\lim_{h\to0}\dfrac{f(x_0+h)-f(x_0)}h\\=\lim_{x\to x_0}\dfrac{f(x)-f(x_0)}{x-x_0}.\end{gathered}</script>

**分子减去实际点值，分母取对应的有向增量。** 在内点，要分别把 <script type="math/tex">h</script> 限制为负数和正数。左、右导数都有限且相等，普通导数才存在。闭区间端点按向区间内侧取单侧导数的约定处理。

把 <script type="math/tex">x_0</script> 改成 <script type="math/tex">2</script> 再算一遍平方函数。此时差商为 <script type="math/tex">4+h</script>，步长 <script type="math/tex">0.1</script> 和 <script type="math/tex">-0.1</script> 分别给出 <script type="math/tex">4.1</script> 与 <script type="math/tex">3.9</script>。所以 <script type="math/tex">f^{\prime}(2)=4</script>。若让基点变化，得到导函数 <script type="math/tex">f^{\prime}(x)=2x</script>。点导数是一个数，导函数描述这个数如何随位置变化。

![抛物线上的基点和动点分别为一与一点八处的点，割线比切线更陡](/images/engineering-math/derivative-secant-lines.webp)

图中 <script type="math/tex">Q=(1.8,3.24)</script>，橙色割线为 <script type="math/tex">y=2.8x-1.8</script>，蓝色切线为 <script type="math/tex">y=2x-1</script>。它们都经过 <script type="math/tex">P</script>。一般曲线在可导点的切线满足

<script type="math/tex; mode=display">y-f(x_0)=f^{\prime}(x_0)(x-x_0).</script>

若 <script type="math/tex">s(t)</script> 记录直线运动的位移，位移用米、时间用秒，差商的单位就是 <script type="math/tex">\dfrac{\mathrm m}{\mathrm s}</script>。极限 <script type="math/tex">s^{\prime}(t)</script> 是瞬时速度，负号表示沿负方向运动。速率取绝对值 <script type="math/tex">|s^{\prime}(t)|</script>。

### 可导为什么一定连续

记 <script type="math/tex">D(h)=\dfrac{f(x_0+h)-f(x_0)}h</script>。若 <script type="math/tex">D(h)\to L</script> 且 <script type="math/tex">L</script> 有限，差商在零附近有界。把高度增量拆开，

<script type="math/tex; mode=display">\begin{gathered}f(x_0+h)-f(x_0)=hD(h),\\hD(h)\to0\cdot L=0.\end{gathered}</script>

这就证明了 <script type="math/tex">f(x_0+h)\to f(x_0)</script>。这里只需要这一点的差商收敛，没有要求附近各点的导数连续。

反过来，连续只保证高度差趋于零。除以步长之后，可能出现三种不同的情况。下表都在原点取函数值零。

| 函数 | 零点差商 | 失败原因 |
| --- | --- | --- |
| <script type="math/tex">\lvert x\rvert</script> | <script type="math/tex">\dfrac{\lvert h\rvert}h</script> | 左右斜率不同 |
| <script type="math/tex">x\sin\dfrac1x</script> | <script type="math/tex">\sin\dfrac1h</script> | 持续振荡 |
| <script type="math/tex">\sqrt[3]x</script> | <script type="math/tex">\dfrac1{\lvert h\rvert^{\frac23}}</script> | 趋于正无穷 |

中间一行的连续性由 <script type="math/tex">|x\sin\dfrac1x|\le|x|</script> 保证。最后一行的曲线有垂直切线，但按有限实数的定义，零点没有导数。

### 一次项究竟近似了什么

若 <script type="math/tex">f</script> 在 <script type="math/tex">x_0</script> 可导，可写 <script type="math/tex">D(h)=f^{\prime}(x_0)+\varepsilon(h)</script>，其中 <script type="math/tex">\varepsilon(h)\to0</script>。两边乘 <script type="math/tex">h</script>，令 <script type="math/tex">r(h)=h\varepsilon(h)</script>，便得到

<script type="math/tex; mode=display">\begin{gathered}f(x_0+h)-f(x_0)\\=f^{\prime}(x_0)h+r(h),\\\lim_{h\to0}\dfrac{r(h)}h=0.\end{gathered}</script>

简写为 <script type="math/tex">r(h)=o(h)</script>。反过来，若展开的一次项系数为 <script type="math/tex">L</script>，余项除以 <script type="math/tex">h</script> 趋零，移项再除以 <script type="math/tex">h</script> 就得到导数 <script type="math/tex">L</script>。余项可以非零，只要它比步长更快趋于零。

![左图把实际高度增量分成微分与余项，右图比较尖角和垂直切线](/images/engineering-math/derivative-linear-remainder.webp)

左图用 <script type="math/tex">y=x^2</script> 在 <script type="math/tex">1</script> 处的切线估计 <script type="math/tex">1.5</script> 处的高度。步长为 <script type="math/tex">0.5</script>，线性部分 <script type="math/tex">dy=2h=1</script>，实际增量 <script type="math/tex">\Delta y=1.25</script>，相差 <script type="math/tex">h^2=0.25</script>。步长减半，一次项减半，余项缩到四分之一。

### 分段函数先接高度，再接斜率

假设 <script type="math/tex">x\le x_0</script> 时取 <script type="math/tex">x^2</script>，<script type="math/tex">x\gt x_0</script> 时取 <script type="math/tex">ax+b</script>。求拼接点可导的条件。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

右差商的分子必须减去 <script type="math/tex">x_0^2</script>。若直接代入直线斜率，会漏掉哪一项？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

从右边靠近时，差商为

<script type="math/tex; mode=display">a+\dfrac{ax_0+b-x_0^2}h.</script>

它要有有限极限，先要 <script type="math/tex">ax_0+b=x_0^2</script>。这正是连续条件。再让右斜率 <script type="math/tex">a</script> 等于左斜率 <script type="math/tex">2x_0</script>，得到 <script type="math/tex">a=2x_0</script> 与 <script type="math/tex">b=-x_0^2</script>。

</details>

一个实用的充分条件是，函数在接点连续，两侧内部可导，且两侧导函数都趋于同一个有限值 <script type="math/tex">L</script>。对接点和邻近点之间的区间应用中值定理，差商恰好等于区间内某一点的导数，因此两侧差商都趋于 <script type="math/tex">L</script>。下面会看到，导函数有极限这个条件可以比点态可导强得多。

### 换了分母，极限还等于导数吗

设 <script type="math/tex">f</script> 在 <script type="math/tex">a</script> 可导。对固定实数 <script type="math/tex">p,q</script>，把 <script type="math/tex">ph</script> 与 <script type="math/tex">qh</script> 分别代入局部线性式，相减得

<script type="math/tex; mode=display">\begin{gathered}f(a+ph)-f(a+qh)\\=(p-q)hf^{\prime}(a)+o(h).\end{gathered}</script>

这里当 <script type="math/tex">p\ne0</script> 时，<script type="math/tex">\dfrac{r(ph)}h=p\dfrac{r(ph)}{ph}\to0</script>。当 <script type="math/tex">p=0</script> 时令 <script type="math/tex">r(0)=0</script> 即可。对 <script type="math/tex">q</script> 也一样。

| 分母 | 极限 |
| --- | --- |
| <script type="math/tex">h</script> | <script type="math/tex">(p-q)f^{\prime}(a)</script> |
| <script type="math/tex">(p-q)h</script>，其中 <script type="math/tex">p\ne q</script> | <script type="math/tex">f^{\prime}(a)</script> |

取 <script type="math/tex">p=1,q=-1</script>，两点横向相距的有向增量是 <script type="math/tex">2h</script>。分母若只写 <script type="math/tex">h</script>，就会多一个因子 <script type="math/tex">2</script>。当 <script type="math/tex">p=q</script>，分子恒为零，实际增量也为零，不能用它作除数。

**反过来能否判断可导？** 对称差商会消掉关于基点对称的偶函数部分。例如 <script type="math/tex">|x|</script> 在原点的对称差商恒为零，普通导数却不存在。

### 换元能否覆盖所有靠近方式

设 <script type="math/tex">f(0)=0</script>。要从变形后的极限反推出零点导数，逐项检查是否覆盖两侧、分母是否与真实步长同阶、是否用到了实际点值。

**只取一列。** 令 <script type="math/tex">f(u)=u\sin\dfrac\pi u</script>，其中 <script type="math/tex">u\ne0</script>。沿 <script type="math/tex">u=\dfrac1n</script>，差商恒为零。沿 <script type="math/tex">u=\dfrac1{2n+\frac12}</script>，差商恒为 <script type="math/tex">1</script>。两列甚至都在右边，已经足以否定右导数。

**只到一侧。** 令 <script type="math/tex">u=1-\cos h</script>，无论 <script type="math/tex">h</script> 从哪边趋零，<script type="math/tex">u</script> 都非负。取 <script type="math/tex">f(u)=|u|</script>，则 <script type="math/tex">\dfrac{f(1-\cos h)}{h^2}\to\dfrac12</script>，仍然遗漏了左边的折角。

**分母太大。** 令 <script type="math/tex">u=h-\sin h</script>，则 <script type="math/tex">u\sim\dfrac{h^3}6</script>。虽然 <script type="math/tex">u</script> 能取两种符号，<script type="math/tex">\dfrac{|u|}{h^2}\to0</script> 却只说明分子比 <script type="math/tex">h^2</script> 小，不能证明绝对值函数可导。

**没有用到点值。** 若非零处恒取 <script type="math/tex">1</script>，零点取 <script type="math/tex">0</script>，则 <script type="math/tex">f(2h)-f(h)</script> 恒为零。函数在原点甚至不连续。

**练习。** 在 <script type="math/tex">f(0)=0</script> 的前提下，为什么 <script type="math/tex">\lim_{h\to0}\dfrac{f(1-e^h)}h</script> 存在且有限，等价于 <script type="math/tex">f</script> 在零点可导？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

写出反向换元，检查增量比是否有非零极限。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">u=1-e^h</script>，则 <script type="math/tex">h=\ln(1-u)</script>。零点两边足够小的 <script type="math/tex">u</script> 都有对应的 <script type="math/tex">h</script>。又有

<script type="math/tex; mode=display">\begin{gathered}\dfrac{f(1-e^h)}h\\=\dfrac{f(u)-f(0)}u\cdot\dfrac uh.\end{gathered}</script>

第二个因子趋于 <script type="math/tex">-1</script>，因此可乘也可除。两种极限同时存在，变形后极限等于 <script type="math/tex">-f^{\prime}(0)</script>。如果没有给定 <script type="math/tex">f(0)</script>，还得另查点值。

</details>

### 台阶上的跳跃会影响端点导数吗

令 <script type="math/tex">f(0)=0</script>。在 <script type="math/tex">\dfrac1{n+1}\lt x\le\dfrac1n</script> 上规定 <script type="math/tex">f(x)=\dfrac1n</script>，其中 <script type="math/tex">n</script> 为正整数。求 <script type="math/tex">f^{\prime}_+(0)</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

固定一个台阶，找出高度与横坐标之比的上下界。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在第 <script type="math/tex">n</script> 级台阶上，

<script type="math/tex; mode=display">1\le\dfrac{f(x)}x\lt 1+\dfrac1n.</script>

当 <script type="math/tex">x\to0^+</script> 时对应的 <script type="math/tex">n\to\infty</script>。夹挤得到右导数 <script type="math/tex">1</script>。各个台阶交界处仍有跳跃，端点差商只取决于它们相对原点的高度。

</details>

### 两个端点都移动的割线

取 <script type="math/tex">a\lt 0\lt b</script>，记 <script type="math/tex">D(t)=\dfrac{f(t)-f(0)}t</script>。在总高度差中加减 <script type="math/tex">f(0)</script>，就有

<script type="math/tex; mode=display">\begin{gathered}\dfrac{f(b)-f(a)}{b-a}\\=\dfrac{-a}{b-a}D(a)+\dfrac b{b-a}D(b).\end{gathered}</script>

例如 <script type="math/tex">a=-2,b=3</script> 时，两段的权重依次为 <script type="math/tex">\dfrac25,\dfrac35</script>。只要两端分居零点两边，权重就都为正且和为一。若 <script type="math/tex">f</script> 在零点可导，即使两端靠近的速度不同，整段斜率仍被夹在两个趋于 <script type="math/tex">f^{\prime}(0)</script> 的斜率之间。

**同侧也一定成立吗？** 令 <script type="math/tex">f(0)=0</script>，非零处 <script type="math/tex">f(t)=t^2\sin\dfrac1t</script>。考察

<script type="math/tex; mode=display">a_n=\dfrac1{2n\pi+\frac\pi2},\quad b_n=\dfrac1{2n\pi}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分别求 <script type="math/tex">f(a_n),f(b_n)</script>。比较整段斜率与零点导数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">|f(t)|\le t^2</script> 可知 <script type="math/tex">f^{\prime}(0)=0</script>。但 <script type="math/tex">f(a_n)=a_n^2</script>，<script type="math/tex">f(b_n)=0</script>，所以

<script type="math/tex; mode=display">\begin{gathered}\dfrac{f(b_n)-f(a_n)}{b_n-a_n}\\=-\dfrac2\pi\cdot\dfrac{2n\pi}{2n\pi+\frac\pi2}\to-\dfrac2\pi.\end{gathered}</script>

两点都在右边，插入零点后会出现负权重，原来的夹挤失效。

</details>

## 尖角、振荡与高阶可导的判别

### 绝对值在什么地方产生折角

设 <script type="math/tex">f</script> 在 <script type="math/tex">a</script> 可导。若 <script type="math/tex">f(a)\ne0</script>，由连续性可知附近符号固定，故 <script type="math/tex">|f|</script> 在 <script type="math/tex">a</script> 的导数为 <script type="math/tex">\operatorname{sgn}(f(a))f^{\prime}(a)</script>。

若 <script type="math/tex">f(a)=0</script>，证明 <script type="math/tex">|f|</script> 在 <script type="math/tex">a</script> 可导当且仅当 <script type="math/tex">f^{\prime}(a)=0</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把 <script type="math/tex">f(a+h)</script> 写成 <script type="math/tex">h</script> 乘以一个有极限的因子，分别算两侧差商。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由可导性，<script type="math/tex">f(a+h)=h[f^{\prime}(a)+\varepsilon(h)]</script>，其中 <script type="math/tex">\varepsilon(h)\to0</script>。取绝对值后再除以 <script type="math/tex">h</script>，右极限为 <script type="math/tex">|f^{\prime}(a)|</script>，左极限为 <script type="math/tex">-|f^{\prime}(a)|</script>。两者相等恰好要求 <script type="math/tex">f^{\prime}(a)=0</script>，此时新导数也为零。

所以 <script type="math/tex">|x|</script> 有尖角，<script type="math/tex">|x^2|=x^2</script> 却很光滑。这个判别以原函数可导为前提。检查折角时，先找零点，再检查这些点的斜率。

</details>

再令 <script type="math/tex">F(x)=|x-a|g(x)</script>，只要求 <script type="math/tex">g</script> 在 <script type="math/tex">a</script> 连续。什么条件下 <script type="math/tex">F</script> 可导？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

直接用 <script type="math/tex">F(a)=0</script>，无需先求 <script type="math/tex">g</script> 的导数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

差商为 <script type="math/tex">\dfrac{|h|}h g(a+h)</script>，右极限为 <script type="math/tex">g(a)</script>，左极限为 <script type="math/tex">-g(a)</script>。因此可导当且仅当 <script type="math/tex">g(a)=0</script>，此时导数为零。比如取 <script type="math/tex">g(x)=x-a</script>，差商就是 <script type="math/tex">|h|</script>。

连续性不能漏掉。若 <script type="math/tex">g(a)=0</script>，其余各点取 <script type="math/tex">1</script>，乘积仍是 <script type="math/tex">|x-a|</script>。作为对照，若 <script type="math/tex">g(x)=(x-a)v(x)</script>，只要 <script type="math/tex">v</script> 在 <script type="math/tex">a</script> 连续，约去步长后就得到 <script type="math/tex">g^{\prime}(a)=v(a)</script>。

</details>

### 两个不光滑因子在同一点为零

<script type="math/tex">\sqrt[3]{x^3}=x</script>，而 <script type="math/tex">\sqrt[3]{x^2}=|x|^{\frac23}</script> 在零点没有有限导数。判断根式的可导性要看开方后剩余的幂次。试找出下式的全部不可导点。

<script type="math/tex; mode=display">|x^3-4x|\sqrt[3]{x^2-2x-8}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分别分解两个多项式。把可疑点合并，再单独处理两个因子同时为零的位置。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

两个多项式分别是 <script type="math/tex">x(x-2)(x+2)</script> 与 <script type="math/tex">(x-4)(x+2)</script>。可疑点为 <script type="math/tex">-2,0,2,4</script>。

在 <script type="math/tex">0,2</script>，绝对值内部都是简单零点，另一因子光滑且非零，折角保留。在 <script type="math/tex">4</script>，绝对值因子非零，立方根部分的差商大小与 <script type="math/tex">|h|^{-\frac23}</script> 同阶，没有有限导数。

在 <script type="math/tex">-2</script> 处令 <script type="math/tex">x=-2+h</script>，记 <script type="math/tex">A(h)=|(h-2)(h-4)|</script>。约掉差商中的 <script type="math/tex">|h|</script> 后，差商的绝对值为

<script type="math/tex; mode=display">A(h)\sqrt[3]{|h(h-6)|}.</script>

因为 <script type="math/tex">A(h)\to8</script>，而根式趋于零，所以乘积趋于零。两个因子相乘后大小与 <script type="math/tex">|h|^{\frac43}</script> 同阶，除以步长还剩正幂。因此不可导点恰为 <script type="math/tex">\lbrace0,2,4\rbrace</script>。

</details>

### 可导与导函数连续相差多远

设 <script type="math/tex">f(0)=0</script>，非零时 <script type="math/tex">f(x)=x^2\sin\dfrac1x</script>。判断它在零点是否连续、是否可导、导函数是否连续，并写出局部线性近似。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

前两个问题只看函数值和零点差商。最后一个问题要在非零处实际求导。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">|f(x)|\le x^2</script> 可知连续。差商 <script type="math/tex">h\sin\dfrac1h\to0</script>，所以 <script type="math/tex">f^{\prime}(0)=0</script>，线性近似为零，余项满足 <script type="math/tex">f(h)=o(h)</script>。

当 <script type="math/tex">x\ne0</script> 时，

<script type="math/tex; mode=display">f^{\prime}(x)=2x\sin\dfrac1x-\cos\dfrac1x.</script>

第一项趋于零，第二项在 <script type="math/tex">\dfrac1x=2k\pi</script> 与 <script type="math/tex">\dfrac1x=(2k+1)\pi</script> 时分别为 <script type="math/tex">-1</script> 和 <script type="math/tex">1</script>。导函数在原点不连续。

</details>

**提高幂次。** 令 <script type="math/tex">m</script> 为正整数，非零处改成 <script type="math/tex">f(x)=x^m\sin\dfrac1x</script>，仍补 <script type="math/tex">f(0)=0</script>。先在非零处计算

<script type="math/tex; mode=display">\begin{aligned}f^{\prime}(x)&=mx^{m-1}\sin\dfrac1x\\&\quad-x^{m-2}\cos\dfrac1x.\end{aligned}</script>

| 零点要满足的性质 | 最低幂次 |
| --- | --- |
| 一阶可导 | <script type="math/tex">m=2</script> |
| 导函数连续 | <script type="math/tex">m=3</script> |
| 二阶可导 | <script type="math/tex">m=4</script> |

一阶差商的振幅是 <script type="math/tex">|h|^{m-1}</script>。当 <script type="math/tex">m=1</script> 时，令 <script type="math/tex">\dfrac1h</script> 依次沿 <script type="math/tex">2k\pi</script> 和 <script type="math/tex">2k\pi+\dfrac\pi2</script> 取值，正弦给出 <script type="math/tex">0</script> 和 <script type="math/tex">1</script>。当 <script type="math/tex">m\ge2</script> 时，零点导数为零。

要让导函数连续，余弦项中的 <script type="math/tex">x^{m-2}</script> 也得趋零。要让二阶导数存在，还需把 <script type="math/tex">f^{\prime}(x)-f^{\prime}(0)</script> 除以 <script type="math/tex">x</script>，最低幂次降到 <script type="math/tex">m-3</script>。在临界情形 <script type="math/tex">m=3</script>，余弦项仍在两个值之间振荡。

### 一个点斜率为正，附近一定递增吗

若 <script type="math/tex">f^{\prime}(a)\gt 0</script>，则足够靠近 <script type="math/tex">a</script> 时，差商为正。因此左边点的函数值小于 <script type="math/tex">f(a)</script>，右边点的函数值大于 <script type="math/tex">f(a)</script>。这只比较了其他点与固定基点。

试取 <script type="math/tex">f(0)=0</script>，当 <script type="math/tex">x\ne0</script> 时令

<script type="math/tex; mode=display">f(x)=x+2x^2\sin\dfrac1x.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

求出零点导数，再找出任意靠近零点的正、负斜率。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

零点差商为 <script type="math/tex">1+2h\sin\dfrac1h\to1</script>。在非零处，

<script type="math/tex; mode=display">\begin{aligned}f^{\prime}(x)&=1+4x\sin\dfrac1x\\&\quad-2\cos\dfrac1x.\end{aligned}</script>

取 <script type="math/tex">x_n=\dfrac1{2n\pi}</script> 得斜率 <script type="math/tex">-1</script>，取 <script type="math/tex">z_n=\dfrac1{(2n+1)\pi}</script> 得斜率 <script type="math/tex">3</script>。两列都趋零。单调递增函数的差商非负，单调递减函数的差商非正，因此这个函数在零点的任何邻域内都不单调。

</details>

### 导数可以振荡，为何不能跳过中间值

**达布定理。** 若 <script type="math/tex">f</script> 在包含 <script type="math/tex">[a,b]</script> 的开区间上可导，且 <script type="math/tex">f^{\prime}(a)\lt \lambda\lt f^{\prime}(b)</script>，则存在 <script type="math/tex">c\in(a,b)</script> 使 <script type="math/tex">f^{\prime}(c)=\lambda</script>。例如平方函数在 <script type="math/tex">0,1</script> 的斜率为 <script type="math/tex">0,2</script>，在 <script type="math/tex">\dfrac12</script> 处取到斜率 <script type="math/tex">1</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

减去一条斜率为 <script type="math/tex">\lambda</script> 的直线。新函数能否在区间端点取得最小值？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">F(x)=f(x)-\lambda x</script>。它在闭区间上连续，必然取得最小值。由于 <script type="math/tex">F^{\prime}(a)\lt 0</script>，从左端向右走一小步，函数值下降。又因 <script type="math/tex">F^{\prime}(b)\gt 0</script>，从右端向左走一小步，函数值也下降。

最小值只可能在内点 <script type="math/tex">c</script> 取得。此处右差商非负，左差商非正，导数存在就只能为零。故 <script type="math/tex">F^{\prime}(c)=0</script>，得到 <script type="math/tex">f^{\prime}(c)=\lambda</script>。若端点斜率反向排列，对 <script type="math/tex">-f</script> 作同样证明即可。

</details>

证明用到了原函数的连续性。导函数即便像前面的振荡例子那样不连续，也会取遍中间值。若左右极限为不同的有限数，在它们之间挑一个异于该点导数的值，足够小的邻域内就取不到它，与达布定理矛盾。

### 进阶练习一　左右拼接到第三阶

当 <script type="math/tex">x\le0</script> 时令 <script type="math/tex">f(x)=e^x-1-x</script>。当 <script type="math/tex">x\gt 0</script> 时令

<script type="math/tex; mode=display">\begin{aligned}f(x)&=a\sin x+b(1-\cos x)\\&\quad+cx^3.\end{aligned}</script>

求使 <script type="math/tex">f^{(3)}(0)</script> 存在的 <script type="math/tex">a,b,c</script>，并判断 <script type="math/tex">f^{(4)}(0)</script> 是否存在。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

两侧表达式都能光滑延拓到零点。先对齐点值，再依次核对各阶单侧导数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

两边的点值都接到零。左侧表达式在零点的一、二、三阶导数依次为 <script type="math/tex">0,1,1</script>，右侧对应为 <script type="math/tex">a,b,-a+6c</script>。逐阶相等要求

<script type="math/tex; mode=display">a=0,\quad b=1,\quad c=\dfrac16.</script>

在这些参数下，三阶导函数已经连续拼接。再对它作差商，左边得到 <script type="math/tex">1</script>，右边得到 <script type="math/tex">-1</script>，故四阶导数不存在。

</details>

### 进阶练习二　函数值足够小能推出高阶可导吗

设 <script type="math/tex">f(0)=0</script>，当 <script type="math/tex">x\ne0</script> 时令 <script type="math/tex">f(x)=x^5\sin\dfrac1x</script>。以下哪一项成立？

- A　一阶导数在零点不存在。
- B　二阶导数在零点不存在。
- C　一、二阶导数在零点都为零，三阶导数不存在。
- D　由 <script type="math/tex">f(x)=o(x^4)</script> 可推出 <script type="math/tex">f^{(3)}(0)=0</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

每求高一阶导数，就把上一阶导函数当成新的差商对象。留意正弦求导产生的负幂。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

选 C。首先 <script type="math/tex">\left|\dfrac{f(x)}x\right|\le|x|^4</script>，故 <script type="math/tex">f^{\prime}(0)=0</script>，排除 A。非零处有

<script type="math/tex; mode=display">\begin{aligned}f^{\prime}(x)&=5x^4\sin\dfrac1x\\&\quad-x^3\cos\dfrac1x.\end{aligned}</script>

除以 <script type="math/tex">x</script> 后两项仍趋于零，故 <script type="math/tex">f^{\prime\prime}(0)=0</script>，排除 B。非零处继续求导得

<script type="math/tex; mode=display">\begin{aligned}f^{\prime\prime}(x)&=20x^3\sin\dfrac1x\\&\quad-8x^2\cos\dfrac1x\\&\quad-x\sin\dfrac1x.\end{aligned}</script>

再除以 <script type="math/tex">x</script>，最后一项成为 <script type="math/tex">-\sin\dfrac1x</script>。令 <script type="math/tex">\dfrac1x</script> 分别取 <script type="math/tex">2n\pi+\dfrac\pi2</script> 与 <script type="math/tex">2n\pi+\dfrac{3\pi}2</script>，三阶差商分别趋于 <script type="math/tex">-1</script> 和 <script type="math/tex">1</script>。所以三阶导数不存在。

虽然 <script type="math/tex">f(x)=o(x^4)</script> 成立，它只控制函数值，不能控制逐次求导后出现的振荡。D 被这个例子直接否定。

</details>

### 进阶练习三　绝对值乘上正弦差

令 <script type="math/tex">f(x)=|x|(\sin x-ax)</script>，其中 <script type="math/tex">a</script> 是实常数。若 <script type="math/tex">f^{(3)}(0)</script> 存在，求 <script type="math/tex">a</script> 和 <script type="math/tex">f^{(3)}(0)</script>，再判断四阶导数是否存在。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分别写出左、右两支的光滑表达式。三阶导数存在的前提是二阶导数已经存在。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

右支为 <script type="math/tex">x(\sin x-ax)</script>，左支取相反数。两支在零点的值和一阶导数都为零。二阶单侧值分别为 <script type="math/tex">2(1-a)</script> 与 <script type="math/tex">-2(1-a)</script>，相等要求 <script type="math/tex">a=1</script>。

此时右支展开从 <script type="math/tex">-\dfrac{x^4}6</script> 开始，左支从 <script type="math/tex">\dfrac{x^4}6</script> 开始。两支各自解析，逐阶比较可知前三阶导数都拼成零。因此 <script type="math/tex">f^{(3)}(0)=0</script>。四阶左值为 <script type="math/tex">4</script>，右值为 <script type="math/tex">-4</script>，四阶导数不存在。

</details>

### 进阶练习四　导数的右极限与右导数

设 <script type="math/tex">f</script> 在 <script type="math/tex">[0,1]</script> 上连续，在 <script type="math/tex">(0,1)</script> 内可导。若 <script type="math/tex">\lim_{x\to0^+}f^{\prime}(x)=A</script>，证明 <script type="math/tex">f^{\prime}_+(0)=A</script>。若只知右导数存在，能否反推导函数的右极限存在？原命题能否省去右连续？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把中值定理用在 <script type="math/tex">[0,x]</script> 上。两个反例分别试着保留振荡、只改端点值。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

对任意 <script type="math/tex">0\lt x\lt 1</script>，存在 <script type="math/tex">0\lt \xi_x\lt x</script> 使得

<script type="math/tex; mode=display">\dfrac{f(x)-f(0)}x=f^{\prime}(\xi_x).</script>

当 <script type="math/tex">x\to0^+</script> 时，<script type="math/tex">\xi_x\to0^+</script>，右边趋于 <script type="math/tex">A</script>，故右导数等于 <script type="math/tex">A</script>。

反向不成立。取零点补零的 <script type="math/tex">x^2\sin\dfrac1x</script>，前面两列使余弦取相反值的点全在右侧，右导数为零而导函数没有右极限。也可以用 <script type="math/tex">x^3\sin\dfrac1{x^2}</script>，求导后仍有振幅不衰减的余弦项。

若去掉右连续，令 <script type="math/tex">f(0)=0</script>，<script type="math/tex">x\gt 0</script> 时取 <script type="math/tex">1+x</script>。内部导数恒为 <script type="math/tex">1</script>，右差商却是 <script type="math/tex">\dfrac1x+1</script>，没有有限极限。

</details>

记号 <script type="math/tex">C^1[a,b]</script> 要求函数连续，内部导函数连续并能连续延拓到两端。判断一道题时，先辨明它问的是某一点的差商、附近各点的导数，还是导函数本身的连续性。

[上一篇：一致逼近：伯恩斯坦多项式与重积分换元](/notes/engineering-math-limits-11/) · [下一篇：求导法则：复合函数、反函数与曲线切线](/notes/engineering-math-derivatives-02/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
