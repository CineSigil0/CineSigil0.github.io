---
title: 反函数
date: 2026-12-05 10:30:00
description: 用一一对应判断可逆，追踪复合函数的定义域和值域，再用坐标公式推导图像变换。
categories: [工科数学分析]
tags: [中学数学之旅, 反函数, 复合函数, 图像变换]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/inverse-reflection.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 从输出找回输入：反函数与复合

### 反函数在哪个集合上有定义？

设 <script type="math/tex">f:A\to B</script>。对于一个已经出现的输出 <script type="math/tex">y\in f(A)</script>，如果恰有一个 <script type="math/tex">x\in A</script> 使 <script type="math/tex">f(x)=y</script>，就可以把这个 <script type="math/tex">x</script> 记作 <script type="math/tex">f^{-1}(y)</script>。所以 <script type="math/tex">f</script> 是单射时，<script type="math/tex">f^{-1}</script> 的定义域为 <script type="math/tex">f(A)</script>，值域为 <script type="math/tex">A</script>。要把整个 <script type="math/tex">B</script> 都作为反函数的定义域，还须有 <script type="math/tex">f(A)=B</script>。

![用水平线检查一个输出对应几个输入](/images/engineering-math/inverse-horizontal-test.webp)

水平线与图像至多交一次，等价于没有两个输入共享同一输出。严格单调足以保证这一点。例如 <script type="math/tex">x^2</script> 在整个实数轴上不可逆，限制到 <script type="math/tex">[0,+\infty)</script> 后可用 <script type="math/tex">\sqrt{x}</script> 反解。交换坐标 <script type="math/tex">(x,y)\mapsto(y,x)</script>，得到原函数和反函数关于 <script type="math/tex">y=x</script> 的对称关系。

![函数与反函数的图像关于 y=x 对称](/images/engineering-math/inverse-reflection.webp)

<details class="math-callout" data-kind="hint">
<summary>提示：反解有理函数要同时检查值域</summary>

把 <script type="math/tex">y=\dfrac{2x-1}{x+3}</script> 两边同乘 <script type="math/tex">x+3</script>，把所有含 <script type="math/tex">x</script> 的项放到一边。检查哪些输出 <script type="math/tex">y</script> 会让这一侧的系数变成零。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开例题 3.26–3.27</summary>

令 <script type="math/tex">y=\dfrac{2x-1}{x+3}</script>、<script type="math/tex">x\ne-3</script>，整理得 <script type="math/tex">(2-y)x=3y+1</script>。<script type="math/tex">y=2</script> 时无解，其余 <script type="math/tex">y</script> 各有唯一解，且解不等于 <script type="math/tex">-3</script>。交换变量后，

<script type="math/tex; mode=display">
f^{-1}(x)=\dfrac{3x+1}{2-x},
\qquad x\ne 2.
</script>

再看 <script type="math/tex">3^x=\dfrac4x</script> 和 <script type="math/tex">\log_3 x=\dfrac4x</script>。前式只能有正根，一边递增、一边递减，因此根唯一。若其根为 <script type="math/tex">x_1</script>，令 <script type="math/tex">x_2=\dfrac4{x_1}</script>，则 <script type="math/tex">x_2=3^{x_1}</script>，所以 <script type="math/tex">\log_3 x_2=x_1=\dfrac4{x_2}</script>。这就是把交点坐标对调，故 <script type="math/tex">x_1x_2=4</script>。

</details>

### 复合时逐层检查定义域和输出

<script type="math/tex">(f\circ g)(x)=f(g(x))</script> 先执行 <script type="math/tex">g</script>。允许输入的集合由两条条件相交得到。

<script type="math/tex; mode=display">
D_{f\circ g}=\{x\in D_g\mid g(x)\in D_f\}.
</script>

值域要先找内层在这个输入集合上真正取得的值，再让外层作用于它们。例如 <script type="math/tex">y=4^x-2^{x+1}+3</script>，设 <script type="math/tex">u=2^x</script>，应带上 <script type="math/tex">u\gt0</script>。于是 <script type="math/tex">y=(u-1)^2+2</script>，最小值 <script type="math/tex">2</script> 可在 <script type="math/tex">u=1</script> 取到，值域为 <script type="math/tex">[2,+\infty)</script>。

![复合的每一步都需要检查自己的输入条件](/images/engineering-math/composition-inputs.webp)

<details class="math-callout" data-kind="hint">
<summary>提示：用线性内层先还原 f 的输入范围</summary>

<script type="math/tex">2x-1</script> 在 <script type="math/tex">[0,1]</script> 上的输出恰好覆盖 <script type="math/tex">[-1,1]</script>。把新的内层 <script type="math/tex">\sqrt x</script> 限制在这个范围。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开例题 3.28、3.30 与复合次序练习</summary>

若 <script type="math/tex">f(2x-1)</script> 的自然定义域恰好为 <script type="math/tex">[0,1]</script>，由于 <script type="math/tex">x\mapsto 2x-1</script> 在实数上可逆，<script type="math/tex">D_f=[-1,1]</script>。于是 <script type="math/tex">f(\sqrt x)</script> 需要 <script type="math/tex">x\ge0</script> 且 <script type="math/tex">\sqrt x\le1</script>，定义域是 <script type="math/tex">[0,1]</script>。

<script type="math/tex">f(x)=x+2</script> 与 <script type="math/tex">g(x)=\dfrac{x^2-4}{x-2}</script> 在共同的定义域上值相同，但 <script type="math/tex">g</script> 没有 <script type="math/tex">x=2</script> 这个输入，所以作为函数不相等。

取 <script type="math/tex">f(x)=x^2</script>、<script type="math/tex">g(x)=x-1</script>，可算出 <script type="math/tex">(f\circ g)(x)=(x-1)^2</script> 和 <script type="math/tex">(g\circ f)(x)=x^2-1</script>。前者值域为 <script type="math/tex">[0,+\infty)</script>，后者为 <script type="math/tex">[-1,+\infty)</script>。

</details>

讨论复合函数的单调性，要保证内层值域落在外层的同一单调区间。讨论奇偶性，要同时检查复合的定义域关于零对称。若两层在各自涉及的范围内都可逆，就按逆序还原输入。

<script type="math/tex; mode=display">
(f\circ g)^{-1}=g^{-1}\circ f^{-1}.
</script>

例如 <script type="math/tex">y=\ln(1+\dfrac1{\sqrt x})</script> 的定义域为 <script type="math/tex">(0,+\infty)</script>。先取指数，再减一、取倒数、平方，得到 <script type="math/tex">x=\dfrac1{(e^y-1)^2}</script>，其中原函数值域给出 <script type="math/tex">y\gt0</script>。

## 从旧点算新点：图像变换与导数对称性

### 横坐标要反解，纵坐标直接变换

设 <script type="math/tex">g(x)=A f(Bx+C)+D</script>，并且 <script type="math/tex">B\ne0</script>。原图像的点为 <script type="math/tex">(u,f(u))</script>。在新函数里要求 <script type="math/tex">Bx+C=u</script>，所以新点是

<script type="math/tex; mode=display">
\left(\dfrac{u-C}{B},\,A f(u)+D\right).
</script>

<script type="math/tex">|B|</script> 控制横向伸缩，<script type="math/tex">B\lt0</script> 还会改变点的左右次序。<script type="math/tex">|A|</script> 控制纵向伸缩，<script type="math/tex">A\lt0</script> 改变上下次序。把 <script type="math/tex">Bx+C</script> 写成 <script type="math/tex">B(x+\dfrac CB)</script> 后即可读出横向平移。横坐标的平移量是 <script type="math/tex">-\dfrac CB</script>。

![沿坐标轴平移、伸缩和反射函数图像](/images/engineering-math/function-transformations.webp)

![从旧点反求新点的横坐标](/images/engineering-math/transform-coordinates.webp)

<details class="math-callout" data-kind="hint">
<summary>提示：正弦图像先确定内部变量</summary>

在 <script type="math/tex">-2\sin(\dfrac12x-\dfrac\pi6)+1</script> 中设 <script type="math/tex">u=\dfrac12x-\dfrac\pi6</script>。求出 <script type="math/tex">x</script> 关于 <script type="math/tex">u</script> 的式子，再单独处理纵坐标。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开例题 3.31 与负内层系数练习</summary>

由 <script type="math/tex">x=2u+\dfrac\pi3</script>，可将原图先横向拉长为原来的两倍，再向右平移 <script type="math/tex">\dfrac\pi3</script>。纵坐标从 <script type="math/tex">\sin u</script> 变成 <script type="math/tex">-2\sin u+1</script>，所以做两倍纵向伸缩、关于横轴反射、向上平移一单位。用原点 <script type="math/tex">(0,0)</script> 检查，得到新点 <script type="math/tex">(\dfrac\pi3,1)</script>。

若旧图经过 <script type="math/tex">(2,3)</script>，新函数为 <script type="math/tex">g(x)=-2f(1-3x)+1</script>，则 <script type="math/tex">1-3x=2</script> 给出 <script type="math/tex">x=-\dfrac13</script>，新纵坐标为 <script type="math/tex">-5</script>。代回去可直接验证 <script type="math/tex">g(-\dfrac13)=-5</script>。

</details>

### 区分外部绝对值与内部绝对值

<script type="math/tex">y=|f(x)|</script> 保留原图在横轴及上方的点，把横轴下方翻上来。<script type="math/tex">y=f(|x|)</script> 只取原图中 <script type="math/tex">x\ge0</script> 的部分，并关于纵轴复制到左边。若 <script type="math/tex">f</script> 在右半轴只有部分输入，复制的同时也要复制定义域。

![外部与内部绝对值会改变不同的坐标](/images/engineering-math/reflection-absolute.webp)

### 求导怎样改变对称性

若在 <script type="math/tex">a</script> 两侧可导，且 <script type="math/tex">f(a+t)=f(a-t)</script>，对 <script type="math/tex">t</script> 求导得到 <script type="math/tex">f^{\prime}(a+t)=-f^{\prime}(a-t)</script>。原函数的轴对称变成导函数关于 <script type="math/tex">(a,0)</script> 的中心对称。若原函数关于 <script type="math/tex">(a,b)</script> 中心对称，则 <script type="math/tex">f(a+t)+f(a-t)=2b</script>，求导得 <script type="math/tex">f^{\prime}(a+t)=f^{\prime}(a-t)</script>，导函数关于 <script type="math/tex">x=a</script> 轴对称。

![轴对称原函数与中心对称导函数的对应](/images/engineering-math/symmetric-derivative.webp)

[上一篇：奇偶性](/notes/engineering-math-journey-03-02/) · [下一篇：常见多项式函数](/notes/engineering-math-journey-03-04/)
