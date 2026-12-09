---
title: 诱导公式
date: 2026-12-09 10:30:00
description: 用单位圆跟踪坐标的交换与变号，从差角余弦推导和差角、辅助角和倍角公式。
categories: [工科数学分析]
tags: [中学数学之旅, 三角函数, 诱导公式, 倍角]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/trig-reduction.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 单位圆上的反射、旋转与诱导公式

给角 <script type="math/tex">\alpha</script> 对应的单位圆点 <script type="math/tex">(\cos\alpha,\sin\alpha)</script> 标出横纵坐标。换成 <script type="math/tex">-\alpha</script> 相当于关于横轴反射，横坐标保持，纵坐标变号。再转 <script type="math/tex">\pi</script> 相当于关于原点反射，两个坐标一起变号。转 <script type="math/tex">\dfrac\pi2</script> 时则把 <script type="math/tex">(u,v)</script> 变成 <script type="math/tex">(-v,u)</script>。

![同一角的单位圆点经过反射与旋转](/images/engineering-math/trig-reduction.webp)

| 新角 | 余弦 | 正弦 |
| --- | --- | --- |
| <script type="math/tex">-\alpha</script> | <script type="math/tex">\cos\alpha</script> | <script type="math/tex">-\sin\alpha</script> |
| <script type="math/tex">\pi-\alpha</script> | <script type="math/tex">-\cos\alpha</script> | <script type="math/tex">\sin\alpha</script> |
| <script type="math/tex">\pi+\alpha</script> | <script type="math/tex">-\cos\alpha</script> | <script type="math/tex">-\sin\alpha</script> |
| <script type="math/tex">\dfrac\pi2-\alpha</script> | <script type="math/tex">\sin\alpha</script> | <script type="math/tex">\cos\alpha</script> |
| <script type="math/tex">\dfrac\pi2+\alpha</script> | <script type="math/tex">-\sin\alpha</script> | <script type="math/tex">\cos\alpha</script> |

「奇变偶不变」中的奇偶指的是 <script type="math/tex">\dfrac\pi2</script> 前的整数倍数。加上偶数个直角时，坐标的角色不换。加上奇数个直角时，横纵坐标交换。推符号时可以先把剩余角当成锐角，定位变换后圆上的点。碰到轴线上的角直接读坐标，避免把零套进象限口诀。

![互余角互换横纵坐标，互补角改变横坐标符号](/images/engineering-math/complement-supplement.webp)

![两条终边相差半圈时，圆上的点关于原点对称](/images/engineering-math/angle-central-reflection.webp)

<details class="math-callout" data-kind="hint">
<summary>提示：先找参考角，再检查分母</summary>

计算 <script type="math/tex">\sin(\dfrac{7\pi}6)</script>、<script type="math/tex">\cos(\dfrac{7\pi}6)</script> 和 <script type="math/tex">\tan(\dfrac{7\pi}6)</script>。把角写成 <script type="math/tex">\pi+\dfrac\pi6</script>，依次看两个坐标怎样变。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开诱导公式练习</summary>

正弦为 <script type="math/tex">-\dfrac12</script>，余弦为 <script type="math/tex">-\dfrac{\sqrt3}2</script>。余弦不为零，因此正切是两者的比值 <script type="math/tex">\dfrac{\sqrt3}3</script>。由此也能看出 <script type="math/tex">\tan(\pi+\alpha)=\tan\alpha</script>，前提是正切有定义。

</details>

## 和差角、辅助角与倍角的推导

### 差角余弦从一个几何量出发

取单位圆上对应角 <script type="math/tex">\alpha</script>、<script type="math/tex">\beta</script> 的两个点。按坐标展开弦长平方，得到 <script type="math/tex">2-2(\cos\alpha\cos\beta+\sin\alpha\sin\beta)</script>。把两个点同时转过 <script type="math/tex">-\beta</script> 后，弦长保持，第二个点落到 <script type="math/tex">(1,0)</script>。此时展开可得 <script type="math/tex">2-2\cos(\alpha-\beta)</script>。比较两式，就得到差角余弦。

![整体旋转保持弦长，用两个坐标系计算同一条弦](/images/engineering-math/unit-circle-chord.webp)

<script type="math/tex; mode=display">
\begin{aligned}
\cos(\alpha\pm\beta)
 &=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta,\\
\sin(\alpha\pm\beta)
 &=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta.
\end{aligned}
</script>

余弦和角由差角公式替换 <script type="math/tex">\beta</script> 的符号得到。正弦公式可用 <script type="math/tex">\sin x=\cos(\dfrac\pi2-x)</script> 继续推。若 <script type="math/tex">\tan\alpha,\tan\beta</script> 以及所求角的正切都有定义，正弦公式除以余弦公式便得到

<script type="math/tex; mode=display">
\tan(\alpha\pm\beta)
=\dfrac{\tan\alpha\pm\tan\beta}
       {1\mp\tan\alpha\tan\beta}.
</script>

![终边逆时针旋转，对应给原角加上旋转角](/images/engineering-math/angle-rotation.webp)

### 用辅助角把线性组合合成一个波形

设 <script type="math/tex">R=\sqrt{a^2+b^2}\gt0</script>，找 <script type="math/tex">\phi</script> 使 <script type="math/tex">\cos\phi=\dfrac aR</script>、<script type="math/tex">\sin\phi=\dfrac bR</script>。这两个数的平方和恰为 <script type="math/tex">1</script>，所以可以从单位圆上选到相应角。然后用和角式验证

<script type="math/tex; mode=display">
a\sin x+b\cos x=R\sin(x+\phi).
</script>

若 <script type="math/tex">a=b=0</script>，原函数恒为零。其他情形下，<script type="math/tex">R</script> 给出振幅。若 <script type="math/tex">x</script> 只在指定区间内取值，还要检查内部角能否达到正弦的最大点。

<details class="math-callout" data-kind="hint">
<summary>提示：合成后核对最大值能否取到</summary>

求 <script type="math/tex">\sqrt3\sin x+\cos x</script> 在 <script type="math/tex">[0,\dfrac\pi2]</script> 上的最大值。先根据两个系数确定振幅和辅助角，再检查取等位置。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开辅助角练习</summary>

振幅为 <script type="math/tex">2</script>，可选 <script type="math/tex">\phi=\dfrac\pi6</script>，因此原式是 <script type="math/tex">2\sin(x+\dfrac\pi6)</script>。当 <script type="math/tex">x=\dfrac\pi3</script> 时内部角为 <script type="math/tex">\dfrac\pi2</script>，而这个 <script type="math/tex">x</script> 在原区间内，故最大值为 <script type="math/tex">2</script>。

</details>

### 和角中令两角相等

令 <script type="math/tex">\alpha=\beta=x</script>，得 <script type="math/tex">\sin 2x=2\sin x\cos x</script> 和 <script type="math/tex">\cos 2x=\cos^2x-\sin^2x</script>。再用平方和为 <script type="math/tex">1</script>，便可将余弦倍角写成 <script type="math/tex">2\cos^2x-1</script> 或 <script type="math/tex">1-2\sin^2x</script>。反过来整理就是降幂式，常用于合并平方项。

<script type="math/tex; mode=display">
\sin^2x=\dfrac{1-\cos 2x}{2},
\qquad
\cos^2x=\dfrac{1+\cos 2x}{2}.
</script>

若 <script type="math/tex">\cos x</script>、<script type="math/tex">\cos 2x</script> 都非零，则 <script type="math/tex">\tan 2x=\dfrac{2\tan x}{1-\tan^2x}</script>。继续把 <script type="math/tex">3x</script> 写成 <script type="math/tex">2x+x</script>，可以消去混合项得到 <script type="math/tex">\sin 3x=3\sin x-4\sin^3x</script> 与 <script type="math/tex">\cos 3x=4\cos^3x-3\cos x</script>。对更高倍角，也可逐次变成「已知倍角加上一个 <script type="math/tex">x</script>」，再套和角式。

[上一篇：正切函数](/notes/engineering-math-journey-06-03/) · [下一篇：万能公式与齐次式思想](/notes/engineering-math-journey-06-05/)
