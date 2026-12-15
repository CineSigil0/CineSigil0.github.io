---
title: 极限预备：定义域、根式化简与不等式估计
date: 2026-12-15 10:30:00
description: 从约分后留下的空点出发，练习用共轭、绝对值与不等式控制误差，辨别反函数的定义域。
categories: [工科数学分析]
tags: [极限与连续, 定义域, 有理化, 不等式]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/limit-radical-hole.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 定义域、去心邻域与根式约分

画出直线 <script type="math/tex">y=x+1</script>。如果把函数换成 <script type="math/tex">y=\dfrac{x^2-1}{x-1}</script>，笔尖走到横坐标 <script type="math/tex">1</script> 时，要不要抬一下？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把分母为零的点先圈出来，再把分子写成两个一次因子的积。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

要抬笔。在 <script type="math/tex">x\ne1</script> 时，分子中的 <script type="math/tex">x-1</script> 和分母相消，高度仍是 <script type="math/tex">x+1</script>。可在 <script type="math/tex">x=1</script> 处，原式没有定义，所以图上少了 <script type="math/tex">(1,2)</script>。如果单独规定这里取值 <script type="math/tex">7</script>，就再画一个实心点 <script type="math/tex">(1,7)</script>。附近的高度仍趋近 <script type="math/tex">2</script>，只有把点补在 <script type="math/tex">(1,2)</script> 才连续。

</details>

### 先把允许的输入写下来

数集 <script type="math/tex">\mathbb N,\mathbb Z,\mathbb Q,\mathbb R</script> 依次表示自然数、整数、有理数、实数。自然数是否含零取决于约定，这里数列从第 <script type="math/tex">1</script> 项数起。<script type="math/tex">-2</script> 是整数，<script type="math/tex">\dfrac23</script> 是有理数，<script type="math/tex">\sqrt2</script> 是无理数。

两个不同实数之间总能插入有理数，这叫稠密。试把 <script type="math/tex">\sqrt2</script> 的小数依次截成 <script type="math/tex">1,1.4,1.41,1.414,\ldots</script>。它们都是有理数，单调递增且有上界，在有理数中却找不到极限。在实数中，每个单调有界数列都收敛，这体现了实数的完备性。

| 记号 | 读法 |
| --- | --- |
| <script type="math/tex">x\in(a,b)</script> | 两端都排除 |
| <script type="math/tex">x\in[a,b]</script> | 两端都允许 |
| <script type="math/tex">A\subseteq B</script> | <script type="math/tex">A</script> 的元素全属于 <script type="math/tex">B</script> |
| <script type="math/tex">[-1,2)\cap[0,3]</script> | 公共部分是 <script type="math/tex">[0,2)</script> |

无穷远没有可取到的实数端点，所以写 <script type="math/tex">[0,+\infty)</script>。组合多个式子时，把每条限制取交集。分母不能为零，偶次根号内要非负，对数真数必须为正。对一般实指数 <script type="math/tex">\alpha</script>，通常先在 <script type="math/tex">x\gt 0</script> 上定义 <script type="math/tex">x^\alpha</script>。

同一条对应规则改用字母 <script type="math/tex">t</script>，函数不变。若改了定义域，结论就不同。比如 <script type="math/tex">\dfrac{x^2}{x}</script> 和 <script type="math/tex">x</script> 在非零处取值相同，前者却少了输入 <script type="math/tex">0</script>。可回看[函数的概念](/notes/engineering-math-journey-03-01/)。

### 绝对值量的是哪段距离

取 <script type="math/tex">r\gt 0</script>，把数轴上距离 <script type="math/tex">a</script> 不到 <script type="math/tex">r</script> 的点涂色。

<script type="math/tex; mode=display">|x-a|\lt r\iff a-r\lt x\lt a+r.</script>

再挖掉中心，就得到去心邻域 <script type="math/tex">0\lt |x-a|\lt r</script>。讨论 <script type="math/tex">x\to a</script> 时只检查这些靠近中心的点。<script type="math/tex">x\to a^+</script> 还要求从右边靠近。例如 <script type="math/tex">\dfrac1x</script> 在 <script type="math/tex">0.1,0.01</script> 处分别是 <script type="math/tex">10,100</script>，在 <script type="math/tex">-0.1,-0.01</script> 处分别是 <script type="math/tex">-10,-100</script>。从右侧趋于正无穷，从左侧趋于负无穷，整个过程都不用代入零。

估计距离有两个常用方向。把一段路分成两段，路程不会缩短。反过来，两点到原点的距离之差也不会超过两点间距。

<script type="math/tex; mode=display">|u+v|\le |u|+|v|.</script>

<script type="math/tex; mode=display">\bigl||u|-|v|\bigr|\le|u-v|.</script>

第二式可以从 <script type="math/tex">|u|\le|u-v|+|v|</script> 推出一个方向，再交换 <script type="math/tex">u,v</script> 得到另一个方向。因此若 <script type="math/tex">x_n\to a</script>，则 <script type="math/tex">|x_n|\to|a|</script>，因为取绝对值后的误差至多等于原误差。

### 从分母的零点倒推分子的因子

多项式的平方差、立方差都能提出同一个因子。对正整数 <script type="math/tex">m</script>，沿用这个结构可得一般的幂差公式。

<script type="math/tex; mode=display">a^2-b^2=(a-b)(a+b).</script>

<script type="math/tex; mode=display">a^3-b^3=(a-b)(a^2+ab+b^2).</script>

<script type="math/tex; mode=display">a^m-b^m=(a-b)\sum_{j=0}^{m-1}a^{m-1-j}b^j.</script>

遇到两个根式相减，可以借助平方差。条件是 <script type="math/tex">u,v\ge0</script> 且两者不同时为零。

<script type="math/tex; mode=display">\sqrt u-\sqrt v=\dfrac{u-v}{\sqrt u+\sqrt v}.</script>

看 <script type="math/tex">\dfrac{\sqrt{x+3}-2}{x-1}</script>。原式要求 <script type="math/tex">x\ge-3</script> 且 <script type="math/tex">x\ne1</script>。分子、分母在 <script type="math/tex">1</script> 处同时趋于零。想让分子出现 <script type="math/tex">x-1</script>，只需让 <script type="math/tex">x+3</script> 减去 <script type="math/tex">4</script>。于是乘上共轭式并约分，在原定义域内得到

<script type="math/tex; mode=display">\dfrac{\sqrt{x+3}-2}{x-1}=\dfrac1{\sqrt{x+3}+2}.</script>

![有理化后曲线在横坐标 1 处留有空点](/images/engineering-math/limit-radical-hole.webp)

图中蓝线在 <script type="math/tex">(1,\dfrac14)</script> 处断开。取 <script type="math/tex">x=0.9</script> 和 <script type="math/tex">1.1</script>，左右两式都给出相同的高度。化简后的式子可以用来求出极限 <script type="math/tex">\dfrac14</script>，空点仍属于原题必须保留的限制。

对多项式商 <script type="math/tex">\dfrac{P(x)}{Q(x)}</script>，假设 <script type="math/tex">Q</script> 不恒为零。若 <script type="math/tex">Q(a)\ne0</script>，直接代入即可。若 <script type="math/tex">Q(a)=0</script> 且 <script type="math/tex">P(a)\ne0</script>，商的绝对值会任意大。若两者同时为零，就比较因子 <script type="math/tex">x-a</script> 的次数。分子所含次数至少等于分母所含次数时，才能把分母的这个零因子完全消掉。含参题里，解出共同零点后还要把参数代回做这一步检查。

### 负无穷处，根号外的符号怎么选

当 <script type="math/tex">x\ne0</script> 时，<script type="math/tex">\sqrt{2x^2+3}=|x|\sqrt{2+\frac3{x^2}}</script>。把分子、分母同时除以 <script type="math/tex">|x|</script>，就能看出趋近方向对答案的影响。

<script type="math/tex; mode=display">\dfrac{x+8}{\sqrt{2x^2+3}}=\dfrac{\frac{x}{|x|}+\frac8{|x|}}{\sqrt{2+\frac3{x^2}}}.</script>

分母在两端都趋于 <script type="math/tex">\sqrt2</script>。正半轴上 <script type="math/tex">\dfrac{x}{|x|}=1</script>，负半轴上它等于 <script type="math/tex">-1</script>，所以在正、负无穷远的极限分别是 <script type="math/tex">\dfrac1{\sqrt2}</script> 和 <script type="math/tex">-\dfrac1{\sqrt2}</script>。

## 不等式估计、函数变换与极限练习

### 选一个能控制误差的上界

乘正数保持不等号方向，乘负数要反向。对同号非零数取倒数时，大小顺序反过来。例如 <script type="math/tex">0\lt a\le b</script> 推出 <script type="math/tex">\dfrac1b\le\dfrac1a</script>。由 <script type="math/tex">u^2\lt v^2</script> 能推出的是 <script type="math/tex">|u|\lt |v|</script>，取 <script type="math/tex">u=1,v=-2</script> 就能看出为什么不能直接写 <script type="math/tex">u\lt v</script>。

要证明 <script type="math/tex">\sqrt{n+1}-\sqrt n</script> 趋于零，先用共轭式得到正数，再把分母往小处估计。

<script type="math/tex; mode=display">\begin{gathered}0\lt \sqrt{n+1}-\sqrt n\\ =\dfrac1{\sqrt{n+1}+\sqrt n}.\end{gathered}</script>

分母至少为 <script type="math/tex">2\sqrt n</script>，所以差至多为 <script type="math/tex">\dfrac1{2\sqrt n}</script>。给定 <script type="math/tex">\varepsilon\gt 0</script>，只要 <script type="math/tex">n\gt \dfrac1{4\varepsilon^2}</script>，误差就小于 <script type="math/tex">\varepsilon</script>。证明只需要一个够大的下标。

找下界时也可以把两项相乘。对 <script type="math/tex">u,v\ge0</script> 有 <script type="math/tex">u+v\ge2\sqrt{uv}</script>。当 <script type="math/tex">a\gt 0,x_n\gt 0</script> 时，取 <script type="math/tex">u=x_n,v=\dfrac a{x_n}</script>，便有

<script type="math/tex; mode=display">x_{n+1}=\dfrac12\left(x_n+\dfrac a{x_n}\right)\ge\sqrt a.</script>

### 弧度、三角差与对数变换

弧度等于弧长除以半径。单位圆上圆心角为 <script type="math/tex">x</script> 弧度的扇形面积是 <script type="math/tex">\dfrac x2</script>。用弧度时，<script type="math/tex">\dfrac{\sin x}{x}</script> 在零点的极限为 <script type="math/tex">1</script>。若用度数，换算时还要乘 <script type="math/tex">\dfrac{\pi}{180}</script>。

<script type="math/tex; mode=display">\sin^2x+\cos^2x=1.</script>

<script type="math/tex; mode=display">1-\cos x=2\sin^2\left(\dfrac x2\right).</script>

<script type="math/tex; mode=display">\begin{gathered}\sin u-\sin v\\ =2\cos\dfrac{u+v}2\sin\dfrac{u-v}2.\end{gathered}</script>

由单位圆几何得到 <script type="math/tex">|\sin x|\le|x|</script>。利用上式和 <script type="math/tex">|\cos t|\le1</script>，得 <script type="math/tex">|\sin u-\sin v|\le|u-v|</script>。将余弦写成平移后的正弦，同样有 <script type="math/tex">|\cos x-\cos y|\le|x-y|</script>。这样就能直接用距离证明连续性，无须先求导。

若 <script type="math/tex">a\gt 0</script> 且 <script type="math/tex">a\ne1</script>，有 <script type="math/tex">a^{u+v}=a^ua^v</script>，对 <script type="math/tex">x\gt 0</script> 有 <script type="math/tex">\log_a x=\dfrac{\ln x}{\ln a}</script>。底数 <script type="math/tex">b(x)\gt 0</script> 时，可把 <script type="math/tex">b(x)^{c(x)}</script> 写成 <script type="math/tex">\exp(c(x)\ln b(x))</script>。取对数能拆开乘积，不能随意拆开和。取 <script type="math/tex">u=v=1</script>，<script type="math/tex">\ln(u+v)=\ln2</script>，而 <script type="math/tex">\ln u+\ln v=0</script>。

### 从二项式里挑出有用的项

数列是以正整数为输入的函数。即使没有简洁通项，递推规则也能逐项确定它。用归纳法验证猜想时，既要检查起点，也要证明从当前项到下一项的推理成立。

<script type="math/tex; mode=display">(1+t)^n=\sum_{k=0}^n\binom nk t^k.</script>

当 <script type="math/tex">t\gt 0</script> 时，各项非负，保留其中一项可得下界。令 <script type="math/tex">t=n^{\frac1n}-1</script>，当 <script type="math/tex">n\ge2</script> 时，<script type="math/tex">n=(1+t)^n\ge\binom n2t^2</script>。因此 <script type="math/tex">0\le t\le\sqrt{\dfrac2{n-1}}</script>，从而 <script type="math/tex">n^{\frac1n}\to1</script>。对固定的正数 <script type="math/tex">t</script>，保留第 <script type="math/tex">m+1</script> 次幂项，同样能说明指数增长最终超过任意固定的 <script type="math/tex">m</script> 次多项式。若 <script type="math/tex">t\lt 0</script>，删掉负项反会使和变大。

取整符号 <script type="math/tex">\lfloor x\rfloor</script> 表示不超过 <script type="math/tex">x</script> 的最大整数。例如 <script type="math/tex">\lfloor-2.3\rfloor=-3</script>，所以分数部分 <script type="math/tex">\lbrace x\rbrace=x-\lfloor x\rfloor</script> 在此处是 <script type="math/tex">0.7</script>，始终落在 <script type="math/tex">[0,1)</script>。

### 函数方程里，哪次代入能交换两个未知量

先检查定义域。讨论奇偶性要求定义域关于零对称。讨论周期 <script type="math/tex">T\gt 0</script> 要求平移后仍能在定义域中比较函数值。常函数的所有正数都是周期，狄利克雷函数以任意正有理数为周期，两者都没有最小正周期。

设 <script type="math/tex">x\ne0</script> 且 <script type="math/tex">f(x)+2f(\dfrac1x)=x</script>，求 <script type="math/tex">f(x)</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

变换 <script type="math/tex">x\mapsto\dfrac1x</script> 连做两次就回到原处。先做一次，看两个函数值的位置如何交换。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

新等式为 <script type="math/tex">f(\dfrac1x)+2f(x)=\dfrac1x</script>。把它乘以 <script type="math/tex">2</script> 再减去原式，得到 <script type="math/tex">3f(x)=\dfrac2x-x</script>，即 <script type="math/tex">f(x)=\dfrac13(\dfrac2x-x)</script>。若两个系数都改成 <script type="math/tex">1</script>，两式左边相同，右边却未必相等，必须先检查相容性。

</details>

遇到加法关系，可先代零、相反数或增量。若 <script type="math/tex">f(x+h)-f(x)=f(h)</script>，则 <script type="math/tex">f(0)=0</script>。当 <script type="math/tex">f</script> 在零点连续，右端随 <script type="math/tex">h\to0</script> 趋于零，左端就给出任一点的连续性。

### 参数能否覆盖整条曲线

关系 <script type="math/tex">x^2+y^2=1</script> 在 <script type="math/tex">x=0</script> 对应两个纵坐标，要先选分支才得到单值函数。对半径为 <script type="math/tex">2</script> 的圆，可取 <script type="math/tex">(x,y)=(2\cos t,2\sin t)</script>，让 <script type="math/tex">t</script> 走遍 <script type="math/tex">[0,2\pi)</script>。对双曲线 <script type="math/tex">xy=2</script>，取 <script type="math/tex">(t,\dfrac2t)</script> 时必须允许所有 <script type="math/tex">t\ne0</script>，漏掉负数就漏掉第三象限。

极坐标公式为 <script type="math/tex">x=r\cos\theta,y=r\sin\theta</script>。反求角度时要看象限，单靠 <script type="math/tex">\arctan\dfrac yx</script> 无法区分两个相反方向，且在 <script type="math/tex">x=0</script> 时这个商没有定义。

### 两个根式的差能取到端点吗

严格单调函数在值域上有反函数。例如把正弦限制在 <script type="math/tex">[-\dfrac\pi2,\dfrac\pi2]</script>，就能在 <script type="math/tex">[-1,1]</script> 上定义 <script type="math/tex">\arcsin</script>。下面试着确定这个函数的反函数定义域。

<script type="math/tex; mode=display">y=\sqrt{x^2+x+1}-\sqrt{x^2-x+1}.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

配方后，把两个根式看作 <script type="math/tex">(x,0)</script> 到 <script type="math/tex">(\pm\dfrac12,\dfrac{\sqrt3}2)</script> 的距离。三点能共线吗？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

两定点相距 <script type="math/tex">1</script>，观察点在另一条水平线上，反三角不等式严格成立，故 <script type="math/tex">|y|\lt 1</script>。乘共轭后，分子为 <script type="math/tex">2x</script>，分母为两根式之和，两端极限分别是 <script type="math/tex">-1,1</script>。再令 <script type="math/tex">g(t)=\dfrac t{\sqrt{t^2+\frac34}}</script>，则 <script type="math/tex">g^{\prime}(t)\gt 0</script>，故 <script type="math/tex">y^{\prime}=g(x+\dfrac12)-g(x-\dfrac12)\gt 0</script>。连续性与严格递增性保证 <script type="math/tex">(-1,1)</script> 中每个值恰取一次。解回去时，先记下 <script type="math/tex">x,y</script> 同号，<script type="math/tex">y=0</script> 对应 <script type="math/tex">x=0</script>。两次平方整理得 <script type="math/tex">4x^2(1-y^2)=y^2(4-y^2)</script>，选对符号即得 <script type="math/tex">x=\dfrac y2\sqrt{\dfrac{4-y^2}{1-y^2}}</script>。

</details>

### 练习一　补上空点并估计误差

求 <script type="math/tex">g(x)=\dfrac{\sqrt{1+x}-1}{x}</script> 的定义域、零点附近的极限和连续补值。怎样让误差小于任给的 <script type="math/tex">\varepsilon\gt 0</script>？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先写根号和分母各自的限制。第一次有理化求极限，第二次有理化估计与极限的差。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

定义域为 <script type="math/tex">[-1,+\infty)\setminus\lbrace0\rbrace</script>。在这个范围内，<script type="math/tex">g(x)=\dfrac1{\sqrt{1+x}+1}</script>，极限是 <script type="math/tex">\dfrac12</script>，补 <script type="math/tex">g(0)=\dfrac12</script> 即可连续。通分并再次乘共轭可得

<script type="math/tex; mode=display">\left|g(x)-\dfrac12\right|=\dfrac{|x|}{2(\sqrt{1+x}+1)^2}.</script>

误差至多为 <script type="math/tex">\dfrac{|x|}2</script>。取 <script type="math/tex">\delta=\min(1,2\varepsilon)</script>，当 <script type="math/tex">0\lt |x|\lt \delta</script> 就能满足要求。补零点不会使 <script type="math/tex">x\lt -1</script> 变成合法输入。

</details>

### 练习二　分子里藏着几个因子

求 <script type="math/tex">\lim\limits_{x\to1}\dfrac{\sqrt{2x+7}-3}{x-1}</script>，并说明原式的定义域。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

乘以共轭后，计算 <script type="math/tex">(2x+7)-9</script>，留意 <script type="math/tex">x-1</script> 前面的系数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

原式要求 <script type="math/tex">x\ge-\dfrac72</script> 且 <script type="math/tex">x\ne1</script>。共轭式 <script type="math/tex">\sqrt{2x+7}+3</script> 恒正，分子化为 <script type="math/tex">2(x-1)</script>，约分后得到 <script type="math/tex">\dfrac2{\sqrt{2x+7}+3}</script>。分母趋于 <script type="math/tex">6</script>，故极限为 <script type="math/tex">\dfrac13</script>。在 <script type="math/tex">1</script> 处补这个值就得到连续延拓。

</details>

### 练习三　换个方向再开方

求 <script type="math/tex">\lim\limits_{x\to-\infty}\dfrac{\sqrt{x^2+4}}{2-x}</script>。改成正无穷远会怎样？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

在负半轴上把分子、分母都除以正量 <script type="math/tex">-x</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当 <script type="math/tex">x\lt 0</script> 时，分子是 <script type="math/tex">(-x)\sqrt{1+\frac4{x^2}}</script>，分母是 <script type="math/tex">(-x)(1-\frac2x)</script>。约去 <script type="math/tex">-x</script>，剩下两项都趋于 <script type="math/tex">1</script>，所以商趋于 <script type="math/tex">1</script>。在正半轴上同除以 <script type="math/tex">x</script>，分母趋于 <script type="math/tex">-1</script>，故极限变为 <script type="math/tex">-1</script>。

</details>

[上一篇：奇偶、周期与收敛子列](/notes/engineering-math-journey-07-05/) · [下一篇：数列与函数极限：从误差带读懂定义](/notes/engineering-math-limits-02/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
