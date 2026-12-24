---
title: 泰勒公式：展开阶数与余项估计
date: 2026-12-24 13:50:00
description: 从正弦曲线与多项式的误差看展开到几阶，再用两种余项证明极限、估算误差、判断曲线位置。
categories: [工科数学分析]
tags: [导数的应用, 泰勒公式, 余项估计]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/taylor-sine.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

用 <script type="math/tex">x</script> 代替 <script type="math/tex">\sin x</script>，在原点附近画出的两条线几乎重合。可要是先减去 <script type="math/tex">x</script>，再除以 <script type="math/tex">x^3</script>，这点看起来很小的误差就决定了整个答案。

![正弦函数的一次与三次多项式近似对比](/images/engineering-math/taylor-sine.webp)

*图 1　看 <script type="math/tex">x=1</script> 附近。左图的直线已经明显高于蓝线，右图补上三次项后，虚线贴近了正弦曲线。*

## 怎样选择展开阶数与余项

### 相减以后，哪一项还在

分别计算下面两个极限。第二个分子只比第一个多了一项。

<script type="math/tex; mode=display">\begin{gathered}\lim_{x\to0}\dfrac{\sin x-x}{x^3},\\[6pt]\lim_{x\to0}\dfrac{\sin x-x+\frac{x^3}6}{x^5}.\end{gathered}</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先把分子中一定会抵消的项划掉，再看分母会把余下的误差放大多少倍。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一题只需 <script type="math/tex">\sin x=x-\frac{x^3}6+o(x^3)</script>。相减后除以 <script type="math/tex">x^3</script>，余项趋于零，极限为 <script type="math/tex">-\frac16</script>。

第二题连三次项也会消失。改写成

<script type="math/tex; mode=display">\begin{aligned}\sin x&=x-\dfrac{x^3}6\\&\quad+\dfrac{x^5}{120}+o(x^5).\end{aligned}</script>

剩下的五次项决定极限，结果为 <script type="math/tex">\frac1{120}</script>。若只保留 <script type="math/tex">o(x^3)</script>，除以 <script type="math/tex">x^5</script> 后就无法判断它的大小。

</details>

### 系数为什么要除以阶乘

把展开中心记为 <script type="math/tex">x_0</script>，设 <script type="math/tex">P_n(x)=\sum_{k=0}^n a_k(x-x_0)^k</script>。我们希望它在中心的函数值和前 <script type="math/tex">n</script> 阶导数都与 <script type="math/tex">f</script> 相同。

对多项式求 <script type="math/tex">k</script> 阶导，再代入 <script type="math/tex">x_0</script>。次数小于 <script type="math/tex">k</script> 的项已经被求成零，次数大于 <script type="math/tex">k</script> 的项还含有 <script type="math/tex">x-x_0</script>。只剩第 <script type="math/tex">k</script> 项给出 <script type="math/tex">k!a_k</script>。因此

<script type="math/tex; mode=display">\begin{gathered}P_n(x)\\=\sum_{k=0}^n\dfrac{f^{(k)}(x_0)}{k!}(x-x_0)^k.\end{gathered}</script>

这里 <script type="math/tex">f^{(0)}=f</script>。中心取零时，得到麦克劳林多项式。把真实值与多项式的差记为 <script type="math/tex">R_n(x)=f(x)-P_n(x)</script>，这就是余项。

例如取 <script type="math/tex">f(x)=x^3</script>，以 <script type="math/tex">a=1</script> 为中心，令 <script type="math/tex">x=1+h</script>。把 <script type="math/tex">(1+h)^3</script> 乘开，可直接核对每次近似少算了多少。

| 保留的项 | <script type="math/tex">h=0.1</script> 时的值 | 余项 |
| --- | --- | --- |
| <script type="math/tex">1+3h</script> | <script type="math/tex">1.3</script> | <script type="math/tex">0.031</script> |
| 再加 <script type="math/tex">3h^2</script> | <script type="math/tex">1.33</script> | <script type="math/tex">0.001</script> |
| 再加 <script type="math/tex">h^3</script> | <script type="math/tex">1.331</script> | <script type="math/tex">0</script> |

第二行留下 <script type="math/tex">h^3</script>，它除以 <script type="math/tex">h^2</script> 后趋于零，所以可以写为 <script type="math/tex">o(h^2)</script>。这个记号描述的是 <script type="math/tex">h\to0</script> 时的相对大小。

### 皮亚诺余项，证明误差比指定幂次小

若 <script type="math/tex">f</script> 在 <script type="math/tex">x_0</script> 处按通常的递归定义有 <script type="math/tex">n</script> 阶导数，令 <script type="math/tex">h=x-x_0</script>，则

<script type="math/tex; mode=display">R_n(x_0+h)=o(h^n).</script>

当 <script type="math/tex">n=1</script> 时，这正是可导函数的线性近似。更高阶的结论可以用[柯西中值定理](/notes/engineering-math-derivative-applications-01/)证明。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把中心平移到零。让误差函数与 <script type="math/tex">t^n</script> 一起使用中值定理，观察求导后阶数怎样变化。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

记 <script type="math/tex">R=f-P_n</script>，此时 <script type="math/tex">R^{(j)}(0)=0</script> 对 <script type="math/tex">0\le j\le n</script> 都成立。起步时 <script type="math/tex">\frac{R(h)}h\to R^{\prime}(0)=0</script>。

假定低一阶结论已成立。把它用于 <script type="math/tex">R^{\prime}</script>，由于对应系数全为零，有 <script type="math/tex">R^{\prime}(t)=o(t^{n-1})</script>。

对 <script type="math/tex">R(t)</script> 和 <script type="math/tex">t^n</script> 在零与 <script type="math/tex">h</script> 之间用柯西中值定理，存在严格介于两端的 <script type="math/tex">\xi_h</script>，使

<script type="math/tex; mode=display">\dfrac{R(h)}{h^n}=\dfrac{R^{\prime}(\xi_h)}{n\xi_h^{n-1}}\to0.</script>

这里 <script type="math/tex">\xi_h\ne0</script>，且 <script type="math/tex">|\xi_h|\le|h|</script>。低阶导数在所需邻域存在，足以做归纳。无需额外假设第 <script type="math/tex">n</script> 阶导数在整个邻域连续。

</details>

**系数为什么唯一？** 假设两个次数至多为 <script type="math/tex">n</script> 的多项式相差 <script type="math/tex">o(h^n)</script>，且差中最低非零项是 <script type="math/tex">c_jh^j</script>。除以 <script type="math/tex">h^j</script> 后，一边趋向 <script type="math/tex">c_j\ne0</script>，另一边趋向零，矛盾。

**能直接对余项求导吗？** 取 <script type="math/tex">r(h)=h^3\sin\frac1{h^2}</script>，在零点补零。虽然 <script type="math/tex">r(h)=o(h^2)</script>，但当 <script type="math/tex">h\ne0</script> 时，

<script type="math/tex; mode=display">r^{\prime}(h)=3h^2\sin\dfrac1{h^2}-2\cos\dfrac1{h^2}.</script>

第二项持续振荡，连趋于零都做不到。归纳证明中对 <script type="math/tex">R^{\prime}</script> 单独应用低阶定理，这一步不能换成直接对小量记号求导。

### 拉格朗日余项，给误差一个可算的界

固定 <script type="math/tex">x\ne a</script>，以 <script type="math/tex">a</script> 为展开中心。设 <script type="math/tex">f</script> 在连接 <script type="math/tex">a</script> 和 <script type="math/tex">x</script> 的闭区间上有连续到 <script type="math/tex">n</script> 阶的导数，在内部有 <script type="math/tex">n+1</script> 阶导数。则存在两点之间的 <script type="math/tex">\xi</script>，满足

<script type="math/tex; mode=display">R_n(x)=\dfrac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}.</script>

为什么展开中有这么多项，最后只出现一个 <script type="math/tex">\xi</script>？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

固定要求误差的点 <script type="math/tex">x</script>，用另一个字母 <script type="math/tex">t</script> 作变量。加一个待定系数，让辅助函数在 <script type="math/tex">x</script> 处也为零。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">K=\frac{f(x)-P_n(x)}{(x-a)^{n+1}}</script>，构造

<script type="math/tex; mode=display">\begin{aligned}H(t)&=f(t)-P_n(t)\\&\quad-K(t-a)^{n+1}.\end{aligned}</script>

系数匹配保证 <script type="math/tex">H(a)</script> 及前 <script type="math/tex">n</script> 阶导数在 <script type="math/tex">a</script> 处都为零。选定的 <script type="math/tex">K</script> 又保证 <script type="math/tex">H(x)=0</script>。

第一轮罗尔给出 <script type="math/tex">H^{\prime}(c_1)=0</script>。下一轮只看 <script type="math/tex">a</script> 与 <script type="math/tex">c_1</script> 之间的 <script type="math/tex">H^{\prime}</script>，得 <script type="math/tex">H^{\prime\prime}(c_2)=0</script>。每次保留端点 <script type="math/tex">a</script>，另一端换成上一轮得到的零点。

经过 <script type="math/tex">n+1</script> 轮，最终的点 <script type="math/tex">\xi</script> 满足 <script type="math/tex">H^{(n+1)}(\xi)=0</script>，即

<script type="math/tex; mode=display">f^{(n+1)}(\xi)=(n+1)!K.</script>

把 <script type="math/tex">K</script> 代回即得结论。若 <script type="math/tex">x\lt a</script>，调换区间端点的顺序即可。这个 <script type="math/tex">\xi</script> 来自整个辅助函数，前面各轮的点不必相同。

</details>

若区间内 <script type="math/tex">|f^{(n+1)}|\le M</script>，立刻得到

<script type="math/tex; mode=display">|R_n(x)|\le\dfrac{M|x-a|^{n+1}}{(n+1)!}.</script>

这里要分清两个过程。固定阶数让 <script type="math/tex">x\to a</script>，局部误差可控。固定非零的 <script type="math/tex">x</script> 让 <script type="math/tex">n</script> 增大，还要检查每一阶的导数上界。

例如 <script type="math/tex">f(x)=e^{-\frac1{x^2}}</script> 在零点补为零。每求一次导，非零点处的结果仍是 <script type="math/tex">\frac1x</script> 的多项式乘原指数。指数衰减快于任意幂，用差商归纳可知各阶导数在零点都为零。因此所有麦克劳林多项式恒为零，原函数在任何非零点却为正。

### 五种常用函数的有限展开

下面每个式子都包含余项，<script type="math/tex">0\lt \theta\lt 1</script>，不同式子中的 <script type="math/tex">\theta</script> 可以不同。计算极限时看阶数，估计具体误差时还要控制含 <script type="math/tex">\theta</script> 的因子。

**指数函数。** 每阶导数仍为指数函数，在零点都取 <script type="math/tex">1</script>。

<script type="math/tex; mode=display">\begin{aligned}e^x&=\sum_{k=0}^n\dfrac{x^k}{k!}\\&\quad+\dfrac{e^{\theta x}x^{n+1}}{(n+1)!}.\end{aligned}</script>

**正弦与余弦。** 正弦展开到 <script type="math/tex">2m</script> 阶，偶次项系数为零。余弦展开到 <script type="math/tex">2m+1</script> 阶，奇次项系数为零。

<script type="math/tex; mode=display">\begin{aligned}\sin x&=\sum_{k=0}^{m-1}\dfrac{(-1)^kx^{2k+1}}{(2k+1)!}\\&\quad+\dfrac{(-1)^m\cos(\theta x)x^{2m+1}}{(2m+1)!}.\end{aligned}</script>

<script type="math/tex; mode=display">\begin{gathered}\cos x=\sum_{k=0}^m\dfrac{(-1)^kx^{2k}}{(2k)!}\\{}+\dfrac{(-1)^{m+1}\cos(\theta x)x^{2m+2}}{(2m+2)!}.\end{gathered}</script>

**对数函数。** 取 <script type="math/tex">x\gt -1</script>，保证从零到 <script type="math/tex">x</script> 的整段都在定义域内。

<script type="math/tex; mode=display">\begin{gathered}\ln(1+x)=\sum_{k=1}^n\dfrac{(-1)^{k-1}x^k}k\\{}+\dfrac{(-1)^n x^{n+1}}{(n+1)(1+\theta x)^{n+1}}.\end{gathered}</script>

**一般实数幂。** 同样取 <script type="math/tex">x\gt -1</script>。令 <script type="math/tex">b_0=1</script>，当 <script type="math/tex">k\ge1</script> 时记

<script type="math/tex; mode=display">b_k=\dfrac{\alpha(\alpha-1)\cdots(\alpha-k+1)}{k!}.</script>

把这组系数分别放进多项式和余项，

<script type="math/tex; mode=display">\begin{gathered}(1+x)^\alpha=\sum_{k=0}^n b_kx^k+R_n(x),\\R_n(x)=b_{n+1}x^{n+1}\\{}\cdot(1+\theta x)^{\alpha-n-1}.\end{gathered}</script>

若 <script type="math/tex">\alpha</script> 是非负整数，求导超过原多项式次数后，余项就等于零。

### 复合函数要把内外两层的次数换算到一起

分母是 <script type="math/tex">x^4</script> 时，分子只写到二次通常不够。但若内层 <script type="math/tex">u=O(x^2)</script>，外层的 <script type="math/tex">u^2</script> 已经对应四次量。若外面先乘了 <script type="math/tex">x^2</script>，只求三次项系数，里面保留到一次即可。

**练习。** 求 <script type="math/tex">\sqrt[3]{\sin(x^3)}</script> 在零点展开的十三次项。外层只保留一次项会漏掉多少？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先提出 <script type="math/tex">x</script>，再看剩下的增量 <script type="math/tex">u</script> 从几次开始。它的平方乘回 <script type="math/tex">x</script> 后是几次？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

把 <script type="math/tex">\sin(x^3)</script> 的首项 <script type="math/tex">x^3</script> 提出，实立方根可写为 <script type="math/tex">x(1+u)^{\frac13}</script>，其中

<script type="math/tex; mode=display">u=-\dfrac{x^6}6+\dfrac{x^{12}}{120}+O(x^{18}).</script>

二项式展开给出 <script type="math/tex">(1+u)^{\frac13}=1+\frac u3-\frac{u^2}9+O(u^3)</script>。括号内十二次项有两个来源，系数相加为

<script type="math/tex; mode=display">\dfrac1{360}-\dfrac1{324}=-\dfrac1{3240}.</script>

乘回 <script type="math/tex">x</script>，得到

<script type="math/tex; mode=display">\begin{gathered}\sqrt[3]{\sin(x^3)}=x-\dfrac{x^7}{18}\\{}-\dfrac{x^{13}}{3240}+O(x^{19}).\end{gathered}</script>

若忽略平方项，十三次项系数就会误算为正的 <script type="math/tex">\frac1{360}</script>。

</details>

## 用余项判断符号、估算误差与控制累加

### 对称差分怎样筛出奇次项和偶次项

在 <script type="math/tex">a+h</script> 和 <script type="math/tex">a-h</script> 写出同一中心的展开。两式相加，奇次项成对抵消。扣除两个常数项后，

<script type="math/tex; mode=display">\begin{gathered}f(a+h)-2f(a)+f(a-h)\\=f^{\prime\prime}(a)h^2+o(h^2).\end{gathered}</script>

左右两个余项各自除以 <script type="math/tex">h^2</script> 都趋于零，所以它们的和也符合要求。把整个差分除以 <script type="math/tex">h^2</script>，就能估计 <script type="math/tex">f^{\prime\prime}(a)</script>。

若改为相减，偶次项消失。设 <script type="math/tex">f</script> 在 <script type="math/tex">a</script> 有三阶导数，那么

<script type="math/tex; mode=display">\begin{gathered}f(a+h)-f(a-h)-2f^{\prime}(a)h\\=\dfrac13 f^{\prime\prime\prime}(a)h^3+o(h^3).\end{gathered}</script>

只有 <script type="math/tex">f^{\prime}(a)=0</script> 时，才可以省掉左边的一次项。

### 近似值偏大还是偏小

设 <script type="math/tex">f\in C^2</script>，令 <script type="math/tex">E=f(a+h)-f(a)-f^{\prime}(a)h</script>。分部积分，再换元 <script type="math/tex">t=hs</script>，得到

<script type="math/tex; mode=display">\begin{gathered}E=\int_0^h(h-t)f^{\prime\prime}(a+t)\thinspace\mathrm dt\\=h^2\int_0^1(1-s)f^{\prime\prime}(a+hs)\thinspace\mathrm ds.\end{gathered}</script>

第一行在 <script type="math/tex">h\lt 0</script> 时仍按定向积分计算。第二行把方向的影响收进 <script type="math/tex">h^2</script>。若这段上 <script type="math/tex">m\le f^{\prime\prime}\le M</script>，因为权重 <script type="math/tex">1-s</script> 非负且积分为 <script type="math/tex">\frac12</script>，

<script type="math/tex; mode=display">\dfrac{mh^2}2\le E\le\dfrac{Mh^2}2.</script>

因此 <script type="math/tex">f^{\prime\prime}\ge0</script> 时，切线给出下界。取 <script type="math/tex">f(t)=e^t</script>、<script type="math/tex">a=0</script>、<script type="math/tex">|h|\le0.1</script>，上式可取 <script type="math/tex">m=e^{-0.1}</script>、<script type="math/tex">M=e^{0.1}</script>。向左走与向右走，误差同号。

**练习。** 用二次多项式估计 <script type="math/tex">\ln1.1</script>，给出误差的方向与上界，再和一次近似比较。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

在零点展开 <script type="math/tex">\ln(1+t)</script>。先把 <script type="math/tex">t=0.1</script> 代进多项式，再检查三阶导数的范围。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

二次多项式 <script type="math/tex">P_2(t)=t-\frac{t^2}2</script> 给出 <script type="math/tex">0.095</script>。在 <script type="math/tex">[0,0.1]</script> 上，<script type="math/tex">f^{(3)}(t)=\frac2{(1+t)^3}</script> 为正且不超过 <script type="math/tex">2</script>，故

<script type="math/tex; mode=display">\begin{gathered}0\lt R_2\le\dfrac2{3!}(0.1)^3\\=\dfrac1{3000}.\end{gathered}</script>

因此真值大于 <script type="math/tex">0.095</script>，至多为 <script type="math/tex">0.095+\frac1{3000}</script>。一次近似 <script type="math/tex">0.1</script> 偏大，误差为二阶量。二次近似偏小，误差降至三阶量。

</details>

### 中值点为什么有时在一半，有时在三分之一

取 <script type="math/tex">f(x)=x^2</script>，零与 <script type="math/tex">h</script> 之间的割线斜率为 <script type="math/tex">h</script>，令 <script type="math/tex">2s=h</script> 得 <script type="math/tex">s=\frac h2</script>。换成 <script type="math/tex">f(x)=x^3</script> 的一次泰勒近似，二阶余项满足 <script type="math/tex">h^3=\frac12\cdot6s h^2</script>，于是 <script type="math/tex">s=\frac h3</script>。

设 <script type="math/tex">f</script> 在 <script type="math/tex">a</script> 附近三阶连续可导，且 <script type="math/tex">f^{(3)}(a)\ne0</script>。把一次展开的拉格朗日余项点写成 <script type="math/tex">\xi=a+s</script>。证明 <script type="math/tex">\frac sh\to\frac13</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

用三次展开计算同一个误差，再把 <script type="math/tex">f^{\prime\prime}(a+s)</script> 单独展开。只需知道 <script type="math/tex">|s|\le|h|</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

将 <script type="math/tex">f(a+h)-f(a)-hf^{\prime}(a)</script> 的三次展开除以 <script type="math/tex">\frac{h^2}2</script>，再减去 <script type="math/tex">f^{\prime\prime}(a)</script>。记 <script type="math/tex">D=f^{\prime\prime}(a+s)-f^{\prime\prime}(a)</script>，则

<script type="math/tex; mode=display">D=\dfrac13 f^{(3)}(a)h+o(h).</script>

另一方面，按导数定义 <script type="math/tex">D=f^{(3)}(a)s+o(s)</script>。因为 <script type="math/tex">|s|\le|h|</script>，后一余项也是 <script type="math/tex">o(h)</script>。两式相减，再除以非零的 <script type="math/tex">hf^{(3)}(a)</script> 即得结论。没有用到中值点唯一性。

</details>

**再问一步。** 若 <script type="math/tex">f\in C^4</script>，同一个常数 <script type="math/tex">\theta</script> 对区间内每个 <script type="math/tex">x</script> 和所有充分小的 <script type="math/tex">h</script> 都满足

<script type="math/tex; mode=display">\begin{gathered}f(x+h)-f(x)-hf^{\prime}(x)\\=\dfrac{h^2}2 f^{\prime\prime}(x+\theta h),\end{gathered}</script>

函数会受到什么限制？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

等式两边分别展开到四次，依次比较三次项和四次项。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

比较系数得到

<script type="math/tex; mode=display">\begin{gathered}(1-3\theta)f^{\prime\prime\prime}(x)=0,\\(1-6\theta^2)f^{(4)}(x)=0.\end{gathered}</script>

若某处三阶导数非零，第一式迫使 <script type="math/tex">\theta=\frac13</script>，第二式随即要求四阶导数处处为零。若三阶导数恒为零，函数至多为二次多项式。一般的余项定理允许中间点随步长改变。

</details>

### 自选步长来估计一阶导数

设正半轴上 <script type="math/tex">f</script> 二阶可导，且 <script type="math/tex">|f|\le A</script>、<script type="math/tex">|f^{\prime\prime}|\le B</script>。已知函数值和弯曲程度，怎样估计 <script type="math/tex">|f^{\prime}(x)|</script>？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

向右走 <script type="math/tex">h\gt 0</script>，把一次项移到等号一侧。观察两项上界随步长如何变化。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由一次展开，函数增量绝对值至多 <script type="math/tex">2A</script>，二阶余项绝对值至多 <script type="math/tex">\frac{Bh^2}2</script>。除以步长得

<script type="math/tex; mode=display">|f^{\prime}(x)|\le\dfrac{2A}h+\dfrac{Bh}2.</script>

若 <script type="math/tex">A,B\gt 0</script>，令两项相等，取 <script type="math/tex">h=2\sqrt{\frac AB}</script>，得到 <script type="math/tex">|f^{\prime}(x)|\le2\sqrt{AB}</script>。若 <script type="math/tex">A=0</script>，函数恒为零。若 <script type="math/tex">B=0</script>，让 <script type="math/tex">h\to+\infty</script> 即得导数为零。有限区间上还要检查步长能否取到，必要时改向左展开。

</details>

### 三阶导数的符号怎样决定曲线位置

设 <script type="math/tex">h\gt 0</script>，<script type="math/tex">f\in C^3[-h,h]</script>，且 <script type="math/tex">f(0)=f^{\prime}(0)=0</script>。若 <script type="math/tex">f^{\prime\prime\prime}\ge0</script>，证明

<script type="math/tex; mode=display">x\left[f(x)-\dfrac{f^{\prime\prime}(0)x^2}2\right]\ge0.</script>

再分别讨论 <script type="math/tex">f^{\prime\prime}(0)\gt 0</script>，以及 <script type="math/tex">f^{\prime\prime}(0)=0</script> 且 <script type="math/tex">f^{\prime\prime\prime}\gt 0</script> 时，原点是极值点还是拐点。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

余项里的 <script type="math/tex">x^3</script> 会变号。乘以 <script type="math/tex">x</script> 以后再看。判断拐点时，需另外比较两侧的二阶导数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

固定非零的 <script type="math/tex">x</script>，从 <script type="math/tex">f(t)-\frac{f^{\prime\prime}(0)t^2}2</script> 减去 <script type="math/tex">kt^3</script>，使差在 <script type="math/tex">x</script> 处为零。它在原点连同前两阶导数都为零，三轮罗尔给出 <script type="math/tex">6k=f^{\prime\prime\prime}(\xi)</script>。所求左边等于 <script type="math/tex">\frac16 f^{\prime\prime\prime}(\xi)x^4\ge0</script>，零点处也成立。

若 <script type="math/tex">f^{\prime\prime}(0)\gt 0</script>，二次项在零附近占主导，三阶余项为 <script type="math/tex">O(|x|^3)</script>，所以零点是严格极小点。二阶导数在附近为正，凹凸性不变。

若 <script type="math/tex">f^{\prime\prime}(0)=0</script> 且 <script type="math/tex">f^{\prime\prime\prime}\gt 0</script>，中值定理给出 <script type="math/tex">f^{\prime\prime}(x)=xf^{\prime\prime\prime}(\eta)</script>。二阶导数从负变正，原点是拐点。同时 <script type="math/tex">f(x)</script> 在左侧严格为负、右侧严格为正，零点没有极值。

</details>

### 用待定系数消去低次项，再比较整段大小

设 <script type="math/tex">P(x)=1+x+ax^2+bx^3</script>，且 <script type="math/tex">e^x-P(x)=O(x^4)</script>。求 <script type="math/tex">a,b</script> 与 <script type="math/tex">\lim_{x\to0}\frac{e^x-P(x)}{x^4}</script>，并在 <script type="math/tex">[-1,1]</script> 上比较两函数及其二阶导数。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先匹配二次项和三次项。比较整段符号时，保留含中值点的四阶余项。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

逐项比较得 <script type="math/tex">a=\frac12</script>、<script type="math/tex">b=\frac16</script>。再保留四次项，得极限为 <script type="math/tex">\frac1{24}</script>。

固定 <script type="math/tex">x\ne0</script>，令 <script type="math/tex">k=\frac{e^x-P(x)}{x^4}</script>。辅助函数 <script type="math/tex">G(t)=e^t-P(t)-kt^4</script> 在原点连同前三阶导数为零，在 <script type="math/tex">x</script> 处也为零。四次罗尔得到 <script type="math/tex">24k=e^\xi\gt 0</script>，故除了原点取等，其余位置都有 <script type="math/tex">e^x\gt P(x)</script>。

又 <script type="math/tex">P^{\prime\prime}(x)=1+x</script>，差 <script type="math/tex">e^x-1-x</script> 在零点取唯一最小值零。因此指数函数的二阶导数也只在零点与 <script type="math/tex">P^{\prime\prime}</script> 相等，其余位置更大。

</details>

### 每个根号只能选一个正负号

给定实数 <script type="math/tex">\alpha</script>，能否选一列 <script type="math/tex">a_k\in\lbrace-1,1\rbrace</script>，使

<script type="math/tex; mode=display">\sum_{k=1}^n\sqrt{n+a_k}-n\sqrt n\to\alpha\thinspace ?</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先估计每个符号带来的增量。把 <script type="math/tex">n</script> 项误差加起来以后，它还够小吗？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

提出 <script type="math/tex">\sqrt n</script> 后作展开。因为 <script type="math/tex">a_k</script> 只有两种取值，余项常数可统一，

<script type="math/tex; mode=display">\begin{gathered}\sqrt{n+a_k}=\sqrt n+\dfrac{a_k}{2\sqrt n}\\{}+O(n^{-\frac32}).\end{gathered}</script>

令 <script type="math/tex">S_n=\sum_{k=1}^n a_k</script>。相加并扣掉 <script type="math/tex">n\sqrt n</script> 后得到 <script type="math/tex">\frac{S_n}{2\sqrt n}+O(\frac1{\sqrt n})</script>。因此只需让 <script type="math/tex">S_n</script> 与目标 <script type="math/tex">2\alpha\sqrt n</script> 的距离有界。

例如 <script type="math/tex">\alpha=1</script> 时，前四步都选正号，<script type="math/tex">S_4=4</script>。第五步选正号到 <script type="math/tex">5</script>，第六步选负号回到 <script type="math/tex">4</script>，距离各步目标都不超过 <script type="math/tex">1</script>。

一般地，目标每步移动 <script type="math/tex">\frac{2|\alpha|}{\sqrt{n+1}+\sqrt n}</script>，最终小于 <script type="math/tex">1</script>。取充分大的 <script type="math/tex">N</script>，使此后每步都满足这个条件，且 <script type="math/tex">|2\alpha\sqrt N|\le N</script>。在 <script type="math/tex">-N,-N+2,\ldots,N</script> 中能选到一个距目标不超过 <script type="math/tex">1</script> 的起点，并安排好前 <script type="math/tex">N</script> 个符号。

从此每次朝新目标走一步。走前相距至多 <script type="math/tex">2</script>，走后至多 <script type="math/tex">1</script>，重合时任选方向。这个误差再除以 <script type="math/tex">2\sqrt n</script> 就趋于零。

</details>

### 近似可加时，怎样控制所有拆分的误差

对正整数 <script type="math/tex">m,n</script>，设 <script type="math/tex">|f(m+n)-f(m)-f(n)|\le mn</script>。记

<script type="math/tex; mode=display">D_n=f(n)-\sum_{k=1}^n\dfrac{f(k)}k.</script>

证明 <script type="math/tex">|D_n|\le\frac{n(n-1)}4</script>。若每次的允许误差改为 <script type="math/tex">mn(m+n)</script>，相应的界是多少？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

计算 <script type="math/tex">(m+n)^2-m^2-n^2</script>。试着给 <script type="math/tex">f</script> 加上一个二次项，把不等式变成超可加关系。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">g(n)=\frac{n^2}2\pm f(n)</script>。因为平方差为 <script type="math/tex">2mn</script>，两种符号都给出 <script type="math/tex">g(m+n)\ge g(m)+g(n)</script>。

对这样的 <script type="math/tex">g</script>，用强归纳证明 <script type="math/tex">g(n)\ge\sum_{k=1}^n\frac{g(k)}k</script>。当 <script type="math/tex">n=1</script> 取等。记 <script type="math/tex">A=\sum_{k=1}^{n-1}g(k)</script>、<script type="math/tex">S=\sum_{k=1}^{n-1}\frac{g(k)}k</script>。把前面各阶的归纳不等式相加，得到

<script type="math/tex; mode=display">\begin{gathered}A\ge\sum_{k=1}^{n-1}(n-k)\dfrac{g(k)}k\\=nS-A.\end{gathered}</script>

再将 <script type="math/tex">n=j+(n-j)</script> 的所有拆法相加，得到 <script type="math/tex">(n-1)g(n)\ge2A\ge nS</script>。移项即得 <script type="math/tex">g(n)\ge S+\frac{g(n)}n</script>。

代回正负两种符号，得到 <script type="math/tex">|D_n|\le\frac{n^2}2-\frac12\sum_{k=1}^n k=\frac{n(n-1)}4</script>。若误差多乘 <script type="math/tex">m+n</script>，改用 <script type="math/tex">\frac{n^3}3\pm f(n)</script>，因为立方差为 <script type="math/tex">3mn(m+n)</script>。同理得到

<script type="math/tex; mode=display">|D_n|\le\dfrac{n(n-1)(4n+1)}{18}.</script>

</details>

**第二种做法。** 把所有拆法的误差合并，可以直接看出每一项的权重。以 <script type="math/tex">4</script> 为例，拆成 <script type="math/tex">(1,3),(2,2),(3,1)</script>，每个较小的函数值恰好出现两次。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

记 <script type="math/tex">E_j</script> 为把 <script type="math/tex">j</script> 拆成两个正整数时所有带符号误差之和。先用 <script type="math/tex">\frac{E_n}n</script> 消掉 <script type="math/tex">D_n</script> 中的 <script type="math/tex">f(n)</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

记 <script type="math/tex">d_{j,k}=f(j)-f(k)-f(j-k)</script>。逐项整理得

<script type="math/tex; mode=display">\begin{gathered}E_j=\sum_{k=1}^{j-1}d_{j,k}\\=(j-1)f(j)-2\sum_{k=1}^{j-1}f(k).\end{gathered}</script>

令 <script type="math/tex">B_n=D_n-\frac{E_n}n</script>，则

<script type="math/tex; mode=display">\begin{gathered}B_n=\dfrac2n\sum_{k=1}^{n-1}f(k)\\{}-\sum_{k=1}^{n-1}\dfrac{f(k)}k.\end{gathered}</script>

通分得到 <script type="math/tex">B_{n+1}-B_n=\frac{E_n}{n(n+1)}</script>。从 <script type="math/tex">B_2=0</script> 开始累加，当 <script type="math/tex">n\ge2</script> 时有

<script type="math/tex; mode=display">D_n=\dfrac{E_n}n+\sum_{j=2}^{n-1}\dfrac{E_j}{j(j+1)}.</script>

第一种误差下，<script type="math/tex">|E_j|</script> 至多为 <script type="math/tex">\sum_{k=1}^{j-1}k(j-k)=\frac{j(j^2-1)}6</script>。第二种在这个上界上多乘 <script type="math/tex">j</script>。分别代入，用等差和与平方和公式，即得到前面的两个界。

取 <script type="math/tex">f(k)=\frac{k^3}3</script>、<script type="math/tex">n=3</script> 核验第二个界，实际 <script type="math/tex">|D_3|=\frac{13}3</script>。若把分组的方括号误作向下取整，界就会被错误地压到 <script type="math/tex">4</script>。

</details>

[上一篇：微分中值定理：从割线斜率到辅助函数](/notes/engineering-math-derivative-applications-01/) · [下一篇：洛必达法则：适用条件与七类未定式](/notes/engineering-math-derivative-applications-03/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
