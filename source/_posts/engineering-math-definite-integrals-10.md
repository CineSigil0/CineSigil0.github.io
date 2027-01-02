---
title: Beta 函数与欧拉积分：双端判敛和三类换元
date: 2027-01-02 10:30:01
description: 从两个端点分别判断收敛，用总量与比例推导 Beta 和 Gamma 的关系，再计算三角幂、半轴积分与四次根式。
categories: [工科数学分析]
tags: [定积分, Beta函数, 欧拉积分, 换元积分]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/beta-endpoints.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

两条曲线在零附近都向上冲。左图的面积却只有 <script type="math/tex">2</script>，右图的面积则没有上限。两式唯一的区别，是把 <script type="math/tex">x^{p-1}(1-x)^{q-1}</script> 中的 <script type="math/tex">q</script> 从 <script type="math/tex">1</script> 改成了 <script type="math/tex">0</script>。

![固定参数 p 为二分之一，左图只在零端无界，右图在两个端点都无界](/images/engineering-math/beta-endpoints.webp)

*图 1　虚线把区间分成两段。两图使用相同刻度，超出纵轴范围的部分未画出。判断收敛时要分别看曲线靠近两个端点的速度。*

先不套公式。取 <script type="math/tex">p=\frac12</script>，在 <script type="math/tex">q=1</script> 和 <script type="math/tex">q=0</script> 两种情况下，分别计算或判断面积。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

在 <script type="math/tex">x=\frac12</script> 处切开。零附近观察第二个因子的极限，在另一端观察第一个因子的极限。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当 <script type="math/tex">q=1</script> 时，积分为 <script type="math/tex">\int_0^1 x^{-\frac12}\thinspace \mathrm dx=[2\sqrt x]_0^1=2</script>。当 <script type="math/tex">q=0</script> 时，左端仍像 <script type="math/tex">\frac1{\sqrt x}</script>，但右端多出了 <script type="math/tex">\frac1{1-x}</script> 这一因子。

在 <script type="math/tex">[\frac12,1)</script> 上，<script type="math/tex">\frac1{\sqrt x}\ge1</script>，所以右半段的积分至少与 <script type="math/tex">\int_{\frac12}^1\frac{\mathrm dx}{1-x}</script> 一样大。后者对数发散，右图的总面积也发散。

</details>

## Beta 积分的端点条件与 Gamma 乘积关系

### 左端由一个参数控制，右端由另一个参数控制

对实数 <script type="math/tex">p,q\gt 0</script>，第一类欧拉积分定义为

<script type="math/tex; mode=display">\begin{gathered}B(p,q)\\=\int_0^1 x^{p-1}(1-x)^{q-1}\thinspace \mathrm dx.\end{gathered}</script>

幂指数写成参数减一，是为了让收敛条件直接落在参数的正负上。在任意远离两端的闭子区间内，被积函数连续。真正要单独检查的是下面两处。

| 位置 | 同阶因子 | 可积条件 |
| --- | --- | --- |
| <script type="math/tex">x\to0^+</script> | <script type="math/tex">x^{p-1}</script> | <script type="math/tex">p-1\gt -1</script> |
| <script type="math/tex">x\to1^-</script> | <script type="math/tex">(1-x)^{q-1}</script> | <script type="math/tex">q-1\gt -1</script> |

左端的 <script type="math/tex">(1-x)^{q-1}</script> 趋于 <script type="math/tex">1</script>，右端的 <script type="math/tex">x^{p-1}</script> 也趋于 <script type="math/tex">1</script>。因此两个条件必须同时满足。如果 <script type="math/tex">0\lt p\lt 1</script>，函数在左端无界，仍然可积。只有当 <script type="math/tex">p</script> 降到零，才会出现 <script type="math/tex">\frac1x</script> 型发散。右端同理。

代入小整数检验，<script type="math/tex">B(1,1)</script> 积的是常数 <script type="math/tex">1</script>，所以等于 <script type="math/tex">1</script>。<script type="math/tex">B(1,2)</script> 积的是 <script type="math/tex">1-x</script>，面积是 <script type="math/tex">\frac12</script>。若把 <script type="math/tex">p</script> 改成零，<script type="math/tex">B(0,1)</script> 的积分表达式就不再收敛。

### 交换参数为什么不改变面积

设 <script type="math/tex">p,q\gt 0</script>。若某端无界，先在 <script type="math/tex">[\varepsilon,1-\delta]</script> 上取 <script type="math/tex">u=1-x</script>。原来的左端对应 <script type="math/tex">1-\varepsilon</script>，右端对应 <script type="math/tex">\delta</script>。上下限交换和 <script type="math/tex">\mathrm dx=-\mathrm du</script> 的负号抵消。

<script type="math/tex; mode=display">\begin{gathered}\int_\varepsilon^{1-\delta}x^{p-1}(1-x)^{q-1}\thinspace \mathrm dx\\=\int_\delta^{1-\varepsilon}u^{q-1}(1-u)^{p-1}\thinspace \mathrm du.\end{gathered}</script>

令两个截断量各自趋于零，得到 <script type="math/tex">B(p,q)=B(q,p)</script>。这次换元相当于把图像沿 <script type="math/tex">x=\frac12</script> 反射。比如 <script type="math/tex">B(\frac12,1)=B(1,\frac12)=2</script>，无界的一端换了位置，总面积未变。

### 一个参数是正整数时怎样递推

对 <script type="math/tex">p\gt 0</script>，先算最简单的 <script type="math/tex">B(p,1)=\frac1p</script>。令 <script type="math/tex">n</script> 为正整数，处理 <script type="math/tex">B(p,n+1)</script>。让 <script type="math/tex">x^{p-1}</script> 积分，让 <script type="math/tex">(1-x)^n</script> 求导，后者的次数就会降一。

<script type="math/tex; mode=display">\begin{gathered}B(p,n+1)=\left[\frac{x^p}p(1-x)^n\right]_0^1\\+\frac np\int_0^1x^p(1-x)^{n-1}\thinspace \mathrm dx.\end{gathered}</script>

严格地说，先对截断区间做分部积分。令截断趋向两端时，左端因 <script type="math/tex">p\gt 0</script> 消失，右端因 <script type="math/tex">n\ge1</script> 消失。于是

<script type="math/tex; mode=display">B(p,n+1)=\frac np B(p+1,n).</script>

右边第一个参数增加一，第二个参数减少一。一路算到第二个参数为 <script type="math/tex">1</script>，得到

<script type="math/tex; mode=display">\begin{gathered}B(p,n)\\=\frac{(n-1)!}{p(p+1)\cdots(p+n-1)}.\end{gathered}</script>

若 <script type="math/tex">p</script> 和 <script type="math/tex">q</script> 都是正整数，分母中连续的乘积可写成 <script type="math/tex">\frac{(p+q-1)!}{(p-1)!}</script>，所以

<script type="math/tex; mode=display">B(p,q)=\frac{(p-1)!(q-1)!}{(p+q-1)!}.</script>

**自测。** 用整数公式和直接积分分别计算 <script type="math/tex">B(2,3)</script>。把分母误写成 <script type="math/tex">(p+q)!</script>，会差几倍？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先展开 <script type="math/tex">x(1-x)^2</script>。在阶乘式中，分母从 <script type="math/tex">p</script> 乘到 <script type="math/tex">p+q-1</script>，总共恰有 <script type="math/tex">q</script> 个因子。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

整数公式给出 <script type="math/tex">\frac{1!\thinspace 2!}{4!}=\frac1{12}</script>。展开后也有

<script type="math/tex; mode=display">\begin{gathered}\int_0^1(x-2x^2+x^3)\thinspace \mathrm dx\\=\frac12-\frac23+\frac14=\frac1{12}.\end{gathered}</script>

若把 <script type="math/tex">4!</script> 写成 <script type="math/tex">5!</script>，结果只剩正确值的 <script type="math/tex">\frac15</script>。

</details>

### 两份 Gamma 积分为什么能分成总量与比例

遇到半整数时，整数阶乘公式不能直接使用。回到 <script type="math/tex">\Gamma(p)</script> 与 <script type="math/tex">\Gamma(q)</script> 的定义，让两个积分变量分别为 <script type="math/tex">u</script>、<script type="math/tex">v</script>。它们相乘后，第一象限上的被积函数为

<script type="math/tex; mode=display">u^{p-1}v^{q-1}e^{-(u+v)}.</script>

指数部分只关心总量 <script type="math/tex">r=u+v</script>。知道总量后，再指定 <script type="math/tex">u</script> 占总量的比例 <script type="math/tex">x=\frac{u}{u+v}</script>，两个变量便都能确定。

<script type="math/tex; mode=display">\begin{gathered}u=rx,\qquad v=r(1-x),\\r\gt 0,\qquad 0\lt x\lt 1.\end{gathered}</script>

![第一象限内三条总量固定的斜线和一条比例固定的射线，变换后成为水平线与竖直线](/images/engineering-math/beta-change-of-variables.webp)

*图 2　蓝线上的点满足 <script type="math/tex">u+v=2</script>。绿线上 <script type="math/tex">u</script> 恒占总量的四成。两线交点从左图的 <script type="math/tex">(0.8,1.2)</script> 变成右图的 <script type="math/tex">(0.4,2)</script>。*

要把积分拆开，还要算面积元。一种直观检查是固定 <script type="math/tex">r</script>，让比例改变 <script type="math/tex">\Delta x</script>，则 <script type="math/tex">u</script> 的变化量为 <script type="math/tex">r\Delta x</script>。同样的比例变化，遇上更大的总量，就会扫过更长的一段。

实际换元要用雅可比行列式的绝对值。按 <script type="math/tex">(r,x)</script> 的顺序排列偏导数，

<script type="math/tex; mode=display">\begin{gathered}\frac{\partial(u,v)}{\partial(r,x)}=\begin{vmatrix}x&r\\1-x&-r\end{vmatrix}\\=-rx-r(1-x)=-r.\end{gathered}</script>

因此 <script type="math/tex">\mathrm du\thinspace \mathrm dv=r\thinspace \mathrm dr\thinspace \mathrm dx</script>。两个幂原本提供 <script type="math/tex">r^{p+q-2}</script>，补上面积元里的 <script type="math/tex">r</script>，总幂次变成 <script type="math/tex">p+q-1</script>。

<script type="math/tex; mode=display">\begin{gathered}\Gamma(p)\Gamma(q)\\=\left(\int_0^\infty r^{p+q-1}e^{-r}\thinspace \mathrm dr\right)\\\cdot\left(\int_0^1 x^{p-1}(1-x)^{q-1}\thinspace \mathrm dx\right)\\=\Gamma(p+q)B(p,q).\end{gathered}</script>

这里可以在 <script type="math/tex">r</script> 有正下界和有限上界、<script type="math/tex">x</script> 远离两端的区域内先做换元，再扩大区域。积分核非负，单调收敛和非负积分换序允许把两部分分别算出。因为 <script type="math/tex">\Gamma(p+q)\gt 0</script>，得到

<script type="math/tex; mode=display">B(p,q)=\frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}.</script>

对照 [NIST 的 Beta 积分公式](https://dlmf.nist.gov/5.12)，可看到分母中的参数是两者之和。若漏乘面积元里的 <script type="math/tex">r</script>，这里就会少一阶。

### 三种办法核对两个半整数参数

求 <script type="math/tex">B(\frac12,\frac12)</script>。两个端点都无界，为什么积分却有一个简单的值？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先用 <script type="math/tex">\Gamma(\frac12)=\sqrt\pi</script> 算一次。再试把根号里的 <script type="math/tex">x</script> 与 <script type="math/tex">1-x</script> 同时化成完全平方。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

两端的幂次都是 <script type="math/tex">-\frac12</script>，均大于 <script type="math/tex">-1</script>。由乘积公式，结果为 <script type="math/tex">\frac{\Gamma(\frac12)^2}{\Gamma(1)}=\pi</script>。

也可先用余元公式 <script type="math/tex">\Gamma(s)\Gamma(1-s)=\frac\pi{\sin(\pi s)}</script>，取 <script type="math/tex">s=\frac12</script>，分子中的乘积正好是 <script type="math/tex">\pi</script>。

独立的验证来自 <script type="math/tex">x=\sin^2\theta</script>。在第一象限，<script type="math/tex">\sqrt{x(1-x)}=\sin\theta\cos\theta</script>，与微分中的两因子相消，故

<script type="math/tex; mode=display">\begin{gathered}\int_0^1\frac{\mathrm dx}{\sqrt{x(1-x)}}\\=2\int_0^{\frac\pi2}\mathrm d\theta=\pi.\end{gathered}</script>

</details>

## 三角幂、半轴分式与根式的换元

### 正弦和余弦为什么常常一起平方

设 <script type="math/tex">m,n\gt -1</script>，记

<script type="math/tex; mode=display">T_{m,n}=\int_0^{\frac\pi2}\sin^m\theta\cos^n\theta\thinspace \mathrm d\theta.</script>

在 <script type="math/tex">0\lt \theta\lt \frac\pi2</script> 上，令 <script type="math/tex">x=\sin^2\theta</script>，于是 <script type="math/tex">1-x=\cos^2\theta</script>。由于两个三角函数在区间内部都为正，

<script type="math/tex; mode=display">\mathrm dx=2\sqrt{x(1-x)}\thinspace \mathrm d\theta.</script>

原来的正弦和余弦分别变成 <script type="math/tex">x^{\frac m2}</script> 与 <script type="math/tex">(1-x)^{\frac n2}</script>。再除以微分中带来的两个平方根，每个幂次都会减去 <script type="math/tex">\frac12</script>。

<script type="math/tex; mode=display">\begin{gathered}2T_{m,n}\\=\int_0^1 x^{\frac{m-1}2}(1-x)^{\frac{n-1}2}\thinspace \mathrm dx\\=B\left(\frac{m+1}2,\frac{n+1}2\right).\end{gathered}</script>

将等式两边除以 <script type="math/tex">2</script>，得到

<script type="math/tex; mode=display">T_{m,n}=\frac12 B\left(\frac{m+1}2,\frac{n+1}2\right).</script>

若幂次为负，先在两端截断后换元，再分别取极限。两个 Beta 参数都要为正，正好对应 <script type="math/tex">m\gt -1</script>、<script type="math/tex">n\gt -1</script>。若题目把两个幂写成 <script type="math/tex">p,q</script>，这里要求的是 <script type="math/tex">p,q\gt -1</script>，和直接写在 <script type="math/tex">B(p,q)</script> 中的参数条件要分开看。

**两个特例。** 分别取 <script type="math/tex">m=n=0</script> 和 <script type="math/tex">m=1,n=3</script>。第二问再用一次普通三角换元复核。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

第一问应得到积分区间的长度。第二问拆出 <script type="math/tex">\sin\theta\thinspace \mathrm d\theta</script>，其余部分全用余弦表示。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一问得到 <script type="math/tex">\frac12B(\frac12,\frac12)=\frac\pi2</script>。第二问得到 <script type="math/tex">\frac12B(1,2)=\frac14</script>。

另令 <script type="math/tex">u=\cos\theta</script>，上下限从 <script type="math/tex">1</script> 走到 <script type="math/tex">0</script>，微分带来的负号调转方向，留下 <script type="math/tex">\int_0^1u^3\thinspace \mathrm du=\frac14</script>。

</details>

### 偶次三角幂，用两条路线检查同一个数

计算 <script type="math/tex">\int_0^{\frac\pi2}\sin^2\theta\cos^4\theta\thinspace \mathrm d\theta</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

用平方换元时，两个 Beta 参数分别是 <script type="math/tex">\frac32</script> 和 <script type="math/tex">\frac52</script>。若想只用递推，先把 <script type="math/tex">\sin^2\theta</script> 写成 <script type="math/tex">1-\cos^2\theta</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

先算半整数值 <script type="math/tex">\Gamma(\frac32)=\frac{\sqrt\pi}2</script> 和 <script type="math/tex">\Gamma(\frac52)=\frac{3\sqrt\pi}4</script>。两个参数之和为 <script type="math/tex">4</script>，所以分母为 <script type="math/tex">\Gamma(4)=3!=6</script>。

<script type="math/tex; mode=display">\begin{gathered}T_{2,4}=\frac12B\left(\frac32,\frac52\right)\\=\frac12\cdot\frac{3\pi}{8\cdot6}=\frac\pi{32}.\end{gathered}</script>

再用 [Wallis 递推](/notes/engineering-math-definite-integrals-08/)。把乘积改写为 <script type="math/tex">\cos^4\theta-\cos^6\theta</script>。在这个区间上同次正弦幂和余弦幂积分相等，故

<script type="math/tex; mode=display">I_4-I_6=\frac{3\pi}{16}-\frac{5\pi}{32}=\frac\pi{32}.</script>

</details>

### 从正半轴压缩到单位区间

在 <script type="math/tex">B(p,q)</script> 中令 <script type="math/tex">x=\frac t{1+t}</script>。当 <script type="math/tex">t</script> 从零增加到无穷时，<script type="math/tex">x</script> 从零趋向 <script type="math/tex">1</script>。再把另外两项写出来。

<script type="math/tex; mode=display">\begin{gathered}1-x=\frac1{1+t},\\ \mathrm dx=\frac{\mathrm dt}{(1+t)^2}.\end{gathered}</script>

分母的幂次由三部分组成，<script type="math/tex">(p-1)+(q-1)+2=p+q</script>。所以在 <script type="math/tex">p,q\gt 0</script> 时有

<script type="math/tex; mode=display">B(p,q)=\int_0^\infty\frac{t^{p-1}}{(1+t)^{p+q}}\thinspace \mathrm dt.</script>

若分母只剩一个 <script type="math/tex">1+t</script>，就取 <script type="math/tex">q=1-p</script>。这要求 <script type="math/tex">0\lt p\lt 1</script>。利用 <script type="math/tex">\Gamma(1)=1</script> 和余元公式，得到

<script type="math/tex; mode=display">\begin{gathered}\int_0^\infty\frac{t^{p-1}}{1+t}\thinspace \mathrm dt\\=B(p,1-p)=\frac{\pi}{\sin(\pi p)}.\end{gathered}</script>

直接检查也能得到同一范围。零端像 <script type="math/tex">t^{p-1}</script>，要求 <script type="math/tex">p\gt 0</script>。尾部像 <script type="math/tex">t^{p-2}</script>，指数必须小于 <script type="math/tex">-1</script>，要求 <script type="math/tex">p\lt 1</script>。例如 <script type="math/tex">p=\frac12</script> 时，结果为 <script type="math/tex">\pi</script>，与令 <script type="math/tex">t=u^2</script> 后的反正切积分一致。

### 遇到一减幂，先认出哪一项应当换元

若 <script type="math/tex">p,q,m\gt 0</script>，将 <script type="math/tex">1-x^m</script> 里的 <script type="math/tex">x^m</script> 直接记为 <script type="math/tex">t</script>，上下限仍然为 <script type="math/tex">0,1</script>。由于

<script type="math/tex; mode=display">x^{p-1}\thinspace \mathrm dx=\frac1m t^{\frac pm-1}\thinspace \mathrm dt,</script>

可得

<script type="math/tex; mode=display">\begin{gathered}\int_0^1x^{p-1}(1-x^m)^{q-1}\thinspace \mathrm dx\\=\frac1m B\left(\frac pm,q\right).\end{gathered}</script>

右端附近 <script type="math/tex">1-x^m\sim m(1-x)</script>，所以控制右端的仍是 <script type="math/tex">q</script>。如果题中直接出现 <script type="math/tex">\sqrt[4]x</script>，可以反向令 <script type="math/tex">x=u^4</script> 先消掉分数幂，再观察是否出现互补的两个因子。

| 原式的特征 | 优先尝试 | 需要保留的系数 |
| --- | --- | --- |
| 正弦、余弦同时出现 | <script type="math/tex">x=\sin^2\theta</script> | <script type="math/tex">\frac12</script> |
| 正半轴上的 <script type="math/tex">1+t</script> | <script type="math/tex">x=\frac t{1+t}</script> | <script type="math/tex">\frac1{(1+t)^2}</script> |
| 单位区间上的 <script type="math/tex">1-x^m</script> | <script type="math/tex">t=x^m</script> | <script type="math/tex">\frac1m</script> |

### 四次根式的乘积为什么更容易算

分别记

<script type="math/tex; mode=display">\begin{gathered}U=\int_0^1\frac{\mathrm dx}{\sqrt{1-x^4}},\\V=\int_0^1\frac{x^2\thinspace \mathrm dx}{\sqrt{1-x^4}}.\end{gathered}</script>

证明 <script type="math/tex">UV=\frac\pi4</script>。这两项不必分别求出小数近似值。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

两式都令 <script type="math/tex">t=x^4</script>。保留 Gamma 函数的比值形式，先找哪一项能直接约掉，再找相差一的参数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一式取 <script type="math/tex">p=1</script>，第二式取 <script type="math/tex">p=3</script>，它们都有 <script type="math/tex">m=4</script>、<script type="math/tex">q=\frac12</script>。所以

<script type="math/tex; mode=display">\begin{gathered}U=\frac14B\left(\frac14,\frac12\right),\\V=\frac14B\left(\frac34,\frac12\right).\end{gathered}</script>

乘起来，第一项分母的 <script type="math/tex">\Gamma(\frac34)</script> 与第二项分子的同一因子约去。

<script type="math/tex; mode=display">UV=\frac1{16}\frac{\Gamma(\frac14)\Gamma(\frac12)^2}{\Gamma(\frac54)}.</script>

再用 <script type="math/tex">\Gamma(\frac54)=\frac14\Gamma(\frac14)</script> 和 <script type="math/tex">\Gamma(\frac12)^2=\pi</script>，就得到 <script type="math/tex">UV=\frac\pi4</script>。保留两次换元带来的 <script type="math/tex">\frac14</script>，才能得到正确系数。

</details>

### 综合自测　先查参数，再决定用哪条公式

**第一题。** 对正整数 <script type="math/tex">n</script>，计算 <script type="math/tex">\int_0^1(1-x^n)^{-\frac1n}\thinspace \mathrm dx</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先把 <script type="math/tex">n=1</script> 单独拿出来。其余情况令 <script type="math/tex">t=x^n</script>，观察两个参数相加是否恰好等于 <script type="math/tex">1</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当 <script type="math/tex">n=1</script> 时，右端出现 <script type="math/tex">\frac1{1-x}</script>，积分发散。当 <script type="math/tex">n\gt 1</script> 时，两个参数均为正，且互补。由余元公式，

<script type="math/tex; mode=display">\begin{gathered}\frac1nB\left(\frac1n,1-\frac1n\right)\\=\frac{\pi}{n\sin(\frac\pi n)}.\end{gathered}</script>

取 <script type="math/tex">n=2</script> 得 <script type="math/tex">\frac\pi2</script>，与反正弦积分相符。

</details>

**第二题。** 求 <script type="math/tex">\int_0^{\frac\pi2}\sin^7x\cos^{\frac12}x\thinspace \mathrm dx</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

三角幂公式给出 <script type="math/tex">\frac12 B(4,\frac34)</script>。也可拆出一个正弦，令 <script type="math/tex">u=\cos x</script>，把六次正弦幂写成三次多项式。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

用对称性把整数参数移到第二位，得到

<script type="math/tex; mode=display">\begin{gathered}\frac12 B\left(\frac34,4\right)\\=\frac{3!\cdot 4^4}{2\cdot3\cdot7\cdot11\cdot15}\\=\frac{256}{1155}.\end{gathered}</script>

直接换元后是 <script type="math/tex">\int_0^1(1-u^2)^3u^{\frac12}\thinspace \mathrm du</script>。展开并逐项积分，得到 <script type="math/tex">\frac23-\frac67+\frac6{11}-\frac2{15}</script>，结果一致。

</details>

**第三题。** 求 <script type="math/tex">J=\int_0^1\ln\Gamma(x)\thinspace \mathrm dx</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

令 <script type="math/tex">x\mapsto1-x</script>，将两份积分相加，再对余元公式取对数。剩下的对数正弦积分可用反射和倍角公式求出。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">\Gamma(x)=\frac{\Gamma(1+x)}x</script> 及 <script type="math/tex">\Gamma(1+x)\to1</script>，零附近有 <script type="math/tex">\ln\Gamma(x)=-\ln x+o(1)</script>，可积。另一端连续。反射相加得到

<script type="math/tex; mode=display">\begin{gathered}2J=\ln\pi\\-\int_0^1\ln\sin(\pi x)\thinspace \mathrm dx.\end{gathered}</script>

设 <script type="math/tex">L=\int_0^{\frac\pi2}\ln\sin t\thinspace \mathrm dt</script>。由反射，余弦对数的积分也等于 <script type="math/tex">L</script>。两式相加，利用 <script type="math/tex">\sin t\cos t=\frac12\sin 2t</script>，

<script type="math/tex; mode=display">\begin{gathered}2L+\frac\pi2\ln2\\=\int_0^{\frac\pi2}\ln\sin(2t)\thinspace \mathrm dt=L.\end{gathered}</script>

最后一行先令 <script type="math/tex">u=2t</script>，再利用正弦关于 <script type="math/tex">\frac\pi2</script> 的对称性。由此 <script type="math/tex">L=-\frac\pi2\ln2</script>，故 <script type="math/tex">\int_0^1\ln\sin(\pi x)\thinspace \mathrm dx=\frac{2L}\pi=-\ln2</script>。代回即得 <script type="math/tex">J=\frac12\ln(2\pi)</script>。

</details>

[上一篇：高斯积分与 Gamma 函数：圆盘夹逼、阶乘和尾部估计](/notes/engineering-math-definite-integrals-09/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
