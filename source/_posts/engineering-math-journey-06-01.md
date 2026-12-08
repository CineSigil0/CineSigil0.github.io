---
title: 弧度制
date: 2026-12-07 10:31:00
description: 用弧长与半径理解弧度、角度换算和角速度，并写出摩天轮的高度函数。
categories: [工科数学分析]
tags: [中学数学之旅, 三角函数, 弧度, 角速度]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/radian-unit.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 弧度是弧长与半径之比

设一段圆弧的长度为 <script type="math/tex">s</script>，圆的半径为 <script type="math/tex">r</script>。若它对应一个非负的圆心转角，弧度数就定义为 <script type="math/tex">\theta=\dfrac sr</script>。相同的角换到半径更大的圆，弧长按相同比例增长，所得比值不变。一弧度对应的弧长恰等于半径。在单位圆上，非负角的弧度数直接等于扫过的弧长。

![弧长等于半径时，圆心角为一弧度](/images/engineering-math/radian-unit.webp)

一周的弧长为 <script type="math/tex">2\pi r</script>，所以一周转角是 <script type="math/tex">2\pi</script> 弧度，也就是 <script type="math/tex">360^\circ</script>。半周的角为 <script type="math/tex">\pi</script> 弧度。逆时针取正，顺时针取负，角度还可以累加超过一周。符号表示方向，弧长本身非负。若以带符号角度表示一次转动，沿圆周走过的路程为 <script type="math/tex">r|\theta|</script>。

<script type="math/tex; mode=display">
\begin{aligned}
1^\circ&=\dfrac{\pi}{180}\,\mathrm{rad},\\
1\,\mathrm{rad}&=\left(\dfrac{180}{\pi}\right)^\circ.
\end{aligned}
</script>

| 角度 | 弧度 | 角度 | 弧度 |
| --- | --- | --- | --- |
| <script type="math/tex">30^\circ</script> | <script type="math/tex">\dfrac\pi6</script> | <script type="math/tex">45^\circ</script> | <script type="math/tex">\dfrac\pi4</script> |
| <script type="math/tex">60^\circ</script> | <script type="math/tex">\dfrac\pi3</script> | <script type="math/tex">90^\circ</script> | <script type="math/tex">\dfrac\pi2</script> |
| <script type="math/tex">180^\circ</script> | <script type="math/tex">\pi</script> | <script type="math/tex">360^\circ</script> | <script type="math/tex">2\pi</script> |

<details class="math-callout" data-kind="hint">
<summary>提示：先换单位，再算实际弧长</summary>

半径为 <script type="math/tex">6</script> 的圆上，从初始位置顺时针转过 <script type="math/tex">150^\circ</script>。先给角度加上方向符号，再用一整周对应的比例换成弧度。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开换算与弧长练习</summary>

角度为 <script type="math/tex">-150^\circ</script>，所以 <script type="math/tex">\theta=-\dfrac{5\pi}{6}</script>。沿圆周走过 <script type="math/tex">6\cdot\dfrac{5\pi}{6}=5\pi</script> 个长度单位。终点与逆时针转过 <script type="math/tex">\dfrac{7\pi}{6}</script> 时重合，因为两种角相差 <script type="math/tex">2\pi</script>，但采用的旋转方向与走过的弧长不同。

对于不超过一周的非负圆心角，扇形面积占整圆的比例为 <script type="math/tex">\dfrac{\theta}{2\pi}</script>，从而 <script type="math/tex">S=\dfrac12r^2\theta</script>。这里的 <script type="math/tex">\theta</script> 要用弧度。

</details>

## 用角速度描述周期运动

如果每隔 <script type="math/tex">T</script> 个时间单位转一周，周期是 <script type="math/tex">T</script>，频率是 <script type="math/tex">\dfrac1T</script>，匀速逆时针转动时角速度为 <script type="math/tex">\omega=\dfrac{2\pi}{T}</script>。从初始角 <script type="math/tex">\theta_0</script> 出发，时刻 <script type="math/tex">t</script> 的角位置可写成 <script type="math/tex">\theta_0+\omega t</script>。圆周上的路程随时间等量增长，而横、纵坐标是圆周位置在坐标轴上的投影，会按正弦或余弦变化。

![摩天轮的高度取决于座舱所在点的竖直投影](/images/engineering-math/ferris-wheel.webp)

<details class="math-callout" data-kind="hint">
<summary>提示：用起点的最低高度检查余弦的符号</summary>

摩天轮半径 <script type="math/tex">30</script> 米，圆心距地面 <script type="math/tex">35</script> 米，<script type="math/tex">12</script> 分钟转一周，从最低点出发。先算角速度，再检查 <script type="math/tex">t=0</script> 时应得到 <script type="math/tex">5</script> 米。求 <script type="math/tex">2</script> 分钟和 <script type="math/tex">8</script> 分钟时的高度。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开摩天轮模型</summary>

每分钟转 <script type="math/tex">\dfrac\pi6</script> 弧度。若把从最低位置扫过的角记为 <script type="math/tex">\dfrac{\pi t}{6}</script>，座舱相对圆心的竖直偏差就是该角余弦的负值乘半径。

<script type="math/tex; mode=display">
H(t)=35-30\cos\left(\dfrac{\pi t}{6}\right).
</script>

<script type="math/tex">H(0)=5</script> 验证了起点。<script type="math/tex">t=2</script> 时角为 <script type="math/tex">\dfrac\pi3</script>，高度为 <script type="math/tex">20</script> 米。<script type="math/tex">t=8</script> 时角为 <script type="math/tex">\dfrac{4\pi}3</script>，高度为 <script type="math/tex">50</script> 米。每隔 <script type="math/tex">12</script> 分钟，余弦的输入增加 <script type="math/tex">2\pi</script>，高度恢复到同一相位。

</details>

### 角度单位如何进入公式

若横、纵两个方向都周期振荡，轨迹由两个三角函数的组合决定。利萨茹曲线可写成 <script type="math/tex">x=A\sin(\omega_1t+\phi)</script>、<script type="math/tex">y=B\sin(\omega_2t)</script>。两个频率的比值与相位差会改变轨迹的形状。

![两个方向的周期振荡可以合成利萨茹曲线](/images/engineering-math/lissajous.webp)

正弦的基本极限 <script type="math/tex">\lim_{x\to0}\dfrac{\sin x}{x}=1</script> 使用弧度。在单位圆上，弧长等于角的弧度数，才可以直接用几何长度与 <script type="math/tex">\sin x</script> 进行比较。若 <script type="math/tex">x</script> 专门表示度数，则 <script type="math/tex">\sin(x^\circ)=\sin(\dfrac{\pi x}{180})</script>，除以 <script type="math/tex">x</script> 后的极限会多出单位换算因子 <script type="math/tex">\dfrac{\pi}{180}</script>。

[上一篇：函数值域的求解](/notes/engineering-math-journey-03-07/) · [下一篇：正弦函数与余弦函数](/notes/engineering-math-journey-06-02/)
