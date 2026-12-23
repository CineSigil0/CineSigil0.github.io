---
title: 导数证明题：差商、反例与函数方程
date: 2026-12-22 10:31:00
description: 把移动的两个函数值还原成基点差商，用反例检查可导条件，再从一个点的导数推出函数方程的全局解。
categories: [工科数学分析]
tags: [导数与微分, 差商, 反例, 函数方程]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/derivative-intercept.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 移动差商与点处的线性展开

已知 <script type="math/tex">f^{\prime}(2)=3</script>，能求出下面的极限吗？

<script type="math/tex; mode=display">\lim_{h\to0}\dfrac{f(2+2h)-f(2-h)}h.</script>

分子里的两个位置都在移动。题目给出的信息却集中在固定点 <script type="math/tex">2</script>。要让两者接上，可以把缺少的那个函数值补回去。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

在分子里加上再减去 <script type="math/tex">f(2)</script>。第二个输入相对于基点的有向步长是多少？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

把原式中的商拆成两项。

<script type="math/tex; mode=display">\begin{gathered}2\cdot\dfrac{f(2+2h)-f(2)}{2h}\\{}+\dfrac{f(2-h)-f(2)}{-h}.\end{gathered}</script>

第一段对应增量 <script type="math/tex">2h</script>，第二段对应增量 <script type="math/tex">-h</script>。第二段的减号已经被负步长吸收。两个完整差商都趋于 <script type="math/tex">3</script>，所以答案是 <script type="math/tex">2\cdot3+3=9</script>。

</details>

**反向判断。** 若只知道原极限存在且有限，能推出 <script type="math/tex">f</script> 在 <script type="math/tex">2</script> 处可导吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

观察 <script type="math/tex">h\ne0</script> 时，分子里有没有用到 <script type="math/tex">f(2)</script>。能否只改变这一点的值？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">f(2)=1</script>，其他点的函数值全为零。每当 <script type="math/tex">h\ne0</script>，两个移动点的函数值都为零，原极限等于零。可是 <script type="math/tex">f</script> 在 <script type="math/tex">2</script> 处不连续，因此不可导。

为什么常见的尖角反例在这里不合用？取 <script type="math/tex">f(2+t)=|t|</script>，分子变成 <script type="math/tex">2|h|-|h|=|h|</script>，除以 <script type="math/tex">h</script> 后左右极限不同。这个函数连题目的已知条件都不满足。

</details>

### 先认清求导对象

| 题面中的线索 | 第一步 | 要检查的条件 |
| --- | --- | --- |
| 指定点、分段或绝对值 | 写左右差商 | 接点的真实值与连续性 |
| 一般函数求导 | 分清复合、乘积和商 | 定义域与非零分母 |
| 函数方程 | 把增量移回已知点 | 代入值都在定义域内 |
| 高阶导数 | 找低次因子或递推 | 阶数足够，指标非负 |
| 参数曲线 | 确定切点和切向量 | 横向速度能否作分母 |
| 近似与误差 | 选基点，核对单位 | 估计值与严格界分开 |

以 <script type="math/tex">f(a+2h)-f(a-3h)</script> 为例，两个输入相差 <script type="math/tex">5h</script>。如果原题的分母是 <script type="math/tex">h</script>，就必须保留倍率 <script type="math/tex">5</script>。加减 <script type="math/tex">f(a)</script> 后配成两个完整差商，分别乘以 <script type="math/tex">2</script> 和 <script type="math/tex">3</script>，极限为 <script type="math/tex">5f^{\prime}(a)</script>。若把分母直接换成 <script type="math/tex">5h</script>，就改变了题目。

### 为什么不同的小量可以统一到同一步长

在 <script type="math/tex">a</script> 处可导，意味着能写成

<script type="math/tex; mode=display">\begin{gathered}f(a+u)-f(a)\\=f^{\prime}(a)u+r(u),\end{gathered}</script>

其中 <script type="math/tex">r(0)=0</script>，且 <script type="math/tex">\dfrac{r(u)}u\to0</script>。当 <script type="math/tex">u=u(h)\to0</script> 且 <script type="math/tex">u=O(h)</script> 时，证明 <script type="math/tex">r(u(h))=o(h)</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先用一个固定常数 <script type="math/tex">C</script> 控制 <script type="math/tex">|u|</script>，再在足够小的范围内估计 <script type="math/tex">|r(u)|</script>。让不等式也能覆盖 <script type="math/tex">u=0</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">u=O(h)</script>，有常数 <script type="math/tex">C\gt 0</script> 使充分小的 <script type="math/tex">h</script> 满足 <script type="math/tex">|u|\le C|h|</script>。任给 <script type="math/tex">\varepsilon\gt 0</script>，由 <script type="math/tex">r(u)=o(u)</script>，在零附近有

<script type="math/tex; mode=display">|r(u)|\le\dfrac{\varepsilon}C|u|\le\varepsilon|h|.</script>

当 <script type="math/tex">u=0</script> 时同样成立。故 <script type="math/tex">\dfrac{r(u(h))}h\to0</script>。整个证明没有除以可能为零的中间增量。

</details>

**数值核对。** 平方函数在 <script type="math/tex">1</script> 处的增量是 <script type="math/tex">2h+h^2</script>。取 <script type="math/tex">h=0.01</script>，线性部分为 <script type="math/tex">0.02</script>，余项为 <script type="math/tex">0.0001</script>。两项都变小，但除以 <script type="math/tex">h</script> 后前者变成常数 <script type="math/tex">2</script>，后者还会继续趋零。这就是保留线性主部的理由。

### 同一个基点，两个不同的分母

设 <script type="math/tex">f</script> 在 <script type="math/tex">1</script> 处可导，且 <script type="math/tex">f(1)=2</script>、<script type="math/tex">f^{\prime}(1)=3</script>。分别求下列两个极限，依次记为 <script type="math/tex">L_1</script> 和 <script type="math/tex">L_2</script>。

<script type="math/tex; mode=display">\begin{gathered}\lim_{h\to0}\dfrac{f(1+2h)-f(1-h)}h,\\\lim_{h\to0}\dfrac{f(1+h^2)-2}{h^2}.\end{gathered}</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先写一条关于 <script type="math/tex">s</script> 的展开式，再依次代入 <script type="math/tex">2h,-h,h^2</script>。第二问要把余项控制到哪个量级？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

写成 <script type="math/tex">f(1+s)=2+3s+s\varepsilon(s)</script>，其中 <script type="math/tex">\varepsilon(s)\to0</script>。第一问的分子为

<script type="math/tex; mode=display">9h+2h\varepsilon(2h)+h\varepsilon(-h).</script>

除以 <script type="math/tex">h</script> 后剩余两项都趋于零，所以 <script type="math/tex">L_1=9</script>。

第二问直接取 <script type="math/tex">s=h^2</script>。分子是 <script type="math/tex">3h^2+h^2\varepsilon(h^2)</script>，除以 <script type="math/tex">h^2</script> 得 <script type="math/tex">L_2=3</script>。虽然 <script type="math/tex">h^2</script> 只从右侧趋零，双侧可导已保证右差商也收敛。

若把第二问的余项只写成 <script type="math/tex">o(h)</script>，信息就太弱了。例如 <script type="math/tex">h^2=o(h)</script>，但 <script type="math/tex">\dfrac{h^2}{h^2}=1</script>。分母换了尺度，余项也要跟着核对。

</details>

### 只知道一个点的二阶导数

已知 <script type="math/tex">f^{\prime\prime}(0)</script> 存在，就知道 <script type="math/tex">f^{\prime}</script> 在零点可导，从而

<script type="math/tex; mode=display">\begin{gathered}f^{\prime}(x)-f^{\prime}(0)\\=f^{\prime\prime}(0)x+o(x).\end{gathered}</script>

这不保证 <script type="math/tex">f^{\prime\prime}(x)</script> 在零点周围每个非零点都存在。若直接对含 <script type="math/tex">f^{\prime}(x)</script> 的分子使用洛必达法则，可能缺少去心邻域内可导的条件。点处展开正好利用了已有信息。

**练习。** 已知 <script type="math/tex">f^{\prime\prime}(0)</script> 存在，并且下面的极限存在且为有限数 <script type="math/tex">L</script>。求 <script type="math/tex">f^{\prime}(0)</script> 与 <script type="math/tex">f^{\prime\prime}(0)</script>。

<script type="math/tex; mode=display">L=\lim_{x\to0}\dfrac{\ln(f^{\prime}(x)+e^x)}x.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

有限极限迫使分子趋于零。先对分子取指数，再对内层做一次展开。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

因为分子等于 <script type="math/tex">x</script> 乘一个有界的商，故 <script type="math/tex">\ln(f^{\prime}(x)+e^x)\to0</script>。取指数得到 <script type="math/tex">f^{\prime}(x)+e^x\to1</script>。由 <script type="math/tex">f^{\prime}</script> 在零点连续，得 <script type="math/tex">f^{\prime}(0)=0</script>。真数趋于一，也就保证了附近的正性。

记 <script type="math/tex">d=f^{\prime\prime}(0)</script>。由 <script type="math/tex">e^x=1+x+o(x)</script> 得

<script type="math/tex; mode=display">\begin{gathered}f^{\prime}(x)+e^x\\=1+(d+1)x+o(x).\end{gathered}</script>

令 <script type="math/tex">u=(d+1)x+o(x)</script>。由 <script type="math/tex">\ln(1+u)=u+o(u)</script> 及 <script type="math/tex">u=O(x)</script>，原分子为 <script type="math/tex">(d+1)x+o(x)</script>，所以 <script type="math/tex">f^{\prime\prime}(0)=L-1</script>。即使 <script type="math/tex">d+1=0</script>，余项估计仍然成立。

</details>

若进一步判断极值，先检查是否为驻点。例如 <script type="math/tex">f(x)=x+x^2</script> 在零点的二阶导数是 <script type="math/tex">2</script>，但一阶导数是 <script type="math/tex">1</script>。零点两边有比 <script type="math/tex">f(0)</script> 更大和更小的值，因此此处没有极值。

### 公式中的点和变量要对应

**复合函数。** 若 <script type="math/tex">H(x)=f(g(x))</script>，在 <script type="math/tex">a</script> 处使用链式法则要查外层在 <script type="math/tex">g(a)</script> 处是否可导。反函数 <script type="math/tex">g=f^{-1}</script> 的导数也要先找到原来的输入。若 <script type="math/tex">b=f(a)</script> 且满足反函数求导条件，才有 <script type="math/tex">g^{\prime}(b)=\dfrac1{f^{\prime}(a)}</script>。

**隐式关系。** 已知光滑分支满足 <script type="math/tex">F(x,y)=0</script> 时，先保留 <script type="math/tex">F_x+F_y y^{\prime}=0</script>。再沿分支求导，最后代入指定点。比如 <script type="math/tex">x^2+y^2=1</script> 在上半圆给出 <script type="math/tex">x+yy^{\prime}=0</script>，继续求导得 <script type="math/tex">1+(y^{\prime})^2+yy^{\prime\prime}=0</script>。在 <script type="math/tex">(0,1)</script> 处先算得 <script type="math/tex">y^{\prime}=0</script>，再得 <script type="math/tex">y^{\prime\prime}=-1</script>。若提前把一阶斜率当成恒为零，就会丢掉二阶信息。

**参数曲线。** 在 <script type="math/tex">x^{\prime}(t)\ne0</script> 且可以局部反解时，每做一次对 <script type="math/tex">x</script> 的求导，都要执行一次 <script type="math/tex">\dfrac1{x^{\prime}(t)}\dfrac d{dt}</script>。若 <script type="math/tex">x^{\prime}(t)=0</script> 而 <script type="math/tex">y^{\prime}(t)\ne0</script>，切线竖直。若两速度都为零，还需要比较位移的首项。相关变化率题则应让所有运动量共同对时间 <script type="math/tex">t</script> 求导。

## 反例、函数方程与切线截距

### 怎样构造一个满足全部条件的反例

先把要保留的条件和要破坏的结论分开。若题目要求函数在同一点既可导又不连续，两项条件本身就冲突。因为有限差商乘上趋零的步长，函数增量必定趋零。

**第一组。** 用一个例子同时否定“连续就可导”和“对称差商有极限就可导”。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

对称取点会把偶函数部分消掉。选一个在原点有尖角的偶函数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">f(x)=|x|</script>，它在原点连续，且对每个 <script type="math/tex">h\ne0</script> 都有

<script type="math/tex; mode=display">\dfrac{f(h)-f(-h)}{2h}=0.</script>

普通差商 <script type="math/tex">\dfrac{|h|}h</script> 的左极限为 <script type="math/tex">-1</script>，右极限为 <script type="math/tex">1</script>。所以原点不可导。若把尖角移到 <script type="math/tex">a</script>，用 <script type="math/tex">|x-a|</script> 即可。

</details>

**第二组。** 设 <script type="math/tex">f(0)=0</script>。若沿 <script type="math/tex">h=\dfrac1n</script> 的差商都为零，能断定 <script type="math/tex">f^{\prime}(0)=0</script> 吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

让正弦在指定序列上取零，再挑一列趋零的点让它取一。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令非零处 <script type="math/tex">f(x)=x\sin\dfrac\pi x</script>。因 <script type="math/tex">|f(x)|\le|x|</script>，原点还保持连续。沿 <script type="math/tex">h=\dfrac1n</script>，差商是 <script type="math/tex">\sin(n\pi)=0</script>。沿 <script type="math/tex">h=\dfrac1{2n+\frac12}</script>，差商恒为 <script type="math/tex">1</script>。两个序列都在原点右边，连右导数都不存在。

</details>

**第三组。** 怎样让零点导数存在，却让邻近的导数持续振荡？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

给振荡函数乘上 <script type="math/tex">x^2</script>。算完零点差商，还要在 <script type="math/tex">x\ne0</script> 处真正求一次导数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">f(0)=0</script>，非零处取 <script type="math/tex">f(x)=x^2\sin\dfrac1x</script>。差商 <script type="math/tex">h\sin\dfrac1h\to0</script>，故 <script type="math/tex">f^{\prime}(0)=0</script>。在非零处，

<script type="math/tex; mode=display">f^{\prime}(x)=2x\sin\dfrac1x-\cos\dfrac1x.</script>

沿 <script type="math/tex">\dfrac1x=2n\pi</script> 与 <script type="math/tex">\dfrac1x=(2n+1)\pi</script>，导数分别取 <script type="math/tex">-1</script> 与 <script type="math/tex">1</script>。因此导函数在零点没有极限。

</details>

要控制某一点的函数值、一阶与二阶导数，还可以选局部多项式 <script type="math/tex">c_0+c_1(x-a)+c_2(x-a)^2</script>。三项数据依次是 <script type="math/tex">c_0,c_1,2c_2</script>。要抑制折角或振荡，则可乘上 <script type="math/tex">|x-a|^p</script>，再按目标阶数逐次计算差商，核实剩余的幂次是否足够。

### 先取极限还是先求导

逐点极限可能产生新的分段函数。先写出极限函数在不同区间及接点的取值，再用定义检查可导性。以下例子说明，即使函数值在整个区间上都很接近，直接交换两个操作仍会出错。

取 <script type="math/tex">f_n(x)=\dfrac{\sin(nx)}n</script>。比较先取极限再在原点求导，与先在原点求导再取极限的结果。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

用正弦的绝对值上界检查函数列，再观察链式法则产生的 <script type="math/tex">n</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

对所有 <script type="math/tex">x</script> 都有 <script type="math/tex">|f_n(x)|\le\dfrac1n</script>。因此函数列一致收敛到零函数，其在零点的导数为零。

另一方面 <script type="math/tex">f_n^{\prime}(x)=\cos(nx)</script>，每一项在原点的导数都是 <script type="math/tex">1</script>。所以 <script type="math/tex">\lim_{n\to\infty}f_n^{\prime}(0)=1</script>。原函数的振幅越来越小，变化越来越快，求导后的振幅却保持为一。

</details>

### 平移关系怎样把导数传给其他点

设 <script type="math/tex">f</script> 在实轴上满足 <script type="math/tex">f(x+1)=2f(x)</script>，已知 <script type="math/tex">f^{\prime}(0)</script> 存在。证明每个整数 <script type="math/tex">n</script> 处都有 <script type="math/tex">f^{\prime}(n)=2^nf^{\prime}(0)</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先证明某一点有导数，就能推出右边相隔一个单位的点也有导数，再向左反推。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

同时对 <script type="math/tex">x+h</script> 与 <script type="math/tex">x</script> 使用平移关系，作差得

<script type="math/tex; mode=display">\begin{gathered}\dfrac{f(x+1+h)-f(x+1)}h\\=2\dfrac{f(x+h)-f(x)}h.\end{gathered}</script>

若右端有极限，左端就有极限。倒过来，将左端除以 <script type="math/tex">2</script> 也能得到右边原差商的极限。从零点向右逐步乘 <script type="math/tex">2</script>，向左逐步除以 <script type="math/tex">2</script>，于是结论对所有整数成立。

这个关系只能把已知导数传到相隔整数的点。没有额外条件时，不能据此推出每个非整数点都可导。

</details>

### 乘法关系把增量送到一附近

设在正半轴上 <script type="math/tex">f(xy)=f(x)+f(y)</script>，并且 <script type="math/tex">f^{\prime}(1)</script> 存在。求任意 <script type="math/tex">x\gt 0</script> 处的导数。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

由 <script type="math/tex">y=1</script> 确定 <script type="math/tex">f(1)</script>。再把加法增量改写为 <script type="math/tex">x+h=x\left(1+\dfrac hx\right)</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

代入 <script type="math/tex">y=1</script> 得 <script type="math/tex">f(1)=0</script>。固定 <script type="math/tex">x\gt 0</script>，充分小的 <script type="math/tex">h</script> 保证 <script type="math/tex">x+h\gt 0</script>，故

<script type="math/tex; mode=display">\begin{gathered}\dfrac{f(x+h)-f(x)}h\\=\dfrac1x\cdot\dfrac{f(1+\frac hx)-f(1)}{\frac hx}.\end{gathered}</script>

令 <script type="math/tex">h\to0</script>，得到 <script type="math/tex">f^{\prime}(x)=\dfrac{f^{\prime}(1)}x</script>。因此 <script type="math/tex">f(x)-f^{\prime}(1)\ln x</script> 在正半轴导数恒为零。再代入 <script type="math/tex">x=1</script>，常数为零，故 <script type="math/tex">f(x)=f^{\prime}(1)\ln x</script>。代回原关系可直接验证。

</details>

加法用零保持输入不变，乘法用一保持输入不变。若已知的是区间端点的单侧导数，还要核对增量方向。比如右端点 <script type="math/tex">b</script> 的左导数为正，足够靠近 <script type="math/tex">b</script> 时左差商为正，而分母 <script type="math/tex">h\lt 0</script>，所以 <script type="math/tex">f(b+h)\lt f(b)</script>。

### 正切加法公式为什么在全实轴上只留下零解

设实函数 <script type="math/tex">f</script> 在零点可导，且对所有实数 <script type="math/tex">x,h</script> 都满足

<script type="math/tex; mode=display">f(x+h)=\dfrac{f(x)+f(h)}{1-f(x)f(h)},</script>

其中分母始终非零。求所有符合条件的 <script type="math/tex">f</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

代入 <script type="math/tex">x=h=0</script>，先确定 <script type="math/tex">f(0)</script>。得到关于 <script type="math/tex">f^{\prime}</script> 的等式后，再想想反正切函数的值域。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

记 <script type="math/tex">b=f(0)</script>，则 <script type="math/tex">b(1-b^2)=2b</script>，即 <script type="math/tex">b(1+b^2)=0</script>。实数范围内只能有 <script type="math/tex">b=0</script>。

从原式减去 <script type="math/tex">f(x)</script> 再除以 <script type="math/tex">h</script>，得到

<script type="math/tex; mode=display">\begin{gathered}\dfrac{f(x+h)-f(x)}h\\=\dfrac{1+f(x)^2}{1-f(x)f(h)}\cdot\dfrac{f(h)}h.\end{gathered}</script>

设 <script type="math/tex">c=f^{\prime}(0)</script>。由零点可导知 <script type="math/tex">f(h)\to0</script>，故右侧趋于 <script type="math/tex">c(1+f(x)^2)</script>。这一步同时证明了任意 <script type="math/tex">x</script> 处可导以及导数的表达式。

于是 <script type="math/tex">(\arctan f(x))^{\prime}=c</script>。由中值定理和 <script type="math/tex">f(0)=0</script>，得到 <script type="math/tex">\arctan f(x)=cx</script>。左侧始终在 <script type="math/tex">\left(-\dfrac\pi2,\dfrac\pi2\right)</script> 内。若 <script type="math/tex">c\ne0</script>，右侧在实轴上无界，矛盾。因此 <script type="math/tex">c=0</script>，即 <script type="math/tex">f\equiv0</script>。

代回原式，分母恒为一，零函数确实满足条件。若只要求在零附近且 <script type="math/tex">x,h,x+h</script> 都在该小区间内成立，<script type="math/tex">\tan x</script> 就给出了非零例子。

</details>

### 切线的横截距也在变化

看抛物线 <script type="math/tex">Y=X^2</script>。在 <script type="math/tex">(2,4)</script> 处，切线斜率为 <script type="math/tex">4</script>。若沿切线退到横轴，需要向左走 <script type="math/tex">1</script>，故横截距是 <script type="math/tex">1</script>。换到 <script type="math/tex">(1,1)</script> 处，同样的计算给出横截距 <script type="math/tex">0.5</script>。

![抛物线在横坐标一和二处的两条切线，分别在零点五和一处与横轴相交](/images/engineering-math/derivative-intercept.webp)

图中虚线标出切点的横坐标，实心圆标出切点及相应的横轴交点。把横坐标再缩小到 <script type="math/tex">0.2</script>，高度为 <script type="math/tex">0.04</script>，斜率为 <script type="math/tex">0.4</script>，横截距就变成 <script type="math/tex">0.1</script>。抛物线每次都恰好退回一半。一般函数在原点附近什么时候也有这个规律？

设 <script type="math/tex">f(0)=f^{\prime}(0)=0</script>，<script type="math/tex">d=f^{\prime\prime}(0)\gt 0</script>。在 <script type="math/tex">(x,f(x))</script> 处作切线，记横截距为 <script type="math/tex">u</script>。证明 <script type="math/tex">u\sim\dfrac x2</script>，并求

<script type="math/tex; mode=display">\lim_{x\to0}\dfrac{x^2 f(u)}{f(x)\sin^2u}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

切线上任意一点用 <script type="math/tex">(X,Y)</script> 表示，避免与切点混淆。先证明小的非零 <script type="math/tex">x</script> 对应非零的 <script type="math/tex">u</script>，再把同一函数在两处的二阶比值分开。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

切线方程为 <script type="math/tex">Y=f(x)+f^{\prime}(x)(X-x)</script>。令 <script type="math/tex">Y=0</script>，若 <script type="math/tex">f^{\prime}(x)\ne0</script>，则 <script type="math/tex">u=x-\dfrac{f(x)}{f^{\prime}(x)}</script>。

由点处二阶展开及一阶导数的定义，

<script type="math/tex; mode=display">\begin{aligned}f(x)&=\dfrac d2 x^2+o(x^2),\\f^{\prime}(x)&=dx+o(x).\end{aligned}</script>

因为 <script type="math/tex">d\gt 0</script>，小的非零 <script type="math/tex">x</script> 保证 <script type="math/tex">f(x)</script> 和 <script type="math/tex">f^{\prime}(x)</script> 都非零。把截距公式除以 <script type="math/tex">x</script>，

<script type="math/tex; mode=display">\begin{aligned}\dfrac ux&=1-\dfrac{f(x)}{xf^{\prime}(x)}\\&\to1-\dfrac12=\dfrac12.\end{aligned}</script>

所以 <script type="math/tex">u\to0</script> 且最终 <script type="math/tex">u\ne0</script>，<script type="math/tex">\sin u</script> 也非零。原式中的商就可以写成

<script type="math/tex; mode=display">\dfrac{\dfrac{f(u)}{u^2}}{\dfrac{f(x)}{x^2}}\left(\dfrac u{\sin u}\right)^2.</script>

第一部分的分子和分母都趋于 <script type="math/tex">\dfrac d2</script>，第二部分趋于一，故所求极限为 <script type="math/tex">1</script>。具体的二阶导数值消掉了，但它非零这一条件保证了除法成立。

</details>

### 写完证明后怎样检查

用最后一道题回看整份解答。若只算出 <script type="math/tex">u\to0</script>，还不能排除 <script type="math/tex">u</script> 反复等于零。补上 <script type="math/tex">\dfrac ux\to\dfrac12</script>，才同时保证了趋近方向和分母非零。换题时可以沿着同一思路检查以下几点。

1. 新变量和单侧趋近方向是否交代清楚？
2. 用到的可导条件是否落在实际输入点上？
3. 每一个除数在所用范围内是否非零？
4. 余项除以题目的分母之后是否仍趋零？
5. 找出的候选解是否回代过，必要条件与充分条件是否都已验证？

[上一篇：高阶导数：莱布尼茨公式、定点递推与系数提取](/notes/engineering-math-derivatives-04/) · [下一篇：导数与微分自测：差商、参数分支与高阶导数](/notes/engineering-math-derivatives-06/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
