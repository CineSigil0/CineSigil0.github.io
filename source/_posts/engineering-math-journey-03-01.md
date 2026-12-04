---
title: 函数的概念
date: 2026-12-04 10:30:00
description: 从费用图读懂函数与定义域，再用定义、导数与复合规则判断单调性。
categories: [工科数学分析]
tags: [中学数学之旅, 函数, 定义域, 单调性]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/function-fare.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 函数、图像与定义域

### 一个输入对应唯一输出

给定两个数集 <script type="math/tex">A,B</script>，函数 <script type="math/tex">f:A\to B</script> 要对每个 <script type="math/tex">x\in A</script> 给出唯一的 <script type="math/tex">f(x)\in B</script>。<script type="math/tex">A</script> 是定义域，<script type="math/tex">B</script> 是陪域，实际输出组成值域 <script type="math/tex">f(A)</script>。看计费图时，固定里程后要能读出一个费用。不同里程可以得到相同费用，例如都落在起步价区间。

![从横轴里程读取纵轴费用](/images/engineering-math/function-fare.webp)

以 <script type="math/tex">f(x)=x^2</script> 为例。若 <script type="math/tex">A=\mathbb R</script>，值域是 <script type="math/tex">[0,+\infty)</script>。若规定 <script type="math/tex">A=[-1,2]</script>，值域变成 <script type="math/tex">[0,4]</script>。同一表达式加上不同输入范围，就会得到不同的函数。

<script type="math/tex; mode=display">
\mathcal G_f=\{(x,f(x))\mid x\in A\}.
</script>

图像能用表格、式子或参数表示。参数式 <script type="math/tex">x=\cos t,\ y=\sin t</script> 描出圆，但一条竖线可能在圆上截出两个点，整圆不能写成单值的 <script type="math/tex">y=f(x)</script>。竖直直线同样可以用隐式条件 <script type="math/tex">x=a</script> 或参数 <script type="math/tex">x=a,\ y=t</script> 描述。

熟悉基本图像时，可以先标出定义域、和轴的交点与变化方向，再画形状。用同一方法比较直线、二次函数、反比例函数、指数、对数与三角函数。遇到 <script type="math/tex">x\sin(\dfrac1x)</script> 这种快速振荡，先看振幅。对 <script type="math/tex">x\ne0</script>，<script type="math/tex">|x\sin(\dfrac1x)|\le|x|</script>，因此靠近零时振荡仍被压到零附近。

### 给每个运算写一条输入限制

- 分母不得为零。
- 偶次根式的被开方数必须非负。若根式在分母，必须严格为正。
- 对数真数必须严格为正，实数对数的底必须大于零且不等于一。
- 按通常的初等函数约定，处理零次幂时先排除底数为零的点。
- 复合函数 <script type="math/tex">f(g(x))</script> 要先让 <script type="math/tex">g(x)</script> 有定义，再检查 <script type="math/tex">g(x)\in D_f</script>。
- 实际问题还受单位、取值范围和整数条件限制。例如计人数时只允许非负整数。

<details class="math-callout" data-kind="hint">
<summary>提示：定义域取交集</summary>

由内到外写约束，再求交集。约分后的式子可能在原先不允许的点上有值，化简前排除的点仍要记住。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开例题 3.1–3.5</summary>

| 表达式或条件 | 逐项检查后的定义域 |
| --- | --- |
| <script type="math/tex">\dfrac{\sqrt{x-2}}{x-4}</script> | <script type="math/tex">x\ge2</script> 且 <script type="math/tex">x\ne4</script>，得 <script type="math/tex">[2,4)\cup(4,+\infty)</script> |
| <script type="math/tex">\sqrt{9-x^2}+\log_2(x+1)</script> | <script type="math/tex">-3\le x\le3</script> 且 <script type="math/tex">x\gt-1</script>，得 <script type="math/tex">(-1,3]</script> |
| <script type="math/tex">\dfrac{(x^2-4)^0}{\sqrt{x+1}-2}</script> | <script type="math/tex">x\ge-1</script>，排除 <script type="math/tex">x=2,3</script>，得 <script type="math/tex">[-1,2)\cup(2,3)\cup(3,+\infty)</script> |
| <script type="math/tex">\sqrt{\log_{0.5}\left(\dfrac{2x-1}{x+2}\right)}</script> | 真数满足 <script type="math/tex">0\lt\dfrac{2x-1}{x+2}\le1</script>，得 <script type="math/tex">(\dfrac12,3]</script> |
| <script type="math/tex">\dfrac{f(2x-1)}{\sqrt x}</script>，且 <script type="math/tex">D_f=[-1,4]</script> | <script type="math/tex">-1\le2x-1\le4</script> 且 <script type="math/tex">x\gt0</script>，得 <script type="math/tex">(0,\dfrac52]</script> |

例题 3.4 中，底数 <script type="math/tex">0.5</script> 对应递减的对数函数。从对数值非负得到真数不超过 <script type="math/tex">1</script>。对真数分式按 <script type="math/tex">x=-2</script> 与 <script type="math/tex">x=\dfrac12</script> 分段，在可行的区间里继续解上界条件。

![分段检查对数真数的符号与定义域](/images/engineering-math/function-domain-log.webp)

</details>

### 化简、复合和极限的区别

例如 <script type="math/tex">\dfrac{x^2-1}{x-1}</script> 可以在 <script type="math/tex">x\ne1</script> 的地方化成 <script type="math/tex">x+1</script>。原函数在 <script type="math/tex">1</script> 处有空点，但从附近趋向 <script type="math/tex">1</script> 时函数值仍趋近 <script type="math/tex">2</script>。用误差检查时，给定 <script type="math/tex">\varepsilon\gt0</script>，选 <script type="math/tex">\delta=\varepsilon</script>，则

<script type="math/tex; mode=display">
0\lt|x-1|\lt\delta
\quad\Longrightarrow\quad |(x+1)-2|\lt\varepsilon.
</script>

对 <script type="math/tex">g(x)=\ln\left(\dfrac1{x-2}\right)</script>，应先有 <script type="math/tex">x\ne2</script>，再要求真数大于零，最终得到 <script type="math/tex">(2,+\infty)</script>。先完成内层约束，有助于识别因化简而被遮住的空点。

## 两点比较、导数与复合函数的单调性

### 按区间和任意两点作判断

在同一区间任取 <script type="math/tex">x_1\lt x_2</script>。若总有 <script type="math/tex">f(x_1)\lt f(x_2)</script>，函数在该区间严格递增。若总有 <script type="math/tex">f(x_1)\gt f(x_2)</script>，则严格递减。只看某两个样本得到的是线索。要作证明，需要控制任意两点。

![从左到右比较函数值的变化](/images/engineering-math/function-monotonicity.webp)

![在同一段上选择任意两个自变量进行比较](/images/engineering-math/monotonic-two-points.webp)

<details class="math-callout" data-kind="hint">
<summary>提示：把两点差整理成可判号的乘积</summary>

先提出正因子 <script type="math/tex">x_2-x_1</script>。余下因子只依赖两个输入的乘积，在给定区间内判断它大于还是小于零。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开例题 3.6–3.7</summary>

对 <script type="math/tex">g(x)=x+\dfrac1x</script> 和 <script type="math/tex">0\lt x_1\lt x_2</script>，

<script type="math/tex; mode=display">
g(x_2)-g(x_1)
=(x_2-x_1)\left(1-\dfrac1{x_1x_2}\right).
</script>

在 <script type="math/tex">(0,1]</script> 上有 <script type="math/tex">x_1x_2\lt1</script>，所以差为负。在 <script type="math/tex">[1,+\infty)</script> 上有 <script type="math/tex">x_1x_2\gt1</script>，差为正。

对于 <script type="math/tex">f(x)=\dfrac13x^3-x^2-3x+1</script>，求导得 <script type="math/tex">f^{\prime}(x)=(x+1)(x-3)</script>。据符号可得两个严格递增区间 <script type="math/tex">(-\infty,-1]</script> 和 <script type="math/tex">[3,+\infty)</script>，以及严格递减区间 <script type="math/tex">[-1,3]</script>。导数在两个端点为零，不妨碍相邻区间内的严格单调性。

</details>

### 复合时同时跟踪内层取值

内层与外层各保序一次或各反序一次，复合后保序。一层保序、一层反序，复合后反序。应用前要确认内层输出一直落在外层的同一个单调区间。

例如 <script type="math/tex">y=\log_{0.5}(x^2-2x-3)</script>，先由真数为正得到 <script type="math/tex">(-\infty,-1)\cup(3,+\infty)</script>。内层在左支递减、右支递增，外层递减，所以整个函数在左支递增、右支递减。对夹在两支之间的断点，不能把区间合并后直接沿用同一结论。

如果已知 <script type="math/tex">f(x)^2</script> 递增，想反推 <script type="math/tex">f</script> 的方向，需要先知道符号。平方在非负半轴递增，在非正半轴递减。同一条平方规则在两个半轴会分别保序、反序。

### 变化率与累积量

导数描述当前位置的斜率。以 <script type="math/tex">f(x)=x^2</script> 为例，

<script type="math/tex; mode=display">
f(x+h)-f(x)=2xh+h^2.
</script>

小位移时，一阶变化由 <script type="math/tex">2xh</script> 给出。若 <script type="math/tex">x=0</script>，这一项消失，剩下二阶项 <script type="math/tex">h^2</script>。若把同一函数用来表示随位置变化的速率，则 <script type="math/tex">\int_a^b f(x)\thinspace dx</script> 表示区间内的累积量，两者回答不同问题。

![同一曲线上切线的斜率与区间内的累积面积](/images/engineering-math/slope-and-accumulation.webp)

<details class="math-callout" data-kind="solution">
<summary>自测：在 x = 1 附近比较变化与累积</summary>

从 <script type="math/tex">1</script> 移动到 <script type="math/tex">1+h</script> 时，函数值增加 <script type="math/tex">2h+h^2</script>。若把 <script type="math/tex">x^2</script> 当成速率，区间上的累积量为

<script type="math/tex; mode=display">
\int_1^{1+h}x^2\,dx
=h+h^2+\dfrac{h^3}{3}.
</script>

前者的一阶系数来自斜率 <script type="math/tex">f^{\prime}(1)=2</script>，后者的一阶系数来自速率值 <script type="math/tex">f(1)=1</script>。

</details>

[上一篇：势与对角线法](/notes/engineering-math-journey-02-05/) · [下一篇：奇偶性](/notes/engineering-math-journey-03-02/)
