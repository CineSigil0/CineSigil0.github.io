---
title: 正弦型函数与反三角函数
date: 2026-12-10 10:30:00
description: 由正弦图像读出振幅、周期和相位，用特征点约束角频率，并理解反三角函数的主值。
categories: [工科数学分析]
tags: [中学数学之旅, 正弦型函数, 反三角函数]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/sine-transform-process.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 正弦型函数的参数、图像与频率约束

### 用相位定位关键点

设 <script type="math/tex">y=A\sin(\omega x+\varphi)+B</script>，先采用 <script type="math/tex">A\gt0</script>、<script type="math/tex">\omega\gt0</script> 的记号约定。振幅为 <script type="math/tex">A</script>，中线为 <script type="math/tex">y=B</script>，最小正周期为 <script type="math/tex">T=\dfrac{2\pi}{\omega}</script>。内部角记为 <script type="math/tex">u=\omega x+\varphi</script>，基本图像上角度为 <script type="math/tex">u</script> 的点，在新图像中的横坐标为 <script type="math/tex">\dfrac{u-\varphi}{\omega}</script>。因此同一个特征点先按 <script type="math/tex">\omega</script> 伸缩，再按 <script type="math/tex">-\dfrac\varphi\omega</script> 平移。纵向先按 <script type="math/tex">A</script> 伸缩，再加 <script type="math/tex">B</script>。

![从基本正弦曲线逐步得到正弦型函数](/images/engineering-math/sine-transform-process.webp)

若题目给的是一张完整图像，设最大和最小高度为 <script type="math/tex">M,m</script>。读出两者以及相邻同相位点的距离，便有

<script type="math/tex; mode=display">
A=\dfrac{M-m}{2},
\qquad
B=\dfrac{M+m}{2},
\qquad
\omega=\dfrac{2\pi}{T}.
</script>

相位可从向上经过中线的点确定。若该点横坐标为 <script type="math/tex">x_0</script>，则 <script type="math/tex">\omega x_0+\varphi=2k\pi</script>，其中 <script type="math/tex">k\in\mathbb Z</script>。同一图像可以用相差 <script type="math/tex">2\pi</script> 的初相表示。下降穿过中线时，内部角应取 <script type="math/tex">(2k+1)\pi</script>。

![从峰谷高度、周期和一个特征点求参数](/images/engineering-math/sine-parameters.webp)

<details class="math-callout" data-kind="hint">
<summary>提示·同时用中线与上升方向</summary>

一条正弦型曲线的最高点为 <script type="math/tex">5</script>，最低点为 <script type="math/tex">1</script>，相邻峰的距离为 <script type="math/tex">4</script>，并在 <script type="math/tex">x=1</script> 向上穿过中线。先求 <script type="math/tex">A,B,\omega</script>，再选最简单的初相。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开参数计算</summary>

振幅为 <script type="math/tex">2</script>，中线为 <script type="math/tex">y=3</script>，角频率为 <script type="math/tex">\dfrac\pi2</script>。取 <script type="math/tex">x=1</script> 对应内部角为零，则 <script type="math/tex">\varphi=-\dfrac\pi2</script>。可写成 <script type="math/tex">y=2\sin(\dfrac\pi2(x-1))+3</script>。移到 <script type="math/tex">x=2</script> 时内部角为 <script type="math/tex">\dfrac\pi2</script>，因此取到峰值 <script type="math/tex">5</script>。

</details>

### 解角频率范围时，把整段输入变成相位区间

对 <script type="math/tex">[a,b]</script>，若 <script type="math/tex">\omega\gt0</script>，相位区间为 <script type="math/tex">[\omega a+\varphi,\omega b+\varphi]</script>。要全段递增，相位区间要落在正弦的某一个递增分支中。若题目指定峰值、零点或对称轴，就把各特征点写成相位的等式或不等式。条件同时成立时，对各自允许的 <script type="math/tex">\omega</script> 取交集。

![用图像和导数符号判断正弦型函数的单调区间](/images/engineering-math/sine-graph-derivative.webp)

![把极值点与零点落入区间的条件分别列出](/images/engineering-math/sine-extrema-constraints.webp)

例如 <script type="math/tex">y=\sin(\omega x)</script> 从 <script type="math/tex">x=0</script> 出发，要在 <script type="math/tex">[0,1]</script> 上递增，就需 <script type="math/tex">0\lt\omega\le\dfrac\pi2</script>。端点恰达到极大点依然符合严格递增。若再要求开区间 <script type="math/tex">(0,1)</script> 内存在极大点，则需要 <script type="math/tex">\omega\gt\dfrac\pi2</script>，两个条件不可能同时满足。这个例子也区分了「端点可以达到」和「区间内部必须达到」。

## 反三角函数的主值与复合

### 先限制原函数的区间

正弦在 <script type="math/tex">\left[-\dfrac\pi2,\dfrac\pi2\right]</script> 上严格递增，恰覆盖 <script type="math/tex">[-1,1]</script>。将这一支反解，便定义 <script type="math/tex">\arcsin x</script>。余弦在 <script type="math/tex">[0,\pi]</script> 上严格递减，也恰覆盖 <script type="math/tex">[-1,1]</script>，由此定义 <script type="math/tex">\arccos x</script>。正切则在 <script type="math/tex">\left(-\dfrac\pi2,\dfrac\pi2\right)</script> 上严格递增，值域是 <script type="math/tex">\mathbb R</script>，反函数为 <script type="math/tex">\arctan x</script>。

![限制正弦的输入后，每个输出恰好对应一个角](/images/engineering-math/sine-principal-domain.webp)

![反正弦曲线与正弦的主值支关于 y=x 对称](/images/engineering-math/arcsine-inverse.webp)

![余弦在零到半周之间严格递减](/images/engineering-math/cosine-principal-domain.webp)

| 函数 | 定义域 | 输出的主值区间 |
| --- | --- | --- |
| <script type="math/tex">\arcsin x</script> | <script type="math/tex">[-1,1]</script> | <script type="math/tex">\left[-\dfrac\pi2,\dfrac\pi2\right]</script> |
| <script type="math/tex">\arccos x</script> | <script type="math/tex">[-1,1]</script> | <script type="math/tex">[0,\pi]</script> |
| <script type="math/tex">\arctan x</script> | <script type="math/tex">\mathbb R</script> | <script type="math/tex">\left(-\dfrac\pi2,\dfrac\pi2\right)</script> |

### 从复合的次序判断是否能约掉

<script type="math/tex">\sin(\arcsin x)=x</script>，条件是 <script type="math/tex">x\in[-1,1]</script>。但 <script type="math/tex">\arcsin(\sin x)</script> 只在 <script type="math/tex">x</script> 已位于相应主值区间时等于 <script type="math/tex">x</script>。对其他角，先找一个具有同样三角值且位于主值区间内的角。

![反正弦与正弦反向复合，输出折回主值区间](/images/engineering-math/arcsine-composition.webp)

![反余弦与余弦复合后，输出在零至半周之间折返](/images/engineering-math/arccosine-composition.webp)

<details class="math-callout" data-kind="hint">
<summary>提示·先找同值角，再检查主值范围</summary>

计算 <script type="math/tex">\arcsin(\sin\dfrac{5\pi}6)</script> 和 <script type="math/tex">\arccos(\cos\dfrac{7\pi}6)</script>。不要只看形式上的前后互逆，应分别画出主值区间。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开复合计算</summary>

<script type="math/tex">\sin\dfrac{5\pi}6=\sin\dfrac\pi6</script>，而 <script type="math/tex">\dfrac\pi6</script> 在反正弦的值域中，所以第一式为 <script type="math/tex">\dfrac\pi6</script>。同理 <script type="math/tex">\cos\dfrac{7\pi}6=\cos\dfrac{5\pi}6</script>，且 <script type="math/tex">\dfrac{5\pi}6\in[0,\pi]</script>，故第二式为 <script type="math/tex">\dfrac{5\pi}6</script>。

令 <script type="math/tex">\theta=\arcsin x</script>。则 <script type="math/tex">\dfrac\pi2-\theta\in[0,\pi]</script>，并且 <script type="math/tex">\cos(\dfrac\pi2-\theta)=\sin\theta=x</script>。由主值唯一性得到 <script type="math/tex">\arcsin x+\arccos x=\dfrac\pi2</script>，适用于 <script type="math/tex">x\in[-1,1]</script>。

</details>

[上一篇：万能公式与齐次式思想](/notes/engineering-math-journey-06-05/) · [下一篇：数学归纳法](/notes/engineering-math-journey-07-01/)
