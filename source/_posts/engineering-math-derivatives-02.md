---
title: 求导法则：复合函数、反函数与曲线切线
date: 2026-12-21 10:30:00
description: 从两层变化率理解链式法则，用反函数、隐式方程和参数方程计算高阶导数，辨别零速度处的切线方向。
categories: [工科数学分析]
tags: [导数与微分, 链式法则, 反函数, 参数方程]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/derivative-local-error.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 基本导数、链式法则与反函数

先把 <script type="math/tex">x</script> 乘以 <script type="math/tex">3</script> 得到 <script type="math/tex">u</script>，再把 <script type="math/tex">u</script> 平方得到 <script type="math/tex">y</script>。当 <script type="math/tex">x</script> 从 <script type="math/tex">1</script> 增到 <script type="math/tex">1.01</script>，中间量和最终结果分别增加多少？如果把步长继续缩小，结果的变化量约为步长的几倍？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先算 <script type="math/tex">3.03^2-3^2</script>。再用 <script type="math/tex">h</script> 代替 <script type="math/tex">0.01</script>，看看除以 <script type="math/tex">h</script> 后哪一项会消失。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

中间量增加了 <script type="math/tex">0.03</script>，结果增加了 <script type="math/tex">0.1809</script>。对一般步长，

<script type="math/tex; mode=display">\begin{aligned}\Delta y&=(3+3h)^2-9\\&=18h+9h^2.\end{aligned}</script>

因此 <script type="math/tex">\dfrac{\Delta y}h\to18</script>。内层在 <script type="math/tex">x=1</script> 处的变化率是 <script type="math/tex">3</script>，外层在 <script type="math/tex">u=3</script> 处的变化率是 <script type="math/tex">6</script>。两者相乘正好是 <script type="math/tex">18</script>。

</details>

再试 <script type="math/tex">y=(2x+1)^2</script>。在 <script type="math/tex">x=1</script> 处，外层接到的输入还是 <script type="math/tex">3</script>，但内层的变化率变成了 <script type="math/tex">2</script>。所以 <script type="math/tex">\dfrac{dy}{dx}=6\cdot2=12</script>。只写 <script type="math/tex">6</script>，算到的是 <script type="math/tex">y</script> 对 <script type="math/tex">u</script> 的导数。

![平方函数在一点附近的真实曲线和切线，右图显示余项相对于步长的大小](/images/engineering-math/derivative-local-error.webp)

图中把外层平方函数单独拿出来，在 <script type="math/tex">1</script> 处观察。左图中 <script type="math/tex">(1+h)^2</script> 与 <script type="math/tex">1+2h</script> 相差 <script type="math/tex">h^2</script>。右图把误差除以 <script type="math/tex">|h|</script>，得到趋于零的 <script type="math/tex">|h|</script>。链式法则的证明要说明，两层近似叠在一起时，余项仍然足够小。

### 基本公式和定义域一起查

下表中的 <script type="math/tex">C</script> 为常数，<script type="math/tex">\mu</script> 为固定实数。一般实幂先在 <script type="math/tex">x\gt 0</script> 上求导。若指数为整数或允许负底数的有理数，再按原函数的定义域扩大范围，零点单独检查。

| 函数 | 导数 | 条件 |
| --- | --- | --- |
| <script type="math/tex">C</script> | <script type="math/tex">0</script> | 常数 |
| <script type="math/tex">x^\mu</script> | <script type="math/tex">\mu x^{\mu-1}</script> | <script type="math/tex">x\gt 0</script> |
| <script type="math/tex">e^x</script> | <script type="math/tex">e^x</script> | <script type="math/tex">x\in\mathbb R</script> |
| <script type="math/tex">a^x</script> | <script type="math/tex">a^x\ln a</script> | <script type="math/tex">a\gt 0</script> |
| <script type="math/tex">\ln x</script> | <script type="math/tex">\dfrac1x</script> | <script type="math/tex">x\gt 0</script> |
| <script type="math/tex">\log_a x</script> | <script type="math/tex">\dfrac1{x\ln a}</script> | <script type="math/tex">x\gt 0</script>，<script type="math/tex">a\gt 0</script> 且 <script type="math/tex">a\ne1</script> |

三角函数一律用弧度。若用角度数作自变量，例如 <script type="math/tex">y=\sin\left(\dfrac{\pi x}{180}\right)</script>，导数还要乘上 <script type="math/tex">\dfrac\pi{180}</script>。

| 函数 | 导数 | 条件 |
| --- | --- | --- |
| <script type="math/tex">\sin x</script> | <script type="math/tex">\cos x</script> | 实数 |
| <script type="math/tex">\cos x</script> | <script type="math/tex">-\sin x</script> | 实数 |
| <script type="math/tex">\tan x</script> | <script type="math/tex">\sec^2 x</script> | <script type="math/tex">\cos x\ne0</script> |
| <script type="math/tex">\cot x</script> | <script type="math/tex">-\csc^2 x</script> | <script type="math/tex">\sin x\ne0</script> |
| <script type="math/tex">\sec x</script> | <script type="math/tex">\sec x\tan x</script> | <script type="math/tex">\cos x\ne0</script> |
| <script type="math/tex">\csc x</script> | <script type="math/tex">-\csc x\cot x</script> | <script type="math/tex">\sin x\ne0</script> |

反余切取主值区间 <script type="math/tex">(0,\pi)</script>。反函数记号 <script type="math/tex">f^{-1}</script> 表示反向求输入，函数值的倒数另写作 <script type="math/tex">\dfrac1{f(x)}</script>。

| 函数 | 导数 | 有限导数的范围 |
| --- | --- | --- |
| <script type="math/tex">\arcsin x</script> | <script type="math/tex">\dfrac1{\sqrt{1-x^2}}</script> | <script type="math/tex">-1\lt x\lt 1</script> |
| <script type="math/tex">\arccos x</script> | <script type="math/tex">-\dfrac1{\sqrt{1-x^2}}</script> | <script type="math/tex">-1\lt x\lt 1</script> |
| <script type="math/tex">\arctan x</script> | <script type="math/tex">\dfrac1{1+x^2}</script> | 实数 |
| <script type="math/tex">\operatorname{arccot}x</script> | <script type="math/tex">-\dfrac1{1+x^2}</script> | 实数 |

### 从两个重要极限推到基本导数

先独立建立 <script type="math/tex">\lim_{h\to0}\dfrac{\sin h}h=1</script> 与 <script type="math/tex">\lim_{h\to0}\dfrac{e^h-1}h=1</script>。若先拿求导公式证明这两个极限，再用极限推回同一公式，论证就会循环。

**练习。** 从差商推导正弦和指数的导数。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

正弦用和角公式。指数的增量里能提出一个与 <script type="math/tex">h</script> 无关的因子。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

展开和角，得到

<script type="math/tex; mode=display">\begin{gathered}\dfrac{\sin(x+h)-\sin x}h\\=\sin x\dfrac{\cos h-1}h\\{}+\cos x\dfrac{\sin h}h.\end{gathered}</script>

由于 <script type="math/tex">1-\cos h=2\sin^2\dfrac h2</script>，第一个商趋于零，第二个商趋于一，故导数为 <script type="math/tex">\cos x</script>。同样展开 <script type="math/tex">\cos(x+h)</script>，得到导数 <script type="math/tex">-\sin x</script>。

指数差商是 <script type="math/tex">e^x\dfrac{e^h-1}h</script>，极限为 <script type="math/tex">e^x</script>。这两组结果加上四则法则，就能推出正切、余切、正割、余割的导数。

</details>

### 乘积为什么多出两项，商为什么有负号

设 <script type="math/tex">u,v</script> 在同一点可导。和与差的增量可以直接拆开，故 <script type="math/tex">(u\pm v)^{\prime}=u^{\prime}\pm v^{\prime}</script>。乘积要先把两个因子的增量一起展开。

<script type="math/tex; mode=display">\begin{gathered}\Delta(uv)\\=(u+\Delta u)(v+\Delta v)-uv\\=v\Delta u+u\Delta v+\Delta u\Delta v.\end{gathered}</script>

除以 <script type="math/tex">h</script> 后，最后一项为 <script type="math/tex">\dfrac{\Delta u}h\Delta v</script>。前一个因子趋于 <script type="math/tex">u^{\prime}</script>，后一个因子由连续性趋于零，所以 <script type="math/tex">(uv)^{\prime}=u^{\prime}v+uv^{\prime}</script>。

在 <script type="math/tex">v(x)\ne0</script> 处，由连续性可知邻近分母也非零。倒数的增量是

<script type="math/tex; mode=display">\Delta\left(\dfrac1v\right)=-\dfrac{\Delta v}{v(x+h)v(x)}.</script>

除以步长并取极限，得到 <script type="math/tex">-\dfrac{v^{\prime}}{v^2}</script>。将 <script type="math/tex">\dfrac uv</script> 写成 <script type="math/tex">u</script> 与倒数的乘积，便有

<script type="math/tex; mode=display">\left(\dfrac uv\right)^{\prime}=\dfrac{u^{\prime}v-uv^{\prime}}{v^2}.</script>

例如 <script type="math/tex">u=v=x</script> 且 <script type="math/tex">x\ne0</script> 时，原商恒为一，导数为零。把两个导数直接相除却会得到一。

### 内层的增量可能等于零

设 <script type="math/tex">u=\varphi(x)</script> 在 <script type="math/tex">x_0</script> 可导，<script type="math/tex">f</script> 在 <script type="math/tex">u_0=\varphi(x_0)</script> 可导。令 <script type="math/tex">y=f(u)</script>。想把差商拆成两段时，容易在分母里放入 <script type="math/tex">\Delta u</script>。但即使 <script type="math/tex">h\ne0</script>，内层也可能没有变化。

**证明。** 对 <script type="math/tex">k\ne0</script> 定义

<script type="math/tex; mode=display">\begin{gathered}r(k)+f^{\prime}(u_0)\\=\dfrac{f(u_0+k)-f(u_0)}k.\end{gathered}</script>

再补定 <script type="math/tex">r(0)=0</script>，则 <script type="math/tex">r(k)\to0</script>。现在下式对 <script type="math/tex">k=0</script> 也成立。

<script type="math/tex; mode=display">\begin{gathered}f(u_0+k)-f(u_0)\\=[f^{\prime}(u_0)+r(k)]k.\end{gathered}</script>

代入 <script type="math/tex">k=\Delta u</script>，只除以非零的 <script type="math/tex">h</script>。由于内层可导，<script type="math/tex">\Delta u\to0</script>，所以

<script type="math/tex; mode=display">\begin{aligned}\dfrac{\Delta y}h&=[f^{\prime}(u_0)+r(\Delta u)]\dfrac{\Delta u}h\\&\longrightarrow f^{\prime}(u_0)\varphi^{\prime}(x_0).\end{aligned}</script>

这证明了链式法则。若内层导数为零且外层可导，复合导数就是零。若外层是平方根，内层是 <script type="math/tex">x^2</script>，零点的外层没有有限导数，必须回到 <script type="math/tex">\sqrt{x^2}=|x|</script> 检查折角。

**练习。** 求 <script type="math/tex">e^{\tan^2(\frac x3)}</script> 的导数，再说明二阶复合导数为什么有两项。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把从里到外的四步分别写成除以三、取正切、平方、取指数。二次求导时先看第一次的结果是什么乘积。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">w=\dfrac x3</script>、<script type="math/tex">v=\tan w</script>。当 <script type="math/tex">\cos w\ne0</script> 时，各层倍率相乘给出

<script type="math/tex; mode=display">\begin{gathered}\dfrac d{dx}e^{v^2}\\=e^{v^2}\cdot2v\cdot\sec^2w\cdot\dfrac13.\end{gathered}</script>

一般地，<script type="math/tex">H(x)=f(g(x))</script> 时，<script type="math/tex">H^{\prime}=f^{\prime}(g(x))g^{\prime}(x)</script>。若 <script type="math/tex">g(0)=2</script>、<script type="math/tex">g^{\prime}(0)=3</script>、<script type="math/tex">f^{\prime}(2)=5</script>，就有 <script type="math/tex">H^{\prime}(0)=15</script>。外层用的是输入 <script type="math/tex">2</script> 处的斜率。

两层二阶可导时，乘积中的两个因子都要再求导。记 <script type="math/tex">u=g(x)</script>，则

<script type="math/tex; mode=display">\begin{aligned}H^{\prime\prime}&=f^{\prime\prime}(u)(u^{\prime})^2\\&\quad+f^{\prime}(u)u^{\prime\prime}.\end{aligned}</script>

若 <script type="math/tex">u=x^2</script>，在零点第一项消失，第二项仍给出 <script type="math/tex">2f^{\prime}(0)</script>。若内层在端点含根式，须先检查该处的单侧差商。

</details>

**奇偶性也用到了链式法则。** 在关于零对称的定义域内，偶函数满足 <script type="math/tex">f(-x)=f(x)</script>。两边求导有 <script type="math/tex">-f^{\prime}(-x)=f^{\prime}(x)</script>，因此导函数为奇函数。同理，奇函数的导函数为偶函数。若只在非零处可导，以上关系不能补出零点的导数。

### 对数求导先查底数

由 <script type="math/tex">a^x=e^{x\ln a}</script> 与 <script type="math/tex">x^\mu=e^{\mu\ln x}</script>，可以在表列范围内推出指数和实幂的导数。若底数与指数都在变，设 <script type="math/tex">u\gt 0</script>，<script type="math/tex">u,v</script> 可导，写成 <script type="math/tex">y=e^{v\ln u}</script>，得到

<script type="math/tex; mode=display">y^{\prime}=u^v\left(v^{\prime}\ln u+v\dfrac{u^{\prime}}u\right).</script>

例如 <script type="math/tex">x\gt 0</script> 时，<script type="math/tex">x^x</script> 的导数是 <script type="math/tex">x^x(1+\ln x)</script>。换成 <script type="math/tex">x^{x^2}</script>，括号里变成 <script type="math/tex">2x\ln x+x</script>。底数若是负数，一般实指数的幂可能连邻域内的实数值都没有。

对多个非零因子的乘积，可以对 <script type="math/tex">\ln|y|</script> 求导，把乘法化为加法。这是因为非零处 <script type="math/tex">(\ln|u|)^{\prime}=\dfrac{u^{\prime}}u</script>。遇到因子取零的点，应回到原乘积求导。

### 反函数要找对原来的输入

设 <script type="math/tex">f</script> 在 <script type="math/tex">x_0</script> 附近连续且严格单调，<script type="math/tex">y_0=f(x_0)</script>，并且 <script type="math/tex">f^{\prime}(x_0)\ne0</script>。记反函数为 <script type="math/tex">\varphi</script>。为什么可以在对应点取导数的倒数？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先证明 <script type="math/tex">y\to y_0</script> 时 <script type="math/tex">x=\varphi(y)\to x_0</script>，再取差商的倒数。直接给复合恒等式求导会预先假定反函数可导。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

任给足够小的 <script type="math/tex">\varepsilon\gt 0</script>，两端 <script type="math/tex">x_0-\varepsilon</script>、<script type="math/tex">x_0+\varepsilon</script> 的函数值把 <script type="math/tex">y_0</script> 夹在中间。连续性保证中间各值都能取到，严格单调性保证对应的输入唯一。因此 <script type="math/tex">y</script> 充分靠近 <script type="math/tex">y_0</script> 时，<script type="math/tex">|\varphi(y)-x_0|\lt \varepsilon</script>。

当 <script type="math/tex">y\ne y_0</script> 时，<script type="math/tex">x\ne x_0</script>，因此

<script type="math/tex; mode=display">\begin{aligned}&\dfrac{\varphi(y)-\varphi(y_0)}{y-y_0}\\&=\dfrac{x-x_0}{f(x)-f(x_0)}\\&\to\dfrac1{f^{\prime}(x_0)}.\end{aligned}</script>

非零条件保证极限有限。例如 <script type="math/tex">f(x)=x^3</script> 虽然有反函数，但零点的反函数差商为 <script type="math/tex">|y|^{-\frac23}</script>，没有有限极限。

</details>

指数函数的导数处处为正。令 <script type="math/tex">y=e^x</script>，立刻得到 <script type="math/tex">(\ln y)^{\prime}=\dfrac1y</script>。再用换底公式可得一般对数的导数。

对反正弦，要在 <script type="math/tex">\left(-\dfrac\pi2,\dfrac\pi2\right)</script> 上反解，那里余弦为正，所以分母取 <script type="math/tex">\sqrt{1-x^2}</script>。反余弦对应的余弦函数在 <script type="math/tex">(0,\pi)</script> 上导数为负，结果带负号。端点 <script type="math/tex">\pm1</script> 不能套用这两个有限导数公式。正切和余切分别利用 <script type="math/tex">1+\tan^2u=\sec^2u</script> 与 <script type="math/tex">1+\cot^2u=\csc^2u</script> 得到表中最后两行。

### 反函数二阶与三阶导数怎样递推

令 <script type="math/tex">x=\varphi(y)</script>。若所用区间内 <script type="math/tex">f^{\prime}</script> 非零，对任何可导的 <script type="math/tex">g</script>，链式法则给出

<script type="math/tex; mode=display">\dfrac d{dy}g(\varphi(y))=\dfrac{g^{\prime}(x)}{f^{\prime}(x)}.</script>

每求一次 <script type="math/tex">y</script> 导数，都需要先对 <script type="math/tex">x</script> 求导，再除以 <script type="math/tex">p=f^{\prime}(x)</script>。在相应导数存在时，记 <script type="math/tex">q=f^{\prime\prime}(x)</script>、<script type="math/tex">r=f^{\prime\prime\prime}(x)</script>，有

<script type="math/tex; mode=display">\begin{aligned}\varphi^{\prime}(y)&=\dfrac1p,\\\varphi^{\prime\prime}(y)&=\dfrac1p\dfrac d{dx}\left(\dfrac1p\right)=-\dfrac q{p^3},\\\varphi^{\prime\prime\prime}(y)&=\dfrac1p\dfrac d{dx}\left(-\dfrac q{p^3}\right)\\&=\dfrac{3q^2-pr}{p^5}.\end{aligned}</script>

取 <script type="math/tex">f(x)=e^x</script>，则 <script type="math/tex">p=q=r=y</script>。二、三阶导数分别为 <script type="math/tex">-\dfrac1{y^2}</script> 和 <script type="math/tex">\dfrac2{y^3}</script>，与直接求 <script type="math/tex">\ln y</script> 的导数一致。

**练习。** 对 <script type="math/tex">y=x+x^3</script>，求反函数在 <script type="math/tex">y=2</script> 处的前三阶导数。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先解 <script type="math/tex">x+x^3=2</script>。这里只需要一个对应点。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

原函数在实轴上严格递增且值域为 <script type="math/tex">\mathbb R</script>。对应点为 <script type="math/tex">x=1</script>，所以 <script type="math/tex">p=4</script>、<script type="math/tex">q=6</script>、<script type="math/tex">r=6</script>。逐次代入得

<script type="math/tex; mode=display">\begin{aligned}\varphi^{\prime}(2)&=\dfrac14,\\\varphi^{\prime\prime}(2)&=-\dfrac6{64}=-\dfrac3{32},\\\varphi^{\prime\prime\prime}(2)&=\dfrac{108-24}{4^5}\\&=\dfrac{21}{256}.\end{aligned}</script>

</details>

**如果原函数只保证二阶可导呢？** 取 <script type="math/tex">f(x)=x+|x|^3</script>，限制 <script type="math/tex">|x|\lt \dfrac12</script>。此时 <script type="math/tex">p=1+3x|x|\gt 0</script>，<script type="math/tex">q=6|x|</script>，所以 <script type="math/tex">\varphi^{\prime\prime}(0)=0</script>。令 <script type="math/tex">y=f(x)</script>，三阶差商为

<script type="math/tex; mode=display">\begin{gathered}\dfrac{\varphi^{\prime\prime}(y)-\varphi^{\prime\prime}(0)}y\\=-\dfrac{6|x|}x\cdot\dfrac x{f(x)}\cdot\dfrac1{p^3}.\end{gathered}</script>

后两个因子都趋于一，第一个因子左极限为 <script type="math/tex">6</script>、右极限为 <script type="math/tex">-6</script>，故反函数在零点没有三阶导数。

### 同一个外函数，正向与反向各算一次

令 <script type="math/tex">F(x)=\ln(1+x^2)</script>，其中 <script type="math/tex">x\gt 0</script>。取 <script type="math/tex">x=t^2+1</script>，求 <script type="math/tex">t=1</script> 处的复合导数。再求 <script type="math/tex">F</script> 的反函数 <script type="math/tex">g</script> 在 <script type="math/tex">y=\ln5</script> 处的导数。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把 <script type="math/tex">t=1</script>、<script type="math/tex">x=2</script>、<script type="math/tex">y=\ln5</script> 写在同一行，标出每个导数的自变量。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

有 <script type="math/tex">F^{\prime}(x)=\dfrac{2x}{1+x^2}</script>，因此 <script type="math/tex">F^{\prime}(2)=\dfrac45</script>。正向合成给出 <script type="math/tex">\dfrac{dy}{dt}=\dfrac45\cdot2=\dfrac85</script>。

在正半轴上 <script type="math/tex">F</script> 严格递增。反向只需取 <script type="math/tex">F^{\prime}(2)</script> 的倒数，所以 <script type="math/tex">g^{\prime}(\ln5)=\dfrac54</script>。直接解得 <script type="math/tex">g(y)=\sqrt{e^y-1}</script>，代入导数同样得到 <script type="math/tex">\dfrac5{2\cdot2}=\dfrac54</script>。

</details>

## 隐式曲线、参数方程与变限积分

### 已知关系式时，先保留一阶方程

若 <script type="math/tex">x+y=1</script>，两边对 <script type="math/tex">x</script> 求导得到 <script type="math/tex">1+y^{\prime}=0</script>。对一般关系 <script type="math/tex">F(x,y(x))=0</script>，偏导 <script type="math/tex">F_x</script> 表示只改变 <script type="math/tex">x</script> 时的变化率，<script type="math/tex">F_y</script> 类似。沿已有的可导分支求导得到

<script type="math/tex; mode=display">F_x+F_yy^{\prime}=0.</script>

只有 <script type="math/tex">F_y\ne0</script> 时才能解出 <script type="math/tex">y^{\prime}=-\dfrac{F_x}{F_y}</script>。若 <script type="math/tex">F</script> 在邻域内二阶连续可导且该点 <script type="math/tex">F_y\ne0</script>，隐函数定理保证局部有相应光滑分支。仅把式子写出来还不能证明分支存在。

沿分支再求一次导数。<script type="math/tex">F_x</script> 给出 <script type="math/tex">F_{xx}+F_{xy}y^{\prime}</script>，乘积 <script type="math/tex">F_y y^{\prime}</script> 还要对两个因子分别求导。用到混合偏导相等后，

<script type="math/tex; mode=display">\begin{gathered}F_y y^{\prime\prime}=-F_{xx}-2F_{xy}y^{\prime}\\{}-F_{yy}(y^{\prime})^2.\end{gathered}</script>

再除以 <script type="math/tex">F_y</script> 就得到二阶导数。**保留随点变化的一阶方程，求导后再代数值。** 在某点算出的斜率不能直接当作常数对整段求导。

**练习。** 求单位圆上半支的二阶导数。到达 <script type="math/tex">(1,0)</script> 时会发生什么？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先在 <script type="math/tex">y\gt 0</script> 的部分求导。端点再试着把 <script type="math/tex">x</script> 看成 <script type="math/tex">y</script> 的函数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

从 <script type="math/tex">x^2+y^2=1</script> 得到 <script type="math/tex">x+yy^{\prime}=0</script>，因而 <script type="math/tex">y^{\prime}=-\dfrac xy</script>。再次求导有 <script type="math/tex">1+(y^{\prime})^2+yy^{\prime\prime}=0</script>。代回并利用圆方程得 <script type="math/tex">y^{\prime\prime}=-\dfrac1{y^3}</script>。

在 <script type="math/tex">(1,0)</script> 处分母为零，但右半圆可写成 <script type="math/tex">x=\sqrt{1-y^2}</script>，此时 <script type="math/tex">\dfrac{dx}{dy}=0</script>，切线为 <script type="math/tex">x=1</script>。另看 <script type="math/tex">y^2=x^2</script>，原点同样有 <script type="math/tex">F_y=0</script>，却存在 <script type="math/tex">y=x</script> 与 <script type="math/tex">y=-x</script> 两条可导分支。分母为零时应回到曲线本身。

</details>

### 对参数求导如何换成对横坐标求导

若 <script type="math/tex">x=x(t),y=y(t)</script> 在 <script type="math/tex">t_0</script> 附近连续可导且 <script type="math/tex">x^{\prime}(t_0)\ne0</script>，则附近 <script type="math/tex">x^{\prime}</script> 保号，由中值定理知 <script type="math/tex">x</script> 严格单调，可以局部反解 <script type="math/tex">t</script>。以下撇号都表示对 <script type="math/tex">t</script> 求导。

<script type="math/tex; mode=display">\begin{aligned}\dfrac{dy}{dx}&=\dfrac{y^{\prime}}{x^{\prime}},\\\dfrac{d^2y}{dx^2}&=\dfrac1{x^{\prime}}\dfrac d{dt}\left(\dfrac{y^{\prime}}{x^{\prime}}\right)\\&=\dfrac{x^{\prime}y^{\prime\prime}-y^{\prime}x^{\prime\prime}}{(x^{\prime})^3}.\end{aligned}</script>

二阶公式需要相应二阶导数存在。例如 <script type="math/tex">x=t^2,y=t^3</script>，其中 <script type="math/tex">t\gt 0</script>。斜率 <script type="math/tex">\dfrac32t</script> 再对 <script type="math/tex">t</script> 求导得到 <script type="math/tex">\dfrac32</script>，还要除以 <script type="math/tex">2t</script> 才得到 <script type="math/tex">\dfrac3{4t}</script>。

取 <script type="math/tex">x=f(t),y=t</script> 就是反函数的情形。反过来，若常遇到 <script type="math/tex">(1+x^2)\dfrac d{dx}</script>，可以寻找满足 <script type="math/tex">x^{\prime}=1+x^2</script> 的参数化，取 <script type="math/tex">x=\tan t</script> 后，整个运算就化为对 <script type="math/tex">t</script> 求导。

### 给定的点究竟是不是切点

若题目只要求切线经过 <script type="math/tex">(a,b)</script>，先设未知切点为 <script type="math/tex">(u,f(u))</script>，再解 <script type="math/tex">b-f(u)=f^{\prime}(u)(a-u)</script>。公切线还允许两条曲线各有自己的切点，需同时匹配斜率和截距。

对参数曲线，先从 <script type="math/tex">t_0</script> 算出点 <script type="math/tex">(x_0,y_0)</script> 和切向量 <script type="math/tex">(x^{\prime}(t_0),y^{\prime}(t_0))</script>。当向量非零时，用直线上的变量 <script type="math/tex">X,Y</script> 写成

<script type="math/tex; mode=display">\begin{gathered}x^{\prime}(t_0)(Y-y_0)\\=y^{\prime}(t_0)(X-x_0).\end{gathered}</script>

水平速度为零、竖直速度非零时，直线就是 <script type="math/tex">X=x_0</script>。例如 <script type="math/tex">x=t^2,y=t</script> 在零点的切线为 <script type="math/tex">x=0</script>。隐式关系 <script type="math/tex">y=xe^y</script> 可改写成 <script type="math/tex">x=ye^{-y}</script>，在 <script type="math/tex">y=1</script> 处 <script type="math/tex">\dfrac{dx}{dy}=0</script>，切线为 <script type="math/tex">x=e^{-1}</script>。

### 速度向量为零，还能找到切线吗

若两项速度都为零，切向量方程会变成恒等式。此时比较两方向的首个非零位移，或者先消去参数。

**例一。** <script type="math/tex">x=t^2,y=\cos t</script> 在 <script type="math/tex">t=0</script> 的两项速度都为零。正负参数给出同一曲线点，横坐标只有非负值。由

<script type="math/tex; mode=display">\dfrac{y-1}x=\dfrac{\cos t-1}{t^2}\to-\dfrac12</script>

得到右侧斜率。展开可得 <script type="math/tex">y=1-\dfrac x2+\dfrac{x^2}{24}+O(x^3)</script>。直接检验二阶右导数时，用 <script type="math/tex">\dfrac{dy}{dx}=-\dfrac{\sin t}{2t}</script>，把它与 <script type="math/tex">-\dfrac12</script> 的差除以 <script type="math/tex">t^2</script>，极限是 <script type="math/tex">\dfrac1{12}</script>。

**例二。** 取 <script type="math/tex">x=t-\ln(1+t)</script>、<script type="math/tex">y=t^3+t^2</script>。求原点附近各分支的切线斜率，判断二阶导数能否补出。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

对 <script type="math/tex">t\ne0</script> 先消掉公共因子。检验端点二阶导数要用斜率增量除以横坐标增量。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

有 <script type="math/tex">x^{\prime}=\dfrac t{1+t}</script>、<script type="math/tex">y^{\prime}=t(3t+2)</script>。原点弦斜率由 <script type="math/tex">x\sim\dfrac{t^2}2</script>、<script type="math/tex">y\sim t^2</script> 得到 <script type="math/tex">2</script>。非零处斜率为 <script type="math/tex">(3t+2)(1+t)</script>，也趋于 <script type="math/tex">2</script>。再求一次导数有

<script type="math/tex; mode=display">\dfrac{d^2y}{dx^2}=\dfrac{(6t+5)(1+t)}t.</script>

直接从端点计算斜率增量则有

<script type="math/tex; mode=display">\dfrac{(3t+2)(1+t)-2}{t-\ln(1+t)}\sim\dfrac{10}t.</script>

两个分支都没有有限的二阶端点导数。

</details>

### 极坐标的径向与切向分量

写成 <script type="math/tex">x=r\cos\theta,y=r\sin\theta</script>。沿半径向外的单位向量和将它逆时针转直角得到的单位向量分别为

<script type="math/tex; mode=display">\begin{aligned}\mathbf e_r&=(\cos\theta,\sin\theta),\\\mathbf e_\theta&=(-\sin\theta,\cos\theta).\end{aligned}</script>

对位置向量用乘积法则，

<script type="math/tex; mode=display">\dfrac d{d\theta}(r\mathbf e_r)=r^{\prime}\mathbf e_r+r\mathbf e_\theta.</script>

在非原点且 <script type="math/tex">r^{\prime}\ne0</script> 时，半径方向到切线的有向角满足 <script type="math/tex">\tan\beta=\dfrac r{r^{\prime}}</script>。求两条切线的夹角也可以直接用向量内积。

**练习。** 设 <script type="math/tex">a\gt 0</script>，证明两条心形线 <script type="math/tex">r=a(1+\cos\theta)</script> 和 <script type="math/tex">r=a(1-\cos\theta)</script> 在非原点交点处正交。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先让两个半径相等，再把切向量写在同一组正交单位向量下。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

两半径相等要求 <script type="math/tex">\cos\theta=0</script>。上方交点处两组分量为 <script type="math/tex">(-a,a)</script> 与 <script type="math/tex">(a,a)</script>，内积为 <script type="math/tex">-a^2+a^2=0</script>。下方交点只需互换第一分量，内积仍为零。

再看 <script type="math/tex">r=1+\cos\theta</script>，当 <script type="math/tex">\theta=\dfrac{2\pi}3</script> 时，<script type="math/tex">r=\dfrac12</script>、<script type="math/tex">r^{\prime}=-\dfrac{\sqrt3}2</script>。换回直角坐标，速度为 <script type="math/tex">(0,-1)</script>，切线是 <script type="math/tex">x=-\dfrac14</script>。

</details>

### 变限积分有哪三处在变化

把积分变量固定写成 <script type="math/tex">t</script>。若积分上下限可导，被积函数及其对参数的偏导在相关紧矩形上连续，就要计入上端新增、下端扣除、内部高度变化这三部分。

令 <script type="math/tex">I(x)=\int_x^{2x}xt^2\thinspace dt</script>，则

<script type="math/tex; mode=display">\begin{aligned}I^{\prime}(x)&=2x(2x)^2-x\cdot x^2\\&\quad+\int_x^{2x}t^2\thinspace dt\\&=\dfrac{28}3x^3.\end{aligned}</script>

直接积分得 <script type="math/tex">I(x)=\dfrac73x^4</script>，结果一致。若只知道 <script type="math/tex">f</script> 可积，则 <script type="math/tex">F(x)=\int_0^x f(t)\thinspace dt</script> 在零点的差商是短区间平均值。两侧有限极限存在时，左右平均值分别趋于相应极限。改动 <script type="math/tex">f(0)</script> 不会影响积分。

**练习。** 令 <script type="math/tex">f(0)=0</script>，其余点取 <script type="math/tex">f(t)=\sin\dfrac1t</script>。被积函数一直振荡，<script type="math/tex">F^{\prime}(0)</script> 还能存在吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

对 <script type="math/tex">h\gt 0</script> 令 <script type="math/tex">u=\dfrac1t</script>。先在有限区间分部积分，再把上限送到无穷远。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

换元得 <script type="math/tex">F(h)=\int_{\frac1h}^{\infty}\dfrac{\sin u}{u^2}\thinspace du</script>。用 <script type="math/tex">-\cos u</script> 作正弦的原函数，分部积分后，无穷远处边界项为零，另一端的绝对值至多为 <script type="math/tex">h^2</script>。于是

<script type="math/tex; mode=display">\begin{aligned}|F(h)|&\le h^2+2\int_{\frac1h}^\infty\dfrac{du}{u^3}\\&=2h^2.\end{aligned}</script>

由 <script type="math/tex">f</script> 的奇性，<script type="math/tex">F(-h)=F(h)</script>，负侧也有相同估计。两边除以 <script type="math/tex">|h|</script> 就得到 <script type="math/tex">F^{\prime}(0)=0</script>。单点高度不稳定，短区间平均值仍能收敛。

</details>

### 练习一　用两种方法核对二阶导数

曲线 <script type="math/tex">L</script> 满足 <script type="math/tex">x=t+t^2</script>、<script type="math/tex">y=1+t+2t^2</script>。消去参数，求 <script type="math/tex">(0,1)</script> 处的切线，并分别从隐式方程和参数方程求二阶导数。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先算 <script type="math/tex">2x-y+1</script>。隐式求导时，把这个组合暂记为 <script type="math/tex">s</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">s=2x-y+1=t</script>，所求隐式方程是 <script type="math/tex">s+s^2-x=0</script>。对 <script type="math/tex">x</script> 求导得到 <script type="math/tex">(1+2s)s^{\prime}=1</script>。在指定点 <script type="math/tex">s=0</script>，故 <script type="math/tex">s^{\prime}=1</script>，<script type="math/tex">y^{\prime}=2-s^{\prime}=1</script>，切线为 <script type="math/tex">y=1+x</script>。

再求导有 <script type="math/tex">(1+2s)s^{\prime\prime}+2(s^{\prime})^2=0</script>，故 <script type="math/tex">s^{\prime\prime}=-2</script>，<script type="math/tex">y^{\prime\prime}=2</script>。

参数法取 <script type="math/tex">t=0</script>，横纵速度均为 <script type="math/tex">1</script>，两加速度分别为 <script type="math/tex">2,4</script>。代入参数二阶公式得到 <script type="math/tex">\dfrac{4-2}{1^3}=2</script>。

还可由 <script type="math/tex">t=x-x^2+O(x^3)</script> 代回得 <script type="math/tex">y=1+x+x^2+O(x^3)</script>。二次项系数乘 <script type="math/tex">2</script>，同样得到 <script type="math/tex">2</script>。

</details>

### 练习二　竖直切线处交换横纵角色

给定 <script type="math/tex">x=t^2+t^3</script>、<script type="math/tex">y=t+t^2</script>。对于 <script type="math/tex">t=0</script> 对应的分支，求原点切线及 <script type="math/tex">\dfrac{d^2x}{dy^2}</script>、<script type="math/tex">\dfrac{d^3x}{dy^3}</script>，并用消参结果核验。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

参数 <script type="math/tex">t=-1</script> 也到原点。选定分支后用 <script type="math/tex">x=ty</script>，先把 <script type="math/tex">t</script> 展成 <script type="math/tex">y</script> 的幂。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在 <script type="math/tex">t=0</script>，横向速度为零，纵向速度为一，故切线为 <script type="math/tex">x=0</script>。局部可用 <script type="math/tex">y</script> 作自变量。反解得 <script type="math/tex">t=y-y^2+2y^3+O(y^4)</script>，所以 <script type="math/tex">x=y^2-y^3+O(y^4)</script>。所求两阶导数依次为 <script type="math/tex">2,-6</script>。

由 <script type="math/tex">t^2+t=y</script> 和 <script type="math/tex">x=ty</script> 得 <script type="math/tex">x^2+xy=y^3</script>。代入 <script type="math/tex">x=Ay^2+By^3+O(y^4)</script>，比较三次、四次项得到 <script type="math/tex">A=1</script> 和 <script type="math/tex">A^2+B=0</script>，再次确定 <script type="math/tex">B=-1</script>。另一参数值对应不同分支，不能混用。

</details>

### 练习三　同一点同时匹配两阶导数

方程 <script type="math/tex">x^2+xy+2y^2=2</script> 确定经过 <script type="math/tex">(0,1)</script> 的分支 <script type="math/tex">y=f(x)</script>。求切线与 <script type="math/tex">f^{\prime\prime}(0)</script>。若参数曲线 <script type="math/tex">x=t+t^2</script>、<script type="math/tex">y=1+at+bt^2</script> 在 <script type="math/tex">t=0</script> 处与它的一、二阶对 <script type="math/tex">x</script> 导数相同，求 <script type="math/tex">a,b</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先求隐式曲线的两阶导数。参数曲线的二阶导数还包含横向加速度。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在 <script type="math/tex">(0,1)</script> 处，<script type="math/tex">F_x=1</script>、<script type="math/tex">F_y=4</script>，所以 <script type="math/tex">y^{\prime}=-\dfrac14</script>，切线为 <script type="math/tex">y=1-\dfrac x4</script>。二阶等式给出

<script type="math/tex; mode=display">\begin{aligned}4y^{\prime\prime}&=-\left(2-\dfrac12+\dfrac4{16}\right)\\&=-\dfrac74.\end{aligned}</script>

故 <script type="math/tex">f^{\prime\prime}(0)=-\dfrac7{16}</script>。参数曲线的两阶导数分别为 <script type="math/tex">a</script> 和 <script type="math/tex">2b-2a</script>。令它们依次相等，解得 <script type="math/tex">a=-\dfrac14</script>、<script type="math/tex">b=-\dfrac{15}{32}</script>。

</details>

### 练习四　速度退化与双分支

曲线 <script type="math/tex">L</script> 由 <script type="math/tex">x=t^3</script>、<script type="math/tex">y=t^3+t^6</script> 给出。将横坐标改为 <script type="math/tex">x=t^2</script>，纵坐标不变，得到 <script type="math/tex">L_1</script>。以下哪项成立？

- A　<script type="math/tex">L</script> 在原点没有切线。
- B　直接在 <script type="math/tex">t=0</script> 处代入速度之比即可计算 <script type="math/tex">L</script> 的斜率。
- C　<script type="math/tex">L_1</script> 在原点附近能整体写成单值函数 <script type="math/tex">y=y(x)</script>。
- D　<script type="math/tex">L</script> 的原点切线为 <script type="math/tex">y=x</script>，二阶导数是 <script type="math/tex">2</script>。<script type="math/tex">L_1</script> 两支在原点有同一条水平切线。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先消去参数。对 <script type="math/tex">L_1</script> 分别取正、负参数，核对相同的横坐标是否给出相同的高度。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

选 D。原曲线满足 <script type="math/tex">y=x+x^2</script>，切线和二阶导数立即可得，排除 A。在原参数点两方向速度都为零，不能直接相除，排除 B。

对 <script type="math/tex">L_1</script>，取 <script type="math/tex">t=\pm s</script>，其中 <script type="math/tex">s\gt 0</script>。横坐标相同，纵坐标相差 <script type="math/tex">2s^3</script>，排除 C。两支为 <script type="math/tex">y=\pm x^{\frac32}+x^3</script>，右斜率都趋于零。二阶导数中的 <script type="math/tex">\pm\dfrac3{4\sqrt x}</script> 却分别发散。共同切线只告诉我们一阶方向。

</details>

### 练习五　从相同切线和二阶导数反解参数

<script type="math/tex">L_1</script> 满足 <script type="math/tex">(x+y)^2-2x+y=0</script>，经过原点。<script type="math/tex">L_2</script> 满足 <script type="math/tex">x=\dfrac t{1+t}</script>、<script type="math/tex">y=at+bt^2</script>。两曲线在原点切线相同，二阶导数也相同。求 <script type="math/tex">a,b</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

给隐式关系求导后暂时保留 <script type="math/tex">1+y^{\prime}</script>。再检查 <script type="math/tex">x</script> 对 <script type="math/tex">t</script> 的二阶导数符号。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一次求导得到 <script type="math/tex">2(x+y)(1+y^{\prime})-2+y^{\prime}=0</script>，原点处 <script type="math/tex">y^{\prime}=2</script>。再求导并代入原点，得 <script type="math/tex">y^{\prime\prime}=-2(1+2)^2=-18</script>。

参数曲线在 <script type="math/tex">t=0</script> 处有 <script type="math/tex">x^{\prime}(0)=1</script>、<script type="math/tex">x^{\prime\prime}(0)=-2</script>。对 <script type="math/tex">x</script> 的两阶导数分别为 <script type="math/tex">a</script> 和 <script type="math/tex">2b+2a</script>，解得 <script type="math/tex">a=2</script>、<script type="math/tex">b=-11</script>。

由 <script type="math/tex">t=\dfrac x{1-x}=x+x^2+O(x^3)</script> 代回可得 <script type="math/tex">y=2x-9x^2+O(x^3)</script>，二阶导数确为 <script type="math/tex">-18</script>。

</details>

[上一篇：导数的概念：从割线斜率到局部线性近似](/notes/engineering-math-derivatives-01/) · [下一篇：微分与误差：线性近似、弹性和相关变化率](/notes/engineering-math-derivatives-03/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
