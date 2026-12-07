---
title: 函数值域的求解
date: 2026-12-07 10:30:00
description: 从实际输入范围求值域，再用多项式的分解、插值和降次理解方程的根。
categories: [工科数学分析]
tags: [中学数学之旅, 值域, 多项式, 方程]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/range-parabola.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 值域的边界、可取性与求法

值域由定义域内实际能取到的输出组成。求值域要同时回答两个问题。任何允许的输入能否跑出候选范围？候选范围内的每个值能否找到输入？只证明第一个问题得到的只是一个上界或下界。

| 函数的结构 | 求值域时可以先做什么 |
| --- | --- |
| 单调函数 | 按顺序算区间端点或端点极限 |
| 可配方的二次式 | 比较顶点与允许的端点 |
| 有共同组成部分的复合式 | 换元，再写清新变量的实际范围 |
| 可解成含参数的方程 | 令 <script type="math/tex">y=f(x)</script>，检查哪些 <script type="math/tex">y</script> 使方程有合格的实根 |

例如 <script type="math/tex">f(x)=(x-1)^2-2</script> 在 <script type="math/tex">[0,3]</script> 上先降后升，顶点给出最小值 <script type="math/tex">-2</script>，两端给出 <script type="math/tex">-1</script> 和 <script type="math/tex">2</script>。函数在区间上连续，介于最小值与最大值之间的数都会出现，所以值域为 <script type="math/tex">[-2,2]</script>。

![闭区间上的抛物线应比较顶点与两端点](/images/engineering-math/range-parabola.webp)

改变端点的开闭可能改变值域，但要检查是否还有另一输入能取到同一个值。对 <script type="math/tex">x^2</script> 而言，删去输入 <script type="math/tex">-1</script> 后，只要 <script type="math/tex">1</script> 仍允许，输出 <script type="math/tex">1</script> 仍保留。

<details class="math-callout" data-kind="hint">
<summary>提示：用方程的实根条件筛选输出</summary>

求 <script type="math/tex">f(x)=\dfrac{x}{1+x^2}</script> 的值域，把 <script type="math/tex">y=f(x)</script> 改写成关于 <script type="math/tex">x</script> 的方程。先单独检查 <script type="math/tex">y=0</script>，再对其余情况使用判别式。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

<script type="math/tex">y=0</script> 时可取 <script type="math/tex">x=0</script>。由于 <script type="math/tex">1+x^2</script> 始终为正，对 <script type="math/tex">y\ne0</script>，等价方程是 <script type="math/tex">yx^2-x+y=0</script>。它有实根当且仅当 <script type="math/tex">1-4y^2\ge0</script>，因此值域为 <script type="math/tex">\left[-\dfrac12,\dfrac12\right]</script>。端点由 <script type="math/tex">x=-1,1</script> 分别取到。本题若分母允许等于零，还要把代数方程的根筛回原定义域。

</details>

## 多项式的分解、插值与方程降次

### 系数属于哪个数域？

因子是否还能分解取决于允许使用的系数。例如 <script type="math/tex">x^4-4</script> 在有理数上可写成 <script type="math/tex">(x^2-2)(x^2+2)</script>，在实数上 <script type="math/tex">x^2-2</script> 可继续拆成两个一次因子。在复数上 <script type="math/tex">x^2+2</script> 也可拆为一次因子。固定一个域后，非零、非常数多项式的不可约因式分解在因子顺序与非零常数倍之外是唯一的。

![同一个多项式在不同数域上的因式分解](/images/engineering-math/polynomial-fields.webp)

若 <script type="math/tex">B\ne0</script>，多项式带余除法写成 <script type="math/tex">A=BQ+R</script>，其中 <script type="math/tex">R=0</script> 或 <script type="math/tex">\deg R\lt\deg B</script>。<script type="math/tex">A,B</script> 的公因子与 <script type="math/tex">B,R</script> 的公因子相同。反复递推，最后一个非零余式归一化后就是首一最大公因式。特别地，在实数或复数上，<script type="math/tex">r</script> 是重根当且仅当 <script type="math/tex">P(r)=P^{\prime}(r)=0</script>。

若 <script type="math/tex">r_1,r_2</script> 是首一二次式的两个根，<script type="math/tex">r_1+r_2</script> 与 <script type="math/tex">r_1r_2</script> 就是最基本的两个对称量。例 <script type="math/tex">\thinspace r_1^2+r_2^2=(r_1+r_2)^2-2r_1r_2</script>。这样可以从系数直接计算根的对称表达式，避免把根式先写出来。

### 插值与切比雪夫多项式

给定互异的 <script type="math/tex">x_0,\ldots,x_n</script> 与对应的 <script type="math/tex">y_i</script>，用 Lagrange 基函数组装次数至多为 <script type="math/tex">n</script> 的插值多项式。

<script type="math/tex; mode=display">
\begin{aligned}
L_i(x)&=\prod_{j\ne i}\dfrac{x-x_j}{x_i-x_j},\\
P(x)&=\sum_{i=0}^{n}y_iL_i(x).
\end{aligned}
</script>

<script type="math/tex">L_i(x_i)=1</script>，其余节点取零，所以 <script type="math/tex">P(x_i)=y_i</script>。若另有一个次数至多为 <script type="math/tex">n</script> 的多项式满足同样条件，两者之差有 <script type="math/tex">n+1</script> 个不同根，只能恒为零。

![用经过已知点的曲线说明插值条件](/images/engineering-math/polynomial-interpolation.webp)

切比雪夫多项式在 <script type="math/tex">[-1,1]</script> 上可用 <script type="math/tex">T_n(\cos\theta)=\cos(n\theta)</script> 定义。余弦和差公式给出 <script type="math/tex">T_0=1</script>、<script type="math/tex">T_1=x</script>，以及 <script type="math/tex">T_{n+1}=2xT_n-T_{n-1}</script>，由此可递推得到多项式。取 <script type="math/tex">\theta</script> 在 <script type="math/tex">0</script> 与 <script type="math/tex">\pi</script> 之间，<script type="math/tex">T_n</script> 的值介于 <script type="math/tex">-1</script> 与 <script type="math/tex">1</script>，并在一列交替的极值点取到两端。这种等幅交替可用于研究首项固定时的最大偏差。

![切比雪夫多项式在区间内于上下边界交替取极值](/images/engineering-math/chebyshev-wave.webp)

### 三次方程用平移消项

先把三次式化为首一形式 <script type="math/tex">x^3+ax^2+bx+c=0</script>，再令 <script type="math/tex">x=t-\dfrac a3</script>，就能消去二次项，得到 <script type="math/tex">t^3+pt+q=0</script>。用 Cardano 的思路写 <script type="math/tex">t=u+v</script>，展开后令 <script type="math/tex">3uv=-p</script>。于是 <script type="math/tex">u^3+v^3=-q</script>，<script type="math/tex">u^3v^3=-(\dfrac p3)^3</script>。这两个立方量可作为二次方程的两根求出，最后选择满足 <script type="math/tex">uv=-\dfrac p3</script> 的立方根。

若约化三次式有三个不同实根，也可在 <script type="math/tex">p\lt0</script> 时设 <script type="math/tex">t=2\sqrt{-\dfrac p3}\cos\theta</script>，利用 <script type="math/tex">\cos(3\theta)=4\cos^3\theta-3\cos\theta</script> 解出角度。分辨三根及重根，与前一篇用极值高度数交点的方法相通。

![约化三次曲线的极值分隔三个可能的实根](/images/engineering-math/cubic-three-roots.webp)

<details class="math-callout" data-kind="hint">
<summary>提示：用三倍角处理三个实根</summary>

对 <script type="math/tex">t^3-3t=1</script>，取 <script type="math/tex">t=2\cos\theta</script>，把三次项和一次项合并成一个余弦。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开三角解法</summary>

代入后得到 <script type="math/tex">2\cos(3\theta)=1</script>。取 <script type="math/tex">\theta=\dfrac\pi9+\dfrac{2k\pi}{3}</script>，其中 <script type="math/tex">k=0,1,2</script>，对应三个不同的实根。它们已经达到三次多项式不同实根个数的上限。

</details>

### 四次方程降为两个二次式，近似根用切线找

四次式平移消去三次项后写成 <script type="math/tex">t^4+pt^2+qt+r=0</script>。Ferrari 法给 <script type="math/tex">t^4+pt^2+qt+r</script> 配出 <script type="math/tex">(t^2+s)^2</script>，并选择参数 <script type="math/tex">s</script>，使剩下的二次式成为一个一次式的平方。此时可用平方差分成两个二次式。若 <script type="math/tex">q=0</script>，直接令 <script type="math/tex">z=t^2</script> 解二次方程，还原实数解时要求 <script type="math/tex">z\ge0</script>。

只需近似根时，可从一个靠近根的初值出发，以切线和横轴的交点作为下一值。

<script type="math/tex; mode=display">
x_{n+1}=x_n-\dfrac{f(x_n)}{f^{\prime}(x_n)}.
</script>

斜率为零时这一步没有定义。初值远离根时也可能跑到其他根附近，或根本不收敛。先找出目标根所在区间，再检查迭代结果是否回到目标区间以及残差是否足够小。

![牛顿迭代用两次切线近似零点](/images/engineering-math/newton-tangent.webp)

[上一篇：分段函数](/notes/engineering-math-journey-03-06/) · [下一篇：弧度制](/notes/engineering-math-journey-06-01/)
