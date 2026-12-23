---
title: 导数与微分自测：差商、参数分支与高阶导数
date: 2026-12-23 10:30:00
description: 用对称差商识别折角，分段消去参数，沿隐式曲线求二阶微分，再用有限几何和读出高阶导数。
categories: [工科数学分析]
tags: [导数与微分, 差商, 隐式求导]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/derivative-symmetric.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

只知道 <script type="math/tex">f</script> 有两阶连续导数，能算出 <script type="math/tex">x^2 f(\sin x)</script> 在零点的三阶导数吗？先在纸上写出最后一次求导所需的差商，看看其中哪几项已经有了极限。

## 固定差商的基点，判断能求到哪一阶

### 乘上平方，能多求一次导数吗

设 <script type="math/tex">f</script> 在零点附近二阶连续可导，<script type="math/tex">f(0)=1</script>，<script type="math/tex">f^{\prime}(0)=2</script>。令 <script type="math/tex">g(x)=x^2 f(\sin x)</script>。求 <script type="math/tex">g^{\prime\prime}(0)</script>，再判断 <script type="math/tex">g^{\prime\prime\prime}(0)</script> 的值能否确定。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把复合部分记为 <script type="math/tex">h(x)</script>。求出 <script type="math/tex">g^{\prime\prime}(x)</script> 就停，改用定义计算下一阶。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">h(x)=f(\sin x)</script>。由链式法则，<script type="math/tex">h(0)=1</script>，<script type="math/tex">h^{\prime}(0)=2</script>。两次使用乘积法则得

<script type="math/tex; mode=display">\begin{aligned}g^{\prime\prime}(x)&=2h(x)+4xh^{\prime}(x)\\&\quad+x^2h^{\prime\prime}(x).\end{aligned}</script>

因此 <script type="math/tex">g^{\prime\prime}(0)=2</script>。在零点作差商，

<script type="math/tex; mode=display">\begin{gathered}\dfrac{g^{\prime\prime}(x)-2}{x}\\=2\dfrac{h(x)-h(0)}{x}\\{}+4h^{\prime}(x)+xh^{\prime\prime}(x).\end{gathered}</script>

第一项趋于 <script type="math/tex">2h^{\prime}(0)=4</script>。第二项由连续性趋于 <script type="math/tex">8</script>。第三项里 <script type="math/tex">h^{\prime\prime}</script> 在零点附近有界，乘上 <script type="math/tex">x</script> 后趋于零。三项相加得到 <script type="math/tex">g^{\prime\prime\prime}(0)=12</script>。整个计算没有用到 <script type="math/tex">h^{\prime\prime\prime}</script>。

</details>

**改变条件。** 保留两个点值条件，仅知 <script type="math/tex">f</script> 在零点可导。上面的结论还能保留多少？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先写一阶近似，再检查附近每一点是否都能求导。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

仍有 <script type="math/tex">h(x)=1+2x+o(x)</script>，因而

<script type="math/tex; mode=display">g(x)=x^2+2x^3+o(x^3).</script>

由定义可得 <script type="math/tex">g^{\prime}(0)=0</script>。要继续按普通导数定义求导，需要在零点附近取得一阶导函数，这一点无法保证。

例如在 <script type="math/tex">t\ne0</script> 时取

<script type="math/tex; mode=display">f(t)=1+2t+t^2\left|\sin\dfrac1t\right|,</script>

补上 <script type="math/tex">f(0)=1</script>。附加项除以 <script type="math/tex">t</script> 后趋于零，但在 <script type="math/tex">t=\frac1{n\pi}</script> 处都有折角。零附近的 <script type="math/tex">\sin x</script> 严格递增且斜率非零，复合后这些折角移到相应的非零点。再乘 <script type="math/tex">x^2</script> 也消不掉它们。因此，写出三次项并不能保证三阶导数存在。

</details>

### 两个采样点一起移动

已知 <script type="math/tex">f^{\prime}(1)=4</script>，求

<script type="math/tex; mode=display">\lim_{h\to0}\dfrac{f(1+3h)-f(1-h^2)}h.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

两个点都靠近 <script type="math/tex">1</script>。在分子中加上再减去 <script type="math/tex">f(1)</script>，给每一段配上自己的步长。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一段的步长是 <script type="math/tex">3h</script>，因此

<script type="math/tex; mode=display">3\dfrac{f(1+3h)-f(1)}{3h}\to12.</script>

第二段沿反方向走了 <script type="math/tex">h^2</script>，注意分子的次序，

<script type="math/tex; mode=display">\begin{aligned}&\dfrac{f(1)-f(1-h^2)}h\\&=h\dfrac{f(1-h^2)-f(1)}{-h^2}\to0.\end{aligned}</script>

两个标准差商都趋于 <script type="math/tex">4</script>，但第二个差商的系数趋于零。所求极限为 <script type="math/tex">12</script>。

</details>

### 去心极限能确定点值吗

函数 <script type="math/tex">f</script> 定义在 <script type="math/tex">(-1,1)</script> 上，且 <script type="math/tex">\lim_{x\to0}\frac{f(x)}x=2</script>。判断下面四句话。

1. 必有 <script type="math/tex">f^{\prime}(0)=2</script>。
2. 若 <script type="math/tex">f</script> 在零点连续，则 <script type="math/tex">f^{\prime}(0)=2</script>。
3. 若 <script type="math/tex">f(0)=0</script> 且在去心邻域可导，则 <script type="math/tex">\lim_{x\to0}f^{\prime}(x)=2</script>。
4. 令 <script type="math/tex">g(x)=xf(x)</script>，无论 <script type="math/tex">f(0)</script> 取什么值，都有 <script type="math/tex">g^{\prime}(0)=0</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分别写下 <script type="math/tex">f(0)</script>、<script type="math/tex">\lim_{x\to0} f(x)</script> 和 <script type="math/tex">\lim_{x\to0} f^{\prime}(x)</script>。条件直接约束了其中哪一个？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**第 2、4 句成立。** 非零点处有 <script type="math/tex">f(x)=2x+o(x)</script>，故函数极限为零。

第 1 句可取 <script type="math/tex">f(0)=1</script>，其余点取 <script type="math/tex">f(x)=2x</script>，连连续性都不满足。第 2 句的连续性恰好补足 <script type="math/tex">f(0)=0</script>，此时题设中的比值就是差商。

第 3 句取 <script type="math/tex">f(0)=0</script>，当 <script type="math/tex">x\ne0</script> 时令

<script type="math/tex; mode=display">f(x)=2x+x^2\sin\dfrac1x.</script>

它满足条件，但在非零点有

<script type="math/tex; mode=display">\begin{gathered}f^{\prime}(x)=2+2x\sin\dfrac1x\\{}-\cos\dfrac1x.\end{gathered}</script>

沿 <script type="math/tex">x_n=\frac1{2n\pi}</script> 导数恒为 <script type="math/tex">1</script>，沿 <script type="math/tex">y_n=\frac1{(2n+1)\pi}</script> 恒为 <script type="math/tex">3</script>。两列都趋于零，导数极限却不存在。

第 4 句中 <script type="math/tex">g(0)=0</script>，且 <script type="math/tex">x\ne0</script> 时 <script type="math/tex">\frac{g(x)}x=f(x)\to0</script>，所以结论成立。

</details>

### 对称差商会把折角藏在哪里

若

<script type="math/tex; mode=display">\lim_{h\to0}\dfrac{F(2+h)-F(2-h)}{2h}=3,</script>

能推出 <script type="math/tex">F^{\prime}(2)=3</script> 吗？若另知 <script type="math/tex">F</script> 在 <script type="math/tex">2</script> 处连续，且右导数存在，结论会改变吗？再给一个足以保证可导的条件。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把差商拆成左、右差商的平均。能否给直线加上一项，使两个采样点上的附加值相同？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

两种条件都不够。取 <script type="math/tex">F(x)=3(x-2)+|x-2|</script>。对称相减时两个绝对值相消，商恒为 <script type="math/tex">3</script>。函数连续，左导数为 <script type="math/tex">2</script>，右导数为 <script type="math/tex">4</script>，折角仍在。

若另给 <script type="math/tex">F_{+}^{\prime}(2)=3</script>，记 <script type="math/tex">h\gt 0</script> 时左右差商为 <script type="math/tex">L_h,R_h</script>，对称差商为 <script type="math/tex">S_h</script>。由

<script type="math/tex; mode=display">L_h=2S_h-R_h\to3,</script>

两侧极限一致，才有 <script type="math/tex">F^{\prime}(2)=3</script>。

</details>

![左右斜率分别为二和四，跨过折角的对称割线斜率为三](/images/engineering-math/derivative-symmetric.webp)

*图 1　取步长为 1。橙色虚线连接两个采样点，经过横坐标 2 时高于绿色折线的折点。读出虚线的斜率，还不能确定折点的切线。*

## 消去参数、沿曲线求导与提取高次系数

### 参数有折角，曲线还能有切线吗

设 <script type="math/tex">x=3t+|t|</script>，<script type="math/tex">y=t^2e^t</script>。说明原点附近能确定单值函数 <script type="math/tex">y=Y(x)</script>，求 <script type="math/tex">Y^{\prime}(0)</script> 并判断 <script type="math/tex">Y^{\prime\prime}(0)</script> 是否存在。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先把 <script type="math/tex">t</script> 的两侧分开。求二阶导数时要比较的是 <script type="math/tex">Y^{\prime}</script> 的左右差商。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

负半轴上 <script type="math/tex">x=2t</script>，非负半轴上 <script type="math/tex">x=4t</script>，两段在原点接合且整体严格递增。故每个 <script type="math/tex">x</script> 都有唯一的参数与之对应。

当 <script type="math/tex">x\lt 0</script> 取 <script type="math/tex">k=2</script>，当 <script type="math/tex">x\gt 0</script> 取 <script type="math/tex">k=4</script>。代入 <script type="math/tex">t=\frac xk</script> 得

<script type="math/tex; mode=display">Y(x)=\dfrac{x^2}{k^2}e^{\frac xk}.</script>

由于 <script type="math/tex">Y(0)=0</script> 且 <script type="math/tex">\frac{Y(x)}x\to0</script>，故 <script type="math/tex">Y^{\prime}(0)=0</script>。在非零点求导后直接除以 <script type="math/tex">x</script>，

<script type="math/tex; mode=display">\dfrac{Y^{\prime}(x)}x=e^{\frac xk}\left(\dfrac2{k^2}+\dfrac x{k^3}\right).</script>

左极限为 <script type="math/tex">\frac12</script>，右极限为 <script type="math/tex">\frac18</script>。两支有共同切线，二阶导数却不存在。

</details>

**消参后还要检查取值范围。** 例如 <script type="math/tex">x=t^2</script>、<script type="math/tex">y=t^4</script> 消去参数得 <script type="math/tex">y=x^2</script>，只能取 <script type="math/tex">x\ge0</script>。参数 <script type="math/tex">-1</script> 和 <script type="math/tex">1</script> 都走到 <script type="math/tex">(1,1)</script>，走不到 <script type="math/tex">(-1,1)</script>。在 <script type="math/tex">t=0</script> 时 <script type="math/tex">\frac{\mathrm dx}{\mathrm dt}=0</script>，不能直接用两个参数导数相除。

### 指数里面也含有未知函数

已知 <script type="math/tex">e^{xy}-x+y^3=0</script>，求 <script type="math/tex">y^{\prime}(0)</script> 和 <script type="math/tex">y^{\prime\prime}(0)</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先确定 <script type="math/tex">y(0)</script>。令 <script type="math/tex">u=xy</script>，写出 <script type="math/tex">u^{\prime}</script> 和 <script type="math/tex">u^{\prime\prime}</script> 后再代入点值。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">x=0</script>，得 <script type="math/tex">y(0)=-1</script>。方程左端对 <script type="math/tex">y</script> 的偏导在该点为 <script type="math/tex">3</script>，非零，隐函数定理保证附近存在光滑分支。

由 <script type="math/tex">u^{\prime}=y+xy^{\prime}</script>，<script type="math/tex">u^{\prime\prime}=2y^{\prime}+xy^{\prime\prime}</script>，第一次求导得到

<script type="math/tex; mode=display">e^u u^{\prime}-1+3y^2y^{\prime}=0.</script>

代入 <script type="math/tex">u^{\prime}(0)=-1</script> 得 <script type="math/tex">y^{\prime}(0)=\frac23</script>，所以 <script type="math/tex">u^{\prime\prime}(0)=\frac43</script>。对上面的恒等式再求导，

<script type="math/tex; mode=display">\begin{aligned}0&=e^u[(u^{\prime})^2+u^{\prime\prime}]\\&\quad+6y(y^{\prime})^2+3y^2y^{\prime\prime}.\end{aligned}</script>

代回得到 <script type="math/tex">1+\frac43-\frac83+3y^{\prime\prime}(0)=0</script>，故 <script type="math/tex">y^{\prime\prime}(0)=\frac19</script>。

</details>

### 从隐式方程求切线与二阶微分

考察 <script type="math/tex">y^3+y+xy+x^2=2</script> 在 <script type="math/tex">(0,1)</script> 附近的分支。验证局部可解条件，以 <script type="math/tex">x</script> 为独立变量，求切线及该点的二阶微分。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把所有含 <script type="math/tex">y^{\prime}</script> 的项合并。再求一次导时，<script type="math/tex">y^{\prime}</script> 的系数也随 <script type="math/tex">x</script> 变化。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

代点满足方程，且左端对 <script type="math/tex">y</script> 的偏导 <script type="math/tex">3y^2+1+x</script> 在该点等于 <script type="math/tex">4</script>，故局部可解。记 <script type="math/tex">A=3y^2+1+x</script>，则

<script type="math/tex; mode=display">Ay^{\prime}+y+2x=0.</script>

所以 <script type="math/tex">y^{\prime}(0)=-\frac14</script>，切线为 <script type="math/tex">y=1-\frac x4</script>。由 <script type="math/tex">A^{\prime}=6yy^{\prime}+1</script> 得

<script type="math/tex; mode=display">\begin{gathered}Ay^{\prime\prime}+6y(y^{\prime})^2\\{}+2y^{\prime}+2=0.\end{gathered}</script>

代点后，后三项之和为 <script type="math/tex">\frac38-\frac12+2=\frac{15}8</script>。除以 <script type="math/tex">4</script> 并移项，得到 <script type="math/tex">y^{\prime\prime}(0)=-\frac{15}{32}</script>。独立变量的二阶微分为零，故

<script type="math/tex; mode=display">\left.\mathrm d^2y\right|_{x=0}=-\dfrac{15}{32}(\mathrm dx)^2.</script>

</details>

### 用三次幂的间隔读出两千多阶导数

给定 <script type="math/tex">F(x)=\frac{1+x}{1-x+x^2}</script>，求 <script type="math/tex">F^{(2025)}(0)</script> 与 <script type="math/tex">F^{(2026)}(0)</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

给分子、分母同乘 <script type="math/tex">1+x</script>。观察几何和中哪些幂次乘上分子后能落在目标次数上。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在零点附近，<script type="math/tex">F(x)=\frac{1+2x+x^2}{1+x^3}</script>。有限几何和给出

<script type="math/tex; mode=display">\begin{aligned}\dfrac1{1+x^3}&=\sum_{k=0}^{675}(-1)^kx^{3k}\\&\quad+O(x^{2028}).\end{aligned}</script>

余项实际为 <script type="math/tex">\frac{x^{2028}}{1+x^3}</script>，在零点附近光滑，乘上分子后也不影响目标阶。由于 <script type="math/tex">2025=3\cdot675</script>，只有最后一项乘 <script type="math/tex">1</script> 能产生该次幂，系数为 <script type="math/tex">-1</script>。再高一次只能由同一项乘 <script type="math/tex">2x</script> 产生，系数为 <script type="math/tex">-2</script>。

零点的导数等于对应系数乘阶乘，因此

<script type="math/tex; mode=display">\begin{aligned}F^{(2025)}(0)&=-2025!,\\F^{(2026)}(0)&=-2\cdot2026!.\end{aligned}</script>

</details>

### 换一道题，先写哪一步

合上解答，任选一行，写下用到的条件和核验结果的办法。比如求切线时，可以把切点代回直线，再独立检查一次斜率。

| 题目给了什么 | 先检查什么 |
| --- | --- |
| [切线斜率](/notes/engineering-math-derivatives-01/) | 割线固定了哪个点 |
| 绝对值或分支 | 两侧的增量都能取到吗 |
| [隐式曲线](/notes/engineering-math-derivatives-02/) | 代点前是否保留了整条等式 |
| [多项式乘积](/notes/engineering-math-derivatives-04/) | 哪一阶起多项式的导数恒为零 |
| [切线的横截距](/notes/engineering-math-derivatives-05/) | 能否先用切点坐标表示截距 |

[上一篇：导数证明题：差商、反例与函数方程](/notes/engineering-math-derivatives-05/) · [下一篇：微分中值定理：从割线斜率到辅助函数](/notes/engineering-math-derivative-applications-01/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
