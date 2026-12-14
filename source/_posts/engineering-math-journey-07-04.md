---
title: 数列递推、迭代与不动点
date: 2026-12-14 10:30:00
description: 用累加、累乘、平移与特征方程求通项，再用单调有界和误差估计判断迭代。
categories: [工科数学分析]
tags: [中学数学之旅, 递推, 不动点, 单调有界]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/contracting-cobweb.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 从相邻项的关系求通项

### 相邻差用累加，相邻比用累乘

给定首项 <script type="math/tex">a_1</script> 后，若已知 <script type="math/tex">a_{n+1}-a_n=f(n)</script>，把前 <script type="math/tex">n-1</script> 步逐项相加。每个中间项在下一步又以相反符号出现，只留下 <script type="math/tex">a_n-a_1</script>。如果关系是 <script type="math/tex">a_{n+1}=g(n)a_n</script>，则把它反复代入，乘上的因子刚好也是前 <script type="math/tex">n-1</script> 个。
<script type="math/tex; mode=display">
a_n=a_1+\sum_{k=1}^{n-1}f(k),
\qquad
a_n=a_1\prod_{k=1}^{n-1}g(k).
</script>
连乘写成递推代入可以容纳零项。只有在相应项非零时，才可先除以 <script type="math/tex">a_n</script> 读出相邻比。约定空和为零、空积为一，两种公式都能回到首项。

### 练习：累加前先拆根式

已知 <script type="math/tex">a_1=1</script> 且 <script type="math/tex">a_{n+1}=a_n+\dfrac1{\sqrt n+\sqrt{n+1}}</script>，求 <script type="math/tex">a_n</script>。

<details class="math-callout" data-kind="hint">
<summary>提示 · 把分母的根式和变成相邻差</summary>

分子、分母同乘 <script type="math/tex">\sqrt{n+1}-\sqrt n</script>，然后写出累加的首项与末项。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

分母化为 <script type="math/tex">1</script>，故 <script type="math/tex">a_{k+1}-a_k=\sqrt{k+1}-\sqrt k</script>。累加后，中间根式相消，得到 <script type="math/tex">a_n=1+\sqrt n-1=\sqrt n</script>。

</details>

### 平移、倒数和对数的选择

对 <script type="math/tex">a_{n+1}=pa_n+q</script>，若 <script type="math/tex">p\ne1</script>，先解 <script type="math/tex">L=pL+q</script>，得 <script type="math/tex">L=\dfrac{q}{1-p}</script>。两条等式相减后是 <script type="math/tex">a_{n+1}-L=p(a_n-L)</script>，所以 <script type="math/tex">a_n=L+p^{n-1}(a_1-L)</script>。若 <script type="math/tex">p=1</script>，原式就是差为 <script type="math/tex">q</script> 的等差递推。

有时需要把原来的变量换掉。若 <script type="math/tex">a_{n+1}=\dfrac{Aa_n}{Ba_n+C}</script>，并且 <script type="math/tex">A</script>、<script type="math/tex">a_n</script> 与 <script type="math/tex">Ba_n+C</script> 都非零，令 <script type="math/tex">b_n=\dfrac1{a_n}</script>，便得到 <script type="math/tex">b_{n+1}=\dfrac CA b_n+\dfrac BA</script>。对于 <script type="math/tex">a_{n+1}=Ca_n^k</script>，在 <script type="math/tex">C\gt0</script> 且 <script type="math/tex">a_1\gt0</script> 时，令 <script type="math/tex">b_n=\ln a_n</script>，便得到 <script type="math/tex">b_{n+1}=kb_n+\ln C</script>。先检查变换在每一步有意义，并在最后还原首项。

![原递推的衰减轨道与取倒数后的线性刻度](/images/engineering-math/reciprocal-recurrence.webp)

*倒数可以把分母中累积的变化转成每步相加的量。*

| 递推给出的结构 | 先做什么 | 检查什么 |
| --- | --- | --- |
| 相邻差 | 累加 | 求和上限少一 |
| 相邻比 | 累乘 | 是否能除以当前项 |
| 线性加常数 | 固定点平移 | 系数是否等于一 |
| 分式或幂 | 试倒数或对数 | 分母与取对数的定义域 |

### 二阶常系数递推与隔项关系

若 <script type="math/tex">a_{n+2}=pa_{n+1}+qa_n</script>，尝试等比形式 <script type="math/tex">a_n=r^{n-1}</script>，得到特征方程 <script type="math/tex">r^2-pr-q=0</script>。当两根 <script type="math/tex">r_1,r_2</script> 不同，线性组合 <script type="math/tex">Ar_1^{n-1}+Br_2^{n-1}</script> 满足递推。用 <script type="math/tex">a_1,a_2</script> 确定系数，两初值相同便保证后续逐项相同。若有非零重根 <script type="math/tex">r</script>，第二个独立解可取 <script type="math/tex">(n-1)r^{n-1}</script>。代回后利用 <script type="math/tex">p=2r</script>、<script type="math/tex">q=-r^2</script> 即可核实。若重根为零，则 <script type="math/tex">p=q=0</script>，从第三项起为零。遇到共轭复根时，实初值使组合保持实数。

若关系只连结 <script type="math/tex">a_{n+2}</script> 和 <script type="math/tex">a_n</script>，把奇下标和偶下标分别看成两条一阶轨道，分别使用 <script type="math/tex">a_1</script> 和 <script type="math/tex">a_2</script>。例如 <script type="math/tex">a_{n+2}=a_n</script> 时两条轨道各自恒定，整个数列以二为周期。若两初值恰好相同，最小正周期为一。

### 练习：用累乘求通项，再用相邻两项核对

设 <script type="math/tex">a_1=3</script> 且 <script type="math/tex">a_{n+1}=\dfrac{n+1}{n}a_n</script>。求 <script type="math/tex">a_n</script>。

<details class="math-callout" data-kind="hint">
<summary>提示 · 写出连乘的前两个和最后一个因子</summary>

找相邻因子中相同的分母和分子。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

各因子从 <script type="math/tex">\dfrac21</script> 乘到 <script type="math/tex">\dfrac n{n-1}</script>，中间数约去，故 <script type="math/tex">a_n=3n</script>。直接代回相邻两项也得到 <script type="math/tex">3(n+1)=\dfrac{n+1}{n}(3n)</script>。

</details>

## 不动点、迭代误差与单调有界

### 方程给候选极限，误差传递判定收敛

对 <script type="math/tex">x_{n+1}=f(x_n)</script>，若轨道趋于 <script type="math/tex">L</script> 且 <script type="math/tex">f</script> 在 <script type="math/tex">L</script> 处连续，则 <script type="math/tex">L=f(L)</script>。可在图上用 <script type="math/tex">y=f(x)</script> 与 <script type="math/tex">y=x</script> 的交点找候选值。蛛网图先竖到函数曲线，再横到对角线，把输出作为下一次输入。交点存在仍要检查初值附近的轨道。比如 <script type="math/tex">f(x)=x^3</script> 在 <script type="math/tex">-1,0,1</script> 有不动点，但从 <script type="math/tex">x_0\gt1</script> 开始会不断增大，且有限极限若存在就必须是不小于 <script type="math/tex">x_0</script> 的不动点，所以没有有限极限。

![压缩迭代的蛛网逐步向对角线交点靠近](/images/engineering-math/contracting-cobweb.webp)

*每个折角对应一次函数取值。水平线回到对角线后，下一个横坐标就是上一步的输出。*

若 <script type="math/tex">f</script> 把闭区间 <script type="math/tex">I</script> 映回自身，且对 <script type="math/tex">x,y\in I</script> 有 <script type="math/tex">\lvert f(x)-f(y)\rvert\le k\lvert x-y\rvert</script>，其中 <script type="math/tex">0\le k\lt1</script>，则相邻迭代差满足 <script type="math/tex">\lvert x_{n+1}-x_n\rvert\le k^n\lvert x_1-x_0\rvert</script>。对这些差求和并用几何级数估计，得到
<script type="math/tex; mode=display">
\lvert x_m-x_n\rvert
\le \dfrac{k^n}{1-k}\lvert x_1-x_0\rvert
\qquad(m\gt n).
</script>
所以轨道是 Cauchy 数列，在闭区间内收敛。由连续性，极限是不动点。若有两个不同不动点，它们的距离会被同一个 <script type="math/tex">k\lt1</script> 压缩，却又保持原值，矛盾。令 <script type="math/tex">m\to\infty</script> 便得到到极限的误差上界。可导时，区间上统一的导数绝对值上界 <script type="math/tex">\lvert f^{\prime}(x)\rvert\le k\lt1</script> 是充分条件。

### 练习：先解不动点，再证明靠近

若 <script type="math/tex">x_{n+1}=\dfrac{x_n+2}{2}</script>，<script type="math/tex">x_0=0</script>，求极限并写出第 <script type="math/tex">n</script> 步的误差。

<details class="math-callout" data-kind="hint">
<summary>提示 · 从迭代式中减去不动点方程</summary>

先解 <script type="math/tex">L=\dfrac{L+2}{2}</script>，再把 <script type="math/tex">x_{n+1}-L</script> 写成上一轮误差的倍数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

候选点是 <script type="math/tex">2</script>。每步误差满足 <script type="math/tex">x_{n+1}-2=\dfrac{x_n-2}{2}</script>，因此 <script type="math/tex">x_n-2=-\dfrac{2}{2^n}</script>。误差趋于零，故极限为 <script type="math/tex">2</script>。

</details>

### 巴比伦算法与牛顿切线

要求 <script type="math/tex">\sqrt S</script>（<script type="math/tex">S\gt0</script>），从任意 <script type="math/tex">x_0\gt0</script> 出发，取 <script type="math/tex">x_{n+1}=\dfrac12\bigl(x_n+\dfrac S{x_n}\bigr)</script>。平方展开得到 <script type="math/tex">x_{n+1}-\sqrt S=\dfrac{(x_n-\sqrt S)^2}{2x_n}\ge0</script>。从第一步起 <script type="math/tex">x_n\ge\sqrt S</script>，因此 <script type="math/tex">\dfrac S{x_n}\le x_n</script>，轨道向下且有下界。取极限可得 <script type="math/tex">L^2=S</script>，并由 <script type="math/tex">L\ge\sqrt S</script> 选取正根。

一般的牛顿迭代用 <script type="math/tex">g</script> 在 <script type="math/tex">x_n</script> 处的切线与横轴的交点作为下一点。若 <script type="math/tex">g^{\prime}(x_n)\ne0</script>，则
<script type="math/tex; mode=display">
x_{n+1}=x_n-\dfrac{g(x_n)}{g^{\prime}(x_n)}.
</script>
取 <script type="math/tex">g(x)=x^2-S</script> 就回到巴比伦算法。一般问题仍需考察起点和定义域，切线求交本身无法保证收敛。

![牛顿迭代用切线与横轴的交点给出下一近似](/images/engineering-math/newton-iteration-intersection.webp)

### 用作差、作商或函数判断单调

作差直接比较 <script type="math/tex">a_{n+1}-a_n</script> 的符号。若各项为正，作商可把比较转成 <script type="math/tex">\dfrac{a_{n+1}}{a_n}</script> 与 <script type="math/tex">1</script> 的大小。若 <script type="math/tex">a_n=f(n)</script>，也可在连续范围内研究 <script type="math/tex">f</script> 的单调，再回到整数下标。例如 <script type="math/tex">a_n=\dfrac{\ln n}{n}</script> 从第三项起递减，但最前几项先增长，它只是最终递减。

若实数列非减且有上界，令 <script type="math/tex">L=\sup\lbrace a_n:n\ge1\rbrace</script>。对任意 <script type="math/tex">\varepsilon\gt0</script>，<script type="math/tex">L-\varepsilon</script> 不是上界，故可找到 <script type="math/tex">a_N\gt L-\varepsilon</script>。随后 <script type="math/tex">L-\varepsilon\lt a_N\le a_n\le L</script> 对 <script type="math/tex">n\ge N</script> 成立，故趋于 <script type="math/tex">L</script>。非增且有下界则以同样方法使用下确界。单调但无界、或有界但振荡，都可能没有有限极限。

![数列进入上确界下方的误差带后保持在带内](/images/engineering-math/monotone-epsilon-band.webp)

*对 <script type="math/tex">a_n=1-\dfrac1n</script>，误差要求严格小于四分之一时，第五项已进入误差带，之后的项都留在其中。*

[上一篇：斐波那契数列与数列求和](/notes/engineering-math-journey-07-03/) · [下一篇：奇偶、周期与收敛子列](/notes/engineering-math-journey-07-05/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
