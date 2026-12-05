---
title: 常见多项式函数
date: 2026-12-05 10:31:00
description: 用导数和图像分析多项式的根与切线，再区分指数函数和幂函数的单调性与增长率。
categories: [工科数学分析]
tags: [中学数学之旅, 多项式, 指数函数, 幂函数]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/cubic-shapes.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 由系数到图像：多项式的零点、极值与切线

### 一次、二次和三次函数

对一次函数 <script type="math/tex">y=kx+b</script>，<script type="math/tex">k</script> 是斜率，<script type="math/tex">b</script> 是纵截距。对二次函数 <script type="math/tex">y=ax^2+bx+c</script>，配方读出对称轴 <script type="math/tex">x=-\dfrac b{2a}</script>，判别式 <script type="math/tex">b^2-4ac</script> 则给出与横轴有两个、一个或零个交点。判别式为零时，顶点恰在横轴上。

设三次函数 <script type="math/tex">f(x)=ax^3+bx^2+cx+d</script>，<script type="math/tex">a\ne0</script>。导数为 <script type="math/tex">3ax^2+2bx+c</script>。令 <script type="math/tex">\Delta=b^2-3ac</script>，导数判别式是 <script type="math/tex">4\Delta</script>。当 <script type="math/tex">\Delta\gt0</script> 时有两个变号点，相应的临界点是局部极值。若 <script type="math/tex">\Delta=0</script>，导数只触到零，函数仍单调。若 <script type="math/tex">\Delta\lt0</script>，导数不为零且同号。

![三次函数的两极值、水平拐点与单调形态](/images/engineering-math/cubic-shapes.webp)

二阶导数在 <script type="math/tex">x_0=-\dfrac b{3a}</script> 为零。以 <script type="math/tex">x_0</script> 为新原点展开，二次项消失。<script type="math/tex">f(x_0+t)-f(x_0)</script> 只含 <script type="math/tex">t</script> 的三次项和一次项，所以图像关于 <script type="math/tex">(x_0,f(x_0))</script> 中心对称。若有两个极值点，它们也关于该点对称，连线经过中心。

### 实根个数要看极值高度和重根

先用导数将实轴分成单调段。水平线和每段图像至多相交一次。再比较水平线与极值点的相对高度，最后检查极值点、区间端点是否刚好在水平线上。一个二重根只对应一个不同的实数解。

![以极大值、极小值和横轴的相对位置判断实根数](/images/engineering-math/cubic-roots.webp)

<details class="math-callout" data-kind="hint">
<summary>提示：分段看端点，端点等于零要单列</summary>

导数零点只给出单调段边界。若题目要求在开区间内计根，落在端点的根要排除。若极值本身为零，则左右两段共享同一个根。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开例题 3.32–3.37 的判定</summary>

- **3.32。** <script type="math/tex">2x^3-9x^2+12x-4=(x-2)^2(2x-1)</script>。有两个不同的实根，分别为 <script type="math/tex">2</script> 与 <script type="math/tex">\dfrac12</script>。
- **3.33。** <script type="math/tex">x^3-3x</script> 在 <script type="math/tex">-1</script> 处的极大值是 <script type="math/tex">2</script>，在 <script type="math/tex">1</script> 处的极小值是 <script type="math/tex">-2</script>。水平线 <script type="math/tex">y=m</script> 在 <script type="math/tex">|m|\lt2</script> 时交三次，<script type="math/tex">|m|=2</script> 时交两次，<script type="math/tex">|m|\gt2</script> 时交一次。
- **3.34。** 对 <script type="math/tex">f(x)=x^3-ax^2+(a^2-2a)x</script>，有 <script type="math/tex">f^{\prime}(1)=(a-1)(a-3)</script>、<script type="math/tex">f^{\prime}(2)=(a-3)^2+3\gt0</script>。要在 <script type="math/tex">(1,2)</script> 内恰有一个变号根，需要 <script type="math/tex">f^{\prime}(1)\lt0</script>，即 <script type="math/tex">1\lt a\lt3</script>。左端值为正时，变号根成对出现。左端为零的两个参数分别对应左端单根或重根，都没有额外的内部变号根。
- **3.35。** 对 <script type="math/tex">f(x)=\dfrac13x^3-ax^2+1</script>，若 <script type="math/tex">a\gt2</script>，则 <script type="math/tex">x(x-2a)\lt0</script> 在 <script type="math/tex">(0,2)</script> 内成立。<script type="math/tex">f(0)=1</script>、<script type="math/tex">f(2)=\dfrac{11}3-4a\lt0</script>，所以恰好有一个根。
- **3.36。** <script type="math/tex">-x^3+3x+a</script> 在 <script type="math/tex">-1</script> 处取极小值 <script type="math/tex">a-2</script>，在 <script type="math/tex">1</script> 处取极大值 <script type="math/tex">a+2</script>。要恰有两个不同零点，恰有一个极值为零，所以 <script type="math/tex">a=\pm2</script>。
- **3.37。** 对 <script type="math/tex">f(x)=\dfrac13x^3-ax^2+b</script>，<script type="math/tex">f^{\prime}(-2)=0</script> 给出 <script type="math/tex">a=-1</script>。按 <script type="math/tex">-3,-2,0,3</script> 切分，四个边界函数值依次为 <script type="math/tex">b,b+\dfrac43,b,b+18</script>。三段依次递增、递减、递增。逐段比较符号并处理端点后，恰有一个根的范围是 <script type="math/tex">-18\le b\lt-\dfrac43</script>。当 <script type="math/tex">b=-\dfrac43</script> 时，极大值本身给出一个根，右侧还有一个根。

</details>

### 从根恢复系数，再用切点参数计数

若首项系数为 <script type="math/tex">a</script> 的三次多项式可分解为 <script type="math/tex">a(x-r_1)(x-r_2)(x-r_3)</script>，比较展开后的系数得到

<script type="math/tex; mode=display">
\begin{aligned}
r_1+r_2+r_3&=-\dfrac ba,\\
r_1r_2+r_2r_3+r_3r_1&=\dfrac ca,\\
r_1r_2r_3&=-\dfrac da.
\end{aligned}
</script>

这里按重数计根。与平方差 <script type="math/tex">a^2-b^2=(a-b)(a+b)</script> 一样，因式分解能把方程变成乘积为零的条件。用于分式时则要先保留原分母非零的限制。

![用面积拆分看平方差公式](/images/engineering-math/difference-of-squares.webp)

![约分后仍须保留原函数的小洞](/images/engineering-math/cancelled-factor-hole.webp)

一条过 <script type="math/tex">P(1,t)</script> 的切线若在 <script type="math/tex">x=u</script> 相切，则需满足 <script type="math/tex">t=f(u)+(1-u)f^{\prime}(u)</script>。例题 3.38 取 <script type="math/tex">f(x)=-x^3+2x^2-x</script>，右侧恰为 <script type="math/tex">(u-1)^2(2u-1)</script>。把它视作 <script type="math/tex">u</script> 的函数，极大值 <script type="math/tex">\dfrac1{27}</script> 在 <script type="math/tex">u=\dfrac23</script> 取得，极小值 <script type="math/tex">0</script> 在 <script type="math/tex">u=1</script> 取得。因此 <script type="math/tex">0\lt t\lt\dfrac1{27}</script> 时有三个切点。这里不同切点给出的切线也不同，因为一条直线若在两个不同点与三次曲线相切，两处至少各提供二重根，超过三次多项式的根数上限。

![通过切点参数与水平线交点数判断可作的切线](/images/engineering-math/cubic-tangent-count.webp)

## 固定底还是固定指数：指数模型与幂函数

### 指数函数与同底比较

基本指数函数为 <script type="math/tex">f(x)=a^x</script>，其中 <script type="math/tex">a\gt0</script> 且 <script type="math/tex">a\ne1</script>。整数指数可以通过相乘或倒数定义。有理指数用正实数根定义，再把指数按连续性扩展到实数。函数过 <script type="math/tex">(0,1)</script>，值域为 <script type="math/tex">(0,+\infty)</script>。当 <script type="math/tex">a\gt1</script> 时递增，当 <script type="math/tex">0\lt a\lt1</script> 时递减，所以同底不等式的方向取决于底数。

![底数大于一与小于一的指数曲线](/images/engineering-math/exponential-graphs.webp)

<details class="math-callout" data-kind="hint">
<summary>提示：把两边换成同一个底，或提出公共指数项</summary>

遇到 <script type="math/tex">4^x+6^x=2\cdot9^x</script>，先除以 <script type="math/tex">9^x</script>。两个比值之间有平方关系，可以换成一个正的新变量。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开例题 3.39–3.42</summary>

- **3.39。** 若 <script type="math/tex">(a^2-5a+7)a^x</script> 本身是基本指数函数，则代入 <script type="math/tex">x=0</script> 必为 <script type="math/tex">1</script>。求得 <script type="math/tex">a=2</script> 或 <script type="math/tex">a=3</script>，两者均满足底数条件。
- **3.40。** 若 <script type="math/tex">a^2=4</script> 且 <script type="math/tex">a\gt0</script>，则 <script type="math/tex">a=2</script>，所以 <script type="math/tex">f(3)=8</script>。
- **3.41。** 将 <script type="math/tex">4^{x^2+x}\lt(\dfrac12)^{x-5}</script> 改写为底数 <script type="math/tex">2</script> 的比较，得到 <script type="math/tex">2x^2+3x-5\lt0</script>，解为 <script type="math/tex">(-\dfrac52,1)</script>。
- **3.42。** 设 <script type="math/tex">u=(\dfrac23)^x\gt0</script>，有 <script type="math/tex">u^2+u=2</script>。负根 <script type="math/tex">-2</script> 不合条件，只剩 <script type="math/tex">u=1</script>，故 <script type="math/tex">x=0</script>。

</details>

### 等比增长、等比衰减与自然底数

模型 <script type="math/tex">y=ka^t</script> 的 <script type="math/tex">k</script> 是初值。每经过一单位时间，当前值乘 <script type="math/tex">a</script>，绝对增量会随当前值变化。倍增的模型用比值读变化，等量增加才使用一次函数。

![浮萍面积的增长比例取决于时间间隔](/images/engineering-math/duckweed-growth.webp)

例题 3.44 中，每年改造剩余面积的比例为 <script type="math/tex">p</script>，十年后剩下 <script type="math/tex">A(1-p)^{10}</script>。至少完成一半要求

<script type="math/tex; mode=display">
A(1-p)^{10}\le \dfrac A2
\quad\Longrightarrow\quad
p\ge1-\left(\dfrac12\right)^{\frac1{10}}.
</script>

最小年比例约 6.7%。若问题改为每年改造总面积的固定比例，就应建立另一条线性关系。

自然底数 <script type="math/tex">e</script> 可以通过 <script type="math/tex">(1+\dfrac1n)^n</script> 的极限引入。自然指数的导数等于自身，在 <script type="math/tex">x=0</script> 处的切线为 <script type="math/tex">y=1+x</script>。由下凸性质得到 <script type="math/tex">e^x\ge1+x</script>，仅在 <script type="math/tex">x=0</script> 取等号。

![自然指数函数在零点的切线](/images/engineering-math/exponential-tangent.webp)

比较增长速度时，<script type="math/tex">x^r</script> 的指数固定，<script type="math/tex">a^x</script> 的指数随 <script type="math/tex">x</script> 变化。对 <script type="math/tex">a\gt1</script> 和固定实数 <script type="math/tex">r</script>，用对数比较 <script type="math/tex">r\ln x</script> 与 <script type="math/tex">x\ln a</script>，后者最终占优，所以 <script type="math/tex">\dfrac{x^r}{a^x}\to0</script>。幂指极限要先看指数和对数的乘积。例如 <script type="math/tex">(1+\dfrac1n)^n\to e</script>，而 <script type="math/tex">(1+\dfrac1{n^2})^n\to1</script>。

![当自变量足够大时，指数增长超过固定次幂](/images/engineering-math/power-vs-exponential.webp)

### 幂函数要先确认实数定义域

幂函数 <script type="math/tex">f(x)=x^\alpha</script> 固定指数 <script type="math/tex">\alpha</script>，在 <script type="math/tex">(0,+\infty)</script> 上当 <script type="math/tex">\alpha\gt0</script> 时递增、<script type="math/tex">\alpha\lt0</script> 时递减。若 <script type="math/tex">\alpha</script> 为既约有理数，负底数能否使用取决于分母是奇数还是偶数。若指数为负，还必须排除零。任意实指数可以在正底数上用 <script type="math/tex">e^{\alpha\ln x}</script> 定义。

![不同指数的幂函数在正半轴上的变化](/images/engineering-math/power-graphs.webp)

<details class="math-callout" data-kind="solution">
<summary>展开例题 3.45–3.46</summary>

固定指数 <script type="math/tex">0.8</script> 比较底数，再固定底数 <script type="math/tex">0.8</script> 比较指数。由正幂函数递增、底小于一的指数函数递减，得到

<script type="math/tex; mode=display">
0.7^{0.8}\lt0.8^{0.8}\lt0.8^{0.7}.
</script>

若 <script type="math/tex">(m^2-m-1)x^{m-2}</script> 是幂函数，则系数为 <script type="math/tex">1</script>，故 <script type="math/tex">m=2</script> 或 <script type="math/tex">m=-1</script>。它还必须在正半轴严格递减，要求 <script type="math/tex">m-2\lt0</script>，所以 <script type="math/tex">m=-1</script>。

</details>

[上一篇：反函数](/notes/engineering-math-journey-03-03/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
