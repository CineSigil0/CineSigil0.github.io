---
title: 定积分应用：微元建模、追及问题与梯形误差
date: 2026-12-30 10:30:01
description: 从弦与抛物线间的一条竖线出发，区分面积、体积、压力和功，利用速度差判断相遇时刻，并推导梯形公式的误差界。
categories: [工科数学分析]
tags: [定积分, 微元法, 梯形公式]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/parabolic-chord.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

把 <script type="math/tex">y=x</script> 和 <script type="math/tex">y=x^2</script> 之间的一条竖线绕横轴转一圈，截面中间会留下一个孔。这个孔有多大，决定了体积公式里究竟该把哪两个量平方。

## 用微元计算面积、体积与近似误差

### 从一条竖线看出两种微元

先取 <script type="math/tex">x=\frac12</script>。直线给出高度 <script type="math/tex">\frac12</script>，抛物线给出高度 <script type="math/tex">\frac14</script>。这条竖线的长度是 <script type="math/tex">\frac14</script>，下端离横轴也有 <script type="math/tex">\frac14</script>。两个数碰巧相等，含义不同。

![横向跨度为一的抛物线弓形，以及从曲线中点连向两端后得到的三角形和两块小弓形](/images/engineering-math/parabolic-chord.webp)

*图 1　左图的红线是最长的竖条。右图把曲线中间的点连到两端，原区域被分成橙色三角形和两块较小的弓形。*

**练习**　求两条曲线在 <script type="math/tex">[0,1]</script> 上围成的面积，再求这块区域绕 <script type="math/tex">x</script> 轴旋转一周所得的体积。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

固定横坐标 <script type="math/tex">x</script>，先写上下两端的纵坐标。面积需要两端的距离。旋转后，外圆盘和挖掉的内圆盘各自有多大的半径？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在 <script type="math/tex">0\le x\le1</script> 上，<script type="math/tex">x\ge x^2</script>，竖条高为 <script type="math/tex">x-x^2</script>。所以

<script type="math/tex; mode=display">A=\int_0^1(x-x^2)\thinspace \mathrm dx=\frac16.</script>

旋转后截面为圆环，外半径 <script type="math/tex">R=x</script>，内半径 <script type="math/tex">r=x^2</script>。用外圆盘面积减去内圆盘面积，得

<script type="math/tex; mode=display">\begin{gathered}V=\pi\int_0^1(R^2-r^2)\thinspace \mathrm dx\\=\pi\int_0^1(x^2-x^4)\thinspace \mathrm dx=\frac{2\pi}{15}.\end{gathered}</script>

在 <script type="math/tex">x=\frac12</script> 处，圆环面积为 <script type="math/tex">\frac{3\pi}{16}</script>。如果把竖条长度直接当半径，就会算出 <script type="math/tex">\frac\pi{16}</script>，还会把原本的圆环误画成圆盘。长度的平方给面积，截面积还要乘厚度才给体积。

</details>

换到 <script type="math/tex">[1,2]</script>，抛物线已经在直线上方。若积分范围跨过交点 <script type="math/tex">1</script>，求几何面积时要分段交换上下边界。直接积 <script type="math/tex">x-x^2</script> 会让正负部分抵消。

### 选择积分变量时，先写一小片的单位

选一条能覆盖目标区域的坐标轴，先固定位置，写出一片的大小，再让位置从起点扫到终点。下面以沿 <script type="math/tex">x</script> 轴切片为例。曲线弧长公式假设相应函数连续可导。

| 总量 | 一小片的贡献 |
|---|---|
| 两曲线间面积 | <script type="math/tex">(f(x)-g(x))\thinspace \mathrm dx</script> |
| 圆环体积 | <script type="math/tex">\pi(R^2-r^2)\thinspace \mathrm dx</script> |
| 一般截面体积 | <script type="math/tex">A(x)\thinspace \mathrm dx</script> |
| 曲线弧长 | <script type="math/tex">\sqrt{1+[f^{\prime}(x)]^2}\thinspace \mathrm dx</script> |
| 参数曲线弧长 | <script type="math/tex">\sqrt{x^{\prime}(t)^2+y^{\prime}(t)^2}\thinspace \mathrm dt</script> |
| 沿直线做功 | <script type="math/tex">F(x)\thinspace \mathrm dx</script> |
| 细杆质量 | <script type="math/tex">\rho(x)\thinspace \mathrm dx</script> |

第一行假定 <script type="math/tex">f\ge g</script>。第二行中的半径都是到旋转轴的距离，若截段跨过轴，需先判断旋转后是否还有空洞。弧长来自小直角三角形的斜边。沿空间曲线做功时，取力向量与位移向量的点积。

线密度 <script type="math/tex">\rho(x)</script> 的单位是质量除以长度。积出总质量 <script type="math/tex">M=\int_a^b\rho(x)\thinspace \mathrm dx</script> 后，若 <script type="math/tex">M\gt 0</script>，将各片乘位置再累加，除以总质量就得到质心

<script type="math/tex; mode=display">\bar x=\frac{\int_a^b x\rho(x)\thinspace \mathrm dx}{M}.</script>

**快速检查**　求 <script type="math/tex">y=2x</script> 与 <script type="math/tex">y=x^2</script> 围成的面积。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先解 <script type="math/tex">x(2-x)=0</script>，再在两交点之间取一个位置比较高低。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

交点的横坐标为 <script type="math/tex">0,2</script>，在中间 <script type="math/tex">2x\ge x^2</script>，故

<script type="math/tex; mode=display">\begin{gathered}A=\int_0^2(2x-x^2)\thinspace \mathrm dx\\=\left[x^2-\frac{x^3}3\right]_0^2=\frac43.\end{gathered}</script>

若算出负值，应重新检查分段与上下次序。

</details>

### 横着切与竖着切，如何核对同一块面积

设 <script type="math/tex">f</script> 在 <script type="math/tex">[a,b]</script> 上连续且严格递增。矩形 <script type="math/tex">[a,b]\times[f(a),f(b)]</script> 被曲线分成两块。下方的竖条高为 <script type="math/tex">f(x)-f(a)</script>，上方的横条长为 <script type="math/tex">f^{-1}(y)-a</script>。把两块相加，展开矩形面积后得到

<script type="math/tex; mode=display">\begin{gathered}\int_a^b f(x)\thinspace \mathrm dx+\int_{f(a)}^{f(b)}f^{-1}(y)\thinspace \mathrm dy\\=bf(b)-af(a).\end{gathered}</script>

取 <script type="math/tex">f(x)=x^2</script>，<script type="math/tex">0\le x\le1</script>。竖切得到 <script type="math/tex">\frac13</script>，横切得到 <script type="math/tex">\int_0^1\sqrt y\thinspace \mathrm dy=\frac23</script>，和恰好是单位正方形的面积。

**进阶**　对 <script type="math/tex">p(x)=x^3-3x</script>，同一个高度可能有三个横坐标。怎样利用它们之间的关系减少计算？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先看 <script type="math/tex">p^{\prime}(x)=3(x^2-1)</script>。在 <script type="math/tex">[-2,-1]</script>、<script type="math/tex">[-1,1]</script>、<script type="math/tex">[1,2]</script> 上分别找出单调方向，再看方程 <script type="math/tex">x^3-3x-y=0</script> 的二次项系数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

三段都覆盖 <script type="math/tex">[-2,2]</script>，中间一段方向相反。按从左到右的顺序记逆支为 <script type="math/tex">x_1(y),x_2(y),x_3(y)</script>。由根与系数关系，

<script type="math/tex; mode=display">x_1(y)+x_2(y)+x_3(y)=0.</script>

在 <script type="math/tex">-2\lt y\lt 2</script> 内求导，三支导数之和也为零。因此可把中间支的导数用两条外支表示。计算长度时要保留中间支反向的符号。

由奇对称性 <script type="math/tex">x_1(y)=-x_3(-y)</script>，所以在对称区间上，两条外支的导数乘以同一偶权后积分相等。若端点逆导数无界，应先截短再取极限。每个单调逆支的总变化有限，因此乘有界权重后的绝对积分也有限。

</details>

### 中点矩形偏大还是偏小

回到图 1，竖条高度为 <script type="math/tex">f(x)=x(1-x)</script>。在 <script type="math/tex">[0,1]</script> 上只取一个中点，相当于把最高处的高度用于整个区间。近似面积为 <script type="math/tex">\frac14</script>，真值为 <script type="math/tex">\frac16</script>，多算了 <script type="math/tex">\frac1{12}</script>。

**自测**　将区间等分成两段，每段仍取中点，误差会缩小多少？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

两个中点是 <script type="math/tex">\frac14</script> 和 <script type="math/tex">\frac34</script>。注意每段宽度已经减半。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

两个高度都为 <script type="math/tex">\frac3{16}</script>，所以近似值为 <script type="math/tex">2\cdot\frac12\cdot\frac3{16}=\frac3{16}</script>。误差为

<script type="math/tex; mode=display">\frac3{16}-\frac16=\frac1{48}.</script>

这次误差是原来的四分之一。

</details>

当 <script type="math/tex">f^{\prime\prime}\lt 0</script> 时，曲线位于端点弦上方，梯形近似偏小。中点处的切线在曲线上方，其斜率项在左右两半积分时正好抵消，所以中点矩形偏大。若 <script type="math/tex">f^{\prime\prime}\gt 0</script>，这两个方向反过来。

### 弦变陡，弦与抛物线之间的面积会增加吗

对 <script type="math/tex">y=x^2</script>，连接横坐标为 <script type="math/tex">a,b</script> 的两个点，其中 <script type="math/tex">a\lt b</script>。把横向跨度记作 <script type="math/tex">h=b-a</script>。将区间从 <script type="math/tex">[0,1]</script> 平移到 <script type="math/tex">[2,3]</script>，弦明显变陡。比较两块面积。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

从左端向右量距离 <script type="math/tex">t</script>，令 <script type="math/tex">x=a+t</script>。写出弦高与曲线高之差，看起点 <script type="math/tex">a</script> 能否消去。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

弦的斜率为 <script type="math/tex">\frac{b^2-a^2}{b-a}=a+b</script>。同一横坐标下，竖条高为

<script type="math/tex; mode=display">\begin{gathered}a^2+(a+b)t-(a+t)^2\\=t(h-t),\quad 0\le t\le h.\end{gathered}</script>

起点已经消去，两块面积相同。令 <script type="math/tex">t=hu</script>，高度带来两个 <script type="math/tex">h</script>，宽度再贡献一个，故

<script type="math/tex; mode=display">\begin{gathered}A(h)=\int_0^h t(h-t)\thinspace \mathrm dt\\=h^3\int_0^1u(1-u)\thinspace \mathrm du=\frac{h^3}6.\end{gathered}</script>

这里的 <script type="math/tex">h</script> 是水平跨度。跨度减半，一块小弓形的面积变成原来的八分之一。

</details>

**再看右图**　连接曲线中点与两个端点，橙色三角形占原面积的几分之几？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

两块剩余弓形的水平跨度都只有原来的一半。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

两块合计占 <script type="math/tex">2(\frac12)^3=\frac14</script>。三角形占 <script type="math/tex">\frac34</script>，当 <script type="math/tex">h=1</script> 时，三角形面积就是 <script type="math/tex">\frac34\cdot\frac16=\frac18</script>。这也解释了为什么等分后单块误差缩成八分之一，总误差却只缩成四分之一。

</details>

### 用两次罗尔定理推导梯形误差界

设 <script type="math/tex">f</script> 在 <script type="math/tex">[a,b]</script> 连续，在内部二阶可导，且 <script type="math/tex">|f^{\prime\prime}|\le M</script>。记端点弦为 <script type="math/tex">L</script>，<script type="math/tex">h=b-a</script>，单个梯形面积为

<script type="math/tex; mode=display">\begin{gathered}T=\int_a^b L(x)\thinspace \mathrm dx\\=\frac h2[f(a)+f(b)].\end{gathered}</script>

要估计曲线与弦在某个内点 <script type="math/tex">x</script> 的高度差，利用一个在两端自动为零的二次式。选择常数 <script type="math/tex">c</script>，使

<script type="math/tex; mode=display">\begin{gathered}G(t)=f(t)-L(t)\\-c(t-a)(t-b)\end{gathered}</script>

在 <script type="math/tex">t=x</script> 处也为零。这样 <script type="math/tex">G</script> 在 <script type="math/tex">a,x,b</script> 三处为零。先分别在两段上用罗尔定理，得到两个导数零点，再在它们之间对 <script type="math/tex">G^{\prime}</script> 用一次罗尔定理，得到 <script type="math/tex">G^{\prime\prime}(\xi)=0</script>。

因此 <script type="math/tex">2c=f^{\prime\prime}(\xi)</script>，从而

<script type="math/tex; mode=display">\begin{gathered}|f(x)-L(x)|\\\le\frac M2(x-a)(b-x).\end{gathered}</script>

这个界在端点也成立。令 <script type="math/tex">t=x-a</script>，右侧的积分恰好用到刚才的弓形面积。

<script type="math/tex; mode=display">\begin{gathered}\left|\int_a^b f(x)\thinspace \mathrm dx-T\right|\\\le\frac M2\int_0^h t(h-t)\thinspace \mathrm dt=\frac{Mh^3}{12}.\end{gathered}</script>

取 <script type="math/tex">f(x)=\frac M2(x-a)(x-b)</script> 可达等号。对 <script type="math/tex">f(x)=x^2</script> 在 <script type="math/tex">[0,1]</script> 上检验，梯形值为 <script type="math/tex">\frac12</script>，真值为 <script type="math/tex">\frac13</script>，误差恰为 <script type="math/tex">\frac16</script>，与 <script type="math/tex">M=2</script> 的上界一致。

**练习**　分割为 <script type="math/tex">a=x_0\lt \cdots\lt x_n=b</script>，局部步长为 <script type="math/tex">h_i=x_i-x_{i-1}</script>。如何把单个梯形的误差界用于整个区间？在 <script type="math/tex">[0,1]</script> 上估计 <script type="math/tex">x^2</script> 的积分，若要求绝对误差不超过 <script type="math/tex">0.001</script>，至少需要多少个等宽梯形？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先把各格的误差绝对值相加，等分时再用 <script type="math/tex">nh=b-a</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

若 <script type="math/tex">E</script> 是整个区间的误差，则

<script type="math/tex; mode=display">|E|\le\frac M{12}\sum_{i=1}^n h_i^3.</script>

等分时，<script type="math/tex">h=\frac{b-a}n</script>，上界变成 <script type="math/tex">\frac{M(b-a)h^2}{12}</script>。对单位区间上的平方函数，每格都取等，误差为 <script type="math/tex">\frac1{6n^2}</script>。要求 <script type="math/tex">6n^2\ge1000</script>，最小整数是 <script type="math/tex">n=13</script>。

</details>

## 从速度差、压强和提升距离建立积分

### 同速时刻与首次相遇

两辆车沿同一直线行驶。若甲起初领先 <script type="math/tex">10</script> 米，记甲相对乙的位置差为

<script type="math/tex; mode=display">\begin{gathered}D(t)=10+\int_0^t\Delta v(s)\thinspace \mathrm ds,\\ \Delta v(s)=v_1(s)-v_2(s).\end{gathered}</script>

速度曲线相交说明 <script type="math/tex">D^{\prime}(t)=0</script>。两车同地要求 <script type="math/tex">D(t)=0</script>。一个问斜率，另一个问函数值。

假设前 <script type="math/tex">10</script> 秒甲始终更快，速度差的积分为 <script type="math/tex">10</script> 米。接下来直到第 <script type="math/tex">25</script> 秒，乙始终更快，速度差的积分为 <script type="math/tex">-20</script> 米。第 <script type="math/tex">10</script> 秒甲领先 <script type="math/tex">20</script> 米，之后距离差持续减小，在第 <script type="math/tex">25</script> 秒首次降到零。更晚发生的变化不影响这次相遇。

**计算题**　甲、乙从同一点出发，速度分别为 <script type="math/tex">v_A(t)=3t-t^2</script> 和 <script type="math/tex">v_B(t)=t</script>，<script type="math/tex">t\ge0</script>。求出发后首次相遇的时刻、此前甲的最大领先距离，以及从出发到相遇时两条速度曲线与竖直边界围成的总面积。

![甲的速度为开口向下的抛物线，乙的速度为直线，两曲线在第二秒相交，第三秒两块有向面积抵消](/images/engineering-math/relative-velocity.webp)

*图 2　绿色部分表示甲多走的距离，橙色部分表示乙追回的距离。两块面积相等时，两车才回到同一位置。*

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先画出速度差 <script type="math/tex">2t-t^2</script>。第一次相遇要找累计位移差的第一个正零点。算总面积时再把负的部分翻到上方。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由初始位置相同，

<script type="math/tex; mode=display">\begin{gathered}D(t)=\int_0^t(2u-u^2)\thinspace \mathrm du\\=t^2-\frac{t^3}3=t^2\left(1-\frac t3\right).\end{gathered}</script>

排除出发时刻，首次相遇在 <script type="math/tex">t=3</script>。又 <script type="math/tex">D^{\prime}(t)=t(2-t)</script>，在 <script type="math/tex">(0,2)</script> 为正，在 <script type="math/tex">(2,3)</script> 为负，故最大领先距离为 <script type="math/tex">D(2)=\frac43</script>。

总面积要把两段分别取正。

<script type="math/tex; mode=display">\begin{gathered}[D(2)-D(0)]\\+[D(2)-D(3)]=\frac83.\end{gathered}</script>

两段的净相对位移为零。若速度用米每秒、时间用秒，速度图上的面积单位就是米。

</details>

### 压强为什么要先沿水柱积分

从液面向下量深度 <script type="math/tex">h</script>，记质量密度为 <script type="math/tex">\rho(h)</script>，重力加速度为 <script type="math/tex">g</script>。忽略两侧相同的大气压，先把上方各层液体单位面积的重量加起来，得到

<script type="math/tex; mode=display">p(h)=g\int_0^h\rho(s)\thinspace \mathrm ds.</script>

同一深度上，压强相同。若竖直板在该处的水平宽度为 <script type="math/tex">w(h)</script>，厚度为 <script type="math/tex">\mathrm dh</script> 的横带面积为 <script type="math/tex">w(h)\thinspace \mathrm dh</script>，所受的力为

<script type="math/tex; mode=display">\mathrm dF=p(h)w(h)\thinspace \mathrm dh.</script>

第一次累加得到压强，单位为帕。第二次把压强乘以面积再累加，得到力，单位为牛。

**分层液体**　液深一米，板宽一米，按统一单位取上半米密度为 <script type="math/tex">1</script>、下半米为 <script type="math/tex">2</script>。求深度 <script type="math/tex">\frac34</script> 米和底部的压强，再求整块板受到的液体压力。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

下半段的重液体只占从接缝到当前位置的那部分。把它的厚度写成 <script type="math/tex">h-\frac12</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

深度 <script type="math/tex">\frac34</script> 处，上方有半米轻液体、四分之一米重液体，压强为 <script type="math/tex">g(\frac12+2\cdot\frac14)=g</script>。底部压强为 <script type="math/tex">\frac32g</script>，若把底层密度乘满一米会高估成 <script type="math/tex">2g</script>。

上半段有 <script type="math/tex">p(h)=gh</script>，下半段有 <script type="math/tex">p(h)=g(2h-\frac12)</script>。板宽为一，故

<script type="math/tex; mode=display">\begin{gathered}F=g\int_0^{\frac12}h\thinspace \mathrm dh\\+g\int_{\frac12}^{1}\left(2h-\frac12\right)\mathrm dh\\=\frac g8+\frac g2=\frac{5g}8.\end{gathered}</script>

</details>

**连续变密度**　取 <script type="math/tex">g=10</script>，密度随深度 <script type="math/tex">z</script> 按 <script type="math/tex">\rho(z)=800+100z</script> 变化。求两米深处的压强以及一块从液面向下延伸四米、宽两米的竖直钢板所受的力。各量均用国际单位制。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

上方两米的平均密度为 <script type="math/tex">900</script>，底部那一点的密度为 <script type="math/tex">1000</script>。板宽在第二次积分时才用到。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

先沿液柱累加，

<script type="math/tex; mode=display">\begin{gathered}\frac{p(z)}{10}=\int_0^z(800+100s)\thinspace \mathrm ds\\=800z+50z^2.\end{gathered}</script>

代入 <script type="math/tex">z=2</script>，得 <script type="math/tex">18000</script> 帕。再沿板面积分，

<script type="math/tex; mode=display">\begin{gathered}F=\int_0^4 2p(z)\thinspace \mathrm dz\\=\frac{448000}3\thinspace\mathrm N.\end{gathered}</script>

</details>

### 抛物线闸门的宽度和水深

一扇竖直闸门，上半段是宽 <script type="math/tex">w</script>、高 <script type="math/tex">h</script> 的矩形，顶边在水面处。下半段高 <script type="math/tex">d</script>，两侧收拢成顶点在底部的抛物线，接缝处宽度仍为 <script type="math/tex">w</script>。液体密度恒定。若上、下两段所受压力之比为 <script type="math/tex">5</script> 比 <script type="math/tex">4</script>，求 <script type="math/tex">h</script> 与 <script type="math/tex">d</script> 的关系。

**先求横带宽度。** 从接缝向下量 <script type="math/tex">u</script>，横带离抛物线顶点的竖直距离为 <script type="math/tex">d-u</script>。这个距离与半宽的平方成正比。用接缝处的数据消去比例系数，有

<script type="math/tex; mode=display">\begin{gathered}\frac{d-u}d=\left(\frac{b(u)}w\right)^2,\\ b(u)=w\sqrt{1-\frac ud}.\end{gathered}</script>

代入 <script type="math/tex">u=0</script> 得到接缝宽度 <script type="math/tex">w</script>，代入 <script type="math/tex">u=d</script> 得零。走到下半段的四分之三处，宽度仍有一半。这里 <script type="math/tex">u</script> 决定形状，而压强要用距水面的总深度 <script type="math/tex">h+u</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

上半段直接用 <script type="math/tex">p(z)=\rho gz</script> 积分。下半段令 <script type="math/tex">s=\frac ud</script>，将 <script type="math/tex">h</script> 和 <script type="math/tex">u</script> 对压力的贡献拆开。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

上半段受力 <script type="math/tex">F_1=\frac{\rho gwh^2}2</script>。下半段受力为

<script type="math/tex; mode=display">F_2=\rho g\int_0^d(h+u)b(u)\thinspace \mathrm du.</script>

换元后用到两个积分，

<script type="math/tex; mode=display">\begin{gathered}\int_0^1\sqrt{1-s}\thinspace \mathrm ds=\frac23,\\ \int_0^1s\sqrt{1-s}\thinspace \mathrm ds=\frac4{15}.\end{gathered}</script>

第二个可令 <script type="math/tex">v=1-s</script>，将 <script type="math/tex">(1-v)\sqrt v</script> 逐项积分。因此

<script type="math/tex; mode=display">F_2=\rho gw\left(\frac{2hd}3+\frac{4d^2}{15}\right).</script>

令 <script type="math/tex">r=\frac hd\gt 0</script>，约去 <script type="math/tex">\rho gwd^2</script>，由受力比得

<script type="math/tex; mode=display">\begin{gathered}\frac{\frac{r^2}2}{\frac{2r}3+\frac4{15}}=\frac54,\\ 3r^2-5r-2=0,\\(3r+1)(r-2)=0.\end{gathered}</script>

舍掉负根，得到 <script type="math/tex">h=2d</script>。条件只确定比例，无法单独确定两段各有多高。

</details>

### 提绳、漏料与抽水做功

绳子长 <script type="math/tex">30</script> 米，已收起 <script type="math/tex">x</script> 米，仍悬在空中的部分长 <script type="math/tex">30-x</script> 米。若绳的线密度为常数 <script type="math/tex">\rho</script>，再收一小段要克服的重力为 <script type="math/tex">\rho g(30-x)</script>。忽略其他阻力，收完整根绳的功为

<script type="math/tex; mode=display">\begin{gathered}W=\rho g\int_0^{30}(30-x)\thinspace \mathrm dx\\=450\rho g.\end{gathered}</script>

若容器一边上升一边漏料，设初始总重为 <script type="math/tex">P_0</script>，每秒漏掉的重量为 <script type="math/tex">q</script>，匀速上升的速度为 <script type="math/tex">v\gt 0</script>。上升 <script type="math/tex">x</script> 米用时 <script type="math/tex">\frac xv</script>，剩余重量为 <script type="math/tex">P_0-\frac qv x</script>。这个式子只在仍有物料漏出时使用，漏完后应单独计算空容器的功。

**半球池抽水**　池半径为四米，水面与半球的圆形开口齐平，出口比水面高六米。设水的质量密度为常数 <script type="math/tex">\rho</script>。忽略损耗，求把池水全部抽到出口所需的功。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

在水面以下 <script type="math/tex">z</script> 米取一层水。由直角三角形求半径，再沿竖直方向数出这一层的提升距离。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

该层半径满足 <script type="math/tex">r^2=4^2-z^2</script>，提升距离为 <script type="math/tex">6+z</script>。例如水面下两米的一层要上升八米。水层重量乘以实际提升距离，得到

<script type="math/tex; mode=display">\begin{gathered}\mathrm dW=\rho g\pi r^2(6+z)\thinspace \mathrm dz.\end{gathered}</script>

在池底 <script type="math/tex">z=4</script>，截面缩成一点，提升距离却最大。将 <script type="math/tex">z</script> 从 <script type="math/tex">0</script> 积到 <script type="math/tex">4</script>，

<script type="math/tex; mode=display">\begin{gathered}\frac W{\rho g\pi}=\int_0^4 r^2(6+z)\thinspace \mathrm dz\\=\int_0^4(96-6z^2)\thinspace\mathrm dz\\+\int_0^4(16z-z^3)\thinspace\mathrm dz\\=(384-128)+(128-64)\\=320.\end{gathered}</script>

因此 <script type="math/tex">W=320\rho g\pi</script>。按国际单位制代入数值，功的单位为焦耳。

</details>

列完积分后，挑一个中间位置和两个端点代入微元。检查竖条有没有颠倒、截面有没有漏孔、速度差是否变号、压力是否使用了真实水深。最后再把单位相乘，确认得到的是题目要求的量。

[上一篇：微积分基本定理：变限积分、含参求导与对称换元](/notes/engineering-math-definite-integrals-03/) · [下一篇：旋转体与曲面：截面、壳层和形心的选择](/notes/engineering-math-definite-integrals-05/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
