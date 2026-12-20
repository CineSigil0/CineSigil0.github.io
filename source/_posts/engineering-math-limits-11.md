---
title: 一致逼近：伯恩斯坦多项式与重积分换元
date: 2026-12-20 10:30:00
description: 用二项式权重控制整段曲线的误差，再看小方格的体积变化怎样给出换元公式里的雅可比行列式。
categories: [工科数学分析]
tags: [极限与连续, 一致逼近, 伯恩斯坦多项式, 重积分换元]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/limit-bernstein.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 伯恩斯坦多项式怎样控制全区间误差

在 <script type="math/tex">0,\dfrac12,1</script> 三处量出抛物线 <script type="math/tex">f(t)=t^2</script> 的高度，依次赋予 <script type="math/tex">\dfrac14,\dfrac12,\dfrac14</script> 的权重。加权平均能还原中点的高度吗？换成直线 <script type="math/tex">f(t)=2t+1</script> 呢？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先算横坐标的加权平均，再分别计算两组纵坐标的加权平均。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

横坐标的平均值为 <script type="math/tex">\dfrac12</script>。抛物线的三个高度为 <script type="math/tex">0,\dfrac14,1</script>，加权后得到

<script type="math/tex; mode=display">0+\dfrac18+\dfrac14=\dfrac38.</script>

它比中点的真实高度 <script type="math/tex">\dfrac14</script> 多了 <script type="math/tex">\dfrac18</script>。换成直线，三个高度为 <script type="math/tex">1,2,3</script>，平均后恰好等于中点高度 <script type="math/tex">2</script>。权重和等于一能保住常数，横坐标的平均值等于目标位置又能保住一次项。二次项的误差还取决于取样位置有多分散。

</details>

### 一个随网格移动的尖峰

在闭区间 <script type="math/tex">[0,1]</script> 上，用多项式 <script type="math/tex">P_n</script> 逼近连续函数 <script type="math/tex">f</script>。如果希望画出的两条曲线在任何地方都相差不到 <script type="math/tex">\varepsilon</script>，就需要选出一个对整段区间都有效的 <script type="math/tex">N</script>。写成极限是

<script type="math/tex; mode=display">\sup_{0\le x\le1}|P_n(x)-f(x)|\to0.</script>

这叫**一致逼近**。逐点收敛允许 <script type="math/tex">N</script> 随 <script type="math/tex">x</script> 改变。下面用一组简单的分段函数看清这种差别。

取正整数 <script type="math/tex">n</script>，令

<script type="math/tex; mode=display">p_n(x)=\begin{cases}nx,&0\le x\le\dfrac1n,\\0,&\dfrac1n\lt x\le1.\end{cases}</script>

它是否逐点趋于零？是否一致趋于零？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先固定一个 <script type="math/tex">x</script>，再换个顺序，固定 <script type="math/tex">n</script> 去找最高点。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在 <script type="math/tex">x=0</script> 处函数值始终为零。对任何固定的 <script type="math/tex">x\gt 0</script>，只要 <script type="math/tex">n\gt \dfrac1x</script>，尖峰就移到了这个点的左边，故 <script type="math/tex">p_n(x)=0</script>。这证明了逐点收敛。

但每次取 <script type="math/tex">x_n=\dfrac1n</script>，总有 <script type="math/tex">p_n(x_n)=1</script>。函数的最大值始终是 <script type="math/tex">1</script>，连固定的误差要求 <script type="math/tex">\varepsilon=\dfrac12</script> 都无法同时满足。

</details>

### 把函数值做成一个多项式

将区间等分成 <script type="math/tex">n</script> 份，在网格点 <script type="math/tex">\dfrac kn</script> 读取高度。对要估计的位置 <script type="math/tex">x</script>，定义二项式权重

<script type="math/tex; mode=display">p_{n,k}(x)=\binom nk x^k(1-x)^{n-k}.</script>

用这些权重做平均，就得到伯恩斯坦（Bernstein）多项式

<script type="math/tex; mode=display">B_nf(x)=\sum_{k=0}^n f\left(\dfrac kn\right)p_{n,k}(x).</script>

每个 <script type="math/tex">f\left(\dfrac kn\right)</script> 都是固定的数，随 <script type="math/tex">x</script> 改变的是权重，所以结果是次数不超过 <script type="math/tex">n</script> 的多项式。在两个端点直接按多项式取值，<script type="math/tex">x=0</script> 时只留下第零项，<script type="math/tex">x=1</script> 时只留下第 <script type="math/tex">n</script> 项。

以 <script type="math/tex">f(t)=t^2</script> 为例。取 <script type="math/tex">n=1</script> 时只用两个端点，得到 <script type="math/tex">B_1f(x)=x</script>。取 <script type="math/tex">n=2</script> 且 <script type="math/tex">x=\dfrac12</script> 时，正好回到开头的三点实验。

| 等分数 | 中点估计值 | 与真实高度的差 |
| --- | --- | --- |
| <script type="math/tex">1</script> | <script type="math/tex">\dfrac12</script> | <script type="math/tex">\dfrac14</script> |
| <script type="math/tex">2</script> | <script type="math/tex">\dfrac38</script> | <script type="math/tex">\dfrac18</script> |
| <script type="math/tex">25</script> | <script type="math/tex">0.26</script> | <script type="math/tex">0.01</script> |

### 权重为什么集中在目标附近

![横轴为取样点，左右两幅图分别显示二十等分和八十等分时的二项式权重](/images/engineering-math/limit-bernstein.webp)

图中固定 <script type="math/tex">x=0.4</script>，绿色带的边界是 <script type="math/tex">0.2</script> 和 <script type="math/tex">0.6</script>。从左到右，最高的柱子变矮了。把严格落在两条边界之间的柱高相加，总权重却从约 89.25% 升至 99.96%。证明需要控制的是带外所有柱子的总和。

下面把 <script type="math/tex">p_{n,k}(x)</script> 简写为 <script type="math/tex">p_{n,k}</script>，求和范围均为 <script type="math/tex">0\le k\le n</script>。首先，权重非负。由二项式定理，

<script type="math/tex; mode=display">\sum_k p_{n,k}=[x+(1-x)]^n=1.</script>

为计算横坐标的平均值，把组合数前面的 <script type="math/tex">k</script> 吸收进去。对 <script type="math/tex">k\ge1</script> 有

<script type="math/tex; mode=display">k\binom nk=n\binom{n-1}{k-1}.</script>

提出 <script type="math/tex">nx</script> 后，剩余各项的和正好是 <script type="math/tex">[x+(1-x)]^{n-1}</script>，因此 <script type="math/tex">\sum_k kp_{n,k}=nx</script>。同理，对 <script type="math/tex">k\ge2</script> 用

<script type="math/tex; mode=display">\begin{gathered}k(k-1)\binom nk\\=n(n-1)\binom{n-2}{k-2}\end{gathered}</script>

得到 <script type="math/tex">\sum_k k(k-1)p_{n,k}=n(n-1)x^2</script>。当 <script type="math/tex">n=1</script> 时，两边直接等于零。再把 <script type="math/tex">k^2</script> 拆成 <script type="math/tex">k(k-1)+k</script>，就有

<script type="math/tex; mode=display">\begin{gathered}\sum_k\dfrac kn p_{n,k}=x,\\\sum_k\left(\dfrac kn\right)^2p_{n,k}\\=x^2+\dfrac{x(1-x)}n.\end{gathered}</script>

将距离平方展开，代入上面的两个结果。

<script type="math/tex; mode=display">\begin{gathered}\sum_k\left(\dfrac kn-x\right)^2p_{n,k}\\=\dfrac{x(1-x)}n\le\dfrac1{4n}.\end{gathered}</script>

这个上界与 <script type="math/tex">x</script> 无关。整个计算只用了有限和与二项式定理。

### 两次检验：直线与抛物线

**直线。** 设 <script type="math/tex">f(t)=at+b</script>，证明任意正整数 <script type="math/tex">n</script> 都能精确还原 <script type="math/tex">f</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分开计算常数项和一次项。它们分别用到哪一个求和结果？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

把 <script type="math/tex">f\left(\dfrac kn\right)</script> 写成 <script type="math/tex">a\dfrac kn+b</script>。由横坐标的平均值与权重总和可得

<script type="math/tex; mode=display">\begin{gathered}B_nf(x)\\=a\sum_k\dfrac kn p_{n,k}+b\sum_k p_{n,k}\\=ax+b.\end{gathered}</script>

即使只分一格，连接两个端点也恰好得到原来的直线。

</details>

**抛物线。** 求 <script type="math/tex">f(t)=t^2</script> 的一致逼近误差。若误差不超过 <script type="math/tex">0.01</script>，最少要分几格？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

用二次项的求和结果，注意区分严格小于和不超过。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由上面的恒等式，

<script type="math/tex; mode=display">B_nf(x)-x^2=\dfrac{x(1-x)}n.</script>

分子非负，写成 <script type="math/tex">\dfrac14-(x-\dfrac12)^2</script>，可见最大值恰好在中点取得。一致误差正好是 <script type="math/tex">\dfrac1{4n}</script>。

一般地，要求误差不超过 <script type="math/tex">\varepsilon\gt 0</script>，只需且必须有 <script type="math/tex">n\ge\dfrac1{4\varepsilon}</script>。因此最少分 <script type="math/tex">25</script> 格。若要求严格小于 <script type="math/tex">0.01</script>，就要分到 <script type="math/tex">26</script> 格。

</details>

### 从两个特例推到任意连续函数

**魏尔斯特拉斯逼近定理**说，闭有界区间上的连续函数可以用多项式一致逼近。现在用刚才的构造证明它。

设 <script type="math/tex">f</script> 在 <script type="math/tex">[0,1]</script> 连续。由闭区间上的有界性，取 <script type="math/tex">M</script> 使 <script type="math/tex">|f|\le M</script>。给定 <script type="math/tex">\varepsilon\gt 0</script>，由一致连续性选取 <script type="math/tex">\delta\gt 0</script>，使得只要 <script type="math/tex">|s-t|\lt \delta</script>，就有

<script type="math/tex; mode=display">|f(s)-f(t)|\lt \dfrac\varepsilon2.</script>

关键是所有位置都能共用同一个 <script type="math/tex">\delta</script>。由于权重和为 <script type="math/tex">1</script>，可把 <script type="math/tex">f(x)</script> 写成同样权重的和。用三角不等式，

<script type="math/tex; mode=display">\begin{gathered}|B_nf(x)-f(x)|\\\le\sum_k\left|f\left(\dfrac kn\right)-f(x)\right|p_{n,k}.\end{gathered}</script>

**近处看高度。** 若 <script type="math/tex">\left|\dfrac kn-x\right|\lt \delta</script>，函数值之差小于 <script type="math/tex">\dfrac\varepsilon2</script>。这一组的权重总和至多为 <script type="math/tex">1</script>，所以贡献不超过 <script type="math/tex">\dfrac\varepsilon2</script>。

**远处看权重。** 记其余下标组成的集合为 <script type="math/tex">J</script>。对 <script type="math/tex">k\in J</script>，距离平方至少为 <script type="math/tex">\delta^2</script>，从而

<script type="math/tex; mode=display">\begin{aligned}\delta^2\sum_{k\in J}p_{n,k}&\le\sum_k\left(\dfrac kn-x\right)^2p_{n,k}\\&\le\dfrac1{4n}.\end{aligned}</script>

远处每项函数值之差至多为 <script type="math/tex">2M</script>。乘上远处总权重，再加近处误差，得到

<script type="math/tex; mode=display">|B_nf(x)-f(x)|\le\dfrac\varepsilon2+\dfrac M{2n\delta^2}.</script>

当 <script type="math/tex">M=0</script> 时函数恒为零。否则取 <script type="math/tex">n\gt \dfrac M{\varepsilon\delta^2}</script>，右边就严格小于 <script type="math/tex">\varepsilon</script>，对每个 <script type="math/tex">x</script> 同时成立。若原区间是 <script type="math/tex">[a,b]</script> 且 <script type="math/tex">a\lt b</script>，先对 <script type="math/tex">g(x)=f(a+(b-a)x)</script> 在单位区间作逼近，再用 <script type="math/tex">\dfrac{t-a}{b-a}</script> 替换多项式里的 <script type="math/tex">x</script>，结果仍是多项式。

### 换一种构造，还要证明什么

**积分核。** 将有限权重换成积分里的权函数时，也要检查非负、总积分为一，以及远处的积分是否一致趋于零。若目标是多项式逼近，还要说明积分结果对目标位置是多项式。只画一条越来越尖的曲线，不能把狄拉克 <script type="math/tex">\delta</script> 当成普通函数使用。

**折线。** 用一致连续性把网格取得足够细，两个相邻端点的高度都接近区间内的真实高度，连接端点就得到一致逼近的折线。折线每个斜率变化都可由一个 <script type="math/tex">|x-a|</script> 项表示。这样问题归结为一致逼近绝对值函数，最后这一步仍需证明，例如对它使用刚才的伯恩斯坦构造。

## 重积分换元中的局部体积倍率

### 为什么取行列式的绝对值

把矩形内每个点 <script type="math/tex">(u,v)</script> 送到 <script type="math/tex">(2u,v)</script>，宽变为两倍，高不变，面积也变为两倍。如果改成 <script type="math/tex">(-2u,v)</script>，矩形左右翻转，面积仍然是原来的两倍。

一般地，线性变换 <script type="math/tex">A</script> 把小立方体 <script type="math/tex">Q</script> 变成平行多面体。若用 <script type="math/tex">\mu</script> 记体积，则

<script type="math/tex; mode=display">\mu(AQ)=|\det A|\mu(Q).</script>

行列式的符号记录方向，绝对值给出体积倍率。曲线坐标变换的难点在于，各处的倍率会随位置变化。

### 换元公式的适用条件

设 <script type="math/tex">\Omega\subset\mathbb R^m</script> 为开集，<script type="math/tex">\varphi:\Omega\to\mathbb R^m</script> 连续可微。令 <script type="math/tex">E\subset\Omega</script> 为闭的若尔当可测集，按若尔当可测的通常约定，<script type="math/tex">E</script> 有界且边界体积为零。记 <script type="math/tex">U=\operatorname{int}E</script>，要求

- 对每个 <script type="math/tex">t\in U</script>，<script type="math/tex">\det D\varphi(t)\ne0</script>。
- <script type="math/tex">\varphi</script> 在 <script type="math/tex">U</script> 上是单射。

这时 <script type="math/tex">\varphi(E)</script> 也是闭的若尔当可测集。对其上的连续函数 <script type="math/tex">f</script>，换元公式为

<script type="math/tex; mode=display">\begin{gathered}\int_{\varphi(E)} f(x)\thinspace dx\\=\int_E f(\varphi(t))|\det D\varphi(t)|\thinspace dt.\end{gathered}</script>

非零行列式保证内点附近可以局部求逆。单射保证不同内点不会被算到同一个位置。两条条件的作用不同。

### 一个小格上的误差如何传到整体

先在内部取紧的分块区域 <script type="math/tex">C</script>，记 <script type="math/tex">h=\varphi|_U</script>。由逆函数定理与单射性，<script type="math/tex">h</script> 是到其像上的 <script type="math/tex">C^1</script> 微分同胚。以下推导先处理这样的内部小块。

**第一步，选定线性部分。** 在中心 <script type="math/tex">p</script> 处记 <script type="math/tex">A=Dh(p)</script>，有

<script type="math/tex; mode=display">\begin{gathered}h(p+v)=h(p)+Av+r(v),\\\dfrac{\|r(v)\|}{\|v\|}\to0.\end{gathered}</script>

用最大范数度量边长时，相容的矩阵范数为

<script type="math/tex; mode=display">\|A\|_\infty=\max_i\sum_j|a_{ij}|.</script>

行内必须先取绝对值。例如一行是 <script type="math/tex">(1,-1)</script>，行和为零，但作用在 <script type="math/tex">(1,-1)</script> 上得到 <script type="math/tex">2</script>。省去绝对值就无法用矩阵范数控制向量的伸缩。

**第二步，统一控制所有小格。** 在内部紧区域上，<script type="math/tex">Dh</script> 一致连续，逆矩阵范数也有统一上界。把小立方体 <script type="math/tex">C_i</script> 的最大直径取得足够小，令 <script type="math/tex">p_i</script> 为中心，<script type="math/tex">A_i=Dh(p_i)</script>，则对格内所有 <script type="math/tex">y</script> 都有

<script type="math/tex; mode=display">\|A_i^{-1}Dh(y)-I\|_\infty\le\rho.</script>

沿中心到格内任意点的线段积分，可知 <script type="math/tex">A_i^{-1}(h(y)-h(p_i))</script> 的最大范数不超过原格半边长的 <script type="math/tex">1+\rho</script> 倍。于是像的体积至多是线性像体积的 <script type="math/tex">(1+\rho)^m</script> 倍。

对给定的 <script type="math/tex">\eta\gt 0</script>，可令 <script type="math/tex">(1+\rho)^m\le1+\eta</script>。加总后得到

<script type="math/tex; mode=display">\begin{gathered}\mu(h(C))\\\le(1+\eta)\sum_i|\det A_i|\mu(C_i).\end{gathered}</script>

这里要让**最大小格直径**趋于零。即使有一个格子极小，也不能保证其余格子的线性近似足够准确。

**第三步，从体积过渡到积分。** 对非负连续函数 <script type="math/tex">f</script>，用每个像块上 <script type="math/tex">f</script> 的上确界乘体积上界。随着网格加细，像块直径也一致趋零，黎曼和给出

<script type="math/tex; mode=display">\begin{gathered}\int_{h(C)}f(x)\thinspace dx\\\le\int_C f(h(t))|\det Dh(t)|\thinspace dt.\end{gathered}</script>

对逆映射用同样的不等式，取被积函数 <script type="math/tex">g(t)=f(h(t))|\det Dh(t)|</script>。由链式法则，

<script type="math/tex; mode=display">\begin{gathered}|\det Dh(t)|\\=\dfrac1{|\det Dh^{-1}(h(t))|}.\end{gathered}</script>

两个体积倍率恰好抵消，得到反向不等式。最后把一般连续函数拆成正部与负部之差。

### 边界为什么可以单独处理

上述小格计算直接适用于内部的有限立方体并。推广时要说明舍去边界不会损失体积。

由于 <script type="math/tex">E</script> 紧且包含在开集 <script type="math/tex">\Omega</script> 内，可以用有限个闭球覆盖它，使每个球都在 <script type="math/tex">\Omega</script> 内。导数在各球上有界，因而映射在各球上满足 Lipschitz 估计。体积为零的边界可用总体积任意小的小立方体覆盖，它们的像所需的覆盖体积至多多出一个固定倍数，所以 <script type="math/tex">\varphi(\partial E)</script> 仍为零体积。

连续像 <script type="math/tex">\varphi(E)</script> 紧，内点的像因局部可逆而属于像集内部。因此 <script type="math/tex">\partial\varphi(E)\subseteq\varphi(\partial E)</script>，像集也是若尔当可测的。用内部网格逐渐覆盖 <script type="math/tex">U</script>，留下的边界薄层及其像的体积都趋零，连续被积函数有界，遗漏的积分也趋零。这就把内部结论推广到了 <script type="math/tex">E</script>。无界区域或存在奇点的积分还要另外检查收敛条件。

### 自测：局部倍率正确，为什么总长度翻倍

在 <script type="math/tex">E=[-1,1]</script> 上取 <script type="math/tex">\varphi(t)=t^2</script>，令 <script type="math/tex">f\equiv1</script>。直接计算像集的长度，再计算行列式绝对值的积分。两个结果为什么不同？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分别看零点左右两段各覆盖了哪一段。去掉零点能解决重复覆盖吗？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

像集为 <script type="math/tex">[0,1]</script>，长度是 <script type="math/tex">1</script>。但

<script type="math/tex; mode=display">\int_{-1}^1|2t|\thinspace dt=2.</script>

零点的导数为零，而且整个内部缺少单射性。即使单独去掉零点，左右两段仍各自覆盖一次 <script type="math/tex">(0,1)</script>。积分把两次覆盖都计入了。若只取 <script type="math/tex">[0,1]</script> 这一支，内部满足条件，体积倍率的积分就回到 <script type="math/tex">1</script>。

</details>

[上一篇：函数极限进阶：斯特林公式与周期平均](/notes/engineering-math-limits-10/) · [下一篇：导数的概念：从割线斜率到局部线性近似](/notes/engineering-math-derivatives-01/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
