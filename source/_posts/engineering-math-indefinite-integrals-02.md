---
title: 换元积分：微分匹配、定义域与分支
date: 2026-12-27 10:30:00
description: 从平方换元的两条分支出发，辨认分母的微分，处理根式、三角有理式与隐函数，判断何时需要分段调整积分常数。
categories: [工科数学分析]
tags: [不定积分, 换元积分, 定义域]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/substitution-square.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

从 <script type="math/tex">-1</script> 走到 <script type="math/tex">1</script>，<script type="math/tex">u=x^2</script> 的起点和终点都是 <script type="math/tex">1</script>。如果积分里出现了 <script type="math/tex">2x</script>，中间这趟往返会抵消。把它换成 <script type="math/tex">|2x|</script>，两段却会相加。区别藏在微分的符号里。

## 第一换元如何识别完整的微分

![平方函数的两支与导数在原点两侧的符号](/images/engineering-math/substitution-square.webp)

*图 1　对照两幅图看原点左侧。随着 x 增大，平方值减小，对应的导数为负。*

### 同一个平方换元，什么时候要分两支

设 <script type="math/tex">F^{\prime}=f</script>，而 <script type="math/tex">u=g(x)</script> 可导，取值落在 <script type="math/tex">F</script> 的定义区间内。对 <script type="math/tex">F(g(x))</script> 求导，就能倒推出第一换元公式。

<script type="math/tex; mode=display">\begin{gathered}\int f(g(x))g^{\prime}(x)\thinspace \mathrm dx\\=F(g(x))+C.\end{gathered}</script>

等式在一个连通区间上成立。两个原函数之差的导数恒为零，由中值定理可知它们只差一个常数。这个推导没有用到 <script type="math/tex">g</script> 的反函数，所以 <script type="math/tex">g</script> 可以先减后增。

例如 <script type="math/tex">\mathrm du=2x\thinspace \mathrm dx</script>，整个微分都在题中，直接得到

<script type="math/tex; mode=display">\begin{gathered}\int 2x\cos(x^2)\thinspace \mathrm dx\\=\int\cos u\thinspace \mathrm du=\sin(x^2)+C.\end{gathered}</script>

只有当计算还需要把 <script type="math/tex">x</script> 写成 <script type="math/tex">u</script> 的函数时，才要在负半轴取 <script type="math/tex">-\sqrt u</script>，在正半轴取 <script type="math/tex">\sqrt u</script>。

**试算**　在 <script type="math/tex">[-1,1]</script> 上，分别对 <script type="math/tex">2x\cos(x^2)</script> 和 <script type="math/tex">|2x|\cos(x^2)</script> 积分。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先在原点断开。左半段的积分上限比下限小，绝对值又会带来什么变化？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一式的两段依次是从 <script type="math/tex">1</script> 到 <script type="math/tex">0</script>、从 <script type="math/tex">0</script> 到 <script type="math/tex">1</script> 对 <script type="math/tex">\cos u</script> 积分，结果相消。第二式左半段有 <script type="math/tex">|2x|=-2x</script>，负号把方向翻回来。

<script type="math/tex; mode=display">2\int_0^1\cos u\thinspace \mathrm du=2\sin 1.</script>

</details>

### 系数怎么补，变量怎么换干净

先写新变量，再写微分。把原积分改到只剩一个字母后才积分，最后回代求导。

例如取 <script type="math/tex">u=3x^2+2</script>，有 <script type="math/tex">\mathrm du=6x\thinspace \mathrm dx</script>。原式只有 <script type="math/tex">x\thinspace \mathrm dx</script>，所以要除以 <script type="math/tex">6</script>。

<script type="math/tex; mode=display">\begin{gathered}\int x(3x^2+2)^4\thinspace \mathrm dx\\=\frac16\int u^4\thinspace \mathrm du\\=\frac{(3x^2+2)^5}{30}+C.\end{gathered}</script>

再看 <script type="math/tex">2x(1+x^2)^3</script>。这次 <script type="math/tex">u=1+x^2</script>，系数恰好，原函数为 <script type="math/tex">\frac14(1+x^2)^4+C</script>。如果去掉 <script type="math/tex">2x</script>，照这个答案求导就会多出一个随位置变化的因子。

**自测**　分母都取 <script type="math/tex">1+x^2</script>，分子依次取 <script type="math/tex">x</script>、<script type="math/tex">1</script>、<script type="math/tex">3x-2</script>。哪一项要查反三角函数的导数？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分母求导得 <script type="math/tex">2x</script>。先把能凑出这个因子的项挑出来。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

分子是 <script type="math/tex">x</script> 时，换元后积分是 <script type="math/tex">\frac12\int\frac{\mathrm du}{u}</script>，得到 <script type="math/tex">\frac12\ln(1+x^2)+C</script>。分子是 <script type="math/tex">1</script> 时直接得到 <script type="math/tex">\arctan x+C</script>。强行用同一换元会留下 <script type="math/tex">\frac1{2x}</script>。

第三个分子按线性拆开，原函数为

<script type="math/tex; mode=display">\begin{gathered}\frac32\ln(1+x^2)\\-2\arctan x+C.\end{gathered}</script>

三式在实轴上都成立。

</details>

**一题两解**　求 <script type="math/tex">\int x\sqrt{1+x^2}\thinspace \mathrm dx</script>。如果把根号内外分别当作新变量，哪个解法需要在原点断开？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

令 <script type="math/tex">u=1+x^2</script> 或 <script type="math/tex">t=\sqrt{1+x^2}</script>，都试着直接替换 <script type="math/tex">x\thinspace \mathrm dx</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一种得到 <script type="math/tex">\frac12\int\sqrt u\thinspace \mathrm du</script>。第二种由 <script type="math/tex">t^2=1+x^2</script> 得 <script type="math/tex">t\thinspace \mathrm dt=x\thinspace \mathrm dx</script>，积分变为 <script type="math/tex">\int t^2\thinspace \mathrm dt</script>。回代后两者都是

<script type="math/tex; mode=display">\frac13(1+x^2)^{\frac32}+C.</script>

求导时幂次带出的 <script type="math/tex">\frac32</script> 与内层的 <script type="math/tex">2x</script> 正好给出所需的系数。原点处导数也是零，两种解法都无须反解 <script type="math/tex">x</script>。

</details>

### 从分母反推分子

设 <script type="math/tex">n</script> 为正整数，<script type="math/tex">a\ne0</script>。看到 <script type="math/tex">x(x^n+a)</script>，先写下两个因子的导数 <script type="math/tex">1</script> 和 <script type="math/tex">nx^{n-1}</script>，再通分核查。

<script type="math/tex; mode=display">\begin{gathered}\frac1{x(x^n+a)}\\=\frac1a\left(\frac1x-\frac{x^{n-1}}{x^n+a}\right).\end{gathered}</script>

于是每个分母非零的区间上，原函数都可写为

<script type="math/tex; mode=display">\frac1a\left(\ln|x|-\frac1n\ln|x^n+a|\right)+C.</script>

当 <script type="math/tex">a=0</script> 时，直接积 <script type="math/tex">x^{-n-1}</script>。类似地，<script type="math/tex">\sec x+\tan x</script> 的导数正好是它自身乘以 <script type="math/tex">\sec x</script>。在 <script type="math/tex">\cos x\ne0</script> 的各段上，

<script type="math/tex; mode=display">\begin{gathered}\int\sec x\thinspace\mathrm dx\\=\ln|\sec x+\tan x|+C.\end{gathered}</script>

如果分母出现平方，试一次商的求导。例如 <script type="math/tex">x\ne-1</script> 时，

<script type="math/tex; mode=display">\left(\frac{e^x}{x+1}\right)^{\prime}=\frac{xe^x}{(x+1)^2}.</script>

分子里的 <script type="math/tex">x</script> 来自 <script type="math/tex">(x+1)-1</script>。也可以用 <script type="math/tex">(e^xu)^{\prime}=e^x(u+u^{\prime})</script> 反查 <script type="math/tex">u</script>。

### 同一个交叉差，怎么选对数或反正切

记 <script type="math/tex">D=AB^{\prime}-BA^{\prime}</script>。先看分母，再决定该对哪个复合函数求导。

| 分母 | 原函数的一种写法 | 适用条件 |
|---|---|---|
| <script type="math/tex">AB</script> | <script type="math/tex">\ln\left\lvert\frac BA\right\rvert+C</script> | <script type="math/tex">AB\ne0</script> |
| <script type="math/tex">A^2+B^2</script> | <script type="math/tex">\arctan\frac BA+C</script> | <script type="math/tex">A\ne0</script> |

表中两行的分子都是 <script type="math/tex">D</script>。第二行若 <script type="math/tex">A=0</script> 而 <script type="math/tex">B\ne0</script>，可以改用 <script type="math/tex">-\arctan\frac AB</script>，由商法则可验得同一导数。

**练习一**　取 <script type="math/tex">A=x\cos x-\sin x</script>、<script type="math/tex">B=x\sin x+\cos x</script>，求 <script type="math/tex">\int\frac{x^2}{AB}\thinspace \mathrm dx</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先算 <script type="math/tex">A^{\prime}</script> 和 <script type="math/tex">B^{\prime}</script>，把乘积里带有 <script type="math/tex">\sin x\cos x</script> 的两项放在一起。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

有 <script type="math/tex">A^{\prime}=-x\sin x</script>，<script type="math/tex">B^{\prime}=x\cos x</script>。交叉相减后只剩 <script type="math/tex">x^2(\cos^2 x+\sin^2 x)=x^2</script>。分母恰是乘积，故答案为 <script type="math/tex">\ln\left|\frac BA\right|+C</script>。

</details>

**练习二**　改取 <script type="math/tex">A=x\cos x</script>、<script type="math/tex">B=\sin x</script>，分子为 <script type="math/tex">x-\sin x\cos x</script>，分母为 <script type="math/tex">A^2+B^2</script>。在 <script type="math/tex">x=\frac\pi2</script> 附近怎样写原函数？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先算这一点的原分母，再看 <script type="math/tex">\frac BA</script> 是否有定义。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

此时 <script type="math/tex">D=x-\sin x\cos x</script>。在 <script type="math/tex">A\ne0</script> 的地方，可写 <script type="math/tex">\arctan\frac{\tan x}{x}+C</script>。到 <script type="math/tex">\frac\pi2</script> 时原分母为 <script type="math/tex">1</script>，用 <script type="math/tex">-\arctan\frac AB</script> 就可覆盖接点附近。

若保留原写法，反正切主值从 <script type="math/tex">\frac\pi2</script> 跳到 <script type="math/tex">-\frac\pi2</script>。右侧要补 <script type="math/tex">\pi</script>，接点取共同极限。

</details>

**再试一步**　设 <script type="math/tex">u=xe^{\arctan x}</script>。如果把分子配成 <script type="math/tex">\mathrm du</script>，分母为 <script type="math/tex">u(1+u)</script>，结果是什么？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先用对数的差处理两个一次因子。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

分解得 <script type="math/tex">\frac1u-\frac1{1+u}</script>，故原函数为 <script type="math/tex">\ln\left|\frac{u}{1+u}\right|+C</script>。代回 <script type="math/tex">u</script>，并排除 <script type="math/tex">u=0,-1</script>。

</details>

### 定义域断开与分段接合

求 <script type="math/tex">-10\cot x\ln(\sin x)</script> 的原函数，令 <script type="math/tex">u=\ln(\sin x)</script>，则 <script type="math/tex">\mathrm du=\cot x\thinspace \mathrm dx</script>。积分变成 <script type="math/tex">-10\int u\thinspace \mathrm du</script>，得 <script type="math/tex">-5\ln^2(\sin x)+C</script>。

这里必须有 <script type="math/tex">\sin x\gt 0</script>，即 <script type="math/tex">2k\pi\lt x\lt (2k+1)\pi</script>，其中 <script type="math/tex">k\in\mathbb Z</script>。若改用 <script type="math/tex">\ln|\sin x|</script>，负正弦的区间也适用，但零点仍隔开各段。和 <script type="math/tex">\frac1x</script> 一样，不相连的两段可以独立选常数。

**练习**　求 <script type="math/tex">f(x)=\min(x^2,x+6)</script> 在实轴上的原函数。三段能否各选一个任意常数？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

比较两式，用 <script type="math/tex">x^2-x-6=(x+2)(x-3)</script> 找交点。先令中段常数为零。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在 <script type="math/tex">[-2,3]</script> 取 <script type="math/tex">\frac{x^3}{3}</script>。两侧先记 <script type="math/tex">P(x)=\frac{x^2}{2}+6x</script>，再按函数值接合。

<script type="math/tex; mode=display">\begin{gathered}F(-2)-P(-2)=\frac{22}{3},\\ F(3)-P(3)=-\frac{27}{2}.\end{gathered}</script>

故左段取 <script type="math/tex">P(x)+\frac{22}{3}</script>，右段取 <script type="math/tex">P(x)-\frac{27}{2}</script>。在两个接点，左右导数分别同为 <script type="math/tex">4</script>、<script type="math/tex">9</script>。三段拼好之后，整条曲线再一起加 <script type="math/tex">C</script>。

</details>

## 第二换元怎样选择参数与反解分支

主动令 <script type="math/tex">x=\varphi(t)</script> 后，先找一个函数 <script type="math/tex">H</script>，使

<script type="math/tex; mode=display">H^{\prime}(t)=f(\varphi(t))\varphi^{\prime}(t).</script>

在所选分支上，若 <script type="math/tex">\varphi^{\prime}</script> 非零且反函数可导，回代后的导数就是 <script type="math/tex">\frac{H^{\prime}(t)}{\varphi^{\prime}(t)}=f(x)</script>。这解释了为什么反解前必须选好区间。

### 根号里的平方如何去掉

设 <script type="math/tex">a\gt 0</script>。表中第一列写的是根号内的式子。前两行均取 <script type="math/tex">-\frac\pi2\lt t\lt \frac\pi2</script>，此时 <script type="math/tex">\cos t\gt 0</script>。

| 根号内 | 代换 | 开方后 |
|---|---|---|
| <script type="math/tex">a^2-x^2</script> | <script type="math/tex">x=a\sin t</script> | <script type="math/tex">a\cos t</script> |
| <script type="math/tex">x^2+a^2</script> | <script type="math/tex">x=a\tan t</script> | <script type="math/tex">a\sec t</script> |
| <script type="math/tex">x^2-a^2</script> | <script type="math/tex">x=a\sec t</script> | <script type="math/tex">a\lvert\tan t\rvert</script> |

第三行可分别取 <script type="math/tex">0\lt t\lt \frac\pi2</script> 和 <script type="math/tex">\frac\pi2\lt t\lt \pi</script>。负半轴上 <script type="math/tex">\tan t\lt 0</script>，所以根式等于 <script type="math/tex">-a\tan t</script>。同理，第一行若未限定区间，开方只能写成 <script type="math/tex">a|\cos t|</script>。

同一个变量的根指数分别为 <script type="math/tex">m,n</script> 时可取 <script type="math/tex">L=\operatorname{lcm}(m,n)</script>，令 <script type="math/tex">x=t^L</script> 来消去分数指数。若含偶次根，要检查原定义域并选非负的参数。遇到 <script type="math/tex">\sqrt{\alpha+\beta x-\gamma x^2}</script>，若 <script type="math/tex">\gamma\gt 0</script>，先配成常数减平方，再决定是否用正弦。

**线性分式开方**　令 <script type="math/tex">t=\sqrt{\frac{ax+b}{cx+d}}</script>。要求 <script type="math/tex">ad-bc\ne0</script>、<script type="math/tex">cx+d\ne0</script>，根内非负。平方并收集含 <script type="math/tex">x</script> 的项，得

<script type="math/tex; mode=display">\begin{gathered}x=\frac{dt^2-b}{a-ct^2},\\ \mathrm dx=\frac{2(ad-bc)t}{(a-ct^2)^2}\thinspace \mathrm dt.\end{gathered}</script>

检查 <script type="math/tex">a-ct^2\ne0</script> 及 <script type="math/tex">t\ge0</script>，把 <script type="math/tex">R(x,t)</script> 连同微分都改写成 <script type="math/tex">t</script> 的有理式。

**练习**　求 <script type="math/tex">\int\frac{\mathrm dx}{1+\sqrt{x^2+2x+2}}</script>。分母多出的 <script type="math/tex">1</script> 怎么处理？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

记 <script type="math/tex">z=x+1</script>，取 <script type="math/tex">t=z+\sqrt{z^2+1}\gt 0</script>。它的倒数等于 <script type="math/tex">\sqrt{z^2+1}-z</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

相加、相减可得

<script type="math/tex; mode=display">\begin{gathered}z=\frac{t-t^{-1}}2,\\ \sqrt{z^2+1}=\frac{t+t^{-1}}2.\end{gathered}</script>

代入后，微分与分母合起来变成

<script type="math/tex; mode=display">\left(\frac1t-\frac2{(t+1)^2}\right)\mathrm dt.</script>

因此原函数是 <script type="math/tex">\ln t+\frac2{t+1}+C</script>，其中 <script type="math/tex">t=x+1+\sqrt{x^2+2x+2}</script>。

</details>

另一个容易漏符号的代换是 <script type="math/tex">t=\frac1x</script>。从 <script type="math/tex">\sqrt{2x^2+2x+1}</script> 提出平方因子，得到 <script type="math/tex">|x|\sqrt{(t+1)^2+1}</script>，负半轴必须用 <script type="math/tex">-x</script>。

### 三角幂先看奇偶，再试半角

把 <script type="math/tex">\sin x,\cos x</script> 暂记为 <script type="math/tex">s,c</script>。单独让 <script type="math/tex">s</script> 变号，如果有理式 <script type="math/tex">R(s,c)</script> 也变号，就留一个 <script type="math/tex">\sin x\thinspace \mathrm dx</script>，其余的偶次幂用 <script type="math/tex">1-c^2</script> 消去。单独让 <script type="math/tex">c</script> 变号也可照做。

例如取 <script type="math/tex">u=\cos x</script>，负号来自 <script type="math/tex">\mathrm du=-\sin x\thinspace \mathrm dx</script>。

<script type="math/tex; mode=display">\begin{gathered}\int\frac{\sin^3 x}{1+\cos^2 x}\thinspace \mathrm dx\\=-\int\frac{1-u^2}{1+u^2}\thinspace \mathrm du\\=u-2\arctan u+C.\end{gathered}</script>

同样，<script type="math/tex">\sin^3x\cos^2x</script> 留出一个正弦后变为 <script type="math/tex">(1-u^2)u^2</script>，原函数为 <script type="math/tex">\frac{u^5}5-\frac{u^3}3+C</script>，最后代回 <script type="math/tex">u=\cos x</script>。

两边都是偶次幂时，可用降幂与积化和差。

<script type="math/tex; mode=display">\begin{gathered}\sin^2x=\frac{1-\cos2x}{2},\\ \cos^2x=\frac{1+\cos2x}{2},\\ 2\cos A\cos B\\=\cos(A-B)+\cos(A+B).\end{gathered}</script>

例如 <script type="math/tex">\sin^2x\cos^2x=\frac18(1-\cos4x)</script>。若 <script type="math/tex">s,c</script> 同时变号而原式不变，可在 <script type="math/tex">\cos x\ne0</script> 时试 <script type="math/tex">u=\tan x</script>，利用 <script type="math/tex">\cos^2 x=\frac1{1+u^2}</script> 化简。

这些做法都不顺手时，取 <script type="math/tex">t=\tan\frac x2</script>。由二倍角公式和正切的导数得到

<script type="math/tex; mode=display">\begin{gathered}\sin x=\frac{2t}{1+t^2},\\ \cos x=\frac{1-t^2}{1+t^2},\\ \mathrm dx=\frac{2\thinspace\mathrm dt}{1+t^2}.\end{gathered}</script>

**练习**　计算 <script type="math/tex">\int_0^{2\pi}\frac{\mathrm dx}{2+\sin x}</script>。上下限的半角正切都为零，为什么积分不为零？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

在 <script type="math/tex">x=\pi</script> 左右分别追踪 <script type="math/tex">t</script>。原分母一直为正，出问题的是参数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

换元得到 <script type="math/tex">\int\frac{\mathrm dt}{t^2+t+1}</script>。配方后每一段的原函数是

<script type="math/tex; mode=display">\frac2{\sqrt3}\arctan\frac{2t+1}{\sqrt3}+C.</script>

左半段从 <script type="math/tex">0</script> 走到 <script type="math/tex">+\infty</script>，右半段从 <script type="math/tex">-\infty</script> 走到 <script type="math/tex">0</script>，因此

<script type="math/tex; mode=display">\int_{-\infty}^{+\infty}\frac{\mathrm dt}{t^2+t+1}=\frac{2\pi}{\sqrt3}.</script>

在 <script type="math/tex">x=(2k+1)\pi</script> 处参数失效。若要写实轴上的原函数，每从左向右越过一个切口，常数增加 <script type="math/tex">\frac{2\pi}{\sqrt3}</script>，接点取共同极限。两侧导数都趋于 <script type="math/tex">\frac12</script>。

</details>

### 反函数与隐函数怎样还原变量

若 <script type="math/tex">g=f^{-1}</script> 可导，且 <script type="math/tex">F^{\prime}=f</script>，那么 <script type="math/tex">yg(y)</script> 求导会多出 <script type="math/tex">yg^{\prime}(y)</script>。它恰是 <script type="math/tex">F(g(y))</script> 的导数，故

<script type="math/tex; mode=display">\begin{gathered}\int g(y)\thinspace \mathrm dy\\=yg(y)-F(g(y))+C.\end{gathered}</script>

取 <script type="math/tex">f(x)=e^x</script> 就得到 <script type="math/tex">y\ln y-y+C</script>，要求 <script type="math/tex">y\gt 0</script>。反解前还要检查同一输入能否得到唯一输出。例如 <script type="math/tex">x=\frac\pi6,\frac{5\pi}6</script> 时，<script type="math/tex">\sin^2x</script> 同为 <script type="math/tex">\frac14</script>，但 <script type="math/tex">\frac x{\sin x}</script> 分别是 <script type="math/tex">\frac\pi3,\frac{5\pi}3</script>。要把后者写成 <script type="math/tex">f(\sin^2x)</script>，先得限制角度。

**四个隐函数练习**　各式在 <script type="math/tex">x=0</script> 时只给出原点，原被积式在那里无定义。其余点用过原点的直线 <script type="math/tex">y=tx</script> 参数化，最后在各个可用分支上代回 <script type="math/tex">t=\frac yx</script>。

| 曲线方程 | 要积的微分 |
|---|---|
| <script type="math/tex">y^3(x+y)=x^3</script> | <script type="math/tex">\frac{\mathrm dx}{y^3}</script> |
| <script type="math/tex">y^2(x-y)=x^2</script> | <script type="math/tex">\frac{\mathrm dx}{y^2}</script> |
| <script type="math/tex">(x^2+y^2)^2=2xy</script> | <script type="math/tex">\frac{\mathrm dx}{\sqrt{x^2+y^2}}</script> |
| <script type="math/tex">y(x-y)^2=x</script> | <script type="math/tex">\frac{\mathrm dx}{x-3y}</script> |

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

前两问直接解出 <script type="math/tex">x</script>，后两问先保留 <script type="math/tex">x^2</script>。第三问根号要提取 <script type="math/tex">|x|</script>，第四问试着算 <script type="math/tex">\frac{\mathrm dx}{x}</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**第一问**　<script type="math/tex">x=\frac1{t^3(1+t)}</script>，排除 <script type="math/tex">t=0,-1</script>。求导后除以 <script type="math/tex">(tx)^3</script>，得到 <script type="math/tex">-(3+4t)t^2(1+t)\thinspace \mathrm dt</script>。展开逐项积分，结果为

<script type="math/tex; mode=display">-t^3-\frac74t^4-\frac45t^5+C.</script>

**第二问**　<script type="math/tex">x=\frac1{t^2(1-t)}</script>，排除 <script type="math/tex">t=0,1</script>。微分化成 <script type="math/tex">(3-\frac2t)\thinspace \mathrm dt</script>，原函数为 <script type="math/tex">3t-2\ln|t|+C</script>。

**第三问**　<script type="math/tex">t\gt 0</script>，令 <script type="math/tex">\sigma=\operatorname{sgn}(x)</script>，<script type="math/tex">q=\sqrt{1+t^2}</script>。有 <script type="math/tex">x=\sigma\frac{\sqrt{2t}}{1+t^2}</script>，原分母为 <script type="math/tex">|x|q</script>。对 <script type="math/tex">|x|</script> 取对数求导，微分化为

<script type="math/tex; mode=display">\frac{\sigma}{q}\left(\frac1{2t}-\frac{2t}{q^2}\right)\mathrm dt.</script>

利用 <script type="math/tex">\ln\frac t{1+q}</script> 的导数为 <script type="math/tex">\frac1{tq}</script>，得到

<script type="math/tex; mode=display">\sigma\left(\frac12\ln\frac t{1+q}+\frac2q\right)+C.</script>

**第四问**　<script type="math/tex">x^2=\frac1{t(1-t)^2}</script>，要求 <script type="math/tex">t\gt 0</script> 且 <script type="math/tex">t\ne1</script>。两侧取对数再求微分。

<script type="math/tex; mode=display">\begin{gathered}\frac{\mathrm dx}x=\frac{3t-1}{2t(1-t)}\thinspace \mathrm dt,\\ \frac{\mathrm dx}{x-3y}=-\frac{\mathrm dt}{2t(1-t)}.\end{gathered}</script>

原函数为 <script type="math/tex">\frac12\ln\left|\frac{1-t}t\right|+C</script>。约分时消掉的 <script type="math/tex">3t-1</script> 在 <script type="math/tex">t=\frac13</script> 处为零，此处原分母也为零，仍须排除。

</details>

### 综合练习一　根式与反正切

在 <script type="math/tex">x\gt 0</script> 上分别求

<script type="math/tex; mode=display">\begin{gathered}\int x\arctan\sqrt x\thinspace \mathrm dx,\\ \int\frac{x\arctan\sqrt x}{(1+x)^3}\thinspace \mathrm dx.\end{gathered}</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

令 <script type="math/tex">t=\sqrt x</script>，分部公式 <script type="math/tex">\int u\thinspace \mathrm dv=uv-\int v\thinspace \mathrm du</script> 中让 <script type="math/tex">u=\arctan t</script>。第二问把 <script type="math/tex">t^3</script> 写成 <script type="math/tex">t(1+t^2)-t</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一问取 <script type="math/tex">v=\frac{x^2}2</script>。从 <script type="math/tex">v\arctan t</script> 中减去 <script type="math/tex">\frac12\int\frac{t^4}{1+t^2}\thinspace \mathrm dt</script>。多项式相除得

<script type="math/tex; mode=display">\frac{t^4}{1+t^2}=t^2-1+\frac1{1+t^2}.</script>

回代所得原函数为

<script type="math/tex; mode=display">\begin{gathered}\frac{x^2-1}{2}\arctan\sqrt x\\-\frac{x^{\frac32}}6+\frac{\sqrt x}2+C.\end{gathered}</script>

第二问取 <script type="math/tex">v=-\frac1{1+x}+\frac1{2(1+x)^2}</script>。记 <script type="math/tex">J_k=\int(1+t^2)^{-k}\thinspace \mathrm dt</script>，分部后得到 <script type="math/tex">v\arctan t+J_2-\frac12J_3</script>。对下列各行求导可依次核对。

<script type="math/tex; mode=display">\begin{gathered}J_1=\arctan t,\\ J_2=\frac{t}{2(1+t^2)}+\frac{J_1}2,\\ J_3=\frac{t}{4(1+t^2)^2}+\frac{3J_2}4.\end{gathered}</script>

合并后，取 <script type="math/tex">t=\sqrt x</script>，结果为

<script type="math/tex; mode=display">\begin{gathered}v\arctan t+\frac58J_2\\-\frac{t}{8(1+t^2)^2}+C.\end{gathered}</script>

</details>

### 综合练习二　指数换元后的对数

分别求

<script type="math/tex; mode=display">\begin{gathered}\int\frac{xe^x}{(1+e^x)^2}\thinspace \mathrm dx,\\ \int\frac{xe^{2x}}{(1+e^x)^3}\thinspace \mathrm dx.\end{gathered}</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

令 <script type="math/tex">t=e^x\gt 0</script>。<script type="math/tex">\mathrm dx=\frac{\mathrm dt}t</script> 会约去一个 <script type="math/tex">t</script>，分部时让 <script type="math/tex">\ln t</script> 求导。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

换元后依次为 <script type="math/tex">\int\frac{\ln t}{(1+t)^2}\thinspace \mathrm dt</script> 与 <script type="math/tex">\int\frac{t\ln t}{(1+t)^3}\thinspace \mathrm dt</script>。

第一问取 <script type="math/tex">v=-\frac1{1+t}</script>。余项拆成 <script type="math/tex">\frac1t-\frac1{1+t}</script>，得

<script type="math/tex; mode=display">\begin{gathered}-\frac{\ln t}{1+t}\\+\ln t-\ln(1+t)+C_1.\end{gathered}</script>

第二问把 <script type="math/tex">t</script> 拆为 <script type="math/tex">(1+t)-1</script>，取 <script type="math/tex">v=-\frac1{1+t}+\frac1{2(1+t)^2}</script>。余项的被积函数为

<script type="math/tex; mode=display">\begin{gathered}\frac12\left(\frac1t-\frac1{1+t}\right)\\+\frac1{2(1+t)^2}.\end{gathered}</script>

积分后得到

<script type="math/tex; mode=display">\begin{gathered}v\ln t+\frac12\ln\frac{t}{1+t}\\-\frac1{2(1+t)}+C_2.\end{gathered}</script>

两式都代回 <script type="math/tex">t=e^x</script>，其中 <script type="math/tex">\ln t=x</script>。分母始终为正，结果适用于整个实轴。

</details>

[上一篇：不定积分：原函数、积分常数与基本公式](/notes/engineering-math-indefinite-integrals-01/) · [下一篇：分部积分：乘积求导、循环与降阶递推](/notes/engineering-math-indefinite-integrals-03/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
