---
title: 定积分的定义：黎曼和、达布判据与取样误差
date: 2026-12-29 10:30:00
description: 从两个矩形开始，证明任意细分下的黎曼和收敛。用达布上下和辨别可积性，再处理非等距取样、移动上限和振荡误差。
categories: [工科数学分析]
tags: [定积分, 黎曼和, 可积性]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/riemann-rectangles.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

在单位正方形里画出 <script type="math/tex">y=x</script>。对角线下方的三角形面积是 <script type="math/tex">\frac12</script>。如果只许用两个等宽矩形去量，同一条直线为什么能量出 <script type="math/tex">\frac14</script> 和 <script type="math/tex">\frac34</script> 两个答案？

![直线下的矩形近似，依次比较两格左端取样、两格右端取样和八格右端取样](/images/engineering-math/riemann-rectangles.webp)

*图 1　红点决定每格的高度。左图第一格的高度为零。中图改取右端，两个矩形都高出了直线。右图把多算的部分分散到八个小三角形里。*

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先把每格的宽写下来，再读红点的纵坐标。右图每个小三角形的底和高各是多少？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

左图两格的高度为 <script type="math/tex">0,\frac12</script>，总面积是 <script type="math/tex">\frac12(0+\frac12)=\frac14</script>。中图的高度为 <script type="math/tex">\frac12,1</script>，总面积是 <script type="math/tex">\frac34</script>。

右图每格宽 <script type="math/tex">\frac18</script>，第 <script type="math/tex">k</script> 格高 <script type="math/tex">\frac k8</script>，所以总面积是

<script type="math/tex; mode=display">\frac{1+2+\cdots+8}{64}=\frac9{16}.</script>

每格多算 <script type="math/tex">\frac12(\frac18)^2</script>，八格合计多算 <script type="math/tex">\frac1{16}</script>。若改画 <script type="math/tex">y=1-x</script>，左端成了最高点，左右估计的大小就会互换。

</details>

## 任意取样的黎曼和与达布可积判据

### 从一块矩形读出三个符号

把 <script type="math/tex">[a,b]</script> 切成 <script type="math/tex">n</script> 段，分割 <script type="math/tex">P</script> 包含 <script type="math/tex">n+1</script> 个分点，按顺序写成 <script type="math/tex">a=x_0\lt x_1\lt \cdots\lt x_n=b</script>。在第 <script type="math/tex">i</script> 段 <script type="math/tex">J_i=[x_{i-1},x_i]</script> 内任选一点 <script type="math/tex">\xi_i</script>。

| 记号 | 几何意义 | 图中第二幅的第 2 格 |
|---|---|---|
| <script type="math/tex">\Delta x_i</script> | 格宽 | <script type="math/tex">\frac12</script> |
| <script type="math/tex">\xi_i</script> | 取样位置 | <script type="math/tex">1</script> |
| <script type="math/tex">f(\xi_i)</script> | 带符号的高 | <script type="math/tex">1</script> |

宽度 <script type="math/tex">\Delta x_i=x_i-x_{i-1}</script>。将各格的宽乘以对应的高，再相加，得到黎曼和。分割的细度用其中最大的格宽 <script type="math/tex">\lambda</script> 衡量。

<script type="math/tex; mode=display">\begin{gathered}S(P,\xi)=\sum_{i=1}^n f(\xi_i)\thinspace \Delta x_i,\\ \lambda=\max_i\Delta x_i.\end{gathered}</script>

例如在 <script type="math/tex">[0,3]</script> 上取常函数 <script type="math/tex">f=2</script>。各格宽度之和永远是 <script type="math/tex">3</script>，所以任意分割、任意取点的和都等于 <script type="math/tex">6</script>。

**自测**　只把 <script type="math/tex">[0,\frac12]</script> 越分越细，右半边始终保留一格。对 <script type="math/tex">f(x)=x</script>，项数不断增加能保证结果唯一吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

固定左半边所有取点，只改变右半边那一个红点。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

右半边的格宽始终为 <script type="math/tex">\frac12</script>。若分别选左右端，两份和相差 <script type="math/tex">\frac12(1-\frac12)=\frac14</script>。即使左边有一万格，这个差仍在。要让每格都变细，需要 <script type="math/tex">\lambda\to0</script>。

</details>

### 定义中谁先选误差，谁后选取样点

设 <script type="math/tex">a\lt b</script>，<script type="math/tex">f</script> 在 <script type="math/tex">[a,b]</script> 上有界。给定任意 <script type="math/tex">\varepsilon\gt 0</script>，若总能找到 <script type="math/tex">\delta\gt 0</script>，使得**每一种**满足 <script type="math/tex">\lambda\lt \delta</script> 的分割和**每一种**合法取样都满足

<script type="math/tex; mode=display">|S(P,\xi)-I|\lt \varepsilon,</script>

那么 <script type="math/tex">f</script> 黎曼可积，记作 <script type="math/tex">I=\int_a^b f(x)\thinspace \mathrm dx</script>。这里 <script type="math/tex">I</script> 是事先固定的实数。<script type="math/tex">\delta</script> 可以依赖 <script type="math/tex">\varepsilon</script>，而取样点在确定 <script type="math/tex">\delta</script> 之后仍可随意选择。把积分变量 <script type="math/tex">x</script> 全部换成 <script type="math/tex">t</script>，数值不变。

**不用等分，证明 <script type="math/tex">\int_0^1x\thinspace \mathrm dx=\frac12</script>。** 第 <script type="math/tex">i</script> 格的精确面积是梯形面积。其平均高度 <script type="math/tex">m_i=\frac{x_{i-1}+x_i}2</script> 与任意取样高度 <script type="math/tex">\xi_i</script> 的距离最多为半个格宽。

<script type="math/tex; mode=display">\begin{gathered}\left|S(P,\xi)-\frac12\right|\\\le\sum_i|\xi_i-m_i|\Delta x_i\\\le\frac12\sum_i(\Delta x_i)^2\\\le\frac{\lambda}2\sum_i\Delta x_i=\frac{\lambda}2.\end{gathered}</script>

取 <script type="math/tex">\delta=2\varepsilon</script> 即可。最后一步只用了每一格宽度不超过 <script type="math/tex">\lambda</script>，总宽等于 <script type="math/tex">1</script>。

**为什么可积必须有界？** 即使从定义里拿掉有界性，只要所有细分和都靠近同一个有限值，也能把它推回来。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

令 <script type="math/tex">\varepsilon=1</script>，固定一份足够细的有限分割。若函数无界，能否把问题集中到一格？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

若每一格都有界，取有限个界中的最大值就能控制全段。因此至少有一格上 <script type="math/tex">|f|</script> 无界。记该格宽为 <script type="math/tex">h\gt 0</script>，其余格的贡献固定为 <script type="math/tex">C</script>。

选点使 <script type="math/tex">h|f(\xi)|\gt |C-I|+1</script>，由反三角不等式得 <script type="math/tex">|C+hf(\xi)-I|\gt 1</script>，与定义冲突。

</details>

### 积分、面积和路程怎样区分

横轴下方的矩形在黎曼和里给出负贡献。要量几何面积，先对高度取绝对值。要算直线运动的路程，先对速度取绝对值。

| 要求的量 | 对应的积分 |
|---|---|
| 带符号面积 | <script type="math/tex">\int_a^b f(x)\thinspace \mathrm dx</script> |
| 几何总面积 | <script type="math/tex">\int_a^b \lvert f(x)\rvert\thinspace \mathrm dx</script> |
| 位移 | <script type="math/tex">\int_a^b v(t)\thinspace \mathrm dt</script> |
| 路程 | <script type="math/tex">\int_a^b \lvert v(t)\rvert\thinspace \mathrm dt</script> |
| 沿直线做功 | <script type="math/tex">\int_a^b F(x)\thinspace \mathrm dx</script> |

做功时先确定坐标正方向，<script type="math/tex">F(x)</script> 表示力在该方向上的有符号分量。例如先走两米再原路返回，位移为零，路程为四米。

### 只检查右端点会漏掉什么

在 <script type="math/tex">[0,1]</script> 上定义狄利克雷函数 <script type="math/tex">D=1_{\mathbb Q}</script>，有理点取 <script type="math/tex">1</script>，无理点取 <script type="math/tex">0</script>。等分成 <script type="math/tex">n</script> 格，第一次全取右端，第二次从每格左端起向右走格宽的 <script type="math/tex">\frac1{\sqrt2}</script>。两个和各是多少？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

比较 <script type="math/tex">\frac kn</script> 和 <script type="math/tex">\frac{k-1}n+\frac1{n\sqrt2}</script> 的有理性。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一组取点全是有理数，故和为 <script type="math/tex">n\cdot\frac1n=1</script>。第二组每点都是有理数加非零的无理数，故和为 <script type="math/tex">0</script>。两组的最大格宽都趋于零，极限却不同，所以 <script type="math/tex">D</script> 不可积。

</details>

**变式**　只在 <script type="math/tex">x=\frac12</script> 处取 <script type="math/tex">1</script>，其他位置一概取 <script type="math/tex">0</script>，结论如何？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

如果这个点恰好落在分界线上，它最多能被几格选中？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

最多被左右两格同时选中。最大格宽为 <script type="math/tex">d</script> 时，所有黎曼和都介于 <script type="math/tex">0</script> 和 <script type="math/tex">2d</script> 之间。于是函数可积，积分为零。

</details>

### 达布上下和怎样一次管住全部取点

对每个 <script type="math/tex">J_i</script>，记 <script type="math/tex">m_i=\inf_{x\in J_i}f(x)</script>，<script type="math/tex">M_i=\sup_{x\in J_i}f(x)</script>。即使函数取不到这两个界，也有

<script type="math/tex; mode=display">\begin{gathered}L(P)=\sum_i m_i\Delta x_i,\\ U(P)=\sum_i M_i\Delta x_i,\\ L(P)\le S(P,\xi)\le U(P).\end{gathered}</script>

增添分点后，子区间内的取值范围只会缩小，所以下和不减、上和不增。把两份分割的分点合并，立即得到任意一份下和都不超过另一份上和。

**达布判据**　有界函数可积，当且仅当对任意 <script type="math/tex">\varepsilon\gt 0</script>，存在一份分割使 <script type="math/tex">U(P)-L(P)\lt \varepsilon</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

定义要求每一份足够细的分割都合格，判据却只找一份。把好分割 <script type="math/tex">P</script> 的分点插进另一份分割 <script type="math/tex">Q</script>，到底会影响多少格？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

若上下和之差可任意小，则全部下和的上确界等于全部上和的下确界，记为 <script type="math/tex">I</script>。先取 <script type="math/tex">U(P)-L(P)\lt \frac\varepsilon2</script>。设 <script type="math/tex">|f|\le B</script>，<script type="math/tex">B\gt 0</script>，<script type="math/tex">P</script> 有 <script type="math/tex">m</script> 个内分点。

把这些点插入 <script type="math/tex">Q</script>，只有在内部被切开的格子需要重新取样，它们的总宽不超过 <script type="math/tex">m\lambda_Q</script>。每单位宽度的高度变化不超过 <script type="math/tex">2B</script>。细分后的和与 <script type="math/tex">I</script> 都在 <script type="math/tex">L(P),U(P)</script> 之间，因此

<script type="math/tex; mode=display">\begin{gathered}|S(Q,\xi)-I|\\\le U(P)-L(P)+2Bm\lambda_Q.\end{gathered}</script>

取 <script type="math/tex">\lambda_Q\lt \frac{\varepsilon}{4B(m+1)}</script> 即可。

反过来，若所有足够细的和与 <script type="math/tex">I</script> 相差小于 <script type="math/tex">\frac\varepsilon3</script>，固定这样一份分割。各格可以独立选点逼近上、下确界，且格数有限。因此 <script type="math/tex">U-L\le\frac{2\varepsilon}3\lt \varepsilon</script>。

</details>

**连续函数。** 闭区间上的连续函数一致连续。把格宽统一缩小，使每格的振幅至多为 <script type="math/tex">\frac{\varepsilon}{2(b-a)}</script>，乘以总长后，上下和之差至多为 <script type="math/tex">\frac\varepsilon2</script>。

**仅有限个间断点的有界函数。** 先用总长小于 <script type="math/tex">\frac{\varepsilon}{4B}</script> 的短区间把所有间断点盖在相对内部。这部分的振幅至多为 <script type="math/tex">2B</script>，贡献小于 <script type="math/tex">\frac\varepsilon2</script>。其余有限段闭区间按连续情形细分，再合并分点。

### 无穷多个尖峰为什么也能积

在 <script type="math/tex">[0,1]</script> 上定义 Thomae 函数 <script type="math/tex">T</script>。内部的有理点写成最简分数 <script type="math/tex">\frac pq</script>，令 <script type="math/tex">T(\frac pq)=\frac1q</script>，无理点和两个端点取零。它在每个内部有理点都不连续，积分却等于零。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

给定高度门槛 <script type="math/tex">\frac\varepsilon2</script>，有多少个尖峰不低于它？先试 <script type="math/tex">\varepsilon=\frac12</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

此时 <script type="math/tex">q\le4</script>，只有 <script type="math/tex">\frac14,\frac13,\frac12,\frac23,\frac34</script> 五个内部点符合要求。一般地，<script type="math/tex">q\le\frac2\varepsilon</script>，每个分母又只有有限个可选分子。

用总长小于 <script type="math/tex">\frac\varepsilon2</script> 的短区间包住这些点，保证它们处于覆盖内部。以边界作分点，覆盖内的高度不超过 <script type="math/tex">1</script>，覆盖外不超过 <script type="math/tex">\frac\varepsilon2</script>，故上和小于 <script type="math/tex">\varepsilon</script>。每格都有无理点，下和恒为零。

狄利克雷函数在每格上都能达到 <script type="math/tex">1</script>，上下和之差恒为 <script type="math/tex">1</script>。两者的区别在于高峰能否集中到总长任意小的有限段内。

</details>

### 不用原函数计算平方曲线下的面积

用上下和证明 <script type="math/tex">x^2</script> 在 <script type="math/tex">[0,1]</script> 上可积，并求积分。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

等分 <script type="math/tex">n</script> 格。利用单调性找出上下和，再观察相减时只剩哪两端。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

上和取右端点，下和取左端点。由平方和公式，

<script type="math/tex; mode=display">\begin{gathered}U_n=\frac1{n^3}\sum_{k=1}^n k^2\\=\frac{(n+1)(2n+1)}{6n^2},\\ L_n=\frac1{n^3}\sum_{k=0}^{n-1} k^2\\=\frac{(n-1)(2n-1)}{6n^2}.\end{gathered}</script>

相减只剩 <script type="math/tex">\frac{n^2-0^2}{n^3}=\frac1n</script>，达布判据保证可积。两边都趋于 <script type="math/tex">\frac13</script>，所以积分为 <script type="math/tex">\frac13</script>。

</details>

## 和式极限中的格宽、取样误差与移动上限

### 把项号还原成横坐标

求 <script type="math/tex">\frac1n\sum_{k=1}^n\sqrt{1+\cos(\frac{k\pi}n)}</script> 在 <script type="math/tex">n\to\infty</script> 时的极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

令 <script type="math/tex">t_k=\frac kn</script>。先确定 <script type="math/tex">t_k</script> 落在哪一段，再决定半角公式开方后的符号。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

格宽为 <script type="math/tex">\frac1n</script>，连续函数 <script type="math/tex">\sqrt{1+\cos(\pi t)}</script> 的右端和趋于它在 <script type="math/tex">[0,1]</script> 上的积分。半角公式给出 <script type="math/tex">\sqrt2|\cos\frac{\pi t}2|</script>，在这段上余弦非负，因此

<script type="math/tex; mode=display">\int_0^1\sqrt2\cos\frac{\pi t}2\thinspace \mathrm dt=\frac{2\sqrt2}\pi.</script>

</details>

**两处近似分开算。** 求下列和式的极限。

<script type="math/tex; mode=display">\sum_{k=1}^n\frac{k}{n^2+k}\sin^2\frac{\pi(k-1)}n.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先把分母改成 <script type="math/tex">n^2</script>，再把正弦中的 <script type="math/tex">k-1</script> 改成 <script type="math/tex">k</script>。每次改动分别给出误差上界。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

分母改动造成的单项误差不超过 <script type="math/tex">\frac k{n^2}\cdot\frac1n</script>。设 <script type="math/tex">g(t)=\sin^2(\pi t)</script>，因 <script type="math/tex">|g^{\prime}|\le\pi</script>，移动取样点又至多产生 <script type="math/tex">\frac{k}{n^2}\cdot\frac\pi n</script> 的误差。

求和后总误差不超过 <script type="math/tex">\frac{(1+\pi)(n+1)}{2n^2}</script>，趋于零。余下的极限是 <script type="math/tex">I=\int_0^1 t\sin^2(\pi t)\thinspace \mathrm dt</script>。将 <script type="math/tex">t</script> 换成 <script type="math/tex">1-t</script>，高度不变，权重相加为 <script type="math/tex">1</script>，所以

<script type="math/tex; mode=display">2I=\int_0^1\sin^2(\pi t)\thinspace \mathrm dt=\frac12.</script>

答案为 <script type="math/tex">\frac14</script>。这里的 <script type="math/tex">\pi</script> 确保了关于中点反射后高度相同。

</details>

### 两种非等距分割

**平方分点。** 设 <script type="math/tex">x_k=\frac{k^2}{n^2}</script>，<script type="math/tex">k=0,1,\ldots,n</script>。按下式定义权重 <script type="math/tex">w_k</script>，求相应的极限。

<script type="math/tex; mode=display">\begin{gathered}w_k=\frac{2k-1}{n^2}+\frac1{n^2},\\ \lim_{n\to\infty}\sum_{k=1}^n\frac{w_k}{1+x_k}.\end{gathered}</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先算 <script type="math/tex">x_k-x_{k-1}</script>。多出来的权重乘以函数值后，总共会增加多少？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

实际格宽为 <script type="math/tex">\frac{2k-1}{n^2}</script>，最大格宽 <script type="math/tex">\frac{2n-1}{n^2}\to0</script>。多出的每项不超过 <script type="math/tex">\frac1{n^2}</script>，累计至多 <script type="math/tex">\frac1n</script>。故极限为 <script type="math/tex">\int_0^1\frac{\mathrm dx}{1+x}=\ln2</script>。

也可合并权重中的两项，改用 <script type="math/tex">t_k=\frac kn</script>，变成等分的右端和

<script type="math/tex; mode=display">\begin{gathered}\frac1n\sum_{k=1}^n\frac{2t_k}{1+t_k^2}\\\to\int_0^1\frac{2t}{1+t^2}\thinspace \mathrm dt.\end{gathered}</script>

用 <script type="math/tex">x=t^2</script> 换元，仍得 <script type="math/tex">\ln2</script>。

</details>

**等比分点。** 若 <script type="math/tex">b\gt 1</script>，令 <script type="math/tex">x_i=b^{\frac in}</script>，<script type="math/tex">i=0,\ldots,n</script>。相邻分点之差为 <script type="math/tex">(b^{\frac1n}-1)x_i</script>。例如 <script type="math/tex">b=4,n=2</script> 时，分点为 <script type="math/tex">1,2,4</script>，两格宽度分别为 <script type="math/tex">1,2</script>。

取 <script type="math/tex">\xi_i=\sqrt{x_ix_{i+1}}</script>，它位于对应格内。最大格宽不超过 <script type="math/tex">b(b^{\frac1n}-1)\to0</script>，于是

<script type="math/tex; mode=display">\begin{gathered}\lim_{n\to\infty}\sum_{i=0}^{n-1}(x_{i+1}-x_i)\sin\xi_i\\=\int_1^b\sin x\thinspace \mathrm dx=\cos1-\cos b.\end{gathered}</script>

### 两个看似求面积的和式

**组合数的端点项。** 对 <script type="math/tex">p\gt \frac12</script>，求

<script type="math/tex; mode=display">\lim_{n\to\infty}\left(\sum_{k=1}^n\binom nk^{-p}\right)^{n^p}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先找出底数里的 <script type="math/tex">1</script>，再从两端往里数。幂次 <script type="math/tex">n^p</script> 能放大到哪一层？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第 <script type="math/tex">n</script> 项为 <script type="math/tex">1</script>，第 <script type="math/tex">1,n-1</script> 项共 <script type="math/tex">2n^{-p}</script>，第 <script type="math/tex">2,n-2</script> 项合计 <script type="math/tex">O(n^{-2p})</script>。剩下至多 <script type="math/tex">n</script> 项，对应的组合数都不小于 <script type="math/tex">\binom n3</script>，总量为 <script type="math/tex">O(n^{1-3p})</script>。

由 <script type="math/tex">p\gt \frac12</script> 知 <script type="math/tex">1-3p\lt -p</script>。因此底数为 <script type="math/tex">1+2n^{-p}+o(n^{-p})</script>，取对数再乘 <script type="math/tex">n^p</script> 趋于 <script type="math/tex">2</script>，原极限为 <script type="math/tex">e^2</script>。

</details>

**独立增长的两个上限。** 当 <script type="math/tex">m,n</script> 各自趋于无穷，求 <script type="math/tex">\sum_{i=1}^m\sum_{j=1}^n\frac{(-1)^{i+j}}{i+j}</script> 的极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

用 <script type="math/tex">\frac1{i+j}=\int_0^1t^{i+j-1}\thinspace \mathrm dt</script> 拆开两个下标，先做有限等比求和。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

连同符号，幂函数变成 <script type="math/tex">t(-t)^{i-1}(-t)^{j-1}</script>。令 <script type="math/tex">A_k(t)=1-(-t)^k</script>，两次求和后得到

<script type="math/tex; mode=display">\int_0^1\frac{tA_m(t)A_n(t)}{(1+t)^2}\thinspace \mathrm dt.</script>

展开后，含高次幂的三项积分绝对值之和至多为 <script type="math/tex">\frac1{m+1}+\frac1{n+1}+\frac1{m+n+1}</script>，无需令 <script type="math/tex">m=n</script>。剩下

<script type="math/tex; mode=display">\int_0^1\frac{t}{(1+t)^2}\thinspace \mathrm dt=\ln2-\frac12.</script>

</details>

### 右端和与中点和的精度差在哪里

统一把误差记作精确积分减矩形和。对递增直线，右端矩形多算，所以误差为负。图 1 的中图中，每格多算了 <script type="math/tex">\frac18</script>。换成中点，每格左侧多出的三角形恰好填补右侧的缺口。

**右端取样。** 设 <script type="math/tex">f^{\prime}</script> 连续，格宽为 <script type="math/tex">h</script>，右端为 <script type="math/tex">r</script>。用右端切线近似曲线，常数项已算入矩形，一次项贡献为

<script type="math/tex; mode=display">\begin{gathered}\int_{r-h}^r f^{\prime}(r)(x-r)\thinspace \mathrm dx\\=-\frac{h^2}2 f^{\prime}(r).\end{gathered}</script>

设 <script type="math/tex">\omega(h)</script> 是相距不超过 <script type="math/tex">h</script> 的两点间导数值之差的最大绝对值。由中值定理，单格线性近似的余差至多为 <script type="math/tex">\frac12h^2\omega(h)</script>。一致连续性保证 <script type="math/tex">\omega(h)\to0</script>。

在 <script type="math/tex">[0,1]</script> 取 <script type="math/tex">h=\frac1n</script>，记右端和为 <script type="math/tex">R_n</script>。累加再乘 <script type="math/tex">n</script> 后，余差至多为 <script type="math/tex">\frac12\omega(h)</script>，主项成为导数的积分和，故

<script type="math/tex; mode=display">\begin{gathered}\lim_{n\to\infty}n\left(\int_0^1 f-R_n\right)\\=\frac{f(0)-f(1)}2.\end{gathered}</script>

**中点取样。** 设 <script type="math/tex">f^{\prime\prime}</script> 连续，格中点为 <script type="math/tex">m</script>，写 <script type="math/tex">u=x-m</script>。泰勒展开中的一次项关于中点为奇函数，积分为零。二次项给出

<script type="math/tex; mode=display">\begin{gathered}\frac{f^{\prime\prime}(m)}2\int_{-\frac h2}^{\frac h2}u^2\thinspace \mathrm du\\=\frac{h^3}{24}f^{\prime\prime}(m).\end{gathered}</script>

余差至多为 <script type="math/tex">\frac{h^3}{24}\omega_{f^{\prime\prime}}(h)</script>，其中 <script type="math/tex">\omega_{f^{\prime\prime}}</script> 衡量二阶导的变化。取 <script type="math/tex">h=\frac{b-a}n</script>，记中点和为 <script type="math/tex">M_n</script>。累加并乘 <script type="math/tex">n^2</script> 后，余差趋于零，留下

<script type="math/tex; mode=display">\begin{gathered}\lim_{n\to\infty}n^2\left(\int_a^b f-M_n\right)\\=\frac{(b-a)^2}{24}\int_a^b f^{\prime\prime}(x)\thinspace \mathrm dx\\=\frac{(b-a)^2}{24}[f^{\prime}(b)-f^{\prime}(a)].\end{gathered}</script>

用 <script type="math/tex">x^2</script> 在单位区间只取一格核对。精确值减中点值为 <script type="math/tex">\frac13-\frac14=\frac1{12}</script>，正好等于 <script type="math/tex">\frac2{24}</script>。

### 格数变成平方，上限也在移动

设 <script type="math/tex">S_n(p)=\frac1n\sum_{k=1}^{n^2}(1+\frac kn)^{-p}</script>。证明 <script type="math/tex">S_n(2)\to1</script>、<script type="math/tex">S_n(1)\to+\infty</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

格宽为 <script type="math/tex">\frac1n</script>，总长为 <script type="math/tex">n</script>。用递减函数的左右端和夹住积分，观察两列矩形相减后剩下哪几项。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

记 <script type="math/tex">g_p(x)=(1+x)^{-p}</script>。右端和在下，左端和在上。两者只差首尾两项，故

<script type="math/tex; mode=display">\begin{gathered}0\le\int_0^n g_p(x)\thinspace \mathrm dx-S_n(p)\\\le\frac{g_p(0)-g_p(n)}n\le\frac1n.\end{gathered}</script>

当 <script type="math/tex">p=2</script> 时，积分为 <script type="math/tex">1-\frac1{1+n}</script>，故和趋于 <script type="math/tex">1</script>。当 <script type="math/tex">p=1</script> 时，<script type="math/tex">S_n(1)\ge\ln(1+n)-\frac1n</script>，故发散到正无穷。这里需要的是对变化区间仍然有效的误差界。

</details>

### 避开零点取样能否恢复可积性

设 <script type="math/tex">p\gt 0</script>，在 <script type="math/tex">0\lt x\le1</script> 上令 <script type="math/tex">f(x)=x^{-p}</script>，另设 <script type="math/tex">f(0)=0</script>。记 <script type="math/tex">S_n=\frac1n\sum_{k=1}^nf(\frac kn)</script>。下列哪项成立？

- A　若 <script type="math/tex">0\lt p\lt 1</script>，则 <script type="math/tex">f</script> 在 <script type="math/tex">[0,1]</script> 上黎曼可积。
- B　<script type="math/tex">S_n</script> 收敛当且仅当 <script type="math/tex">p\lt 1</script>，此时极限为 <script type="math/tex">\frac1{1-p}</script>。
- C　<script type="math/tex">p=1</script> 时 <script type="math/tex">S_n</script> 收敛。
- D　<script type="math/tex">p\ge1</script> 时改变 <script type="math/tex">f(0)</script> 可使 <script type="math/tex">S_n</script> 收敛。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

每个取样点都大于零。把同一组矩形分别放在取样点左右，利用单调性比较。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**选 B。** 对每个 <script type="math/tex">p\gt 0</script>，函数在零点附近无界，排除 A。所有取样点都避开零点，修改 <script type="math/tex">f(0)</script> 不影响任何一项，排除 D。

在 <script type="math/tex">[\frac1n,1]</script> 上用左端矩形，得到 <script type="math/tex">\int_{\frac1n}^1 x^{-p}\thinspace \mathrm dx\le S_n</script>。当 <script type="math/tex">p=1</script> 时下界为 <script type="math/tex">\ln n</script>，而和本身是调和和，排除 C。若 <script type="math/tex">p\gt 1</script>，下界为 <script type="math/tex">\frac{n^{p-1}-1}{p-1}</script>，也趋于无穷。

若 <script type="math/tex">0\lt p\lt 1</script>，用右端矩形并在第一格先截断再取极限，得到 <script type="math/tex">S_n\le\int_0^1x^{-p}\thinspace \mathrm dx=\frac1{1-p}</script>。上下界趋于同一个值。这里收敛的是特定取样和与反常积分。

</details>

### 振荡和的截断位置为何重要

每次转 <script type="math/tex">361^\circ</script>，转十次只偏离初始方向 <script type="math/tex">10^\circ</script>。在离散取样中，判断正弦能否相消，也要先去掉整圈。考虑正整数上限 <script type="math/tex">M_n</script> 和双重和

<script type="math/tex; mode=display">T_n=\frac1{n^2}\sum_{i=3n}^{7n}\sum_{j=1}^{M_n}\sin\frac{ij}{n^2}.</script>

若 <script type="math/tex">M_n=Mn</script>，<script type="math/tex">M</script> 为固定正整数，求和对应固定矩形 <script type="math/tex">[3,7]\times[0,M]</script>，多取一列的误差至多为 <script type="math/tex">\frac Mn</script>。若 <script type="math/tex">M_n=\lfloor e^n\rfloor</script>，矩形不断扩张，这个固定区域的证明就失去了依据。

**先精确求内和。** 令 <script type="math/tex">\theta=\frac i{n^2}</script>。利用相邻余弦作差可得

<script type="math/tex; mode=display">\begin{gathered}2\sin\frac\theta2\sum_{j=1}^{M_n}\sin(j\theta)\\=\cos\frac\theta2-\cos\left((M_n+\frac12)\theta\right).\end{gathered}</script>

在 <script type="math/tex">3n\le i\le7n</script> 上，<script type="math/tex">\frac1{2n^2\sin(\frac\theta2)}=\frac1i+O(n^{-3})</script>，且 <script type="math/tex">\cos\frac\theta2=1+O(n^{-2})</script>。这些估计对全部项统一成立。选整数 <script type="math/tex">k_n</script>，使

<script type="math/tex; mode=display">\begin{gathered}\delta_n=\frac{M_n+\frac12}{n^2}-2k_n\pi,\\ \delta_n\in[-\pi,\pi).\end{gathered}</script>

将倒数和与 <script type="math/tex">\int_3^7\frac{\mathrm dx}x</script> 比较，误差至多为 <script type="math/tex">\frac1{3n}</script>。于是

<script type="math/tex; mode=display">\begin{gathered}T_n=\ln\frac73-\sum_{i=3n}^{7n}\frac{\cos(i\delta_n)}i\\+O\left(\frac1n\right).\end{gathered}</script>

**情况一**　若 <script type="math/tex">n|\delta_n|\to\infty</script>，证明余弦和趋于零。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先控制不带权重的部分和，再用分部求和把递减权重加回去。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

记 <script type="math/tex">\delta=\delta_n\ne0</script>、<script type="math/tex">C_j=\sum_{i=p}^j\cos(i\delta)</script>。用恒等式

<script type="math/tex; mode=display">\begin{gathered}2\sin\frac\delta2\cos(i\delta)\\=\sin\left(i\delta+\frac\delta2\right)\\-\sin\left(i\delta-\frac\delta2\right)\end{gathered}</script>

求和只剩首尾。由 <script type="math/tex">0\le t\le\frac\pi2</script> 时 <script type="math/tex">\sin t\ge\frac{2t}\pi</script>，有 <script type="math/tex">|C_j|\le\frac1{|\sin(\frac\delta2)|}\le\frac\pi{|\delta|}</script>。

设 <script type="math/tex">C_{p-1}=0</script>，把余弦换成 <script type="math/tex">C_i-C_{i-1}</script>，整理得到

<script type="math/tex; mode=display">\begin{gathered}\sum_{i=p}^q\frac{\cos(i\delta)}i\\=\frac{C_q}q+\sum_{j=p}^{q-1}\frac{C_j}{j(j+1)}.\end{gathered}</script>

由 <script type="math/tex">\frac1{j(j+1)}=\frac1j-\frac1{j+1}</script> 可知，右侧各系数非负，总和为 <script type="math/tex">\frac1p</script>。取 <script type="math/tex">p=3n,q=7n</script>，带权和的绝对值至多为 <script type="math/tex">\frac\pi{3n|\delta_n|}</script>。在给定条件下，它趋于零，故 <script type="math/tex">T_n\to\ln\frac73</script>。

</details>

**情况二**　若沿一条子列有 <script type="math/tex">n\delta_n\to c</script>，极限如何变化？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

写成 <script type="math/tex">t_i=\frac in</script>，把 <script type="math/tex">\cos(t_i n\delta_n)</script> 换成 <script type="math/tex">\cos(t_i c)</script>。由于 <script type="math/tex">3\le t_i\le7</script>，可以统一估计所有误差。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

余弦的变化至多为 <script type="math/tex">7|n\delta_n-c|</script>，而权重 <script type="math/tex">\frac1i</script> 的总和有界。因此沿此子列，

<script type="math/tex; mode=display">T_n\to\int_3^7\frac{1-\cos(ct)}t\thinspace \mathrm dt.</script>

例如取 <script type="math/tex">M_n</script> 为最接近 <script type="math/tex">2\pi n^2</script> 的整数，就有 <script type="math/tex">|\delta_n|\le\frac1{n^2}</script>，此时极限为零。

</details>

**两种增长速度几乎相同的截断。** 取

<script type="math/tex; mode=display">\begin{gathered}k_n=\left\lfloor\frac{e^n}{2\pi n^2}\right\rfloor,\\ M_n=\lfloor2\pi n^2k_n+cn\rfloor.\end{gathered}</script>

忽略有限个初始项，<script type="math/tex">M_n</script> 与 <script type="math/tex">e^n</script> 之比趋于 <script type="math/tex">1</script>，同时 <script type="math/tex">n\delta_n\to c</script>。取 <script type="math/tex">c=0</script> 得零，取 <script type="math/tex">c=\frac\pi5</script> 得严格正值。两组上限的相对误差都趋于零，极限却不同。

这个反例说明，仅凭上限的增长速度无法确定振荡和的极限。对指定的 <script type="math/tex">\lfloor e^n\rfloor</script>，上面两条是带条件的结论，不能直接断言极限为 <script type="math/tex">\ln\frac73</script>，也不能由改动截断的例子断言原极限不存在。

[上一篇：不定积分自测：原函数存在性、可积性与分支](/notes/engineering-math-indefinite-integrals-05/) · [下一篇：定积分的性质：中值定理、积分不等式与最佳常数](/notes/engineering-math-definite-integrals-02/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
