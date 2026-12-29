---
title: 不定积分自测：原函数存在性、可积性与分支
date: 2026-12-28 10:30:01
description: 用跳跃、振荡与无界导数辨析原函数和黎曼积分，再练习隐函数换元、分部积分与负半轴上的根式。
categories: [工科数学分析]
tags: [不定积分, 原函数, 黎曼可积性]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/jump-oscillation.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

把一个函数在原点的值改掉，黎曼积分的数值可能完全不变。可是，要让它成为另一个函数的导数，原点这一个值就可能决定成败。先用两道判断题找出区别，再把同样的区间检查用于积分计算。

## 黎曼可积与存在原函数如何分别判断

### 第 1 题　跳跃间断和振荡间断

在 <script type="math/tex">[-1,1]</script> 上定义两个函数，<script type="math/tex">a</script> 为任意实数。

<script type="math/tex; mode=display">f(x)=\begin{cases}-2,&x\lt 0,\\a,&x=0,\\1,&x\gt 0.\end{cases}</script>

<script type="math/tex; mode=display">g(x)=\begin{cases}\cos\left(\frac1x\right),&x\ne0,\\0,&x=0.\end{cases}</script>

判断它们在闭区间上是否黎曼可积，以及在 <script type="math/tex">(-1,1)</script> 上是否有原函数。试着先分开回答这两个问题。

![跳跃函数的两段水平线与余弦函数在原点附近越来越密的振荡](/images/engineering-math/jump-oscillation.webp)

*图 1　左图取 a 为零，空心点代表两侧趋近的高度。右图显示原点附近的局部图像，越靠近零，相邻波峰越近。黑点表示函数在零点的实际取值。*

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

两个函数都只有一个间断点。要判断是否有原函数，左图考察两边的斜率，右图考察 <script type="math/tex">G(x)=\int_0^xg(t)\thinspace \mathrm dt</script> 在原点的差商。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**先判断可积性。** 两个函数都有界，且只在 <script type="math/tex">0</script> 处不连续。把零点装进足够短的小区间，就能让这一段对上下和之差的贡献任意小。其余两段上函数连续，细分即可。因此两者都黎曼可积。

**再看跳跃函数。** 假设 <script type="math/tex">F^{\prime}=f</script>。左边只能写成 <script type="math/tex">F(x)=-2x+C_1</script>，右边只能写成 <script type="math/tex">F(x)=x+C_2</script>。要在零点连续，两个常数只能都取 <script type="math/tex">F(0)</script>。

这时左导数为 <script type="math/tex">-2</script>，右导数为 <script type="math/tex">1</script>。无论 <script type="math/tex">a</script> 取什么值，<script type="math/tex">F^{\prime}(0)</script> 都不存在。也可以用导数的介值性检验这一点。

**最后看振荡函数。** 在 <script type="math/tex">x\ne0</script> 处，由连续性知 <script type="math/tex">G^{\prime}(x)=g(x)</script>。只需核查零点。先取 <script type="math/tex">0\lt \varepsilon\lt x</script>，在 <script type="math/tex">[\varepsilon,x]</script> 上令 <script type="math/tex">u=\frac1t</script>，再让 <script type="math/tex">\varepsilon\to0^+</script>，得到

<script type="math/tex; mode=display">G(x)=\int_{\frac1x}^{+\infty}\frac{\cos u}{u^2}\thinspace \mathrm du.</script>

把 <script type="math/tex">\cos u</script> 积成 <script type="math/tex">\sin u</script>，对 <script type="math/tex">u^{-2}</script> 求导。上端的边界项趋于零，所以

<script type="math/tex; mode=display">\begin{gathered}G(x)=-x^2\sin\frac1x\\+2\int_{\frac1x}^{+\infty}\frac{\sin u}{u^3}\thinspace \mathrm du.\end{gathered}</script>

用 <script type="math/tex">|\sin u|\le1</script> 估计第二项。

<script type="math/tex; mode=display">\begin{gathered}|G(x)|\le x^2+2\int_{\frac1x}^{+\infty}\frac{\mathrm du}{u^3}\\=2x^2.\end{gathered}</script>

<script type="math/tex">g</script> 是偶函数，所以 <script type="math/tex">G</script> 是奇函数。负半轴可用同一个界。因为 <script type="math/tex">G(0)=0</script>，有

<script type="math/tex; mode=display">\left|\frac{G(x)-G(0)}x\right|\le2|x|\to0.</script>

这证明 <script type="math/tex">G^{\prime}(0)=0=g(0)</script>。虽然 <script type="math/tex">g</script> 在零点附近持续振荡，它依然是 <script type="math/tex">G</script> 的导数。

</details>

**追问**　若仅将 <script type="math/tex">g(0)</script> 从 <script type="math/tex">0</script> 改成 <script type="math/tex">1</script>，上面的原函数还能用吗？有没有别的原函数？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

改变一个点的值不影响变上限积分。假设有另一个原函数，比较它和 <script type="math/tex">G</script> 在两侧的差。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

变上限积分仍然是 <script type="math/tex">G</script>，它在零点的导数仍为 <script type="math/tex">0</script>。任何候选原函数与 <script type="math/tex">G</script> 在两侧分别只差一个常数。要在零点连续，两侧常数就得相同，零点的导数也就无法改变。因此修改后的函数依旧可积，却没有原函数。

</details>

### 第 2 题　处处可导能保证导数有界吗

令 <script type="math/tex">F(0)=0</script>，并在 <script type="math/tex">x\ne0</script> 时定义

<script type="math/tex; mode=display">F(x)=x^2\sin\left(\frac1{x^2}\right).</script>

验证 <script type="math/tex">F</script> 处处可导。记 <script type="math/tex">f=F^{\prime}</script>，判断 <script type="math/tex">f</script> 在 <script type="math/tex">[-1,1]</script> 上是否黎曼可积，能否直接用端点函数值之差计算整个区间上的积分。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先用差商求 <script type="math/tex">F^{\prime}(0)</script>。对非零点求导后，找一列趋近零的点，让余弦恰好等于 <script type="math/tex">1</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在零点，有

<script type="math/tex; mode=display">\left|\frac{F(x)-F(0)}x\right|\le|x|.</script>

故 <script type="math/tex">F^{\prime}(0)=0</script>。在非零点，乘积法则与链式法则给出

<script type="math/tex; mode=display">\begin{gathered}f(x)=2x\sin\left(\frac1{x^2}\right)\\-\frac2x\cos\left(\frac1{x^2}\right).\end{gathered}</script>

取 <script type="math/tex">x_n=(2n\pi)^{-\frac12}</script>，其中 <script type="math/tex">n</script> 为正整数。此时 <script type="math/tex">\frac1{x_n^2}=2n\pi</script>，正弦为零、余弦为一。因此

<script type="math/tex; mode=display">f(x_n)=-\frac2{x_n}\to-\infty.</script>

<script type="math/tex">f</script> 的确有原函数 <script type="math/tex">F</script>，但它无界，因而在闭区间上没有普通黎曼积分，不能直接套用定积分基本公式。

如果求的是反常积分，应在零点两边分别截断。由 <script type="math/tex">F</script> 在零点连续，两个单侧极限分别为

<script type="math/tex; mode=display">\begin{gathered}\lim_{b\to0^-}\int_{-1}^b f(x)\thinspace \mathrm dx\\=F(0)-F(-1)=-\sin1,\\ \lim_{c\to0^+}\int_c^1 f(x)\thinspace \mathrm dx\\=F(1)-F(0)=\sin1.\end{gathered}</script>

两边各自收敛，才可以相加得到 <script type="math/tex">0</script>。只算对称区间上的抵消，无法证明这两个极限分别存在。

</details>

### 三个例子对应的判断依据

这里的可积性指闭区间 <script type="math/tex">[-1,1]</script> 上的普通黎曼可积性，原函数则在开区间 <script type="math/tex">(-1,1)</script> 内考察。

| 例子 | 黎曼可积 | 有原函数 |
|---|---|---|
| 跳跃的 <script type="math/tex">f</script> | 是 | 否 |
| 振荡的 <script type="math/tex">g</script> | 是 | 是 |
| 第 2 题的 <script type="math/tex">F^{\prime}</script> | 否 | 是 |

做判断题时，先用有界性和间断点的分布判断可积性。再单独检查候选原函数在特殊点的差商。第一题的跳跃和第二题的无界导数，分别给出了两个方向的反例。

## 换元、分部积分与分支验算

下面三道热身题各练一个选择。动笔前写出准备换掉的变量、跟着改变的微分、需要排除的点。然后用后面的三道综合题检验能否把这些步骤连起来。

### 热身一　隐函数里怎样消去两个字母

曲线 <script type="math/tex">y(x+y)=x</script> 上取 <script type="math/tex">x\gt 0</script>、<script type="math/tex">y\gt 0</script> 的一支，求 <script type="math/tex">\int\frac{\mathrm dx}y</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

直接解二次方程会引入根号。试着用过原点直线的斜率 <script type="math/tex">t=\frac yx</script> 表示曲线上的点。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

代入 <script type="math/tex">y=tx</script>，因为 <script type="math/tex">x\gt 0</script> 可以约去一个 <script type="math/tex">x</script>。得到

<script type="math/tex; mode=display">x=\frac1{t(1+t)},\quad y=\frac1{1+t}.</script>

当 <script type="math/tex">t\gt 0</script> 时，<script type="math/tex">x</script> 严格递减且导数不为零。两侧取对数求微分，得

<script type="math/tex; mode=display">\frac{\mathrm dx}x=-\left(\frac1t+\frac1{1+t}\right)\mathrm dt.</script>

再乘以 <script type="math/tex">\frac xy=\frac1t</script>，拆开分式。

<script type="math/tex; mode=display">\begin{gathered}\frac{\mathrm dx}y\\=\left(-\frac1{t^2}-\frac1t+\frac1{1+t}\right)\mathrm dt.\end{gathered}</script>

逐项积分得到 <script type="math/tex">\frac1t-\ln t+\ln(1+t)+C</script>，其中 <script type="math/tex">t=\frac yx</script>。

</details>

**换一种解法**　不引入斜率，直接用 <script type="math/tex">y</script> 作变量，答案会相差多少？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

从 <script type="math/tex">x(1-y)=y^2</script> 看出 <script type="math/tex">y</script> 的范围，然后对 <script type="math/tex">x</script> 求微分。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

这一支上 <script type="math/tex">0\lt y\lt 1</script>，且 <script type="math/tex">x=\frac{y^2}{1-y}</script>。因此

<script type="math/tex; mode=display">\begin{gathered}\frac{\mathrm dx}y\\=\left(\frac1{1-y}+\frac1{(1-y)^2}\right)\mathrm dy.\end{gathered}</script>

得到 <script type="math/tex">-\ln(1-y)+\frac1{1-y}+C</script>。代入 <script type="math/tex">1-y=\frac{t}{1+t}</script>，对数部分相同，分式部分变成 <script type="math/tex">1+\frac1t</script>。两种写法若都把积分常数取零，后一种比前一种大 <script type="math/tex">1</script>。

</details>

### 热身二　平方根和立方根同时出现

在 <script type="math/tex">x\gt 0</script> 上求

<script type="math/tex; mode=display">\int\frac{\mathrm dx}{\sqrt x+\sqrt[3]x}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

找 <script type="math/tex">2</script> 与 <script type="math/tex">3</script> 的最小公倍数。先把分母和微分都写成新变量，再做除法。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">x=t^6</script>，<script type="math/tex">t\gt 0</script>，则 <script type="math/tex">\mathrm dx=6t^5\thinspace \mathrm dt</script>。原分母变成 <script type="math/tex">t^3+t^2=t^2(t+1)</script>。约分后只需积 <script type="math/tex">\frac{6t^3}{t+1}</script>。

<script type="math/tex; mode=display">\begin{gathered}\frac{t^3}{t+1}\\=t^2-t+1-\frac1{t+1}.\end{gathered}</script>

逐项积分得到

<script type="math/tex; mode=display">\begin{gathered}2t^3-3t^2+6t\\-6\ln(1+t)+C,\\ t=\sqrt[6]x.\end{gathered}</script>

先对 <script type="math/tex">t</script> 求导，结果应为 <script type="math/tex">\frac{6t^3}{t+1}</script>。再除以 <script type="math/tex">\frac{\mathrm dx}{\mathrm dt}=6t^5</script>，就能还原原被积函数。

</details>

### 热身三　三因子乘积怎样分组

求

<script type="math/tex; mode=display">\int x\arctan x\ln(1+x^2)\thinspace \mathrm dx.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

若让 <script type="math/tex">\arctan x</script> 求导，就需要一个 <script type="math/tex">1+x^2</script> 抵消分母。尝试把另外两项一起积分。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

记 <script type="math/tex">L=\ln(1+x^2)</script>，用 <script type="math/tex">t=1+x^2</script> 换元。由 <script type="math/tex">\int\ln t\thinspace \mathrm dt=t\ln t-t+C</script> 得 <script type="math/tex">xL</script> 的一个原函数为

<script type="math/tex; mode=display">v=\frac12(1+x^2)(L-1).</script>

分部后从 <script type="math/tex">v\arctan x</script> 中减去 <script type="math/tex">\frac12\int(L-1)\thinspace \mathrm dx</script>。再对 <script type="math/tex">L</script> 分部，得

<script type="math/tex; mode=display">\begin{gathered}\int L\thinspace \mathrm dx\\=xL-\int\frac{2x^2}{1+x^2}\thinspace \mathrm dx\\=xL-2x\\+2\arctan x+C.\end{gathered}</script>

整理后原函数为

<script type="math/tex; mode=display">\begin{gathered}(v-1)\arctan x\\-\frac{xL}2+\frac{3x}2+C.\end{gathered}</script>

验算时，<script type="math/tex">v^{\prime}=xL</script> 已经给出目标项。把剩下几项通分，它们的和应为零。

</details>

### 第 3 题　多项式与根式反正切

在 <script type="math/tex">x\gt 0</script> 时求

<script type="math/tex; mode=display">\int x^2\arctan\sqrt x\thinspace \mathrm dx.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先令 <script type="math/tex">t=\sqrt x</script>。注意 <script type="math/tex">x^2</script> 给出四次幂，微分再提供一次幂。分部时让反正切求导。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">\mathrm dx=2t\thinspace \mathrm dt</script>，原式变为 <script type="math/tex">2\int t^5\arctan t\thinspace \mathrm dt</script>。取 <script type="math/tex">v=\frac{t^6}3</script>，分部后得到

<script type="math/tex; mode=display">\begin{gathered}\frac{t^6}3\arctan t\\-\frac13\int\frac{t^6}{1+t^2}\thinspace \mathrm dt.\end{gathered}</script>

做多项式除法，把余数的负号保留下来。

<script type="math/tex; mode=display">\begin{gathered}\frac{t^6}{1+t^2}\\=t^4-t^2+1-\frac1{1+t^2}.\end{gathered}</script>

最后一项再乘外面的负号，给出正的 <script type="math/tex">\frac13\arctan t</script>。回代得

<script type="math/tex; mode=display">\begin{gathered}\frac{x^3+1}3\arctan\sqrt x\\-\frac{x^{\frac52}}{15}+\frac{x^{\frac32}}9-\frac{\sqrt x}3+C.\end{gathered}</script>

求导时，反正切自身求导带出的项为 <script type="math/tex">\frac{x^3+1}{6\sqrt x(1+x)}</script>。用 <script type="math/tex">x^3+1=(x+1)(x^2-x+1)</script> 约分，正好抵消后面三项的导数。

</details>

### 第 4 题　重复二次因子的两层分母

求下列积分，并注明原函数在哪些区间成立。

<script type="math/tex; mode=display">\int\frac{1+x}{x(1+x^2)^2}\thinspace \mathrm dx.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先按分子中的 <script type="math/tex">1</script> 与 <script type="math/tex">x</script> 分开。第一项同时含一次因子和二次因子，第二项约去 <script type="math/tex">x</script> 后只剩平方分母。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

记 <script type="math/tex">D=1+x^2</script>。利用 <script type="math/tex">D-1=x^2</script> 连续拆两次。

<script type="math/tex; mode=display">\begin{gathered}\frac1{xD^2}=\frac1{xD}-\frac x{D^2},\\ \frac1{xD}=\frac1x-\frac xD.\end{gathered}</script>

所以原被积函数为 <script type="math/tex">\frac1x-\frac xD-\frac x{D^2}+\frac1{D^2}</script>。前三项分别积成 <script type="math/tex">\ln|x|</script>、<script type="math/tex">-\frac12\ln D</script> 和 <script type="math/tex">\frac1{2D}</script>。最后一项借助

<script type="math/tex; mode=display">\frac2{D^2}=\frac1D+\left(\frac xD\right)^{\prime}.</script>

合并得到

<script type="math/tex; mode=display">\begin{gathered}\ln|x|-\frac12\ln(1+x^2)\\+\frac{1+x}{2D}+\frac12\arctan x+C.\end{gathered}</script>

在 <script type="math/tex">(-\infty,0)</script> 与 <script type="math/tex">(0,+\infty)</script> 上分别成立，两段常数可以不同。原式在零点没有定义。

</details>

### 第 5 题　同一根式如何覆盖负半轴

求 <script type="math/tex">\int\frac{\sqrt{x^2-4}}{x^2}\thinspace \mathrm dx</script>，给出同时适用于 <script type="math/tex">x\gt 2</script> 和 <script type="math/tex">x\lt -2</script> 的写法。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

记 <script type="math/tex">s=\sqrt{x^2-4}</script>。先求 <script type="math/tex">\frac sx</script> 与 <script type="math/tex">\ln|x+s|</script> 的导数，再检查两条分支上 <script type="math/tex">x+s</script> 的符号。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

两段内都有 <script type="math/tex">s\gt 0</script>、<script type="math/tex">s^{\prime}=\frac xs</script>。因为 <script type="math/tex">(x+s)(x-s)=4</script>，<script type="math/tex">x+s</script> 不可能为零。

<script type="math/tex; mode=display">\begin{gathered}(\ln|x+s|)^{\prime}=\frac{1+\frac xs}{x+s}=\frac1s,\\ \left(\frac sx\right)^{\prime}=\frac{x^2-s^2}{sx^2}=\frac4{sx^2}.\end{gathered}</script>

两式相减，得到

<script type="math/tex; mode=display">\frac1s-\frac4{sx^2}=\frac{x^2-4}{sx^2}=\frac s{x^2}.</script>

因此原函数为

<script type="math/tex; mode=display">\begin{gathered}\ln\left|x+\sqrt{x^2-4}\right|\\-\frac{\sqrt{x^2-4}}x+C.\end{gathered}</script>

当 <script type="math/tex">x\lt -2</script> 时，<script type="math/tex">s\lt |x|</script>，所以 <script type="math/tex">x+s\lt 0</script>。若漏掉绝对值，整个负半轴上的这条分支都会丢失。两个区间各自选取积分常数。

</details>

### 用两个具体的点复查绝对值

在 <script type="math/tex">x=2</script> 附近，<script type="math/tex">\ln|x|=\ln x</script>。在 <script type="math/tex">x=-2</script> 附近，<script type="math/tex">\ln|x|=\ln(-x)</script>，由链式法则，导数为 <script type="math/tex">\frac1{-x}(-1)=\frac1x</script>。两边的导数公式一样，但零点仍然隔开了两个区间。

再做一遍时，先遮住解答，写出原式的定义域和第一步。若答案与自己的写法不同，在每个区间上分别比较导数。导数相同的两个原函数，在同一段上只差一个常数。

[上一篇：有理函数与根式积分：部分分式、配方与换元](/notes/engineering-math-indefinite-integrals-04/) · [下一篇：定积分的定义：黎曼和、达布判据与取样误差](/notes/engineering-math-definite-integrals-01/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
