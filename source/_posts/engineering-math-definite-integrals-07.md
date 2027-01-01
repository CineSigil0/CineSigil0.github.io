---
title: 定积分自测：黎曼和误差、反常积分与几何建模
date: 2027-01-01 10:30:00
description: 从右端矩形多出的三角形出发，练习控制误差、寻找最佳常数，再用七道题检验跳点、平均值、形心和旋转面积。
categories: [工科数学分析]
tags: [定积分, 黎曼和, 反常积分, 形心]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/right-sum-triangles.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

用右端点的高度画矩形，估算直线 <script type="math/tex">y=x</script> 下的面积。每个橙色小三角形都在缩小，能保证它们合起来的面积也趋于零吗？

![直线下方为绿色，两个和四个右端矩形多算的三角形为橙色](/images/engineering-math/right-sum-triangles.webp)

*图 1　左右两图都取区间 <script type="math/tex">[0,1]</script>。分成四格后，每个橙色三角形的面积只剩原来的四分之一，个数却翻了一倍。*

## 黎曼和的总误差与积分不等式的最佳常数

### 固定区间与变长区间

先算图里的两次取样。分成 <script type="math/tex">n</script> 格时，第 <script type="math/tex">k</script> 格的宽为 <script type="math/tex">\frac1n</script>，右端高度为 <script type="math/tex">\frac kn</script>。这里 <script type="math/tex">k</script> 标记同一次分割里的位置，<script type="math/tex">n</script> 决定整次分割的精细程度。

<script type="math/tex; mode=display">\frac1n\sum_{k=1}^n\frac kn=\frac12+\frac1{2n}.</script>

取 <script type="math/tex">n=2</script> 得 <script type="math/tex">\frac34</script>，取 <script type="math/tex">n=4</script> 得 <script type="math/tex">\frac58</script>。与准确面积 <script type="math/tex">\frac12</script> 相比，多算的部分从 <script type="math/tex">\frac14</script> 减到 <script type="math/tex">\frac18</script>。

现在把右端点也移远。在 <script type="math/tex">[0,n]</script> 上，仍按宽 <script type="math/tex">\frac1n</script> 做右端矩形。矩形面积之和减去定积分，极限是多少？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先不求和。画出一格多算的三角形，标出它的底和高。区间总长度除以格宽，得出格数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

每格的底和高都是 <script type="math/tex">\frac1n</script>，多算 <script type="math/tex">\frac1{2n^2}</script>。总共有 <script type="math/tex">n^2</script> 格，故误差恒为 <script type="math/tex">\frac12</script>。直接求和也得到

<script type="math/tex; mode=display">\begin{gathered}\frac1{n^2}\sum_{k=1}^{n^2}k-\int_0^n x\thinspace \mathrm dx\\=\frac{n^2+1}2-\frac{n^2}2=\frac12.\end{gathered}</script>

固定区间上的黎曼和收敛定理，不能直接控制随 <script type="math/tex">n</script> 变长的区间。

</details>

**再变一次。** 仍取 <script type="math/tex">[0,n]</script>。若把宽度改成 <script type="math/tex">\frac1{n^2}</script>，或改用每格中点的高度，结果会怎样？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把每格的宽记为 <script type="math/tex">h</script>，先写出单格误差和格数的乘积。中点取样时比较左右两个半格。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

右端取样的总误差为 <script type="math/tex">\frac nh\cdot\frac{h^2}2=\frac{nh}2</script>。取 <script type="math/tex">h=\frac1{n^2}</script>，就有 <script type="math/tex">n^3</script> 格，每格多算 <script type="math/tex">\frac1{2n^4}</script>，合计 <script type="math/tex">\frac1{2n}\to0</script>。

对直线，中点矩形左半格多算的三角形恰好填平右半格的缺口。无论格宽如何，每格的净误差都是零。

</details>

| 区间 | 右端取样宽度 | 总误差 |
| --- | --- | --- |
| <script type="math/tex">[0,1]</script> | <script type="math/tex">\frac1n</script> | <script type="math/tex">\frac1{2n}</script> |
| <script type="math/tex">[0,n]</script> | <script type="math/tex">\frac1n</script> | <script type="math/tex">\frac12</script> |
| <script type="math/tex">[0,n]</script> | <script type="math/tex">\frac1{n^2}</script> | <script type="math/tex">\frac1{2n}</script> |

### 只凭网格趋细，能否判断振荡和的极限

考虑双重求和，其中 <script type="math/tex">i</script> 从 <script type="math/tex">3n</script> 到 <script type="math/tex">7n</script>，<script type="math/tex">j</script> 的上限记为 <script type="math/tex">N</script>。

<script type="math/tex; mode=display">\begin{gathered}S_n(N)\\=\frac1{n^2}\sum_{j=1}^N\sum_{i=3n}^{7n}\sin\left(\frac in\cdot\frac jn\right).\end{gathered}</script>

取固定正整数 <script type="math/tex">M</script>。若 <script type="math/tex">N=Mn</script>，它对应哪个积分？若改成 <script type="math/tex">N=\lfloor e^n\rfloor</script>，能否照搬同一证明？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分别写出最远采样点。和式把 <script type="math/tex">i=3n</script> 那一行也算进去了，先估计这一行的贡献。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当 <script type="math/tex">N=Mn</script> 时，最远纵坐标为 <script type="math/tex">M</script>。多出的一行只有 <script type="math/tex">Mn</script> 项，乘权重后绝对值至多为 <script type="math/tex">\frac Mn</script>。其余项是固定矩形上的右上角取样，因 <script type="math/tex">\sin(xy)</script> 连续，极限为

<script type="math/tex; mode=display">\begin{gathered}\int_3^7\int_0^M\sin(xy)\thinspace \mathrm dy\thinspace \mathrm dx\\=\int_3^7\frac{1-\cos(Mx)}x\thinspace \mathrm dx.\end{gathered}</script>

改成指数上限后，最远纵坐标是 <script type="math/tex">\frac{\lfloor e^n\rfloor}{n}</script>。固定矩形上的论证只控制了前 <script type="math/tex">Mn</script> 项。要沿用截断方法，还要估计后面整段离散振荡的贡献，不能从固定 <script type="math/tex">M</script> 的结论直接交换极限。

前面三角形的反例只否定了“格宽趋零就够了”这个理由，不能据此断定这个振荡和发散。对几乎所有参数成立的结论也不能直接套到一个指定参数上。

</details>

### 不知道原函数，怎样确定最小常数

对任意 <script type="math/tex">[0,1]</script> 上的连续实函数 <script type="math/tex">f</script>，求使下式成立的最小常数 <script type="math/tex">C</script>。

<script type="math/tex; mode=display">\begin{gathered}\left(\int_0^1 xf(x)\thinspace \mathrm dx\right)^2\\\le C\int_0^1 f(x)^2\thinspace \mathrm dx.\end{gathered}</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

试把 <script type="math/tex">f(x)</script> 和 <script type="math/tex">tx</script> 放进同一个平方。找到可用的常数后，还要找一个不能把常数再减小的例子。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

记 <script type="math/tex">A=\int_0^1 xf(x)\thinspace \mathrm dx</script>，<script type="math/tex">B=\int_0^1 f(x)^2\thinspace \mathrm dx</script>。任取实数 <script type="math/tex">t</script>，都有

<script type="math/tex; mode=display">\begin{gathered}0\le\int_0^1(f(x)-tx)^2\thinspace \mathrm dx\\=B-2tA+\frac{t^2}3.\end{gathered}</script>

取 <script type="math/tex">t=3A</script> 使右边最小，得 <script type="math/tex">B-3A^2\ge0</script>，故 <script type="math/tex">C=\frac13</script> 可用。再取 <script type="math/tex">f(x)=x</script>，此时 <script type="math/tex">A=B=\frac13</script>，且 <script type="math/tex">B\gt 0</script>。等号确实能达到，最小常数就是 <script type="math/tex">\frac13</script>。

</details>

### 含参积分在哪里取到最小值

设 <script type="math/tex">\alpha\gt 0</script>，求使 <script type="math/tex">f(\alpha)</script> 最小的 <script type="math/tex">\alpha</script>。

<script type="math/tex; mode=display">f(\alpha)=\int_0^\alpha\ln x\ln(\alpha-x)\thinspace \mathrm dx.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先把区间缩放到 <script type="math/tex">[0,1]</script>。两端的对数都可积，可以先保留与参数无关的常数，再用级数算出它。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">x=\alpha t</script>，<script type="math/tex">L=\ln\alpha</script>。展开 <script type="math/tex">(L+\ln t)(L+\ln(1-t))</script>。反射 <script type="math/tex">t\mapsto1-t</script> 后，两项一次对数的积分均为 <script type="math/tex">-1</script>，所以

<script type="math/tex; mode=display">\begin{gathered}f(\alpha)=\alpha(L^2-2L+C),\\C=\int_0^1\ln t\ln(1-t)\thinspace \mathrm dt.\end{gathered}</script>

在零附近乘积与 <script type="math/tex">-t\ln t</script> 等价，另一端由对称性也可积。把 <script type="math/tex">-\ln(1-t)</script> 展成幂级数，乘 <script type="math/tex">-\ln t</script> 后各项非负，可用单调收敛定理逐项积分。分部积分给出

<script type="math/tex; mode=display">\begin{gathered}\int_0^1(-\ln t)t^k\thinspace \mathrm dt\\=\frac1{(k+1)^2}.\end{gathered}</script>

于是 <script type="math/tex">C=\sum_{k=1}^\infty\frac1{k(k+1)^2}</script>。把通项拆成

<script type="math/tex; mode=display">\frac1k-\frac1{k+1}-\frac1{(k+1)^2}.</script>

前两项相消后总和为 <script type="math/tex">1</script>，最后一项用平方倒数和，得到 <script type="math/tex">C=2-\frac{\pi^2}6</script>。

记 <script type="math/tex">c=\frac\pi{\sqrt6}</script>，则 <script type="math/tex">f^{\prime}(\alpha)=L^2-c^2</script>。导数在 <script type="math/tex">e^{-c}</script> 和 <script type="math/tex">e^c</script> 处分界，符号依次为正、负、正。还需排除左边界的影响。

当 <script type="math/tex">\alpha\to0^+</script> 时，<script type="math/tex">f(\alpha)\to0</script>，当 <script type="math/tex">\alpha\to+\infty</script> 时，<script type="math/tex">f(\alpha)\to+\infty</script>。而 <script type="math/tex">f(e^c)=2e^c(1-c)\lt 0</script>，所以唯一的最小点为 <script type="math/tex">\alpha=e^c</script>。

</details>

### 换一个条件，重新选方法

**曲边梯形与柯西不等式。** 若 <script type="math/tex">a\lt b</script> 且 <script type="math/tex">f,g\in C[a,b]</script>，先说明 <script type="math/tex">f\gt 0</script> 时图像与横轴间的面积怎样由矩形得到。再去掉正值条件，证明

<script type="math/tex; mode=display">\left(\int_a^b fg\right)^2\le\int_a^b f^2\cdot\int_a^b g^2.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

面积要写出每块的宽和高。不等式沿用上面的平方，把 <script type="math/tex">x</script> 改成 <script type="math/tex">g(x)</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第 <script type="math/tex">i</script> 块取高度 <script type="math/tex">f(\xi_i)</script> 和宽 <script type="math/tex">\Delta x_i</script>，将乘积求和，让最大宽度趋零，得 <script type="math/tex">S=\int_a^b f(x)\thinspace \mathrm dx</script>。

对不等式，若 <script type="math/tex">\int_a^b g^2=0</script>，连续性给出 <script type="math/tex">g\equiv0</script>，两边同为零。否则令 <script type="math/tex">t=\frac{\int_a^b fg}{\int_a^b g^2}</script>，代入 <script type="math/tex">\int_a^b(f-tg)^2\ge0</script>，展开、移项即得。

</details>

**反射与函数方程。** 连续函数对任意 <script type="math/tex">x,y\gt 0</script> 满足 <script type="math/tex">f(x)+f(y)=f(xy)</script>。求 <script type="math/tex">\int_0^1\frac{f(1+x)}{1+x^2}\thinspace \mathrm dx</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

令 <script type="math/tex">x=\tan t</script>，再把 <script type="math/tex">t</script> 与 <script type="math/tex">\frac\pi4-t</script> 配对。两个函数自变量的乘积是多少？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

换元后 <script type="math/tex">I=\int_0^{\frac\pi4} f(1+\tan t)\thinspace \mathrm dt</script>。由正切差角公式，

<script type="math/tex; mode=display">\begin{gathered}1+\tan\left(\frac\pi4-t\right)\\=\frac2{1+\tan t}.\end{gathered}</script>

两种写法相加，函数方程把被积函数变成常数 <script type="math/tex">f(2)</script>，所以 <script type="math/tex">2I=\frac\pi4f(2)</script>，即 <script type="math/tex">I=\frac\pi8 f(2)</script>。

</details>

**换序后配平方。** 设 <script type="math/tex">g</script> 在 <script type="math/tex">[0,1]</script> 可积，<script type="math/tex">\int_0^1 g(t)\thinspace \mathrm dt=a</script>。连续函数 <script type="math/tex">f</script> 满足 <script type="math/tex">\int_0^x f(t)\thinspace \mathrm dt\ge g(x)</script>。证明 <script type="math/tex">\int_0^1 f^2(t)\thinspace \mathrm dt\ge\frac{6a-1}3</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先把不等式对 <script type="math/tex">x</script> 积分。在三角形 <script type="math/tex">0\le t\le x\le1</script> 上固定 <script type="math/tex">t</script>，剩下的横向长度是多少？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

交换次序后，<script type="math/tex">a\le\int_0^1(1-t)f(t)\thinspace \mathrm dt</script>。展开非负积分 <script type="math/tex">\int_0^1[f(t)-(1-t)]^2\thinspace \mathrm dt</script>，利用 <script type="math/tex">\int_0^1(1-t)^2\thinspace \mathrm dt=\frac13</script>，便得 <script type="math/tex">\int_0^1 f^2(t)\thinspace \mathrm dt\ge2a-\frac13</script>。

</details>

## 跳点处的差商、双端收敛与几何微元

### 1　两个积分端点同时穿过跳点

设 <script type="math/tex">f(t)</script> 在 <script type="math/tex">t\lt 0</script> 时为 <script type="math/tex">e^t</script>，在 <script type="math/tex">t\ge0</script> 时为 <script type="math/tex">2+t</script>。令

<script type="math/tex; mode=display">\begin{gathered}A(x)=\int_x^{2x}f(t)\thinspace \mathrm dt,\\ B(x)=A(x)-A(-x).\end{gathered}</script>

判断 <script type="math/tex">A,B</script> 在零点是否可导，并求存在的导数。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

端点落在跳点时，直接检查差商。用 <script type="math/tex">t=xs</script>，负的 <script type="math/tex">x</script> 也能把积分区间变成 <script type="math/tex">[1,2]</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

有 <script type="math/tex">A(0)=B(0)=0</script>。对 <script type="math/tex">x\ne0</script>，

<script type="math/tex; mode=display">\frac{A(x)}x=\int_1^2 f(xs)\thinspace \mathrm ds.</script>

当 <script type="math/tex">x\lt 0</script> 时，反向积分的符号已经包含在 <script type="math/tex">\mathrm dt=x\thinspace \mathrm ds</script> 中。从右侧趋零，<script type="math/tex">2+xs</script> 一致趋于 <script type="math/tex">2</script>。从左侧趋零，<script type="math/tex">e^{xs}</script> 一致趋于 <script type="math/tex">1</script>。所以 <script type="math/tex">A_{+}^{\prime}(0)=2</script>、<script type="math/tex">A_{-}^{\prime}(0)=1</script>，<script type="math/tex">A</script> 在零点不可导。

再看 <script type="math/tex">\frac{B(x)}x=\frac{A(x)}x+\frac{A(-x)}{-x}</script>。无论从哪边靠近，两项总是一项趋于 <script type="math/tex">2</script>，另一项趋于 <script type="math/tex">1</script>，故 <script type="math/tex">B^{\prime}(0)=3</script>。

</details>

### 2　平均值有极限，函数本身呢

设 <script type="math/tex">f</script> 在 <script type="math/tex">[0,\infty)</script> 连续，<script type="math/tex">x\gt 0</script> 时定义 <script type="math/tex">M(x)=\frac1x\int_0^x f(t)\thinspace \mathrm dt</script>。证明 <script type="math/tex">f(x)\to L</script> 时 <script type="math/tex">M(x)\to L</script>，其中 <script type="math/tex">L</script> 有限，<script type="math/tex">x\to+\infty</script>。逆命题是否成立？若 <script type="math/tex">f</script> 单调不减呢？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

顺向把前面一段固定下来。反向将 <script type="math/tex">f(x)</script> 与 <script type="math/tex">[0,x]</script>、<script type="math/tex">[x,2x]</script> 上的平均高度比较。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

给定 <script type="math/tex">\varepsilon\gt 0</script>，取 <script type="math/tex">A</script> 使得 <script type="math/tex">t\ge A</script> 时 <script type="math/tex">|f(t)-L|\lt \varepsilon</script>。记 <script type="math/tex">K=\int_0^A|f(t)-L|\thinspace \mathrm dt</script>，则 <script type="math/tex">x\gt A</script> 时

<script type="math/tex; mode=display">\begin{gathered}|M(x)-L|\\\le\frac Kx+\varepsilon\frac{x-A}x.\end{gathered}</script>

第一项趋零，第二项不超过任意给定的 <script type="math/tex">\varepsilon</script>，故 <script type="math/tex">M(x)\to L</script>。

取 <script type="math/tex">f(t)=\cos(2t)</script>，则 <script type="math/tex">M(x)=\frac{\sin(2x)}{2x}\to0</script>，而函数本身持续振荡，逆命题一般不成立。

若 <script type="math/tex">f</script> 单调不减，就有

<script type="math/tex; mode=display">\begin{gathered}M(x)\le f(x)\\\le\frac1x\int_x^{2x} f(t)\thinspace \mathrm dt\\=2M(2x)-M(x).\end{gathered}</script>

当 <script type="math/tex">M(x)\to L</script> 时，上下界都趋于 <script type="math/tex">L</script>，由夹逼得 <script type="math/tex">f(x)\to L</script>。

</details>

### 3　从权重认出非等分的黎曼和

求极限

<script type="math/tex; mode=display">\lim_{n\to\infty}\sum_{k=1}^n\frac{2k-1}{n^2}\ln\left(1+\frac{k^2}{n^2}\right).</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

对数内的 <script type="math/tex">\frac{k^2}{n^2}</script> 像一个取样点。看看相邻两点之差能否还原前面的权重。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">t_k=(\frac kn)^2</script>，其中 <script type="math/tex">0\le k\le n</script>。由 <script type="math/tex">2k-1=k^2-(k-1)^2</script> 得

<script type="math/tex; mode=display">t_k-t_{k-1}=\frac{2k-1}{n^2}.</script>

最大宽度为 <script type="math/tex">\frac{2n-1}{n^2}\to0</script>，分点从 <script type="math/tex">0</script> 到 <script type="math/tex">1</script>。因此原式是连续函数 <script type="math/tex">\ln(1+t)</script> 的右端和的极限。令 <script type="math/tex">u=1+t</script>，得到

<script type="math/tex; mode=display">\begin{gathered}\int_1^2\ln u\thinspace \mathrm du\\=[u\ln u-u]_1^2\\=2\ln2-1.\end{gathered}</script>

</details>

### 4　临界幂次外还有一层对数

求使下列积分收敛的所有实参数 <script type="math/tex">(p,q)</script>。

<script type="math/tex; mode=display">\int_0^\infty\frac{\mathrm dx}{x^p(1+x)^{1-p}[\ln(e+x)]^q}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

从 <script type="math/tex">1</script> 处分开。检查无穷远处两项幂的指数相加后，还剩哪个参数？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在零端，<script type="math/tex">(1+x)^{1-p}</script> 与 <script type="math/tex">\ln(e+x)</script> 都趋于 <script type="math/tex">1</script>。被积函数与 <script type="math/tex">x^{-p}</script> 等价，需 <script type="math/tex">p\lt 1</script>。

无穷远处，<script type="math/tex">x^p(1+x)^{1-p}</script> 与 <script type="math/tex">x</script> 等价，且 <script type="math/tex">\frac{\ln(e+x)}{\ln x}\to1</script>。在 <script type="math/tex">[2,\infty)</script> 上比较 <script type="math/tex">\frac1{x(\ln x)^q}</script>，令 <script type="math/tex">u=\ln x</script> 得 <script type="math/tex">\int_{\ln2}^\infty u^{-q}\thinspace \mathrm du</script>，需 <script type="math/tex">q\gt 1</script>。

两端要分别收敛，因此答案是 <script type="math/tex">p\lt 1</script> 且 <script type="math/tex">q\gt 1</script>，任一等号都不行。

</details>

### 5　截面圆心移动时怎样求形心

均质实体在高度 <script type="math/tex">0\le z\le1</script> 的截面是圆盘

<script type="math/tex; mode=display">\begin{gathered}(x-z)^2+(y-z^2)^2\\\le(1-z)^2.\end{gathered}</script>

求体积和形心的三个坐标。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先读出每片的圆心与半径。比较最底层和接近顶端的圆盘，想想哪一片的权重更大。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

截面圆心为 <script type="math/tex">(z,z^2)</script>，半径为 <script type="math/tex">1-z</script>。因此 <script type="math/tex">A(z)=\pi(1-z)^2</script>，体积 <script type="math/tex">V=\int_0^1 A(z)\thinspace \mathrm dz=\frac\pi3</script>。

圆盘内关于圆心对称的两点，水平偏移量相互抵消。所以三个一阶矩分别对 <script type="math/tex">zA(z)</script>、<script type="math/tex">z^2A(z)</script>、<script type="math/tex">zA(z)</script> 积分。

<script type="math/tex; mode=display">\begin{gathered}\int_0^1 z(1-z)^2\thinspace \mathrm dz=\frac1{12},\\\int_0^1 z^2(1-z)^2\thinspace \mathrm dz=\frac1{30}.\end{gathered}</script>

将结果乘 <script type="math/tex">\pi</script> 后除以 <script type="math/tex">V</script>，得 <script type="math/tex">(\bar x,\bar y,\bar z)=(\frac14,\frac1{10},\frac14)</script>。底部截面大，形心低于中间高度，符合直觉。

</details>

### 6　衰减振荡的总面积

求曲线 <script type="math/tex">y=e^{-x}\cos x</script> 在 <script type="math/tex">x\ge0</script> 时与横轴之间的总面积。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

几何面积要取绝对值。从 <script type="math/tex">0</script> 到第一个零点只有半段，后面每段才都长 <script type="math/tex">\pi</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

原函数取 <script type="math/tex">F(x)=\frac12e^{-x}(\sin x-\cos x)</script>。首段面积为 <script type="math/tex">F(\frac\pi2)-F(0)=\frac{1+e^{-\frac\pi2}}2</script>。

记 <script type="math/tex">a_k=\frac\pi2+k\pi</script>，其中 <script type="math/tex">k=0,1,\ldots</script>。则 <script type="math/tex">F(a_k)=\frac{(-1)^ke^{-a_k}}2</script>，相邻两个端点异号，每个整段面积为

<script type="math/tex; mode=display">\begin{gathered}|F(a_{k+1})-F(a_k)|\\=\frac{(1+e^{-\pi})e^{-a_k}}2.\end{gathered}</script>

这些面积构成公比 <script type="math/tex">e^{-\pi}</script> 的等比数列。最后不足一段的面积受 <script type="math/tex">\int_{a_k}^\infty e^{-x}\thinspace \mathrm dx=e^{-a_k}</script> 控制，趋于零。将级数求和后加回首段，得到

<script type="math/tex; mode=display">S=\frac12+\frac{e^{-\frac\pi2}}{1-e^{-\pi}}.</script>

只算有向积分会得到 <script type="math/tex">\frac12</script>，恰好漏掉了负半波绝对面积的两倍。

</details>

### 7　同一条参数曲线的弧长与旋转面积

取 <script type="math/tex">x=t^2</script>、<script type="math/tex">y=\frac{2t^3}3</script>，其中 <script type="math/tex">0\le t\le1</script>。求曲线弧长，以及它绕 <script type="math/tex">y</script> 轴旋转一周生成的曲面面积。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

两问共用同一个弧长元。先量到纵轴的距离，再做换元 <script type="math/tex">u=1+t^2</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

速度向量为 <script type="math/tex">(2t,2t^2)</script>，因此 <script type="math/tex">\mathrm ds=2t\sqrt{1+t^2}\thinspace \mathrm dt</script>。曲线在 <script type="math/tex">t\gt 0</script> 时正则且不重复描线。端点速度为零，可以从正下限出发再令下限趋零。

令 <script type="math/tex">u=1+t^2</script>，有

<script type="math/tex; mode=display">\begin{gathered}L=\int_1^2\sqrt u\thinspace \mathrm du\\=\frac23(2\sqrt2-1).\end{gathered}</script>

旋转半径是 <script type="math/tex">x=t^2</script>，面积元为 <script type="math/tex">2\pi t^2\thinspace \mathrm ds</script>，故

<script type="math/tex; mode=display">\begin{gathered}S=4\pi\int_0^1t^3\sqrt{1+t^2}\thinspace \mathrm dt\\=2\pi\int_1^2(u-1)\sqrt u\thinspace \mathrm du\\=2\pi\left[\frac25u^{\frac52}-\frac23u^{\frac32}\right]_1^2\\=\frac{8\pi(\sqrt2+1)}{15}.\end{gathered}</script>

半径在 <script type="math/tex">0</script> 和 <script type="math/tex">1</script> 之间，所以结果还应满足 <script type="math/tex">0\lt S\lt 2\pi L</script>。

</details>

[上一篇：反常积分：端点判别、振荡与截断误差](/notes/engineering-math-definite-integrals-06/) · [下一篇：Wallis 公式与区间再现：三角幂递推和对称换元](/notes/engineering-math-definite-integrals-08/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
