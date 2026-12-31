---
title: 旋转体与曲面：截面、壳层和形心的选择
date: 2026-12-31 10:30:00
description: 从一条竖线转出的圆环出发，判断内孔与重叠，推导体积、弧长和旋转面积，再把切片方法用于质心、压力与功。
categories: [工科数学分析]
tags: [定积分, 旋转体, 弧长, 形心]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/annular-section.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

把 <script type="math/tex">y=x^2</script> 和 <script type="math/tex">y=x</script> 围成的区域绕横轴转一圈。在 <script type="math/tex">x=\frac12</script> 处切开，看到的圆环有多大？先用手指沿着图中的红线走一遍，再看右侧的截面。

![左侧竖线位于抛物线和直线之间，右侧圆环保留中央的空孔](/images/engineering-math/annular-section.webp)

*图 1　红线的下端离轴还有一段距离。转一周后，这段距离决定了空孔的半径。*

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

红线长 <script type="math/tex">\frac14</script>。如果把它整个向上平移一个单位，长度不变，转出的面积会变吗？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

外半径 <script type="math/tex">R=\frac12</script>，内半径 <script type="math/tex">r=\frac14</script>，截面积是 <script type="math/tex">\frac{3\pi}{16}</script>。平移后两半径都增加 <script type="math/tex">1</script>，宽度 <script type="math/tex">R-r</script> 不变，周长却变大了。面积 <script type="math/tex">\pi(R-r)(R+r)</script> 随之增加。

</details>

## 截面、壳层与形心怎样决定体积

### 从平面小条到立体薄片

沿 <script type="math/tex">x</script> 轴把物体分成薄片。若在每个小区间取一个截面，用截面积 <script type="math/tex">A(x)</script> 乘厚度 <script type="math/tex">\Delta x</script>，就得到薄片体积的近似值。截面积可积时，分割越细，这些乘积的和越接近

<script type="math/tex; mode=display">V=\int_a^b A(x)\thinspace \mathrm dx.</script>

求平面面积也可以这样切。竖着切取上边减下边，横着切取右边减左边。遇到交点，先检查哪条边在上面。对极坐标，若每条射线只截出一段，且不会重复扫过同一片区域，就把两个小扇形相减。

<script type="math/tex; mode=display">A=\frac12\int_\alpha^\beta(r_2^2-r_1^2)\thinspace \mathrm d\theta.</script>

这里 <script type="math/tex">r_1(\theta)</script> 和 <script type="math/tex">r_2(\theta)</script> 是实际的内外半径。系数来自扇形面积 <script type="math/tex">\frac12 r^2\Delta\theta</script>。若极径可取负值或图形有多瓣，先按实际方位分开各瓣，再选角度范围。

旋转时，量半径要从轴量起。绕 <script type="math/tex">x</script> 轴的截面积为 <script type="math/tex">\pi(R^2-r^2)</script>。一条连续的截线只要碰到轴，内半径就是零。

### 同一圆环，用两种方向切

图 1 的区域在 <script type="math/tex">0\le x\le1</script> 内。用竖条和横条各算一次体积。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

竖条绕横轴形成圆环。横条与轴平行，绕一圈形成薄壳。固定高度 <script type="math/tex">y</script> 时，先把两条曲线都改写成 <script type="math/tex">x</script> 关于 <script type="math/tex">y</script> 的式子。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

竖条给出 <script type="math/tex">R=x</script>、<script type="math/tex">r=x^2</script>，所以

<script type="math/tex; mode=display">\begin{gathered}V=\pi\int_0^1(x^2-x^4)\thinspace \mathrm dx\\=\frac{2\pi}{15}.\end{gathered}</script>

横条从 <script type="math/tex">x=y</script> 延伸到 <script type="math/tex">x=\sqrt y</script>。把薄壳剪开铺平，宽约为周长 <script type="math/tex">2\pi y</script>，长为 <script type="math/tex">\sqrt y-y</script>，厚度为 <script type="math/tex">\mathrm dy</script>。

<script type="math/tex; mode=display">\begin{gathered}V=2\pi\int_0^1 y(\sqrt y-y)\thinspace \mathrm dy\\=2\pi\left(\frac25-\frac13\right)=\frac{2\pi}{15}.\end{gathered}</script>

</details>

改绕 <script type="math/tex">y</script> 轴，若区域在 <script type="math/tex">0\le a\le x\le b</script>，竖条高为 <script type="math/tex">h(x)</script>，薄壳法给出

<script type="math/tex; mode=display">V=2\pi\int_a^b xh(x)\thinspace \mathrm dx.</script>

为什么用内圈周长也能算准？把厚度暂记为 <script type="math/tex">\delta</script>。底部圆环面积为 <script type="math/tex">\pi[(x+\delta)^2-x^2]</script>，展开得到 <script type="math/tex">2\pi x\delta+\pi\delta^2</script>。如果高度有界，所有二次项对体积的贡献不超过常数乘 <script type="math/tex">\max\delta</script> 再乘区间长度，极限为零。用柱坐标看，就是对 <script type="math/tex">r\thinspace \mathrm dr\thinspace \mathrm d\theta\thinspace \mathrm dy</script> 先积角度和高度。

**换轴自测。** 在 <script type="math/tex">0\le x\le1</script> 取 <script type="math/tex">0\le y\le x^2</script>，分别绕两条坐标轴旋转。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

同一根竖条，绕横轴看它的长度，绕纵轴看它离轴多远。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

绕横轴是半径 <script type="math/tex">x^2</script> 的圆盘，绕纵轴是半径 <script type="math/tex">x</script>、高度 <script type="math/tex">x^2</script> 的薄壳。

<script type="math/tex; mode=display">\begin{gathered}V_x=\pi\int_0^1x^4\thinspace \mathrm dx=\frac\pi5,\\V_y=2\pi\int_0^1x^3\thinspace \mathrm dx=\frac\pi2.\end{gathered}</script>

和图 1 的两种切法相比，这里改变了旋转轴，所得立体也变了。

</details>

### 穿过旋转轴的线段只算一次

让 <script type="math/tex">x</script> 从 <script type="math/tex">0</script> 走到 <script type="math/tex">1</script>，将 <script type="math/tex">-x\le y\le1-x</script> 绕横轴旋转。若改成 <script type="math/tex">x\le y\le x+1</script>，体积如何变化？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

取 <script type="math/tex">x=\frac14</script>。第一条线段上下两部分转出的圆盘同心，半径分别为 <script type="math/tex">\frac34</script> 和 <script type="math/tex">\frac14</script>。把小圆盘盖在大圆盘上，还会增加面积吗？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一条线段经过轴，半径取 <script type="math/tex">\max\lbrace x,1-x\rbrace</script>。两端在 <script type="math/tex">x=\frac12</script> 处交换远近。两段关于中点对称，故

<script type="math/tex; mode=display">V=2\pi\int_{\frac12}^1 x^2\thinspace \mathrm dx=\frac{7\pi}{12}.</script>

第二条线段在轴上方，半径分别为 <script type="math/tex">x+1</script> 和 <script type="math/tex">x</script>。平方差为 <script type="math/tex">2x+1</script>，积分后得到 <script type="math/tex">2\pi</script>。

</details>

### 用形心把一整片区域看成一个量

有界区域 <script type="math/tex">D</script> 的面积为 <script type="math/tex">A\gt 0</script>。把它看成单位面密度的薄板，则形心横坐标是各点横坐标的面积加权平均。

<script type="math/tex; mode=display">\bar x=\frac1A\iint_D x\thinspace \mathrm dA.</script>

若区域全在 <script type="math/tex">y</script> 轴右侧或接触该轴，固定 <script type="math/tex">x</script> 时竖切所得总长度为 <script type="math/tex">\ell(x)</script>。每个正半径只对应一个横坐标，因而可以把壳层积分写成一阶矩。

<script type="math/tex; mode=display">\begin{gathered}V=2\pi\int x\ell(x)\thinspace \mathrm dx\\=2\pi\iint_D x\thinspace \mathrm dA=2\pi\bar x A.\end{gathered}</script>

这就是帕普斯形心定理在这里的用法。面积为 <script type="math/tex">2</script>、形心距外轴为 <script type="math/tex">3</script>，体积便是 <script type="math/tex">12\pi</script>。平移旋转轴时要重新量垂距。若圆盘绕直径旋转，左右两侧可能扫出同一部分，直接把形心距离填成零会得到荒谬的结果。

**三种方法算圆锥。** 设 <script type="math/tex">a,h\gt 0</script>。第一象限的三角形满足 <script type="math/tex">0\le x\le a</script>、<script type="math/tex">0\le y\le h(1-\frac xa)</script>，绕 <script type="math/tex">y</script> 轴旋转一周。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

竖条的高度已经给出。横切时反解半径。用形心计算时，先找三个顶点的横坐标。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

竖条转成薄壳，故

<script type="math/tex; mode=display">\begin{gathered}V=2\pi h\int_0^a x\left(1-\frac xa\right)\thinspace \mathrm dx\\=\frac{\pi a^2h}3.\end{gathered}</script>

三角形面积是 <script type="math/tex">\frac{ah}2</script>，三个顶点横坐标的平均值是 <script type="math/tex">\bar x=\frac a3</script>，代入 <script type="math/tex">2\pi\bar x A</script> 得到同一个数。也可将壳层积分除以 <script type="math/tex">2\pi A</script> 反推形心。

横切半径是 <script type="math/tex">a(1-\frac yh)</script>，所以

<script type="math/tex; mode=display">\begin{gathered}V=\pi a^2\int_0^h\left(1-\frac yh\right)^2\thinspace \mathrm dy\\=\frac{\pi a^2h}3.\end{gathered}</script>

</details>

### 例 06-11　平移旋转轴，求形心高度

求图 1 中区域 <script type="math/tex">D</script> 的面积、绕 <script type="math/tex">x</script> 轴和 <script type="math/tex">y=1</script> 的体积以及 <script type="math/tex">\bar y</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

改绕上方直线后，下边界离轴更远。一根竖条的中心在两端高度的平均值处。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

面积 <script type="math/tex">A=\int_0^1(x-x^2)\thinspace \mathrm dx=\frac16</script>。绕横轴的体积已算得 <script type="math/tex">\frac{2\pi}{15}</script>。绕 <script type="math/tex">y=1</script> 时，外半径为 <script type="math/tex">1-x^2</script>，内半径为 <script type="math/tex">1-x</script>。因此

<script type="math/tex; mode=display">\begin{gathered}\frac V\pi\\=\int_0^1(2x-3x^2+x^4)\thinspace \mathrm dx\\=\left[x^2-x^3+\frac{x^5}5\right]_0^1=\frac15.\end{gathered}</script>

竖条中心高 <script type="math/tex">\frac{x+x^2}2</script>，乘条带面积再累加，得到关于横轴的一阶矩 <script type="math/tex">\frac12\int_0^1(x^2-x^4)\thinspace \mathrm dx=\frac1{15}</script>。除以面积，得到 <script type="math/tex">\bar y=\frac25</script>。

形心到两轴的距离之和为 <script type="math/tex">1</script>，两个体积相加应等于 <script type="math/tex">2\pi A=\frac\pi3</script>。

</details>

### 例 06-13　找全圆盘和圆环的分界

区域 <script type="math/tex">D</script> 满足 <script type="math/tex">0\le x\le2</script>、<script type="math/tex">x^2\le y\le2x</script>。求面积、形心横坐标以及绕 <script type="math/tex">y=1</script> 旋转的体积。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先解 <script type="math/tex">2x=1</script> 与 <script type="math/tex">x^2=1</script>。截线穿轴时，再解 <script type="math/tex">1-x^2=2x-1</script>，记正根为 <script type="math/tex">c</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

面积 <script type="math/tex">A=\int_0^2(2x-x^2)\thinspace \mathrm dx=\frac43</script>。高度 <script type="math/tex">2x-x^2=1-(x-1)^2</script> 关于 <script type="math/tex">x=1</script> 对称，故 <script type="math/tex">\bar x=1</script>。两端距轴相等的位置是 <script type="math/tex">c=\sqrt3-1</script>。

以表中的半径计算 <script type="math/tex">\pi(R^2-r^2)</script>。分别给 <script type="math/tex">(1-x^2)^2</script> 和 <script type="math/tex">(2x-1)^2</script> 取原函数

<script type="math/tex; mode=display">\begin{gathered}A(x)=x-\frac{2x^3}3+\frac{x^5}5,\\B(x)=x-2x^2+\frac{4x^3}3.\end{gathered}</script>

把四段中相同的平方项合并，可得

<script type="math/tex; mode=display">\begin{gathered}\frac V\pi=A(c)-B(c)\\+A(1)-A(2)\\+B(2)-B(\frac12).\end{gathered}</script>

用 <script type="math/tex">c^2=2-2c</script> 降幂，前两项之差是 <script type="math/tex">\frac{64-36\sqrt3}5</script>，其余项合计 <script type="math/tex">\frac{59}{30}</script>。

<script type="math/tex; mode=display">V=\frac{\pi}{30}(443-216\sqrt3).</script>

也可以固定半径 <script type="math/tex">r</script>，在 <script type="math/tex">y=1-r</script> 和 <script type="math/tex">y=1+r</script> 上各取一个横区间。两区间的并集长度才是壳高，重叠部分只能计一次。

</details>

| 横坐标 | 外半径 <script type="math/tex">R</script> | 内半径 <script type="math/tex">r</script> |
| --- | --- | --- |
| <script type="math/tex">0</script> 至 <script type="math/tex">\frac12</script> | <script type="math/tex">1-x^2</script> | <script type="math/tex">1-2x</script> |
| <script type="math/tex">\frac12</script> 至 <script type="math/tex">c</script> | <script type="math/tex">1-x^2</script> | <script type="math/tex">0</script> |
| <script type="math/tex">c</script> 至 <script type="math/tex">1</script> | <script type="math/tex">2x-1</script> | <script type="math/tex">0</script> |
| <script type="math/tex">1</script> 至 <script type="math/tex">2</script> | <script type="math/tex">2x-1</script> | <script type="math/tex">x^2-1</script> |

### 例 06-15　由两个体积反推形心

设 <script type="math/tex">a\gt 0</script>，用 <script type="math/tex">y=\sqrt{ax}</script> 和 <script type="math/tex">y=x</script> 围成 <script type="math/tex">D</script>。求绕两条坐标轴的体积 <script type="math/tex">V_x,V_y</script>、体积比和形心坐标。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

横切时从 <script type="math/tex">x=\frac{y^2}a</script> 到 <script type="math/tex">x=y</script>。注意绕横轴的半径对应纵坐标。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

联立两式，交点的横坐标为 <script type="math/tex">0,a</script>。分别取竖截面和横截面。

<script type="math/tex; mode=display">\begin{gathered}V_x=\pi\int_0^a(ax-x^2)\thinspace \mathrm dx\\=\frac{\pi a^3}6,\\V_y=\pi\int_0^a\left(y^2-\frac{y^4}{a^2}\right)\thinspace \mathrm dy\\=\frac{2\pi a^3}{15}.\end{gathered}</script>

所以 <script type="math/tex">V_x:V_y=5:4</script>。面积 <script type="math/tex">A=\int_0^a(\sqrt{ax}-x)\thinspace \mathrm dx=\frac{a^2}6</script>。用形心定理反解，得到

<script type="math/tex; mode=display">\begin{gathered}\bar x=\frac{V_y}{2\pi A}=\frac{2a}5,\\\bar y=\frac{V_x}{2\pi A}=\frac a2.\end{gathered}</script>

</details>

### 切线与抛物线之间的内孔从哪里开始

过 <script type="math/tex">(1,0)</script> 向 <script type="math/tex">x=y^2+2</script> 作上方切线。取切线、抛物线与横轴围出的区域，求绕横轴旋转的体积。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

设切点高度为 <script type="math/tex">c\gt 0</script>，对 <script type="math/tex">y</script> 求导。注意抛物线上最小的横坐标。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

切线 <script type="math/tex">x=2-c^2+2cy</script> 经过 <script type="math/tex">(1,0)</script>，得 <script type="math/tex">c=1</script>。外半径为 <script type="math/tex">\frac{x-1}2</script>。从 <script type="math/tex">1</script> 到 <script type="math/tex">2</script> 截面实心，从 <script type="math/tex">2</script> 到 <script type="math/tex">3</script> 才要扣去半径 <script type="math/tex">\sqrt{x-2}</script> 的孔。

<script type="math/tex; mode=display">\begin{gathered}\frac V\pi=\int_1^3\left(\frac{x-1}2\right)^2\thinspace \mathrm dx\\-\int_2^3(x-2)\thinspace \mathrm dx=\frac16.\end{gathered}</script>

若求表面积，内壁也要算进去，落在轴上的边才没有贡献。若改绕斜线，改量到斜线的垂距。

</details>

### 斜线切开半圆，两个旋转体能拼回去吗

把 <script type="math/tex">(x-1)^2+y^2\le1</script> 的上半圆面用 <script type="math/tex">y=x</script> 分成两块，分别绕 <script type="math/tex">x=2</script> 旋转。求两个体积。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

在 <script type="math/tex">x=\frac12</script> 和 <script type="math/tex">x=\frac32</script> 分别画竖条。不同的 <script type="math/tex">x</script> 能产生相同半径的薄壳吗？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

交点为 <script type="math/tex">(0,0)</script>、<script type="math/tex">(1,1)</script>。记 <script type="math/tex">s(x)=\sqrt{1-(x-1)^2}</script>。下方竖条高度为

<script type="math/tex; mode=display">h(x)=\begin{cases}x,&0\le x\le1,\\s(x),&1\lt x\le2.\end{cases}</script>

壳的半径 <script type="math/tex">2-x</script> 随 <script type="math/tex">x</script> 严格递减。第一段积分 <script type="math/tex">\int_0^1(2-x)x\thinspace \mathrm dx=\frac23</script>。第二段令 <script type="math/tex">u=x-1</script>，得到

<script type="math/tex; mode=display">\begin{gathered}\int_0^1(1-u)\sqrt{1-u^2}\thinspace \mathrm du\\=\frac\pi4-\frac13.\end{gathered}</script>

两段之和乘 <script type="math/tex">2\pi</script>，下方体积为 <script type="math/tex">\frac{2\pi}3+\frac{\pi^2}2</script>。整个半圆的左右竖条等高且平均半径为 <script type="math/tex">1</script>，总体积为 <script type="math/tex">\pi^2</script>。相减得上方体积 <script type="math/tex">\frac{\pi^2}2-\frac{2\pi}3</script>。若轴移到圆心，左右壳会重叠，不能直接相加。

</details>

## 弧长、旋转面积与物理量的微元

### 小弦长为什么可以用速率代替

在正则 <script type="math/tex">C^1</script> 曲线 <script type="math/tex">\mathbf r(t)</script> 上，取一小段 <script type="math/tex">[u,v]</script>。速度向量一致连续，分段足够细时，段内速度和起点速度之差的模都小于 <script type="math/tex">\varepsilon</script>。把这个差积分，得到

<script type="math/tex; mode=display">\begin{gathered}\Delta\mathbf r=\mathbf r(v)-\mathbf r(u),\\\left|\Delta\mathbf r-\mathbf r^{\prime}(u)(v-u)\right|\\\le\varepsilon(v-u).\end{gathered}</script>

两向量的长度差的绝对值不超过向量差的模。把各段误差相加，总误差至多为 <script type="math/tex">\varepsilon</script> 乘整个参数区间长度。因此折线长与速率的黎曼和趋向同一极限。

<script type="math/tex; mode=display">L=\int_a^b|\mathbf r^{\prime}(t)|\thinspace \mathrm dt.</script>

同一段走两遍，这个式子就记录两次行程。若只求轨迹长度，要选不重复描线的区间。分段光滑的曲线可以逐段计算。

- 图像 <script type="math/tex">y=f(x)</script> 的弧长元为 <script type="math/tex">\mathrm ds=\sqrt{1+[f^{\prime}(x)]^2}\thinspace \mathrm dx</script>。
- 极坐标取 <script type="math/tex">x=r\cos\theta</script>、<script type="math/tex">y=r\sin\theta</script>。分别求导，平方相加时交叉项抵消，得到 <script type="math/tex">\mathrm ds=\sqrt{r^2+(r^{\prime})^2}\thinspace \mathrm d\theta</script>。

### 旋转面积为什么比平面投影多一个倍率

一小段母线绕横轴旋转，近似得到圆台侧面。把平均周长乘斜长，极限就是 <script type="math/tex">\mathrm dS=2\pi|y|\thinspace \mathrm ds</script>。对不重复覆盖的曲面，两种常用写法是

<script type="math/tex; mode=display">\begin{gathered}\frac{S}{2\pi}=\int_a^b |f|\sqrt{1+(f^{\prime})^2}\thinspace \mathrm dx,\\\frac{S}{2\pi}=\int |y|\sqrt{(x^{\prime})^2+(y^{\prime})^2}\thinspace \mathrm dt.\end{gathered}</script>

若母线在轴的一侧，也可用**曲线形心**到轴的距离乘 <script type="math/tex">2\pi L</script>。这时用弧长加权。半径为 <script type="math/tex">2</script> 时，单位长度的平行线段扫出 <script type="math/tex">4\pi</script> 的侧面积，半径为 <script type="math/tex">2</script> 的圆盘面积也恰为 <script type="math/tex">4\pi</script>。换成半径 <script type="math/tex">3</script>，两者分别为 <script type="math/tex">6\pi</script> 和 <script type="math/tex">9\pi</script>，就能看出周长与截面积的区别。

**圆锥验算。** 从 <script type="math/tex">(0,0)</script> 到 <script type="math/tex">(3,4)</script> 的线段绕横轴旋转，为什么直接积 <script type="math/tex">2\pi y\thinspace \mathrm dx</script> 只算到 <script type="math/tex">12\pi</script>？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把圆锥侧面摊成扇形。扇形半径是母线长，弧长是底圆周长。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

母线长 <script type="math/tex">5</script>，底圆周长 <script type="math/tex">8\pi</script>，扇形面积为 <script type="math/tex">\frac12\cdot5\cdot8\pi=20\pi</script>。沿横轴前进 <script type="math/tex">3</script> 时，实际沿线段走了 <script type="math/tex">5</script>，故 <script type="math/tex">\mathrm ds=\frac53\thinspace \mathrm dx</script>。把 <script type="math/tex">12\pi</script> 乘 <script type="math/tex">\frac53</script> 就能复原侧面积。

</details>

半径 <script type="math/tex">R</script> 的上半圆取 <script type="math/tex">x=R\cos t</script>、<script type="math/tex">y=R\sin t</script>，其中 <script type="math/tex">0\le t\le\pi</script>。速率恒为 <script type="math/tex">R</script>，避开了图像导数在端点无界的问题。球面面积为

<script type="math/tex; mode=display">S=2\pi R^2\int_0^\pi\sin t\thinspace \mathrm dt=4\pi R^2.</script>

### 星形线与摆线，先数覆盖次数

设 <script type="math/tex">a\gt 0</script>，星形线为 <script type="math/tex">x=a\cos^3 t</script>、<script type="math/tex">y=a\sin^3 t</script>。用第一象限的一段求全图面积 <script type="math/tex">A</script>、周长 <script type="math/tex">L</script>，再求绕横轴转出的曲面面积 <script type="math/tex">S</script> 与体积 <script type="math/tex">V</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

在 <script type="math/tex">0\le t\le\frac\pi2</script> 上，横坐标递减。把 <script type="math/tex">(x,y)</script> 和 <script type="math/tex">(x,-y)</script> 分别转一圈，观察它们画出的圆。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

横向宽度取 <script type="math/tex">|\mathrm dx|=3a\cos^2 t\sin t\thinspace \mathrm dt</script>，弧长元为 <script type="math/tex">3a\sin t\cos t\thinspace \mathrm dt</script>。四个象限在平面上互不重叠，一段弧长是 <script type="math/tex">\frac{3a}2</script>。利用 <script type="math/tex">\sin t\cos t=\frac12\sin 2t</script> 降幂得

<script type="math/tex; mode=display">\begin{gathered}A=4\int y|\mathrm dx|=\frac{3\pi a^2}8,\\L=4\int\mathrm ds=6a.\end{gathered}</script>

上下两半绕横轴生成同一曲面，只取上半弧，第一象限乘二。令 <script type="math/tex">u=\sin t</script>，得

<script type="math/tex; mode=display">\begin{gathered}S=2\int2\pi y\thinspace \mathrm ds\\=12\pi a^2\int_0^1u^4\thinspace \mathrm du\\=\frac{12\pi a^2}5.\end{gathered}</script>

体积用圆盘法，改令 <script type="math/tex">u=\cos t</script>，得

<script type="math/tex; mode=display">\begin{gathered}V=2\int\pi y^2|\mathrm dx|\\=6\pi a^3\int_0^1 u^2(1-u^2)^3\thinspace \mathrm du.\end{gathered}</script>

展开后积分为 <script type="math/tex">\frac13-\frac35+\frac37-\frac19</script>，故 <script type="math/tex">V=\frac{32\pi a^3}{105}</script>。

</details>

摆线一拱取 <script type="math/tex">x=a(t-\sin t)</script>、<script type="math/tex">y=a(1-\cos t)</script>，其中 <script type="math/tex">0\le t\le2\pi</script>。这里 <script type="math/tex">x^{\prime}\ge0</script>，速率是 <script type="math/tex">2a|\sin\frac t2|</script>，所以一拱长 <script type="math/tex">8a</script>。绕纵轴转动时，左右两段半径不同。关于 <script type="math/tex">x=\pi a</script> 对称的两点半径之和为 <script type="math/tex">2\pi a</script>，按弧长配对，面积为 <script type="math/tex">2\pi\cdot\pi a\cdot8a=16\pi^2a^2</script>。

### 例 06-12　先算弧长，再处理根式

曲线 <script type="math/tex">L</script> 满足 <script type="math/tex">y=\frac{x^{\frac32}-1}3</script>，其中 <script type="math/tex">1\le x\le4</script>。求弧长及绕横轴旋转的侧面积。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把 <script type="math/tex">x^{\frac32}\sqrt{x+4}</script> 写成 <script type="math/tex">x\sqrt{x(x+4)}</script>。令 <script type="math/tex">w=x+2</script>，根号内变成平方差。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">y^{\prime}=\frac{\sqrt x}2</script> 得 <script type="math/tex">\mathrm ds=\frac{\sqrt{x+4}}2\thinspace \mathrm dx</script>。于是

<script type="math/tex; mode=display">L=\frac{8^{\frac32}-5^{\frac32}}3.</script>

半径 <script type="math/tex">y\ge0</script>，所以

<script type="math/tex; mode=display">\begin{gathered}G(x)=(x\sqrt x-1)\sqrt{x+4},\\S=\frac\pi3\int_1^4 G(x)\thinspace \mathrm dx.\end{gathered}</script>

令 <script type="math/tex">R=\sqrt{w^2-4}</script>，则乘积项变成 <script type="math/tex">(w-2)R</script>。其中 <script type="math/tex">wR</script> 的原函数为 <script type="math/tex">\frac{R^3}3</script>。剩下的 <script type="math/tex">J=\int R\thinspace \mathrm dw</script> 用分部积分和 <script type="math/tex">w^2=R^2+4</script> 处理。

<script type="math/tex; mode=display">\begin{gathered}J=wR-\int\frac{w^2}R\thinspace \mathrm dw\\=wR-J-4\int\frac{\mathrm dw}R.\end{gathered}</script>

因为 <script type="math/tex">\ln(w+R)</script> 的导数是 <script type="math/tex">\frac1R</script>，故 <script type="math/tex">(w-2)R</script> 的一个原函数为

<script type="math/tex; mode=display">\begin{gathered}P(w)=\frac{R^3}3-wR\\+4\ln(w+R).\end{gathered}</script>

端点变为 <script type="math/tex">3,6</script>。还要扣去 <script type="math/tex">\sqrt{x+4}</script> 的积分，即两倍弧长。

<script type="math/tex; mode=display">\begin{gathered}\frac{3S}\pi=P(6)-P(3)-2L\\=8\sqrt2+\frac{14\sqrt5}3\\+4\ln\frac{6+4\sqrt2}{3+\sqrt5}.\end{gathered}</script>

</details>

### 半球的弧面是否包括底面

第一象限的单位圆弧和两坐标轴围成四分之一圆面。绕 <script type="math/tex">x</script> 轴旋转后，求体积、圆弧生成的面积和完整边界面积。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

圆盘半径由横坐标决定。圆弧可用单位速率参数化。最后单独找出竖直半径转出的面。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

圆盘法给出 <script type="math/tex">V=\pi\int_0^1(1-x^2)\thinspace \mathrm dx=\frac{2\pi}3</script>。取 <script type="math/tex">x=\cos t</script>、<script type="math/tex">y=\sin t</script>，则 <script type="math/tex">\mathrm ds=\mathrm dt</script>。

<script type="math/tex; mode=display">S=2\pi\int_0^{\frac\pi2}\sin t\thinspace \mathrm dt=2\pi.</script>

圆弧只生成弧面。位于 <script type="math/tex">x=0</script> 的竖直半径还生成面积为 <script type="math/tex">\pi</script> 的圆盘，完整边界面积为 <script type="math/tex">3\pi</script>。

</details>

### 用受力方向和单位检查微元

**变力做功。** 在线性弹性范围内准静态拉伸弹簧，外力 <script type="math/tex">F(x)=kx</script>。从伸长量 <script type="math/tex">a</script> 拉到 <script type="math/tex">b</script>，每一步都用当时的力，得到

<script type="math/tex; mode=display">W=\int_a^b kx\thinspace \mathrm dx=\frac{k(b^2-a^2)}2.</script>

若用终点力 <script type="math/tex">kb</script> 乘整段位移，就把前面较小的拉力也当成了最大值。

**静水压力。** 竖直薄板上，深度为 <script type="math/tex">h</script> 的水平窄条宽 <script type="math/tex">w(h)</script>。流体密度恒定时，表压 <script type="math/tex">p=\rho gh</script>，条带受到的力为 <script type="math/tex">\mathrm dF=pw(h)\thinspace \mathrm dh</script>。压强单位 <script type="math/tex">\frac{\mathrm N}{\mathrm m^2}</script> 乘两个长度单位得到 <script type="math/tex">\mathrm N</script>。求力矩还需乘相应的力臂。

如果密度随深度变化，由小液柱平衡得 <script type="math/tex">p^{\prime}(h)=g\rho(h)</script>。在水面表压为零时，

<script type="math/tex; mode=display">p(h)=g\int_0^h\rho(u)\thinspace \mathrm du.</script>

先累积上方液柱的重量，再按板宽积分。直接用最深处密度乘整根液柱高度会丢掉密度变化。

**抽水与引力。** 在高度 <script type="math/tex">y</script> 取体积 <script type="math/tex">A(y)\thinspace \mathrm dy</script>，提到出口 <script type="math/tex">H</script> 所需的理想功是 <script type="math/tex">\rho gA(y)(H-y)\thinspace \mathrm dy</script>。遇到缆绳变短或容器漏料，先用同一提升距离表示每一项重量。计算万有引力时各小块的贡献与距离平方成反比，若方向不同要先投影。轴对称只能消去横向分量。

### 圆心随高度移动时，怎样求质心

质量元为 <script type="math/tex">\mathrm dm=\rho\thinspace \mathrm dV</script>。若球内密度只与到球心、轴或平面的距离有关，分别选球壳、柱壳或平行薄片。对线密度为 <script type="math/tex">\rho(x)</script> 的细杆，一阶矩除以总质量给出

<script type="math/tex; mode=display">\bar x=\frac{\int x\rho(x)\thinspace \mathrm dx}{\int\rho(x)\thinspace \mathrm dx}.</script>

均质实体在高度 <script type="math/tex">z</script> 的水平截面是圆盘，圆心为 <script type="math/tex">(c_x(z),c_y(z))</script>，半径为 <script type="math/tex">r(z)</script>。当圆心沿高度移动时，怎样计算三个形心坐标？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

关于圆心配对，两个点相对圆心的水平偏移正好抵消。比较大小不同的两片，能否直接平均它们的圆心？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

设 <script type="math/tex">A(z)=\pi r(z)^2</script>，体积 <script type="math/tex">V=\int_a^b A(z)\thinspace \mathrm dz\gt 0</script>。每片的水平一阶矩等于把整片质量集中在圆心后的结果，因此要按截面积加权。

<script type="math/tex; mode=display">\begin{gathered}\bar x=\frac{\int_a^b c_x(z)A(z)\thinspace \mathrm dz}V,\\\bar y=\frac{\int_a^b c_y(z)A(z)\thinspace \mathrm dz}V,\\\bar z=\frac{\int_a^b zA(z)\thinspace \mathrm dz}V.\end{gathered}</script>

若各圆心在同一竖直线上，前两个坐标就是这条线的水平坐标。若密度只随 <script type="math/tex">z</script> 改变，分子与分母里的 <script type="math/tex">A(z)</script> 都要换成 <script type="math/tex">\rho(z)A(z)</script>。

</details>

### 只能数值积分时，误差由什么控制

等分步长 <script type="math/tex">h=\frac{b-a}n</script>。记 <script type="math/tex">M_j</script> 为 <script type="math/tex">|f^{(j)}|</script> 在区间上的上界。对每个小区间用泰勒余项估计，再相加，可得下表。

| 复合公式 | 条件 | 绝对误差上界 |
| --- | --- | --- |
| 梯形 | <script type="math/tex">f\in C^2</script> | <script type="math/tex">\frac{(b-a)h^2M_2}{12}</script> |
| 中点 | <script type="math/tex">f\in C^2</script> | <script type="math/tex">\frac{(b-a)h^2M_2}{24}</script> |
| 辛普森 | <script type="math/tex">f\in C^4</script>，<script type="math/tex">n</script> 偶 | <script type="math/tex">\frac{(b-a)h^4M_4}{180}</script> |

例如步长减半，前两种方法的上界缩小到 <script type="math/tex">\frac14</script>，辛普森公式的上界缩小到 <script type="math/tex">\frac1{16}</script>。凹凸性能指示梯形与中点公式偏大还是偏小。若端点有奇性，导数上界可能不存在，需把那一段单独估计。

[上一篇：定积分应用：微元建模、追及问题与梯形误差](/notes/engineering-math-definite-integrals-04/) · [下一篇：反常积分：端点判别、振荡与截断误差](/notes/engineering-math-definite-integrals-06/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
