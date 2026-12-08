---
title: 正弦函数与余弦函数
date: 2026-12-08 10:30:00
description: 从单位圆坐标推导正弦与余弦的性质，再用五点作图、对称和单调区间解题。
categories: [工科数学分析]
tags: [中学数学之旅, 单位圆, 正弦, 余弦]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/trig-unit-circle.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 单位圆坐标与正弦、余弦的关系

从单位圆上点 <script type="math/tex">(1,0)</script> 出发，逆时针转角 <script type="math/tex">x</script> 后，到达的点记作 <script type="math/tex">P=(\cos x,\sin x)</script>。横坐标是余弦，纵坐标是正弦。它们在所有实角上都有定义，值域都是 <script type="math/tex">[-1,1]</script>。坐标平方和等于圆半径的平方，所以

<script type="math/tex; mode=display">
\sin^2 x+\cos^2 x=1.
</script>

![单位圆上点的横、纵坐标分别定义余弦和正弦](/images/engineering-math/trig-unit-circle.webp)

转回一整圈，两个坐标都恢复，也就得到周期 <script type="math/tex">2\pi</script>。把角换成 <script type="math/tex">-x</script>，圆上点关于横轴反射，因此 <script type="math/tex">\sin(-x)=-\sin x</script>、<script type="math/tex">\cos(-x)=\cos x</script>。再转半圈则两个坐标同时变号。由此可知，<script type="math/tex">\sin^2 x</script> 和 <script type="math/tex">|\sin x|</script> 的最小正周期都是 <script type="math/tex">\pi</script>。对于正弦本身，零点之间虽只隔 <script type="math/tex">\pi</script>，但相邻两个零点处穿过横轴的方向相反，平移半周无法使图像完全重合。

![角度变号时，纵坐标变号而横坐标保持](/images/engineering-math/trig-parity.webp)

### 相位、象限与参数范围

转过四分之一圈时，点 <script type="math/tex">(u,v)</script> 变成 <script type="math/tex">(-v,u)</script>，于是 <script type="math/tex">\sin(x+\dfrac\pi2)=\cos x</script>。相应地，<script type="math/tex">\cos(x+\dfrac\pi2)=-\sin x</script>。画图时可把余弦看作正弦左移 <script type="math/tex">\dfrac\pi2</script>。

![正弦与余弦相差四分之一周期](/images/engineering-math/trig-phase.webp)

极坐标中的 <script type="math/tex">X=r\cos x</script>、<script type="math/tex">Y=r\sin x</script> 同时记录距离 <script type="math/tex">r</script> 和方向 <script type="math/tex">x</script>。消去参数可能扩大点集。例如在 <script type="math/tex">0\le x\le\pi</script> 时，<script type="math/tex">X=\cos x</script>、<script type="math/tex">Y=\sin x</script> 描出单位圆的上半部，除 <script type="math/tex">X^2+Y^2=1</script> 外仍要保留 <script type="math/tex">Y\ge0</script>。

<details class="math-callout" data-kind="hint">
<summary>提示：平方关系只确定另一个坐标的大小</summary>

若 <script type="math/tex">\sin x=\dfrac35</script>，且 <script type="math/tex">x</script> 是第二象限角，先算 <script type="math/tex">\cos^2x</script>，然后用象限决定符号。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开象限练习</summary>

<script type="math/tex">\cos^2x=1-\dfrac9{25}=\dfrac{16}{25}</script>。第二象限点位于纵轴左方，所以 <script type="math/tex">\cos x=-\dfrac45</script>。若省略象限条件，正负两个余弦值都有可能。

</details>

单位圆还用于建立基本极限。对 <script type="math/tex">0\lt x\lt\dfrac\pi2</script>，按内接三角形、扇形、外切三角形的面积比较可得 <script type="math/tex">\sin x\lt x\lt\tan x</script>。整理得 <script type="math/tex">\cos x\lt\dfrac{\sin x}{x}\lt1</script>。当 <script type="math/tex">x</script> 以弧度趋向零时，两端都趋向 <script type="math/tex">1</script>。这个几何论证使求正弦导数时不必先假定正弦的导数公式。

## 五点作图、单调区间与对称

在一周内依次取 <script type="math/tex">0,\dfrac\pi2,\pi,\dfrac{3\pi}2,2\pi</script>。它们把图像分为过零、达到极值和返回过零的几段。用单位圆投影读出下表，再按周期延展。

| <script type="math/tex">x</script> | <script type="math/tex">\sin x</script> | <script type="math/tex">\cos x</script> |
| --- | --- | --- |
| <script type="math/tex">0</script> | <script type="math/tex">0</script> | <script type="math/tex">1</script> |
| <script type="math/tex">\dfrac\pi2</script> | <script type="math/tex">1</script> | <script type="math/tex">0</script> |
| <script type="math/tex">\pi</script> | <script type="math/tex">0</script> | <script type="math/tex">-1</script> |
| <script type="math/tex">\dfrac{3\pi}2</script> | <script type="math/tex">-1</script> | <script type="math/tex">0</script> |
| <script type="math/tex">2\pi</script> | <script type="math/tex">0</script> | <script type="math/tex">1</script> |

![在一周期内用五个关键点画正弦曲线](/images/engineering-math/sine-five-points.webp)

![在一周期内用五个关键点画余弦曲线](/images/engineering-math/cosine-five-points.webp)

### 从投影的变化判单调

单位圆上从下方转到上方的右半周，纵坐标持续增加。由周期延展，对任意 <script type="math/tex">k\in\mathbb Z</script>，正弦在 <script type="math/tex">[2k\pi-\dfrac\pi2,2k\pi+\dfrac\pi2]</script> 上递增，在 <script type="math/tex">[2k\pi+\dfrac\pi2,2k\pi+\dfrac{3\pi}2]</script> 上递减。余弦在 <script type="math/tex">[2k\pi-\pi,2k\pi]</script> 上递增，在 <script type="math/tex">[2k\pi,2k\pi+\pi]</script> 上递减。

![沿单位圆移动，用坐标投影判断递增与递减](/images/engineering-math/trig-monotonicity.webp)

正弦图像的对称轴经过极值点，其横坐标为 <script type="math/tex">\dfrac\pi2+k\pi</script>。正弦的对称中心在 <script type="math/tex">(k\pi,0)</script>。余弦的对称轴为 <script type="math/tex">x=k\pi</script>，对称中心为 <script type="math/tex">(\dfrac\pi2+k\pi,0)</script>。求变换后的对称位置时，先把内部角设为新变量，在基本函数中定位，再反解原自变量。

<details class="math-callout" data-kind="hint">
<summary>提示：先确定内部角在哪一段上</summary>

求 <script type="math/tex">\sin(2x-\dfrac\pi6)</script> 在 <script type="math/tex">[0,\dfrac\pi2]</script> 上的最大值及取到的位置。把两个输入端点都代进内部角，并检查正弦的极大点是否在这个范围内。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开单调区间练习</summary>

内部角从 <script type="math/tex">-\dfrac\pi6</script> 增到 <script type="math/tex">\dfrac{5\pi}6</script>，经过 <script type="math/tex">\dfrac\pi2</script>。正弦先增后减，最大值为 <script type="math/tex">1</script>。解 <script type="math/tex">2x-\dfrac\pi6=\dfrac\pi2</script> 得 <script type="math/tex">x=\dfrac\pi3</script>。这个位置在原区间内，所以最大值确能取到。

</details>

[上一篇：弧度制](/notes/engineering-math-journey-06-01/) · [下一篇：正切函数](/notes/engineering-math-journey-06-03/)
