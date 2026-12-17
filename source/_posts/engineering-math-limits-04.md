---
title: 极限运算与复合函数：分母下界、去心条件与幂指型
date: 2026-12-16 10:31:00
description: 从三种趋于零的输入出发，检查商的分母和复合函数的去心条件，用左右极限、对数与差商处理易错题。
categories: [工科数学分析]
tags: [极限与连续, 复合函数, 幂指函数, 差商]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/limit-composition-center.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 四则运算的条件与单侧极限

设一个函数在 <script type="math/tex">0</script> 处取 <script type="math/tex">7</script>，在其他地方都取 <script type="math/tex">1</script>。当 <script type="math/tex">x\to0</script> 时，分别把 <script type="math/tex">x</script>、<script type="math/tex">x^2</script> 和常数 <script type="math/tex">0</script> 交给它。三种输入都趋于零，输出也会趋于同一个数吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

去掉 <script type="math/tex">x=0</script> 后，再看哪一种输入仍然能取到 <script type="math/tex">0</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

只要 <script type="math/tex">x\ne0</script>，前两种输入都非零，输出恒为 <script type="math/tex">1</script>。第三种输入每次都是零，输出恒为 <script type="math/tex">7</script>。外层在零点附近的表现与它在零点的取值，要分开检查。

</details>

做极限运算时，先看自变量向哪里靠近、定义域中能从哪些方向靠近。再判断代入后得到的是确定的数值还是未定式。最后核对所用法则需要的条件。下面先从最容易漏掉条件的除法入手。

### 为什么商的分母要有非零极限

设在同一个趋近过程中，<script type="math/tex">u\to a</script>、<script type="math/tex">v\to b</script> 都是有限极限。把两个量写成目标值与误差的和，<script type="math/tex">u=a+\alpha</script>、<script type="math/tex">v=b+\beta</script>，其中 <script type="math/tex">\alpha,\beta\to0</script>。

做加减法时，结果与 <script type="math/tex">a\pm b</script> 的差恰为 <script type="math/tex">\alpha\pm\beta</script>，所以 <script type="math/tex">u\pm v\to a\pm b</script>。展开乘积则有

<script type="math/tex; mode=display">uv-ab=a\beta+b\alpha+\alpha\beta.</script>

右边前两项是常数乘无穷小。最后一项里，<script type="math/tex">\beta</script> 收敛因而局部有界，乘以趋于零的 <script type="math/tex">\alpha</script> 仍趋于零。所以 <script type="math/tex">uv\to ab</script>。

做除法时设 <script type="math/tex">b\ne0</script>，先把误差通分。

<script type="math/tex; mode=display">\dfrac uv-\dfrac ab=\dfrac{b\alpha-a\beta}{b(b+\beta)}.</script>

分子趋于零。由 <script type="math/tex">|\beta|\lt \dfrac{|b|}2</script> 可知，最终 <script type="math/tex">|b+\beta|\gt \dfrac{|b|}2</script>，整个分母的绝对值就大于 <script type="math/tex">\dfrac{|b|^2}2</script>。因此商的误差趋于零，<script type="math/tex">\dfrac uv\to\dfrac ab</script>。

如果只知道每次除法都能做，结果可能完全不同。让 <script type="math/tex">x\to0</script>，以下三个式子的分子、分母都趋于零。

| 原式 | 当 <script type="math/tex">x\ne0</script> 时 | 极限 |
| --- | --- | --- |
| <script type="math/tex">\dfrac{x^2}x</script> | <script type="math/tex">x</script> | <script type="math/tex">0</script> |
| <script type="math/tex">\dfrac xx</script> | <script type="math/tex">1</script> | <script type="math/tex">1</script> |
| <script type="math/tex">\dfrac x{x^2}</script> | <script type="math/tex">\dfrac1x</script> | 两侧异号 |

所以 <script type="math/tex">\dfrac00</script> 只说明不能直接套商法则。多项式可以由有限次加法和乘法得到，故在每个实数点连续。有理式在分母非零时可以直接代入，若分母也趋于零，就要先检查能否[约分或有理化](/notes/engineering-math-limits-01/)。

### 最高次项为什么决定无穷远的表现

考虑两个多项式，<script type="math/tex">P(x)=a_0x^n+\cdots+a_n</script>，<script type="math/tex">Q(x)=b_0x^m+\cdots+b_m</script>，其中 <script type="math/tex">a_0,b_0</script> 都非零。在 <script type="math/tex">x\ne0</script> 时分别提出最高次幂，可写成

<script type="math/tex; mode=display">\dfrac{P(x)}{Q(x)}=x^{n-m}\dfrac{A(x)}{B(x)}.</script>

这里 <script type="math/tex">A(x)=a_0+\dfrac{a_1}x+\cdots+\dfrac{a_n}{x^n}</script>，<script type="math/tex">B(x)=b_0+\dfrac{b_1}x+\cdots+\dfrac{b_m}{x^m}</script>。当 <script type="math/tex">|x|\to+\infty</script>，所有含倒数的项都趋于零，故 <script type="math/tex">\dfrac{A(x)}{B(x)}\to\dfrac{a_0}{b_0}</script>。剩下的任务是判断 <script type="math/tex">x^{n-m}</script>。

- **次数相同**　极限为 <script type="math/tex">\dfrac{a_0}{b_0}</script>。
- **分子次数较低**　负次幂趋于零，整个商趋于零。
- **分子次数较高**　在正无穷远，方向由首项系数之比决定。在负无穷远，还要检查 <script type="math/tex">n-m</script> 的奇偶性。次数差为奇数时，方向反转。

例如 <script type="math/tex">\dfrac{2x^3-1}{x^2+1}</script> 的首项之比是 <script type="math/tex">2x</script>。向右走趋于正无穷，向左走趋于负无穷。若出现 <script type="math/tex">\sqrt{x^2}</script>，也应先写成 <script type="math/tex">|x|</script>，再按方向去掉绝对值。

### 取整、绝对值与反三角函数的分界点

当 <script type="math/tex">x\to1^-</script> 时，<script type="math/tex">\dfrac1x</script> 从大于 <script type="math/tex">1</script> 的一侧靠近 <script type="math/tex">1</script>，所以 <script type="math/tex">\lfloor\dfrac1x\rfloor</script> 最终等于 <script type="math/tex">1</script>。当 <script type="math/tex">x\to1^+</script> 时，倒数略小于 <script type="math/tex">1</script>，取整结果是零。倒数交换了靠近的方向。

若改求 <script type="math/tex">\lim\limits_{x\to0}x\lfloor\dfrac1x\rfloor</script>，取整会发生无穷多次跳跃。用分数部分 <script type="math/tex">\lbrace t\rbrace=t-\lfloor t\rfloor</script> 改写，得到

<script type="math/tex; mode=display">x\left\lfloor\dfrac1x\right\rfloor=1-x\left\lbrace\dfrac1x\right\rbrace.</script>

因为 <script type="math/tex">0\le\lbrace t\rbrace\lt 1</script>，与 <script type="math/tex">1</script> 的误差至多为 <script type="math/tex">|x|</script>，所以极限为 <script type="math/tex">1</script>。这个估计同时适用于左右两侧。

类似地，遇到 <script type="math/tex">\arcsin(\sin u)</script>，先把角折回主值区间 <script type="math/tex">[-\dfrac\pi2,\dfrac\pi2]</script>。例如 <script type="math/tex">u=\dfrac{5\pi}6</script> 时，结果是 <script type="math/tex">\dfrac\pi6</script>。直接消去两个函数会把角放到主值区间之外。

### 练习　两个跳跃能否刚好抵消

当 <script type="math/tex">x\to0</script> 时，求下面两项之和的极限。

<script type="math/tex; mode=display">\dfrac{2+e^{\frac1x}}{1+e^{\frac4x}}+\dfrac{\sin x}{|x|}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

左侧的指数项趋于零。右侧将第一个分式的分子、分母同除以 <script type="math/tex">e^{\frac4x}</script>。第二项可拆成 <script type="math/tex">\dfrac{\sin x}x</script> 与 <script type="math/tex">\dfrac x{|x|}</script> 的乘积。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

右侧同除后，第一项变成 <script type="math/tex">\dfrac{2e^{-\frac4x}+e^{-\frac3x}}{e^{-\frac4x}+1}</script>，趋于零。左侧原式第一项趋于 <script type="math/tex">2</script>。由弧度制下的基本极限 <script type="math/tex">\dfrac{\sin x}x\to1</script>，第二项的方向只取决于 <script type="math/tex">x</script> 的符号。同一方向的两项相加，左右都得到 <script type="math/tex">1</script>。

</details>

| 观察对象 | <script type="math/tex">x\to0^-</script> | <script type="math/tex">x\to0^+</script> |
| --- | --- | --- |
| 指数分式 | <script type="math/tex">2</script> | <script type="math/tex">0</script> |
| 正弦分式 | <script type="math/tex">-1</script> | <script type="math/tex">1</script> |
| 两项之和 | <script type="math/tex">1</script> | <script type="math/tex">1</script> |

两项分别都没有双侧极限，和却有双侧极限。若把第一项分子里的常数 <script type="math/tex">2</script> 换成 <script type="math/tex">3</script>，左侧的和变为 <script type="math/tex">2</script>，右侧仍为 <script type="math/tex">1</script>，此时就无法抵消了。

## 复合函数的去心条件、反函数与幂指极限

### 外层极限究竟控制了哪些输入

把计算过程写成 <script type="math/tex">x\mapsto u=\varphi(x)\mapsto f(u)</script>。复合函数的定义域由两个要求共同决定。

<script type="math/tex; mode=display">\begin{gathered}x\in\operatorname{Dom}\varphi,\\ \varphi(x)\in\operatorname{Dom}f.\end{gathered}</script>

设 <script type="math/tex">x\to x_0</script> 时 <script type="math/tex">\varphi(x)\to u_0</script>，又有 <script type="math/tex">\lim\limits_{u\to u_0}f(u)=A</script>。假设复合函数在所考虑的去心邻域内有定义。要由此推出 <script type="math/tex">f(\varphi(x))\to A</script>，一个充分条件是内层最终避开 <script type="math/tex">u_0</script>。

**先看外层。** 给定 <script type="math/tex">\varepsilon\gt 0</script>，由外层极限选 <script type="math/tex">\eta\gt 0</script>。只要 <script type="math/tex">0\lt |u-u_0|\lt \eta</script>，就有 <script type="math/tex">|f(u)-A|\lt \varepsilon</script>。

**再看内层。** 对这个 <script type="math/tex">\eta</script>，由内层极限找到 <script type="math/tex">\delta\gt 0</script>，使得当 <script type="math/tex">0\lt |x-x_0|\lt \delta</script> 时，有 <script type="math/tex">|\varphi(x)-u_0|\lt \eta</script>。这一步只给出了距离的上界。

**补齐严格下界。** 若内层最终避开 <script type="math/tex">u_0</script>，把 <script type="math/tex">\delta</script> 缩小到这个条件也成立的范围，就可代入外层的去心条件。若外层在 <script type="math/tex">u_0</script> 连续，则 <script type="math/tex">f(u_0)=A</script>，碰到中心时误差恰为零，这时也能直接得出结论。

回到开头的例子。若让内层在有理点取零，在无理点取 <script type="math/tex">x</script>，它的绝对值始终不超过 <script type="math/tex">|x|</script>，仍趋于零。任意小的去心邻域里都有有理点和无理点，复合输出分别是 <script type="math/tex">7</script> 和 <script type="math/tex">1</script>，所以极限不存在。

### 练习　内层无限次回到中心

令 <script type="math/tex">f(u)=1</script>（<script type="math/tex">u\ne0</script>），<script type="math/tex">f(0)=2</script>。对 <script type="math/tex">x\ne0</script>，设 <script type="math/tex">g(x)=x\sin\dfrac1x</script>。虽然 <script type="math/tex">|g(x)|\le |x|\to0</script>，能否推出 <script type="math/tex">f(g(x))\to1</script>？

![左图在零点单独取值，右图两列输入分别命中和避开零点](/images/engineering-math/limit-composition-center.webp)

左图蓝线的空点对应去心极限，红色实点表示实际点值。右图中，红色方块和蓝色圆点的横坐标都越来越靠近零，输出却始终相隔一个单位。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

找两列趋于零的正数。一列让正弦恒为零，另一列让它恒为 <script type="math/tex">1</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">x_n=\dfrac1{n\pi}</script>，则 <script type="math/tex">g(x_n)=0</script>，复合输出恒为 <script type="math/tex">2</script>。再取 <script type="math/tex">y_n=\dfrac1{\frac\pi2+2n\pi}</script>，有 <script type="math/tex">g(y_n)=y_n\ne0</script>，复合输出恒为 <script type="math/tex">1</script>。两列输入都趋于零，输出极限却不同，故复合极限不存在。若把 <script type="math/tex">f(0)</script> 改成 <script type="math/tex">1</script>，输出就处处为 <script type="math/tex">1</script>。

</details>

把中心移到 <script type="math/tex">1</script> 也一样。设 <script type="math/tex">f(1)=3</script>，其余点取 <script type="math/tex">2</script>，内层为 <script type="math/tex">\varphi(x)=1+x\sin\dfrac1x</script>。沿刚才的 <script type="math/tex">x_n</script>，内层恰好为 <script type="math/tex">1</script>，沿 <script type="math/tex">y_n</script> 则为 <script type="math/tex">1+y_n</script>。外层分别给出 <script type="math/tex">3</script> 和 <script type="math/tex">2</script>，因而不存在共同极限。

### 变式一　内层换成平方

设 <script type="math/tex">F(t)=2</script>（<script type="math/tex">t\ne0</script>）、<script type="math/tex">F(0)=8</script>。求 <script type="math/tex">\lim\limits_{x\to0}F(x^2)</script>，并计算复合函数在零点的取值。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

是否存在非零实数 <script type="math/tex">x</script> 使 <script type="math/tex">x^2=0</script>？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

任意 <script type="math/tex">x\ne0</script> 都有 <script type="math/tex">x^2\gt 0</script>，故 <script type="math/tex">F(x^2)=2</script>，极限为 <script type="math/tex">2</script>。单独代入 <script type="math/tex">x=0</script> 却得到 <script type="math/tex">8</script>。这里内层在整个去心邻域都避开了中心。

</details>

### 变式二　只有一侧能避开中心

沿用上题的 <script type="math/tex">F</script>，求 <script type="math/tex">F(\max(x,0))</script> 在零点的左右极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分别写出 <script type="math/tex">x\lt 0</script> 与 <script type="math/tex">x\gt 0</script> 时的内层值，再检查中心处的取值。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

从左侧靠近时内层恒为零，左极限为 <script type="math/tex">8</script>。从右侧靠近时内层为正，右极限为 <script type="math/tex">2</script>。左右极限不同，所以双侧极限不存在。中心的实际取值是 <script type="math/tex">8</script>。

</details>

### 外层收敛时，能倒推内层吗

设 <script type="math/tex">g(u_n)\to L</script>。如果 <script type="math/tex">u_n\in[a,b]</script>，且 <script type="math/tex">g</script> 在这个闭区间连续、严格单调，那么 <script type="math/tex">g([a,b])</script> 是闭区间，包含极限 <script type="math/tex">L</script>。反函数在这个值域上连续，因此

<script type="math/tex; mode=display">u_n=g^{-1}(g(u_n))\to g^{-1}(L).</script>

去掉闭区间的保证，要先检查 <script type="math/tex">L</script> 是否还落在反函数的定义域里。例如 <script type="math/tex">u_n=n</script>、<script type="math/tex">g(u)=\arctan u</script>，输出趋于 <script type="math/tex">\dfrac\pi2</script>，但反正切取不到这个端点，输入没有有限极限。

若不同的输入对应相同输出，也会丢失信息。取 <script type="math/tex">u_n=(-1)^n</script>，正弦的奇性和余弦的偶性使 <script type="math/tex">\cos(\sin u_n)</script> 恒等于 <script type="math/tex">\cos(\sin1)</script>，原列仍然振荡。若外层只能确定绝对值，还要看它趋向什么。<script type="math/tex">|u_n|\to0</script> 就足以推出 <script type="math/tex">u_n\to0</script>，因为此时到零的距离已经确定。

### 幂指型先算对数里的乘积

当 <script type="math/tex">g(x)\gt 0</script> 时，有恒等式

<script type="math/tex; mode=display">g(x)^{f(x)}=\exp\bigl(f(x)\ln g(x)\bigr).</script>

若 <script type="math/tex">f\to a</script>、<script type="math/tex">g\to b\gt 0</script>，由对数和指数的连续性，右端趋于 <script type="math/tex">\exp(a\ln b)=b^a</script>。若底数趋于 <script type="math/tex">1</script> 而指数趋于无穷，必须重新判断 <script type="math/tex">f(x)\ln g(x)</script>。例如 <script type="math/tex">n\to\infty</script> 时，<script type="math/tex">(e^{\frac1n})^n=e</script>，而 <script type="math/tex">(e^{\frac1{n^2}})^n=e^{\frac1n}\to1</script>。

### 练习　底数和指数同时趋于零

固定 <script type="math/tex">\alpha\gt 0</script>，求 <script type="math/tex">\lim\limits_{x\to0^+}x^{x^\alpha}</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先求 <script type="math/tex">x^\alpha\ln x</script> 的极限。令 <script type="math/tex">t=-\ln x</script>，把零点附近的问题换成正无穷远的增长速度比较。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

此时 <script type="math/tex">t\to+\infty</script>，有 <script type="math/tex">|x^\alpha\ln x|=te^{-\alpha t}</script>。由 <script type="math/tex">e^{\alpha t}\ge\dfrac{(\alpha t)^2}2</script> 得 <script type="math/tex">0\le te^{-\alpha t}\le\dfrac2{\alpha^2t}\to0</script>。所以指数函数里面的乘积趋于零，原式趋于 <script type="math/tex">e^0=1</script>。

</details>

### 两个移动点之间的差商

设 <script type="math/tex">u,v\to a</script> 且最终 <script type="math/tex">u\ne v</script>。若 <script type="math/tex">F</script> 在 <script type="math/tex">a</script> 附近连续可导，中值定理给出介于 <script type="math/tex">u,v</script> 之间的点 <script type="math/tex">\xi</script>，使

<script type="math/tex; mode=display">\dfrac{F(u)-F(v)}{u-v}=F^{\prime}(\xi).</script>

因为两端都趋于 <script type="math/tex">a</script>，中间的 <script type="math/tex">\xi</script> 也趋于 <script type="math/tex">a</script>。再用导数在 <script type="math/tex">a</script> 的连续性，得到差商趋于 <script type="math/tex">F^{\prime}(a)</script>。例如平方函数的割线斜率是 <script type="math/tex">u+v</script>，随两点靠近而趋于 <script type="math/tex">2a</script>。

若 <script type="math/tex">F^{\prime}(a)=0</script>，则 <script type="math/tex">F(u)-F(v)=o(u-v)</script>，意思是两者之比趋于零。仅知道 <script type="math/tex">F</script> 在 <script type="math/tex">a</script> 一点可导，一般只能控制以 <script type="math/tex">a</script> 为固定端点的差商。两个移动点可能彼此特别近，必须另外检查。

### 练习　分子分母共用同一个增量

设 <script type="math/tex">a\gt 0</script>、<script type="math/tex">a\ne1</script>。令 <script type="math/tex">u=x^x</script>、<script type="math/tex">v=a^x</script>，当 <script type="math/tex">x\to a</script> 时求

<script type="math/tex; mode=display">\dfrac{\sin u-\sin v}{a^u-a^v}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先找两个内层共同的极限 <script type="math/tex">c</script>。在 <script type="math/tex">x\ne a</script> 的近处，能否把上下两部分同时除以 <script type="math/tex">u-v</script>？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

两者都趋于 <script type="math/tex">c=a^a</script>。在附近 <script type="math/tex">x\gt 0</script>，固定这个指数时正底数的幂严格递增，所以 <script type="math/tex">x\ne a</script> 就有 <script type="math/tex">u\ne v</script>。同除以 <script type="math/tex">u-v</script> 后，分子差商趋于 <script type="math/tex">\cos c</script>，分母差商趋于 <script type="math/tex">a^c\ln a\ne0</script>。因此

<script type="math/tex; mode=display">\dfrac{\sin u-\sin v}{a^u-a^v}\longrightarrow\dfrac{\cos c}{a^c\ln a}.</script>

若 <script type="math/tex">a=1</script>，原来的分母恒为零，整个邻域都不能计算这个商，无法通过补一个点解决。

</details>

### 落笔前核对五件事

1. 自变量从哪一侧趋近，是否需要合并左右极限？
2. 去心邻域里有没有可用的输入，复合后的每一步是否有定义？
3. 代入后得到确定值还是未定式？
4. 分母的下界、对数的正真数、内层避开中心等条件，哪些已经得到证明？
5. 写下的是恒等式、极限关系，还是带余项的近似式？若要继续做减法，余项是否可能影响结果？

[上一篇：极限性质的证明：保序性、加权平均与上下极限](/notes/engineering-math-limits-03/) · [下一篇：夹挤准则与两个重要极限](/notes/engineering-math-limits-05/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
