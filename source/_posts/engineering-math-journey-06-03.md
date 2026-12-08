---
title: 正切函数
date: 2026-12-08 10:31:00
description: 从单位圆的坐标比值理解正切与倒数函数，再用同角关系确定符号、计算三角值和化简齐次式。
categories: [工科数学分析]
tags: [中学数学之旅, 正切, 余切, 同角关系]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/tangent-graph.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 正切、余切、正割与余割的图像

### 正切是单位圆半径所在直线的斜率

给定圆上的点 <script type="math/tex">P=(\cos x,\sin x)</script>。当 <script type="math/tex">\cos x\ne0</script> 时，直线 <script type="math/tex">OP</script> 的斜率为 <script type="math/tex">\tan x=\dfrac{\sin x}{\cos x}</script>。若将直线延伸到单位圆的竖直切线 <script type="math/tex">X=1</script>，交点的纵坐标就是 <script type="math/tex">\tan x</script>。

![将半径所在直线延长，在竖直切线上读取正切](/images/engineering-math/tangent-geometry.webp)

当 <script type="math/tex">\cos x=0</script>，直线竖直，斜率不存在。所以图像在 <script type="math/tex">x=\dfrac\pi2+k\pi</script> 处断开，这些直线都是渐近线。每段 <script type="math/tex">(-\dfrac\pi2+k\pi,\dfrac\pi2+k\pi)</script> 内，正切从负无穷增到正无穷，且过 <script type="math/tex">(k\pi,0)</script>。求导有 <script type="math/tex">\tan^{\prime}x=\sec^2 x\gt0</script>，也可验证每段严格递增。尽管各分支都增，跨渐近线时不能把它们合并成一个增区间。

![正切的每个分支严格递增，在渐近线处断开](/images/engineering-math/tangent-graph.webp)

由于转过 <script type="math/tex">\pi</script> 后分子、分母同时变号，斜率不变，因此最小正周期为 <script type="math/tex">\pi</script>。零点恰为 <script type="math/tex">k\pi</script>，可用来排除更小的正周期。又因为正弦奇、余弦偶，正切也是奇函数，图像关于 <script type="math/tex">(k\pi,0)</script> 中心对称。

### 从定义直接检查剩下三种函数

<script type="math/tex; mode=display">
\cot x=\dfrac{\cos x}{\sin x},
\qquad
\sec x=\dfrac1{\cos x},
\qquad
\csc x=\dfrac1{\sin x}.
</script>

![用单位圆上的投影与切线理解余切、正割和余割](/images/engineering-math/reciprocal-trig-geometry.webp)

| 函数 | 排除的角，<script type="math/tex">k\in\mathbb Z</script> | 最小正周期 | 值域 |
| --- | --- | --- | --- |
| <script type="math/tex">\tan x</script> | <script type="math/tex">\dfrac\pi2+k\pi</script> | <script type="math/tex">\pi</script> | <script type="math/tex">\mathbb R</script> |
| <script type="math/tex">\cot x</script> | <script type="math/tex">k\pi</script> | <script type="math/tex">\pi</script> | <script type="math/tex">\mathbb R</script> |
| <script type="math/tex">\sec x</script> | <script type="math/tex">\dfrac\pi2+k\pi</script> | <script type="math/tex">2\pi</script> | <script type="math/tex">(-\infty,-1]\cup[1,+\infty)</script> |
| <script type="math/tex">\csc x</script> | <script type="math/tex">k\pi</script> | <script type="math/tex">2\pi</script> | <script type="math/tex">(-\infty,-1]\cup[1,+\infty)</script> |

正切、余切与余割都是奇函数，正割是偶函数。余切在每个 <script type="math/tex">(k\pi,(k+1)\pi)</script> 内严格递减。正割与余割取倒数后，绝对值至少为 <script type="math/tex">1</script>。当分母趋近零时，倒数的大小趋于无穷。判断某个割函数分支的单调性，可以先固定分母的符号，再比较分母的变化。函数 <script type="math/tex">u\mapsto\dfrac1u</script> 在正、负半轴内各自严格递减。

![余切的连续分支从正无穷降至负无穷](/images/engineering-math/cotangent-graph.webp)

![正割和余割以正弦、余弦的零点为渐近线](/images/engineering-math/secant-cosecant-graphs.webp)

<details class="math-callout" data-kind="hint">
<summary>提示：找正割的最小值时先检查分支的正负</summary>

研究 <script type="math/tex">(-\dfrac\pi2,\dfrac\pi2)</script> 上的 <script type="math/tex">\sec x</script>。余弦在这个开区间内始终为正，且在何处最大？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开正割分支练习</summary>

余弦从接近零增加到 <script type="math/tex">1</script>，再降到接近零，故正割在 <script type="math/tex">(-\dfrac\pi2,0]</script> 上递减，在 <script type="math/tex">[0,\dfrac\pi2)</script> 上递增，最小值为 <script type="math/tex">1</script>。两个开端的函数值趋于正无穷，所以该分支没有最大值。

</details>

## 同角平方关系、符号判断与齐次化简

单位圆恒等式 <script type="math/tex">\sin^2x+\cos^2x=1</script> 对所有实数角成立。将其两边除以 <script type="math/tex">\cos^2x</script>，得到 <script type="math/tex">1+\tan^2x=\sec^2x</script>，使用前要有 <script type="math/tex">\cos x\ne0</script>。若改除以 <script type="math/tex">\sin^2x</script>，则得到 <script type="math/tex">1+\cot^2x=\csc^2x</script>，要求 <script type="math/tex">\sin x\ne0</script>。乘回分母时，要区分由变形得到的代数式和原式允许的输入。

### 知道一个比值时，先求大小再定正负

若 <script type="math/tex">\tan x=t</script>，由上式得到

<script type="math/tex; mode=display">
|\cos x|=\dfrac1{\sqrt{1+t^2}},
\qquad
|\sin x|=\dfrac{|t|}{\sqrt{1+t^2}}.
</script>

正负要由象限或额外条件决定。同一个正切值对应相差 <script type="math/tex">\pi</script> 的角，两角的正弦和余弦会一同变号。反过来，知道正弦后也只能直接确定余弦的大小。

<details class="math-callout" data-kind="hint">
<summary>提示：把平方根和象限分开处理</summary>

若 <script type="math/tex">\tan x=-\dfrac34</script> 且 <script type="math/tex">x</script> 在第二象限，先算 <script type="math/tex">|\cos x|</script>，再根据半径所在位置判断 <script type="math/tex">\cos x</script>、<script type="math/tex">\sin x</script> 的符号。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开知一求二练习</summary>

<script type="math/tex">1+t^2=\dfrac{25}{16}</script>，所以 <script type="math/tex">|\cos x|=\dfrac45</script>。第二象限横坐标为负、纵坐标为正，于是 <script type="math/tex">\cos x=-\dfrac45</script>、<script type="math/tex">\sin x=\dfrac35</script>。把两者作比也能核对正切的符号。

</details>

### 对同次数项同除，保留被除掉的条件

若分子、分母都是 <script type="math/tex">\sin x,\cos x</script> 的二次齐次式，在 <script type="math/tex">\cos x\ne0</script> 的范围内同除以 <script type="math/tex">\cos^2x</script>，即可把比值改为正切的有理式。例如

<script type="math/tex; mode=display">
\dfrac{2\sin^2x+\sin x\cos x}{\cos^2x-\sin^2x}
=\dfrac{2\tan^2x+\tan x}{1-\tan^2x}.
</script>

右式还要求 <script type="math/tex">1-\tan^2x\ne0</script>。原式在 <script type="math/tex">\cos x=0</script> 时其实有定义，而且取 <script type="math/tex">-2</script>，但换元后的表达式无法计算这类角。因此，把齐次化简用在方程或全域分析时，应先单独检查 <script type="math/tex">\cos x=0</script> 的情况。

若已知 <script type="math/tex">\sin x+\cos x=s</script>，平方可得 <script type="math/tex">\sin x\cos x=\dfrac{s^2-1}{2}</script>，进一步得到 <script type="math/tex">(\sin x-\cos x)^2=2-s^2</script>。这些对称量可直接由平方关系导出。若题目要求差本身，仍须判断由哪个符号的平方根给出结果。

[上一篇：正弦函数与余弦函数](/notes/engineering-math-journey-06-02/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
