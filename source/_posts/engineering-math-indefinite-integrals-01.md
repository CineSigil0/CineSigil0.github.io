---
title: 不定积分：原函数、积分常数与基本公式
date: 2026-12-26 10:30:01
description: 从斜率还原整族曲线，分清区间与积分常数的关系，按导数核对积分表，再用差商检查分段原函数。
categories: [工科数学分析]
tags: [不定积分, 原函数, 积分常数]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/primitive-family.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

一条曲线在每个位置的斜率都是 <script type="math/tex">2x</script>。它会经过 <script type="math/tex">(0,3)</script>，还是经过 <script type="math/tex">(0,-2)</script>？先在纸上画出 <script type="math/tex">y=x^2</script>，再试着只改变曲线的高度，保留每一点的斜率。

![常数分别为负二、零和二的三条抛物线及共同的导函数](/images/engineering-math/primitive-family.webp)

*图 1　左边的三条抛物线上下平移，右边的三条导函数图像完全重合。仅凭右图无法确定左图的纵截距。*

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

给 <script type="math/tex">x^2</script> 加上一个常数再求导。若还知道曲线经过某个点，如何利用这个信息？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

两种情况都有可能。<script type="math/tex">x^2+3</script> 和 <script type="math/tex">x^2-2</script> 的导数都是 <script type="math/tex">2x</script>，各自经过题目中的一个点。若指定 <script type="math/tex">F(0)=3</script>，代入 <script type="math/tex">F(x)=x^2+C</script>，便能选出 <script type="math/tex">C=3</script>。同一条函数图像不能同时经过这两个点。

</details>

## 原函数为什么只在同一区间内相差常数

### 从导数倒推函数族

在区间 <script type="math/tex">I</script> 上，若 <script type="math/tex">F^{\prime}(x)=f(x)</script>，就称 <script type="math/tex">F</script> 是 <script type="math/tex">f</script> 的一个原函数。在这个区间上，所有原函数组成的函数族记为

<script type="math/tex; mode=display">\int f(x)\thinspace\mathrm dx=F(x)+C.</script>

其中 <script type="math/tex">\mathrm dx</script> 指明对哪个变量求原函数，<script type="math/tex">C</script> 可以取任意实数。给一个原函数加常数显然不改变导数。反过来，为什么这样就找全了？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

若 <script type="math/tex">F^{\prime}=G^{\prime}</script>，考察差函数。找出证明中真正用到“区间”的那一步。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

设 <script type="math/tex">H=F-G</script>。任取 <script type="math/tex">a,b\in I</script> 且 <script type="math/tex">a\lt b</script>，则整个 <script type="math/tex">[a,b]</script> 都在 <script type="math/tex">I</script> 内。<script type="math/tex">H</script> 在闭区间连续、内部可导。由[拉格朗日中值定理](/notes/engineering-math-derivative-applications-01/)，有 <script type="math/tex">\xi\in(a,b)</script> 满足

<script type="math/tex; mode=display">\begin{gathered}H(b)-H(a)\\=H^{\prime}(\xi)(b-a)=0.\end{gathered}</script>

任意两点函数值都一样，故 <script type="math/tex">H</script> 恒为常数。这样既证明了每个 <script type="math/tex">F+C</script> 都符合要求，也证明了不会漏掉别的原函数。

</details>

### 定义域断开，初值能管到哪一边

在 <script type="math/tex">\mathbb R\setminus\lbrace0\rbrace</script> 上，负半轴取 <script type="math/tex">x^2</script>，正半轴取 <script type="math/tex">x^2+1</script>，求导仍处处得到 <script type="math/tex">2x</script>。取一负一正两个点，中间的零不属于定义域，上面的中值定理就无法跨过去。

**练习。** 在同一去掉零的定义域上，求满足下列条件的全部函数。

<script type="math/tex; mode=display">\begin{gathered}F^{\prime}(x)=\dfrac1x,\\F(1)=0,\quad F(-1)=2.\end{gathered}</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

正半轴和负半轴分别求导核对。两个初值各能确定几个常数？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

正半轴上 <script type="math/tex">F(x)=\ln x+C_{+}</script>，代入 <script type="math/tex">1</script> 得 <script type="math/tex">C_{+}=0</script>。负半轴上 <script type="math/tex">F(x)=\ln(-x)+C_{-}</script>，代入 <script type="math/tex">-1</script> 得 <script type="math/tex">C_{-}=2</script>。所以唯一解为

<script type="math/tex; mode=display">\begin{gathered}F(x)=\\\begin{cases}\ln x,&x\gt 0,\\\ln(-x)+2,&x\lt 0.\end{cases}\end{gathered}</script>

负半轴上的导数为 <script type="math/tex">\frac1{-x}(-1)=\frac1x</script>。在每一段，初值都已经把常数确定下来。零点不属于定义域，无需检查两段在这里能否相接。

</details>

通常把 <script type="math/tex">\frac1x</script> 的不定积分写成 <script type="math/tex">\ln|x|+C</script>。若要同时描述全部非零实数上的原函数，必须允许两边的常数独立取值。

### 原函数存在，能否写成初等函数

若 <script type="math/tex">f</script> 在区间上连续，固定其中一点 <script type="math/tex">a</script>，令 <script type="math/tex">F(x)=\int_a^x f(t)\thinspace\mathrm dt</script>。在内点取足够小的非零增量 <script type="math/tex">h</script>，有

<script type="math/tex; mode=display">\begin{gathered}\dfrac{F(x+h)-F(x)}h\\=\dfrac1h\int_x^{x+h}f(t)\thinspace\mathrm dt.\end{gathered}</script>

右边是短区间内的平均值。由于连续，区间足够短时，所有 <script type="math/tex">f(t)</script> 都与 <script type="math/tex">f(x)</script> 任意接近，平均值也一样。负的 <script type="math/tex">h</script> 同时改变积分方向和分母符号，所以两侧都得到 <script type="math/tex">F^{\prime}(x)=f(x)</script>。

这给出了一个实际可用的原函数。例如 <script type="math/tex">e^{-x^2}</script> 在实轴连续，<script type="math/tex">\int_0^x e^{-t^2}\thinspace\mathrm dt</script> 就是它的一个原函数，虽然它不能用有限个初等函数组合表示。

### 有原函数与黎曼可积，哪一个能推出另一个

在有限闭区间上，连续足以保证两件事。去掉连续性后，先分开看。这里的可积性指普通黎曼积分，不包含反常积分。

**有跳跃的阶梯函数。** 在 <script type="math/tex">[-1,1]</script> 上，负数处取 <script type="math/tex">-1</script>，非负数处取 <script type="math/tex">1</script>。只有一个间断点，函数有界且黎曼可积。但若它是某个函数的导数，就要满足[导数的介值性](/notes/engineering-math-derivative-applications-01/)，不能从 <script type="math/tex">-1</script> 直接跳到 <script type="math/tex">1</script>。因此整个区间上没有原函数。

**有界振荡的导数。** 取 <script type="math/tex">F(0)=0</script>，其余点取 <script type="math/tex">F(x)=x^2\sin\frac1x</script>。零点的差商为 <script type="math/tex">h\sin\frac1h\to0</script>。在非零点，

<script type="math/tex; mode=display">F^{\prime}(x)=2x\sin\dfrac1x-\cos\dfrac1x.</script>

虽然余弦项在零附近反复振荡，但在有限闭区间上导函数有界，且只可能在零点间断。它黎曼可积，也有现成的原函数 <script type="math/tex">F</script>。

**无界振荡的导数。** 若改为 <script type="math/tex">F(x)=x^2\sin\frac1{x^2}</script>，仍在零点补零，零点差商绝对值至多为 <script type="math/tex">|h|</script>。但非零点的导数变成

<script type="math/tex; mode=display">\begin{aligned}F^{\prime}(x)&=2x\sin\dfrac1{x^2}\\&\quad-\dfrac2x\cos\dfrac1{x^2}.\end{aligned}</script>

沿 <script type="math/tex">x_n=\frac1{\sqrt{2n\pi}}</script>，导数等于 <script type="math/tex">-\frac2{x_n}</script>，绝对值无界。因此在包含零点的区间 <script type="math/tex">[-1,1]</script> 上，<script type="math/tex">F^{\prime}</script> 有原函数却没有普通黎曼积分。

| 被积函数的表现 | 有原函数 | 黎曼可积 |
| --- | --- | --- |
| 单个跳跃的阶梯函数 | 否 | 是 |
| 上例的有界振荡导数 | 是 | 是 |
| 上例的无界振荡导数 | 是 | 否 |

### 分段原函数接上以后，还要验什么

先从 <script type="math/tex">|x|</script> 开始。负半轴上的原函数为 <script type="math/tex">-\frac{x^2}2+C_1</script>，正半轴上为 <script type="math/tex">\frac{x^2}2+C_2</script>。若要在整个实轴上可导，必须先让两边连续，故 <script type="math/tex">C_1=C_2=C</script>，并取 <script type="math/tex">F(0)=C</script>。此时左右差商都趋于零，恰好等于 <script type="math/tex">|0|</script>。

**选择题。** 给定实常数 <script type="math/tex">a,b</script>，设

<script type="math/tex; mode=display">f(x)=\begin{cases}e^x,&x\lt 0,\\a,&x=0,\\1+bx,&x\gt 0.\end{cases}</script>

下列哪一项正确？

- A　任意 <script type="math/tex">a,b</script> 都使 <script type="math/tex">f</script> 在实轴上有原函数。
- B　有原函数的充要条件是 <script type="math/tex">a=b=1</script>。
- C　把右侧改成 <script type="math/tex">2+bx</script> 后，仍能选一个合适的 <script type="math/tex">a</script> 使原函数存在。
- D　有原函数的充要条件是 <script type="math/tex">a=1</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先积分，再调整两个常数使函数值相同。最后从差商判断原函数在零点能有怎样的斜率。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**选 D。** 左侧原函数为 <script type="math/tex">e^x+C_{-}</script>，右侧为 <script type="math/tex">x+\frac{bx^2}2+C_{+}</script>。连续性要求 <script type="math/tex">F(0)=C_{+}=1+C_{-}</script>。

此时左差商为 <script type="math/tex">\frac{e^h-1}h</script>，右差商为 <script type="math/tex">1+\frac{bh}2</script>，都趋于 <script type="math/tex">1</script>。所以必须有 <script type="math/tex">a=1</script>，同时对任意 <script type="math/tex">b</script>，这样拼接都能得到原函数。

取 <script type="math/tex">a=0</script> 即可排除 A。取 <script type="math/tex">a=1,b=0</script> 时，左边用 <script type="math/tex">e^x</script>、右边用 <script type="math/tex">1+x</script> 就能拼好，故 B 的条件过强。若右侧改成 <script type="math/tex">2+bx</script>，右差商趋于 <script type="math/tex">2</script>，与左侧的 <script type="math/tex">1</script> 冲突，再调整高度也无法使两侧斜率相同，故 C 错误。

</details>

### 奇偶性与周期如何限制积分常数

在关于原点对称的区间上，设 <script type="math/tex">f</script> 连续。选一个满足 <script type="math/tex">F_0(0)=0</script> 的原函数，

<script type="math/tex; mode=display">F_0(x)=\int_0^x f(t)\thinspace\mathrm dt.</script>

换元 <script type="math/tex">t=-s</script> 得 <script type="math/tex">F_0(-x)=-\int_0^x f(-s)\thinspace\mathrm ds</script>。若 <script type="math/tex">f</script> 是奇函数，两个负号抵消，<script type="math/tex">F_0</script> 是偶函数，加任意常数仍为偶函数。若 <script type="math/tex">f</script> 是偶函数，<script type="math/tex">F_0</script> 是奇函数，只有保留 <script type="math/tex">F(0)=0</script>，才能继续保持奇性。

**周期问题。** 若连续函数 <script type="math/tex">f</script> 以 <script type="math/tex">T\gt 0</script> 为周期，原函数 <script type="math/tex">F</script> 是否也一定有周期 <script type="math/tex">T</script>？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

求 <script type="math/tex">F(x+T)-F(x)</script> 的导数。若它是常数，取 <script type="math/tex">x=0</script> 就能读出该常数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

设 <script type="math/tex">D(x)=F(x+T)-F(x)</script>。因为 <script type="math/tex">D^{\prime}(x)=f(x+T)-f(x)=0</script>，所以

<script type="math/tex; mode=display">D(x)=D(0)=\int_0^T f(t)\thinspace\mathrm dt.</script>

原函数以 <script type="math/tex">T</script> 为周期的充要条件是一个周期内的积分为零。加上任意常数都不改变这个差。

例如 <script type="math/tex">\cos x</script> 的原函数 <script type="math/tex">\sin x+C</script> 都以 <script type="math/tex">2\pi</script> 为周期。换成 <script type="math/tex">1+\cos x</script>，原函数 <script type="math/tex">x+\sin x+C</script> 每隔 <script type="math/tex">2\pi</script> 增加 <script type="math/tex">2\pi</script>。

记周期均值为 <script type="math/tex">\mu=\frac1T\int_0^T f(t)\thinspace\mathrm dt</script>，则 <script type="math/tex">f-\mu</script> 的周期积分为零。于是 <script type="math/tex">F(x)</script> 可以写成线性项 <script type="math/tex">\mu x</script> 与一个周期函数之和。

</details>

## 从导数表反读积分公式，再用求导验算

### 幂、指数与对数

下表右栏各给出一个原函数。在每个适用区间写完整的不定积分时，还要加上任意常数 <script type="math/tex">C</script>。可以先遮住右栏，写完后逐行求导核对。

| 被积函数 | 一个原函数 |
| --- | --- |
| <script type="math/tex">0</script> | <script type="math/tex">0</script> |
| <script type="math/tex">1</script> | <script type="math/tex">x</script> |
| <script type="math/tex">x^\mu</script>，<script type="math/tex">\mu\ne-1</script> | <script type="math/tex">\dfrac{x^{\mu+1}}{\mu+1}</script> |
| <script type="math/tex">\dfrac1x</script> | <script type="math/tex">\ln\lvert x\rvert</script> |
| <script type="math/tex">a^x</script> | <script type="math/tex">\dfrac{a^x}{\ln a}</script> |
| <script type="math/tex">e^x</script> | <script type="math/tex">e^x</script> |

实数幂要选取表达式有意义且满足求导法则的区间。<script type="math/tex">\mu=-1</script> 会使幂公式的分母为零，需改用对数，并避开零点。指数公式要求 <script type="math/tex">a\gt 0</script> 且 <script type="math/tex">a\ne1</script>。若 <script type="math/tex">a=1</script>，被积函数就是常数 <script type="math/tex">1</script>。

### 三角函数与反三角函数

角度统一用弧度。出现 <script type="math/tex">\tan x,\sec x</script> 时避开 <script type="math/tex">\cos x=0</script> 的位置，出现 <script type="math/tex">\cot x,\csc x</script> 时避开 <script type="math/tex">\sin x=0</script> 的位置。

| 被积函数 | 一个原函数 |
| --- | --- |
| <script type="math/tex">\sin x</script> | <script type="math/tex">-\cos x</script> |
| <script type="math/tex">\cos x</script> | <script type="math/tex">\sin x</script> |
| <script type="math/tex">\sec^2 x</script> | <script type="math/tex">\tan x</script> |
| <script type="math/tex">\csc^2 x</script> | <script type="math/tex">-\cot x</script> |
| <script type="math/tex">\sec x\tan x</script> | <script type="math/tex">\sec x</script> |
| <script type="math/tex">\csc x\cot x</script> | <script type="math/tex">-\csc x</script> |
| <script type="math/tex">\tan x</script> | <script type="math/tex">-\ln\lvert\cos x\rvert</script> |
| <script type="math/tex">\cot x</script> | <script type="math/tex">\ln\lvert\sin x\rvert</script> |
| <script type="math/tex">\sec x</script> | <script type="math/tex">\ln\lvert\sec x+\tan x\rvert</script> |
| <script type="math/tex">\csc x</script> | <script type="math/tex">\ln\lvert\csc x-\cot x\rvert</script> |
| <script type="math/tex">\dfrac1{\sqrt{1-x^2}}</script> | <script type="math/tex">\arcsin x</script>，<script type="math/tex">\lvert x\rvert\lt 1</script> |
| <script type="math/tex">\dfrac1{1+x^2}</script> | <script type="math/tex">\arctan x</script> |

**为什么正割的原函数里还出现了正切？** 令 <script type="math/tex">U=\sec x+\tan x</script>，则

<script type="math/tex; mode=display">\begin{gathered}U^{\prime}=\sec x\tan x+\sec^2 x\\=\sec x\cdot U.\end{gathered}</script>

因为 <script type="math/tex">(\sec x+\tan x)(\sec x-\tan x)=1</script>，所以 <script type="math/tex">U</script> 不为零。于是 <script type="math/tex">(\ln|U|)^{\prime}=\frac{U^{\prime}}U=\sec x</script>。同理，取 <script type="math/tex">V=\csc x-\cot x</script>，有 <script type="math/tex">V^{\prime}=\csc x\cdot V</script>，这就核对了余割公式的符号。

### 带参数的分式与根式

以下均取 <script type="math/tex">a\gt 0</script>。分母不能为零，分母中的根式要求根号内严格为正。带 <script type="math/tex">\pm</script> 的一行在等式两侧选用同一个符号。

| 被积函数 | 一个原函数 |
| --- | --- |
| <script type="math/tex">\dfrac1{a^2+x^2}</script> | <script type="math/tex">\dfrac1a\arctan\left(\dfrac xa\right)</script> |
| <script type="math/tex">\dfrac1{a^2-x^2}</script> | <script type="math/tex">\dfrac1{2a}\ln\left\lvert\dfrac{a+x}{a-x}\right\rvert</script> |
| <script type="math/tex">\dfrac1{\sqrt{a^2-x^2}}</script> | <script type="math/tex">\arcsin\left(\dfrac xa\right)</script> |
| <script type="math/tex">\dfrac1{\sqrt{x^2\pm a^2}}</script> | <script type="math/tex">\ln\lvert x+\sqrt{x^2\pm a^2}\rvert</script> |

最后一行可以一次验完两个符号。记 <script type="math/tex">R=\sqrt{x^2\pm a^2}</script>，则 <script type="math/tex">R^{\prime}=\frac xR</script>。由于 <script type="math/tex">a\gt 0</script>，定义区间内 <script type="math/tex">x+R</script> 不会为零，故

<script type="math/tex; mode=display">\dfrac{\mathrm d}{\mathrm dx}\ln|x+R|=\dfrac{1+\frac xR}{x+R}=\dfrac1R.</script>

### 哪些式子可以拆开积分

若 <script type="math/tex">F^{\prime}=f</script>、<script type="math/tex">G^{\prime}=g</script>，且 <script type="math/tex">a,b</script> 为常数，直接求导得 <script type="math/tex">(aF+bG)^{\prime}=af+bg</script>。因此在同一区间内，

<script type="math/tex; mode=display">\begin{gathered}\int(af+bg)\thinspace\mathrm dx\\=aF+bG+C.\end{gathered}</script>

最后保留一个任意常数就够了。处理乘积或商时则需回到相应的求导法则。例如 <script type="math/tex">f=g=1</script>，取两个原函数都为 <script type="math/tex">x</script>，它们的乘积 <script type="math/tex">x^2</script> 求导后为 <script type="math/tex">2x</script>，无法还原 <script type="math/tex">fg=1</script>。

若已知的是 <script type="math/tex">F(e^x)=H(x)</script>，求导给出 <script type="math/tex">f(e^x)e^x=H^{\prime}(x)</script>。令 <script type="math/tex">u=e^x</script>，只能得到正半轴上的 <script type="math/tex">f(u)=\frac{H^{\prime}(\ln u)}u</script>。这个条件没有给出任何负输入的信息。

### 连续求两次原函数，第一次的常数去了哪里

已知 <script type="math/tex">f^{\prime}(x)=\sin x</script>，求 <script type="math/tex">f</script> 的原函数 <script type="math/tex">F</script>。能否直接把 <script type="math/tex">1-\sin x</script> 当作所有情况下的答案？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

回退第一步时保留 <script type="math/tex">K</script>，第二步再引入新的积分常数 <script type="math/tex">C</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一次得到 <script type="math/tex">f(x)=-\cos x+K</script>。把常数项也积分，得到

<script type="math/tex; mode=display">F(x)=-\sin x+Kx+C.</script>

当 <script type="math/tex">K=0</script>，<script type="math/tex">1-\sin x</script> 确实是一个可能的原函数。但若 <script type="math/tex">K=2</script>，答案必须多出 <script type="math/tex">2x</script>。第一步的常数在第二步变成线性项，不能被最后的 <script type="math/tex">C</script> 吸收。

</details>

### 两个交点决定三段原函数怎样拼接

求 <script type="math/tex">f(x)=\min(x^2,x+6)</script> 在整个实轴上的原函数。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先找两条曲线的交点，固定中段原函数，再分别让左右两段的高度接上。检查接点斜率时回到原来的两条曲线。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">x^2=x+6</script> 得交点横坐标 <script type="math/tex">-2,3</script>。中间取抛物线，两侧取直线。固定中段原函数为 <script type="math/tex">\frac{x^3}3</script>，两侧先取 <script type="math/tex">L=\frac{x^2}2+6x</script>。

左端 <script type="math/tex">L=-10</script>，中段在此为 <script type="math/tex">-\frac83</script>，所以左段上移 <script type="math/tex">\frac{22}3</script>。右端 <script type="math/tex">L=\frac{45}2</script>，中段在此为 <script type="math/tex">9</script>，所以右段下移 <script type="math/tex">\frac{27}2</script>。拼成

<script type="math/tex; mode=display">\begin{gathered}F_0(x)=\\\begin{cases}L+\frac{22}3,&x\lt -2,\\\frac{x^3}3,&-2\le x\le3,\\L-\frac{27}2,&x\gt 3.\end{cases}\end{gathered}</script>

在 <script type="math/tex">-2</script> 处左右导数同为 <script type="math/tex">4</script>，在 <script type="math/tex">3</script> 处同为 <script type="math/tex">9</script>。接点处也满足 <script type="math/tex">F_0^{\prime}=f</script>，所以全部答案为 <script type="math/tex">F_0+C</script>，三段只能一起平移。

</details>

### 已知原函数与导数的乘积，怎样选平方根

在 <script type="math/tex">x\ge0</script> 上，设 <script type="math/tex">F^{\prime}=f</script>，且 <script type="math/tex">F(x)f(x)=\sin^2(2x)</script>、<script type="math/tex">F(0)=1</script>。求 <script type="math/tex">F</script> 和 <script type="math/tex">f</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把 <script type="math/tex">Ff</script> 写成平方的导数的一半。开平方之前，先判断右边能不能为零。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

一般地，<script type="math/tex">(F^2)^{\prime}=2Ff</script>，所以 <script type="math/tex">\int Ff\thinspace\mathrm dx=\frac12F^2+C</script>。此题中 <script type="math/tex">(F^2)^{\prime}=2\sin^2(2x)=1-\cos4x</script>。从零积分得到

<script type="math/tex; mode=display">F^2(x)=1+x-\dfrac14\sin4x.</script>

它等于 <script type="math/tex">1</script> 加上非负函数的积分，故在非负半轴上至少为 <script type="math/tex">1</script>。由连续性与 <script type="math/tex">F(0)=1</script>，只能选正根，

<script type="math/tex; mode=display">\begin{gathered}F(x)=\sqrt{1+x-\dfrac14\sin4x},\\f(x)=\dfrac{\sin^2(2x)}{F(x)}.\end{gathered}</script>

初值既固定了积分常数，也选定了平方根的符号。

</details>

### 两个原函数的乘积恒为负一

令 <script type="math/tex">S=1+y+y^2+y^3</script>，其中 <script type="math/tex">y=y(x)</script> 可导，考察避开 <script type="math/tex">y=\pm1</script> 的区间。若 <script type="math/tex">U^{\prime}=S</script>、<script type="math/tex">V^{\prime}=\frac1S</script>，且 <script type="math/tex">UV=-1</script>，求 <script type="math/tex">x</script> 与 <script type="math/tex">y</script> 的关系。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先由乘积等式消去 <script type="math/tex">V</script>，再求导。最后把两个原函数都代回，核对乘积。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

因为 <script type="math/tex">UV=-1</script>，有 <script type="math/tex">V=-\frac1U</script>。对 <script type="math/tex">x</script> 求导得 <script type="math/tex">\frac1S=\frac S{U^2}</script>，于是 <script type="math/tex">U^2=S^2</script>。比值 <script type="math/tex">\frac US</script> 连续且只取正负一，故在同一区间上符号固定。

记 <script type="math/tex">U=\varepsilon S</script>，其中 <script type="math/tex">\varepsilon\in\lbrace-1,1\rbrace</script>。由 <script type="math/tex">\mathrm dU=S\thinspace\mathrm dx</script>，得

<script type="math/tex; mode=display">x=\varepsilon\ln|S|+C.</script>

又 <script type="math/tex">\frac{\mathrm dS}{\mathrm dy}=3y^2+2y+1\gt 0</script>，在所给区间可局部反解。沿所得曲线有 <script type="math/tex">\frac{\mathrm dS}{\mathrm dx}=\varepsilon S</script>，故取 <script type="math/tex">U=\varepsilon S</script>、<script type="math/tex">V=-\frac\varepsilon S</script>，确有 <script type="math/tex">U^{\prime}=S</script>、<script type="math/tex">V^{\prime}=\frac1S</script> 且 <script type="math/tex">UV=-1</script>。两个常数受乘积约束，不能各自随意重选。

</details>

### 割线斜率总等于固定比例点的导数

设 <script type="math/tex">f</script> 在实轴上可导，常数 <script type="math/tex">\alpha+\beta=1</script>，对任意 <script type="math/tex">x\ne y</script> 都有

<script type="math/tex; mode=display">\dfrac{f(x)-f(y)}{x-y}=f^{\prime}(\alpha x+\beta y).</script>

若 <script type="math/tex">\alpha\ne\beta</script>，函数可以是什么形式？若两者相等，答案如何变化？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

交换两个端点，割线斜率不变。权重相等时，改取对称的端点 <script type="math/tex">z-h,z+h</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

先令 <script type="math/tex">u=\alpha x+\beta y</script>、<script type="math/tex">v=\alpha y+\beta x</script>。交换端点给出 <script type="math/tex">f^{\prime}(u)=f^{\prime}(v)</script>。当 <script type="math/tex">\alpha\ne\beta</script> 时，由

<script type="math/tex; mode=display">\begin{gathered}u+v=x+y,\\u-v=(\alpha-\beta)(x-y)\end{gathered}</script>

可从任意不同的 <script type="math/tex">u,v</script> 反解出不同的 <script type="math/tex">x,y</script>。因此 <script type="math/tex">f^{\prime}</script> 恒定，<script type="math/tex">f</script> 只能是一次函数或常函数。

若 <script type="math/tex">\alpha=\beta=\frac12</script>，对称端点给出 <script type="math/tex">f(z+h)-f(z-h)=2hf^{\prime}(z)</script>。对 <script type="math/tex">h</script> 求导得

<script type="math/tex; mode=display">\begin{gathered}f^{\prime}(z+h)+f^{\prime}(z-h)\\=2f^{\prime}(z).\end{gathered}</script>

还需证明导数连续。固定一个与考察点不同的 <script type="math/tex">a</script>，在该点附近取端点 <script type="math/tex">a,2z-a</script>，由原式

<script type="math/tex; mode=display">f^{\prime}(z)=\dfrac{f(2z-a)-f(a)}{2(z-a)}.</script>

右边连续且分母不为零，所以 <script type="math/tex">f^{\prime}</script> 连续。反复取中点，<script type="math/tex">f^{\prime}</script> 在每个区间的二等分、四等分直到 <script type="math/tex">2^k</script> 等分点上都落在同一直线上。这些分点稠密，由连续性可知整段都在直线上。

故 <script type="math/tex">f^{\prime}</script> 至多一次，<script type="math/tex">f</script> 至多二次。反过来，将 <script type="math/tex">f(x)=Ax^2+Bx+C</script> 代入，割线斜率为 <script type="math/tex">A(x+y)+B</script>，恰等于中点的导数。

</details>

### 速度积分得到位移还是路程

设 <script type="math/tex">v(t)=at+v_0</script>。位置函数是 <script type="math/tex">s(t)=\frac a2t^2+v_0t+C</script>。时间区间两端的位置之差给出位移，路程则要累计速度的绝对值。

若 <script type="math/tex">v(t)=t-1</script>，从 <script type="math/tex">t=0</script> 运动到 <script type="math/tex">t=2</script>，物体走了多远，又离出发点多远？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先解 <script type="math/tex">v(t)=0</script>，在转向时刻把时间区间分开。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">s(0)=0</script>，则 <script type="math/tex">s(t)=\frac{t^2}2-t</script>。物体先从 <script type="math/tex">0</script> 走到 <script type="math/tex">s(1)=-\frac12</script>，再回到 <script type="math/tex">s(2)=0</script>。位移为零，路程为 <script type="math/tex">\frac12+\frac12=1</script>。改变初始位置只会整体平移轨迹，不改变这两个差值。

</details>

[上一篇：导数应用自测：零点、极值与插值误差](/notes/engineering-math-derivative-applications-06/) · [下一篇：换元积分：微分匹配、定义域与分支](/notes/engineering-math-indefinite-integrals-02/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
