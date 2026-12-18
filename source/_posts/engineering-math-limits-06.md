---
title: 等价无穷小：相消与余项估计
date: 2026-12-17 10:31:00
description: 比较正弦与直线的三阶差，判断等价替换的条件，练习处理根式、复合函数、积分与幂指极限中的余项。
categories: [工科数学分析]
tags: [极限与连续, 等价无穷小, 泰勒展开, 余项]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/limit-sine-gap.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 等价无穷小与加减法中的误差

把 <script type="math/tex">\sin x</script> 和 <script type="math/tex">x</script> 画在同一张图上，靠近原点时，几乎看不出两条线的距离。如果直接把 <script type="math/tex">\sin x</script> 换成 <script type="math/tex">x</script>，那么 <script type="math/tex">x-\sin x</script> 就变成了零。右图把这个差单独画出来，为什么还能看见一条曲线？

![左图比较正弦和直线，右图把两者的差与三次函数放在一起](/images/engineering-math/limit-sine-gap.webp)

注意右图的纵轴刻度。曲线画的是 <script type="math/tex">x-\sin x</script>，虚线画的是 <script type="math/tex">\dfrac{x^3}6</script>。两条线在原点附近越靠越近。先用一个不用三角函数的例子，看看减法丢掉了什么。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

取 <script type="math/tex">f(x)=x+x^2</script>、<script type="math/tex">g(x)=x</script>，先在 <script type="math/tex">x=0.1</script> 时计算比值和差，再把差除以 <script type="math/tex">x^2</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

比值为 <script type="math/tex">1.1</script>，差为 <script type="math/tex">0.01</script>。一般地，非零时 <script type="math/tex">\dfrac{f(x)}{g(x)}=1+x\to1</script>，但 <script type="math/tex">\dfrac{f(x)-g(x)}{x^2}=1</script>。若提前把 <script type="math/tex">f</script> 换成 <script type="math/tex">g</script>，这个答案就会被改成零。

</details>

### 先确定比较的尺度

以下比较都在同一趋近过程中进行。设 <script type="math/tex">\alpha,\beta\to0</script>，且所写比值的分母在相应去心范围内非零。

| 记号 | 怎样检查 |
| --- | --- |
| <script type="math/tex">\beta=O(\alpha)</script> | <script type="math/tex">\dfrac\beta\alpha</script> 的绝对值有界 |
| <script type="math/tex">\beta=o(\alpha)</script> | <script type="math/tex">\dfrac\beta\alpha\to0</script> |
| 同阶无穷小 | <script type="math/tex">\dfrac\beta\alpha\to c</script>，<script type="math/tex">c</script> 有限且非零 |
| <script type="math/tex">\alpha\sim\beta</script> | <script type="math/tex">\dfrac\alpha\beta\to1</script> |

例如当 <script type="math/tex">x\to0</script>，<script type="math/tex">2x^2=O(x^2)</script>，<script type="math/tex">x^2=o(x)</script>，而 <script type="math/tex">x+x^2\sim x</script>。若 <script type="math/tex">\alpha\sim\beta</script>，从比值中减去 <script type="math/tex">1</script>，立刻得到

<script type="math/tex; mode=display">\alpha\sim\beta\iff\alpha-\beta=o(\beta).</script>

这句话说明了等价所控制的精度。误差相对 <script type="math/tex">\beta</script> 可以忽略，换成更小的分母就需要重新检查。比值为一、取倒数和两个比值相乘，分别给出等价关系的自反性、对称性和传递性。

### 零点附近常用的等价式

以下取 <script type="math/tex">x\to0</script>，角度使用弧度，反三角函数取主值。相关基本极限可查看[单位圆与自然常数的推导](/notes/engineering-math-limits-05/)。

| 原式 | 等价量 |
| --- | --- |
| <script type="math/tex">\sin x</script>、<script type="math/tex">\tan x</script> | <script type="math/tex">x</script> |
| <script type="math/tex">\arcsin x</script>、<script type="math/tex">\arctan x</script> | <script type="math/tex">x</script> |
| <script type="math/tex">\ln(1+x)</script>、<script type="math/tex">e^x-1</script> | <script type="math/tex">x</script> |
| <script type="math/tex">1-\cos x</script> | <script type="math/tex">\dfrac{x^2}2</script> |
| <script type="math/tex">(1+x)^\mu-1</script> | <script type="math/tex">\mu x</script> |
| <script type="math/tex">\log_a(1+x)</script> | <script type="math/tex">\dfrac x{\ln a}</script> |
| <script type="math/tex">a^x-1</script> | <script type="math/tex">x\ln a</script> |

幂指数 <script type="math/tex">\mu</script> 是固定非零常数。若 <script type="math/tex">\mu=0</script>，两边恒为零，比值无定义。底数 <script type="math/tex">a</script> 满足 <script type="math/tex">a\gt 0</script> 且 <script type="math/tex">a\ne1</script>。对数真数要为正。更换底数时，用 <script type="math/tex">\log_a(1+x)=\dfrac{\ln(1+x)}{\ln a}</script> 和 <script type="math/tex">a^x=e^{x\ln a}</script>，就能找回表里的系数。

只用基本极限，怎样确定余弦差里的 <script type="math/tex">\dfrac12</script>？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先用半角公式消除减法，再把分母也写成半角的平方。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当 <script type="math/tex">x\ne0</script> 时，<script type="math/tex">\dfrac{1-\cos x}{x^2}=\dfrac12(\dfrac{\sin(\frac x2)}{\frac x2})^2</script>。括号里的比值趋于 <script type="math/tex">1</script>，所以极限是 <script type="math/tex">\dfrac12</script>。

</details>

### 把每一次替换写成一个比值

若 <script type="math/tex">\alpha\sim\hat\alpha</script>、<script type="math/tex">\beta\sim\hat\beta</script>，在各分母有意义时可写成

<script type="math/tex; mode=display">\dfrac\beta\alpha=\dfrac\beta{\hat\beta}\cdot\dfrac{\hat\beta}{\hat\alpha}\cdot\dfrac{\hat\alpha}\alpha.</script>

左右两个额外因子趋于 <script type="math/tex">1</script>。只要中间的商有极限，乘回这两个因子不会改变结果。遇到有方向的无穷极限也一样，因为这两个因子最终为正。乘积的证明只需把两个比值直接相乘。

加减法要另外检查**替换产生的总误差与最后保留下来的量相比有多大**。例如 <script type="math/tex">x+\sin x=2x+o(x)</script>，误差相对 <script type="math/tex">2x</script> 仍可忽略。换成 <script type="math/tex">x-\sin x</script>，一次项全部抵消，剩下的恰好就是原来舍去的误差。

![同一个正弦差分别除以一次幂和三次幂，趋向不同的数](/images/engineering-math/limit-gap-scale.webp)

这幅图把减法顺序换成了 <script type="math/tex">\sin x-x</script>。左边除以 <script type="math/tex">x</script> 得到零极限。右边除以 <script type="math/tex">x^3</script>，极限是 <script type="math/tex">-\dfrac16</script>，与开头图中的符号相反。要得到右图的数值，可用零点处的展开 <script type="math/tex">\sin x=x-\dfrac{x^3}6+o(x^3)</script>。只写到 <script type="math/tex">o(x)</script> 无法判断三次项的系数。

### 练习一　不用洛必达法则保住三阶差

求 <script type="math/tex">\lim\limits_{x\to0}\dfrac{\sin x-\tan x}{x^3}</script>。能否把分子两项分别换成 <script type="math/tex">x</script>？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先把正切写成正弦除以余弦，再提取公因子。注意余弦差的方向。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

两项直接替换会得到零，丢掉真正的主项。先用恒等式

<script type="math/tex; mode=display">\begin{gathered}\sin x-\tan x\\ =-\dfrac{\sin x(1-\cos x)}{\cos x}.\end{gathered}</script>

再分别用 <script type="math/tex">\dfrac{\sin x}x\to1</script>、<script type="math/tex">\dfrac{1-\cos x}{x^2}\to\dfrac12</script> 和 <script type="math/tex">\cos x\to1</script>，得到分子等价于 <script type="math/tex">-\dfrac{x^3}2</script>，所求极限是 <script type="math/tex">-\dfrac12</script>。

</details>

### 练习二　两次有理化留下二次项

不用泰勒展开，求 <script type="math/tex">\lim\limits_{x\to0}\dfrac{\sqrt{1+x}-1-\frac x2}{x^2}</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

记 <script type="math/tex">s=\sqrt{1+x}</script>。先把 <script type="math/tex">s-1</script> 写成 <script type="math/tex">\dfrac x{s+1}</script>，再观察通分后有没有出现同一个差。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

分子等于 <script type="math/tex">\dfrac{x(1-s)}{2(s+1)}</script>。再次有理化，得到 <script type="math/tex">-\dfrac{x^2}{2(s+1)^2}</script>。约掉 <script type="math/tex">x^2</script> 后令 <script type="math/tex">s\to1</script>，得 <script type="math/tex">-\dfrac18</script>。

</details>

### 练习三　有加号时怎样验证等价

判断 <script type="math/tex">2x+\sin x</script> 与 <script type="math/tex">3x</script> 是否等价，再说明 <script type="math/tex">x-\sin x</script> 能否用相同方法处理。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先找替换后的候选主项。它能作为比值中的分母吗？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

<script type="math/tex">\dfrac{2x+\sin x}{3x}=\dfrac23+\dfrac13\dfrac{\sin x}x\to1</script>，因此等价。第二式替换后得到恒为零的式子，无法作为比较尺度。保留三次项才得到 <script type="math/tex">x-\sin x\sim\dfrac{x^3}6</script>。

</details>

### 根式的差由里面的差决定

若 <script type="math/tex">u,v\to0</script>，两个根号在足够小的邻域都有意义。乘上共轭可得

<script type="math/tex; mode=display">\begin{gathered}\sqrt{1+u}-\sqrt{1+v}\\ =\dfrac{u-v}{\sqrt{1+u}+\sqrt{1+v}}.\end{gathered}</script>

分母趋于 <script type="math/tex">2</script>。例如 <script type="math/tex">u=x\cos x</script>、<script type="math/tex">v=\sin x</script>，用零点处的泰勒展开，<script type="math/tex">u-v=-\dfrac{x^3}3+O(x^5)</script>，于是根式差除以 <script type="math/tex">x^3</script> 的极限为 <script type="math/tex">-\dfrac16</script>。若内层差反复为零，保留上面的恒等式就能避免直接除以 <script type="math/tex">u-v</script>。

再看偶函数 <script type="math/tex">S=\sqrt{1+x}+\sqrt{1-x}</script>。两个根式的一次项必然抵消。先把和整体平方，得到 <script type="math/tex">S^2=2+2\sqrt{1-x^2}</script>，再有理化一次。

<script type="math/tex; mode=display">\begin{gathered}S-2=\dfrac{S^2-4}{S+2}\\ =\dfrac{-2x^2}{(S+2)(1+\sqrt{1-x^2})}.\end{gathered}</script>

所以 <script type="math/tex">\dfrac{S-2}{x^2}\to-\dfrac14</script>。若换成无穷远处的 <script type="math/tex">\sqrt{x^2+x+1}-\sqrt{x^2-x+1}</script>，共轭变换给出分子 <script type="math/tex">2x</script>，分母两项各提出 <script type="math/tex">|x|</script>，正、负无穷远的极限分别是 <script type="math/tex">1</script> 和 <script type="math/tex">-1</script>。

### 真数的比趋于一，对数的比呢

若 <script type="math/tex">u,v\gt 0</script> 且 <script type="math/tex">\dfrac uv\to1</script>，由连续性得到 <script type="math/tex">\ln u-\ln v=\ln(\dfrac uv)\to0</script>。要求对数的比，还要把这个差与 <script type="math/tex">\ln v</script> 比较。

例如 <script type="math/tex">u=e^{2x}</script>、<script type="math/tex">v=e^x</script>，当 <script type="math/tex">x\to0</script> 时，真数的比趋于 <script type="math/tex">1</script>，但非零处 <script type="math/tex">\dfrac{\ln u}{\ln v}=2</script>，因为分母 <script type="math/tex">\ln v=x</script> 也趋于零。

若 <script type="math/tex">x\to0^+</script> 且 <script type="math/tex">\dfrac{u(x)}x\to c\gt 0</script>，则

<script type="math/tex; mode=display">\ln u(x)=\ln x+\ln c+o(1).</script>

此时 <script type="math/tex">\ln x\to-\infty</script>，有界的差除以 <script type="math/tex">\ln x</script> 才会消失。例如两个真数分别与 <script type="math/tex">x</script>、<script type="math/tex">\sqrt2\thinspace x</script> 等价时，它们的对数分别除以 <script type="math/tex">\ln x</script> 都趋于 <script type="math/tex">1</script>，所以两个对数之比也趋于 <script type="math/tex">1</script>。

## 从分母倒推展开阶数与余项精度

若 <script type="math/tex">f(x)=cx^k+o(x^k)</script>，其中 <script type="math/tex">c\ne0</script>，就称 <script type="math/tex">cx^k</script> 为这里的幂函数型主部。例如 <script type="math/tex">(1+x)^2-1-2x=x^2</script>，常数项和一次项都已经消掉。

下面用到的泰勒展开均以零为中心，除非另外指定。使用前要确认函数在展开点附近有相应阶数的导数。对一般函数还需交代余项，尤其在相减、积分和变动项数的求和里。

### 从最低次开始确定参数

当 <script type="math/tex">x\to0</script>，要让 <script type="math/tex">\dfrac{e^x-a-bx}{x^2}</script> 有有限极限，先消去常数项 <script type="math/tex">1-a</script>，再消去一次项 <script type="math/tex">(1-b)x</script>。于是 <script type="math/tex">a=b=1</script>，剩下的二次项给出极限 <script type="math/tex">\dfrac12</script>。若分母的最低次系数也含参数，要先分出系数为零的情形。

无穷远处求斜渐近线用的也是同一顺序。先求 <script type="math/tex">k=\lim\dfrac{f(x)}x</script>，后求 <script type="math/tex">f(x)-kx</script> 的极限作为截距。正无穷远和负无穷远要分开算。

### 四阶乘积要把每个因子写到几阶

当两个因子均从一次项开始，算到四次只需要每个因子保留到三次。一次乘三次、二次乘二次、三次乘一次都能贡献四次项。例如

<script type="math/tex; mode=display">e^x-1=x+\dfrac{x^2}2+\dfrac{x^3}6+o(x^3).</script>

平方后，四次项的系数为 <script type="math/tex">\dfrac16+\dfrac14+\dfrac16=\dfrac7{12}</script>。若函数由方程给出，可以先对方程逐次求导，计算各阶导数在展开点的值，再写展开式。

### 两个发散量相减，先看能否共用一个通式

令 <script type="math/tex">t=x-1</script>，固定 <script type="math/tex">p\ne0</script>。当 <script type="math/tex">x\gt 0</script> 且靠近 <script type="math/tex">1</script> 时，展开 <script type="math/tex">(1+t)^p</script> 到二次，分母提出 <script type="math/tex">-pt</script>，得到

<script type="math/tex; mode=display">\begin{gathered}\dfrac p{1-x^p}=-\dfrac1t\left(1-\dfrac{p-1}2t+o(t)\right)\\ =-\dfrac1t+\dfrac{p-1}2+o(1).\end{gathered}</script>

分别令 <script type="math/tex">p=m</script> 和 <script type="math/tex">p=n</script> 再相减，公共的发散项抵消，极限为 <script type="math/tex">\dfrac{m-n}2</script>。若一个分式减 <script type="math/tex">\dfrac1x</script>，也可以先提取 <script type="math/tex">\dfrac1x</script>，再看括号里的一次项。

遇到三角函数时，先通分有时更直接。求 <script type="math/tex">\dfrac1{\sin^2x}-\dfrac{\cos^2x}{x^2}</script> 在零点的极限，通分后的分子为 <script type="math/tex">x^2-\dfrac14\sin^2(2x)</script>。把它拆成平方差，两个因子分别等价于 <script type="math/tex">\dfrac23x^3</script> 和 <script type="math/tex">2x</script>。分母等价于 <script type="math/tex">x^4</script>，所以极限为 <script type="math/tex">\dfrac43</script>。

### 复合函数中，先确定最里面的角

取 <script type="math/tex">u=1-\cos2x</script>，则 <script type="math/tex">u\sim2x^2</script>。外层再用一次 <script type="math/tex">1-\cos u\sim\dfrac{u^2}2</script>，得到 <script type="math/tex">1-\cos(1-\cos2x)\sim2x^4</script>。次数变为四次，系数里的平方也要保留。

余弦连乘时，补一个 <script type="math/tex">\sin x</script> 再连续使用倍角公式。对固定正整数 <script type="math/tex">m</script>，

<script type="math/tex; mode=display">\begin{gathered}\sin x\prod_{j=0}^{m-1}\cos(2^jx)\\ =\dfrac{\sin(2^mx)}{2^m}.\end{gathered}</script>

除回 <script type="math/tex">\sin x</script> 前检查它的零点。若有反三角函数，还应核对角是否落在相应的主值区间。内层若能反复碰到中心，可回看[复合函数的去心条件](/notes/engineering-math-limits-04/)。

### 重复复合与乘方的区别

设 <script type="math/tex">h(x)=x+cx^3+o(x^3)</script>。因为 <script type="math/tex">h(x)^3=x^3+o(x^3)</script>，代入第二层时，又多出一份三次项。因此 <script type="math/tex">h(h(x))=x+2cx^3+o(x^3)</script>。由归纳法可知，固定复合 <script type="math/tex">m</script> 次，三次系数变为 <script type="math/tex">mc</script>。直接平方则是 <script type="math/tex">h(x)^2=x^2+2cx^4+o(x^4)</script>。

例如 <script type="math/tex">h(x)=\ln(x+\sqrt{1+x^2})</script>，求导得 <script type="math/tex">h^{\prime}(x)=\dfrac1{\sqrt{1+x^2}}</script>。用 <script type="math/tex">1-\dfrac{x^2}2+o(x^2)</script> 表示这个导数，结合 <script type="math/tex">h(0)=0</script> 积分，得到 <script type="math/tex">c=-\dfrac16</script>。

若原展开的余项是 <script type="math/tex">O(x^5)</script>，固定复合 <script type="math/tex">p</script> 次后仍可保留这个精度。正切的三次系数为 <script type="math/tex">\dfrac13</script>，正弦为 <script type="math/tex">-\dfrac16</script>，所以分别复合 <script type="math/tex">p</script> 次后相减，三次系数是 <script type="math/tex">\dfrac p2</script>。当层数本身趋于无穷时，各层的误差可能积累，不能直接套用固定次数的结论。

### 练习　正弦反复迭代的速度

设 <script type="math/tex">0\lt u_0\lt 1</script>，<script type="math/tex">u_{j+1}=\sin u_j</script>。求 <script type="math/tex">\lim\limits_{n\to\infty}\sqrt n\thinspace u_n</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先用单调有界证明 <script type="math/tex">u_j\to0</script>。每一步减少的量约为 <script type="math/tex">\dfrac16u_j^3</script>，试着比较相邻两项的平方倒数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

因 <script type="math/tex">0\lt \sin u_j\lt u_j</script>，数列递减且有下界。极限满足 <script type="math/tex">L=\sin L</script>，在 <script type="math/tex">[0,1]</script> 内只有 <script type="math/tex">L=0</script>。现在计算

<script type="math/tex; mode=display">\begin{gathered}\dfrac1{u_{j+1}^2}-\dfrac1{u_j^2}\\ =\dfrac{(u_j-\sin u_j)(u_j+\sin u_j)}{u_j^2\sin^2u_j}.\end{gathered}</script>

分子等价于 <script type="math/tex">\dfrac13u_j^4</script>，分母等价于 <script type="math/tex">u_j^4</script>。把前 <script type="math/tex">n</script> 个增量取算术平均，左边中间项全部抵消，得到 <script type="math/tex">\dfrac1{nu_n^2}-\dfrac1{nu_0^2}\to\dfrac13</script>。由于各项为正，最终 <script type="math/tex">\sqrt n\thinspace u_n\to\sqrt3</script>。

</details>

### 积分的上限也会改变阶数

若 <script type="math/tex">r(t)=o(t^2)</script>，给任意 <script type="math/tex">\varepsilon\gt 0</script>，在零点附近有 <script type="math/tex">|r(t)|\le\varepsilon t^2</script>，所以积分的绝对值不超过 <script type="math/tex">\dfrac\varepsilon3|x|^3</script>。这就说明 <script type="math/tex">\int_0^x r(t)\thinspace dt=o(x^3)</script>。

考虑 <script type="math/tex">x^2-\int_0^{x^2}\cos(t^2)\thinspace dt</script>。把第一项也写成同一区间上的积分，得到

<script type="math/tex; mode=display">\int_0^{x^2}(1-\cos(t^2))\thinspace dt.</script>

被积函数的主部是 <script type="math/tex">\dfrac{t^4}2</script>。积分后得到五次幂，再代入上限 <script type="math/tex">x^2</script>，结果就与 <script type="math/tex">\dfrac{x^{10}}{10}</script> 等价。余项用同样的积分估计可知为 <script type="math/tex">o(x^{10})</script>。

若 <script type="math/tex">x</script> 同时出现在上限和被积式里，例如

<script type="math/tex; mode=display">\dfrac{\int_0^x[e^{(x-t)^2}-1]\sin t\thinspace dt}{x\tan^3x},</script>

令 <script type="math/tex">t=xu</script>。指数差、正弦和微分分别贡献两个、一个、一个 <script type="math/tex">x</script> 因子。分母与 <script type="math/tex">x^4</script> 等价。因为 <script type="math/tex">u</script> 和 <script type="math/tex">1-u</script> 都在 <script type="math/tex">[0,1]</script> 内，指数差和正弦的展开误差可以在整个区间统一控制。约去四次幂后，极限为 <script type="math/tex">\int_0^1u(1-u)^2\thinspace du=\dfrac1{12}</script>。

### 练习　每个余项都很小，为什么还会剩下三分之一

取 <script type="math/tex">t_k=\dfrac k{n^2}</script>，其中 <script type="math/tex">1\le k\le n</script>。若 <script type="math/tex">r(t)=o(t)</script>，证明 <script type="math/tex">\sum_{k=1}^n r(t_k)\to0</script>。若在和的外面再乘 <script type="math/tex">n</script>，还能保证趋于零吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

最大输入是 <script type="math/tex">\dfrac1n</script>，所以足够大的 <script type="math/tex">n</script> 能让整排输入同时落入估计范围。分别计算一次和与平方和。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由等差数列与平方和公式，

<script type="math/tex; mode=display">\sum_{k=1}^n t_k=\dfrac{n+1}{2n},</script>

<script type="math/tex; mode=display">n\sum_{k=1}^n t_k^2=\dfrac{(n+1)(2n+1)}{6n^2}.</script>

任给 <script type="math/tex">\varepsilon\gt 0</script>，充分大的 <script type="math/tex">n</script> 使每个 <script type="math/tex">|r(t_k)|\le\varepsilon t_k</script>。第一式有界，故原和趋于零。若再乘 <script type="math/tex">n</script>，取 <script type="math/tex">r(t)=t^2</script>，第二式就给出了极限 <script type="math/tex">\dfrac13</script>。若加强到 <script type="math/tex">r(t)=o(t^2)</script>，用相同方法与第二式比较，放大后的和才又能保证趋于零。

</details>

### 进阶练习　消去二次项再取幂指极限

若下式在 <script type="math/tex">x\to0</script> 时有正的有限极限，求常数 <script type="math/tex">a</script> 和极限值。

<script type="math/tex; mode=display">(e^x-x-ax^2)^{\frac1{x^3}}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

底数在零点附近为正。取对数后，分母是三次幂。检查分子里是否还有低于三次的项。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

底数展开为 <script type="math/tex">1+(\dfrac12-a)x^2+\dfrac{x^3}6+O(x^4)</script>。取对数时，偏差的平方至少为四阶，因此对数除以 <script type="math/tex">x^3</script> 后得到 <script type="math/tex">\dfrac{\frac12-a}x+\dfrac16+O(x)</script>。有限极限迫使 <script type="math/tex">a=\dfrac12</script>。还原指数得 <script type="math/tex">e^{\frac16}</script>。

</details>

### 进阶练习　两个参数和下一阶误差

设 <script type="math/tex">u(x)=1+ax+bx^2+x^3</script>，<script type="math/tex">H(x)=[u(x)e^{-x}]^{\frac1{x^3}}</script>。若 <script type="math/tex">H(x)\to L</script> 且 <script type="math/tex">0\lt L\lt +\infty</script>，求 <script type="math/tex">a,b,L</script>，再求 <script type="math/tex">\lim\limits_{x\to0}\dfrac{\ln H(x)-\ln L}x</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先看 <script type="math/tex">\ln H(x)=\dfrac{\ln u(x)-x}{x^3}</script>。为求第二问，展开到四次。把 <script type="math/tex">u(x)</script> 与 <script type="math/tex">e^x</script> 直接相减可以少做一些乘法。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

一次、二次系数分别为 <script type="math/tex">a-1</script> 与 <script type="math/tex">b-\dfrac{a^2}2</script>，必须同时为零，因此 <script type="math/tex">a=1</script>、<script type="math/tex">b=\dfrac12</script>。此时

<script type="math/tex; mode=display">\begin{gathered}u(x)-e^x\\ =\dfrac56x^3-\dfrac1{24}x^4+O(x^5).\end{gathered}</script>

再乘 <script type="math/tex">e^{-x}=1-x+O(x^2)</script>，得到 <script type="math/tex">u(x)e^{-x}-1</script> 的三次系数为 <script type="math/tex">\dfrac56</script>，四次系数为 <script type="math/tex">-\dfrac1{24}-\dfrac56=-\dfrac78</script>。取对数时偏差平方已是六阶，不影响上述两项。故 <script type="math/tex">\ln H(x)=\dfrac56-\dfrac78x+O(x^2)</script>，所以 <script type="math/tex">L=e^{\frac56}</script>，第二问为 <script type="math/tex">-\dfrac78</script>。

</details>

### 进阶练习　幂的极限能反推出多小的底数差

设 <script type="math/tex">f(x),g(x)</script> 在零点的去心邻域里均为正且都趋于 <script type="math/tex">1</script>。证明

<script type="math/tex; mode=display">\left(\dfrac{f(x)}{g(x)}\right)^{\frac1{x^2}}\to1</script>

当且仅当 <script type="math/tex">f(x)-g(x)=o(x^2)</script>。若仅有 <script type="math/tex">f(x)-g(x)=O(x^2)</script>，分别举出极限存在且不为 <script type="math/tex">1</script>、极限不存在的例子。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

对两个正数之间的对数函数用中值定理，检查中间点趋于什么。反例中可以把 <script type="math/tex">g</script> 固定为 <script type="math/tex">1</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由对数与指数的连续性，原极限等价于 <script type="math/tex">\dfrac{\ln f-\ln g}{x^2}\to0</script>。中值定理给出 <script type="math/tex">\ln f-\ln g=\dfrac{f-g}{\xi(x)}</script>，其中 <script type="math/tex">\xi(x)</script> 在两真数之间。若两者相等，直接取 <script type="math/tex">\xi(x)=f(x)</script>。于是 <script type="math/tex">\xi(x)\to1</script>，原条件等价于 <script type="math/tex">\dfrac{f-g}{x^2}\to0</script>。

取 <script type="math/tex">g(x)=1</script>、<script type="math/tex">f(x)=e^{x^2}</script>，底数差为 <script type="math/tex">O(x^2)</script>，原幂恒等于 <script type="math/tex">e</script>。再取 <script type="math/tex">f(x)=e^{x^2\sin(\frac1x)}</script>，仍有 <script type="math/tex">f(x)-1=O(x^2)</script>，但原幂为 <script type="math/tex">e^{\sin(\frac1x)}</script>，沿正弦分别为 <script type="math/tex">1</script> 和 <script type="math/tex">-1</script> 的两列输入得到不同极限。

</details>

[上一篇：夹挤准则与两个重要极限](/notes/engineering-math-limits-05/) · [下一篇：连续与间断：零点、最值和不动点的存在性](/notes/engineering-math-limits-07/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
