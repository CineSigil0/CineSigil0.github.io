---
title: 夹挤准则与两个重要极限
date: 2026-12-17 10:30:00
description: 从振荡曲线的上下界出发，用单调有界与柯西准则判断收敛，再用单位圆和二项式推导两个重要极限。
categories: [工科数学分析]
tags: [极限与连续, 夹挤准则, 柯西准则, 重要极限]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/limit-unit-circle.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 夹挤准则、单调有界与柯西准则

把 <script type="math/tex">x</script> 到零的距离缩短一半，<script type="math/tex">x\sin\dfrac1x</script> 的振荡会更密。能不能不算正弦值，就给这次振荡的高度划一道界？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先把角度当成任意实数 <script type="math/tex">t</script>。无论它多大，都有 <script type="math/tex">|\sin t|\le1</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">\left|x\sin\dfrac1x\right|\le|x|</script>，高度的上界也缩小了一半。给定 <script type="math/tex">\varepsilon\gt 0</script>，只要 <script type="math/tex">0\lt |x|\lt \varepsilon</script>，函数值到零的距离就小于 <script type="math/tex">\varepsilon</script>。一次估计就覆盖了所有波峰和波谷。

</details>

![左侧是数列进入误差带，右侧是振荡曲线被两条直线夹住](/images/engineering-math/limit-squeeze-envelope.webp)

左图的 <script type="math/tex">1+\dfrac1n</script> 在 <script type="math/tex">n\gt 10</script> 后与 <script type="math/tex">1</script> 的距离小于 <script type="math/tex">0.1</script>。右图看的是 <script type="math/tex">x</script> 向零靠近的过程，夹着曲线的两条线在原点相交。若把外面的 <script type="math/tex">x</script> 去掉，单看 <script type="math/tex">\sin\dfrac1x</script>，还会趋于零吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

反过来选择角度，让正弦依次取到最高值和最低值。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">x_n=\dfrac1{2n\pi+\frac\pi2}</script> 和 <script type="math/tex">y_n=\dfrac1{2n\pi+\frac{3\pi}2}</script>。两列输入都趋于零，沿第一列正弦恒为 <script type="math/tex">1</script>，沿第二列恒为 <script type="math/tex">-1</script>。因此去掉因子后，函数没有极限。

</details>

### 两侧的界必须合到同一个数

设从某一项起有 <script type="math/tex">y_n\le x_n\le z_n</script>，且 <script type="math/tex">y_n\to a</script>、<script type="math/tex">z_n\to a</script>。给定 <script type="math/tex">\varepsilon\gt 0</script>，分别找到能保证 <script type="math/tex">y_n\gt a-\varepsilon</script> 和 <script type="math/tex">z_n\lt a+\varepsilon</script> 的下标。把这两个下标和最初保证大小关系的下标一起取最大值，此后就有

<script type="math/tex; mode=display">a-\varepsilon\lt y_n\le x_n\le z_n\lt a+\varepsilon.</script>

这正是 <script type="math/tex">x_n\to a</script> 的定义。函数情形中，把几个下标的最大值换成几个邻域半径的最小值即可。

例如 <script type="math/tex">0\le x^2|\sin(\dfrac1x)|\le x^2</script>。当 <script type="math/tex">x</script> 从 <script type="math/tex">0.1</script> 变为 <script type="math/tex">0.01</script>，上界从 <script type="math/tex">0.01</script> 缩到 <script type="math/tex">0.0001</script>，下界仍为零。反观 <script type="math/tex">-1\le\sin n\le1</script>，上下界之间始终相差 <script type="math/tex">2</script>，这条估计只能说明有界。

### 求和时把每一项的误差加起来

令 <script type="math/tex">a_1=100</script>，从第二项起全为 <script type="math/tex">1</script>。前 <script type="math/tex">n</script> 项的平均值是 <script type="math/tex">1+\dfrac{99}n</script>。第一项的偏差一直是 <script type="math/tex">99</script>，平均后它的贡献却趋于零。

一般地，若 <script type="math/tex">a_k\to A</script>，先固定一个 <script type="math/tex">K</script>，使 <script type="math/tex">k\gt K</script> 时 <script type="math/tex">|a_k-A|\lt \dfrac\varepsilon2</script>。令 <script type="math/tex">C_K=\sum_{k=1}^K|a_k-A|</script>。对 <script type="math/tex">n\gt K</script>，由三角不等式得到

<script type="math/tex; mode=display">\left|\dfrac1n\sum_{k=1}^n a_k-A\right|\le\dfrac{C_K}n+\dfrac\varepsilon2.</script>

固定 <script type="math/tex">K</script> 以后再增大 <script type="math/tex">n</script>，使第一项小于 <script type="math/tex">\dfrac\varepsilon2</script>，就证明了算术平均也趋于 <script type="math/tex">A</script>。如果每项所占的份量不同，可对照[加权平均与上下极限](/notes/engineering-math-limits-03/)。

### 练习　项数随下标增加的根式和

求 <script type="math/tex">S_n=\sum_{k=1}^n\dfrac1{\sqrt{n^2+2k}}</script> 的极限，并给出只含 <script type="math/tex">n</script> 的误差上界。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

对所有 <script type="math/tex">1\le k\le n</script>，用同一个最小分母和最大分母来估计。取倒数时注意方向。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

每项介于 <script type="math/tex">\dfrac1{\sqrt{n^2+2n}}</script> 与 <script type="math/tex">\dfrac1n</script> 之间。将两端各乘 <script type="math/tex">n</script>，得到 <script type="math/tex">\dfrac1{\sqrt{1+\frac2n}}\le S_n\le1</script>，两端都趋于 <script type="math/tex">1</script>。记 <script type="math/tex">r=\sqrt{1+\dfrac2n}</script>，有

<script type="math/tex; mode=display">\begin{gathered}0\le1-S_n\le1-\dfrac1r\\ =\dfrac2{nr(r+1)}.\end{gathered}</script>

因为 <script type="math/tex">r\ge1</script>，右端至多为 <script type="math/tex">\dfrac1n</script>。例如取 <script type="math/tex">n=100</script>，误差就不超过 <script type="math/tex">0.01</script>。

</details>

### 单调数列应该在哪一侧找界

| 已知趋势 | 还需要 | 极限 |
| --- | --- | --- |
| 单调不减 | 一个上界 | 所有项的上确界 |
| 单调不增 | 一个下界 | 所有项的下确界 |

设实数列 <script type="math/tex">x_n</script> 单调不减且有上界。实数的完备性保证存在最小上界 <script type="math/tex">L=\sup\lbrace x_n:n\ge1\rbrace</script>。任给 <script type="math/tex">\varepsilon\gt 0</script>，若每一项都不超过 <script type="math/tex">L-\varepsilon</script>，就找到了一个比 <script type="math/tex">L</script> 更小的上界，矛盾。

因此总有某个 <script type="math/tex">N</script> 使 <script type="math/tex">x_N\gt L-\varepsilon</script>。单调性保证对每个 <script type="math/tex">n\ge N</script> 都有

<script type="math/tex; mode=display">L-\varepsilon\lt x_N\le x_n\le L.</script>

由此得 <script type="math/tex">|x_n-L|\lt \varepsilon</script>。对单调不增且有下界的数列，取相反数就能用同一论证。收敛本身不要求单调，例如 <script type="math/tex">\dfrac{(-1)^n}n\to0</script>。

递推题里，先检查每一步是否有定义，再找一个能把所有项留在里面的区间。证出单调和有界以后，才可以利用递推函数的连续性求不动点。

### 不知道极限值时，比较尾部任意两项

**柯西准则**说，实数列 <script type="math/tex">a_n</script> 收敛，当且仅当对任意 <script type="math/tex">\varepsilon\gt 0</script>，都存在 <script type="math/tex">N</script>，使所有 <script type="math/tex">m,n\ge N</script> 满足 <script type="math/tex">|a_m-a_n|\lt \varepsilon</script>。例如 <script type="math/tex">a_n=\dfrac1n</script>，取 <script type="math/tex">N\gt \dfrac1\varepsilon</script>，后面各项都在 <script type="math/tex">(0,\dfrac1N]</script> 内，任意两项的距离自然小于 <script type="math/tex">\varepsilon</script>。

若已知 <script type="math/tex">a_n\to A</script>，让两项到 <script type="math/tex">A</script> 的距离都小于 <script type="math/tex">\dfrac\varepsilon2</script>，三角不等式就给出了柯西条件。

反过来，先在柯西条件中取 <script type="math/tex">\varepsilon=1</script>。从某一项起，所有项与 <script type="math/tex">a_N</script> 的距离都小于 <script type="math/tex">1</script>。再算上前面有限项，整个数列有界。记

<script type="math/tex; mode=display">U_n=\sup_{k\ge n}a_k,\qquad L_n=\inf_{k\ge n}a_k.</script>

尾部缩短时，<script type="math/tex">U_n</script> 不增，<script type="math/tex">L_n</script> 不减，所以两者都收敛。给定任意 <script type="math/tex">\varepsilon\gt 0</script>，足够靠后时任意两项相距小于 <script type="math/tex">\varepsilon</script>，对尾部取上、下确界就得 <script type="math/tex">0\le U_n-L_n\le\varepsilon</script>。因此两列的极限相同。最后用 <script type="math/tex">L_n\le a_n\le U_n</script> 夹出原列收敛。

### 练习　怎样一次控制任意多项尾和

设 <script type="math/tex">a_n=\sum_{k=1}^n\dfrac{2^k}{k!}</script>。不求出和的具体数值，证明它收敛。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

记 <script type="math/tex">b_k=\dfrac{2^k}{k!}</script>。从哪一项起，下一项至多是当前项的一半？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当 <script type="math/tex">k\ge3</script> 时，<script type="math/tex">\dfrac{b_{k+1}}{b_k}=\dfrac2{k+1}\le\dfrac12</script>，故 <script type="math/tex">b_k\to0</script>。对任意正整数 <script type="math/tex">p</script> 和 <script type="math/tex">n\ge3</script>，

<script type="math/tex; mode=display">\begin{gathered}0\le a_{n+p}-a_n\\ \le b_{n+1}\sum_{j=0}^{p-1}2^{-j}\le2b_{n+1}.\end{gathered}</script>

最后的上界与 <script type="math/tex">p</script> 无关，且随 <script type="math/tex">n</script> 趋于零。这就控制了尾部任意两项的距离。

</details>

### 进阶练习　奇数项能否跟上偶数项

设有界数列 <script type="math/tex">\lbrace a_n\rbrace</script> 满足 <script type="math/tex">a_{2n}\to0</script>，且 <script type="math/tex">|a_{n+1}-a_n|\le b_n</script>，其中 <script type="math/tex">b_n\ge0</script>。判断以下四个说法。

- A　若有无穷多个 <script type="math/tex">n</script> 使 <script type="math/tex">b_n=0</script>，就有 <script type="math/tex">a_n\to0</script>。
- B　若 <script type="math/tex">a_n\to0</script>，就有 <script type="math/tex">b_n\to0</script>。
- C　若 <script type="math/tex">b_n\to0</script>，就有 <script type="math/tex">a_n\to0</script>。
- D　即使 <script type="math/tex">\sum_{n=1}^\infty b_n</script> 收敛，<script type="math/tex">a_n</script> 仍可能不收敛。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

尝试用相邻的偶数项估计奇数项。注意 <script type="math/tex">b_n</script> 可以比实际差值大很多。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

只有 C 正确。因为 <script type="math/tex">|a_{2n+1}|\le |a_{2n}|+b_{2n}</script>，右端趋于零，奇偶两列便有相同的极限。若级数收敛，必有 <script type="math/tex">b_n\to0</script>，所以 D 也被排除。

对 A，让数列循环出现 <script type="math/tex">0,0,1,0</script>，取 <script type="math/tex">b_n=|a_{n+1}-a_n|</script>。偶数项全为零，相邻差也会反复为零，仍有无穷多项为 <script type="math/tex">1</script>。对 B，取 <script type="math/tex">a_n=0</script>、<script type="math/tex">b_n=1</script> 即可。

</details>

### 进阶练习　根式递推的几何误差界

设 <script type="math/tex">a_1=1</script>、<script type="math/tex">a_{n+1}=\sqrt{3+a_n}</script>。证明数列收敛，求极限 <script type="math/tex">\alpha</script>，并找常数 <script type="math/tex">C\gt 0</script> 使

<script type="math/tex; mode=display">\sum_{k=n}^\infty(a_{k+1}-a_k)=\alpha-a_n\le C\thinspace 3^{-n}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先解正不动点，再证明每一步都留在它的左边。有理化 <script type="math/tex">\alpha-a_{n+1}</script>，能否让误差每次最多剩下原来的三分之一？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

方程 <script type="math/tex">\alpha^2=3+\alpha</script> 的正根为 <script type="math/tex">\alpha=\dfrac{1+\sqrt{13}}2</script>。若 <script type="math/tex">1\le a_n\lt \alpha</script>，则 <script type="math/tex">a_n^2\lt 3+a_n</script>，且 <script type="math/tex">a_{n+1}\lt \alpha</script>。由归纳法，数列递增有上界，极限只能是上述正根。

由 <script type="math/tex">\alpha-a_{n+1}=\dfrac{\alpha-a_n}{\alpha+a_{n+1}}</script>，分母至少为 <script type="math/tex">\alpha+2\gt 3</script>，所以 <script type="math/tex">\alpha-a_n\le(\alpha-1)3^{-(n-1)}</script>。左边的级数部分和为 <script type="math/tex">a_{m+1}-a_n</script>，令 <script type="math/tex">m\to\infty</script> 即得等式。可取 <script type="math/tex">C=3(\alpha-1)</script>。

</details>

### 进阶练习　两个递推数列相加后的二阶项

设 <script type="math/tex">a_1=b_1=1</script>，<script type="math/tex">a_{n+1}=\dfrac{a_n}{1+2a_n}</script>，<script type="math/tex">b_{n+1}=\dfrac{b_n}{1+b_n}</script>。分别求 <script type="math/tex">n(a_n+b_n)</script> 和 <script type="math/tex">n^2(a_n+b_n-\dfrac3{2n})</script> 的极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

各项都为正。取倒数后，两个数列的相邻增量都是常数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">\dfrac1{a_{n+1}}=\dfrac1{a_n}+2</script> 得 <script type="math/tex">a_n=\dfrac1{2n-1}</script>，同理 <script type="math/tex">b_n=\dfrac1n</script>。第一问得 <script type="math/tex">\dfrac32</script>。第二问中，扣去主项后只剩

<script type="math/tex; mode=display">\begin{gathered}n^2\left(\dfrac1{2n-1}-\dfrac1{2n}\right)\\ =\dfrac n{2(2n-1)}.\end{gathered}</script>

因此第二个极限为 <script type="math/tex">\dfrac14</script>。

</details>

### 进阶练习　平方根迭代为什么越算越快

设 <script type="math/tex">a_1=1</script>，<script type="math/tex">a_{n+1}=\dfrac12(a_n+\dfrac2{a_n})</script>。证明从第二项起严格递减且趋于 <script type="math/tex">\sqrt2</script>，再求 <script type="math/tex">\dfrac{a_{n+1}-\sqrt2}{(a_n-\sqrt2)^2}</script> 的极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把下一项与 <script type="math/tex">\sqrt2</script> 的差通分，观察分子是不是完全平方。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

<script type="math/tex">a_2=\dfrac32\gt \sqrt2</script>。由 <script type="math/tex">a_{n+1}-\sqrt2=\dfrac{(a_n-\sqrt2)^2}{2a_n}</script>，此后每项都大于 <script type="math/tex">\sqrt2</script>。又有 <script type="math/tex">a_{n+1}-a_n=\dfrac{2-a_n^2}{2a_n}\lt 0</script>，所以极限存在。代回递推式得正根 <script type="math/tex">\sqrt2</script>。题中的误差比正好等于 <script type="math/tex">\dfrac1{2a_n}</script>，极限为 <script type="math/tex">\dfrac1{2\sqrt2}</script>。

</details>

### 进阶练习　相邻两次误差的比值

设 <script type="math/tex">a_1=0</script>，<script type="math/tex">a_{n+1}=\dfrac{a_n+2}{a_n+3}</script>，<script type="math/tex">\alpha=\sqrt3-1</script>。证明 <script type="math/tex">a_n\to\alpha</script>，并求 <script type="math/tex">\dfrac{\alpha-a_{n+1}}{\alpha-a_n}</script> 的极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

记 <script type="math/tex">h(x)=\dfrac{x+2}{x+3}</script>。把 <script type="math/tex">\alpha</script> 也写成 <script type="math/tex">h(\alpha)</script>，再与 <script type="math/tex">h(a_n)</script> 通分相减。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

<script type="math/tex">h</script> 在 <script type="math/tex">[0,\alpha]</script> 上严格递增且 <script type="math/tex">h(\alpha)=\alpha</script>。当 <script type="math/tex">0\le x\lt \alpha</script> 时，<script type="math/tex">h(x)-x=\dfrac{2-2x-x^2}{x+3}\gt 0</script>。所以数列递增且始终小于 <script type="math/tex">\alpha</script>，极限是唯一非负不动点 <script type="math/tex">\alpha</script>。两式相减后约去 <script type="math/tex">\alpha-a_n</script>，误差比为 <script type="math/tex">\dfrac1{(a_n+3)(\alpha+3)}</script>，趋于 <script type="math/tex">\dfrac1{(\alpha+3)^2}</script>。

</details>

## 单位圆上的正弦极限与自然常数的构造

### 让角度与正弦出现在同一张图上

在单位圆上取 <script type="math/tex">A=(1,0)</script>，让半径 <script type="math/tex">OB</script> 与 <script type="math/tex">OA</script> 的夹角为 <script type="math/tex">x</script> 弧度，其中 <script type="math/tex">0\lt x\lt \dfrac\pi2</script>。过 <script type="math/tex">A</script> 作切线，与射线 <script type="math/tex">OB</script> 交于 <script type="math/tex">T=(1,\tan x)</script>。

![内接三角形、单位圆扇形与外切三角形的面积比较](/images/engineering-math/limit-unit-circle.webp)

三块图形共用半径 <script type="math/tex">OA</script>。三角形 <script type="math/tex">OAB</script> 的高为 <script type="math/tex">\sin x</script>，扇形弧长为 <script type="math/tex">x</script>，三角形 <script type="math/tex">OAT</script> 的高为 <script type="math/tex">\tan x</script>。把面积从小到大排列，得到

<script type="math/tex; mode=display">\dfrac{\sin x}2\lt \dfrac x2\lt \dfrac{\tan x}2.</script>

![在同一单位圆叠放三块区域，右图以π 的五分之一为例比较面积](/images/engineering-math/limit-area-comparison.webp)

图中左侧给出包含关系，右侧取 <script type="math/tex">x=\dfrac\pi5</script> 比较三块面积。消掉共同系数，再利用 <script type="math/tex">x</script> 和 <script type="math/tex">\cos x</script> 均为正，就得到 <script type="math/tex">\cos x\lt \dfrac{\sin x}x\lt 1</script>。

由刚才的几何比较和正弦的奇性，零点附近有 <script type="math/tex">|\sin t|\le |t|</script>。因此

<script type="math/tex; mode=display">0\le1-\cos x=2\sin^2\dfrac x2\le\dfrac{x^2}2.</script>

这说明 <script type="math/tex">\cos x\to1</script>。夹挤得到右极限为 <script type="math/tex">1</script>，再由 <script type="math/tex">\dfrac{\sin x}x</script> 的偶性得出左极限也为 <script type="math/tex">1</script>。整个证明只用了弧度、面积与恒等式，避开了依赖此极限的求导公式。

### 练习　换角后别漏掉倍率

已知 <script type="math/tex">\dfrac{\sin(3x)}x\to3</script>。不用导数，求 <script type="math/tex">\lim\limits_{x\to0}\dfrac{1-\cos(3x)}{x^2}</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先用半角公式，把正弦的角和分母配成同一个量。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">u=\dfrac{3x}2</script>，则 <script type="math/tex">u\to0</script>。由 <script type="math/tex">1-\cos(3x)=2\sin^2u</script>，原式等于 <script type="math/tex">\dfrac92(\dfrac{\sin u}u)^2</script>，故极限为 <script type="math/tex">\dfrac92</script>。

</details>

### 先证明数列收敛，再定义自然常数

考虑 <script type="math/tex">a_n=(1+\dfrac1n)^n</script>。用二项式定理把每一项中的 <script type="math/tex">n</script> 提进乘积，得到

<script type="math/tex; mode=display">a_n=\sum_{k=0}^n\dfrac1{k!}\prod_{j=0}^{k-1}\left(1-\dfrac jn\right).</script>

当 <script type="math/tex">k=0</script> 时空积为 <script type="math/tex">1</script>。固定 <script type="math/tex">k</script>，原有的各个因子随着 <script type="math/tex">n</script> 增大而不减。换到 <script type="math/tex">n+1</script> 时还会多出一个正项，因此 <script type="math/tex">a_n</script> 递增。又因 <script type="math/tex">k!\ge2^{k-1}</script>（<script type="math/tex">k\ge2</script>），有

<script type="math/tex; mode=display">a_n\le\sum_{k=0}^n\dfrac1{k!}\lt 2+\sum_{k=2}^\infty\dfrac1{2^{k-1}}=3.</script>

由单调有界准则，数列收敛。把这个极限记为 <script type="math/tex">e</script>。直接得到 <script type="math/tex">2\le e\le3</script>。若要严格小于 <script type="math/tex">3</script>，注意在 <script type="math/tex">k=3</script> 处用 <script type="math/tex">\dfrac14</script> 代替 <script type="math/tex">\dfrac16</script> 多算了固定的 <script type="math/tex">\dfrac1{12}</script>，因此 <script type="math/tex">e\le3-\dfrac1{12}</script>。

### 从正整数推广到实数及负无穷远

当 <script type="math/tex">x\to+\infty</script>，令 <script type="math/tex">n=\lfloor x\rfloor</script>。由 <script type="math/tex">n\le x\lt n+1</script>，底数和指数分别取较小值、较大值，可以夹出

<script type="math/tex; mode=display">\begin{gathered}\left(1+\dfrac1{n+1}\right)^n\\ \le\left(1+\dfrac1x\right)^x\\ \le\left(1+\dfrac1n\right)^{n+1}.\end{gathered}</script>

上界是 <script type="math/tex">a_n(1+\dfrac1n)</script>，下界是 <script type="math/tex">a_{n+1}</script> 除以 <script type="math/tex">1+\dfrac1{n+1}</script>，都趋于 <script type="math/tex">e</script>。当 <script type="math/tex">x\to-\infty</script>，令 <script type="math/tex">y=-x\gt 1</script>、<script type="math/tex">t=y-1</script>，则

<script type="math/tex; mode=display">\left(1-\dfrac1y\right)^{-y}=\left(1+\dfrac1t\right)^{t+1}\to e.</script>

两侧结论合起来，令 <script type="math/tex">x=\dfrac1u</script>，就得到 <script type="math/tex">\lim\limits_{u\to0}(1+u)^{\frac1u}=e</script>。

### 幂指极限中，底数的偏差被放大了多少

利用对数的连续性取对数，得到 <script type="math/tex">\dfrac{\ln(1+u)}u\to1</script>。再令 <script type="math/tex">t=e^u-1</script>，则 <script type="math/tex">u=\ln(1+t)</script>，由指数函数的连续性可知 <script type="math/tex">t\to0</script>，故 <script type="math/tex">\dfrac{e^u-1}u\to1</script>。这样安排推导顺序，可以避免用所求的极限反过来证明自身。

若 <script type="math/tex">u\to0</script>、<script type="math/tex">vu\to c</script> 且最终 <script type="math/tex">1+u\gt 0</script>，将 <script type="math/tex">R(u)=\dfrac{\ln(1+u)}u</script> 在零点补为 <script type="math/tex">R(0)=1</script>。于是即使内层反复取到零，也有

<script type="math/tex; mode=display">(1+u)^v=\exp(vuR(u))\to e^c.</script>

例如 <script type="math/tex">x\to0^+</script> 时，<script type="math/tex">x\ln x\to0</script>，所以 <script type="math/tex">x^x\to1</script>。若题目还要减去主极限，就得提高精度。用零点处的泰勒展开，<script type="math/tex">n\ln(1+\dfrac1n)=1-\dfrac1{2n}+o(\dfrac1n)</script>，再用指数极限，得到 <script type="math/tex">n[(1+\dfrac1n)^n-e]\to-\dfrac e2</script>。

### 练习　底数趋于一，指数趋向两侧

求 <script type="math/tex">\lim\limits_{x\to0}(1+2x)^{\frac3x}</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先检查底数的符号，再把偏差 <script type="math/tex">u</script> 和指数 <script type="math/tex">v</script> 相乘。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

零点附近 <script type="math/tex">1+2x\gt 0</script>。取 <script type="math/tex">u=2x</script>、<script type="math/tex">v=\dfrac3x</script>，则 <script type="math/tex">vu=6</script>。两侧的乘积相同，极限都是 <script type="math/tex">e^6</script>。

</details>

### 移动的最大值与阶乘比值

在 <script type="math/tex">[0,1]</script> 上，<script type="math/tex">f_n(x)=nx(1-x)^n</script> 对每个固定的 <script type="math/tex">x</script> 都趋于零。但内部导数的符号由 <script type="math/tex">1-(n+1)x</script> 决定，峰顶会移到 <script type="math/tex">x=\dfrac1{n+1}</script>。最大值是 <script type="math/tex">(\dfrac n{n+1})^{n+1}\to e^{-1}</script>。先固定位置再取极限，会漏掉这个移动的峰。

若有固定的 <script type="math/tex">m</script> 个非负数，最大数为 <script type="math/tex">M</script>，它们的 <script type="math/tex">n</script> 次幂之和开 <script type="math/tex">n</script> 次根，所得值夹在 <script type="math/tex">M</script> 和 <script type="math/tex">m^{\frac1n}M</script> 之间，因而趋于 <script type="math/tex">M</script>。项数也变化时，须重新检查右端是否仍趋于 <script type="math/tex">M</script>。

再看 <script type="math/tex">b_n=\dfrac{n^n}{4^n n!}</script>。相邻两项相除，阶乘几乎完全约掉。

<script type="math/tex; mode=display">\dfrac{b_{n+1}}{b_n}=\dfrac14\left(1+\dfrac1n\right)^n\to\dfrac e4\lt 1.</script>

选 <script type="math/tex">\dfrac e4\lt q\lt 1</script>，从某项起每一步至多乘 <script type="math/tex">q</script>，所以 <script type="math/tex">b_n\to0</script>。组合数倒数的和也适合先算相邻比。由于 <script type="math/tex">\dfrac{\binom n{k+1}}{\binom nk}=\dfrac{n-k}{k+1}</script>，结合对称性，<script type="math/tex">2\le k\le n-2</script> 时每个组合数至少是 <script type="math/tex">\binom n2</script>。中间这段倒数之和至多为 <script type="math/tex">\dfrac{2(n-3)}{n(n-1)}\to0</script>，两端的项另算。

### 进阶练习　一次误差抵消后还剩多少

设 <script type="math/tex">n\ge2</script>，<script type="math/tex">A_n=(\dfrac{1+\frac2n}{1-\frac1n})^n</script>。用泰勒展开求

<script type="math/tex; mode=display">\lim_{n\to\infty}n^2\left[A_ne^{-3}\left(1+\dfrac3{2n}\right)-1\right].</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

令 <script type="math/tex">t=\dfrac1n</script>。对数里还要除以 <script type="math/tex">t</script>，所以两个对数都要保留到三次项。还原指数时别漏掉一次项的平方。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

对数差 <script type="math/tex">\ln(1+2t)-\ln(1-t)</script> 展开为 <script type="math/tex">3t-\dfrac32t^2+3t^3+O(t^4)</script>。除以 <script type="math/tex">t</script> 再减 <script type="math/tex">3</script>，得到 <script type="math/tex">\ln(A_ne^{-3})=-\dfrac32t+3t^2+O(t^3)</script>。

还原指数，常数项为 <script type="math/tex">1</script>，一次项为 <script type="math/tex">-\dfrac32t</script>，二次系数为 <script type="math/tex">3+\dfrac98=\dfrac{33}8</script>。再乘 <script type="math/tex">1+\dfrac32t</script>，一次项抵消，二次系数为 <script type="math/tex">\dfrac{33}8-\dfrac94=\dfrac{15}8</script>，这就是所求极限。

</details>

### 进阶练习　左右两侧的一次项能否抵消

设 <script type="math/tex">H(x)=(1+x+x|x|)^{\frac1x}</script>，其中 <script type="math/tex">x</script> 充分接近零且非零。求使函数连续的 <script type="math/tex">H(0)</script> 和左右导数，再求

<script type="math/tex; mode=display">\lim_{x\to0^+}\dfrac{H(x)H(-x)-e^2-e^2x}{x^2}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

记 <script type="math/tex">s=\operatorname{sgn}x</script>，把 <script type="math/tex">x|x|</script> 写成 <script type="math/tex">sx^2</script>。代入 <script type="math/tex">-x</script> 时，符号和一次幂都要改变。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

底数在零点附近为正。展开对数得

<script type="math/tex; mode=display">\begin{gathered}\ln H(x)=1+(s-\dfrac12)x\\ +(\dfrac13-s)x^2+O(x^3).\end{gathered}</script>

所以 <script type="math/tex">H(0)=e</script>，右导数 <script type="math/tex">H_{+}^{\prime}(0)=\dfrac e2</script>，左导数 <script type="math/tex">H_{-}^{\prime}(0)=-\dfrac{3e}2</script>。当 <script type="math/tex">x\gt 0</script>，两对数之和为 <script type="math/tex">2+2x+\dfrac23x^2+O(x^3)</script>。

还原指数后，乘积的一次项为 <script type="math/tex">2e^2x</script>。题目只扣去 <script type="math/tex">e^2x</script>，所以商趋于 <script type="math/tex">+\infty</script>。若改为扣去完整的一次项，二次系数就是 <script type="math/tex">e^2(\dfrac23+2)=\dfrac{8e^2}3</script>。

</details>

[上一篇：极限运算与复合函数：分母下界、去心条件与幂指型](/notes/engineering-math-limits-04/) · [下一篇：等价无穷小：相消与余项估计](/notes/engineering-math-limits-06/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
