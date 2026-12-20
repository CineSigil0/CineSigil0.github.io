---
title: 函数极限进阶：斯特林公式与周期平均
date: 2026-12-19 10:31:00
description: 用展开找出两项相减后留下的量，用 Wallis 积分确定阶乘近似中的常数，再从一个周期的面积推导带权积分的极限。
categories: [工科数学分析]
tags: [极限与连续, 斯特林公式, 周期平均, 中值定理]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/limit-period-average.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 从局部展开到阶乘的精确近似

<script type="math/tex">\sqrt{1+3x}-1</script> 在 <script type="math/tex">x\to0</script> 时趋于零。把它除以 <script type="math/tex">x</script>，结果会趋于零、留下常数，还是无限增大？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把根式与常数的差乘上共轭，先看分子里能提出几个 <script type="math/tex">x</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

对 <script type="math/tex">x\ne0</script>，有

<script type="math/tex; mode=display">\begin{gathered}\dfrac{\sqrt{1+3x}-1}x\\=\dfrac3{\sqrt{1+3x}+1}.\end{gathered}</script>

化简后的表达式在零点连续，所以极限是 <script type="math/tex">\dfrac32</script>。原来的差与 <script type="math/tex">x</script> 同阶。

</details>

若将根号内的 <script type="math/tex">3x</script> 换成 <script type="math/tex">3x^2</script>，分母仍为 <script type="math/tex">x</script>，答案怎样变化？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先保持分母不变，再试着也把分母换成 <script type="math/tex">x^2</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

乘共轭并约分后变成 <script type="math/tex">\dfrac{3x}{\sqrt{1+3x^2}+1}</script>，极限为零。若分母也换成 <script type="math/tex">x^2</script>，极限又回到 <script type="math/tex">\dfrac32</script>。分母选多大的量，决定了观察到哪一阶变化。

</details>

### 逐项计算和补点各需要什么条件

有限个函数都具有有限极限时，反复应用两项的四则运算法则，就能处理有限和、线性组合与有限积。正整数次幂是重复相乘，负整数次幂还要保证底数的极限非零。

若项数跟着变量增长，需要估计总误差。例如 <script type="math/tex">n</script> 个 <script type="math/tex">\dfrac1n</script> 相加恒为 <script type="math/tex">1</script>。无限级数逐项取极限也要另找依据，例如用一致收敛控制尾项。

若 <script type="math/tex">f</script> 在 <script type="math/tex">a</script> 的去心邻域内有定义，且左右极限都等于有限数 <script type="math/tex">L</script>，就可以令 <script type="math/tex">f(a)=L</script> 得到连续延拓。这个操作既能填补缺失值，也能修正已有的点值。例如 <script type="math/tex">x\ne0</script> 时 <script type="math/tex">f(x)=1</script>，而 <script type="math/tex">f(0)=2</script>，把零点的值改为 <script type="math/tex">1</script> 就能去掉间断。

### 相减时从哪一阶开始保留

以下先设 <script type="math/tex">x\to0</script>。如果一个差能写成 <script type="math/tex">cx^k+o(x^k)</script>，其中 <script type="math/tex">c\ne0</script>，那么除以 <script type="math/tex">cx^k</script> 就得到趋于 <script type="math/tex">1</script> 的比值。找等价量的关键是找到第一个非零系数。

| 原式 | 首个非零项 |
| --- | --- |
| <script type="math/tex">1-\cos x</script> | <script type="math/tex">\dfrac{x^2}2</script> |
| <script type="math/tex">e^x-1-x</script> | <script type="math/tex">\dfrac{x^2}2</script> |
| <script type="math/tex">x-\ln(1+x)</script> | <script type="math/tex">\dfrac{x^2}2</script> |
| <script type="math/tex">1+\dfrac x2-\sqrt{1+x}</script> | <script type="math/tex">\dfrac{x^2}8</script> |

正弦与正切的一次项相同。用前两行展开做除法，就能得到第三行。

<script type="math/tex; mode=display">\begin{aligned}\sin x&=x-\dfrac{x^3}6+O(x^5),\\\cos x&=1-\dfrac{x^2}2+O(x^4),\\\tan x&=x+\dfrac{x^3}3+O(x^5).\end{aligned}</script>

反三角函数可以从导数出发。把 <script type="math/tex">(\arcsin x)^{\prime}=\dfrac1{\sqrt{1-x^2}}</script> 和 <script type="math/tex">(\arctan x)^{\prime}=\dfrac1{1+x^2}</script> 分别展开为 <script type="math/tex">1+\dfrac{x^2}2+O(x^4)</script> 和 <script type="math/tex">1-x^2+O(x^4)</script>，再从零积分到 <script type="math/tex">x</script>。

<script type="math/tex; mode=display">\begin{aligned}\arcsin x&=x+\dfrac{x^3}6+O(x^5),\\\arctan x&=x-\dfrac{x^3}3+O(x^5).\end{aligned}</script>

**练习。** 分别求 <script type="math/tex">\tan x-\sin x</script>、<script type="math/tex">x-\arcsin x</script>、<script type="math/tex">x-\arctan x</script> 和 <script type="math/tex">\arctan x-\arcsin x</script> 的等价量。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

四个差的一次项都消失。按照原来的减法顺序，把三次项的系数相减。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一式的系数为 <script type="math/tex">\dfrac13-(-\dfrac16)=\dfrac12</script>。最后一式的系数为 <script type="math/tex">-\dfrac13-\dfrac16=-\dfrac12</script>。四式依次为

<script type="math/tex; mode=display">\begin{aligned}\tan x-\sin x&\sim\dfrac{x^3}2,\\x-\arcsin x&\sim-\dfrac{x^3}6,\\x-\arctan x&\sim\dfrac{x^3}3,\\\arctan x-\arcsin x&\sim-\dfrac{x^3}2.\end{aligned}</script>

</details>

### 换元前先核对趋近点和零点

**对数与幂。** <script type="math/tex">\ln x\sim x-1</script> 用在 <script type="math/tex">x\to1</script>。回到 <script type="math/tex">x\to0</script> 时，<script type="math/tex">(1+x)^\alpha-1\sim\alpha x</script> 要求固定的 <script type="math/tex">\alpha\ne0</script>。类似地，<script type="math/tex">a^x-1\sim x\ln a</script> 要求 <script type="math/tex">a\gt 0</script> 且 <script type="math/tex">a\ne1</script>。

把 <script type="math/tex">u=\cos x-1</script> 代入实幂展开，若 <script type="math/tex">a\ne0</script>，便有 <script type="math/tex">1-\cos^a x\sim\dfrac{ax^2}2</script>。这里零附近 <script type="math/tex">\cos x\gt 0</script>。若 <script type="math/tex">a=0</script>，原来的差恒为零。

**两个指数相减。** 当 <script type="math/tex">f-g\to0</script> 且差最终非零时，提出共同因子得

<script type="math/tex; mode=display">\begin{aligned}e^f-e^g&=e^g(e^{f-g}-1)\\&\sim e^g(f-g).\end{aligned}</script>

即使 <script type="math/tex">e^g</script> 变化很快，上下两式取比值时它也会约掉。

**两个对数相减。** 若 <script type="math/tex">g\gt 0</script> 且 <script type="math/tex">u=\dfrac fg\to0</script>，则 <script type="math/tex">1+u</script> 最终为正，<script type="math/tex">f+g</script> 也最终为正。于是

<script type="math/tex; mode=display">\begin{gathered}\ln(f+g)-\ln g\\=\ln(1+u)=u+o(u).\end{gathered}</script>

若要写成比值趋于 <script type="math/tex">1</script>，还得保证分母 <script type="math/tex">u</script> 最终非零。内层反复取零时，可以写成 <script type="math/tex">\ln(1+u)=u[1+\eta(u)]</script>，其中 <script type="math/tex">\eta(u)\to0</script>，并补定 <script type="math/tex">\eta(0)=0</script>。这样在零点也能直接代入等式。

### 用数列检验函数极限

设 <script type="math/tex">f</script> 在 <script type="math/tex">a</script> 的去心邻域内有定义。Heine 定理说，<script type="math/tex">\lim_{x\to a}f(x)=L</script> 等价于对每条满足 <script type="math/tex">x_n\ne a</script>、<script type="math/tex">x_n\to a</script> 的定义域内数列，都有 <script type="math/tex">f(x_n)\to L</script>。

正向证明只要给定 <script type="math/tex">\varepsilon\gt 0</script>，从函数极限取得 <script type="math/tex">\delta</script>，再用数列收敛保证充分大的 <script type="math/tex">n</script> 都满足 <script type="math/tex">0\lt |x_n-a|\lt \delta</script>。

反过来，若函数不趋于 <script type="math/tex">L</script>，就有某个固定的 <script type="math/tex">\varepsilon_0\gt 0</script>，使每个去心邻域中都能找到偏差至少为 <script type="math/tex">\varepsilon_0</script> 的点。逐次选出

<script type="math/tex; mode=display">\begin{gathered}0\lt |x_n-a|\lt \dfrac1n,\\|f(x_n)-L|\ge\varepsilon_0.\end{gathered}</script>

这样得到的数列趋于 <script type="math/tex">a</script>，函数值却不趋于 <script type="math/tex">L</script>，与假设冲突。实战中，找两列函数值趋向不同结果，就能否定极限的存在。

**练习。** 设 <script type="math/tex">0\lt u_1\lt \dfrac\pi2</script>，<script type="math/tex">u_{n+1}=\sin u_n</script>。求 <script type="math/tex">\lim_{n\to\infty}\dfrac1{nu_n^2}</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先证明 <script type="math/tex">u_n</script> 正且递减到零，再考察 <script type="math/tex">\dfrac1{u_n^2}</script> 的相邻差。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在区间内 <script type="math/tex">0\lt \sin t\lt t</script>。数列保持为正且递减，极限满足 <script type="math/tex">\ell=\sin\ell</script>，只能是零。由正弦的三阶展开，

<script type="math/tex; mode=display">\sin^2t=t^2-\dfrac{t^4}3+O(t^6).</script>

于是

<script type="math/tex; mode=display">\begin{gathered}\dfrac1{\sin^2 t}-\dfrac1{t^2}\\=\dfrac{t^2-\sin^2t}{t^2\sin^2t}\to\dfrac13.\end{gathered}</script>

现在才把 <script type="math/tex">t=u_n</script> 代入。令 <script type="math/tex">b_n=\dfrac1{u_n^2}</script>，则 <script type="math/tex">b_{n+1}-b_n\to\dfrac13</script>。由 Stolz 定理，<script type="math/tex">\dfrac{b_n}n\to\dfrac13</script>，即所求极限。

</details>

### 两个输入靠得很近时怎样估计输出差

设 <script type="math/tex">u,v\to a</script> 且 <script type="math/tex">u\ne v</script>，<script type="math/tex">F</script> 在 <script type="math/tex">a</script> 附近连续可导。中值定理给出介于 <script type="math/tex">u,v</script> 之间的 <script type="math/tex">\xi</script>，使得

<script type="math/tex; mode=display">\begin{gathered}\dfrac{F(u)-F(v)}{u-v}=F^{\prime}(\xi),\\\xi\to a,\quad F^{\prime}(\xi)\to F^{\prime}(a).\end{gathered}</script>

若 <script type="math/tex">F^{\prime}(a)\ne0</script>，输出差与输入差同阶。若 <script type="math/tex">F^{\prime}(a)=0</script>，可先得 <script type="math/tex">F(u)-F(v)=o(u-v)</script>。例如 <script type="math/tex">F(t)=t^2</script>，取 <script type="math/tex">u=2x</script>、<script type="math/tex">v=x</script>，输入相差 <script type="math/tex">x</script>，输出只差 <script type="math/tex">3x^2</script>。

**练习。** 对 <script type="math/tex">F(t)=(e^t+t)^{\frac1t}</script> 作零点延拓。若 <script type="math/tex">u,v\to0</script> 且 <script type="math/tex">u\ne v</script>，求上面差商的极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

仅算出零点导数还不足以控制移动的中间点。把指数中的商写成一个在零点也有意义的积分。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">h(t)=\ln(e^t+t)</script>。真数在零附近为正，<script type="math/tex">h</script> 光滑，且 <script type="math/tex">h(0)=0</script>。由微积分基本定理，<script type="math/tex">t\ne0</script> 时

<script type="math/tex; mode=display">\dfrac{h(t)}t=\int_0^1 h^{\prime}(st)\thinspace ds.</script>

把右侧记作 <script type="math/tex">q(t)</script>。它在零点有定义，被积函数及其对 <script type="math/tex">t</script> 的导数在紧矩形上连续，故可在积分号内求导。

由 <script type="math/tex">h^{\prime}(0)=2</script> 及 <script type="math/tex">h^{\prime\prime}(0)=1-2^2=-3</script> 得 <script type="math/tex">q(0)=2</script>，并且

<script type="math/tex; mode=display">q^{\prime}(0)=-3\int_0^1s\thinspace ds=-\dfrac32.</script>

于是 <script type="math/tex">F(t)=e^{q(t)}</script> 给出连续可导的延拓。<script type="math/tex">F(0)=e^2</script>，所求极限为 <script type="math/tex">F^{\prime}(0)=-\dfrac{3e^2}2</script>。

</details>

### 斯特林公式里的常数从哪里来

阶乘近似要满足比值趋于 <script type="math/tex">1</script>。先把主要增长部分取对数减去，令

<script type="math/tex; mode=display">\begin{aligned}b_n&=\ln(n!)+n\\&\quad-\left(n+\dfrac12\right)\ln n.\end{aligned}</script>

用 <script type="math/tex">\ln((n+1)!)=\ln(n!)+\ln(n+1)</script> 整理相邻差，得到

<script type="math/tex; mode=display">\begin{gathered}b_{n+1}-b_n\\=1-\left(n+\dfrac12\right)\ln\left(1+\dfrac1n\right).\end{gathered}</script>

将 <script type="math/tex">\ln(1+t)=t-\dfrac{t^2}2+O(t^3)</script> 用于 <script type="math/tex">t=\dfrac1n</script>。乘开后的一次项 <script type="math/tex">\dfrac1{2n}</script> 与 <script type="math/tex">-\dfrac1{2n}</script> 相消，所以相邻差为 <script type="math/tex">O(n^{-2})</script>。差的级数绝对收敛，故 <script type="math/tex">b_n\to b</script>。令 <script type="math/tex">C=e^b\gt 0</script>，取指数后得到

<script type="math/tex; mode=display">n!\sim C\sqrt n\left(\dfrac ne\right)^n.</script>

还差一个常数。令 <script type="math/tex">w_n=\dfrac{\binom{2n}{n}}{4^n}</script>，用两种方法估计同一个 <script type="math/tex">w_n</script>。

**第一种，从积分出发。** 记 <script type="math/tex">I_m=\int_0^{\frac\pi2}\sin^m t\thinspace dt</script>。把一个 <script type="math/tex">\sin t</script> 留作积分因子，分部积分得 <script type="math/tex">I_m=(m-1)(I_{m-2}-I_m)</script>，即 <script type="math/tex">I_m=\dfrac{m-1}m I_{m-2}</script>，其中 <script type="math/tex">m\ge2</script>。

从 <script type="math/tex">I_0=\dfrac\pi2</script> 和 <script type="math/tex">I_1=1</script> 分别递推，偶数项和奇数项为

<script type="math/tex; mode=display">\begin{aligned}I_{2n}&=\dfrac\pi2w_n,\\I_{2n+1}&=\dfrac1{(2n+1)w_n}.\end{aligned}</script>

积分区间上 <script type="math/tex">0\le\sin t\le1</script>，故 <script type="math/tex">I_{2n+2}\le I_{2n+1}\le I_{2n}</script>。两端之比为 <script type="math/tex">\dfrac{2n+1}{2n+2}\to1</script>。夹挤得到

<script type="math/tex; mode=display">\dfrac{I_{2n+1}}{I_{2n}}=\dfrac2{\pi(2n+1)w_n^2}\to1.</script>

由于 <script type="math/tex">w_n\gt 0</script>，可得 <script type="math/tex">w_n\sim\dfrac1{\sqrt{\pi n}}</script>。

**第二种，代入阶乘近似。** 将含 <script type="math/tex">C</script> 的结果分别代入 <script type="math/tex">(2n)!</script> 和 <script type="math/tex">n!</script>，幂次中的 <script type="math/tex">4^n</script> 恰好约去。

<script type="math/tex; mode=display">w_n=\dfrac{(2n)!}{4^n(n!)^2}\sim\dfrac{\sqrt2}{C\sqrt n}.</script>

比较两种结果，<script type="math/tex">C=\sqrt{2\pi}</script>。这就确定了斯特林公式中的全部因子。

<script type="math/tex; mode=display">n!\sim\sqrt{2\pi n}\left(\dfrac ne\right)^n.</script>

## 周期平均与带权积分的误差

### 把整周期和余段分开

从 <script type="math/tex">0</script> 到 <script type="math/tex">5\pi</script> 积分 <script type="math/tex">\sin t</script>，前 <script type="math/tex">4\pi</script> 刚好包含两个完整周期，各自的积分为零。余下半个周期的积分是 <script type="math/tex">2</script>，所以整个区间上的平均值是 <script type="math/tex">\dfrac2{5\pi}</script>。继续延长区间时，最后一段总短于一个周期。

设 <script type="math/tex">f</script> 连续，周期为 <script type="math/tex">T\gt 0</script>。记一个周期内的平均值为

<script type="math/tex; mode=display">m=\dfrac1T\int_0^T f(t)\thinspace dt.</script>

写成 <script type="math/tex">x=kT+r</script>，其中 <script type="math/tex">k</script> 为整数，<script type="math/tex">0\le r\lt T</script>。每个完整周期的积分是 <script type="math/tex">mT</script>，扣掉线性主项以后有

<script type="math/tex; mode=display">\begin{aligned}\int_0^x f(t)\thinspace dt&=mx+R(x),\\R(x)&=\int_0^r(f(t)-m)\thinspace dt.\end{aligned}</script>

误差满足 <script type="math/tex">|R(x)|\le\int_0^T|f(t)-m|\thinspace dt</script>，右端与 <script type="math/tex">x</script> 无关。于是 <script type="math/tex">x\to+\infty</script> 时

<script type="math/tex; mode=display">\dfrac1x\int_0^x f(t)\thinspace dt=m+O\left(\dfrac1x\right).</script>

这一分解也适用于周期内黎曼可积的函数。平移起点后，任意完整周期仍给出相同面积。

![蓝线为正弦平方的累计积分，绿虚线为平均值乘区间长度，浅绿带标出误差范围](/images/engineering-math/limit-period-average.webp)

图中 <script type="math/tex">f(t)=\sin^2 t</script>，周期为 <script type="math/tex">\pi</script>。利用倍角公式直接积分，可以读出误差带的宽度。

<script type="math/tex; mode=display">\int_0^x\sin^2t\thinspace dt=\dfrac x2-\dfrac{\sin(2x)}4.</script>

蓝线与虚线的竖直距离至多为 <script type="math/tex">\dfrac14</script>，且每到一个整周期末端两线重合。

**检查积分变量。** 若积分号内写的是 <script type="math/tex">|\cos x|</script>，而积分变量是 <script type="math/tex">t</script>，那么 <script type="math/tex">\int_0^x|\cos x|\thinspace dt=x|\cos x|</script>。除以 <script type="math/tex">x</script> 后仍会振荡。只有把被积函数写成 <script type="math/tex">|\cos t|</script>，才是在沿周期累加，长期平均为 <script type="math/tex">\dfrac2\pi</script>。

### 有了权重，完整周期还能直接抵消吗

同一个周期内，前半段和后半段的权重可能不同。先减去平均值，再把有界的原函数 <script type="math/tex">R(t)=\int_0^t(f(u)-m)\thinspace du</script> 用于分部积分。

例如取权重 <script type="math/tex">t</script>，扣除常数平均带来的部分，余下的量为

<script type="math/tex; mode=display">\begin{gathered}\int_0^x t(f(t)-m)\thinspace dt\\=xR(x)-\int_0^xR(t)\thinspace dt.\end{gathered}</script>

因为 <script type="math/tex">R</script> 有界，右侧两项都是 <script type="math/tex">O(x)</script>。加回平均值的贡献，即得

<script type="math/tex; mode=display">\int_0^x tf(t)\thinspace dt=\dfrac m2x^2+O(x).</script>

### 幂权重的三种情况

设 <script type="math/tex">p\gt 0</script>。先在 <script type="math/tex">[1,X]</script> 上处理零均值项，记 <script type="math/tex">E_p(X)=\int_1^X t^{p-1}(f(t)-m)\thinspace dt</script>。分部积分给出

<script type="math/tex; mode=display">\begin{gathered}E_p(X)=[t^{p-1}R(t)]_1^X\\{}-(p-1)\int_1^X t^{p-2}R(t)\thinspace dt.\end{gathered}</script>

| 指数范围 | 误差的大小 |
| --- | --- |
| <script type="math/tex">p\gt 1</script> | 两项均为 <script type="math/tex">O(X^{p-1})</script> |
| <script type="math/tex">p=1</script> | 只剩 <script type="math/tex">R(X)-R(1)</script> |
| <script type="math/tex">0\lt p\lt 1</script> | <script type="math/tex">p-2\lt -1</script>，两项都有界 |

在 <script type="math/tex">[0,1]</script> 上，<script type="math/tex">f</script> 有界，且 <script type="math/tex">\int_0^1 t^{p-1}\thinspace dt=\dfrac1p</script>，因此这段也只贡献有限量。三种情况下误差除以 <script type="math/tex">X^p</script> 都趋于零。把常数平均的积分加回来，就得到

<script type="math/tex; mode=display">\dfrac1{X^p}\int_0^X t^{p-1}f(t)\thinspace dt\to\dfrac mp.</script>

例如 <script type="math/tex">f(t)=|\sin t|</script> 的周期为 <script type="math/tex">\pi</script>，平均值为 <script type="math/tex">\dfrac2\pi</script>。取 <script type="math/tex">p=2</script>，所求极限为 <script type="math/tex">\dfrac1\pi</script>。

### 倒数权重与零端可积性

权重换成 <script type="math/tex">\dfrac1t</script>，先把下限放在 <script type="math/tex">1</script>。仍然减去平均值并分部积分。

<script type="math/tex; mode=display">\begin{gathered}\int_1^X\dfrac{f(t)-m}t\thinspace dt\\=\left[\dfrac{R(t)}t\right]_1^X+\int_1^X\dfrac{R(t)}{t^2}\thinspace dt.\end{gathered}</script>

边界项有界，积分的绝对值也由常数乘 <script type="math/tex">\int_1^\infty\dfrac1{t^2}\thinspace dt</script> 控制。若改用 <script type="math/tex">H(x)=\int_1^x(f(t)-m)\thinspace dt</script>，它仅比 <script type="math/tex">R(x)</script> 少一个常数 <script type="math/tex">R(1)</script>，结论相同。

<script type="math/tex; mode=display">\int_1^X\dfrac{f(t)}t\thinspace dt=m\ln X+O(1).</script>

若要从零开始积，还得单独检查左端。在零点右侧足够小的区间内，<script type="math/tex">|\sin t|=\sin t</script>，所以 <script type="math/tex">\dfrac{|\sin t|}t\to1</script>，可补点延拓。这个去绝对值的操作不能用到整个正半轴。相反，<script type="math/tex">\dfrac{|\cos t|}t\sim\dfrac1t</script>，在零端发散。

### 自测　平移一格以后会发生什么

求下式的极限。若将积分下限改为零，结论是否仍然成立？

<script type="math/tex; mode=display">\lim_{x\to+\infty}\dfrac1{\ln x}\int_1^x\dfrac{\sin^2(t+1)}t\thinspace dt.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分别考察任意长度为 <script type="math/tex">\pi</script> 的区间和零点右侧的小区间。前者决定长期平均，后者决定积分是否有意义。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由倍角公式，

<script type="math/tex; mode=display">\begin{gathered}\sin^2(t+1)\\=\dfrac{1-\cos(2t+2)}2.\end{gathered}</script>

在长度为 <script type="math/tex">\pi</script> 的任一区间内，余弦项积分为零。平均值为 <script type="math/tex">\dfrac12</script>，所以原积分为 <script type="math/tex">\dfrac12\ln x+O(1)</script>，除以 <script type="math/tex">\ln x</script> 后极限为 <script type="math/tex">\dfrac12</script>。

若下限移到零，<script type="math/tex">\sin^2(t+1)\to\sin^2 1\gt 0</script>，故被积函数与 <script type="math/tex">\dfrac{\sin^2 1}t</script> 等价。反常积分在零端发散。平移保留了整周期的面积，却改变了零点附近的取值。

</details>

[上一篇：极限与连续自测：递推、补点与相消](/notes/engineering-math-limits-09/) · [下一篇：一致逼近：伯恩斯坦多项式与重积分换元](/notes/engineering-math-limits-11/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
