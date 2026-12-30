---
title: 微积分基本定理：变限积分、含参求导与对称换元
date: 2026-12-30 10:30:00
description: 把积分差商看成一段平均高度，分清端点与被积函数的变化，再用对称性、周期与分部积分求值。
categories: [工科数学分析]
tags: [定积分, 微积分基本定理, 变限积分]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/accumulation-rate.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

让积分上限从 <script type="math/tex">-1</script> 走到 <script type="math/tex">0</script>，再走到 <script type="math/tex">1</script>。如果每一步都把新的部分加进去，为什么累积量会先减小，后增大？

![左图为穿过零点的直线，右图为从零开始积分得到的抛物线](/images/engineering-math/accumulation-rate.webp)

*图 1　沿同一横坐标读图。左图的高度决定右图的斜率。左图穿过横轴时，右图恰好走到底部。*

取 <script type="math/tex">f(t)=t</script>，令 <script type="math/tex">F(x)=\int_0^x f(t)\thinspace \mathrm dt</script>。先用三角形面积和积分方向，比较 <script type="math/tex">F(-1)</script>、<script type="math/tex">F(0)</script>、<script type="math/tex">F(1)</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

在负半轴，函数值为负。从零积到负数时，上下限的方向还会带来一次变号。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

从 <script type="math/tex">-1</script> 到 <script type="math/tex">0</script> 的有向面积是 <script type="math/tex">-\frac12</script>，交换上下限就得到 <script type="math/tex">F(-1)=\frac12</script>。另外两处为 <script type="math/tex">F(0)=0</script>、<script type="math/tex">F(1)=\frac12</script>。

一般地 <script type="math/tex">F(x)=\frac{x^2}2</script>。上限在负半轴向右移动时，新添的小段高度为负，累积量就会减少。

</details>

## 从积分差商到变限积分求导

### 为什么局部平均会变成导数

设 <script type="math/tex">f\in C[a,b]</script>，定义 <script type="math/tex">\Phi(x)=\int_a^x f(t)\thinspace \mathrm dt</script>。这里 <script type="math/tex">t</script> 用于量取区间内各点的函数值，<script type="math/tex">x</script> 决定积分在哪里停下。

在内点 <script type="math/tex">x</script> 处，取非零的 <script type="math/tex">h</script>，使 <script type="math/tex">x+h</script> 仍在原区间。利用区间可加性，把两段积分的公共部分消去。

<script type="math/tex; mode=display">\begin{gathered}\frac{\Phi(x+h)-\Phi(x)}h\\=\frac1h\int_x^{x+h}f(t)\thinspace \mathrm dt.\end{gathered}</script>

右边是这一小段上的平均高度。为看清它与 <script type="math/tex">f(x)</script> 相差多少，把常数 <script type="math/tex">f(x)</script> 也写成同一段上的平均值。

<script type="math/tex; mode=display">\begin{gathered}\frac{\Phi(x+h)-\Phi(x)}h-f(x)\\=\frac1h\int_x^{x+h}[f(t)-f(x)]\thinspace \mathrm dt.\end{gathered}</script>

记 <script type="math/tex">J_h</script> 为以 <script type="math/tex">x</script> 和 <script type="math/tex">x+h</script> 为端点的闭区间。即使 <script type="math/tex">h\lt 0</script>，取绝对值后仍有

<script type="math/tex; mode=display">\begin{gathered}\left|\frac{\Phi(x+h)-\Phi(x)}h-f(x)\right|\\\le\sup_{t\in J_h}|f(t)-f(x)|.\end{gathered}</script>

由 <script type="math/tex">f</script> 在 <script type="math/tex">x</script> 处连续，右端随 <script type="math/tex">h\to0</script> 趋于零。于是 <script type="math/tex">\Phi^{\prime}(x)=f(x)</script>。在区间端点，按相应的单侧导数理解。

![左图用上下和夹住平方曲线的积分，右图对照累积量与它的变化率](/images/engineering-math/integral-sums-rate.webp)

*图 2　左图用矩形估计积分，右图蓝线表示累积量，橙线表示它的变化率。横坐标为 1 时，蓝线的高度为三分之一，斜率为 1。*

### 从原函数得到牛顿—莱布尼茨公式

若另有 <script type="math/tex">F^{\prime}=f</script>，且 <script type="math/tex">F</script> 连续到两端，则 <script type="math/tex">F-\Phi</script> 在内部导数为零。中值定理说明两者相差一个常数。将两端的值相减，常数消去。

<script type="math/tex; mode=display">\begin{gathered}\int_a^b f(t)\thinspace \mathrm dt=\Phi(b)-\Phi(a)\\=F(b)-F(a).\end{gathered}</script>

这个证明先从黎曼和得到积分的估值性质，再由差商证明累积函数可导，最后才用原函数计算定积分。因此，即使写不出初等原函数，连续函数仍有一个由积分定义的原函数。

遇到无穷端点或被积函数在某处无界时，先在正常的有限区间上使用公式，再让截断点趋向目标。若奇点在内部，左右两段要分别检验收敛。

### 被积函数跳跃时，累积量会跳吗

若 <script type="math/tex">f</script> 仅满足可积且 <script type="math/tex">|f|\le M</script>，仍有 <script type="math/tex">|\Phi(y)-\Phi(x)|\le M|y-x|</script>，所以 <script type="math/tex">\Phi</script> 连续。若内点 <script type="math/tex">c</script> 两边的函数极限都存在，把差商分别从左、右逼近，得到

<script type="math/tex; mode=display">\begin{gathered}\Phi^{\prime}_-(c)=f(c^-),\\\Phi^{\prime}_+(c)=f(c^+).\end{gathered}</script>

两侧极限不等时，累积曲线在这里出现折角。若只有可去间断，两个单侧导数相等，孤立点 <script type="math/tex">f(c)</script> 的取值不影响积分，也不影响这条曲线的斜率。

**练习**　从 <script type="math/tex">-\pi</script> 开始累积，取 <script type="math/tex">f(t)=\cos t</script> 当 <script type="math/tex">t\le0</script>，取 <script type="math/tex">f(t)=t</script> 当 <script type="math/tex">t\gt 0</script>。求累积函数在零点的函数值和两侧斜率。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

上限越过零点后，把已经走完的 <script type="math/tex">[-\pi,0]</script> 与新增加的 <script type="math/tex">[0,x]</script> 分开。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

左边为 <script type="math/tex">\sin x-\sin(-\pi)=\sin x</script>。到零点的积分值是零，右边便是 <script type="math/tex">\frac{x^2}2</script>。两段在零点连续接合，左斜率为 <script type="math/tex">1</script>，右斜率为 <script type="math/tex">0</script>，所以该点不可导。

</details>

### 两个端点的移动速度都要计算

设 <script type="math/tex">f</script> 连续，<script type="math/tex">u,v</script> 可导，取值位于 <script type="math/tex">f</script> 的定义区间。把积分写成 <script type="math/tex">\Phi(v(x))-\Phi(u(x))</script>，用链式法则得到

<script type="math/tex; mode=display">\begin{gathered}\frac{\mathrm d}{\mathrm dx}\int_{u(x)}^{v(x)}f(t)\thinspace \mathrm dt\\=f(v(x))v^{\prime}(x)-f(u(x))u^{\prime}(x).\end{gathered}</script>

先代端点的高度，再乘端点的速度。上限项取正号，下限项取负号。

| 积分 | 对 <script type="math/tex">x</script> 的导数 |
|---|---|
| <script type="math/tex">\int_0^x t^2\thinspace \mathrm dt</script> | <script type="math/tex">x^2</script> |
| <script type="math/tex">\int_0^{2x} t^2\thinspace \mathrm dt</script> | <script type="math/tex">2(2x)^2</script> |
| <script type="math/tex">\int_0^{x^2} t\thinspace \mathrm dt</script> | <script type="math/tex">2x^3</script> |
| <script type="math/tex">\int_x^{2x} f(t)\thinspace \mathrm dt</script> | <script type="math/tex">2f(2x)-f(x)</script> |

第二行中，<script type="math/tex">x</script> 从 <script type="math/tex">1</script> 走到 <script type="math/tex">1.01</script>，上限从 <script type="math/tex">2</script> 走到 <script type="math/tex">2.02</script>。新增窄条宽 <script type="math/tex">0.02</script>、高度约 <script type="math/tex">4</script>，积分增加约 <script type="math/tex">0.08</script>。除以 <script type="math/tex">0.01</script> 得变化率约 <script type="math/tex">8</script>。第三行也可直接对图 1 的 <script type="math/tex">F(x^2)=\frac{x^4}2</script> 求导核对。

**练习一**　设 <script type="math/tex">f</script> 在实轴上连续且恒正。<script type="math/tex">F(x)=\int_x^{x+1} f(t)\thinspace \mathrm dt</script> 一定递增吗？什么条件下它是常数？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

窗口向右平移时，右端增加一条，左端同时失去一条。试一个始终为正却越来越小的函数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

有 <script type="math/tex">F^{\prime}(x)=f(x+1)-f(x)</script>。取 <script type="math/tex">f(t)=e^{-t}</script>，右端比左端矮，故 <script type="math/tex">F^{\prime}\lt 0</script>。恒正只保证每个窗口里的积分为正。

<script type="math/tex">F</script> 为常数当且仅当对所有 <script type="math/tex">x</script> 都有 <script type="math/tex">f(x+1)=f(x)</script>。必要性由求导得到，充分性来自导数恒为零。若把右端换成 <script type="math/tex">2x</script>，需用表中最后一行。取 <script type="math/tex">f=1</script> 时积分为 <script type="math/tex">x</script>，导数为 <script type="math/tex">1</script>，可用来检查是否漏乘了 <script type="math/tex">2</script>。

</details>

**练习二**　令 <script type="math/tex">F(x)=\int_{x^2}^{\sin x}e^{t^2}\thinspace \mathrm dt</script>。求导，算出 <script type="math/tex">F(0)</script>、<script type="math/tex">F^{\prime}(0)</script>，再判断 <script type="math/tex">F(1)</script> 的正负。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

记 <script type="math/tex">H(u)=\int_0^u e^{t^2}\thinspace \mathrm dt</script>。只需知道 <script type="math/tex">H^{\prime}</script>，无需先算出 <script type="math/tex">H</script> 的初等表达式。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">F(x)=H(\sin x)-H(x^2)</script>，

<script type="math/tex; mode=display">\begin{gathered}F^{\prime}(x)=e^{\sin^2 x}\cos x\\-2xe^{x^4}.\end{gathered}</script>

两端在零点重合，所以 <script type="math/tex">F(0)=0</script>，而两端速度不同，<script type="math/tex">F^{\prime}(0)=1</script>。因 <script type="math/tex">\sin1\lt 1</script>，上限小于下限，被积函数又恒正，故 <script type="math/tex">F(1)\lt 0</script>。

</details>

### 先查定义域，再谈两侧导数

只知 <script type="math/tex">f</script> 在 <script type="math/tex">[0,2]</script> 连续。考虑 <script type="math/tex">h\to0</script> 时

<script type="math/tex; mode=display">\frac1h\int_0^1[f(t+h)-f(t)]\thinspace \mathrm dt.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

取 <script type="math/tex">h=0.1</script> 和 <script type="math/tex">h=-0.1</script> 各试一次。两次需要的函数值都在题设区间里吗？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当 <script type="math/tex">0\lt h\lt 1</script> 时，平移第一项并消掉重叠部分，得到

<script type="math/tex; mode=display">\frac1h\left(\int_1^{1+h}f-\int_0^h f\right).</script>

两段平均值之差趋于 <script type="math/tex">f(1)-f(0)</script>。当 <script type="math/tex">h\lt 0</script> 时，需要负数上的函数值，现有条件只能讨论右极限。若另作连续延拓，例如在零点左邻域令函数恒等于 <script type="math/tex">f(0)</script>，则两侧极限相同。

</details>

**上限速度为零时。** 若连续函数在 <script type="math/tex">x=2</script> 附近满足 <script type="math/tex">\int_0^{x^3-1}f(t)\thinspace \mathrm dt=x-1</script>，求 <script type="math/tex">f(7)</script>。等式能否在 <script type="math/tex">x=0</script> 附近也成立？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先找使上限等于 <script type="math/tex">7</script> 的输入。求导后不要急着除以 <script type="math/tex">x^2</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

求导得 <script type="math/tex">3x^2f(x^3-1)=1</script>，在 <script type="math/tex">x=2</script> 处有 <script type="math/tex">f(7)=\frac1{12}</script>。若等式在零点附近成立，取 <script type="math/tex">x=0</script> 会得到 <script type="math/tex">0=1</script>，因而不存在满足这个额外条件的连续函数。

同样，若一条曲线在内点满足 <script type="math/tex">f^{\prime}(t)=\frac{\sin^2t}{\cos t}</script>，且导数连续延伸到零点，就必须有 <script type="math/tex">f^{\prime}(0)=0</script>。若题设还要求零点处斜率严格为正，两条条件互相冲突。

</details>

### 区间内的高度也随参数变化

即使端点固定，<script type="math/tex">\int_0^1xt\thinspace \mathrm dt=\frac x2</script> 也随 <script type="math/tex">x</script> 改变。若参数同时出现在端点和被积函数里，需要把三种变化分开。

设 <script type="math/tex">F(x)=\int_{a(x)}^{b(x)}k(x,t)\thinspace \mathrm dt</script>，<script type="math/tex">a,b</script> 可导，<script type="math/tex">k</script> 与偏导数 <script type="math/tex">k_x</script> 在包含所讨论积分区域的闭矩形上连续。<script type="math/tex">k_x</script> 表示保持 <script type="math/tex">t</script> 不变，只对 <script type="math/tex">x</script> 求导。

记当前端点为 <script type="math/tex">a,b</script>，新端点为 <script type="math/tex">a_h,b_h</script>，再记 <script type="math/tex">k_h(t)=k(x+h,t)</script>。有向积分的可加性给出

<script type="math/tex; mode=display">\begin{gathered}F(x+h)-F(x)\\=\int_a^b[k_h(t)-k(x,t)]\thinspace \mathrm dt\\+\int_b^{b_h}k_h(t)\thinspace \mathrm dt-\int_a^{a_h}k_h(t)\thinspace \mathrm dt.\end{gathered}</script>

除以 <script type="math/tex">h</script>。第一项中，由中值定理和 <script type="math/tex">k_x</script> 的一致连续性，差商一致趋于 <script type="math/tex">k_x(x,t)</script>，积分误差至多是区间长度乘以最大差商误差。后两项中，窄条高度趋于对应端点的高度，有向宽度除以 <script type="math/tex">h</script> 趋于端点速度。这套拆分对负的 <script type="math/tex">h</script> 同样成立。

<script type="math/tex; mode=display">\begin{gathered}F^{\prime}(x)=k(x,b)b^{\prime}(x)\\-k(x,a)a^{\prime}(x)\\+\int_a^b k_x(x,t)\thinspace \mathrm dt.\end{gathered}</script>

**用数字检查三项。** 设 <script type="math/tex">F(t)=\int_0^t tx\thinspace \mathrm dx</script>。在 <script type="math/tex">t=2</script> 时，<script type="math/tex">F(2)=4</script>。原区间内系数改变的贡献是 <script type="math/tex">\int_0^2x\thinspace \mathrm dx=2</script>，上限移动的贡献为 <script type="math/tex">2\cdot2=4</script>，下限固定。相加得 <script type="math/tex">F^{\prime}(2)=6</script>，与直接对 <script type="math/tex">\frac{t^3}2</script> 求导一致。

**练习**　设 <script type="math/tex">f</script> 在零点附近连续，令 <script type="math/tex">F(x)=\int_0^x(x^2-t^2)f(t)\thinspace \mathrm dt</script>。求 <script type="math/tex">F^{\prime}(x)</script>。若 <script type="math/tex">f(0)=0</script> 且 <script type="math/tex">f^{\prime}(0)\ne0</script>，求导数在零点附近的首个非零项。将减号改成加号会怎样？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

上限贡献要代入 <script type="math/tex">t=x</script>。区间内部的贡献要固定 <script type="math/tex">t</script>。也可以先拆开括号再用乘积法则。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

上限项为 <script type="math/tex">(x^2-x^2)f(x)=0</script>，内部给出

<script type="math/tex; mode=display">F^{\prime}(x)=2x\int_0^x f(t)\thinspace \mathrm dt.</script>

若先把 <script type="math/tex">x^2</script> 提到积分号外，乘积求导会多出 <script type="math/tex">x^2f(x)</script>，它恰好被另一项抵消。

令 <script type="math/tex">a=f^{\prime}(0)</script>。由可导性有 <script type="math/tex">f(t)=at+o(|t|)</script>。对任意 <script type="math/tex">\varepsilon\gt 0</script>，只要 <script type="math/tex">|x|</script> 足够小，在零与 <script type="math/tex">x</script> 之间便有 <script type="math/tex">|f(t)-at|\le\varepsilon|t|</script>。积分误差至多为 <script type="math/tex">\frac{\varepsilon x^2}2</script>，所以

<script type="math/tex; mode=display">F^{\prime}(x)=ax^3+o(|x|^3).</script>

改成加号后，内部项不变，上限多出 <script type="math/tex">2x^2f(x)</script>，于是首项变为 <script type="math/tex">3ax^3</script>。

</details>

### 移动分界点与未知函数

若固定上下限的积分只含积分变量 <script type="math/tex">t</script>，可先把它记作常数，解出函数后再代回确定常数。若出现 <script type="math/tex">|x-t|</script>，则要先找到绝对值内部变号的位置。

设 <script type="math/tex">f</script> 连续，<script type="math/tex">F(x)=\int_a^b|x-t|f(t)\thinspace \mathrm dt</script>。在 <script type="math/tex">a\lt x\lt b</script> 上，求 <script type="math/tex">F^{\prime\prime}(x)</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

沿着 <script type="math/tex">t</script> 轴走，左段用 <script type="math/tex">x-t</script>，右段用 <script type="math/tex">t-x</script>。两段的交界点也在移动。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在 <script type="math/tex">t=x</script> 处距离恰为零，两个边界项都消失，只剩区间内的变化。

<script type="math/tex; mode=display">\begin{gathered}F^{\prime}(x)=\int_a^x f(t)\thinspace\mathrm dt\\-\int_x^b f(t)\thinspace\mathrm dt,\\ F^{\prime\prime}(x)=2f(x).\end{gathered}</script>

若 <script type="math/tex">x\lt a</script> 或 <script type="math/tex">x\gt b</script>，绝对值内部在全段上同号，<script type="math/tex">F</script> 在每个外侧区间都是一次函数或常数。取 <script type="math/tex">a=0,b=1</script> 时，端点二阶导数要分别比较内外两侧，不能直接使用内部公式。

若把积分方程求导两次来求解，最后须代回原方程，或从原式找回两个条件，否则会多出一个任意的一次多项式。

</details>

## 对称换元、周期平均与分部积分

### 换元时同时跟踪端点和微分

若 <script type="math/tex">f</script> 连续，<script type="math/tex">\varphi</script> 连续可导，取值始终在 <script type="math/tex">f</script> 的定义区间内，且 <script type="math/tex">\varphi(\alpha)=a</script>、<script type="math/tex">\varphi(\beta)=b</script>，则

<script type="math/tex; mode=display">\begin{gathered}\int_a^b f(x)\thinspace \mathrm dx\\=\int_\alpha^\beta f(\varphi(t))\varphi^{\prime}(t)\thinspace \mathrm dt.\end{gathered}</script>

例如令 <script type="math/tex">u=x^2</script>，<script type="math/tex">\int_0^1 2xe^{x^2}\thinspace \mathrm dx=\int_0^1 e^u\thinspace \mathrm du=e-1</script>。这次两端的数值碰巧不变。若原上限为 <script type="math/tex">2</script>，新上限就得写 <script type="math/tex">4</script>。

反射 <script type="math/tex">x=a+b-t</script> 把两个端点互换，负号恰由上下限交换消去，得到 <script type="math/tex">\int_a^b f(x)\thinspace \mathrm dx=\int_a^b f(a+b-t)\thinspace \mathrm dt</script>。关于原点对称时，奇函数积分为零，偶函数积分为右半段的两倍。若有奇点，须先验证两侧分别收敛。

**练习一**　计算 <script type="math/tex">I=\int_0^{\frac\pi2}\frac{\sin x}{\sin x+\cos x}\thinspace \mathrm dx</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

用 <script type="math/tex">x=\frac\pi2-t</script>。看分子变成什么，分母是否保持原样。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

反射后分子变为 <script type="math/tex">\cos t</script>，分母不变。新旧两式相加，被积函数恰为 <script type="math/tex">1</script>，所以 <script type="math/tex">2I=\frac\pi2</script>，即 <script type="math/tex">I=\frac\pi4</script>。

</details>

**练习二**　计算 <script type="math/tex">I=\int_1^4\frac{\ln x}x\thinspace \mathrm dx</script>。<script type="math/tex">5-t</script> 和 <script type="math/tex">\frac4t</script> 都能互换端点，哪一个更方便？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

观察 <script type="math/tex">\frac{\mathrm dx}x</script> 能否在换元后保持形式。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">x=\frac4t</script>，有 <script type="math/tex">\frac{\mathrm dx}x=-\frac{\mathrm dt}t</script>。交换上下限消去负号，对数变为 <script type="math/tex">\ln4-\ln t</script>，所以

<script type="math/tex; mode=display">2I=\ln4\int_1^4\frac{\mathrm dt}t=(\ln4)^2.</script>

故 <script type="math/tex">I=\frac12(\ln4)^2</script>。若取 <script type="math/tex">5-t</script>，会多出分母 <script type="math/tex">5-t</script>，无法直接相加。

</details>

当端点互为倒数时，令 <script type="math/tex">x=\frac1t</script>，微分中出现的平方恰能和分母配合。

<script type="math/tex; mode=display">\frac{\mathrm dx}{1+x^2}=-\frac{\mathrm dt}{1+t^2}.</script>

因此 <script type="math/tex">\int_{\frac12}^2\frac{\ln x}{1+x^2}\thinspace \mathrm dx=0</script>。交换上下限之后，对数变号，使积分等于自身的相反数。若端点是零或无穷，先在有限区间换元再取极限。若改用正切代换，应先在余弦为零处划分分支。

### 对称中心移动之后，哪些项还能消掉

**练习一**　对 <script type="math/tex">-1\le x\le1</script>，令

<script type="math/tex; mode=display">F_a(x)=\int_{-x}^x(t^3+at^2-1)\thinspace \mathrm dt.</script>

求使它严格递减的实数 <script type="math/tex">a</script> 的范围。再取 <script type="math/tex">a=4</script>，求最大值和最小值及对应的位置。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先消掉关于零点的奇次项。比较最值时，把区间端点和所有驻点一起列出。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

有向积分在 <script type="math/tex">x\lt 0</script> 时也给出同一表达式。

<script type="math/tex; mode=display">\begin{gathered}F_a(x)=\frac{2ax^3}3-2x,\\ F_a^{\prime}(x)=2(ax^2-1).\end{gathered}</script>

若 <script type="math/tex">a\le1</script>，在内部有 <script type="math/tex">ax^2\le x^2\lt 1</script>，导数严格为负。若 <script type="math/tex">a\gt 1</script>，在 <script type="math/tex">\frac1{\sqrt a}\lt x\lt 1</script> 上导数为正。故所求范围为 <script type="math/tex">a\le1</script>。

也可直接将 <script type="math/tex">F_a(v)-F_a(u)</script> 写成 <script type="math/tex">2\int_u^v(at^2-1)\thinspace \mathrm dt</script>。当 <script type="math/tex">a\le1</script>，任何 <script type="math/tex">-1\le u\lt v\le1</script> 都给出负值。

取 <script type="math/tex">a=4</script>，驻点为 <script type="math/tex">\pm\frac12</script>。代入可知最大值 <script type="math/tex">\frac23</script> 在 <script type="math/tex">-\frac12</script> 和 <script type="math/tex">1</script> 处取得，最小值 <script type="math/tex">-\frac23</script> 在 <script type="math/tex">-1</script> 和 <script type="math/tex">\frac12</script> 处取得。

</details>

| 位置 <script type="math/tex">x</script> | <script type="math/tex">F_4(x)</script> | 类型 |
|---|---|---|
| <script type="math/tex">-1</script> | <script type="math/tex">-\frac23</script> | 左端点 |
| <script type="math/tex">-\frac12</script> | <script type="math/tex">\frac23</script> | 驻点 |
| <script type="math/tex">\frac12</script> | <script type="math/tex">-\frac23</script> | 驻点 |
| <script type="math/tex">1</script> | <script type="math/tex">\frac23</script> | 右端点 |

**练习二**　令 <script type="math/tex">H(x)=\int_{x-1}^{x+1}(t^3-3t)\thinspace \mathrm dt</script>。求表达式与单调区间。什么条件下 <script type="math/tex">H(x)+bx</script> 在 <script type="math/tex">[-1,1]</script> 上单调不减？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

区间中心为 <script type="math/tex">x</script>。令 <script type="math/tex">u=t-x</script>，只消去关于 <script type="math/tex">u</script> 的奇次项。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">t=x+u</script>，<script type="math/tex">u</script> 从 <script type="math/tex">-1</script> 走到 <script type="math/tex">1</script>。展开后奇次项为 <script type="math/tex">(3x^2-3)u+u^3</script>，积分为零。其余项给出

<script type="math/tex; mode=display">\begin{gathered}H(x)=2(x^3-3x)\\+3x\cdot\frac23\\=2x^3-4x.\end{gathered}</script>

有 <script type="math/tex">H^{\prime}(x)=6x^2-4</script>。记 <script type="math/tex">r=\sqrt{\frac23}</script>，则在 <script type="math/tex">(-\infty,-r)</script> 和 <script type="math/tex">(r,+\infty)</script> 上递增，在 <script type="math/tex">(-r,r)</script> 上递减。

加上 <script type="math/tex">bx</script> 后，导数在零点取得最小值 <script type="math/tex">b-4</script>，故充要条件为 <script type="math/tex">b\ge4</script>。当 <script type="math/tex">b=4</script> 时只在一个点导数为零，函数仍严格递增。

</details>

### 偶权积分的严格单调与五阶极限

设 <script type="math/tex">f</script> 为 <script type="math/tex">[-1,1]</script> 上的连续奇函数，在 <script type="math/tex">0\lt x\le1</script> 时 <script type="math/tex">f(x)\gt 0</script>。对 <script type="math/tex">0\le x\le1</script>，记

<script type="math/tex; mode=display">B(x)=\int_{-x}^x(x^2-t^2)tf(t)\thinspace \mathrm dt.</script>

证明 <script type="math/tex">B</script> 严格递增。若 <script type="math/tex">f^{\prime}(0)=a\gt 0</script>，求 <script type="math/tex">\lim_{x\to0^+}\frac{B(x)}{x^5}</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

<script type="math/tex">t</script> 与 <script type="math/tex">f(t)</script> 同为奇函数，乘积为偶函数。求导时先代入端点，再看区间内部。求极限时试 <script type="math/tex">t=xu</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由偶性，<script type="math/tex">B</script> 等于右半段积分的两倍。端点处 <script type="math/tex">x^2-t^2=0</script>，故

<script type="math/tex; mode=display">B^{\prime}(x)=4x\int_0^x tf(t)\thinspace \mathrm dt\gt 0</script>

在 <script type="math/tex">0\lt x\lt 1</script> 成立，结合端点连续性得闭区间上的严格递增。

由 <script type="math/tex">f(t)=at+o(t)</script>，对足够小的 <script type="math/tex">x\gt 0</script>，在 <script type="math/tex">0\lt t\le x</script> 上有 <script type="math/tex">|f(t)-at|\le\varepsilon t</script>。用 <script type="math/tex">at</script> 替换 <script type="math/tex">f(t)</script> 后，主项是

<script type="math/tex; mode=display">\begin{gathered}2a\int_0^x(x^2-t^2)t^2\thinspace \mathrm dt\\=2a\left(\frac{x^5}3-\frac{x^5}5\right)\\=\frac{4ax^5}{15}.\end{gathered}</script>

换元 <script type="math/tex">t=xu</script> 也能看出，括号给两个 <script type="math/tex">x</script>，<script type="math/tex">t^2</script> 给两个，微分再给一个。误差除以 <script type="math/tex">x^5</script> 后不超过 <script type="math/tex">\frac{4\varepsilon}{15}</script>，所以极限是 <script type="math/tex">\frac{4a}{15}</script>。

</details>

### 周期函数的整段积分与长期平均

设连续函数 <script type="math/tex">f</script> 以 <script type="math/tex">T\gt 0</script> 为周期，令 <script type="math/tex">F(x)=\int_0^x f(t)\thinspace \mathrm dt</script>、<script type="math/tex">A=\int_0^T f(t)\thinspace \mathrm dt</script>。长度为 <script type="math/tex">T</script> 的移动积分导数为 <script type="math/tex">f(x+T)-f(x)=0</script>，所以每走一个周期，累积量就增加 <script type="math/tex">A</script>。

令 <script type="math/tex">\mu=\frac AT</script>。由 <script type="math/tex">F(x+T)-F(x)=A</script>，可知 <script type="math/tex">F(x)-\mu x</script> 是连续有界的周期函数。除以 <script type="math/tex">x</script> 后，有界部分趋于零，因此

<script type="math/tex; mode=display">\lim_{x\to+\infty}\frac{F(x)}x=\mu.</script>

<script type="math/tex">F</script> 以 <script type="math/tex">T</script> 为周期当且仅当 <script type="math/tex">A=0</script>。例如 <script type="math/tex">|\cos t|</script> 的周期为 <script type="math/tex">\pi</script>，一周期积分为 <script type="math/tex">2</script>，长期平均为 <script type="math/tex">\frac2\pi</script>，累积量会持续增长。

**若周期函数有跳点呢？** 只需有界且局部黎曼可积。将任意整周期积分与 <script type="math/tex">A</script> 的差写成 <script type="math/tex">\int_T^{x+T}f-\int_0^x f</script>，平移后为零，无需求导。例如 <script type="math/tex">t-\lfloor t\rfloor</script> 的长期平均为 <script type="math/tex">\frac12</script>，但在零点附近，左侧平均趋于 <script type="math/tex">1</script>，右侧平均趋于 <script type="math/tex">0</script>。

**练习**　若 <script type="math/tex">f</script> 在每个有限区间 <script type="math/tex">[0,A]</script> 上可积，且 <script type="math/tex">f(x)\to L\in\mathbb R</script>，证明长期平均也趋于 <script type="math/tex">L</script>。反过来是否成立？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

给定 <script type="math/tex">\varepsilon\gt 0</script>，把积分在一个固定的 <script type="math/tex">A</script> 处分开，让尾段满足 <script type="math/tex">|f(t)-L|\lt \varepsilon</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

记 <script type="math/tex">C_A=\int_0^A|f(t)-L|\thinspace \mathrm dt</script>。对 <script type="math/tex">x\gt A</script>，

<script type="math/tex; mode=display">\begin{gathered}\left|\frac1x\int_0^x f(t)\thinspace \mathrm dt-L\right|\\\le\frac{C_A}x+\varepsilon\frac{x-A}x.\end{gathered}</script>

固定段贡献趋于零，尾段贡献不超过任意给定的 <script type="math/tex">\varepsilon</script>。若零点为反常端点，要先验证固定段积分收敛，再用该段积分与 <script type="math/tex">AL</script> 之差的绝对值作常数。

反向不成立。例如 <script type="math/tex">\sin t</script> 的长期平均趋于零，自身却始终振荡。

</details>

同样的分段思路也能检查和式极限。固定区间上的黎曼和收敛，不能直接保证区间随网格一起扩张时误差仍趋于零。[黎曼和与取样误差](/notes/engineering-math-definite-integrals-01/) 中的振荡和给出了两种不同的截断结果。

### 分部积分如何消去边界项

对连续可导的 <script type="math/tex">u,v</script>，把乘积求导公式积分，得到

<script type="math/tex; mode=display">\int_a^b u\thinspace \mathrm dv=[uv]_a^b-\int_a^b v\thinspace \mathrm du.</script>

原函数加常数可使某一个端点的值变成零。若想让两端同时为零，需要原函数在两端本来就相等。对连续 <script type="math/tex">f</script>，令 <script type="math/tex">m=\frac1{b-a}\int_a^b f</script>，构造 <script type="math/tex">F(x)=\int_a^x(f(t)-m)\thinspace \mathrm dt</script>。此时 <script type="math/tex">F(a)=F(b)=0</script>，所以对连续可导的 <script type="math/tex">g</script> 有

<script type="math/tex; mode=display">\int_a^b(f-m)g=-\int_a^b Fg^{\prime}.</script>

若 <script type="math/tex">g</script> 单调，<script type="math/tex">g^{\prime}</script> 不变号，可用加权中值定理。若只有单调性而没有可导条件，改用分部求和。反常积分要先在截断区间上分部，再分别检查边界项和积分的极限。

### 两次分部能否确定未知函数的起点斜率

设 <script type="math/tex">f\in C^2[0,1]</script>，<script type="math/tex">f(0)=0</script>，曲线与 <script type="math/tex">y=2^x</script> 在 <script type="math/tex">(1,2)</script> 相切，且 <script type="math/tex">\int_0^1 f(x)\thinspace \mathrm dx=\frac34</script>。记

<script type="math/tex; mode=display">\begin{gathered}I_1=\int_0^1(x^2+x)f^{\prime\prime}(x)\thinspace \mathrm dx,\\ I_2=\int_0^1(1-x)^2 f^{\prime\prime}(x)\thinspace \mathrm dx.\end{gathered}</script>

求 <script type="math/tex">I_1</script>，将 <script type="math/tex">I_2</script> 表成只含 <script type="math/tex">f^{\prime}(0)</script> 的式子。原条件能否确定差值？若另有 <script type="math/tex">f^{\prime}(0)=0</script> 呢？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

相切给出右端的高度和斜率。把两次导数转到已知权函数上，观察两个权函数在左端的值。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

相切给出 <script type="math/tex">f(1)=2</script>、<script type="math/tex">f^{\prime}(1)=2\ln2</script>。对任意二次权函数 <script type="math/tex">w</script>，连续两次分部得

<script type="math/tex; mode=display">\begin{gathered}\int_0^1 wf^{\prime\prime}=[wf^{\prime}]_0^1-[w^{\prime}f]_0^1\\+\int_0^1 w^{\prime\prime}f.\end{gathered}</script>

这里两个权函数的二阶导数都为 <script type="math/tex">2</script>，最后一项都是 <script type="math/tex">\frac32</script>。代入两端的值，

<script type="math/tex; mode=display">\begin{gathered}I_1=2f^{\prime}(1)-3f(1)+\frac32\\=4\ln2-\frac92,\\ I_2=\frac32-f^{\prime}(0).\end{gathered}</script>

相减得 <script type="math/tex">I_1-I_2=4\ln2-6+f^{\prime}(0)</script>。还需确认起点斜率真的可以改变。

令 <script type="math/tex">h(x)=x(1-x)^2(1-dx)</script>。因子 <script type="math/tex">x</script> 保留起点高度，<script type="math/tex">(1-x)^2</script> 同时保留右端高度与斜率。展开积分得 <script type="math/tex">\int_0^1h=\frac1{12}-\frac d{30}</script>。取 <script type="math/tex">d=\frac52</script>，有

<script type="math/tex; mode=display">\begin{gathered}h(0)=h(1)=h^{\prime}(1)=0,\\ h^{\prime}(0)=1,\quad\int_0^1h=0.\end{gathered}</script>

将任一满足条件的 <script type="math/tex">f</script> 换成 <script type="math/tex">f+ch</script>，已知条件不变，起点斜率却增加 <script type="math/tex">c</script>。所以差值无法唯一确定。若补充 <script type="math/tex">f^{\prime}(0)=0</script>，则差值为 <script type="math/tex">4\ln2-6</script>。

</details>

### 反函数积分与 Young 不等式

设 <script type="math/tex">f</script> 是 <script type="math/tex">[0,+\infty)</script> 到自身的连续严格递增双射，<script type="math/tex">f(0)=0</script>，记 <script type="math/tex">g=f^{-1}</script>。若 <script type="math/tex">f</script> 连续可导，先用 <script type="math/tex">y=f(x)</script> 换元，再分部，得到

<script type="math/tex; mode=display">\begin{gathered}\int_0^{f(a)}g(y)\thinspace \mathrm dy=\int_0^a xf^{\prime}(x)\thinspace \mathrm dx\\=af(a)-\int_0^a f(x)\thinspace \mathrm dx.\end{gathered}</script>

若只知道连续严格递增，也能用横切与纵切看出等式。矩形 <script type="math/tex">[0,a]\times[0,f(a)]</script> 被曲线分成两块，下方按竖条累积，上方按横条累积，面积之和恰为 <script type="math/tex">af(a)</script>。

**练习**　若把第二块的上限从 <script type="math/tex">f(a)</script> 改为任意 <script type="math/tex">b\ge0</script>，证明

<script type="math/tex; mode=display">\int_0^a f(x)\thinspace \mathrm dx+\int_0^b g(y)\thinspace \mathrm dy\ge ab.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

固定 <script type="math/tex">a</script>，把左边减右边记作 <script type="math/tex">D(b)</script>。找到它取最小值的位置。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由基本定理，<script type="math/tex">D^{\prime}(b)=g(b)-a</script>。当 <script type="math/tex">b\lt f(a)</script> 时导数为负，当 <script type="math/tex">b\gt f(a)</script> 时导数为正，故最小值在 <script type="math/tex">b=f(a)</script> 取得。前面的矩形分割给出 <script type="math/tex">D(f(a))=0</script>。若 <script type="math/tex">a=0</script>，最小点就是左端点。

因此等号当且仅当 <script type="math/tex">b=f(a)</script>。取 <script type="math/tex">f(x)=x</script> 检查，差值为 <script type="math/tex">\frac{(a-b)^2}2</script>，正好在 <script type="math/tex">a=b</script> 时为零。

</details>

[上一篇：定积分的性质：中值定理、积分不等式与最佳常数](/notes/engineering-math-definite-integrals-02/) · [下一篇：定积分应用：微元建模、追及问题与梯形误差](/notes/engineering-math-definite-integrals-04/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
