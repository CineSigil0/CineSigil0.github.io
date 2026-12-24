---
title: 微分中值定理：从割线斜率到辅助函数
date: 2026-12-23 10:31:00
description: 从抛物线上的一条弦出发，推导罗尔、拉格朗日与柯西中值定理，再用分段、乘子和弦误差处理存在性与最优估计。
categories: [工科数学分析]
tags: [导数的应用, 中值定理, 辅助函数]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/mean-value-secant.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

在抛物线 <script type="math/tex">y=x^2</script> 上连接 <script type="math/tex">(0,0)</script> 和 <script type="math/tex">(2,4)</script>，弦的斜率是 <script type="math/tex">2</script>。想找一条平行的切线，可以先把图上每一点的纵坐标减去 <script type="math/tex">2x</script>。两个端点同时落到横轴上，原来的问题就变成了寻找水平切线。

## 从内点极值到同一个中值点

![抛物线减去割线前后的切线对照](/images/engineering-math/mean-value-secant.webp)

*图 1　减去割线后，<script type="math/tex">F(x)=x^2-2x</script> 在 <script type="math/tex">x=1</script> 处取得最小值。加回直线，这一点对应的切线斜率便从零变为 2。*

这里 <script type="math/tex">\xi=1</script> 恰好是区间中点。换一条曲线，<script type="math/tex">\xi</script> 可能偏向一侧，也可能有好几个。证明时要交代它为什么落在**开区间**里。

约定 <script type="math/tex">a\lt b</script>。下表后三行都要求涉及的函数在 <script type="math/tex">[a,b]</script> 上连续，在 <script type="math/tex">(a,b)</script> 内可导。写 <script type="math/tex">\Delta f=f(b)-f(a)</script>，对 <script type="math/tex">g</script> 也这样记。

| 定理 | 出发条件 | 得到什么 |
| --- | --- | --- |
| 费马 | 可导内点取极值 | 该点导数为零 |
| 罗尔 | 两端同高 | 内部有驻点 |
| 拉格朗日 | 已知两端增量 | 切线平行于弦 |
| 柯西 | 比较两个增量 | 两个导数共用一点 |

### 费马与罗尔，为什么要检查端点

若 <script type="math/tex">x_0</script> 是局部极大点，足够小的 <script type="math/tex">h</script> 使 <script type="math/tex">f(x_0+h)-f(x_0)\le0</script>。除以正的 <script type="math/tex">h</script>，差商非正；除以负的 <script type="math/tex">h</script>，差商非负。两边极限相同，只可能有 <script type="math/tex">f^{\prime}(x_0)=0</script>。极小点把不等号反过来即可。

内点的要求有实际作用。函数 <script type="math/tex">f(x)=x</script> 在 <script type="math/tex">[0,1]</script> 的两端取最值，斜率却为 <script type="math/tex">1</script>。反过来，导数为零的点叫驻点，未必是极值点，例如 <script type="math/tex">x^3</script> 的原点。

**罗尔定理**再向前走一步。若 <script type="math/tex">f(a)=f(b)</script>，连续性保证闭区间上的最大、最小值都能取得。若二者相同，函数恒定。否则至少一个最值不同于端点值，必在内部取得。对该点用费马引理，就有 <script type="math/tex">f^{\prime}(\xi)=0</script>。

### 拉格朗日，减去哪一条直线

目标是找 <script type="math/tex">\xi\in(a,b)</script>，使 <script type="math/tex">f^{\prime}(\xi)=\frac{\Delta f}{b-a}</script>。怎样保证变换后的函数可以使用罗尔定理？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先选斜率，再让直线经过左端点。检查它到达右端时的高度。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

记 <script type="math/tex">k=\frac{\Delta f}{b-a}</script>，令

<script type="math/tex; mode=display">\begin{aligned}L(x)&=f(a)+k(x-a),\\F(x)&=f(x)-L(x).\end{aligned}</script>

直线与原函数相减保留了闭区间连续和内部可导性。左端 <script type="math/tex">F(a)=0</script>，右端 <script type="math/tex">F(b)=\Delta f-k(b-a)=0</script>。罗尔定理给出 <script type="math/tex">F^{\prime}(\xi)=0</script>，即 <script type="math/tex">f^{\prime}(\xi)=k</script>。整理为增量形式，

<script type="math/tex; mode=display">f(b)-f(a)=f^{\prime}(\xi)(b-a).</script>

这里 <script type="math/tex">b-a\gt 0</script> 保证割线斜率有定义。端点不需要双侧导数，内部也没有要求导函数连续。

</details>

逐个去掉条件，就能看出证明在哪一步失效。

- 在 <script type="math/tex">[0,1]</script> 上令 <script type="math/tex">f(0)=1</script>，其余点 <script type="math/tex">f(x)=x</script>。两端同高，内部斜率却全为 <script type="math/tex">1</script>，因为左端不连续。
- 在 <script type="math/tex">[-1,1]</script> 上取 <script type="math/tex">f(x)=|x|</script>。最低点是折角，其他点的斜率只有 <script type="math/tex">\pm1</script>。内部可导性缺失。
- 某条切线碰巧与弦平行，只说明这个点满足等式，无法倒推出整段的连续性和可导性。

若区间内处处有 <script type="math/tex">f^{\prime}=0</script>，任选 <script type="math/tex">x_1\lt x_2</script>，增量公式给出 <script type="math/tex">f(x_2)=f(x_1)</script>，故函数恒定。若处处有 <script type="math/tex">f^{\prime}\gt 0</script>，同样比较任意两点，就得到严格递增。

### 柯西，两个导数怎样共用一个点

在 <script type="math/tex">[0,1]</script> 上取 <script type="math/tex">f(x)=x^2</script>、<script type="math/tex">g(x)=x^3</script>。两个端点增量都为 <script type="math/tex">1</script>。分别求解 <script type="math/tex">f^{\prime}(x)=1</script> 与 <script type="math/tex">g^{\prime}(x)=1</script>，得到 <script type="math/tex">\frac12</script> 和 <script type="math/tex">\frac1{\sqrt3}</script>。两次使用拉格朗日定理，不能直接共用一个中值点。

要证明存在同一个 <script type="math/tex">\xi</script>，满足

<script type="math/tex; mode=display">\Delta f\thinspace g^{\prime}(\xi)=\Delta g\thinspace f^{\prime}(\xi),</script>

可以怎样把两个函数放到一次求导里？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把两个增量当作常数，移项后找一个原函数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">F(x)=\Delta f\thinspace g(x)-\Delta g\thinspace f(x)</script>。它满足罗尔定理的连续、可导条件。端点之差是 <script type="math/tex">\Delta f\Delta g-\Delta g\Delta f=0</script>，于是某个内点有 <script type="math/tex">F^{\prime}(\xi)=0</script>，展开即得交叉式。

即使 <script type="math/tex">\Delta g=0</script>，交叉式仍成立。写成

<script type="math/tex; mode=display">\dfrac{\Delta f}{\Delta g}=\dfrac{f^{\prime}(\xi)}{g^{\prime}(\xi)}</script>

则要检查两个分母。若 <script type="math/tex">g^{\prime}</script> 在内部处处非零，罗尔定理排除了 <script type="math/tex">g(a)=g(b)</script>，两个分母就都有保证。

</details>

![参数曲线的平行切线与辅助函数的水平切线](/images/engineering-math/mean-value-cauchy.webp)

*图 2　左图的横、纵坐标分别为 <script type="math/tex">g(x)</script> 和 <script type="math/tex">f(x)</script>。取 <script type="math/tex">x=\frac23</script>，两导数同为 <script type="math/tex">\frac43</script>，切线与割线斜率都为 1。右图中，<script type="math/tex">F=g-f</script> 在同一参数处导数为零。*

### 达布定理，导数没有连续性也能取遍中间值

设 <script type="math/tex">f</script> 在闭区间连续、内部可导，且 <script type="math/tex">f_{+}^{\prime}(a)\lt 0</script>、<script type="math/tex">f_{-}^{\prime}(b)\gt 0</script>。为什么内部一定有驻点？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

从两个端点各往里走一小步，比较函数值。应当找最大值还是最小值？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

从左端向右走，正增量乘负差商，函数值下降。从右端向左走，负增量乘正差商，函数值也下降。两个端点都不可能取最小值。连续性保证最小值存在，费马引理给出内部驻点。若两端导数符号反过来，改找最大值。

对夹在两端导数之间的任意 <script type="math/tex">c</script>，把论证用于 <script type="math/tex">f(x)-cx</script>，就得 <script type="math/tex">f^{\prime}(\xi)=c</script>。这就是导数的介值性。特别地，区间上处处非零的导数不能变号，原函数必严格单调。

</details>

**有限单侧极限也有约束。** 若 <script type="math/tex">f</script> 在 <script type="math/tex">x_0</script> 附近可导，且 <script type="math/tex">x\to x_0^+</script> 时 <script type="math/tex">f^{\prime}(x)\to L</script>，在 <script type="math/tex">[x_0,x]</script> 上用拉格朗日定理，

<script type="math/tex; mode=display">\dfrac{f(x)-f(x_0)}{x-x_0}=f^{\prime}(\xi_x).</script>

因 <script type="math/tex">x_0\lt \xi_x\lt x</script>，右端趋于 <script type="math/tex">L</script>，左端趋于 <script type="math/tex">f_{+}^{\prime}(x_0)=f^{\prime}(x_0)</script>。左侧同理。导数可以振荡，却不能在可导点发生跳跃或可去间断。例如左边斜率恒为零、右边恒为一，就无法在接点处可导。

### 从导数范围得到严格不等式

若每个内点都满足 <script type="math/tex">m\le f^{\prime}(x)\le M</script>，任选 <script type="math/tex">a\le s\lt t\le b</script>，把中值点处的导数代入界内，得

<script type="math/tex; mode=display">\begin{gathered}m(t-s)\le f(t)-f(s)\\\le M(t-s).\end{gathered}</script>

例如 <script type="math/tex">e\lt a\lt b\lt e^2</script>，函数 <script type="math/tex">\ln^2t</script> 的导数 <script type="math/tex">\frac{2\ln t}t</script> 在这段递减，因为它的导数是 <script type="math/tex">\frac{2(1-\ln t)}{t^2}\lt 0</script>。所有候选点的斜率都严格大于 <script type="math/tex">\frac4{e^2}</script>，因此

<script type="math/tex; mode=display">\ln^2 b-\ln^2 a\gt \dfrac{4(b-a)}{e^2}.</script>

**练习。** 对 <script type="math/tex">x\gt 0</script> 证明 <script type="math/tex">\frac{x}{1+x}\lt \ln(1+x)\lt x</script>，求 <script type="math/tex">\frac{\ln(1+x)}x</script> 在零点的右极限。再用同一思路估计一串倒数的和。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

在正半轴上，<script type="math/tex">\ln t</script> 的斜率递减。分别选取端点 <script type="math/tex">1,1+x</script> 和 <script type="math/tex">k,k+1</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

一般地，对 <script type="math/tex">0\lt a\lt b</script>，存在 <script type="math/tex">a\lt c\lt b</script>，使 <script type="math/tex">\ln b-\ln a=\frac{b-a}c</script>，故

<script type="math/tex; mode=display">\begin{gathered}\dfrac{b-a}b\lt \ln b-\ln a\\\lt \dfrac{b-a}a.\end{gathered}</script>

令 <script type="math/tex">a=1</script>、<script type="math/tex">b=1+x</script>，再除以正数 <script type="math/tex">x</script>，得到 <script type="math/tex">\frac1{1+x}\lt \frac{\ln(1+x)}x\lt 1</script>。夹逼得右极限为 <script type="math/tex">1</script>。

取正整数 <script type="math/tex">k</script>，记 <script type="math/tex">d_k=\ln(k+1)-\ln k</script>，则 <script type="math/tex">\frac1{k+1}\lt d_k\lt \frac1k</script>。从 <script type="math/tex">m</script> 加到 <script type="math/tex">n</script>，中间项相消，得到

<script type="math/tex; mode=display">\begin{gathered}\sum_{k=m}^n\dfrac1{k+1}\lt \ln\dfrac{n+1}m\\\lt \sum_{k=m}^n\dfrac1k.\end{gathered}</script>

若 <script type="math/tex">n=2m-1</script>，中间是 <script type="math/tex">\ln2</script>，两侧之差只有 <script type="math/tex">\frac1m-\frac1{2m}=\frac1{2m}</script>。

</details>

### 导数无界，还能控制函数增量吗

导数绝对值有上界 <script type="math/tex">M</script>，便有 Lipschitz 估计 <script type="math/tex">|f(x)-f(y)|\le M|x-y|</script>。对 <script type="math/tex">f(x)=x\ln x</script>，斜率在零附近无界。换用 <script type="math/tex">0\lt \alpha\lt 1</script>，能否在 <script type="math/tex">(0,1]</script> 上找到统一的 <script type="math/tex">C_\alpha</script>，使

<script type="math/tex; mode=display">|f(x)-f(y)|\le C_\alpha|x-y|^\alpha\thinspace ?</script>

这称为 <script type="math/tex">\alpha</script> 阶 Hölder 连续。常数不能随两点改变。若 <script type="math/tex">C_\alpha\gt 0</script>，给定 <script type="math/tex">\varepsilon\gt 0</script>，取 <script type="math/tex">\delta=(\frac{\varepsilon}{C_\alpha})^{\frac1\alpha}</script> 就能得到一致连续。常函数可任取正的 <script type="math/tex">\delta</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先控制 <script type="math/tex">x^\alpha</script> 的增量，再让 <script type="math/tex">g(x)=x^\alpha</script> 与 <script type="math/tex">f</script> 共用一个中值点。注意比值的方向。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一步，对 <script type="math/tex">x\ge y\ge0</script>，设 <script type="math/tex">h_y(t)=t^\alpha-y^\alpha-(t-y)^\alpha</script>。在 <script type="math/tex">t\gt y</script> 时，

<script type="math/tex; mode=display">\begin{gathered}h_y^{\prime}(t)\\=\alpha[t^{\alpha-1}-(t-y)^{\alpha-1}]\le0.\end{gathered}</script>

因为 <script type="math/tex">\alpha-1\lt 0</script>，幂函数递减。在端点只用连续性与 <script type="math/tex">h_y(y)=0</script>，得 <script type="math/tex">h_y(x)\le0</script>。交换两点后得到 <script type="math/tex">|x^\alpha-y^\alpha|\le|x-y|^\alpha</script>。

第二步，令 <script type="math/tex">\beta=1-\alpha</script>，<script type="math/tex">u=-\ln t\ge0</script>。函数 <script type="math/tex">ue^{-\beta u}</script> 的导数为 <script type="math/tex">(1-\beta u)e^{-\beta u}</script>，故最大值为 <script type="math/tex">\frac1{e\beta}</script>。对 <script type="math/tex">0\lt t\le1</script>，

<script type="math/tex; mode=display">\begin{gathered}\left|\dfrac{f^{\prime}(t)}{g^{\prime}(t)}\right|=\dfrac{t^\beta|1+\ln t|}{\alpha}\\\le\dfrac1\alpha\left(1+\dfrac1{e\beta}\right)=C_\alpha.\end{gathered}</script>

第三步，对 <script type="math/tex">0\lt x\lt y\le1</script> 使用柯西中值定理。由于 <script type="math/tex">g^{\prime}\gt 0</script>，某个 <script type="math/tex">c\in(x,y)</script> 满足

<script type="math/tex; mode=display">\dfrac{f(y)-f(x)}{y^\alpha-x^\alpha}=\dfrac{f^{\prime}(c)}{g^{\prime}(c)}.</script>

取绝对值，先乘回幂差，再用第一步的估计，即得所需界。两点重合时显然成立。

</details>

**零点能补上吗？** 对 <script type="math/tex">v\ge1</script> 有 <script type="math/tex">\ln v\le v-1</script>。取 <script type="math/tex">v=\frac1{\sqrt x}</script>，得到 <script type="math/tex">0\le-x\ln x\le2\sqrt x</script>。令 <script type="math/tex">f(0)=0</script>，让估计中的一点趋于零，原界延伸到 <script type="math/tex">[0,1]</script>。

若还有线性界，就有 <script type="math/tex">|x\ln x|\le Mx</script>，除以 <script type="math/tex">x\gt 0</script> 得 <script type="math/tex">|\ln x|\le M</script>，矛盾。同样，<script type="math/tex">\sqrt x</script> 满足 <script type="math/tex">\frac12</script> 阶 Hölder 估计，却没有这样的线性界。遇到导数受负幂控制的函数，也可以先找一个导数具有相同幂次的比较函数。

## 用分点、乘子和弦误差构造辅助函数

先把目标等式移到一边，反推一个导数。接着问两件事。新函数两端是否同值？若不同，有没有一个内部值能同时超过两端，或同时低于两端？前者用罗尔，后者用最值定理和费马引理。

| 目标中的项 | 可以先试的函数 |
| --- | --- |
| <script type="math/tex">\frac{c_k}{k+1}</script> | <script type="math/tex">\sum_k\frac{c_k x^{k+1}}{k+1}</script> |
| <script type="math/tex">f^{\prime}+f</script>、<script type="math/tex">f^{\prime}+g^{\prime}f</script> | <script type="math/tex">e^xf</script>、<script type="math/tex">e^gf</script> |
| <script type="math/tex">xf^{\prime}-f</script> | <script type="math/tex">\frac fx</script>，避开零点 |
| <script type="math/tex">f^{\prime\prime}-\frac{2f^{\prime}}{1-x}</script> | <script type="math/tex">(1-x)^2f^{\prime}</script> |
| <script type="math/tex">f^{\prime}+f\tan x</script> | <script type="math/tex">\frac f{\cos x}</script> |
| <script type="math/tex">f^{\prime}-f\tan x</script> | <script type="math/tex">f\cos x</script> |

### 割线斜率能否被两个导数严格夹住

记 <script type="math/tex">k=\frac{\Delta f}{b-a}</script>，<script type="math/tex">H(x)=f(x)-f(a)-k(x-a)</script>。若曲线没有与整条割线重合，证明有两个内点的导数分居 <script type="math/tex">k</script> 两侧。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

找一个点 <script type="math/tex">t</script> 使 <script type="math/tex">H(t)\ne0</script>，再把区间分成两段。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由于 <script type="math/tex">H(a)=H(b)=0</script>，分别在左右两段使用拉格朗日定理，得到 <script type="math/tex">a\lt u\lt t\lt v\lt b</script>，且

<script type="math/tex; mode=display">\begin{aligned}H^{\prime}(u)&=\dfrac{H(t)}{t-a},\\H^{\prime}(v)&=-\dfrac{H(t)}{b-t}.\end{aligned}</script>

分母均正，两导数严格异号。由 <script type="math/tex">H^{\prime}=f^{\prime}-k</script> 得证。若找不到偏离点，<script type="math/tex">f</script> 就是直线。仅说函数非常数还不够，斜率非零的直线也是非常数函数。

</details>

**换成乘积。** 设 <script type="math/tex">G(x)=f(x)+x</script> 满足中值定理条件，<script type="math/tex">G(0)=0</script>、<script type="math/tex">G(1)=2</script>。找 <script type="math/tex">u\lt v</script> 使 <script type="math/tex">G^{\prime}(u)G^{\prime}(v)=4</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

两段斜率的分母分别为 <script type="math/tex">t</script>、<script type="math/tex">1-t</script>，试着让分子交叉抵消。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

连续函数 <script type="math/tex">G(x)-2(1-x)</script> 的端点值为 <script type="math/tex">-2,2</script>，故内部存在 <script type="math/tex">t</script> 使 <script type="math/tex">G(t)=2(1-t)</script>。两段的割线斜率正好是 <script type="math/tex">\frac{2(1-t)}t</script> 与 <script type="math/tex">\frac{2t}{1-t}</script>。分段应用拉格朗日定理，乘积为 <script type="math/tex">4</script>，且中值点被 <script type="math/tex">t</script> 隔开。

</details>

### 多个中值点怎样保证互不相同

设 <script type="math/tex">f(0)=0</script>、<script type="math/tex">f(1)=1</script>，函数在闭区间连续、内部可导。给定正整数 <script type="math/tex">n</script>，求证可取互异的内点 <script type="math/tex">x_i</script>，使 <script type="math/tex">\sum_{i=1}^n\frac1{f^{\prime}(x_i)}=n</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

斜率的倒数是宽度除以高度差。固定每段高度差，宽度就能相加。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">c_0=0</script>。依次在 <script type="math/tex">(c_{i-1},1)</script> 内取 <script type="math/tex">f(c_i)=\frac in</script> 的点，直到 <script type="math/tex">i=n-1</script>。每次目标高度严格介于两端之间，介值定理保证可取。最后直接令 <script type="math/tex">c_n=1</script>。

在各段内部应用拉格朗日定理，再把倒数相加，

<script type="math/tex; mode=display">\begin{gathered}f^{\prime}(x_i)=\dfrac1{n(c_i-c_{i-1})}\gt 0,\\\sum_{i=1}^n\dfrac1{f^{\prime}(x_i)}\\=n(c_n-c_0)=n.\end{gathered}</script>

开区间互不相交，点就互不相同。取 <script type="math/tex">n=3</script>，三段宽若为 <script type="math/tex">0.2,0.5,0.3</script>，对应倒数为 <script type="math/tex">0.6,1.5,0.9</script>。曲线中途回头也无妨。若目标改成导数的加权和，可按权重切分横轴来抵消分母。

</details>

### 介值定理能否把点留在内部

固定 <script type="math/tex">0\lt c\lt 1</script>，设 <script type="math/tex">f</script> 在 <script type="math/tex">[0,1]</script> 连续、内部可导。一定能找到两个内点 <script type="math/tex">\eta,\xi</script> 满足下式吗？

<script type="math/tex; mode=display">2\eta f(1)+(c^2-1)f^{\prime}(\eta)=f(\xi).</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先找左边的原函数。若算出的值等于两个端点的共同值，试画一条内部始终更高的曲线。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">F(x)=x^2 f(1)+(c^2-1)f(x)</script>。拉格朗日定理给出某个内点 <script type="math/tex">\eta</script>，使

<script type="math/tex; mode=display">\begin{gathered}F^{\prime}(\eta)=c^2f(1)\\{}+(1-c^2)f(0).\end{gathered}</script>

若两端值不同，右端严格介于两者之间，能找到内部的 <script type="math/tex">\xi</script>。若两端值相同，结论可能失败。取

<script type="math/tex; mode=display">f(x)=-1+\dfrac{x(1-x)}{1-c^2}.</script>

此时 <script type="math/tex">F^{\prime}(x)</script> 恒为 <script type="math/tex">-1</script>，而内部 <script type="math/tex">f(x)\gt -1</script>。允许 <script type="math/tex">\xi</script> 取端点，或增加端点值不等的条件，都能修正结论。

</details>

### 水平弦的长度有哪些保证

若连续函数在 <script type="math/tex">[0,1]</script> 的两端同高，哪些 <script type="math/tex">0\lt a\lt 1</script> 能保证存在 <script type="math/tex">f(x+a)=f(x)</script>？左端点只能在 <script type="math/tex">[0,1-a]</script> 内移动。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先取 <script type="math/tex">a=\frac13</script>。若等距四点的高度为 <script type="math/tex">0,2,-1,0</script>，三次高度变化为 <script type="math/tex">2,-3,1</script>，总和是零。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

记 <script type="math/tex">D(x)=f(x+a)-f(x)</script>。当 <script type="math/tex">a=\frac1n</script>，<script type="math/tex">n\ge2</script> 为整数时，

<script type="math/tex; mode=display">\begin{gathered}\sum_{k=0}^{n-1}D(ka)\\=f(1)-f(0)=0.\end{gathered}</script>

若各项都非零，就必有正有负，连续性保证 <script type="math/tex">D</script> 在其间取零。

其余长度可用周期波形叠加一条斜线构造反例。令

<script type="math/tex; mode=display">\begin{aligned}p(x)&=\sin^2\left(\dfrac{\pi x}a\right),\\f(x)&=p(x)-xp(1).\end{aligned}</script>

两端同为零，走一步后周期部分抵消，留下 <script type="math/tex">D(x)=-ap(1)</script>。只要 <script type="math/tex">\frac1a</script> 不是整数，<script type="math/tex">p(1)\gt 0</script>，每一步都下降。例如 <script type="math/tex">a=\frac23</script> 时差恒为 <script type="math/tex">-\frac23</script>。因此能普遍保证的长度恰为正整数的倒数，且 <script type="math/tex">n\ge2</script>。

</details>

### 已知一点导数为零，如何找另一个点

若 <script type="math/tex">f(0)=0</script>，<script type="math/tex">f</script> 在 <script type="math/tex">[0,1]</script> 连续，某个 <script type="math/tex">c\in(0,1)</script> 满足 <script type="math/tex">f^{\prime}(c)=0</script>，能否保证有 <script type="math/tex">f^{\prime}(\xi)=f(\xi)</script>？补上内部处处可导后呢？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

尝试 <script type="math/tex">F=e^{-x}f</script>。若 <script type="math/tex">F(c)</script> 与 <script type="math/tex">F(0)</script> 不同，看 <script type="math/tex">F^{\prime}(c)</script> 让曲线往哪边走。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

原条件下取 <script type="math/tex">f(x)=\min(x,\frac12)</script>。左段导数为 <script type="math/tex">1</script>，右段导数为零，接点不可导，没有内点满足要求。

补足可导性后，<script type="math/tex">F^{\prime}=e^{-x}(f^{\prime}-f)</script>。若 <script type="math/tex">f(c)=0</script>，在 <script type="math/tex">[0,c]</script> 上用罗尔即可。若 <script type="math/tex">f(c)\gt 0</script>，则 <script type="math/tex">F(c)\gt F(0)</script>，且 <script type="math/tex">F^{\prime}(c)\lt 0</script>，在 <script type="math/tex">c</script> 的左邻还有更高的点。最大值必在内部取得。若 <script type="math/tex">f(c)\lt 0</script>，同理找最小值。三种情况都得到 <script type="math/tex">F^{\prime}(\xi)=0</script>。

一般区间可先减去 <script type="math/tex">f(a)</script>，再改用坐标 <script type="math/tex">\frac{x-a}{b-a}</script>，求导时带上尺度因子。

</details>

**乘子的来源。** 要把 <script type="math/tex">f^{\prime}+pf</script> 凑成乘积的导数，展开 <script type="math/tex">(uf)^{\prime}</script> 得 <script type="math/tex">u^{\prime}=pu</script>。对连续的 <script type="math/tex">p</script> 可取 <script type="math/tex">u=e^{\int p(x)\thinspace \mathrm dx}</script>。例如 <script type="math/tex">f^{\prime}-2(1-x)f</script> 对应 <script type="math/tex">u=e^{x^2-2x}</script>。若指数在端点发散，要看整个乘积能否连续补定。遇到 <script type="math/tex">f^{\prime\prime}-f</script>，可先令 <script type="math/tex">h=f^{\prime}-f</script>，再识别 <script type="math/tex">h^{\prime}+h</script>。两次应用定理都需核对各自的区间。

### 右端在无穷远，如何找有限的区间

设 <script type="math/tex">f</script> 在 <script type="math/tex">[a,+\infty)</script> 上连续，内部可导，且 <script type="math/tex">f(a)=\lim_{x\to+\infty}f(x)=L</script>。证明某个 <script type="math/tex">c\gt a</script> 满足 <script type="math/tex">f^{\prime}(c)=0</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

若函数不恒定，找一个偏离 <script type="math/tex">L</script> 的点，利用极限在它右边截出有限端点。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

恒定时任意内点都可以。若 <script type="math/tex">f(x_0)\gt L</script>，取充分大的 <script type="math/tex">b\gt x_0</script>，使 <script type="math/tex">f(b)\lt f(x_0)</script>。此时 <script type="math/tex">[a,b]</script> 两端都低于 <script type="math/tex">f(x_0)</script>，最大值必在内部取得。若 <script type="math/tex">f(x_0)\lt L</script>，对 <script type="math/tex">-f</script> 作相同论证。

例如 <script type="math/tex">f(x)=xe^{-x}</script> 在 <script type="math/tex">[0,+\infty)</script> 满足条件。由 <script type="math/tex">f^{\prime}(x)=(1-x)e^{-x}</script> 可核对 <script type="math/tex">c=1</script>。若去掉起点条件，只看远处极限，<script type="math/tex">e^{-x}</script> 就没有驻点。

</details>

### 三个零点怎样给出弦误差

设 <script type="math/tex">f</script> 在 <script type="math/tex">[a,b]</script> 上二阶连续可导，<script type="math/tex">L</script> 是端点连线。固定 <script type="math/tex">x\in(a,b)</script>，证明存在内点 <script type="math/tex">\xi</script> 满足

<script type="math/tex; mode=display">\begin{gathered}f(x)-L(x)\\=\dfrac{f^{\prime\prime}(\xi)}2(x-a)(x-b).\end{gathered}</script>

若 <script type="math/tex">f^{\prime\prime}\ge0</script>，比较曲线与弦的位置。若 <script type="math/tex">|f^{\prime\prime}|\le M</script>，求误差上界 <script type="math/tex">CM(b-a)^2</script> 中最小的通用常数 <script type="math/tex">C</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把 <script type="math/tex">x</script> 固定，另用 <script type="math/tex">t</script> 表示变量。再减去一个在两端都为零的二次项，让中间也多出一个零点。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">k=\frac{f(x)-L(x)}{(x-a)(x-b)}</script>，令

<script type="math/tex; mode=display">\begin{gathered}G(t)=f(t)-L(t)\\{}-k(t-a)(t-b).\end{gathered}</script>

在 <script type="math/tex">a,x,b</script> 三处有 <script type="math/tex">G=0</script>。先在相邻两段用罗尔，得到两个不同的 <script type="math/tex">G^{\prime}</script> 零点。再在它们之间用罗尔，得 <script type="math/tex">G^{\prime\prime}(\xi)=0</script>，即 <script type="math/tex">f^{\prime\prime}(\xi)=2k</script>。代回得到弦误差公式。

因为 <script type="math/tex">(x-a)(x-b)\lt 0</script>，若 <script type="math/tex">f^{\prime\prime}\ge0</script>，则 <script type="math/tex">f(x)\le L(x)</script>。又有

<script type="math/tex; mode=display">(x-a)(b-x)\le\dfrac{(b-a)^2}4,</script>

故误差绝对值至多为 <script type="math/tex">\frac{M(b-a)^2}8</script>。取 <script type="math/tex">M\gt 0</script>、<script type="math/tex">f(t)=\frac{Mt^2}2</script>，在 <script type="math/tex">x=\frac{a+b}2</script> 取等，因此 <script type="math/tex">C=\frac18</script>。

若两端为零，内点 <script type="math/tex">c</script> 的高度是 <script type="math/tex">H\gt 0</script>，同一公式还给出

<script type="math/tex; mode=display">\begin{gathered}f^{\prime\prime}(\xi)=-\dfrac{2H}{(c-a)(b-c)}\\\le-\dfrac{8H}{(b-a)^2}.\end{gathered}</script>

</details>

### 严格凸是否要求二阶导数处处为正

设 <script type="math/tex">f</script> 在 <script type="math/tex">[-1,1]</script> 上二阶连续可导。记 <script type="math/tex">P</script> 为 <script type="math/tex">f^{\prime\prime}\gt 0</script> 处处成立，<script type="math/tex">Q</script> 为任一非退化子区间内曲线严格低于端点弦，<script type="math/tex">R</script> 为 <script type="math/tex">f^{\prime\prime}\ge0</script> 处处成立。判断哪一项正确。

- A　<script type="math/tex">Q</script> 推出 <script type="math/tex">P</script>。
- B　<script type="math/tex">P</script> 推出 <script type="math/tex">Q</script>，且 <script type="math/tex">Q</script> 推出 <script type="math/tex">R</script>。
- C　<script type="math/tex">R</script> 推出 <script type="math/tex">Q</script>。
- D　即使 <script type="math/tex">R</script> 成立，且 <script type="math/tex">f^{\prime\prime}</script> 在任何开子区间上都不恒为零，仍不足以推出 <script type="math/tex">Q</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

从弦误差看正向关系。从中点与两端平均高度的差看逆向关系。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**选 B。** 弦误差公式直接给出 <script type="math/tex">P\Rightarrow Q</script>。若 <script type="math/tex">Q</script> 成立，对内部的 <script type="math/tex">x</script> 取两端 <script type="math/tex">x\pm h</script>，记 <script type="math/tex">S_h=f(x+h)+f(x-h)</script>，则

<script type="math/tex; mode=display">\dfrac{S_h-2f(x)}{h^2}\gt 0.</script>

令 <script type="math/tex">h\to0</script> 得 <script type="math/tex">f^{\prime\prime}(x)\ge0</script>，端点由连续性补上。严格不等式取极限后可能变成等号。

A 的反例是 <script type="math/tex">x^4</script>，其一阶导数严格递增，两段割线斜率严格递增，但 <script type="math/tex">f^{\prime\prime}(0)=0</script>。C 的反例是常函数。D 的条件下任取 <script type="math/tex">u\lt v</script>，

<script type="math/tex; mode=display">\begin{gathered}f^{\prime}(v)-f^{\prime}(u)\\=\int_u^v f^{\prime\prime}(t)\thinspace \mathrm dt\gt 0.\end{gathered}</script>

因此对弦左右两段分别用中值定理，左段斜率严格小于右段，正好推出 <script type="math/tex">Q</script>。

</details>

### 三次方程究竟有几个不同实根

考察 <script type="math/tex">f(x)=x^3-3x+c</script>。先估计最多有几个根，再检查能否达到这个数量。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

若有四个不同实根，相邻两根之间分别会出现什么？再计算两个驻点的高度。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

导数 <script type="math/tex">3x^2-3</script> 只有 <script type="math/tex">-1,1</script> 两个零点。罗尔定理排除了四个不同实根。又有 <script type="math/tex">f(-1)=c+2</script>、<script type="math/tex">f(1)=c-2</script>，结合两端趋势和三个区间上的单调性，<script type="math/tex">-2\lt c\lt 2</script> 时各段恰好一根，<script type="math/tex">|c|\gt 2</script> 时仅一根。

当 <script type="math/tex">c=2</script> 时，<script type="math/tex">f(x)=(x-1)^2(x+2)</script>。在 <script type="math/tex">1</script> 处与横轴相切，没有变号。按不同实根算有两个，按重数算有三个。<script type="math/tex">c=-2</script> 的情形由对称性得到。

</details>

### 已知两个积分，怎样找到导数值

设 <script type="math/tex">f\in C^1[0,1]</script>，且 <script type="math/tex">\int_0^1 f(x)\thinspace \mathrm dx=\frac52</script>、<script type="math/tex">\int_0^1 xf(x)\thinspace \mathrm dx=\frac32</script>。证明内部有一点满足 <script type="math/tex">f^{\prime}=3</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分部积分时要消去端点项，同时只留下常数与一次项作权。取两头为零的抛物线试试。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">w=x(1-x)</script>，有 <script type="math/tex">w^{\prime}=1-2x</script>。于是

<script type="math/tex; mode=display">\begin{gathered}\int_0^1wf^{\prime}\thinspace \mathrm dx\\=-\int_0^1(1-2x)f\thinspace \mathrm dx\\=-\dfrac52+2\cdot\dfrac32=\dfrac12.\end{gathered}</script>

又 <script type="math/tex">\int_0^1w\thinspace \mathrm dx=\frac16</script>，故 <script type="math/tex">\int_0^1w(f^{\prime}-3)\thinspace \mathrm dx=0</script>。若 <script type="math/tex">f^{\prime}-3</script> 在内部没有零点，由连续性它必始终同号，而 <script type="math/tex">w</script> 在内部严格为正，积分就不可能为零。

</details>

**改变目标。** 若连续函数满足 <script type="math/tex">\int_0^1 f\thinspace \mathrm dx=0</script> 和 <script type="math/tex">\int_0^1 xf\thinspace \mathrm dx=1</script>，证明 <script type="math/tex">\max|f|\gt 4</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把 <script type="math/tex">x</script> 换成 <script type="math/tex">x-c</script> 不改变积分。怎样选 <script type="math/tex">c</script> 使两个三角形的面积和最小？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

记 <script type="math/tex">M=\max|f|</script>。对 <script type="math/tex">0\le c\le1</script>，

<script type="math/tex; mode=display">\begin{aligned}1&=\int_0^1(x-c)f(x)\thinspace \mathrm dx\\&\le\dfrac M2[c^2+(1-c)^2].\end{aligned}</script>

取 <script type="math/tex">c=\frac12</script> 得 <script type="math/tex">M\ge4</script>。若等号成立，两侧必须分别恒取 <script type="math/tex">-4</script> 与 <script type="math/tex">4</script>，否则连续性会使某个小区间内的积分严格变小。这与中点连续矛盾，故 <script type="math/tex">M\gt 4</script>。

</details>

### 把积分平均给出的点再用一次

设 <script type="math/tex">f</script> 在 <script type="math/tex">[0,1]</script> 连续、内部可导，<script type="math/tex">f(1)=0</script>。令 <script type="math/tex">H(x)=e^{f(x)}\arctan x</script>，若 <script type="math/tex">\int_0^{\frac2\pi}H(x)\thinspace \mathrm dx=\frac12</script>，证明有内点使 <script type="math/tex">H^{\prime}=0</script>，并写出关于 <script type="math/tex">f^{\prime}</script> 的等式。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先用积分值除以区间长度，再与 <script type="math/tex">H(1)</script> 比较。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

平均高度为 <script type="math/tex">\frac{\frac12}{\frac2\pi}=\frac\pi4=H(1)</script>。积分中值定理给 <script type="math/tex">u\in[0,\frac2\pi]</script> 使 <script type="math/tex">H(u)=H(1)</script>。因为 <script type="math/tex">u\lt 1</script>，可以在 <script type="math/tex">[u,1]</script> 上用罗尔。展开导数，除去正因子 <script type="math/tex">e^{f(\xi)}</script>，得到

<script type="math/tex; mode=display">f^{\prime}(\xi)\arctan\xi=-\dfrac1{1+\xi^2}.</script>

</details>

若已知 <script type="math/tex">0\lt \xi\le1</script> 且 <script type="math/tex">f(\xi)=f(0)</script>，还可以找到 <script type="math/tex">\eta\in(0,\xi)</script> 使

<script type="math/tex; mode=display">\begin{gathered}f^{\prime}(\eta)=(\eta-\xi)f(\eta)\\{}+\int_0^\eta f(t)\thinspace \mathrm dt.\end{gathered}</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把 <script type="math/tex">\xi</script> 当作常数，观察右边两项像哪一个乘积的导数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在 <script type="math/tex">[0,\xi]</script> 上令 <script type="math/tex">G(x)=f(x)-(x-\xi)\int_0^x f(t)\thinspace \mathrm dt</script>。左端积分为零，右端乘子为零，故 <script type="math/tex">G(0)=G(\xi)</script>。令 <script type="math/tex">G^{\prime}(\eta)=0</script> 并展开，就得到目标式。

</details>

### 两个二阶导数怎样在同一点出现

设 <script type="math/tex">f,g</script> 在 <script type="math/tex">[a,b]</script> 上一阶连续可导、内部二阶可导，两者在两端均为零，且内部 <script type="math/tex">g^{\prime\prime}</script> 处处非零。证明某个内点满足 <script type="math/tex">\frac{f^{\prime\prime}(\xi)}{g^{\prime\prime}(\xi)}=\frac{f(\xi)}{g(\xi)}</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

商在端点没有定义。先交叉相乘，尝试求导时能让两个交叉项抵消的式子。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

若 <script type="math/tex">g</script> 还有内部零点，三零点经过两轮罗尔会给出 <script type="math/tex">g^{\prime\prime}</script> 的零点，矛盾。因此内部 <script type="math/tex">g</script> 不为零。取 <script type="math/tex">W=f^{\prime}g-fg^{\prime}</script>，两端都有 <script type="math/tex">W=0</script>。展开导数时 <script type="math/tex">f^{\prime}g^{\prime}</script> 正负抵消，得到

<script type="math/tex; mode=display">W^{\prime}=f^{\prime\prime}g-fg^{\prime\prime}.</script>

罗尔定理给出 <script type="math/tex">W^{\prime}(\xi)=0</script>，此时才除以非零的 <script type="math/tex">g(\xi)g^{\prime\prime}(\xi)</script>。

反过来，若已知 <script type="math/tex">W</script> 处处非零，则 <script type="math/tex">f</script> 的两个内部零点之间必有 <script type="math/tex">g</script> 的零点。否则 <script type="math/tex">g</script> 在这两个零点及其间都非零，商 <script type="math/tex">\frac fg</script> 在小闭区间两端为零，罗尔定理会推出某处 <script type="math/tex">\frac W{g^2}=0</script>。

</details>

### 怎样把二阶导数与函数之和变成一次求导

设 <script type="math/tex">f</script> 在 <script type="math/tex">[-\frac\pi2,\frac\pi2]</script> 上一阶连续可导、内部二阶可导，<script type="math/tex">|f|\le1</script>，且 <script type="math/tex">f(0)^2+f^{\prime}(0)^2=4</script>。证明内部某点有 <script type="math/tex">f^{\prime\prime}+f=0</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

展开 <script type="math/tex">(f^{\prime}v-fv^{\prime})^{\prime}</script>。要求 <script type="math/tex">v^{\prime\prime}=-v</script>，同时希望保留原点处较大的 <script type="math/tex">f^{\prime}(0)</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">v=\cos x</script>，令

<script type="math/tex; mode=display">\begin{aligned}W&=f^{\prime}\cos x+f\sin x,\\W^{\prime}&=(f^{\prime\prime}+f)\cos x.\end{aligned}</script>

两端的 <script type="math/tex">|W|</script> 都不超过 <script type="math/tex">1</script>，而 <script type="math/tex">|W(0)|=|f^{\prime}(0)|\ge\sqrt3</script>。所以绝对值最大点在内部，且此处 <script type="math/tex">W</script> 非零，是 <script type="math/tex">W</script> 自身的极值点。由 <script type="math/tex">W^{\prime}=0</script> 和内部余弦为正即得结论。

</details>

**不等式变式。** 若在全实轴上 <script type="math/tex">f\ge0</script>、<script type="math/tex">|f+f^{\prime\prime}|\le f^{\prime}</script>，证明二阶可导函数 <script type="math/tex">f</script> 恒为零。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先写出 <script type="math/tex">f^{\prime\prime}-f^{\prime}+f\le0</script>。乘上指数函数，让一次导数项进入乘积的二阶导数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">g=e^{-\frac x2}f</script>，则 <script type="math/tex">g\ge0</script>，且

<script type="math/tex; mode=display">\begin{gathered}g^{\prime\prime}+\dfrac34g\\=e^{-\frac x2}(f^{\prime\prime}-f^{\prime}+f)\le0.\end{gathered}</script>

于是 <script type="math/tex">g^{\prime\prime}\le0</script>，图像不高于任何一条切线。只要有一条切线斜率非零，沿某个方向走得足够远，切线就会低于零，迫使 <script type="math/tex">g</script> 也低于零。故 <script type="math/tex">g</script> 恒定，代回不等式只能为零。这里用到了定义域是全实轴。

</details>

### 连用两次柯西定理，证明函数趋于零

若 <script type="math/tex">f</script> 在正半轴二阶可导，且 <script type="math/tex">|f^{\prime\prime}+2xf^{\prime}+(x^2+1)f|\le1</script>，证明 <script type="math/tex">x\to+\infty</script> 时 <script type="math/tex">f(x)\to0</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

比较 <script type="math/tex">(Hf)^{\prime\prime}</script> 中 <script type="math/tex">f^{\prime}</script> 的系数，令 <script type="math/tex">H^{\prime}=xH</script>。随后依次控制两个导数的比值和原函数的比值。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">H=e^{\frac{x^2}2}</script>，有 <script type="math/tex">H^{\prime\prime}=(x^2+1)H</script>。令 <script type="math/tex">G=Hf</script>，展开得

<script type="math/tex; mode=display">\left|\dfrac{G^{\prime\prime}}{H^{\prime\prime}}\right|\le\dfrac1{x^2+1}\to0.</script>

用一个小结论。若 <script type="math/tex">V^{\prime}\gt 0</script>、<script type="math/tex">V\to+\infty</script> 且 <script type="math/tex">\frac{U^{\prime}}{V^{\prime}}\to0</script>，任给 <script type="math/tex">\varepsilon\gt 0</script>，取充分大的 <script type="math/tex">R</script> 使其右侧导数比的绝对值小于 <script type="math/tex">\varepsilon</script>。对 <script type="math/tex">[R,x]</script> 用柯西定理，

<script type="math/tex; mode=display">\begin{gathered}|U(x)-U(R)|\\\le\varepsilon[V(x)-V(R)].\end{gathered}</script>

除以 <script type="math/tex">V(x)</script>，固定端点项趋于零，由 <script type="math/tex">\varepsilon</script> 任意得 <script type="math/tex">\frac UV\to0</script>。先对 <script type="math/tex">G^{\prime},H^{\prime}</script> 用这个结论，再对 <script type="math/tex">G,H</script> 用一次，因为 <script type="math/tex">H^{\prime}</script> 和 <script type="math/tex">H</script> 都递增趋于正无穷。最终 <script type="math/tex">f=\frac GH\to0</script>。两次都不需要假设分子发散。

</details>

### 用两个特征根找最小的斜率上界

已知全实轴上 <script type="math/tex">f,f^{\prime},f^{\prime\prime}</script> 都为正，且 <script type="math/tex">f^{\prime\prime}\le af+bf^{\prime}</script>，其中 <script type="math/tex">a,b\gt 0</script>。求使 <script type="math/tex">f^{\prime}\le\lambda f</script> 对全部这类函数成立的最小常数 <script type="math/tex">\lambda</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

设 <script type="math/tex">G=f^{\prime}-\lambda f</script>。让 <script type="math/tex">G^{\prime}</script> 的上界恰好成为 <script type="math/tex">G</script> 的常数倍，再利用负无穷远处的行为。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">G^{\prime}\le af+(b-\lambda)f^{\prime}</script>，若右边要等于 <script type="math/tex">(b-\lambda)G</script>，需 <script type="math/tex">\lambda^2-b\lambda-a=0</script>。取

<script type="math/tex; mode=display">\begin{gathered}\lambda=\dfrac{b+\sqrt{b^2+4a}}2,\\\mu=b-\lambda\lt 0.\end{gathered}</script>

于是 <script type="math/tex">G^{\prime}\le\mu G</script>，即 <script type="math/tex">(e^{-\mu x}G)^{\prime}\le0</script>。由于 <script type="math/tex">f,f^{\prime}</script> 正且递增，在任一左半轴都有界。当 <script type="math/tex">x\to-\infty</script> 时 <script type="math/tex">e^{-\mu x}\to0</script>，故这个非增函数在左端极限为零，处处非正。于是 <script type="math/tex">G\le0</script>。

还可核对 <script type="math/tex">f^{\prime}</script> 在负无穷的极限为零。若极限为 <script type="math/tex">\ell\gt 0</script>，在 <script type="math/tex">[x,x_0]</script> 上用中值定理得 <script type="math/tex">f(x_0)-f(x)\ge\ell(x_0-x)</script>，右边可任意大，与 <script type="math/tex">f(x)\gt 0</script> 矛盾。

最后取 <script type="math/tex">f(x)=e^{\lambda x}</script>，原不等式取等，且 <script type="math/tex">\frac{f^{\prime}}f=\lambda</script>，所求常数不能再小。

</details>

回看这些构造，最值得在草稿纸上保留的是两行。第一行写辅助函数的端点值，第二行写它的导数。前一行说明中值点从哪里来，后一行说明这个点能解决什么问题。

[上一篇：导数与微分自测：差商、参数分支与高阶导数](/notes/engineering-math-derivatives-06/) · [下一篇：泰勒公式：展开阶数与余项估计](/notes/engineering-math-derivative-applications-02/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
