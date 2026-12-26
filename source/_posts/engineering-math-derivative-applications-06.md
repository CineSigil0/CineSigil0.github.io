---
title: 导数应用自测：零点、极值与插值误差
date: 2026-12-26 10:30:00
description: 从积分为零寻找第三个零点，分离参数判断根数，比较局部与全局极小值，最后用三点插值求出最小误差界。
categories: [工科数学分析]
tags: [导数的应用, 罗尔定理, 极值, 插值误差]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/derivative-root-threshold.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

一条曲线从横轴出发，最后又回到横轴。如果横轴上下的面积恰好抵消，能否找到一个点，让二阶导数等于函数值的四倍？先在纸上标出确定存在的零点。多找出一个零点，就能多做一次推导。

## 从零点和相消条件反推解题方法

### 面积抵消，能多找到几个零点

设 <script type="math/tex">f</script> 在 <script type="math/tex">[0,2]</script> 连续，在 <script type="math/tex">(0,2)</script> 内二阶可导，且

<script type="math/tex; mode=display">\begin{gathered}f(0)=f(2)=0,\\\int_0^2 f(x)\thinspace\mathrm dx=0.\end{gathered}</script>

证明存在 <script type="math/tex">\xi\in(0,2)</script>，使 <script type="math/tex">f^{\prime\prime}(\xi)-4f(\xi)=0</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先找内部零点 <script type="math/tex">c</script>，再把目标写成 <script type="math/tex">h^{\prime}+2h</script>。怎样选 <script type="math/tex">h</script>，让两次求导产生的一阶项恰好抵消？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

若 <script type="math/tex">f</script> 恒为零，任一内点都满足条件。否则，假如 <script type="math/tex">f</script> 处处非负，只要有一点为正，连续性就保证有一小段为正，积分也会为正。同理可排除处处非正。于是函数有正有负，由介值定理可取 <script type="math/tex">c\in(0,2)</script> 使 <script type="math/tex">f(c)=0</script>。

第一步，令 <script type="math/tex">h=f^{\prime}-2f</script>，则 <script type="math/tex">h^{\prime}+2h=f^{\prime\prime}-4f</script>。为了找到 <script type="math/tex">h</script> 的两个零点，构造 <script type="math/tex">F(x)=e^{-2x}f(x)</script>，它的导数为

<script type="math/tex; mode=display">F^{\prime}(x)=e^{-2x}h(x).</script>

原来的三个零点都保留下来。在 <script type="math/tex">[0,c]</script> 和 <script type="math/tex">[c,2]</script> 上分别用罗尔定理，得到 <script type="math/tex">0\lt u\lt c\lt v\lt 2</script>，且 <script type="math/tex">h(u)=h(v)=0</script>。

第二步，令 <script type="math/tex">G(x)=e^{2x}h(x)</script>。由于 <script type="math/tex">u,v</script> 都在原区间内部，<script type="math/tex">f</script> 在这里二阶可导，故 <script type="math/tex">G</script> 在 <script type="math/tex">[u,v]</script> 连续、内部可导。再用罗尔定理，有 <script type="math/tex">\xi\in(u,v)</script> 满足

<script type="math/tex; mode=display">\begin{aligned}0&=G^{\prime}(\xi)\\&=e^{2\xi}[f^{\prime\prime}(\xi)-4f(\xi)].\end{aligned}</script>

指数因子恒正，括号只能为零。整个证明都没有对端点 <script type="math/tex">0,2</script> 处的导数提出要求。

</details>

**去掉积分条件。** 如果只保留两端函数值为零，上面的结论还能成立吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

试一条开口向下的抛物线，让它在整个开区间都高于横轴。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">f(x)=x(2-x)</script>。区间内部有 <script type="math/tex">f(x)\gt 0</script>，而 <script type="math/tex">f^{\prime\prime}(x)=-2</script>，于是 <script type="math/tex">f^{\prime\prime}(x)-4f(x)\lt 0</script>。积分条件提供了把区间分成两段所需的第三个零点。

</details>

### 极限有限，分子必须消去哪几项

若下式有有限实数极限，求 <script type="math/tex">a,b</script> 与极限值。

<script type="math/tex; mode=display">\lim_{x\to0}\dfrac{e^x-1-ax-bx^2}{x^3}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把分子记为 <script type="math/tex">N(x)</script>。若 <script type="math/tex">\frac{N(x)}{x^3}</script> 有界，<script type="math/tex">\frac{N(x)}x</script> 和 <script type="math/tex">\frac{N(x)}{x^2}</script> 各趋于什么？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

有限极限保证在零点附近有 <script type="math/tex">N(x)=O(x^3)</script>，即存在固定常数 <script type="math/tex">M</script> 使 <script type="math/tex">|N(x)|\le M|x|^3</script>。用[泰勒展开](/notes/engineering-math-derivative-applications-02/)写成

<script type="math/tex; mode=display">\begin{aligned}N(x)&=(1-a)x\\&\quad+\left(\dfrac12-b\right)x^2\\&\quad+\dfrac{x^3}6+o(x^3).\end{aligned}</script>

除以 <script type="math/tex">x</script> 后极限为零，所以 <script type="math/tex">a=1</script>。去掉该项再除以 <script type="math/tex">x^2</script>，得到 <script type="math/tex">b=\frac12</script>。最后才除以 <script type="math/tex">x^3</script>，所求极限为 <script type="math/tex">\frac16</script>。

只用 <script type="math/tex">e^x-1\sim x</script> 可以识别一次项，却看不到一次项相消后究竟还剩多少。

</details>

### 函数偶尔下降，会不会多出零点

设 <script type="math/tex">f(x)=kx+\sin x</script>。先证明当 <script type="math/tex">k\ge1</script> 时，实轴上恰有一个零点。再将条件放宽到 <script type="math/tex">k\gt 0</script>，找出仍然只有一个零点的全部 <script type="math/tex">k</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

原点总是零点，且函数是奇函数。把正根条件改写成一条水平线与固定曲线相交，比较第一座波峰与后面各座波峰的高度。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

若 <script type="math/tex">k\ge1</script>，则 <script type="math/tex">f^{\prime}(x)=k+\cos x\ge0</script>，并且导数在任何正长度区间上都不恒为零。因此 <script type="math/tex">f</script> 严格递增，零点只有原点。

对于一般的 <script type="math/tex">k\gt 0</script>，只需排除正根。对 <script type="math/tex">x\gt 0</script> 令 <script type="math/tex">q(x)=-\frac{\sin x}x</script>。正根恰对应 <script type="math/tex">q(x)=k</script>。在 <script type="math/tex">(0,\pi)</script> 上 <script type="math/tex">q\lt 0</script>，第一段正波形出现在 <script type="math/tex">(\pi,2\pi)</script>。

这段中 <script type="math/tex">q(\frac{3\pi}2)=\frac2{3\pi}</script>。以后每段正波形都有 <script type="math/tex">x\ge3\pi</script>，故高度至多为 <script type="math/tex">\frac1{3\pi}</script>。全局最高点必在第一段。

求导得 <script type="math/tex">q^{\prime}(x)=\frac{H(x)}{x^2}</script>，其中 <script type="math/tex">H(x)=\sin x-x\cos x</script>。因 <script type="math/tex">H^{\prime}(x)=x\sin x\lt 0</script>，且 <script type="math/tex">H(\pi)=\pi</script>、<script type="math/tex">H(\frac{3\pi}2)=-1</script>，此段只有一个峰顶 <script type="math/tex">r</script>，并且

<script type="math/tex; mode=display">\pi\lt r\lt \dfrac{3\pi}2,\qquad\tan r=r.</script>

由 <script type="math/tex">\sin r=r\cos r</script> 得峰高 <script type="math/tex">q(r)=-\cos r</script>。曲线从零连续上升到这个高度，故唯一零点的充要条件是 <script type="math/tex">k\gt -\cos r</script>。取等时已经多出 <script type="math/tex">\pm r</script> 两个零点。

</details>

![负正弦除以自变量的第一段正波峰及其后的衰减波形](/images/engineering-math/derivative-root-threshold.webp)

*图 1　橙色虚线刚好碰到第一座波峰。把它上移一点，所有正交点都消失。图从 <script type="math/tex">\pi</script> 画起，之前的正半轴上曲线始终低于零。*

### 换一道题，先写哪一行

把解答合上，挑一行写出第一步，再解释它需要哪些条件。最容易漏掉的是中值点所在的区间和取等时的情形。

| 题面给出的信息 | 可以先做的检查 |
| --- | --- |
| 积分平均等于端点值 | 减去平均值，找另一个同值点 |
| 只给一个端点零值 | 找能用[罗尔定理](/notes/engineering-math-derivative-applications-01/)的小区间 |
| 已知某点严格极大 | 邻近的斜率能否[反复变号](/notes/engineering-math-derivative-applications-04/) |
| 参数控制零点个数 | 分离参数，检查峰顶能否取到 |
| 两端为零且积分为零 | 按顺序标出 <script type="math/tex">u,c,v</script>，再圈出 <script type="math/tex">\xi</script> 的范围 |

## 五道综合题，辨别凹凸、渐近线与最优误差界

### 一、严格凸允许二阶导数在哪些位置为零

设 <script type="math/tex">f</script> 在开区间 <script type="math/tex">I</script> 上二阶可导，且 <script type="math/tex">f^{\prime\prime}\ge0</script>。证明 <script type="math/tex">f</script> 严格凸，当且仅当 <script type="math/tex">f^{\prime\prime}</script> 不在任何非空开子区间上恒为零。再举一个二阶导数有孤立零点的例子。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先由中值定理说明 <script type="math/tex">f^{\prime}</script> 不减。若 <script type="math/tex">u\lt v</script> 却有 <script type="math/tex">f^{\prime}(u)=f^{\prime}(v)</script>，夹在中间的导数值还能变化吗？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">f^{\prime\prime}\ge0</script>，对 <script type="math/tex">f^{\prime}</script> 应用中值定理得到 <script type="math/tex">f^{\prime}</script> 不减。若两端导数相等，整个 <script type="math/tex">[u,v]</script> 上的导数就相同，因而 <script type="math/tex">(u,v)</script> 上 <script type="math/tex">f^{\prime\prime}</script> 恒为零。排除这种区间，便有 <script type="math/tex">f^{\prime}</script> 严格递增。

任取 <script type="math/tex">u\lt w\lt v</script>，对 <script type="math/tex">f</script> 在相邻两段上用中值定理。左段的中值点小于右段的中值点，所以

<script type="math/tex; mode=display">\begin{gathered}\dfrac{f(w)-f(u)}{w-u}\\\lt \dfrac{f(v)-f(w)}{v-w}.\end{gathered}</script>

交叉相乘并整理，得到曲线在 <script type="math/tex">w</script> 处严格低于端点弦，即严格凸。

反过来，若某开子区间上 <script type="math/tex">f^{\prime\prime}</script> 恒为零，两次应用中值定理便知 <script type="math/tex">f^{\prime}</script> 为常数、<script type="math/tex">f</script> 在该段是直线，弦上处处取等，违反严格凸。

例如 <script type="math/tex">f(x)=x^4</script> 有 <script type="math/tex">f^{\prime\prime}(x)=12x^2</script>，仅在零点取零，仍满足严格凸条件。

</details>

### 二、只知道原点附近的导数，能否判定拐点

设 <script type="math/tex">f</script> 在零点附近三次连续可导，且 <script type="math/tex">f^{\prime}(0)=f^{\prime\prime}(0)=0</script>。分别添加下面三个条件，判断 <script type="math/tex">(0,f(0))</script> 是否一定是拐点，并说明零点处能否有极值。

1. <script type="math/tex">f^{\prime\prime\prime}(0)\gt 0</script>。
2. <script type="math/tex">f^{\prime\prime\prime}(0)=0</script>。
3. 充分靠近零的所有非零点都满足 <script type="math/tex">f^{\prime}(x)\gt 0</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

极值要比较 <script type="math/tex">f(x)</script> 与 <script type="math/tex">f(0)</script>，拐点要看两侧的凹向。第三种情形尝试让 <script type="math/tex">f^{\prime}</script> 保持为正，却在每一侧都反复起伏。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**条件一保证拐点，排除极值。** 由 <script type="math/tex">f^{\prime\prime}(x)=f^{\prime\prime\prime}(0)x+o(x)</script>，二阶导数在两侧异号。又有

<script type="math/tex; mode=display">\begin{gathered}f(x)-f(0)\\=\dfrac{f^{\prime\prime\prime}(0)}6x^3+o(x^3),\end{gathered}</script>

函数值从低于 <script type="math/tex">f(0)</script> 变为高于它，故没有局部极值。

**条件二不足以判断。** 取 <script type="math/tex">x^4</script> 得严格极小，取 <script type="math/tex">-x^4</script> 得严格极大，二者都没有拐点。换成 <script type="math/tex">x^5</script>，零点是拐点且没有极值。

**条件三排除极值，但不能保证拐点。** 由导数符号，函数在零点附近严格递增。设 <script type="math/tex">g(0)=0</script>，在 <script type="math/tex">t\ne0</script> 时取

<script type="math/tex; mode=display">g(t)=t^8\left(2+\sin\dfrac1{t^2}\right),</script>

再令 <script type="math/tex">f(x)=\int_0^x g(t)\thinspace\mathrm dt</script>。因为 <script type="math/tex">g</script> 连续，<script type="math/tex">f^{\prime}=g</script>，在非零点严格为正。由零点差商得 <script type="math/tex">f^{\prime\prime}(0)=0</script>。对 <script type="math/tex">x\ne0</script> 求导，

<script type="math/tex; mode=display">\begin{aligned}f^{\prime\prime}(x)&=8x^7\left(2+\sin\dfrac1{x^2}\right)\\&\quad-2x^5\cos\dfrac1{x^2}.\end{aligned}</script>

令 <script type="math/tex">x=\pm\frac1{\sqrt{n\pi}}</script>。在每一侧，第二项随整数 <script type="math/tex">n</script> 的奇偶变号，且当 <script type="math/tex">n</script> 足够大时压过第一项。于是左右任一侧都找不到紧贴零点且凹向固定的小区间。

最后检查光滑性。由 <script type="math/tex">f^{\prime\prime}(x)=O(|x|^5)</script> 得 <script type="math/tex">f^{\prime\prime\prime}(0)=\lim_{x\to0}\frac{f^{\prime\prime}(x)}x=0</script>。非零点再求导，最低阶振荡项含有因子 <script type="math/tex">x^2</script>，故 <script type="math/tex">f^{\prime\prime\prime}(x)\to0</script>，确实满足三次连续可导。

</details>

用数值再检查一次。<script type="math/tex">x^3</script> 和 <script type="math/tex">x^4</script> 在原点的一、二阶导数都为零。代入 <script type="math/tex">-0.1</script> 与 <script type="math/tex">0.1</script>，三次函数分别取 <script type="math/tex">-0.001</script> 和 <script type="math/tex">0.001</script>，四次函数两边都取 <script type="math/tex">0.0001</script>。再看 <script type="math/tex">6x</script> 与 <script type="math/tex">12x^2</script> 的符号，就能把拐点和极小点分开。

### 三、对数的两个边界，哪一个给出竖直渐近线

求下列函数的定义域和全部渐近线。

<script type="math/tex; mode=display">y=(x-2)\ln\dfrac{2x-1}{x-2}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

真数必须为正。检查两个有限端点时保留外面的因子。无穷远处先把真数写成常数加小量。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

分子、分母同号，定义域为 <script type="math/tex">(-\infty,\frac12)\cup(2,+\infty)</script>。

从左侧趋近 <script type="math/tex">\frac12</script> 时，对数趋于负无穷，外面的因子趋于 <script type="math/tex">-\frac32</script>，乘积趋于正无穷。因此 <script type="math/tex">x=\frac12</script> 是竖直渐近线。

当 <script type="math/tex">x\to2^+</script> 时令 <script type="math/tex">u=x-2</script>，得

<script type="math/tex; mode=display">\begin{gathered}y=u\ln\left(2+\dfrac3u\right)\\=u\ln(2u+3)-u\ln u\\\to0.\end{gathered}</script>

虽然原式在 <script type="math/tex">2</script> 处没有定义，但曲线右支的高度趋于零，这里没有竖直渐近线。

在正、负无穷方向，令 <script type="math/tex">t=\frac3{2(x-2)}</script>。由 <script type="math/tex">\ln(1+t)=t+o(t)</script> 得

<script type="math/tex; mode=display">\begin{gathered}y-(x-2)\ln2\\=(x-2)\ln(1+t)\to\dfrac32.\end{gathered}</script>

两端共用斜渐近线 <script type="math/tex">y=(x-2)\ln2+\frac32</script>。定义域内部连续，两端斜率又都非零，故渐近线共两条。

</details>

### 四、新出现的极小点何时低于原点

设 <script type="math/tex">a\in\mathbb R</script>，考察

<script type="math/tex; mode=display">f_a(x)=x^6-3ax^4+3x^2.</script>

求全部局部极值点，并确定全局最小值在哪些位置取得。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

偶函数只需先看正半轴。用 <script type="math/tex">u=x^2</script> 找导数变号的位置，再借助驻点方程简化函数值。出现新极小点和它成为最低点，可能发生在不同参数处。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

求导得 <script type="math/tex">f_a^{\prime}(x)=6x(x^4-2ax^2+1)</script>。括号在零附近恒正，故原点始终是严格局部极小点。

若 <script type="math/tex">a\le1</script>，对 <script type="math/tex">u\ge0</script> 有

<script type="math/tex; mode=display">\begin{gathered}u^2-2au+1\\=(u-1)^2+2(1-a)u.\end{gathered}</script>

右边两项均非负，仅当 <script type="math/tex">a=1</script> 且 <script type="math/tex">u=1</script> 时多出零值，此处不变号。因此原点是唯一极值点，也是全局最小值点。

若 <script type="math/tex">a\gt 1</script>，令 <script type="math/tex">u_{\pm}=a\pm\sqrt{a^2-1}</script>。正半轴上导数符号依次为正、负、正。由偶性，<script type="math/tex">\pm\sqrt{u_{-}}</script> 为严格局部极大点，<script type="math/tex">\pm\sqrt{u_{+}}</script> 为严格局部极小点。

因为 <script type="math/tex">|x|\to\infty</script> 时 <script type="math/tex">f_a(x)\to+\infty</script>，只需比较三处局部极小值。原点高度为零。由 <script type="math/tex">2au_{+}=u_{+}^2+1</script>，消去 <script type="math/tex">a</script> 后得到

<script type="math/tex; mode=display">f_a(\pm\sqrt{u_{+}})=\dfrac{u_{+}(3-u_{+}^2)}2.</script>

在 <script type="math/tex">a\gt 1</script> 时，<script type="math/tex">u_{+}</script> 随 <script type="math/tex">a</script> 严格增大。取 <script type="math/tex">u_{+}=\sqrt3</script>，由驻点方程得到 <script type="math/tex">a=\frac2{\sqrt3}</script>。这才是最低点发生变化的参数。

</details>

| 参数范围 | 全局最小值点 |
| --- | --- |
| <script type="math/tex">a\lt \frac2{\sqrt3}</script> | <script type="math/tex">0</script> |
| <script type="math/tex">a=\frac2{\sqrt3}</script> | <script type="math/tex">0,\ \pm\sqrt{u_{+}}</script> |
| <script type="math/tex">a\gt \frac2{\sqrt3}</script> | <script type="math/tex">\pm\sqrt{u_{+}}</script> |

### 五、只知道二阶导数的界，怎样估计中间的函数值

设 <script type="math/tex">f</script> 在 <script type="math/tex">[-1,2]</script> 连续，内部二阶可导，且 <script type="math/tex">|f^{\prime\prime}|\le6</script>。求 <script type="math/tex">A,B</script>，使下式对所有这样的函数都成立，其中 <script type="math/tex">C</script> 是与 <script type="math/tex">f</script> 无关的有限常数。再求最小的 <script type="math/tex">C</script>。

<script type="math/tex; mode=display">|f(0)-Af(-1)-Bf(2)|\le C.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

任意陡的直线都满足二阶导数的限制。先代入常数函数和过原点的直线，再让插值误差在三个位置都为零。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

代入 <script type="math/tex">f(x)=M</script> 和 <script type="math/tex">f(x)=Mx</script>。实数 <script type="math/tex">M</script> 的绝对值可以任意大，因此它的系数必须消失。得到 <script type="math/tex">A+B=1</script>、<script type="math/tex">-A+2B=0</script>，解得 <script type="math/tex">A=\frac23</script>、<script type="math/tex">B=\frac13</script>。

记端点连线为 <script type="math/tex">L</script>。因为零点距左端的距离占总长的三分之一，<script type="math/tex">L(0)=\frac23 f(-1)+\frac13 f(2)</script>。取 <script type="math/tex">k</script> 使下式在零点也为零，

<script type="math/tex; mode=display">\begin{aligned}G(x)&=f(x)-L(x)\\&\quad-k(x+1)(x-2).\end{aligned}</script>

现在 <script type="math/tex">G</script> 在 <script type="math/tex">-1,0,2</script> 都为零。在相邻两段各用一次罗尔定理，得到两个不同的导数零点，再在它们之间用一次，得 <script type="math/tex">G^{\prime\prime}(\xi)=0</script>。所以 <script type="math/tex">2k=f^{\prime\prime}(\xi)</script>，进而 <script type="math/tex">|k|\le3</script>。

由 <script type="math/tex">G(0)=0</script>，误差绝对值为 <script type="math/tex">2|k|\le6</script>。最后取 <script type="math/tex">f(x)=3(x+1)(x-2)</script>，两端值为零，中间值为 <script type="math/tex">-6</script>，二阶导数恒为 <script type="math/tex">6</script>。它恰好达到上界，因此最小的 <script type="math/tex">C</script> 就是 <script type="math/tex">6</script>。

</details>

回头对照开头那道题。那里用面积抵消找到第三个零点，这里用待定系数造出第三个零点。两次证明都需要先把三个点按顺序写清楚，才能保证接下来找到的两个导数零点互不相同。

[上一篇：曲率与密切圆：从切线转角到曲率半径](/notes/engineering-math-derivative-applications-05/) · [下一篇：不定积分：原函数、积分常数与基本公式](/notes/engineering-math-indefinite-integrals-01/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
