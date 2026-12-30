---
title: 定积分的性质：中值定理、积分不等式与最佳常数
date: 2026-12-29 10:30:01
description: 从平均高度出发，辨析权重的符号和单调性，用平方、配对与端点条件建立积分不等式，并找出等号函数。
categories: [工科数学分析]
tags: [定积分, 积分中值定理, 积分不等式]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/mean-square-gap.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

把 <script type="math/tex">[0,2]</script> 上曲线 <script type="math/tex">y=x^2</script> 下方的面积重新铺成一个等宽矩形。面积是 <script type="math/tex">\frac83</script>，底边长为 <script type="math/tex">2</script>，矩形的高度就是 <script type="math/tex">\frac43</script>。曲线上真的有一个点恰好这么高吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先解 <script type="math/tex">x^2=\frac43</script>。再把曲线换成台阶，前半段取零，后半段取二，分界点归后半段。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

抛物线在 <script type="math/tex">x=\frac2{\sqrt3}</script> 处达到平均高度。台阶函数的平均高度为 <script type="math/tex">1</script>，它却只取 <script type="math/tex">0</script> 和 <script type="math/tex">2</script>。积分能算出平均值，能否取到这个值还要看函数的性质。

</details>

## 积分的比较、平均值与单调权重

### 先确定方向，再比较大小

以下默认 <script type="math/tex">a\lt b</script>，记 <script type="math/tex">L=b-a</script>，<script type="math/tex">J(f)=\int_a^b f(x)\thinspace \mathrm dx</script>。涉及的函数在对应区间上可积。用同一份分割和取样点写出黎曼和，就能看出常数、线性和保序这几条性质。

| 性质 | 关系 |
|---|---|
| 反向变号 | <script type="math/tex">\int_b^a f=-J(f)</script> |
| 同端点 | <script type="math/tex">\int_a^a f=0</script> |
| 常数 | <script type="math/tex">J(1)=L</script> |
| 常数倍 | <script type="math/tex">J(\alpha f)=\alpha J(f)</script> |
| 函数相加 | <script type="math/tex">J(f+g)=J(f)+J(g)</script> |
| 区间可加 | <script type="math/tex">J(f)=\int_a^c f+\int_c^b f</script> |
| 保序 | <script type="math/tex">f\le g\Rightarrow J(f)\le J(g)</script> |
| 估值 | <script type="math/tex">mL\le J(f)\le ML</script> |
| 绝对值 | <script type="math/tex">\lvert J(f)\rvert\le J(\lvert f\rvert)</script> |

区间可加来自在 <script type="math/tex">c</script> 处分开再合并分割。若 <script type="math/tex">c</script> 落在区间外，须保证延伸出去的部分也可积。上下限交换后，比较不等式随积分变号而反向。

估值用到 <script type="math/tex">m\le f\le M</script>。对 <script type="math/tex">-|f|\le f\le|f|</script> 积分就得到绝对值不等式。要证明某个积分趋于零，可以先用区间长度乘以被积函数绝对值的上界。

### 从平均高度找到中值点

若 <script type="math/tex">f\in C[a,b]</script>，它有最小值 <script type="math/tex">m</script> 与最大值 <script type="math/tex">M</script>。估值后除以 <script type="math/tex">L\gt 0</script>，得到

<script type="math/tex; mode=display">m\le\bar f=\frac1L\int_a^b f(x)\thinspace \mathrm dx\le M.</script>

若 <script type="math/tex">f</script> 非恒定，某处高于最小值，连续性使附近一小段都高于最小值，所以平均值严格大于 <script type="math/tex">m</script>。同理它严格小于 <script type="math/tex">M</script>。介值定理保证存在 <script type="math/tex">\xi\in(a,b)</script> 使

<script type="math/tex; mode=display">\int_a^b f(x)\thinspace \mathrm dx=f(\xi)(b-a).</script>

若 <script type="math/tex">f</script> 恒定，任意内点都可以。这里 <script type="math/tex">\xi</script> 是函数达到平均高度的位置，通常与区间中点不同。

**加权平均。** 设 <script type="math/tex">w\ge0</script> 可积且 <script type="math/tex">J(w)\gt 0</script>。由 <script type="math/tex">mw\le fw\le Mw</script> 积分，得到

<script type="math/tex; mode=display">m\le\frac{J(fw)}{J(w)}\le M.</script>

因此有 <script type="math/tex">\xi\in[a,b]</script> 使 <script type="math/tex">J(fw)=f(\xi)J(w)</script>。若 <script type="math/tex">w</script> 在内部恒正且 <script type="math/tex">f</script> 连续非恒定，这个值严格介于两界之间，中值点可以取在内部。

**自测**　在 <script type="math/tex">[0,2]</script> 上取 <script type="math/tex">f(x)=x</script>。权重由 <script type="math/tex">1</script> 改成 <script type="math/tex">x</script>，中值点怎样移动？若权重可以变号，上面的比较仍然成立吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先算总权重。再试 <script type="math/tex">[0,1]</script> 上的 <script type="math/tex">f(x)=x</script>、<script type="math/tex">w(x)=10x-4</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在 <script type="math/tex">[0,2]</script> 上，两种权重的积分都是 <script type="math/tex">2</script>。等权时分子为 <script type="math/tex">2</script>，故 <script type="math/tex">\xi=1</script>。以 <script type="math/tex">x</script> 加权时分子为 <script type="math/tex">\int_0^2x^2\thinspace \mathrm dx=\frac83</script>，故 <script type="math/tex">\xi=\frac43</script>。

在 <script type="math/tex">[0,1]</script> 的变号例子中，总权重为 <script type="math/tex">1</script>，而 <script type="math/tex">\int_0^1x(10x-4)\thinspace \mathrm dx=\frac43</script>。这个平均值超出了 <script type="math/tex">[0,1]</script>。在权重为负的那一段，乘法改变了不等号方向。

</details>

### 积分为零，能否推出每一点都为零

设 <script type="math/tex">f</script> 在 <script type="math/tex">[0,1]</script> 上连续，且 <script type="math/tex">\int_0^1 f(x)^2\thinspace \mathrm dx=0</script>。证明 <script type="math/tex">f</script> 恒为零。去掉平方或连续性会怎样？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

假设有一点 <script type="math/tex">c</script> 满足 <script type="math/tex">f(c)\ne0</script>。试在平方曲线下放进一个有正面积的小矩形。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由连续性，在 <script type="math/tex">c</script> 附近一段长度为 <script type="math/tex">\ell\gt 0</script> 的区间上有 <script type="math/tex">|f(x)|\ge\frac{|f(c)|}2</script>。即使 <script type="math/tex">c</script> 是端点，也可以取单侧区间。因此

<script type="math/tex; mode=display">\int_0^1 f^2\ge\ell\frac{f(c)^2}4\gt 0,</script>

矛盾。平方保证各段面积不相消，连续性使一个非零点产生一段正面积。

去掉平方，取 <script type="math/tex">f(x)=x-\frac12</script>，正负面积恰好抵消。去掉连续性，令 <script type="math/tex">f(0)=1</script>，其余点取零，平方积分仍为零。

</details>

**多个函数能否共用一个点？** 若 <script type="math/tex">f_1,\ldots,f_n</script> 在 <script type="math/tex">[0,1]</script> 上连续非负，记 <script type="math/tex">A_i=\int_0^1 f_i</script>。要找同一个 <script type="math/tex">\xi</script> 使 <script type="math/tex">\prod_{i=1}^n f_i(\xi)\le\prod_{i=1}^n A_i</script>，可以先把它们的平均值调成相同的数。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

若某个 <script type="math/tex">A_i=0</script>，先单独考虑。其余情形对 <script type="math/tex">\sum_i\frac{f_i}{A_i}</script> 用中值定理。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

某个积分为零时，对应的非负连续函数恒为零，任取一点即可。否则各个 <script type="math/tex">\frac{f_i}{A_i}</script> 的积分都为 <script type="math/tex">1</script>。它们的和在某点等于 <script type="math/tex">n</script>。该点的算术平均为 <script type="math/tex">1</script>，几何平均不超过 <script type="math/tex">1</script>，乘回各分母即得结论。

</details>

### 单调因子与积分第二中值定理

设 <script type="math/tex">f</script> 连续，<script type="math/tex">g</script> 在 <script type="math/tex">[a,b]</script> 上有界单调，允许有跳点。存在 <script type="math/tex">\eta\in[a,b]</script>，使

<script type="math/tex; mode=display">\begin{gathered}\int_a^b fg\\=g(a)\int_a^\eta f+g(b)\int_\eta^b f.\end{gathered}</script>

第一中值定理寻找函数值，这里寻找的是把积分切成两段的位置。令 <script type="math/tex">F(x)=\int_a^x f(t)\thinspace \mathrm dt</script>，便能把截断积分看成连续函数 <script type="math/tex">F</script> 的值。

**证明**　选分割 <script type="math/tex">a=x_0\lt \cdots\lt x_m=b</script>。简记 <script type="math/tex">F_i=F(x_i)</script>、<script type="math/tex">g_i=g(x_i)</script>，并用 <script type="math/tex">\Delta F_i=F_i-F_{i-1}</script> 表示增量，<script type="math/tex">\Delta g_i</script> 同理。展开相邻乘积之差，逐段相加，利用 <script type="math/tex">F_0=0</script> 得

<script type="math/tex; mode=display">\begin{gathered}\sum_{i=1}^m g_{i-1}\Delta F_i\\=g(b)F(b)-\sum_{i=1}^m F_i\Delta g_i.\end{gathered}</script>

以 <script type="math/tex">f(x_{i-1})\Delta x_i</script> 近似 <script type="math/tex">\Delta F_i</script>，左侧变成 <script type="math/tex">fg</script> 的左端和。设最大格宽为 <script type="math/tex">\lambda</script>，<script type="math/tex">f</script> 在距离不超过 <script type="math/tex">\lambda</script> 的两点间最大变化为 <script type="math/tex">\omega_f(\lambda)</script>，总误差至多为 <script type="math/tex">L\sup|g|\cdot\omega_f(\lambda)</script>，由一致连续性可知它趋于零。单调有界函数可积，故左侧趋于 <script type="math/tex">J(fg)</script>。

若 <script type="math/tex">g</script> 恒定，公式直接成立。否则分母 <script type="math/tex">g(b)-g(a)</script> 非零，各权重 <script type="math/tex">\frac{\Delta g_i}{g(b)-g(a)}</script> 非负且和为一。于是右侧最后一项除以这个分母后，始终落在 <script type="math/tex">F</script> 的最小值和最大值之间。

由等式其极限存在，且仍在这个闭区间内。介值定理给出某个 <script type="math/tex">\eta</script> 使极限等于 <script type="math/tex">F(\eta)</script>。代回即得

<script type="math/tex; mode=display">\begin{gathered}J(fg)=g(a)F(\eta)\\+g(b)[F(b)-F(\eta)].\end{gathered}</script>

整个证明只用到 <script type="math/tex">g</script> 的增量同号，阶梯形权重也适用。

**应用**　若 <script type="math/tex">g\ge0</script> 且单调不增，怎样给 <script type="math/tex">\int_a^b g(x)\sin(tx)\thinspace \mathrm dx</script> 找一个与右端点 <script type="math/tex">b</script> 无关的界？设 <script type="math/tex">t\ne0</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把 <script type="math/tex">g(b)</script> 重新定义为零，既不影响积分，也不破坏单调性。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第二中值定理给出 <script type="math/tex">J(fg)=g(a)\int_a^\eta f</script>。若权重恒为 <script type="math/tex">1</script>，可取 <script type="math/tex">\eta=b</script>。对 <script type="math/tex">f(x)=\sin(tx)</script>，有

<script type="math/tex; mode=display">\begin{gathered}\left|\int_a^b g(x)\sin(tx)\thinspace \mathrm dx\right|\\=g(a)\left|\frac{\cos(ta)-\cos(t\eta)}t\right|\\\le\frac{2g(a)}{|t|}.\end{gathered}</script>

如果把左端点也向右移动且 <script type="math/tex">g(a)\to0</script>，这个界能统一控制所有 <script type="math/tex">b\gt a</script> 的尾段。

</details>

### 两个上限关于中点对称

设 <script type="math/tex">f</script> 在 <script type="math/tex">[0,2]</script> 连续且严格递增。对 <script type="math/tex">0\le x\le2</script>，定义

<script type="math/tex; mode=display">\begin{gathered}A(x)=\int_0^x f(t)\thinspace \mathrm dt\\+\int_0^{2-x}f(t)\thinspace \mathrm dt.\end{gathered}</script>

证明 <script type="math/tex">A</script> 仅在 <script type="math/tex">x=1</script> 处取最小值，并说明为什么 <script type="math/tex">\int_0^2f\gt 2\int_0^1 f</script>。若只要求单调不减，何时取等？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先写出 <script type="math/tex">A(0)</script> 和 <script type="math/tex">A(1)</script>。第二个上限对 <script type="math/tex">x</script> 求导时会产生负号。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

有 <script type="math/tex">A(2-x)=A(x)</script>，且 <script type="math/tex">A^{\prime}(x)=f(x)-f(2-x)</script>。当 <script type="math/tex">0\lt x\lt 1</script> 时导数为负，当 <script type="math/tex">1\lt x\lt 2</script> 时为正，所以唯一最小点是 <script type="math/tex">1</script>。代入 <script type="math/tex">A(0)\gt A(1)</script> 即得所求。

若 <script type="math/tex">f</script> 非减，两边之差等于 <script type="math/tex">\int_0^1[f(t+1)-f(t)]\thinspace \mathrm dt</script>。被积函数连续非负，等号要求每个 <script type="math/tex">t</script> 都有 <script type="math/tex">f(t+1)=f(t)</script>。特别地 <script type="math/tex">f(0)=f(1)=f(2)</script>，由单调性知 <script type="math/tex">f</script> 恒定。反过来常函数确实取等。

</details>

### 移动窗口里的积分保持不变

设 <script type="math/tex">f</script> 在 <script type="math/tex">\mathbb R</script> 上连续，<script type="math/tex">A(x)=\int_x^{x+2}f(t)\thinspace \mathrm dt</script>。判断下列命题。

- A　若 <script type="math/tex">2</script> 是 <script type="math/tex">f</script> 的周期，则 <script type="math/tex">A\equiv0</script>。
- B　若 <script type="math/tex">f(2-x)=-f(x)</script>，则 <script type="math/tex">A\equiv0</script>。
- C　<script type="math/tex">A</script> 为常数当且仅当对所有 <script type="math/tex">x</script> 都有 <script type="math/tex">f(x+2)=f(x)</script>。
- D　若 <script type="math/tex">A\equiv0</script>，则 <script type="math/tex">f(2-x)=-f(x)</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

窗口向右移动，右端增加一条，左端损失一条。先比较两条的高度，再检查 <script type="math/tex">A(0)</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**选 C。** 变限积分求导给出 <script type="math/tex">A^{\prime}(x)=f(x+2)-f(x)</script>。导数恒为零等价于周期条件。若还要 <script type="math/tex">A\equiv0</script>，需再有 <script type="math/tex">\int_0^2 f=0</script>。

A 取 <script type="math/tex">f\equiv1</script>，每个窗口的积分为 <script type="math/tex">2</script>。B 取 <script type="math/tex">f(x)=x-1</script>，关于 <script type="math/tex">1</script> 反对称，只能保证对称窗口的积分为零，实际 <script type="math/tex">A(x)=2x</script>。D 取 <script type="math/tex">f(x)=\cos(\pi x)</script>，每个窗口的积分都是零，但 <script type="math/tex">f(2-x)=f(x)</script>。

</details>

## 平方、配对与积分不等式的最佳常数

### 为什么从函数里减去平均值

设 <script type="math/tex">f</script> 在 <script type="math/tex">[0,1]</script> 上连续。证明 <script type="math/tex">\int_0^1 f^2\ge(\int_0^1 f)^2</script>，并确定等号成立的条件。

![平方函数偏离平均高度的正负面积相等，偏差平方后的两块面积都非负](/images/engineering-math/mean-square-gap.webp)

*图 1　左图取单位区间上的平方函数，平均高度为三分之一。蓝绿和橙色两块面积相等。右图将每个高度差平方，两边都给出正贡献。*

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

记 <script type="math/tex">m=\int_0^1 f</script>。先展开 <script type="math/tex">\int_0^1(f-c)^2</script>，看哪个常数 <script type="math/tex">c</script> 能让这个积分最小。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

因为区间长为 <script type="math/tex">1</script>，配方得到

<script type="math/tex; mode=display">\begin{gathered}\int_0^1(f-c)^2\\=\int_0^1 f^2-2cm+c^2\\=\int_0^1 f^2-m^2+(c-m)^2.\end{gathered}</script>

取 <script type="math/tex">c=m</script>，要证的差就是 <script type="math/tex">\int_0^1(f-m)^2</script>。它非负，且由连续性可知，取等当且仅当 <script type="math/tex">f\equiv m</script>。

</details>

若区间改成 <script type="math/tex">[0,2]</script>，取 <script type="math/tex">f=1</script> 就发现原式会变成 <script type="math/tex">2\ge4</script>。平均值应为积分的一半。对长度 <script type="math/tex">L</script> 的一般区间，展开 <script type="math/tex">\int_a^b(f-\bar f)^2\ge0</script> 得

<script type="math/tex; mode=display">\int_a^b f^2\ge\frac1L\left(\int_a^b f\right)^2.</script>

### 从一个平方推出柯西不等式

将 <script type="math/tex">J((f-\lambda g)^2)</script> 看成关于实数 <script type="math/tex">\lambda</script> 的非负二次式。若 <script type="math/tex">J(g^2)\gt 0</script>，取 <script type="math/tex">\lambda=\frac{J(fg)}{J(g^2)}</script> 使它最小，得到

<script type="math/tex; mode=display">J(fg)^2\le J(f^2)J(g^2).</script>

若 <script type="math/tex">J(g^2)=0</script>，原式关于 <script type="math/tex">\lambda</script> 的一次项也只能为零，否则总能选出一个使它为负的 <script type="math/tex">\lambda</script>。此时结论仍成立。对连续函数且 <script type="math/tex">g</script> 不恒为零，等号恰在 <script type="math/tex">f</script> 为 <script type="math/tex">g</script> 的常数倍时成立。一般可积函数可在孤立点改值，不能由等号推成处处相等。

在连续函数空间，<script type="math/tex">\langle f,g\rangle=J(fg)</script> 给出内积。减去平均值再平方对应方差的计算，而同一个内积也能用来比较两个函数的变化。

### 正函数与倒数的平均值之积

设 <script type="math/tex">0\lt m\le f\le M</script>，记 <script type="math/tex">A=\frac1L J(f)</script>、<script type="math/tex">B=\frac1L J(\frac1f)</script>。证明

<script type="math/tex; mode=display">1\le AB\le\frac{(m+M)^2}{4mM}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

下界把 <script type="math/tex">1</script> 拆成 <script type="math/tex">\sqrt f</script> 与其倒数的乘积。上界需要同时出现 <script type="math/tex">f</script> 和 <script type="math/tex">\frac1f</script>，可先造一个在 <script type="math/tex">m,M</script> 两端取零的二次式。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

对 <script type="math/tex">\sqrt f</script>、<script type="math/tex">\frac1{\sqrt f}</script> 用柯西不等式，得 <script type="math/tex">L^2\le L^2AB</script>。若 <script type="math/tex">f</script> 连续，下界取等当且仅当它恒定。

由 <script type="math/tex">(f-m)(M-f)\ge0</script>，展开再除以 <script type="math/tex">f</script>，得到 <script type="math/tex">f+\frac{mM}f\le m+M</script>。取平均后，

<script type="math/tex; mode=display">\begin{gathered}A+mMB\le m+M,\\4mMAB\le(A+mMB)^2.\end{gathered}</script>

第二行由 <script type="math/tex">(A-mMB)^2\ge0</script> 得到。两行合并即为上界。

当 <script type="math/tex">m\lt M</script> 时，上界取等要求函数几乎处处只取 <script type="math/tex">m,M</script>，且两种取值各占一半长度。例如 <script type="math/tex">m=1,M=3</script>，前后半段分别取 <script type="math/tex">1,3</script>，则 <script type="math/tex">A=2</script>、<script type="math/tex">B=\frac23</script>，乘积正好为 <script type="math/tex">\frac43</script>。

连续函数不能这样跳变，但可用一小段直线连接两段常值。由于 <script type="math/tex">f</script> 和倒数都有统一上界，过渡段的影响随长度趋于零。若 <script type="math/tex">m=M</script>，上下界均为 <script type="math/tex">1</script>。

</details>

### 两个已知积分怎样确定一条最合适的直线

在 <script type="math/tex">[0,1]</script> 上记 <script type="math/tex">A=\int_0^1f</script>、<script type="math/tex">B=\int_0^1xf</script>。只减去常数会用到第一项信息。要让第二项也参与，尝试直线 <script type="math/tex">g(x)=A+c(x-\frac12)</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

改变斜率不影响 <script type="math/tex">g</script> 的平均值。用 <script type="math/tex">\int_0^1xg=B</script> 解出 <script type="math/tex">c</script>，再展开 <script type="math/tex">\int_0^1(f-g)^2</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

有 <script type="math/tex">\int_0^1(x-\frac12)=0</script>，且 <script type="math/tex">\int_0^1(x-\frac12)^2=\frac1{12}</script>。因此

<script type="math/tex; mode=display">\begin{gathered}\int_0^1xg=\frac A2+\frac c{12}=B,\\c=12\left(B-\frac A2\right).\end{gathered}</script>

此时 <script type="math/tex">f-g</script> 与 <script type="math/tex">1,x</script> 的乘积积分都为零，因而与 <script type="math/tex">g</script> 也正交。平方展开给出

<script type="math/tex; mode=display">\begin{gathered}\int_0^1 f^2\ge\int_0^1 g^2\\=A^2+12\left(B-\frac A2\right)^2.\end{gathered}</script>

取 <script type="math/tex">f=g</script> 就能达到等号。若另有限制，例如要求非负或指定端点，还应检查这条直线能否满足限制。

</details>

当 <script type="math/tex">\int_0^1 f=0</script> 时，可以直接把 <script type="math/tex">\int_0^1xf</script> 改写成 <script type="math/tex">\int_0^1(x-\frac12)f</script>。柯西不等式给出的平方上界为 <script type="math/tex">\frac1{12}\int_0^1 f^2</script>。减去中点让直线的平方积分最小，正如两个数 <script type="math/tex">2,4</script> 同时减去 <script type="math/tex">3</script> 后平方和最小。

### 同向单调、反向单调与连乘估计

先只看两个位置 <script type="math/tex">x,y</script>。若 <script type="math/tex">u,v</script> 都递增或都递减，则

<script type="math/tex; mode=display">[u(x)-u(y)][v(x)-v(y)]\ge0.</script>

展开四项，分别对 <script type="math/tex">x,y</script> 在 <script type="math/tex">[a,b]</script> 上积分，得到 <script type="math/tex">2LJ(uv)-2J(u)J(v)\ge0</script>。因此同向时 <script type="math/tex">LJ(uv)\ge J(u)J(v)</script>，反向时不等号反转。

**练习一**　设 <script type="math/tex">f,g</script> 在 <script type="math/tex">[0,1]</script> 上同向单调，值都在 <script type="math/tex">[0,1]</script> 内，且积分同为 <script type="math/tex">m</script>。证明 <script type="math/tex">\int_0^1|f-g|\le\frac12</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

试着用 <script type="math/tex">f+g-2fg</script> 控制绝对值。先在 <script type="math/tex">f\ge g</script> 时作差。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

若 <script type="math/tex">f\ge g</script>，上界减去差为 <script type="math/tex">2g(1-f)\ge0</script>。另一种顺序只需交换两个字母。再用同向单调得到 <script type="math/tex">\int_0^1fg\ge m^2</script>，因此

<script type="math/tex; mode=display">\begin{gathered}\int_0^1|f-g|\\\le2m(1-m)\le\frac12.\end{gathered}</script>

</details>

**练习二**　令 <script type="math/tex">S_k(x)=1+x+\cdots+x^{k-1}</script>，<script type="math/tex">H_k=\sum_{j=1}^k\frac1j</script>。证明

<script type="math/tex; mode=display">\prod_{k=1}^{n-1}\left(\int_0^1\frac{S_k}{S_{k+1}}\thinspace \mathrm dx\right)\ge\frac1{H_n}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

逐项积分有 <script type="math/tex">\int_0^1S_k=H_k</script>，试着给第 <script type="math/tex">k</script> 个因子找下界 <script type="math/tex">\frac{H_k}{H_{k+1}}</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

<script type="math/tex">S_{k+1}</script> 递增。对 <script type="math/tex">x\gt 0</script>，<script type="math/tex">\frac{S_k}{x^k}</script> 为负次幂之和，随 <script type="math/tex">x</script> 增大而减小，因此 <script type="math/tex">\frac{S_k}{S_{k+1}}=\frac1{1+\frac{x^k}{S_k}}</script> 递减，在零点连续延拓。

两函数反向单调，故 <script type="math/tex">\int_0^1\frac{S_k}{S_{k+1}}</script> 乘以 <script type="math/tex">H_{k+1}</script> 不小于 <script type="math/tex">\int_0^1S_k=H_k</script>。连乘后中间因子约掉，只留下 <script type="math/tex">\frac{H_1}{H_n}=\frac1{H_n}</script>。

</details>

### 凸函数的平均高度被哪两条直线夹住

对可导凸函数，端点弦位于曲线上方，中点切线在曲线下方。积分时，中点切线的斜率项左右抵消。若记 <script type="math/tex">c=\frac{a+b}2</script>，便有

<script type="math/tex; mode=display">f(c)\le\frac{J(f)}L\le\frac{f(a)+f(b)}2.</script>

即使没有导数，也能用 <script type="math/tex">2f(c)\le f(x)+f(a+b-x)</script> 配对积分证明下界。仿射函数两侧都取等，凹函数的方向反转。对 <script type="math/tex">f(x)=x^2</script> 和 <script type="math/tex">[0,2]</script>，三个数依次为 <script type="math/tex">1,\frac43,2</script>。

反过来，若 <script type="math/tex">f</script> 二阶连续可导，并在每个足够小的对称区间 <script type="math/tex">[c-h,c+h]</script> 上满足中点下界，泰勒展开得

<script type="math/tex; mode=display">\begin{gathered}\frac1{2h}\int_{c-h}^{c+h}f(x)\thinspace \mathrm dx-f(c)\\=\frac{h^2}6 f^{\prime\prime}(c)+o(h^2).\end{gathered}</script>

左端非负，除以 <script type="math/tex">h^2</script> 再取极限可得 <script type="math/tex">f^{\prime\prime}(c)\ge0</script>。

### 从两个零端点出发，改进平方积分上界

设 <script type="math/tex">f\in C^1[a,b]</script> 且 <script type="math/tex">f(a)=f(b)=0</script>。同一个 <script type="math/tex">f(x)</script> 可从左端积到 <script type="math/tex">x</script>，也可从右端反向积到 <script type="math/tex">x</script>。两式分别取绝对值再相加，得到

<script type="math/tex; mode=display">2|f(x)|\le\int_a^b|f^{\prime}(t)|\thinspace \mathrm dt.</script>

若只知道 <script type="math/tex">f(0)=0</script>，对 <script type="math/tex">x\ge0</script> 可从左端走一次，用柯西不等式得 <script type="math/tex">f(x)^2\le x\int_0^x f^{\prime}(t)^2\thinspace \mathrm dt</script>。若两端值都未知，可以写出 <script type="math/tex">f(x)-f(y)</script>，再对 <script type="math/tex">y</script> 取平均。

**从四分之一到八分之一。** 在 <script type="math/tex">[0,1]</script> 上，记 <script type="math/tex">E=\int_0^1(f^{\prime})^2</script>。两端为零时，从两侧分别估计，有 <script type="math/tex">f(x)^2\le\min(x,1-x)E</script>。右边折线下是底为 <script type="math/tex">1</script>、高为 <script type="math/tex">\frac12</script> 的三角形，故 <script type="math/tex">\int_0^1 f^2\le\frac E4</script>。怎样把常数再减半？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

估计左半边的函数值时，只需要左半边的导数。把 <script type="math/tex">E</script> 按中点分为 <script type="math/tex">E_L+E_R</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在左半段，<script type="math/tex">f(x)^2\le xE_L</script>。在右半段，<script type="math/tex">f(x)^2\le(1-x)E_R</script>。分别积分得到

<script type="math/tex; mode=display">\begin{gathered}\int_0^{\frac12}f^2\le\frac{E_L}8,\\ \int_{\frac12}^1 f^2\le\frac{E_R}8.\end{gathered}</script>

合起来便是 <script type="math/tex">\int_0^1 f^2\le\frac18E</script>。

</details>

### 怎样证明最小常数恰为圆周率平方的倒数

仍设 <script type="math/tex">f(0)=f(1)=0</script>、<script type="math/tex">f^{\prime}</script> 连续。求使 <script type="math/tex">\int_0^1f^2\le C E</script> 恒成立的最小 <script type="math/tex">C</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

试 <script type="math/tex">u(x)=\sin(\pi x)</script>。要让平方 <script type="math/tex">(f^{\prime}-bf)^2</script> 在 <script type="math/tex">f=u</script> 时为零，应该怎样选 <script type="math/tex">b</script>？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

有 <script type="math/tex">\int_0^1u^2=\frac12</script>，<script type="math/tex">\int_0^1(u^{\prime})^2=\frac{\pi^2}2</script>，故 <script type="math/tex">C\ge\frac1{\pi^2}</script>。要证明这个数够用，在内部取 <script type="math/tex">b=\frac{u^{\prime}}u=\pi\cot(\pi x)</script>，则 <script type="math/tex">b^{\prime}+b^2=\frac{u^{\prime\prime}}u=-\pi^2</script>。

令 <script type="math/tex">J_\varepsilon=[\varepsilon,1-\varepsilon]</script>。展开平方，用 <script type="math/tex">2ff^{\prime}=(f^2)^{\prime}</script> 对交叉项分部积分。

<script type="math/tex; mode=display">\begin{gathered}\int_{J_\varepsilon}(f^{\prime}-bf)^2\\=\int_{J_\varepsilon}[(f^{\prime})^2-\pi^2f^2]\\-[bf^2]_\varepsilon^{1-\varepsilon}.\end{gathered}</script>

距最近端点为 <script type="math/tex">d</script> 时，导数有界给出 <script type="math/tex">|f|\le Md</script>，而 <script type="math/tex">|b|=O(\frac1d)</script>。边界项因此趋于零。左边非负，得到 <script type="math/tex">\int_0^1f^2\le\frac1{\pi^2}E</script>。

若取等，左侧随 <script type="math/tex">\varepsilon</script> 减小而不减，却趋于零，故每个截断区间上的平方积分都为零。连续性给出 <script type="math/tex">f^{\prime}-bf=0</script>，从而 <script type="math/tex">(\frac fu)^{\prime}=0</script>。全部等号函数为 <script type="math/tex">f(x)=A\sin(\pi x)</script>，端点值由连续性确定。

</details>

### 分部积分时，常数可以怎样帮忙

在同样的零端点条件下，估计 <script type="math/tex">(\int_0^1xf)^2</script>。把 <script type="math/tex">x</script> 的原函数写成 <script type="math/tex">\frac{x^2}2-c</script>，分部后有

<script type="math/tex; mode=display">\int_0^1xf=\int_0^1\left(c-\frac{x^2}2\right)f^{\prime}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

因为 <script type="math/tex">\int_0^1f^{\prime}=0</script>，每个 <script type="math/tex">c</script> 都可以。哪一个能使柯西不等式给出的上界最小？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

展开并配方，

<script type="math/tex; mode=display">\begin{gathered}\int_0^1\left(c-\frac{x^2}2\right)^2\mathrm dx\\=\left(c-\frac16\right)^2+\frac1{45}.\end{gathered}</script>

取 <script type="math/tex">c=\frac16</script>，得 <script type="math/tex">(\int_0^1xf)^2\le\frac E{45}</script>。取等要求 <script type="math/tex">f^{\prime}</script> 与 <script type="math/tex">1-3x^2</script> 成比例，结合端点条件得到 <script type="math/tex">f(x)=A(x-x^3)</script>。这族函数确实能取等。

</details>

### 正函数的斜率能有多大

设 <script type="math/tex">f\gt 0</script> 定义在实轴上，<script type="math/tex">|f^{\prime}(u)-f^{\prime}(v)|\le|u-v|^\alpha</script>，其中 <script type="math/tex">0\lt \alpha\le1</script>。固定 <script type="math/tex">x</script>，记 <script type="math/tex">p=|f^{\prime}(x)|</script>。如何由 <script type="math/tex">f(x)</script> 限制 <script type="math/tex">p</script>？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

沿切线下降的方向走 <script type="math/tex">r</script>。线性部分下降 <script type="math/tex">pr</script>，导数的变化最多贡献 <script type="math/tex">\int_0^r t^\alpha\thinspace \mathrm dt</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

若 <script type="math/tex">p\gt 0</script>，实际函数值仍为正，故其上界满足

<script type="math/tex; mode=display">0\lt f(x)-pr+\frac{r^{1+\alpha}}{1+\alpha}.</script>

选 <script type="math/tex">r^\alpha=p</script> 使右侧最小，整理得 <script type="math/tex">p^{1+\frac1\alpha}\lt \frac{1+\alpha}\alpha f(x)</script>。当 <script type="math/tex">p=0</script> 时结论显然。若只在有限区间上使用这个方法，要检查所选距离是否超出边界。

</details>

### 变上限函数怎样保留严格不等号

设 <script type="math/tex">f</script> 连续且 <script type="math/tex">0\lt f(x)\lt 1</script>，<script type="math/tex">x\ge0</script>。令 <script type="math/tex">F(x)=\int_0^x f(t)\thinspace \mathrm dt</script>。当 <script type="math/tex">x\gt 0</script> 时，<script type="math/tex">0\lt F(x)\lt x</script>，而 <script type="math/tex">fF=\frac12(F^2)^{\prime}</script>。因此对任意 <script type="math/tex">R\gt 0</script>，

<script type="math/tex; mode=display">\begin{gathered}\int_0^R xf(x)\thinspace \mathrm dx-\frac12F(R)^2\\=\int_0^R[x-F(x)]f(x)\thinspace \mathrm dx\gt 0.\end{gathered}</script>

若相关反常积分收敛，令 <script type="math/tex">R\to\infty</script> 前先保留 <script type="math/tex">[0,1]</script> 上的正贡献。此后扩大区间不会使差值减小，因此极限仍严格为正。仅知道一列数项项为正，无法排除其极限为零。

### 高次幂与含指标积分

对 <script type="math/tex">x^{n-1}</script>，远离 <script type="math/tex">1</script> 的部分随 <script type="math/tex">n</script> 增大而迅速变小。估计 <script type="math/tex">K_n=\int_0^1\frac{x^{n-1}}{1+x}\thinspace \mathrm dx</script> 时，在 <script type="math/tex">1</script> 附近展开另一因子，保留精确余项。

<script type="math/tex; mode=display">\begin{gathered}\frac1{1+x}=\frac12+\frac{1-x}4\\+\frac{(1-x)^2}{4(1+x)}.\end{gathered}</script>

乘以 <script type="math/tex">x^{n-1}</script> 积分，前两项合计 <script type="math/tex">\frac1{2n}+\frac1{4n(n+1)}</script>。因 <script type="math/tex">\frac1{1+x}\le1</script>，余项介于零与 <script type="math/tex">\frac1{2n(n+1)(n+2)}</script> 之间。

相似地，若连续非负函数在 <script type="math/tex">[a,b]</script> 上最大值为 <script type="math/tex">M\gt 0</script>，给定 <script type="math/tex">0\lt \varepsilon\lt M</script>，在最大点附近取一段长度 <script type="math/tex">\ell\gt 0</script>、函数值至少为 <script type="math/tex">M-\varepsilon</script> 的区间。于是

<script type="math/tex; mode=display">\begin{gathered}(M-\varepsilon)\ell^{\frac1n}\le\left(\int_a^b f^n\right)^{\frac1n}\\\le M L^{\frac1n}.\end{gathered}</script>

先令 <script type="math/tex">n\to\infty</script>，再令 <script type="math/tex">\varepsilon\to0</script>，极限就是 <script type="math/tex">M</script>。若 <script type="math/tex">M=0</script>，结论直接成立。

**自测**　设 <script type="math/tex">I_n=\int_0^1t^n(1-t)^2\thinspace \mathrm dt</script>，<script type="math/tex">n=0,1,2,\ldots</script>。证明 <script type="math/tex">\lbrace I_n\rbrace</script> 严格递减，求通项、相邻项比值以及 <script type="math/tex">n(1-\frac{I_{n+1}}{I_n})</script> 的极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先比较开区间上的两个被积函数。分部时每次都对含 <script type="math/tex">1-t</script> 的因子求导。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在 <script type="math/tex">0\lt t\lt 1</script> 上有 <script type="math/tex">t^{n+1}\lt t^n</script>，乘上正因子 <script type="math/tex">(1-t)^2</script> 后仍严格成立。差函数连续且内部为正，故 <script type="math/tex">I_{n+1}\lt I_n</script>。

连续分部两次，左端有正次幂，右端有 <script type="math/tex">1-t</script>，两个边界项均消失。

<script type="math/tex; mode=display">\begin{gathered}\frac{n+1}2 I_n\\=\int_0^1t^{n+1}(1-t)\thinspace \mathrm dt\\=\frac1{n+2}\int_0^1t^{n+2}\thinspace \mathrm dt\\=\frac1{(n+2)(n+3)}.\end{gathered}</script>

所以 <script type="math/tex">I_n=\frac2{(n+1)(n+2)(n+3)}</script>。相邻两项约掉两个公共因子，得到 <script type="math/tex">I_{n+1}=\frac{n+1}{n+4}I_n</script>。所求极限为 <script type="math/tex">\lim_{n\to\infty}\frac{3n}{n+4}=3</script>。展开 <script type="math/tex">(1-t)^2</script> 再逐项积分也可核对通项。

</details>

### 函数递推如何推出积分收敛

设 <script type="math/tex">f_0,f_1</script> 是 <script type="math/tex">[0,1]</script> 上正的连续函数。记 <script type="math/tex">a_n=\int_0^1 f_n</script>，已知 <script type="math/tex">a_1\ge a_0</script>，且 <script type="math/tex">f_{n+1}=\frac{2f_n^2}{f_n+f_{n-1}}</script>。证明 <script type="math/tex">a_n</script> 收敛。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

单调性用柯西不等式，给 <script type="math/tex">f_n</script> 配上一对互为倒数的平方根。有界性考察比值 <script type="math/tex">s_n=\frac{f_{n-1}}{f_n}</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">w=f_n+f_{n-1}</script>。对 <script type="math/tex">\frac{f_n}{\sqrt w}</script> 和 <script type="math/tex">\sqrt w</script> 用柯西不等式，得到 <script type="math/tex">a_n^2\le\frac12 a_{n+1}(a_n+a_{n-1})</script>。若 <script type="math/tex">a_n\ge a_{n-1}</script>，则

<script type="math/tex; mode=display">a_{n+1}\ge\frac{2a_n^2}{a_n+a_{n-1}}\ge a_n.</script>

由归纳法知积分不减。两初始函数相同时每项都相等，不能要求严格增加。

再算比值，有 <script type="math/tex">s_{n+1}-1=\frac12(s_n-1)</script>。初始比值在闭区间上有正下界和有限上界。后续比值都夹在初始值与 <script type="math/tex">1</script> 之间，因此对数函数在这个范围内导数有界，从而 <script type="math/tex">|\ln s_n|\le C2^{1-n}</script>。

由 <script type="math/tex">\ln f_n=\ln f_0-\sum_{j=1}^n\ln s_j</script> 及几何级数收敛，<script type="math/tex">\ln f_n</script> 一致有界。因此 <script type="math/tex">a_n</script> 有上界，结合单调性即知收敛。

</details>

### 从平方误差到正弦余弦的正交性

在 <script type="math/tex">[-l,l]</script> 上取 <script type="math/tex">l\gt 0</script>，令 <script type="math/tex">c_n(x)=\cos\frac{n\pi x}l</script>、<script type="math/tex">s_n(x)=\sin\frac{n\pi x}l</script>。正弦乘余弦为奇函数，积分为零。两个不同正整数频率的同类函数相乘，用积化和差会出现频率编号为 <script type="math/tex">m+n</script> 和 <script type="math/tex">m-n</script> 的余弦，积分也为零。

同频率平方展开后留下常数 <script type="math/tex">\frac12</script>，所以正整数频率的平方积分为 <script type="math/tex">l</script>，而常函数 <script type="math/tex">1</script> 的平方积分为 <script type="math/tex">2l</script>。对实值黎曼可积函数 <script type="math/tex">f</script>，将乘积积分按这些长度归一化，得

<script type="math/tex; mode=display">\begin{gathered}a_n=\frac1l\int_{-l}^l f(x)c_n(x)\thinspace \mathrm dx,\\b_n=\frac1l\int_{-l}^l f(x)s_n(x)\thinspace \mathrm dx.\end{gathered}</script>

其中 <script type="math/tex">a_n</script> 从 <script type="math/tex">n=0</script> 开始，常数项是 <script type="math/tex">\frac{a_0}2</script>，<script type="math/tex">b_n</script> 从 <script type="math/tex">n=1</script> 开始。若只取有限个频率，由正交性可把平方误差按各系数分别配方。每一项都在取上述系数时达到最小值，余下误差非负，因此

<script type="math/tex; mode=display">\begin{gathered}\frac{a_0^2}2+\sum_{n=1}^N(a_n^2+b_n^2)\\\le\frac1l\int_{-l}^l f(x)^2\thinspace \mathrm dx.\end{gathered}</script>

要将求和上限放到无穷并得到 Parseval 等式，还需三角函数系在平方可积空间中的完备性。平方误差趋于零本身也不能保证每个点都收敛到原函数值。

[上一篇：定积分的定义：黎曼和、达布判据与取样误差](/notes/engineering-math-definite-integrals-01/) · [下一篇：微积分基本定理：变限积分、含参求导与对称换元](/notes/engineering-math-definite-integrals-03/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
