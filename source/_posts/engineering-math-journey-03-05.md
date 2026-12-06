---
title: 对数函数
date: 2026-12-06 10:30:00
description: 从指数的逆运算推导对数，学会选择函数模型并用连续性和单调性判定零点。
categories: [工科数学分析]
tags: [中学数学之旅, 对数函数, 函数模型, 零点]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/log-inverse.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 对数的定义、图像与运算

给定 <script type="math/tex">a\gt0</script> 且 <script type="math/tex">a\ne1</script>，<script type="math/tex">a^y=x</script> 当且仅当 <script type="math/tex">y=\log_a x</script>。真数 <script type="math/tex">x</script> 必须为正。指数函数把所有实数一一对应到正实数，对数函数把这些输出还原成指数。

![指数与对数的图像关于 y=x 对称](/images/engineering-math/log-inverse.webp)

对数图像经过 <script type="math/tex">(1,0)</script>、<script type="math/tex">(a,1)</script>。当 <script type="math/tex">a\gt1</script> 时递增，当 <script type="math/tex">0\lt a\lt1</script> 时递减。无论底数是哪一种，<script type="math/tex">x=0</script> 都是竖直渐近线。

### 运算法则来自指数法则

固定同一个合法底数，设 <script type="math/tex">u,v\gt0</script>，<script type="math/tex">r\in\mathbb R</script>。把 <script type="math/tex">u</script>、<script type="math/tex">v</script> 各写成底数 <script type="math/tex">a</script> 的幂，再使用同底幂的运算规则，得到

<script type="math/tex; mode=display">
\begin{aligned}
\log_a(uv)&=\log_a u+\log_a v,\\
\log_a\left(\dfrac uv\right)&=\log_a u-\log_a v,\\
\log_a(u^r)&=r\log_a u.
\end{aligned}
</script>

换底公式是 <script type="math/tex">\log_a x=\dfrac{\ln x}{\ln a}</script>，它来自对 <script type="math/tex">a^{\log_a x}=x</script> 两边取自然对数。合并对数前要保留每个原真数的限制。只看合并后的乘积为正，会把两个负真数误收进来。对数也不可以像乘积那样拆开加法。

<details class="math-callout" data-kind="hint">
<summary>提示：先检查真数，再化为代数方程</summary>

解 <script type="math/tex">\log_2(x-1)+\log_2(x+2)=2</script>，先写两项共同允许的输入，再合并为一个对数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

需要 <script type="math/tex">x\gt1</script>。合并并还原指数后，<script type="math/tex">(x-1)(x+2)=4</script>，即 <script type="math/tex">x^2+x-6=0</script>。候选根为 <script type="math/tex">2,-3</script>。代回定义域，只保留 <script type="math/tex">x=2</script>。

若解 <script type="math/tex">\log_{0.5}(x-1)\ge-1</script>，则比较真数时要反向，得到 <script type="math/tex">0\lt x-1\le2</script>，解集为 <script type="math/tex">(1,3]</script>。

</details>

## 函数模型与零点：从选式到判断解数

### 看单位变化决定用什么模型

| 观察到的变化 | 可尝试的模型 | 检查依据 |
| --- | --- | --- |
| 时间等量增加，观测值等量增加 | <script type="math/tex">y=kt+b</script> | 相邻差值相近 |
| 时间等量增加，观测值乘固定因子 | <script type="math/tex">y=ka^t</script> | 相邻比值相近 |
| 输入乘固定倍数，观测值增加固定量 | <script type="math/tex">y=A+B\log_a x</script> | <script type="math/tex">\log_a(cx)-\log_a x=\log_a c</script> |
| 输入乘固定倍数，输出也乘固定倍数 | <script type="math/tex">y=kx^p</script> | <script type="math/tex">y(cx)=c^p y(x)</script> |

例如初值为 <script type="math/tex">80</script> 的量每小时乘 <script type="math/tex">1.25</script>，模型为 <script type="math/tex">y=80(1.25)^t</script>。到达 <script type="math/tex">200</script> 时，取自然对数得 <script type="math/tex">t=\dfrac{\ln(2.5)}{\ln(1.25)}</script>。若只在整点检查，应取第一个满足条件的非负整数时刻。参数适用于题目的时间段，超出该范围需要重新检验假设。

### 连续性判存在，单调性判至多一个

若 <script type="math/tex">f</script> 在 <script type="math/tex">[a,b]</script> 上连续，且 <script type="math/tex">f(a)f(b)\lt0</script>，则存在 <script type="math/tex">c\in(a,b)</script> 使得 <script type="math/tex">f(c)=0</script>。这是介值定理在目标值为零时的应用。

![连续图像从横轴一侧走到另一侧时必须穿过横轴](/images/engineering-math/ivt-root.webp)

两端同号也可能有零点。例如 <script type="math/tex">x^2-1</script> 在 <script type="math/tex">[-2,2]</script> 的两端均为正，中间却两次过零。反过来，若缺少连续性，异号也不保证存在零点，例如 <script type="math/tex">\dfrac1x</script> 在 <script type="math/tex">[-1,1]</script> 两端异号，中间在 <script type="math/tex">0</script> 处没有定义。

![两端同号的曲线也可在区间内多次穿过横轴](/images/engineering-math/same-sign-roots.webp)

研究两条曲线的交点，可以把等式移项。先取共同定义域，再在每个连续区间内分别检查端点或极限、单调段与极值。端点本身为零时要按题意单独计数。

![用同一坐标系比较对数曲线和反比例曲线](/images/engineering-math/log-and-reciprocal.webp)

<details class="math-callout" data-kind="hint">
<summary>提示：用相差函数判断交点</summary>

求 <script type="math/tex">\ln x=\dfrac1x</script> 的正根个数时，取 <script type="math/tex">F(x)=\ln x-\dfrac1x</script>。检查 <script type="math/tex">1</script> 与 <script type="math/tex">e</script> 处的符号，再研究整个正半轴。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答与二分夹逼</summary>

<script type="math/tex">F(1)=-1</script>、<script type="math/tex">F(e)=1-\dfrac1e\gt0</script>。函数在 <script type="math/tex">[1,e]</script> 连续，所以至少一个根。又因为 <script type="math/tex">F^{\prime}(x)=\dfrac1x+\dfrac1{x^2}\gt0</script>，它在整个正半轴严格递增，所以至多一个根。

需要近似值时，每次计算当前异号区间的中点。中点为零即结束，否则保留仍然异号的一半。连续执行 <script type="math/tex">n</script> 次后，区间长度降为原来的 <script type="math/tex">\dfrac1{2^n}</script>。

</details>

[上一篇：常见多项式函数](/notes/engineering-math-journey-03-04/) · [下一篇：分段函数](/notes/engineering-math-journey-03-06/)
