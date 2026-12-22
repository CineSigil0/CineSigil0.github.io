---
title: 高阶导数：莱布尼茨公式、定点递推与系数提取
date: 2026-12-22 10:30:00
description: 从乘积求导的组合数出发，推导反三角函数的高阶递推，计算十三阶导数，并用左右差商检查可导阶数。
categories: [工科数学分析]
tags: [导数与微分, 高阶导数, 莱布尼茨公式, 数学归纳法]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/derivative-leibniz.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 用莱布尼茨公式分配求导次数

对 <script type="math/tex">xe^x</script> 连求两次导数，依次得到 <script type="math/tex">(x+1)e^x</script> 和 <script type="math/tex">(x+2)e^x</script>。如果题目要第十阶导数，能直接写出答案吗？每次多出来的那个 <script type="math/tex">1</script> 从哪里来？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

在十次求导中，最多有几次可以落在因子 <script type="math/tex">x</script> 上而不让这一项变成零？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

十次都落在 <script type="math/tex">e^x</script> 上，留下 <script type="math/tex">xe^x</script>。让其中一次落在 <script type="math/tex">x</script> 上，有十种选法，每种都留下 <script type="math/tex">e^x</script>。若有两次或更多次落在 <script type="math/tex">x</script> 上，那一项就为零。因此第十阶导数是 <script type="math/tex">(x+10)e^x</script>。

同样地，第 <script type="math/tex">n</script> 阶导数是 <script type="math/tex">(x+n)e^x</script>。再对它求一次导数，乘积法则给出 <script type="math/tex">e^x+(x+n)e^x</script>，恰好把常数从 <script type="math/tex">n</script> 推到 <script type="math/tex">n+1</script>。

</details>

### 递归定义里藏着一个邻域

记 <script type="math/tex">f^{(0)}=f</script>，对正整数 <script type="math/tex">n</script>，用 <script type="math/tex">f^{(n)}=(f^{(n-1)})^{\prime}</script> 表示逐次求导。圆括号里的数记录求导次数。取 <script type="math/tex">f(x)=x^3</script>，则 <script type="math/tex">f^{\prime}(x)=3x^2</script>、<script type="math/tex">f^{\prime\prime}(x)=6x</script>。在 <script type="math/tex">x=1</script> 处，<script type="math/tex">f^{(2)}(1)=6</script>，而 <script type="math/tex">[f(1)]^2=1</script>。

要计算 <script type="math/tex">f^{\prime\prime}(x_0)</script>，需要考察

<script type="math/tex; mode=display">\lim_{h\to0}\dfrac{f^{\prime}(x_0+h)-f^{\prime}(x_0)}h.</script>

这要求 <script type="math/tex">f^{\prime}</script> 在 <script type="math/tex">x_0</script> 的某个邻域内有定义。仅给出 <script type="math/tex">f^{\prime}(x_0)</script> 这一个数，还无法写出邻近点的差商。反过来，已知 <script type="math/tex">f^{\prime\prime}(x_0)</script> 存在，也未必能在整个邻域内继续求二阶导数。

### 从一次求导看出第 n 次的规律

以下 <script type="math/tex">n</script> 为正整数。指数函数每求一次导数会多一个因子 <script type="math/tex">\lambda</script>，正弦与余弦每求一次导数相位增加 <script type="math/tex">\dfrac\pi2</script>。

| 函数 | 第 <script type="math/tex">n</script> 阶导数 |
| --- | --- |
| <script type="math/tex">e^{\lambda x}</script> | <script type="math/tex">\lambda^ne^{\lambda x}</script> |
| <script type="math/tex">\sin x</script> | <script type="math/tex">\sin\left(x+n\dfrac\pi2\right)</script> |
| <script type="math/tex">\cos x</script> | <script type="math/tex">\cos\left(x+n\dfrac\pi2\right)</script> |
| <script type="math/tex">\dfrac1{x+a}</script> | <script type="math/tex">\dfrac{(-1)^nn!}{(x+a)^{n+1}}</script> |
| <script type="math/tex">\ln(x+a)</script> | <script type="math/tex">\dfrac{(-1)^{n-1}(n-1)!}{(x+a)^n}</script> |

倒数要求 <script type="math/tex">x\ne-a</script>，实对数要求 <script type="math/tex">x+a\gt 0</script>。对实数幂 <script type="math/tex">x^\mu</script>，在 <script type="math/tex">x\gt 0</script> 时有

<script type="math/tex; mode=display">\begin{gathered}(x^\mu)^{(n)}\\=\mu(\mu-1)\cdots(\mu-n+1)x^{\mu-n}.\end{gathered}</script>

若原式是多项式，就直接按多项式处理零点。比如 <script type="math/tex">a_0x^n+\cdots+a_n</script> 的第 <script type="math/tex">n</script> 阶导数是 <script type="math/tex">n!a_0</script>，更高阶恒等于零。此时无需写出零乘以一个在原点没有定义的负幂。

**练习。** 用数学归纳法验证表中的倒数公式，再推出对数公式。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先核对 <script type="math/tex">n=1</script>。从 <script type="math/tex">k</script> 阶走到 <script type="math/tex">k+1</script> 阶时，分别看符号、阶乘和分母的次数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一次求导得到 <script type="math/tex">-\dfrac1{(x+a)^2}</script>。假设第 <script type="math/tex">k</script> 阶公式成立，下一次只需对 <script type="math/tex">(x+a)^{-(k+1)}</script> 求导。系数再乘 <script type="math/tex">-(k+1)</script>，于是

<script type="math/tex; mode=display">\begin{gathered}(-1)^kk!\cdot[-(k+1)]\\=(-1)^{k+1}(k+1)!.\end{gathered}</script>

分母次数增加到 <script type="math/tex">k+2</script>，归纳完成。对数第一次求导正好得到倒数，再对倒数求 <script type="math/tex">n-1</script> 次导数即可。

</details>

### 组合数为什么会出现在乘积里

设 <script type="math/tex">u,v</script> 在所用邻域内有足够阶的导数。把 <script type="math/tex">n</script> 次求导中的 <script type="math/tex">j</script> 次分给 <script type="math/tex">u</script>，剩下 <script type="math/tex">n-j</script> 次分给 <script type="math/tex">v</script>，可以选出 <script type="math/tex">\binom nj=\dfrac{n!}{j!(n-j)!}</script> 种次序。把相同的项合并，得到莱布尼茨公式。

<script type="math/tex; mode=display">(uv)^{(n)}=\sum_{j=0}^n\binom nj u^{(j)}v^{(n-j)}.</script>

![从零阶到四阶的组合数三角形，两条橙色连线把上一行的两个三合并为六](/images/engineering-math/derivative-leibniz.webp)

图中 <script type="math/tex">n</script> 是总次数，<script type="math/tex">j</script> 是分给第一个因子的次数。标有 <script type="math/tex">n=4</script> 的一行中，橙色圆圈里的 <script type="math/tex">6</script> 来自上方的 <script type="math/tex">3+3</script>。若第一个因子是 <script type="math/tex">x^2</script>，灰色位置对应的导数已经为零，但组合数本身仍然存在。

**证明。** <script type="math/tex">n=1</script> 时就是普通乘积法则。假设第 <script type="math/tex">k</script> 阶成立，对求和式逐项再求一次导数。每个乘积都会产生两项。

- 新的一次落在 <script type="math/tex">u</script> 上，令 <script type="math/tex">i=j+1</script>，系数为 <script type="math/tex">\binom{k}{i-1}</script>。
- 新的一次落在 <script type="math/tex">v</script> 上，令 <script type="math/tex">i=j</script>，系数为 <script type="math/tex">\binom ki</script>。

两类中的同阶项都是 <script type="math/tex">u^{(i)}v^{(k+1-i)}</script>。中间各项的系数相加得到

<script type="math/tex; mode=display">\binom{k}{i-1}+\binom ki=\binom{k+1}i.</script>

首尾各只有一种来源，系数均为一。因此公式对 <script type="math/tex">k+1</script> 阶也成立。例如 <script type="math/tex">\binom32=3</script>，表示三次求导中恰有两次落在第一因子上的三种选法。

### 二次多项式最多留下三项

设 <script type="math/tex">y=x^2e^x</script>。求 <script type="math/tex">n\ge2</script> 时的 <script type="math/tex">y^{(n)}(x)</script> 与 <script type="math/tex">y^{(n)}(0)</script>。为什么在零点只剩一项？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把 <script type="math/tex">x^2</script> 的零阶、一阶、二阶导数排成一行，逐项配上组合数。高于二阶时可以直接停止。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

三个因子依次为 <script type="math/tex">x^2,2x,2</script>，指数函数求任意阶导数仍为 <script type="math/tex">e^x</script>。于是

<script type="math/tex; mode=display">\begin{aligned}y^{(n)}(x)&=e^x(x^2+2nx)\\&\quad+e^xn(n-1).\end{aligned}</script>

将 <script type="math/tex">x=0</script> 代入，前两项消失。恰有两次落在 <script type="math/tex">x^2</script> 上的项给出 <script type="math/tex">2\binom n2=n(n-1)</script>。例如 <script type="math/tex">n=2</script> 时得到 <script type="math/tex">e^x(x^2+4x+2)</script>，在零点的值为 <script type="math/tex">2</script>。

若 <script type="math/tex">n=0</script> 或 <script type="math/tex">1</script>，分别代入原函数及一阶导数，零点的值都为零。求和上限应取 <script type="math/tex">\min\lbrace2,n\rbrace</script>，这样不会引入负阶导数。

</details>

更一般地，若 <script type="math/tex">P_m</script> 是 <script type="math/tex">m</script> 次多项式，<script type="math/tex">a\ne0</script> 且 <script type="math/tex">n\ge m</script>，则

<script type="math/tex; mode=display">\begin{gathered}\dfrac{d^n}{dx^n}\bigl(P_m(x)e^{ax}\bigr)\\=e^{ax}\sum_{j=0}^m\binom nj P_m^{(j)}(x)a^{n-j}.\end{gathered}</script>

至多有 <script type="math/tex">m+1</script> 项非零。若 <script type="math/tex">a=0</script>，原函数就化为多项式，直接求导也避开了边界项的零次幂问题。

### 在指定点利用高重数零点

设 <script type="math/tex">f(x)=(x-a)^mg(x)</script>，其中 <script type="math/tex">g</script> 在 <script type="math/tex">a</script> 附近足够光滑。第一个因子少求几次导数，代入 <script type="math/tex">a</script> 后仍是零。多求几次，它会恒为零。因此 <script type="math/tex">n\ge m</script> 时只有 <script type="math/tex">j=m</script> 这一项可能留下。

<script type="math/tex; mode=display">f^{(n)}(a)=\dfrac{n!}{(n-m)!}g^{(n-m)}(a).</script>

若 <script type="math/tex">n\lt m</script>，结果为零。这个观察还允许我们给原函数加上一项，让目标导数保持不变，同时把表达式化简。

**练习。** 在 <script type="math/tex">x=1</script> 处求 <script type="math/tex">(1+\sqrt x)^{2n+2}</script> 的第 <script type="math/tex">n</script> 阶导数。为什么加上 <script type="math/tex">(1-\sqrt x)^{2n+2}</script> 反而容易？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

有理化 <script type="math/tex">1-\sqrt x</script>。两式相加后，二项式展开中的奇数次根号会相互抵消。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

因为 <script type="math/tex">1-\sqrt x=\dfrac{1-x}{1+\sqrt x}</script>，新增项含有因子 <script type="math/tex">(x-1)^{2n+2}</script>，且余下因子在 <script type="math/tex">1</script> 附近光滑。因此它在 <script type="math/tex">1</script> 处的第 <script type="math/tex">n</script> 阶导数为零。

相加后得到多项式 <script type="math/tex">2\sum_{j=0}^{n+1}\binom{2n+2}{2j}x^j</script>。求 <script type="math/tex">n</script> 次导数只剩 <script type="math/tex">j=n,n+1</script> 两项，代入 <script type="math/tex">1</script> 得

<script type="math/tex; mode=display">\begin{gathered}2n!\left[\binom{2n+2}2+n+1\right]\\=4(n+1)^2n!.\end{gathered}</script>

</details>

### 分母可拆时先做部分分式

当 <script type="math/tex">a\ne b</script> 且 <script type="math/tex">x</script> 避开 <script type="math/tex">a,b</script>，有

<script type="math/tex; mode=display">\begin{gathered}\dfrac1{(x-a)(x-b)}\\=\dfrac1{a-b}\left(\dfrac1{x-a}-\dfrac1{x-b}\right).\end{gathered}</script>

右边两项都能用倒数公式。例如 <script type="math/tex">\dfrac1{x(x+1)}=\dfrac1x-\dfrac1{x+1}</script>，原定义域仍要排除 <script type="math/tex">0,-1</script>。分母没有实根时，可以改用后面的小步长展开。

## 定点递推、系数提取与可导阶数

### 指数函数怎样隔一阶递推

令 <script type="math/tex">y=e^{x^2}</script>，记 <script type="math/tex">a_n=y^{(n)}(0)</script>。求所有奇数阶、偶数阶的 <script type="math/tex">a_n</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先写 <script type="math/tex">y^{\prime}=2xy</script>。对右边求 <script type="math/tex">n</script> 次导数时，只有零次或一次求导能落在 <script type="math/tex">x</script> 上。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

对两边再求 <script type="math/tex">n\ge1</script> 次导数，得到

<script type="math/tex; mode=display">y^{(n+1)}=2xy^{(n)}+2ny^{(n-1)}.</script>

代入零点后，有 <script type="math/tex">a_{n+1}=2na_{n-1}</script>。初值为 <script type="math/tex">a_0=1,a_1=0</script>。奇数阶从零出发，始终为零。偶数阶依次乘上 <script type="math/tex">2,6,10,\ldots,4m-2</script>，所以对 <script type="math/tex">m\ge1</script> 有

<script type="math/tex; mode=display">\begin{aligned}a_{2m}&=2^m(2m-1)!!\\&=\dfrac{(2m)!}{m!}.\end{aligned}</script>

这里 <script type="math/tex">(2m-1)!!</script> 表示所有不超过 <script type="math/tex">2m-1</script> 的正奇数之积。把 <script type="math/tex">(2m)!</script> 的偶数因子提出，恰好得到 <script type="math/tex">2^mm!</script>。最后一个阶乘公式在 <script type="math/tex">m=0</script> 也成立。

代入前两步得到 <script type="math/tex">y^{\prime\prime}(0)=2</script>、<script type="math/tex">y^{(4)}(0)=12</script>。整个推导只用了有限次求导与归纳。

</details>

如果已知 <script type="math/tex">f^{\prime}=f^2</script>，还可以直接观察幂次。由 <script type="math/tex">(f^m)^{\prime}=mf^{m-1}f^{\prime}=mf^{m+1}</script>，每次求导都使幂次增加一，系数乘上原来的幂次。归纳可得 <script type="math/tex">f^{(n)}=n!f^{n+1}</script>。

### 反正切与反正弦平方的递推有何区别

**反正切。** 设 <script type="math/tex">y=\arctan x</script>。将分母移到左边，得到 <script type="math/tex">(1+x^2)y^{\prime}=1</script>。对两边求 <script type="math/tex">k\ge1</script> 次导数，代入零点。<script type="math/tex">x^2</script> 本身及一阶导数都消失，二阶导数贡献 <script type="math/tex">2\binom k2</script>，因此

<script type="math/tex; mode=display">\begin{gathered}y^{(k+1)}(0)\\=-k(k-1)y^{(k-1)}(0).\end{gathered}</script>

当 <script type="math/tex">k=1</script> 时直接由一次求导得 <script type="math/tex">y^{\prime\prime}(0)=0</script>，不需要写二次分配项。结合 <script type="math/tex">y(0)=0</script>、<script type="math/tex">y^{\prime}(0)=1</script>，得

<script type="math/tex; mode=display">\begin{aligned}y^{(2m)}(0)&=0,\\y^{(2m+1)}(0)&=(-1)^m(2m)!.\end{aligned}</script>

例如 <script type="math/tex">y^{\prime\prime\prime}(0)=-2</script>。若把目标阶数记作 <script type="math/tex">n</script>，递推系数就写成 <script type="math/tex">-(n-1)(n-2)</script>。

**反正弦平方。** 令 <script type="math/tex">z=(\arcsin x)^2</script>，其中 <script type="math/tex">|x|\lt 1</script>。求 <script type="math/tex">c_k=z^{(k)}(0)</script> 的递推式与通项。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

从 <script type="math/tex">\sqrt{1-x^2}\thinspace z^{\prime}=2\arcsin x</script> 出发。再求一次导数，乘回根号，使方程只剩多项式系数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

得到 <script type="math/tex">(1-x^2)z^{\prime\prime}-xz^{\prime}=2</script>。先读出 <script type="math/tex">c_0=c_1=0,c_2=2</script>。对方程求 <script type="math/tex">k\ge1</script> 次导，先不代零，完整等式为

<script type="math/tex; mode=display">\begin{gathered}(1-x^2)z^{(k+2)}\\{}-(2k+1)xz^{(k+1)}\\{}-k^2z^{(k)}=0.\end{gathered}</script>

中间项的 <script type="math/tex">-2k</script> 来自对 <script type="math/tex">1-x^2</script> 求一次导数，另一个 <script type="math/tex">-1</script> 来自 <script type="math/tex">-xz^{\prime}</script>。最后一项系数是 <script type="math/tex">-k(k-1)-k</script>。若过早代零，就看不出中间项是否漏算。

代零得到 <script type="math/tex">c_{k+2}=k^2c_k</script>。例如 <script type="math/tex">c_4=8</script>、<script type="math/tex">c_6=128</script>。奇数阶全为零。对 <script type="math/tex">m\ge1</script>，偶数阶为

<script type="math/tex; mode=display">c_{2m}=2^{2m-1}[(m-1)!]^2.</script>

</details>

### 第两千阶导数也能从低阶等式算起

若 <script type="math/tex">f^{\prime}(x)=(1+x^2)^{-\frac12}</script>，求 <script type="math/tex">f^{(2000)}(0)</script>。能否不写出 <script type="math/tex">f</script> 的显式表达式？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先将导数平方，再去掉分母。留意 <script type="math/tex">f^{\prime}</script> 始终为正。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

对 <script type="math/tex">(1+x^2)(f^{\prime})^2=1</script> 求导，约去 <script type="math/tex">2f^{\prime}</script>，得 <script type="math/tex">(1+x^2)f^{\prime\prime}+xf^{\prime}=0</script>。令 <script type="math/tex">a_n=f^{(n)}(0)</script>，将方程求 <script type="math/tex">n-2</script> 次导再代零。对 <script type="math/tex">n\ge3</script>，

<script type="math/tex; mode=display">\begin{gathered}a_n+[(n-2)(n-3)\\{}+(n-2)]a_{n-2}=0.\end{gathered}</script>

两个系数分别来自对 <script type="math/tex">x^2</script> 求两次导、对 <script type="math/tex">x</script> 求一次导。整理为 <script type="math/tex">a_n=-(n-2)^2a_{n-2}</script>。由 <script type="math/tex">a_1=1,a_2=0</script> 得 <script type="math/tex">a_3=-1,a_5=9</script>。从 <script type="math/tex">a_2</script> 开始的偶数阶全为零，所以 <script type="math/tex">a_{2000}=0</script>。

</details>

### 十三阶导数为什么会算错符号

求 <script type="math/tex">f(x)=\sqrt[3]{\sin(x^3)}</script> 在零点的十三阶导数。实立方根在零点的导数公式不能直接套用，先把零因子提出。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

写成 <script type="math/tex">x\left(\dfrac{\sin(x^3)}{x^3}\right)^{\frac13}</script>。外面已有一个 <script type="math/tex">x</script>，里面只需找十二次项。六次项的平方也会贡献十二次项。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

括号里的商在零点补为一后光滑，且在零附近为正。令它等于 <script type="math/tex">1+v</script>，则

<script type="math/tex; mode=display">v=-\dfrac{x^6}6+\dfrac{x^{12}}{120}+O(x^{18}).</script>

外层展开为

<script type="math/tex; mode=display">\begin{gathered}(1+v)^{\frac13}\\=1+\dfrac v3-\dfrac{v^2}9+O(v^3).\end{gathered}</script>

十二次项有两个来源。一次项贡献 <script type="math/tex">\dfrac1{360}</script>，二次项贡献 <script type="math/tex">-\dfrac1{324}</script>。合计为 <script type="math/tex">-\dfrac1{3240}</script>。乘回 <script type="math/tex">x</script>，再把系数乘以阶乘，得到

<script type="math/tex; mode=display">f^{(13)}(0)=-\dfrac{13!}{3240}.</script>

只用外层的一次近似会保留较小的正项，丢掉较大的负项。

</details>

### 分母没有实根，如何只用实数提取系数

取 <script type="math/tex">f(x)=\dfrac1{x^2+a^2}</script>。固定一个使 <script type="math/tex">D=x^2+a^2\gt 0</script> 的点，用 <script type="math/tex">h</script> 表示增量，令 <script type="math/tex">u=\dfrac{2xh+h^2}D</script>。于是

<script type="math/tex; mode=display">f(x+h)=\dfrac1D\cdot\dfrac1{1+u}.</script>

对第二个因子只用有限等比和，保留到 <script type="math/tex">(-u)^n</script>，余项为 <script type="math/tex">\dfrac{(-u)^{n+1}}{1+u}</script>。因为 <script type="math/tex">u=O(h)</script>，余项除以 <script type="math/tex">h^n</script> 后趋于零。原函数在该点附近光滑，故 <script type="math/tex">h^n</script> 的系数乘 <script type="math/tex">n!</script> 就给出第 <script type="math/tex">n</script> 阶导数。

**先算三阶。** 在 <script type="math/tex">1-u+u^2-u^3</script> 中，<script type="math/tex">u^2</script> 要选一次 <script type="math/tex">2xh</script> 和一次 <script type="math/tex">h^2</script>，有两种次序。<script type="math/tex">-u^3</script> 则要连续三次选 <script type="math/tex">2xh</script>。乘上最外面的 <script type="math/tex">\dfrac1D</script> 后，

<script type="math/tex; mode=display">f^{\prime\prime\prime}(x)=3!\left(\dfrac{4x}{D^3}-\dfrac{8x^3}{D^4}\right).</script>

**再算任意阶。** 从 <script type="math/tex">k</script> 个括号里各挑一次项，初始次数为 <script type="math/tex">k</script>。要凑到 <script type="math/tex">n</script> 次，需把其中 <script type="math/tex">n-k</script> 个改选二次项，因此 <script type="math/tex">0\le n-k\le k</script>。第 <script type="math/tex">k</script> 项贡献的系数为

<script type="math/tex; mode=display">C_k=\dfrac{(-1)^k\binom{k}{n-k}(2x)^{2k-n}}{D^{k+1}}.</script>

把所有能凑出 <script type="math/tex">h^n</script> 的选择相加，就有

<script type="math/tex; mode=display">f^{(n)}(x)=n!\sum_{k=\lceil\frac n2\rceil}^n C_k.</script>

下限表示向上取整。例如 <script type="math/tex">n=5</script> 时从 <script type="math/tex">k=3</script> 开始。零次幂对应多项式的常数项一。若 <script type="math/tex">a\ne0</script>，取 <script type="math/tex">x=0</script> 检验，奇数阶全部消失，与偶性一致。

### 参数与反函数求高阶导，要先查什么

在二阶连续可导的参数分支上，若 <script type="math/tex">x^{\prime}(t)\ne0</script>，每次对 <script type="math/tex">x</script> 求导都要先对 <script type="math/tex">t</script> 求导再除以 <script type="math/tex">x^{\prime}(t)</script>。以下撇号表示对 <script type="math/tex">t</script> 的导数。

<script type="math/tex; mode=display">\begin{aligned}\dfrac{dy}{dx}&=\dfrac{y^{\prime}}{x^{\prime}},\\\dfrac{d^2y}{dx^2}&=\dfrac1{x^{\prime}}\dfrac d{dt}\left(\dfrac{y^{\prime}}{x^{\prime}}\right)\\&=\dfrac{x^{\prime}y^{\prime\prime}-y^{\prime}x^{\prime\prime}}{(x^{\prime})^3}.\end{aligned}</script>

商法则给分母贡献两次幂，换回自变量再增加一次。若 <script type="math/tex">x^{\prime}=0</script>，先检查切向量和局部分支。隐式关系则可保留未除分母的一阶等式，求导完再代点。

**反例。** 取 <script type="math/tex">f(x)=x+|x|^3</script>，限制 <script type="math/tex">|x|\lt \dfrac12</script>。它二阶连续可导，且 <script type="math/tex">f^{\prime}(0)=1</script>。反函数 <script type="math/tex">x=g(y)</script> 在零点是否有三阶导数？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

写出 <script type="math/tex">g^{\prime\prime}(y)</script>，再从左右两侧计算它在零点的差商。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

有 <script type="math/tex">f^{\prime}(x)=1+3x|x|\gt 0</script>，可以局部反解。由 <script type="math/tex">f^{\prime\prime}(x)=6|x|</script> 得 <script type="math/tex">g^{\prime\prime}(0)=0</script>，并且

<script type="math/tex; mode=display">g^{\prime\prime}(y)=-\dfrac{6|x|}{[f^{\prime}(x)]^3}.</script>

因为 <script type="math/tex">\dfrac{f(x)}x\to1</script> 且 <script type="math/tex">f^{\prime}(x)\to1</script>，所以 <script type="math/tex">\dfrac{g^{\prime\prime}(y)-g^{\prime\prime}(0)}y</script> 的右极限是 <script type="math/tex">-6</script>，左极限是 <script type="math/tex">6</script>。三阶导数不存在。原函数在零点的二阶导数也有折角，已有条件只能保证到二阶。

</details>

### 练习一　乘上高重数零点能消除几阶跳跃

设 <script type="math/tex">u</script> 在零点左右分别能延拓为二阶连续可导的函数，延拓值为 <script type="math/tex">a_-,a_+</script>，且 <script type="math/tex">a_-\ne a_+</script>。当 <script type="math/tex">x\ne0</script> 时令 <script type="math/tex">f_m(x)=x^mu(x)</script>，并补定 <script type="math/tex">f_m(0)=0</script>。

1. 证明 <script type="math/tex">f_2^{\prime}</script> 在零点连续，而 <script type="math/tex">f_2^{\prime\prime}(0)</script> 不存在。
2. 求 <script type="math/tex">f_3^{\prime\prime}(0)</script>，判断 <script type="math/tex">f_3^{(3)}(0)</script> 是否存在。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分别计算非零处的导函数和零点差商。两侧延拓保证 <script type="math/tex">u,u^{\prime},u^{\prime\prime}</script> 在相应一侧靠近零点时有界。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当 <script type="math/tex">m=2</script> 时，零点的一阶差商为 <script type="math/tex">xu(x)\to0</script>，故 <script type="math/tex">f_2^{\prime}(0)=0</script>。在两侧有 <script type="math/tex">f_2^{\prime}=2xu+x^2u^{\prime}\to0</script>，一阶导数连续。再除以 <script type="math/tex">x</script>，所得二阶差商趋于 <script type="math/tex">2a_\pm</script>，两侧不同。

当 <script type="math/tex">m=3</script> 时同样有 <script type="math/tex">f_3^{\prime}(0)=0</script>。非零处 <script type="math/tex">f_3^{\prime}=3x^2u+x^3u^{\prime}</script>，除以 <script type="math/tex">x</script> 后趋于零，所以 <script type="math/tex">f_3^{\prime\prime}(0)=0</script>。再求导得

<script type="math/tex; mode=display">f_3^{\prime\prime}=6xu+6x^2u^{\prime}+x^3u^{\prime\prime}.</script>

将它除以 <script type="math/tex">x</script>，两侧分别趋于 <script type="math/tex">6a_-</script> 和 <script type="math/tex">6a_+</script>，故三阶导数不存在。多乘一个 <script type="math/tex">x</script>，原来两侧的差异就晚一阶出现。

</details>

### 练习二　偶函数的奇阶导数一定为零吗

设 <script type="math/tex">f_a(x)=|x|(e^{x^2}-1-ax^2)</script>，其中 <script type="math/tex">a</script> 为实数。下列哪一项成立？

- A　函数为偶函数，零点三阶导数存在当且仅当 <script type="math/tex">a=1</script>，且此时四阶导数为零。
- B　函数为奇函数。
- C　对任意 <script type="math/tex">a</script>，零点三阶导数都等于零。
- D　当 <script type="math/tex">a=1</script> 时，零点四阶导数不存在。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

两侧表达式分别可以解析延拓。先比较三次项的系数，消掉这一项以后再看下一项。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

选 A。所有因子都是偶函数，且乘积并非恒为零，排除 B。右侧展开为

<script type="math/tex; mode=display">(1-a)x^3+\dfrac{x^5}2+O(x^7).</script>

左侧各项的符号相反。两支的函数值与前两阶导数都在零点接合。三阶左、右差商极限分别为 <script type="math/tex">-6(1-a)</script> 与 <script type="math/tex">6(1-a)</script>，当且仅当 <script type="math/tex">a=1</script> 时相等。取 <script type="math/tex">a=0</script> 即可排除 C。

当 <script type="math/tex">a=1</script> 时，两支从五次项开始，逐阶拼接可知四阶导数存在且为零，排除 D。偶性只能确定已经存在的奇阶导数在零点的值。

</details>

[上一篇：微分与误差：线性近似、弹性和相关变化率](/notes/engineering-math-derivatives-03/) · [下一篇：导数证明题：差商、反例与函数方程](/notes/engineering-math-derivatives-05/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
