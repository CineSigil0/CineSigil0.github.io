---
title: 高斯积分与 Gamma 函数：圆盘夹逼、阶乘和尾部估计
date: 2027-01-02 10:30:00
description: 高斯曲线下面积的平方对应怎样的区域？用极坐标、圆盘夹逼和交换积分次序求值，再从 Gamma 递推算到尾部误差。
categories: [工科数学分析]
tags: [定积分, 高斯积分, Gamma函数, 反常积分]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/gaussian-square.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

要算 <script type="math/tex">e^{-x^2}</script> 在正半轴下方的面积，最自然的尝试是令 <script type="math/tex">u=x^2</script>。问题在于，<script type="math/tex">\mathrm du=2x\thinspace \mathrm dx</script>，原式里却没有那个 <script type="math/tex">x</script>。把面积平方一次，恰好能从几何中得到缺少的因子。

![左图为高斯曲线下的面积，右图中蓝色正方形位于两个同心的四分之一圆盘之间](/images/engineering-math/gaussian-square.webp)

*图 1　左图读一维面积。右图看平方后的积分区域。绿色圆弧的半径等于正方形边长，橙色圆弧的半径等于对角线长。*

## 高斯积分的三种证明与尾部误差

### 平方以后，为什么会出现圆

先记正半轴上的面积为 <script type="math/tex">A</script>，整条实轴上的积分为 <script type="math/tex">I</script>。

<script type="math/tex; mode=display">A=\int_0^\infty e^{-x^2}\thinspace \mathrm dx.</script>

在 <script type="math/tex">[0,1]</script> 上函数连续。当 <script type="math/tex">x\ge1</script> 时，<script type="math/tex">0\lt e^{-x^2}\le e^{-x}</script>，而后者的尾积分有限。负半轴由偶性也收敛，故 <script type="math/tex">I=2A</script>。这一步保证了后面平方的对象是有限实数。

把第二份积分的变量改成 <script type="math/tex">y</script>。两份积分相乘后，每个小矩形上的权重是

<script type="math/tex; mode=display">e^{-x^2}e^{-y^2}=e^{-(x^2+y^2)}.</script>

同一圆周上的点满足 <script type="math/tex">x^2+y^2=r^2</script>，权重完全相同。原来的两个变量现在只通过半径起作用。

**先试一小步。** 在第一象限，取半径 <script type="math/tex">r</script>、厚度 <script type="math/tex">\mathrm dr</script> 的薄圆环。它对 <script type="math/tex">A^2</script> 的贡献是多少？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

四分之一圆周长乘厚度，给出薄环的面积。再乘上这条圆周对应的函数值。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

四分之一圆周长是 <script type="math/tex">\frac\pi2 r</script>。薄环贡献为 <script type="math/tex">\frac\pi2 r e^{-r^2}\thinspace \mathrm dr</script>。其中的 <script type="math/tex">r</script> 来自面积元，恰好能与指数配成 <script type="math/tex">\mathrm d(r^2)=2r\thinspace \mathrm dr</script>。

因此 <script type="math/tex">A^2=\frac\pi2\int_0^\infty re^{-r^2}\thinspace \mathrm dr=\frac\pi4</script>。面积为正，所以 <script type="math/tex">A=\frac{\sqrt\pi}2</script>。下面分别检查这个换元在有限区域和无穷区域上为何成立。

</details>

### 证明一　整条实轴与完整圆盘

对有限的 <script type="math/tex">R\gt 0</script>，先将 <script type="math/tex">[-R,R]</script> 上的积分平方。两个变量独立取值，得到正方形 <script type="math/tex">[-R,R]^2</script> 上的二重积分。

<script type="math/tex; mode=display">\begin{gathered}\left(\int_{-R}^R e^{-x^2}\thinspace \mathrm dx\right)^2\\=\iint_{[-R,R]^2} e^{-(x^2+y^2)}\thinspace \mathrm dx\thinspace \mathrm dy.\end{gathered}</script>

随 <script type="math/tex">R</script> 增大，这些正方形最终覆盖整个平面。由于被积函数非负，单调收敛定理保证积分趋于全平面积分。同一平面也能由一列越来越大的圆盘覆盖，极限相同。

在半径 <script type="math/tex">\rho</script> 的有限圆盘上令 <script type="math/tex">x=r\cos\theta</script>、<script type="math/tex">y=r\sin\theta</script>。面积元为 <script type="math/tex">r\thinspace \mathrm dr\thinspace \mathrm d\theta</script>。角度走满一周，积分就变成

<script type="math/tex; mode=display">\begin{gathered}2\pi\int_0^\rho re^{-r^2}\thinspace \mathrm dr\\=\pi\int_0^{\rho^2}e^{-u}\thinspace \mathrm du\\=\pi(1-e^{-\rho^2}).\end{gathered}</script>

令 <script type="math/tex">\rho\to\infty</script>，得到 <script type="math/tex">I^2=\pi</script>。取正平方根，就得到欧拉–泊松积分的两个常用形式。

<script type="math/tex; mode=display">\begin{gathered}\int_{-\infty}^\infty e^{-x^2}\thinspace \mathrm dx=\sqrt\pi,\\\int_0^\infty e^{-x^2}\thinspace \mathrm dx=\frac{\sqrt\pi}2.\end{gathered}</script>

### 证明二　用两块四分之一圆盘夹住正方形

只看第一象限，记 <script type="math/tex">A_R=\int_0^R e^{-x^2}\thinspace \mathrm dx</script>。图 1 右侧正方形上的积分等于 <script type="math/tex">A_R^2</script>。内侧四分之一圆盘的半径为 <script type="math/tex">R</script>，外侧的半径为 <script type="math/tex">\sqrt2 R</script>，后者恰好经过顶点 <script type="math/tex">(R,R)</script>。

半径为 <script type="math/tex">\rho</script> 的四分之一圆盘上的积分为

<script type="math/tex; mode=display">Q(\rho)=\frac\pi4(1-e^{-\rho^2}).</script>

权重非负，积分大小随区域的包含关系排列。于是

<script type="math/tex; mode=display">\begin{gathered}Q(R)\le A_R^2\le Q(\sqrt2 R),\\\frac\pi4(1-e^{-R^2})\le A_R^2\\\le\frac\pi4(1-e^{-2R^2}).\end{gathered}</script>

两端同时趋于 <script type="math/tex">\frac\pi4</script>，夹逼得 <script type="math/tex">A=\frac{\sqrt\pi}2</script>。这个证明还有一个好处，有限的 <script type="math/tex">R</script> 也能给出误差界。

**自测。** 若只积到 <script type="math/tex">R=2</script>，用 <script type="math/tex">A_2^2</script> 代替 <script type="math/tex">A^2</script>，少算了多少？如何把它换成面积本身的误差？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

从 <script type="math/tex">\frac\pi4</script> 减去上、下界时，不等号的方向要重新排列。再分解平方差。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

代入 <script type="math/tex">R=2</script> 得

<script type="math/tex; mode=display">\frac\pi4 e^{-8}\le A^2-A_2^2\le\frac\pi4 e^{-4}.</script>

要估计 <script type="math/tex">A-A_2</script>，须把平方误差除以 <script type="math/tex">A+A_2</script>。由于 <script type="math/tex">A+A_2\gt A</script>，可得 <script type="math/tex">0\lt A-A_2\lt \frac{\sqrt\pi}2 e^{-4}</script>。下文直接估计尾部，还能得到更紧的上界。

</details>

### 证明三　换序后出现反正切

对固定的 <script type="math/tex">y\gt 0</script>，在 <script type="math/tex">A</script> 的积分里令 <script type="math/tex">u=xy</script>，就有

<script type="math/tex; mode=display">\int_0^\infty e^{-x^2y^2}\thinspace \mathrm dx=\frac Ay.</script>

乘 <script type="math/tex">y e^{-y^2}</script> 后对 <script type="math/tex">y</script> 从零积到无穷。右边是 <script type="math/tex">A^2</script>，左边的被积函数为 <script type="math/tex">y e^{-(1+x^2)y^2}</script>。先对 <script type="math/tex">y</script> 积分，有一个天然的配对因子 <script type="math/tex">y</script>。

这里的换序由非负函数的 Tonelli 定理保证。也可以先在有限矩形内换序，再扩大矩形，用单调收敛取极限。上式中的 <script type="math/tex">\frac Ay</script> 只对 <script type="math/tex">y\gt 0</script> 使用，乘完以后的二重积分核在 <script type="math/tex">y=0</script> 处可取零。

<script type="math/tex; mode=display">\begin{gathered}\int_0^\infty y e^{-(1+x^2)y^2}\thinspace \mathrm dy\\=\frac1{2(1+x^2)}.\end{gathered}</script>

剩下的一元积分就能直接算了。

<script type="math/tex; mode=display">\begin{gathered}A^2=\frac12\int_0^\infty\frac{\mathrm dx}{1+x^2}\\=\frac12\lim_{R\to\infty}\arctan R=\frac\pi4.\end{gathered}</script>

| 方法 | 先做哪一步 | 需要检查什么 |
| --- | --- | --- |
| 整圆盘 | 将全轴积分平方 | 面积元中的 <script type="math/tex">r</script> |
| 夹逼 | 截到 <script type="math/tex">[0,R]</script> | 内外圆的半径 |
| 换序 | 先缩放再交换次序 | 非负性与 <script type="math/tex">y\gt 0</script> |

### 高斯尾部有多大

把起点从零移到 <script type="math/tex">x\gt 0</script>，剩余面积记为 <script type="math/tex">I(x)=\int_x^\infty e^{-t^2}\thinspace \mathrm dt</script>。这里带自变量的 <script type="math/tex">I(x)</script> 表示尾积分，前面的 <script type="math/tex">I</script> 表示整条实轴上的积分。

![高斯曲线在横坐标一处用虚线分开，右边橙色部分为尾积分](/images/engineering-math/gaussian-tail-area.webp)

*图 2　令 <script type="math/tex">x=1</script>，橙色部分就是 <script type="math/tex">I(1)</script>。起点继续向右移时，曲线下降，尾部面积也缩小。*

怎样给出一个能算出误差方向的近似式？把 <script type="math/tex">e^{-t^2}</script> 写成 <script type="math/tex">\frac1{2t}\cdot2te^{-t^2}</script>。后半部分的原函数为 <script type="math/tex">-e^{-t^2}</script>。先在有限区间分部积分，再让上限趋于无穷。

<script type="math/tex; mode=display">\begin{gathered}I(x)=\frac{e^{-x^2}}{2x}-E(x),\\E(x)=\int_x^\infty\frac{e^{-t^2}}{2t^2}\thinspace \mathrm dt.\end{gathered}</script>

由于 <script type="math/tex">t\ge x\gt 0</script>，有 <script type="math/tex">0\lt E(x)\le\frac{I(x)}{2x^2}</script>。代回并移项，得到

<script type="math/tex; mode=display">\frac{2x^2}{2x^2+1}\le 2xe^{x^2}I(x)\lt 1.</script>

所以 <script type="math/tex">2xe^{x^2}I(x)\to1</script>。用 <script type="math/tex">\frac{e^{-x^2}}{2x}</script> 估计尾部时，结果偏大。取 <script type="math/tex">x=2</script>，得到 <script type="math/tex">A-A_2=I(2)\lt \frac{e^{-4}}4</script>，比圆盘夹逼给出的上界更小。

### 练习　渐近线和曲线之间还有多少面积

设 <script type="math/tex">f(x)=\int_0^x e^{-t^2}\thinspace \mathrm dt</script>。求正方向上的水平渐近线，以及它与曲线、纵轴围出的面积。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把每一条竖线的高度写成上面的尾积分。在 <script type="math/tex">0\le x\le t</script> 的区域里，固定 <script type="math/tex">t</script> 后，<script type="math/tex">x</script> 可以走多远？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由于 <script type="math/tex">f(x)\to A</script>，渐近线是 <script type="math/tex">y=\frac{\sqrt\pi}2</script>。竖向距离为 <script type="math/tex">A-f(x)=I(x)</script>。对非负函数交换积分次序，固定 <script type="math/tex">t</script> 时横向长度是 <script type="math/tex">t</script>。

<script type="math/tex; mode=display">\begin{gathered}S=\int_0^\infty I(x)\thinspace \mathrm dx\\=\int_0^\infty t e^{-t^2}\thinspace \mathrm dt=\frac12.\end{gathered}</script>

也可在 <script type="math/tex">[0,R]</script> 上分部积分。由 <script type="math/tex">RI(R)\le\frac12e^{-R^2}</script> 知道边界项趋零。

</details>

**变式。** 若 <script type="math/tex">G^{\prime}(x)=e^{-x^2}</script> 且 <script type="math/tex">G(x)\to0</script>，求 <script type="math/tex">\lim_{x\to\infty}\int_0^x t^2G(t)\thinspace \mathrm dt</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

递增函数从下方趋近零，先确定 <script type="math/tex">G</script> 的符号。换序时，原来代表长度的 <script type="math/tex">t</script> 要换成一个平方函数的积分。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由边界条件，<script type="math/tex">G(t)=-\int_t^\infty e^{-u^2}\thinspace \mathrm du</script>。先对绝对值换序，固定 <script type="math/tex">u</script>，内层积分为 <script type="math/tex">\int_0^u t^2\thinspace \mathrm dt=\frac{u^3}3</script>。

令 <script type="math/tex">v=u^2</script>，于是

<script type="math/tex; mode=display">\begin{gathered}\int_0^\infty t^2|G(t)|\thinspace \mathrm dt\\=\frac16\int_0^\infty v e^{-v}\thinspace \mathrm dv=\frac16.\end{gathered}</script>

绝对积分有限，恢复负号后所求极限为 <script type="math/tex">-\frac16</script>。

</details>

## Gamma 积分的收敛范围、递推与缩放

### 参数为什么必须为正

对实数 <script type="math/tex">\alpha\gt 0</script>，第二类欧拉积分定义为

<script type="math/tex; mode=display">\Gamma(\alpha)=\int_0^\infty t^{\alpha-1}e^{-t}\thinspace \mathrm dt.</script>

固定 <script type="math/tex">\alpha</script>，沿积分区间移动的是 <script type="math/tex">t</script>。在零附近，指数因子趋于 <script type="math/tex">1</script>，所以要让 <script type="math/tex">t^{\alpha-1}</script> 可积，即 <script type="math/tex">\alpha-1\gt -1</script>。当 <script type="math/tex">\alpha=0</script>，左端就出现 <script type="math/tex">\frac1t</script> 型的对数发散。

尾部的情况不同。对每个固定实数 <script type="math/tex">\alpha</script>，<script type="math/tex">t^{\alpha-1}e^{-\frac t2}</script> 在 <script type="math/tex">[1,\infty)</script> 上有界。再乘 <script type="math/tex">e^{-\frac t2}</script>，就得到一个可积的指数上界。因而决定这个积分定义范围的是零端。

令 <script type="math/tex">t=x^2</script>，得到另一种方便处理高斯核的形式。

<script type="math/tex; mode=display">\Gamma(\alpha)=2\int_0^\infty x^{2\alpha-1}e^{-x^2}\thinspace \mathrm dx.</script>

取 <script type="math/tex">\alpha=\frac12</script>，幂次恰好为零，故 <script type="math/tex">\Gamma(\frac12)=2A=\sqrt\pi</script>。定义及参数范围可对照 [NIST 的 Gamma 函数定义](https://dlmf.nist.gov/5.2)。

### 分部积分把阶乘接到半整数上

在 <script type="math/tex">0\lt \varepsilon\lt R</script> 上先算 <script type="math/tex">\Gamma(\alpha+1)</script> 的截断积分。对 <script type="math/tex">t^\alpha</script> 求导，将 <script type="math/tex">e^{-t}</script> 积分。

<script type="math/tex; mode=display">\begin{gathered}\int_\varepsilon^R t^\alpha e^{-t}\thinspace \mathrm dt\\=[-t^\alpha e^{-t}]_\varepsilon^R\\+\alpha\int_\varepsilon^R t^{\alpha-1}e^{-t}\thinspace \mathrm dt.\end{gathered}</script>

在零端，<script type="math/tex">\alpha\gt 0</script> 保证幂趋零。在无穷端，指数衰减压过幂的增长。因此两个边界项分别趋零，得到 <script type="math/tex">\Gamma(\alpha+1)=\alpha\Gamma(\alpha)</script>。

由 <script type="math/tex">\Gamma(1)=1</script> 可知，对非负整数 <script type="math/tex">n</script>，<script type="math/tex">\Gamma(n+1)=n!</script>。这里的参数比阶乘中的整数多一。半整数则从 <script type="math/tex">\Gamma(\frac12)</script> 开始递推。

| 整数参数 | 半整数参数 |
| --- | --- |
| <script type="math/tex">\Gamma(1)=1</script> | <script type="math/tex">\Gamma(\frac12)=\sqrt\pi</script> |
| <script type="math/tex">\Gamma(2)=1!</script> | <script type="math/tex">\Gamma(\frac32)=\frac{\sqrt\pi}2</script> |
| <script type="math/tex">\Gamma(3)=2!</script> | <script type="math/tex">\Gamma(\frac52)=\frac{3\sqrt\pi}4</script> |
| <script type="math/tex">\Gamma(4)=3!</script> | <script type="math/tex">\Gamma(\frac72)=\frac{15\sqrt\pi}8</script> |

### 练习　改变高斯核的尺度

先把指数改为 <script type="math/tex">-4x^2</script>。再求 <script type="math/tex">a\gt 0</script> 时的 <script type="math/tex">\int_0^\infty x^4e^{-ax^2}\thinspace \mathrm dx</script>，并讨论 <script type="math/tex">a\le0</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

第一问把横坐标放大两倍。第二问让整个 <script type="math/tex">ax^2</script> 变成新变量，记得微分也会贡献一个幂次。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">u=2x</script>，正半轴映回自身，微分变为原来的一半，故 <script type="math/tex">\int_0^\infty e^{-4x^2}\thinspace \mathrm dx=\frac A2=\frac{\sqrt\pi}4</script>。

当 <script type="math/tex">a\gt 0</script>，令 <script type="math/tex">t=ax^2</script>，则

<script type="math/tex; mode=display">x^4\thinspace \mathrm dx=\frac{t^{\frac32}}{2a^{\frac52}}\thinspace \mathrm dt.</script>

把 <script type="math/tex">\frac32</script> 看成 <script type="math/tex">\alpha-1</script>，得到

<script type="math/tex; mode=display">\begin{gathered}\int_0^\infty x^4e^{-ax^2}\thinspace \mathrm dx\\=\frac{\Gamma(\frac52)}{2a^{\frac52}}=\frac{3\sqrt\pi}{8a^{\frac52}}.\end{gathered}</script>

换用 <script type="math/tex">u=\sqrt a\thinspace x</script> 检查，四次幂带来 <script type="math/tex">a^{-2}</script>，微分带来 <script type="math/tex">a^{-\frac12}</script>，合起来正是 <script type="math/tex">a^{-\frac52}</script>。当 <script type="math/tex">a\le0</script> 时，被积函数在正半轴上至少为 <script type="math/tex">x^4</script>，积分发散。

</details>

### 三条延伸公式各解决什么问题

**大整数的近似。** 当正整数 <script type="math/tex">n\to\infty</script> 时，[斯特林公式](https://dlmf.nist.gov/5.11) 给出

<script type="math/tex; mode=display">\Gamma(n+1)=n!\sim\sqrt{2\pi n}\left(\frac ne\right)^n.</script>

符号 <script type="math/tex">\sim</script> 表示两侧之比趋于 <script type="math/tex">1</script>。它描述相对误差，不要求两者之差趋零。

**从有限乘积逼近。** 对 <script type="math/tex">\alpha\gt 0</script>，定义

<script type="math/tex; mode=display">P_n=\frac{(n-1)!}{\alpha(\alpha+1)\cdots(\alpha+n-1)}.</script>

[欧拉–高斯极限](https://dlmf.nist.gov/5.8) 可以写成 <script type="math/tex">\Gamma(\alpha)=\lim_{n\to\infty} n^\alpha P_n</script>。下面用有限区间积分看清乘积和极限是怎样接起来的。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

让 <script type="math/tex">x^{\alpha-1}</script> 积分，让 <script type="math/tex">(1-x)^{n-1}</script> 求导。做完递推，再把 <script type="math/tex">[0,1]</script> 拉长到 <script type="math/tex">[0,n]</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">B(\alpha,n)=\int_0^1x^{\alpha-1}(1-x)^{n-1}\thinspace \mathrm dx</script>。当 <script type="math/tex">n\gt 1</script>，分部积分给出

<script type="math/tex; mode=display">\begin{gathered}B(\alpha,n)\\=\frac{n-1}{\alpha}B(\alpha+1,n-1).\end{gathered}</script>

反复降低第二个参数，最后用 <script type="math/tex">B(s,1)=\frac1s</script>，得到 <script type="math/tex">B(\alpha,n)=P_n</script>。取 <script type="math/tex">x=\frac tn</script> 后，

<script type="math/tex; mode=display">\begin{gathered}n^\alpha P_n\\=\int_0^n t^{\alpha-1}\left(1-\frac tn\right)^{n-1}\thinspace \mathrm dt.\end{gathered}</script>

在 <script type="math/tex">t\ge n</script> 处补零。对固定 <script type="math/tex">t\gt 0</script>，括号幂趋于 <script type="math/tex">e^{-t}</script>。当 <script type="math/tex">0\lt t\lt n</script> 且 <script type="math/tex">n\ge2</script>，用 <script type="math/tex">\ln(1-u)\le-u</script> 得

<script type="math/tex; mode=display">\left(1-\frac tn\right)^{n-1}\le e^{-\frac t2}.</script>

因此整项由 <script type="math/tex">t^{\alpha-1}e^{-\frac t2}</script> 控制。它在两端都可积，控制收敛定理就允许把极限移入积分，得到 <script type="math/tex">\Gamma(\alpha)</script>。

</details>

**参数互补的乘积。** 当 <script type="math/tex">0\lt \alpha\lt 1</script>，可使用 [Gamma 余元公式](https://dlmf.nist.gov/5.5)。

<script type="math/tex; mode=display">\Gamma(\alpha)\Gamma(1-\alpha)=\frac{\pi}{\sin(\pi\alpha)}.</script>

在此范围内两个参数均为正。取 <script type="math/tex">\alpha=\frac12</script>，等式两边均为 <script type="math/tex">\pi</script>，与高斯积分得到的值一致。

### 改变下限，为什么允许负参数

给定 <script type="math/tex">z\gt 0</script>，上不完全 Gamma 函数定义为

<script type="math/tex; mode=display">\Gamma(s,z)=\int_z^\infty e^{-u}u^{s-1}\thinspace \mathrm du.</script>

下限避开了零点，故每个实数 <script type="math/tex">s</script> 都可以使用这个积分。例如 <script type="math/tex">\Gamma(1,1)=e^{-1}</script>。若再令 <script type="math/tex">z\downarrow0</script>，只有 <script type="math/tex">s\gt 0</script> 才能得到有限的完全 Gamma 积分。

**端点练习。** 对哪些实数 <script type="math/tex">p</script>，<script type="math/tex">\int_0^{\frac\pi2}|\ln\sin x|^p\thinspace \mathrm dx</script> 收敛？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

零附近的对数趋向负无穷，另一端的对数却趋零。当 <script type="math/tex">p\lt 0</script> 时，哪个端点可能产生分母为零的问题？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当 <script type="math/tex">x\to0^+</script> 时，<script type="math/tex">|\ln\sin x|\sim|\ln x|</script>。在 <script type="math/tex">(0,\delta]</script> 上取 <script type="math/tex">0\lt \delta\lt 1</script>，令 <script type="math/tex">t=-\ln x</script>，比较积分变为

<script type="math/tex; mode=display">\begin{gathered}\int_{-\ln\delta}^\infty t^p e^{-t}\thinspace \mathrm dt\\=\Gamma(p+1,-\ln\delta).\end{gathered}</script>

它的下限严格为正，任何实数 <script type="math/tex">p</script> 都能通过这一端的检查。

令 <script type="math/tex">h=\frac\pi2-x</script>。当 <script type="math/tex">h\to0^+</script>，有 <script type="math/tex">-\ln\cos h\sim\frac{h^2}2</script>。所以右端与 <script type="math/tex">h^{2p}</script> 同阶，必须满足 <script type="math/tex">2p\gt -1</script>。最终范围是 <script type="math/tex">p\gt -\frac12</script>，等号处发生对数发散。

</details>

[上一篇：Wallis 公式与区间再现：三角幂递推和对称换元](/notes/engineering-math-definite-integrals-08/) · [下一篇：Beta 函数与欧拉积分：双端判敛和三类换元](/notes/engineering-math-definite-integrals-10/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
