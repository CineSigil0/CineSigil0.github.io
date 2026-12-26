---
title: 曲率与密切圆：从切线转角到曲率半径
date: 2026-12-25 11:21:00
description: 沿弧长观察切线方向，推导参数曲线与极坐标曲率公式，处理竖直切线，计算密切圆圆心和法向加速度。
categories: [工科数学分析]
tags: [导数的应用, 曲率, 密切圆]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/curvature-vertical.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

在同一张纸上画 <script type="math/tex">y=x^2</script> 和 <script type="math/tex">y=2x^2</script>。两条曲线在原点都沿水平方向出发。把横坐标从零增加到 <script type="math/tex">0.1</script>，第一条的斜率变成 <script type="math/tex">0.2</script>，第二条变成 <script type="math/tex">0.4</script>。要准确比较它们在起点弯得有多急，该量哪两个数？

## 从单位弧长的转角推导曲率公式

### 斜率给出朝向，曲率衡量转向快慢

沿曲线走一小段，记经过的弧长为 <script type="math/tex">\Delta s</script>，切线方向角的变化为 <script type="math/tex">\Delta\theta</script>，角度用弧度表示。让这段弧长趋于零，转角绝对值与弧长的比就给出无符号曲率。

在正则平面曲线上，写单位切向量为 <script type="math/tex">\mathbf T=(\cos\theta,\sin\theta)</script>。用弧长 <script type="math/tex">s</script> 作参数，定义

<script type="math/tex; mode=display">\kappa=\left|\dfrac{\mathrm d\mathbf T}{\mathrm ds}\right|=\left|\dfrac{\mathrm d\theta}{\mathrm ds}\right|.</script>

第二个等号来自链式法则。对 <script type="math/tex">\theta</script> 求导得到 <script type="math/tex">(-\sin\theta,\cos\theta)</script>，长度正好是 <script type="math/tex">1</script>。再乘上方向角对弧长的变化率，取模即可。

直线的方向始终不变，所以曲率为零。圆周上的切线与半径垂直，两者转过的角度相同。半径为 <script type="math/tex">R</script> 的圆走过弧长 <script type="math/tex">\Delta s</script> 时，转角大小为 <script type="math/tex">\frac{\Delta s}R</script>，因而 <script type="math/tex">\kappa=\frac1R</script>。

| 圆的半径 | 走过的弧长 | 转角大小 | 曲率 |
| --- | --- | --- | --- |
| <script type="math/tex">2</script> | <script type="math/tex">1</script> | <script type="math/tex">\frac12</script> | <script type="math/tex">\frac12</script> |
| <script type="math/tex">2</script> | <script type="math/tex">2</script> | <script type="math/tex">1</script> | <script type="math/tex">\frac12</script> |
| <script type="math/tex">1</script> | <script type="math/tex">1</script> | <script type="math/tex">1</script> | <script type="math/tex">1</script> |

前两行在同一个圆上走，路程加倍，转角也加倍。第一行与第三行走了相同的路程，半径越小，转向越快。

### 参数方程的分母为什么是速度的三次方

设 <script type="math/tex">\mathbf r(t)=(x(t),y(t))</script> 二阶连续可导，速度大小为 <script type="math/tex">v=\sqrt{(x^{\prime})^2+(y^{\prime})^2}\gt 0</script>。这里撇号表示对参数 <script type="math/tex">t</script> 求导。正则条件 <script type="math/tex">v\gt 0</script> 让我们可以把速度向量除以它的长度。

<script type="math/tex; mode=display">\mathbf T=\dfrac{\mathbf r^{\prime}}v,\qquad\dfrac{\mathrm ds}{\mathrm dt}=v.</script>

若沿同一条曲线加速，速度向量也会变化。怎样单独提取改变方向的那一部分？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把单位切向量逆时针旋转直角，得到 <script type="math/tex">\mathbf N_0</script>。展开 <script type="math/tex">\mathbf r^{\prime}=v\mathbf T</script> 的导数，再与原速度向量取行列式。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">\mathbf N_0=(-\sin\theta,\cos\theta)</script>，则 <script type="math/tex">\mathbf T^{\prime}=\theta^{\prime}\mathbf N_0</script>。由乘积法则，

<script type="math/tex; mode=display">\mathbf r^{\prime\prime}=v^{\prime}\mathbf T+v\theta^{\prime}\mathbf N_0.</script>

两个平行向量的行列式为零，而 <script type="math/tex">\det(\mathbf T,\mathbf N_0)=1</script>，因此

<script type="math/tex; mode=display">\begin{gathered}\det(\mathbf r^{\prime},\mathbf r^{\prime\prime})=v^2\theta^{\prime},\\x^{\prime}y^{\prime\prime}-y^{\prime}x^{\prime\prime}=v^2\theta^{\prime}.\end{gathered}</script>

解出的是方向角对参数的变化率。要换成单位弧长的转角，还要除以 <script type="math/tex">\frac{\mathrm ds}{\mathrm dt}=v</script>，所以分母最终是 <script type="math/tex">v^3</script>。

</details>

由此得到平面参数曲线的曲率公式，

<script type="math/tex; mode=display">\kappa(t)=\dfrac{|x^{\prime}y^{\prime\prime}-y^{\prime}x^{\prime\prime}|}{[(x^{\prime})^2+(y^{\prime})^2]^{\frac32}}.</script>

**用圆核对。** 令 <script type="math/tex">x=R\cos t</script>、<script type="math/tex">y=R\sin t</script>，<script type="math/tex">R\gt 0</script>。分别计算分子和分母。若将 <script type="math/tex">t</script> 改为 <script type="math/tex">2t</script>，结果会变吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先算速度大小，再看换参数时一阶、二阶导数各多出几倍。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

有 <script type="math/tex">x^{\prime}=-R\sin t</script>、<script type="math/tex">y^{\prime}=R\cos t</script>、<script type="math/tex">x^{\prime\prime}=-R\cos t</script>、<script type="math/tex">y^{\prime\prime}=-R\sin t</script>。行列式为 <script type="math/tex">R^2</script>，速度大小为 <script type="math/tex">R</script>，故 <script type="math/tex">\kappa=\frac{R^2}{R^3}=\frac1R</script>。

改成 <script type="math/tex">2t</script> 后，在对应的同一位置，一阶导多出因子 <script type="math/tex">2</script>，二阶导多出因子 <script type="math/tex">4</script>。分子与分母都乘了 <script type="math/tex">8</script>，曲率不变。

</details>

### 极坐标中半径不变，为什么仍然有曲率

极坐标下，半径不变时，径向单位向量仍然在旋转。把它和切向的单位向量写成

<script type="math/tex; mode=display">\begin{aligned}e_r&=(\cos\theta,\sin\theta),\\e_\theta&=(-\sin\theta,\cos\theta).\end{aligned}</script>

本节撇号都表示对 <script type="math/tex">\theta</script> 求导。由 <script type="math/tex">e_r^{\prime}=e_\theta</script>、<script type="math/tex">e_\theta^{\prime}=-e_r</script>，位置向量 <script type="math/tex">\mathbf R=r(\theta)e_r</script> 的两次导数为

<script type="math/tex; mode=display">\begin{aligned}\mathbf R^{\prime}&=r^{\prime}e_r+re_\theta,\\\mathbf R^{\prime\prime}&=(r^{\prime\prime}-r)e_r+2r^{\prime}e_\theta.\end{aligned}</script>

在这组有向正交单位基下，速度平方为 <script type="math/tex">(r^{\prime})^2+r^2</script>。行列式由两行坐标直接计算，

<script type="math/tex; mode=display">\begin{gathered}2(r^{\prime})^2-r(r^{\prime\prime}-r)\\=r^2+2(r^{\prime})^2-rr^{\prime\prime}.\end{gathered}</script>

只要 <script type="math/tex">r^2+(r^{\prime})^2\gt 0</script>，代回参数公式就得到

<script type="math/tex; mode=display">\kappa=\dfrac{|r^2+2(r^{\prime})^2-rr^{\prime\prime}|}{[r^2+(r^{\prime})^2]^{\frac32}}.</script>

取常数 <script type="math/tex">r=R\gt 0</script>，两阶导数都为零，分子还剩 <script type="math/tex">R^2</script>。这正是单位向量转动带来的贡献。

### 函数图像上，斜率大是否意味着转弯急

对 <script type="math/tex">y=f(x)</script>，取 <script type="math/tex">x</script> 自己作参数。横坐标的一阶导数为 <script type="math/tex">1</script>，二阶导数为零。若 <script type="math/tex">f\in C^2</script>，则

<script type="math/tex; mode=display">\kappa(x)=\dfrac{|f^{\prime\prime}(x)|}{[1+(f^{\prime}(x))^2]^{\frac32}}.</script>

开头的两条抛物线在原点都有 <script type="math/tex">f^{\prime}(0)=0</script>，所以只需比较 <script type="math/tex">|f^{\prime\prime}(0)|</script>。第一条曲率为 <script type="math/tex">2</script>，第二条为 <script type="math/tex">4</script>。若把第二条翻转成 <script type="math/tex">y=-2x^2</script>，弯曲方向反过来，曲率大小仍为 <script type="math/tex">4</script>。

对第一条曲线，整个图像的曲率为

<script type="math/tex; mode=display">\kappa(x)=\dfrac2{(1+4x^2)^{\frac32}}.</script>

离原点越远，切线越陡，曲率却越小。使用弧长作分母很关键，远处横坐标只变一点，沿曲线就已经走过较长一段。

### 竖直切线处改用纵坐标作参数

曲线 <script type="math/tex">xy=\ln y</script> 在 <script type="math/tex">P=(\frac1e,e)</script> 处有竖直切线。求这里的曲率和曲率半径。

![以纵坐标为参数，曲线在最右点与竖直虚线相切](/images/engineering-math/curvature-vertical.webp)

*图 1　沿箭头方向增加 <script type="math/tex">y</script>，横坐标先增后减。红色虚线标出 <script type="math/tex">x=\frac1e</script>，蓝色曲线在接触点仍然光滑。*

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先写 <script type="math/tex">x=x(y)</script>。在 <script type="math/tex">y=e</script> 处速度向量的第一分量为零，第二分量是多少？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

定义域要求 <script type="math/tex">y\gt 0</script>。令 <script type="math/tex">x(y)=\frac{\ln y}y</script>，对 <script type="math/tex">y</script> 求导，

<script type="math/tex; mode=display">\begin{aligned}x^{\prime}(y)&=\dfrac{1-\ln y}{y^2},\\x^{\prime\prime}(y)&=\dfrac{2\ln y-3}{y^3}.\end{aligned}</script>

代入得 <script type="math/tex">x^{\prime}(e)=0</script>、<script type="math/tex">x^{\prime\prime}(e)=-e^{-3}</script>。参数曲线 <script type="math/tex">(x(y),y)</script> 的速度向量为 <script type="math/tex">(x^{\prime}(y),1)</script>，在接触点等于 <script type="math/tex">(0,1)</script>，仍然正则。

行列式绝对值为 <script type="math/tex">|x^{\prime\prime}(e)|</script>，速度大小为 <script type="math/tex">1</script>。因此 <script type="math/tex">\kappa=e^{-3}</script>，曲率半径为 <script type="math/tex">e^3</script>。竖直切线只使当前点的有限斜率表达失效。

</details>

## 由曲率半径定位密切圆与法向加速度

### 半径给出距离，二阶导数决定圆心在哪边

当 <script type="math/tex">\kappa\gt 0</script> 时，定义曲率半径 <script type="math/tex">\rho=\frac1\kappa</script>。从曲线上一点出发，沿曲线弯向的单位主法向量 <script type="math/tex">\mathbf N</script> 走过距离 <script type="math/tex">\rho</script>，到达密切圆圆心。圆在接触点与原曲线有相同切线和相同的二阶弯曲。

对于图像 <script type="math/tex">y=f(x)</script>，简记 <script type="math/tex">p=f^{\prime}(x)</script>、<script type="math/tex">q=f^{\prime\prime}(x)\ne0</script>。向量 <script type="math/tex">(1,p)</script> 沿切线，<script type="math/tex">(-p,1)</script> 与它垂直。选择弯曲方向并单位化，

<script type="math/tex; mode=display">\mathbf N=\dfrac{\operatorname{sgn}(q)}{\sqrt{1+p^2}}(-p,1).</script>

乘上 <script type="math/tex">\rho=\frac{(1+p^2)^{\frac32}}{|q|}</script>，圆心相对切点的位移就是 <script type="math/tex">\frac{1+p^2}q(-p,1)</script>。若圆心记为 <script type="math/tex">C=(C_x,C_y)</script>，逐个坐标写出为

<script type="math/tex; mode=display">\begin{aligned}C_x&=x-\dfrac{p(1+p^2)}q,\\C_y&=f(x)+\dfrac{1+p^2}q.\end{aligned}</script>

在原点分别代入 <script type="math/tex">y=x^2</script> 与 <script type="math/tex">y=-x^2</script>，曲率同为 <script type="math/tex">2</script>，半径都是 <script type="math/tex">\frac12</script>，圆心却分别为 <script type="math/tex">(0,\frac12)</script> 和 <script type="math/tex">(0,-\frac12)</script>。同理，<script type="math/tex">y=2x^2</script> 在顶点的密切圆半径更小，为 <script type="math/tex">\frac14</script>。

**零曲率能否判定拐点？** 去掉参数公式分子的绝对值，就得到依赖定向的有符号曲率。若只知道无符号曲率为零，仍需查看两侧的凹向。比如 <script type="math/tex">y=x^4</script> 在原点曲率为零，两边都向上弯。这时不能用倒数得到有限的密切圆半径。

### 抛物线与密切圆能贴合到哪一阶

给定 <script type="math/tex">\mathbf r(t)=(t,t^2)</script>。求原点的曲率、半径、密切圆方程，再把经过原点的圆弧写成 <script type="math/tex">y</script> 关于 <script type="math/tex">x</script> 的函数，比较两条曲线的局部展开。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

从圆的上下两支中，选取代入 <script type="math/tex">x=0</script> 后得到 <script type="math/tex">y=0</script> 的那一支。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

速度向量为 <script type="math/tex">(1,2t)</script>，二阶导数为 <script type="math/tex">(0,2)</script>。在原点，速度大小为 <script type="math/tex">1</script>，行列式为 <script type="math/tex">2</script>，故曲率为 <script type="math/tex">2</script>，半径为 <script type="math/tex">\frac12</script>。主法向量竖直向上，圆心是 <script type="math/tex">(0,\frac12)</script>。密切圆方程为

<script type="math/tex; mode=display">x^2+\left(y-\dfrac12\right)^2=\dfrac14.</script>

经过原点的是下半圆。用平方根的泰勒展开，

<script type="math/tex; mode=display">\begin{aligned}y&=\dfrac12-\sqrt{\dfrac14-x^2}\\&=x^2+x^4+O(x^6).\end{aligned}</script>

两条曲线在原点的函数值、一阶导数、二阶导数都相同，第一次出现差异的是四次项。离开原点一小段，下半圆就在抛物线上方。

</details>

### 法线过已知点，怎样求曲率圆的反演点

在抛物线 <script type="math/tex">y=\frac{x^2}2</script> 上找一点 <script type="math/tex">M</script>，使该点法线经过 <script type="math/tex">P=(\frac12,1)</script>。求曲率圆圆心 <script type="math/tex">A</script>，再求 <script type="math/tex">P</script> 关于这个圆的反演点 <script type="math/tex">P^{\ast}</script>。

反演要求 <script type="math/tex">P^{\ast}</script> 在从 <script type="math/tex">A</script> 经过 <script type="math/tex">P</script> 的射线上，且 <script type="math/tex">|AP|\cdot|AP^{\ast}|=\rho^2</script>。若 <script type="math/tex">P</script> 到圆心的距离是半径的一半，反演点到圆心的距离就要达到两倍半径。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

令 <script type="math/tex">M=(m,\frac{m^2}2)</script>。用点积写出 <script type="math/tex">P-M</script> 垂直于切向量 <script type="math/tex">(1,m)</script> 的条件。求出圆心后再决定沿射线放大多少倍。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

垂直条件给出

<script type="math/tex; mode=display">\begin{gathered}\left(\dfrac12-m\right)+m\left(1-\dfrac{m^2}2\right)\\=\dfrac{1-m^3}2=0.\end{gathered}</script>

化简得 <script type="math/tex">m^3=1</script>，所以 <script type="math/tex">M=(1,\frac12)</script>。法线可写成

<script type="math/tex; mode=display">(x,y)=\left(1,\dfrac12\right)+s(-1,1).</script>

这里 <script type="math/tex">s</script> 是直线参数。代入 <script type="math/tex">p=1</script>、<script type="math/tex">q=1</script>，得 <script type="math/tex">\rho=2\sqrt2</script>。圆心位移为 <script type="math/tex">2(-1,1)</script>，因此 <script type="math/tex">A=(-1,\frac52)</script>。

向量 <script type="math/tex">P-A=(\frac32,-\frac32)</script>，其长度平方为 <script type="math/tex">\frac92</script>，小于 <script type="math/tex">\rho^2=8</script>。于是

<script type="math/tex; mode=display">\begin{gathered}\dfrac{\rho^2}{|P-A|^2}=\dfrac{16}9,\\P^{\ast}=A+\dfrac{16}9(P-A),\\P^{\ast}=\left(\dfrac53,-\dfrac16\right).\end{gathered}</script>

沿射线依次经过 <script type="math/tex">A,P,M,P^{\ast}</script>。其中 <script type="math/tex">P</script> 在圆内，<script type="math/tex">P^{\ast}</script> 在圆外。若用关于 <script type="math/tex">M</script> 的等距反射，两段距离的乘积就不满足反演条件。

</details>

### 匀速运动为何还有加速度

用时间 <script type="math/tex">t</script> 描述运动，速度向量为 <script type="math/tex">v\mathbf T</script>。对时间求导，并把方向变化换回弧长，就有

<script type="math/tex; mode=display">\begin{aligned}\mathbf a&=\dfrac{\mathrm dv}{\mathrm dt}\mathbf T+v\dfrac{\mathrm d\mathbf T}{\mathrm dt}\\&=\dfrac{\mathrm dv}{\mathrm dt}\mathbf T+v^2\kappa\mathbf N.\end{aligned}</script>

第一项沿切线改变速率，第二项沿主法线改变运动方向。若 <script type="math/tex">\kappa=0</script>，法向加速度就是零，无需给零向量指定唯一方向。

**练习。** 沿半径为 <script type="math/tex">2</script> 的圆做匀速运动，速率为 <script type="math/tex">3</script>。切向与法向加速度分别是多少？若沿同一圆把速率加倍，哪一项变为原来的四倍？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先用几何形状确定 <script type="math/tex">\kappa</script>，再代入速度。匀速只保证 <script type="math/tex">\frac{\mathrm dv}{\mathrm dt}=0</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

圆的曲率为 <script type="math/tex">\frac12</script>，切向加速度为零。法向加速度大小为 <script type="math/tex">\frac{v^2}R=\frac92</script>，方向指向圆心。改以速率 <script type="math/tex">6</script> 匀速运动时，法向加速度大小为 <script type="math/tex">18</script>，恰好变为四倍。圆的曲率始终为 <script type="math/tex">\frac12</script>。

</details>

[上一篇：函数图像：极值、凹凸与渐近线](/notes/engineering-math-derivative-applications-04/) · [下一篇：导数应用自测：零点、极值与插值误差](/notes/engineering-math-derivative-applications-06/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
