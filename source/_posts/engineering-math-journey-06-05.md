---
title: 万能公式与齐次式思想
date: 2026-12-09 10:31:00
description: 用半角正切处理三角有理式，选择角度关系，并用和差化积与积化和差整理表达式。
categories: [工科数学分析]
tags: [中学数学之旅, 万能公式, 齐次式, 和差化积]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/sine-period-change.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 半角正切换元与同次除法

### 用一个参数写出三个三角函数

设 <script type="math/tex">t=\tan\dfrac x2</script>，即 <script type="math/tex">x\ne(2k+1)\pi</script>，其中 <script type="math/tex">k\in\mathbb Z</script>。此时 <script type="math/tex">\cos\dfrac x2\ne0</script>。把正弦和余弦的倍角公式的分子、分母同除以 <script type="math/tex">\cos^2\dfrac x2</script>，可得

<script type="math/tex; mode=display">
\begin{aligned}
\sin x&=\dfrac{2t}{1+t^2},\\
\cos x&=\dfrac{1-t^2}{1+t^2},\\
\tan x&=\dfrac{2t}{1-t^2}\quad(t\ne\pm1).
\end{aligned}
</script>

最后一式还要求 <script type="math/tex">\cos x\ne0</script>。半角换元把三角有理式转成了普通有理式。解方程时，先单独检查 <script type="math/tex">x=(2k+1)\pi</script> 是否满足原式，再处理有限 <script type="math/tex">t</script> 的部分。换回角度也必须考虑周期和给定区间。

<details class="math-callout" data-kind="hint">
<summary>提示：分母始终为正时可以直接清分母</summary>

求 <script type="math/tex">\sin x+\cos x=1</script> 在 <script type="math/tex">0\le x\lt2\pi</script> 内的解。先试被半角换元排除的 <script type="math/tex">x=\pi</script>，再把其余角代入有理式。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开半角换元练习</summary>

<script type="math/tex">x=\pi</script> 时原式左边为 <script type="math/tex">-1</script>，不是解。其余角满足

<script type="math/tex; mode=display">
\dfrac{2t+1-t^2}{1+t^2}=1
\quad\Longleftrightarrow\quad
2t(1-t)=0.
</script>

<script type="math/tex">t=0</script> 给出 <script type="math/tex">x=0</script>，<script type="math/tex">t=1</script> 给出 <script type="math/tex">x=\dfrac\pi2</script>。两者代回原式都成立。这里 <script type="math/tex">1+t^2\gt0</script>，所以清分母没有额外排除点。

</details>

### 齐次化时只在合法范围内同除

若分子、分母的每一项都是 <script type="math/tex">\sin x,\cos x</script> 的同一次数乘积，在 <script type="math/tex">\cos x\ne0</script> 时可同除以相应次方的 <script type="math/tex">\cos x</script>。这样只剩 <script type="math/tex">\tan x</script>。例如

<script type="math/tex; mode=display">
\dfrac{\sin^2x+3\sin x\cos x}{2\cos^2x+\sin^2x}
=\dfrac{\tan^2x+3\tan x}{2+\tan^2x}.
</script>

这里原式在 <script type="math/tex">\cos x=0</script> 时仍可取值，且为 <script type="math/tex">1</script>，所以这类角必须在换元前单独处理。遇到同一式子中既有常数又有二次项时，可以用 <script type="math/tex">1=\sin^2x+\cos^2x</script> 把常数改写成二次项。例如 <script type="math/tex">1+\sin x\cos x</script> 可写成 <script type="math/tex">\sin^2x+\sin x\cos x+\cos^2x</script>。

## 组织角度关系，再选择和差或乘积公式

### 先看已知角如何拼成目标角

看到相关角时，可尝试拆为和、拆为差、使用倍角，或借助 <script type="math/tex">\dfrac\pi2</script>、<script type="math/tex">\pi</script> 变成已知角。先把角的关系写出来，再决定用正弦或余弦公式。例如 <script type="math/tex">\cos 15^\circ=\cos(45^\circ-30^\circ)</script>，代入差角余弦可得 <script type="math/tex">\dfrac{\sqrt6+\sqrt2}{4}</script>。如果目标含 <script type="math/tex">\cos(2\alpha)</script> 且只给了 <script type="math/tex">\sin\alpha</script>，直接用 <script type="math/tex">1-2\sin^2\alpha</script> 通常可以省去求余弦符号的一步。

### 和差化积用于合并两个同类三角值

取 <script type="math/tex">u=\dfrac{A+B}{2}</script>、<script type="math/tex">v=\dfrac{A-B}{2}</script>，则 <script type="math/tex">A=u+v</script>、<script type="math/tex">B=u-v</script>。把两条和差角等式相加或相减，含交叉项的部分抵消。由此得到

<script type="math/tex; mode=display">
\begin{aligned}
\sin A+\sin B&=2\sin u\cos v,\\
\sin A-\sin B&=2\cos u\sin v,\\
\cos A+\cos B&=2\cos u\cos v,\\
\cos A-\cos B&=-2\sin u\sin v.
\end{aligned}
</script>

把乘积展开成两个角的和或差时，可以反用同一组公式：

<script type="math/tex; mode=display">
\begin{aligned}
2\sin A\cos B&=\sin(A+B)+\sin(A-B),\\
2\cos A\sin B&=\sin(A+B)-\sin(A-B),\\
2\cos A\cos B&=\cos(A+B)+\cos(A-B),\\
2\sin A\sin B&=\cos(A-B)-\cos(A+B).
\end{aligned}
</script>

<details class="math-callout" data-kind="hint">
<summary>提示：令两个三角函数的和为零</summary>

解 <script type="math/tex">\sin 3x+\sin x=0</script>，其中 <script type="math/tex">0\le x\lt2\pi</script>。求出平均角与半差角，接下来只需让两个因子之一为零。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开和差化积练习</summary>

左边等于 <script type="math/tex">2\sin 2x\cos x</script>。<script type="math/tex">\sin 2x=0</script> 给出 <script type="math/tex">x=0,\dfrac\pi2,\pi,\dfrac{3\pi}2</script>。<script type="math/tex">\cos x=0</script> 给出的两个解已经包含在其中。去重后就是这四个角。直接在两边约去 <script type="math/tex">\cos x</script> 会失去对它等于零的情况的检查。

</details>

### 化简后的系数对应图像中的四种变化

和差关系有时能把表达式化成 <script type="math/tex">y=A\sin(\omega x+\phi)+B</script>。在 <script type="math/tex">A\ne0</script> 且 <script type="math/tex">\omega\ne0</script> 时，振幅为 <script type="math/tex">|A|</script>，周期为 <script type="math/tex">\dfrac{2\pi}{|\omega|}</script>，竖直中心线为 <script type="math/tex">y=B</script>。从 <script type="math/tex">\omega x+\phi=\omega(x+\dfrac\phi\omega)</script> 可见横向平移量为 <script type="math/tex">-\dfrac\phi\omega</script>。固定其他量，只改一个系数，可以用下列图对照其影响。

| 变化 | 曲线上的可见线索 |
| --- | --- |
| 增减 <script type="math/tex">B</script> | 峰、谷与中心线一起上下移动 |
| 改变 <script type="math/tex">\lvert A\rvert</script> | 峰、谷到中心线的距离改变 |
| 改变 <script type="math/tex">\lvert \omega\rvert</script> | 相邻同相位点的横向间隔改变 |
| 改变 <script type="math/tex">\phi</script> | 峰、谷横向移位，比较时先固定 <script type="math/tex">\omega</script> |

![只改变中心线，曲线上下平移](/images/engineering-math/sine-vertical-shift.webp)

![只改变振幅，峰谷到中心线的距离改变](/images/engineering-math/sine-amplitude.webp)

![只改变角频率，比较两峰之间的距离](/images/engineering-math/sine-period-change.webp)

![只改变初相位，跟踪同一个峰的横坐标](/images/engineering-math/sine-horizontal-shift.webp)

[上一篇：诱导公式](/notes/engineering-math-journey-06-04/) · [下一篇：正弦型函数与反三角函数](/notes/engineering-math-journey-06-06/)
