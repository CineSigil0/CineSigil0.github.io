---
title: 反常积分：端点判别、振荡与截断误差
date: 2026-12-31 10:30:01
description: 从两条趋于零的曲线出发，逐端比较幂与对数，区分主值和条件收敛，并估计带奇点的黎曼和误差。
categories: [工科数学分析]
tags: [定积分, 反常积分, 比较判别, 黎曼和]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/improper-area.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

从 <script type="math/tex">1</script> 出发，让积分上限 <script type="math/tex">R</script> 逐渐向右移动。图中的两条曲线都贴近横轴，为什么只有一条曲线下的面积有上限？

![左图比较两个倒幂函数的高度，右图比较相同上限下的累积面积](/images/engineering-math/improper-area.webp)

*图 1　左图读某一点有多高，右图读从起点到这里一共积了多少。蓝线的高度不断降低，累积面积却仍能超过任意给定的数。*

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先积到有限的 <script type="math/tex">R</script>。算一算 <script type="math/tex">R=2</script> 和 <script type="math/tex">R=4</script> 时两块面积各增加了多少。再把区间换到 <script type="math/tex">(0,1]</script> 试试。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

蓝线 <script type="math/tex">\frac1x</script> 给出 <script type="math/tex">\ln R</script>，上限每翻一倍就多出 <script type="math/tex">\ln 2</script>。虚线 <script type="math/tex">\frac1{x^2}</script> 给出 <script type="math/tex">1-\frac1R</script>，前两次翻倍时累计量依次为 <script type="math/tex">\frac12</script>、<script type="math/tex">\frac34</script>，最终趋于 <script type="math/tex">1</script>。

若从 <script type="math/tex">\eta\gt 0</script> 积到 <script type="math/tex">1</script>，两式分别给出 <script type="math/tex">-\ln\eta</script> 和 <script type="math/tex">\frac1\eta-1</script>。当 <script type="math/tex">\eta\to0^+</script> 时两者都发散。判断结果还取决于从哪里逼近。

</details>

## 逐端取极限，区分收敛、主值和振荡

### 先把反常端点换成可计算的端点

设每个避开奇点的有限闭区间上 <script type="math/tex">f</script> 可积。无穷区间上的积分由截断积分的极限定义。

<script type="math/tex; mode=display">\begin{gathered}\int_a^\infty f(x)\thinspace \mathrm dx\\=\lim_{R\to+\infty}\int_a^R f(x)\thinspace \mathrm dx.\end{gathered}</script>

若 <script type="math/tex">b</script> 有限而函数在 <script type="math/tex">b</script> 附近无界，就用左侧的 <script type="math/tex">t</script> 逐步逼近。

<script type="math/tex; mode=display">\int_a^b f(x)\thinspace \mathrm dx=\lim_{t\to b^-}\int_a^t f(x)\thinspace \mathrm dx.</script>

只有极限存在且有限，才说相应的反常积分收敛。内部奇点 <script type="math/tex">c</script> 会产生两次检查，分别从左边和右边靠近 <script type="math/tex">c</script>。两端都有问题时，从内部正常点拆开。整条实轴也要分成两条半轴来算。

若区间内部有原函数 <script type="math/tex">F</script>，先在截断区间上用 <script type="math/tex">F^{\prime}=f</script>，再对端点取极限，这就是广义牛顿—莱布尼茨公式。奇点两侧的原函数可能选了不同常数，必须分别相减。只有中间的单侧极限有限且相等时，中间项才能抵消。

### 对称截断为何会给出一个看似合理的零

考察 <script type="math/tex">\int_{-1}^1\frac{\mathrm dx}x</script>。从原点左右挖掉同样长的一段，剩余积分相加为零。这个零能当作原积分的值吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

在左、右两侧分别挖去长度 <script type="math/tex">a,b</script>，其中 <script type="math/tex">0\lt a,b\lt 1</script>。先让 <script type="math/tex">a=b</script>，再让 <script type="math/tex">a=2b</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

保留两段得到

<script type="math/tex; mode=display">\begin{gathered}\int_{-1}^{-a}\frac{\mathrm dx}x+\int_b^1\frac{\mathrm dx}x\\=\ln a-\ln b=\ln\frac ab.\end{gathered}</script>

两种截法分别得到 <script type="math/tex">0</script> 和 <script type="math/tex">\ln 2</script>。单看左侧，积分趋于负无穷，右侧则趋于正无穷。普通反常积分发散。对称截法算到的零称为柯西主值。

换成 <script type="math/tex">\frac1{\sqrt{|x|}}</script>，右边有 <script type="math/tex">\int_b^1 x^{-\frac12}\thinspace \mathrm dx=2(1-\sqrt b)</script>，左边镜像后同理。两边各自趋于 <script type="math/tex">2</script>，无需约定两段缺口的比例，原积分为 <script type="math/tex">4</script>。

</details>

### 幂函数在零端和无穷端为什么方向相反

| 位置 | 比较积分 | 收敛条件 |
| --- | --- | --- |
| 无穷远 | <script type="math/tex">\int_1^\infty x^{-p}\thinspace \mathrm dx</script> | <script type="math/tex">p\gt 1</script> |
| 零附近 | <script type="math/tex">\int_0^1 x^{-q}\thinspace \mathrm dx</script> | <script type="math/tex">q\lt 1</script> |

当 <script type="math/tex">s\ne1</script> 时，<script type="math/tex">x^{-s}</script> 的一个原函数为 <script type="math/tex">\frac{x^{1-s}}{1-s}</script>。在无穷端，希望 <script type="math/tex">R^{1-s}</script> 趋于零，指数须为负。在零端，希望 <script type="math/tex">\eta^{1-s}</script> 趋于零，指数须为正。临界指数 <script type="math/tex">s=1</script> 产生对数，两端都发散。

在零端还要区分两种情况。<script type="math/tex">q\le0</script> 时可以连续补定义，<script type="math/tex">0\lt q\lt 1</script> 时函数确实无界，面积却有限。

### 用一个已知的积分夹住另一个

若在要检查的端点附近有 <script type="math/tex">0\le f\le g</script>，扩大积分区间时，两者的截断积分都不减。因此 <script type="math/tex">g</script> 的积分若有有限上界，<script type="math/tex">f</script> 的积分也收敛。反过来，若较小者发散，较大者也发散。

若 <script type="math/tex">g\gt 0</script> 且 <script type="math/tex">\frac fg\to A\in(0,\infty)</script>，在足够靠近端点的地方必有

<script type="math/tex; mode=display">\frac A2g\le f\le\frac{3A}2g.</script>

两次比较即可证明同敛散。若极限是零，只能由 <script type="math/tex">g</script> 收敛推出 <script type="math/tex">f</script> 收敛。若极限为正无穷，只能由 <script type="math/tex">g</script> 发散推出 <script type="math/tex">f</script> 发散。改变远离问题端点的一段正常积分，不影响这个端点的判定。

- 在尾部，若 <script type="math/tex">f(x)\sim cx^{-p}</script> 且 <script type="math/tex">c\ne0</script>，绝对收敛条件为 <script type="math/tex">p\gt 1</script>。多项式之商取实际最高非零次，两个近似相等的式子相减时先检查首项是否消失。
- 在 <script type="math/tex">x\to b^-</script> 时，若 <script type="math/tex">f(x)\sim c(b-x)^{-q}</script> 且 <script type="math/tex">c\ne0</script>，收敛条件为 <script type="math/tex">q\lt 1</script>。分母趋零也可能只是可去间断，例如 <script type="math/tex">x^{-2}e^{-\frac1x}\to0</script>，这里 <script type="math/tex">x\to0^+</script>。

**双端练习。** 设 <script type="math/tex">q\gt 0</script>，积分 <script type="math/tex">\int_0^\infty\frac{x^p}{1+x^q}\thinspace \mathrm dx</script> 在什么条件下收敛？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

在 <script type="math/tex">1</script> 处分开。零附近分母趋于 <script type="math/tex">1</script>，无穷远处分母与 <script type="math/tex">x^q</script> 同阶。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

零端与 <script type="math/tex">x^p</script> 比较，需要 <script type="math/tex">p\gt -1</script>。无穷端与 <script type="math/tex">x^{p-q}</script> 比较，需要 <script type="math/tex">p-q\lt -1</script>。取交集得 <script type="math/tex">-1\lt p\lt q-1</script>。两个等号都会带来对数发散。

</details>

### 振荡如何帮助积分收敛

设 <script type="math/tex">F(R)=\int_a^R f(x)\thinspace \mathrm dx</script> 满足 <script type="math/tex">|F(R)|\le M</script>，且 <script type="math/tex">g</script> 单调趋于零。对 <script type="math/tex">a\le u\lt v</script>，将积分第二中值定理用于非负递减的 <script type="math/tex">g</script> 或 <script type="math/tex">-g</script>，存在 <script type="math/tex">\xi\in[u,v]</script> 使得

<script type="math/tex; mode=display">\begin{gathered}\left|\int_u^v f(x)g(x)\thinspace \mathrm dx\right|\\=|g(u)|\thinspace |F(\xi)-F(u)|\\\le2M|g(u)|.\end{gathered}</script>

右边随 <script type="math/tex">u</script> 增大趋于零，与 <script type="math/tex">v</script> 的取值无关。按柯西准则，<script type="math/tex">\int_a^\infty fg</script> 收敛。这就是 Dirichlet 判别法。权重有跳点也可使用。若 <script type="math/tex">g</script> 连续可微，还可以用分部积分和 <script type="math/tex">\int_u^v|g^{\prime}|\le|g(u)|</script> 得到同样的控制。

**正弦积分。** 当 <script type="math/tex">p\gt 0</script> 时，<script type="math/tex">\int_1^\infty\frac{\sin x}{x^p}\thinspace \mathrm dx</script> 何时绝对收敛？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

原函数 <script type="math/tex">-\cos x</script> 有界。考察绝对值时，每个半周期只取中间一段，避开两端的零点。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

权重 <script type="math/tex">x^{-p}</script> 单调趋零，原积分收敛。若 <script type="math/tex">p\gt 1</script>，用 <script type="math/tex">x^{-p}</script> 控制绝对值即可。

对 <script type="math/tex">k\ge1</script>，从 <script type="math/tex">k\pi+\frac\pi6</script> 到 <script type="math/tex">k\pi+\frac{5\pi}6</script>，有 <script type="math/tex">|\sin x|\ge\frac12</script>。该段长 <script type="math/tex">\frac{2\pi}3</script>，故

<script type="math/tex; mode=display">\begin{gathered}\int_{k\pi}^{(k+1)\pi}\frac{|\sin x|}{x^p}\thinspace \mathrm dx\\\ge\frac{\pi}{3[(k+1)\pi]^p}.\end{gathered}</script>

当 <script type="math/tex">0\lt p\le1</script> 时，这些下界构成发散的正项级数。原积分依靠正负相消而收敛，属于条件收敛。

</details>

### 走完整段以后，还要看最后半段

<script type="math/tex">\int_0^{2k\pi}\sin x\thinspace \mathrm dx=0</script>，但若停在 <script type="math/tex">(2k+1)\pi</script>，结果总为 <script type="math/tex">2</script>。只取整周期上限，不能证明普通反常积分收敛。

试判断 <script type="math/tex">\int_0^\infty(-1)^{\lfloor x^2\rfloor}\thinspace \mathrm dx</script>。这里 <script type="math/tex">\lfloor u\rfloor</script> 表示不超过 <script type="math/tex">u</script> 的最大整数。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先找 <script type="math/tex">1,\sqrt2,\sqrt3,2</script> 这几个变号点。到第 <script type="math/tex">k</script> 段中间就停下来，尚未积完的面积有多大？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

从 <script type="math/tex">\sqrt k</script> 到 <script type="math/tex">\sqrt{k+1}</script>，函数几乎处处等于 <script type="math/tex">(-1)^k</script>。区间长度为

<script type="math/tex; mode=display">\begin{gathered}\ell_k=\sqrt{k+1}-\sqrt k\\=\frac1{\sqrt{k+1}+\sqrt k}.\end{gathered}</script>

长度递减到零，整段面积交替相加收敛。最后一段的余量绝对值至多为 <script type="math/tex">\ell_k</script>，故任意截断都趋于同一极限。取绝对值后高度恒为 <script type="math/tex">1</script>，所以只条件收敛。

</details>

### 峰值越来越高，每个周期的面积却可能越来越小

对实数 <script type="math/tex">\alpha</script>，判断下式的收敛条件。

<script type="math/tex; mode=display">\int_0^\infty\frac{x}{\cos^2x+x^\alpha\sin^2x}\thinspace \mathrm dx.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

在第 <script type="math/tex">k</script> 个区间 <script type="math/tex">[k\pi,(k+1)\pi]</script>，<script type="math/tex">k\ge1</script>，用 <script type="math/tex">k</script> 的固定倍数控制 <script type="math/tex">x</script>。把一个周期对折以后再令 <script type="math/tex">u=\tan t</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

靠近零时 <script type="math/tex">\cos^2x\ge\frac12</script>，所以原式的被积函数最多为 <script type="math/tex">2x</script>。在第 <script type="math/tex">k</script> 个区间，<script type="math/tex">\pi\le\frac xk\le2\pi</script>，因此 <script type="math/tex">x^\alpha</script> 与 <script type="math/tex">k^\alpha</script> 的比值有与 <script type="math/tex">k</script> 无关的正常数上下界。

每段积分由下式的固定正倍数上下夹住。

<script type="math/tex; mode=display">\begin{gathered}k\int_0^\pi\frac{\mathrm dt}{\cos^2t+k^\alpha\sin^2t}\\=2k\int_0^\infty\frac{\mathrm du}{1+k^\alpha u^2}\\=\pi k^{1-\frac\alpha2}.\end{gathered}</script>

按正项级数判别，需 <script type="math/tex">1-\frac\alpha2\lt -1</script>，即 <script type="math/tex">\alpha\gt 4</script>。只比较峰顶高度会漏掉峰宽的影响。

</details>

### 倒数换元如何交换两个端点

先取 <script type="math/tex">0\lt \varepsilon\lt R</script>，在有限区间令 <script type="math/tex">x=\frac1t</script>。调换上下限后有

<script type="math/tex; mode=display">\int_\varepsilon^R f(x)\thinspace \mathrm dx=\int_{\frac1R}^{\frac1\varepsilon}\frac{f(\frac1t)}{t^2}\thinspace \mathrm dt.</script>

原来的零端变成无穷端，原来的无穷端变成零端。两端仍需独立取极限。比如 <script type="math/tex">\frac1x</script> 换元后形式不变，但它在两端都发散，无法从形式对称推出有限积分值。

**配对求值。** 求 <script type="math/tex">I=\int_0^\infty\frac{\mathrm dx}{1+x^4}</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把换元前后的两个式子相加，再将分子分母同除以 <script type="math/tex">x^2</script>。观察 <script type="math/tex">x-\frac1x</script> 的导数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

被积函数在零附近有界，尾部按 <script type="math/tex">x^{-4}</script> 衰减。换元后分子变成 <script type="math/tex">x^2</script>，尾部按 <script type="math/tex">x^{-2}</script> 衰减，两式均可积。取平均有

<script type="math/tex; mode=display">\begin{gathered}2I\\=\int_0^\infty\frac{1+x^{-2}}{(x-x^{-1})^2+2}\thinspace \mathrm dx.\end{gathered}</script>

令 <script type="math/tex">u=x-x^{-1}</script>，它从负无穷严格递增到正无穷，得到

<script type="math/tex; mode=display">\begin{gathered}I=\frac12\int_{-\infty}^\infty\frac{\mathrm du}{u^2+2}\\=\frac{\pi}{2\sqrt2}.\end{gathered}</script>

另一个可单独使用的结论是 <script type="math/tex">\frac{1-x^2}{2(1+x^4)}</script> 在两端可积，倒数换元后连同微分恰好变号，所以从零到无穷的积分为零。若只把 <script type="math/tex">x</script> 换成倒数而漏掉 <script type="math/tex">t^{-2}</script>，这种配对就失效了。

</details>

## 临界对数、双端奇性与黎曼和误差

### 先查实数定义域，再找临界幂

当 <script type="math/tex">a\gt 1</script> 时，令 <script type="math/tex">t=\ln x</script>，微分 <script type="math/tex">\frac{\mathrm dx}x</script> 恰好变为 <script type="math/tex">\mathrm dt</script>，因而

<script type="math/tex; mode=display">\int_a^\infty\frac{\mathrm dx}{x(\ln x)^p}=\int_{\ln a}^\infty t^{-p}\thinspace \mathrm dt.</script>

收敛恰需 <script type="math/tex">p\gt 1</script>。若第一层对数的幂也等于 <script type="math/tex">1</script>，还带有 <script type="math/tex">\ln\ln x</script> 的幂，可从 <script type="math/tex">e^e</script> 开始再做一次对数换元。

靠近零时，令 <script type="math/tex">x=e^{-u}</script>，调转上下限后，<script type="math/tex">x^{-a}|\ln x|^p\thinspace \mathrm dx</script> 对应 <script type="math/tex">e^{(a-1)u}u^p\thinspace \mathrm du</script>。当 <script type="math/tex">a\lt 1</script> 时指数衰减，当 <script type="math/tex">a\gt 1</script> 时指数增长。只有在 <script type="math/tex">a=1</script> 时才需要 <script type="math/tex">p\lt -1</script>。

**三个位置分别检查。** 若 <script type="math/tex">p,q\gt 0</script> 可取任意实数，<script type="math/tex">\frac{(\ln x)^p}{(x-1)^q}</script> 在 <script type="math/tex">0\lt x\lt 1</script> 未必有实数意义。改为讨论

<script type="math/tex; mode=display">\int_0^\infty\frac{|\ln x|^p}{|x-1|^q}\thinspace \mathrm dx.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

除了零和无穷，还要检查 <script type="math/tex">1</script> 的左右两侧。分别使用 <script type="math/tex">x=e^{-t}</script>、<script type="math/tex">\ln x\sim x-1</script> 和 <script type="math/tex">x=e^t</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

零端换元后与 <script type="math/tex">t^p e^{-t}</script> 同阶，总可积。靠近 <script type="math/tex">1</script> 时与 <script type="math/tex">|x-1|^{p-q}</script> 同阶，左右两侧都需要 <script type="math/tex">q\lt p+1</script>。无穷端则与 <script type="math/tex">t^p e^{-(q-1)t}</script> 同阶，需要 <script type="math/tex">q\gt 1</script>。

三处取交集得 <script type="math/tex">1\lt q\lt p+1</script>。若原幂在各段上确实有实数意义且定号，同样的分段比较也适用。

</details>

### 例 06-19　零端的幂与对数

设 <script type="math/tex">p,q\in\mathbb R</script>，讨论下式的敛散性，并计算 <script type="math/tex">p=1,q=3</script> 时的值。

<script type="math/tex; mode=display">\int_0^{e^{-1}}\frac{\mathrm dx}{x^p(-\ln x)^q}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

写出 <script type="math/tex">t=-\ln x</script> 的上下限。微分中的指数因子会使 <script type="math/tex">p</script> 减去 <script type="math/tex">1</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">\mathrm dx=-e^{-t}\thinspace \mathrm dt</script> 得到 <script type="math/tex">\int_1^\infty e^{(p-1)t}t^{-q}\thinspace \mathrm dt</script>。当 <script type="math/tex">p\lt 1</script> 时指数衰减快于任意幂的增长。当 <script type="math/tex">p\gt 1</script> 时被积函数最终大于 <script type="math/tex">1</script>。当 <script type="math/tex">p=1</script> 时只剩幂积分。

因此 <script type="math/tex">p\lt 1</script> 或者 <script type="math/tex">p=1</script> 且 <script type="math/tex">q\gt 1</script> 时收敛，其余情形发散。指定参数给出 <script type="math/tex">\int_1^\infty t^{-3}\thinspace \mathrm dt=\frac12</script>。

</details>

### 例 06-20　两个对数相减后的严格界

对 <script type="math/tex">q\in\mathbb R</script>，判断 <script type="math/tex">I(q)</script> 何时收敛，并证明 <script type="math/tex">\frac12\lt I(2)\lt 1</script>。

<script type="math/tex; mode=display">\begin{gathered}I(q)\\=\int_e^\infty\frac{\ln(1+x)-\ln x}{(\ln x)^q}\thinspace \mathrm dx.\end{gathered}</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把分子合成 <script type="math/tex">\ln(1+u)</script>，其中 <script type="math/tex">u=\frac1x</script>。把对数写成积分就能看出上下界。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当 <script type="math/tex">0\lt u\le\frac1e</script> 时，<script type="math/tex">\ln(1+u)=\int_0^u\frac{\mathrm dt}{1+t}</script>，故 <script type="math/tex">\frac u2\lt \ln(1+u)\lt u</script>。代回去，原积分被下式的一半与它本身夹住。

<script type="math/tex; mode=display">\int_e^\infty\frac{\mathrm dx}{x(\ln x)^q}=\int_1^\infty t^{-q}\thinspace \mathrm dt.</script>

因此恰在 <script type="math/tex">q\gt 1</script> 时收敛。取 <script type="math/tex">q=2</script>，比较积分为 <script type="math/tex">1</script>。仅在固定区间 <script type="math/tex">[e,e+1]</script> 上，两个差就各有一块正面积，以后增加的差都非负，所以取极限后仍有 <script type="math/tex">\frac12\lt I(2)\lt 1</script>。

</details>

### 例 06-21　同一个对数在两端扮演不同角色

设 <script type="math/tex">p,q\in\mathbb R</script>。讨论积分的收敛条件，并求 <script type="math/tex">p=q=0</script> 时的值。

<script type="math/tex; mode=display">\int_0^1\frac{\ln^2(1-x)}{x^p(1-x)^q}\thinspace \mathrm dx.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

在零附近看分子的消失阶数。在 <script type="math/tex">1</script> 附近用 <script type="math/tex">t=-\ln(1-x)</script> 把发散的对数移到无穷端。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

零端有 <script type="math/tex">\ln(1-x)\sim-x</script>，故与 <script type="math/tex">x^{2-p}</script> 比较，需要 <script type="math/tex">p\lt 3</script>。右端 <script type="math/tex">x^{-p}\to1</script>，换元后与 <script type="math/tex">t^2 e^{(q-1)t}</script> 比较，需要 <script type="math/tex">q\lt 1</script>。两个条件缺一不可。

当 <script type="math/tex">p=q=0</script> 时，同一换元给出 <script type="math/tex">\int_0^\infty t^2e^{-t}\thinspace \mathrm dt</script>。先积分到 <script type="math/tex">R</script>，分部两次得 <script type="math/tex">2-(R^2+2R+2)e^{-R}</script>，极限为 <script type="math/tex">2</script>。

</details>

这一做法也解释了指数分布的矩。对非负整数 <script type="math/tex">m</script>，先验证零端有界且尾部有指数衰减，再分部积分，每次降一次幂，最终得到 <script type="math/tex">\int_0^\infty x^m e^{-x}\thinspace \mathrm dx=m!</script>。正态密度的归一化也要先确认高斯积分收敛，才能讨论总概率。

### 例 06-22　求发散速度时保留负号

对 <script type="math/tex">p\in\mathbb R</script>，讨论 <script type="math/tex">\int_0^{\frac12}\frac{(1-\cos x)\ln x}{x^p}\thinspace \mathrm dx</script> 的敛散性。取 <script type="math/tex">p=3</script>，记从 <script type="math/tex">\varepsilon</script> 积到 <script type="math/tex">\frac12</script> 的结果为 <script type="math/tex">J(\varepsilon)</script>，求

<script type="math/tex; mode=display">\lim_{\varepsilon\to0^+}\frac{J(\varepsilon)}{(\ln\varepsilon)^2}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先取 <script type="math/tex">1-\cos x</script> 的二次项，再用四次余项检查误差的绝对可积性。注意减去下限值的符号。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">1-\cos x\sim\frac{x^2}2</script> 且 <script type="math/tex">\ln x\lt 0</script>，对绝对值取 <script type="math/tex">t=-\ln x</script>，只需在尾部比较 <script type="math/tex">te^{(p-3)t}</script>，故恰在 <script type="math/tex">p\lt 3</script> 时收敛。

当 <script type="math/tex">p=3</script> 时，有

<script type="math/tex; mode=display">\begin{gathered}\frac{(1-\cos x)\ln x}{x^3}\\=\frac{\ln x}{2x}+O(x|\ln x|).\end{gathered}</script>

余项绝对可积，主项的原函数是 <script type="math/tex">\frac14(\ln x)^2</script>。扣去下限值得到 <script type="math/tex">J(\varepsilon)=-\frac14(\ln\varepsilon)^2+O(1)</script>，所求极限为 <script type="math/tex">-\frac14</script>。

用洛必达法则复核，导数之比为 <script type="math/tex">-\frac{1-\cos\varepsilon}{2\varepsilon^2}\to-\frac14</script>。

</details>

### 例 06-23　消去一次项后对数能否救回收敛性

设 <script type="math/tex">p\in\mathbb R</script>。判定下式何时收敛，并指出 <script type="math/tex">p=3</script> 时问题出在哪一端。

<script type="math/tex; mode=display">\int_0^1\frac{x-\ln(1+x)}{x^p(1-\ln x)}\thinspace \mathrm dx.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分子的两个一次项相消，找到第一个不为零的项。临界时看对数的幂是否严格超过 <script type="math/tex">1</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

右端连续。零端 <script type="math/tex">x-\ln(1+x)\sim\frac12 x^2</script>，只需比较 <script type="math/tex">\frac{x^{2-p}}{1-\ln x}</script>。令 <script type="math/tex">t=-\ln x</script>，得到尾部模型

<script type="math/tex; mode=display">\int^\infty\frac{e^{(p-3)t}}{1+t}\thinspace \mathrm dt.</script>

若 <script type="math/tex">p\lt 3</script>，指数衰减使积分收敛。若 <script type="math/tex">p\gt 3</script>，被积函数最终超过 <script type="math/tex">1</script>。若 <script type="math/tex">p=3</script>，模型给出对数发散，对应原积分的零端。

</details>

### 例 06-06　首格无界的右端和

令 <script type="math/tex">f(x)=\frac{1+x}{\sqrt x}</script>，记

<script type="math/tex; mode=display">\begin{gathered}J=\int_0^1 f(x)\thinspace \mathrm dx,\\ S_n=\frac1n\sum_{k=1}^nf\left(\frac kn\right).\end{gathered}</script>

求 <script type="math/tex">J</script> 和 <script type="math/tex">S_n</script> 的极限，并证明 <script type="math/tex">S_n-J=O(n^{-\frac12})</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

拆成递减的 <script type="math/tex">\frac1{\sqrt x}</script> 和递增的 <script type="math/tex">\sqrt x</script>。第一项在零处没有有限的左端高度，先把第一格单独算掉。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

两项积分分别为 <script type="math/tex">2</script> 和 <script type="math/tex">\frac23</script>，故 <script type="math/tex">J=\frac83</script>。对第一项，首格实际积分为 <script type="math/tex">\frac2{\sqrt n}</script>，右端矩形面积为 <script type="math/tex">\frac1{\sqrt n}</script>，少算了 <script type="math/tex">\frac1{\sqrt n}</script>。

从第二格起，用各格左、右矩形之差控制误差。相邻格的公共高度抵消，只剩 <script type="math/tex">\frac1n(\sqrt n-1)</script>，所以第一项总误差至多为 <script type="math/tex">\frac2{\sqrt n}</script>。

对 <script type="math/tex">\sqrt x</script>，整个区间左右和之差为 <script type="math/tex">\frac1n</script>，于是

<script type="math/tex; mode=display">|S_n-J|\le\frac2{\sqrt n}+\frac1n.</script>

这就给出了所需误差阶，并且 <script type="math/tex">S_n\to\frac83</script>。

</details>

### 双端综合题　一个参数要通过两次检查

求 <script type="math/tex">\int_0^\infty\frac{\mathrm dx}{x^p(1+x)}</script> 的收敛范围，并计算 <script type="math/tex">p=\frac12</script> 时的积分。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

在 <script type="math/tex">1</script> 处分开。左边用 <script type="math/tex">1</script> 和 <script type="math/tex">2</script> 夹住 <script type="math/tex">1+x</script>，右边用 <script type="math/tex">x</script> 和 <script type="math/tex">2x</script> 夹住它。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在 <script type="math/tex">0\lt x\le1</script> 上，

<script type="math/tex; mode=display">\frac1{2x^p}\le\frac1{x^p(1+x)}\le\frac1{x^p}.</script>

所以零端要求 <script type="math/tex">p\lt 1</script>。在 <script type="math/tex">x\ge1</script> 上，

<script type="math/tex; mode=display">\begin{gathered}\frac1{2x^{p+1}}\le\frac1{x^p(1+x)},\\\frac1{x^p(1+x)}\le\frac1{x^{p+1}}.\end{gathered}</script>

所以无穷端要求 <script type="math/tex">p\gt 0</script>。交集是 <script type="math/tex">0\lt p\lt 1</script>。当 <script type="math/tex">p=\frac12</script> 时，先在有限截断区间令 <script type="math/tex">x=t^2</script>，再独立取两端极限，得到

<script type="math/tex; mode=display">2\int_0^\infty\frac{\mathrm dt}{1+t^2}=\pi.</script>

</details>

### 例 06-08　从双端反常积分到不断扩大的求和区间

取 <script type="math/tex">g(x)=\frac1{\sqrt x(1+x)}</script>。先判断 <script type="math/tex">J=\int_0^\infty g(x)\thinspace \mathrm dx</script> 是否收敛并求值，再求下列和式的极限。

<script type="math/tex; mode=display">S_n=\frac1n\sum_{k=1}^{n^2}g\left(\frac kn\right).</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

最后一个采样点是 <script type="math/tex">n</script>。把每个矩形分别放在采样点的左边和右边，看哪一种能盖住曲线下的面积。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

零端同阶于 <script type="math/tex">x^{-\frac12}</script>，无穷端同阶于 <script type="math/tex">x^{-\frac32}</script>，两端都收敛。由上题的平方换元，<script type="math/tex">J=\pi</script>。

函数 <script type="math/tex">g</script> 递减。宽度 <script type="math/tex">\frac1n</script> 的矩形放在采样点右边时高于曲线，放在左边时低于曲线。逐格相加得到

<script type="math/tex; mode=display">\begin{gathered}\int_{\frac1n}^{n+\frac1n}g(x)\thinspace \mathrm dx\le S_n,\\ S_n\le\int_0^n g(x)\thinspace \mathrm dx.\end{gathered}</script>

漏掉的第一段与无穷尾部的积分都趋零，因此两边都趋于 <script type="math/tex">\pi</script>，夹逼得 <script type="math/tex">S_n\to\pi</script>。

</details>

### 例 06-10　左端和的一阶误差来自哪里

设 <script type="math/tex">g(x)=(1+x)^{-3}</script>，取左端和

<script type="math/tex; mode=display">S_n=\frac1n\sum_{k=0}^{n^2-1}g\left(\frac kn\right).</script>

求 <script type="math/tex">S_n</script> 与 <script type="math/tex">n(S_n-\frac12)</script> 在 <script type="math/tex">n\to\infty</script> 时的极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

将左端和写成左右和的平均值，加上两者之差的一半。平均值是梯形和。估计梯形误差时，每格单独取二阶导数的最大值。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

记 <script type="math/tex">h=\frac1n</script>，右端和为 <script type="math/tex">R_n</script>，梯形和为 <script type="math/tex">T_n</script>。直接积分得到

<script type="math/tex; mode=display">\begin{gathered}\int_0^n g(x)\thinspace \mathrm dx\\=\frac{1-(1+n)^{-2}}2.\end{gathered}</script>

尾积分为 <script type="math/tex">O(n^{-2})</script>。左右和相减只剩首尾，所以

<script type="math/tex; mode=display">\begin{gathered}S_n-R_n=h[g(0)-g(n)],\\S_n=T_n+\frac h2[g(0)-g(n)].\end{gathered}</script>

每格梯形误差至多为 <script type="math/tex">\frac{h^3}{12}\sup|g^{\prime\prime}|</script>。这里 <script type="math/tex">g^{\prime\prime}(x)=12(1+x)^{-5}</script> 递减。若所有格都用 <script type="math/tex">12</script>，只能得到一阶估计。改用每格左端值，除第一格外，每个左端矩形都能被前一格的积分控制。

<script type="math/tex; mode=display">\begin{gathered}h\sum_{k=0}^{n^2-1}g^{\prime\prime}(kh)\\\le h g^{\prime\prime}(0)+\int_0^n g^{\prime\prime}(x)\thinspace \mathrm dx\\\le12h+3.\end{gathered}</script>

单格误差中的 <script type="math/tex">h^3</script> 拿出一个 <script type="math/tex">h</script> 参与求和，留下 <script type="math/tex">h^2</script>，从而梯形误差为 <script type="math/tex">O(n^{-2})</script>。代回得到

<script type="math/tex; mode=display">\begin{gathered}S_n-\frac12\\=\frac{g(0)-g(n)}{2n}+O(n^{-2}).\end{gathered}</script>

因此 <script type="math/tex">S_n\to\frac12</script>。再乘 <script type="math/tex">n</script>，尾积分与梯形误差都趋零，只剩首尾高度差的一半，第二个极限也是 <script type="math/tex">\frac12</script>。

</details>

[上一篇：旋转体与曲面：截面、壳层和形心的选择](/notes/engineering-math-definite-integrals-05/) · [下一篇：定积分自测：黎曼和误差、反常积分与几何建模](/notes/engineering-math-definite-integrals-07/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
