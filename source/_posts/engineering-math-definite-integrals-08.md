---
title: Wallis 公式与区间再现：三角幂递推和对称换元
date: 2027-01-01 10:30:01
description: 比较关于中点对称的两条竖线，推导正弦幂积分的递推式，计算带权积分，并用相邻项夹出 Wallis 极限的首阶误差。
categories: [工科数学分析]
tags: [定积分, Wallis公式, 对称换元, 双阶乘]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/wallis-reflection.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

把区间 <script type="math/tex">[0,\frac\pi2]</script> 沿中点对折。左图的两根橙线一样高，右图的却相差很大。这个差别决定了积分里的因子 <script type="math/tex">x</script> 能不能直接换成 <script type="math/tex">\frac\pi4</script>。

![左图正弦余弦乘积的两条对称竖线等高，右图正弦平方的两条竖线高度不同](/images/engineering-math/wallis-reflection.webp)

*图 1　两根竖线分别位于 <script type="math/tex">\frac\pi8</script> 和 <script type="math/tex">\frac{3\pi}8</script>。虚线标出区间中点。两图纵轴刻度不同，比较时只看同一张图里的两根线。*

先试着算 <script type="math/tex">I=\int_0^{\frac\pi2}x\sin x\cos x\thinspace \mathrm dx</script>。若把 <script type="math/tex">\sin x\cos x</script> 换成 <script type="math/tex">\sin^2x</script>，还能沿用同一个步骤吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

作 <script type="math/tex">u=\frac\pi2-x</script>。先观察正弦和余弦怎样互换，再把换元前后的式子相加。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

反射后，<script type="math/tex">\sin x\cos x</script> 保持不变，两个线性因子相加恒为 <script type="math/tex">\frac\pi2</script>，所以

<script type="math/tex; mode=display">\begin{gathered}2I=\frac\pi2\int_0^{\frac\pi2}\sin x\cos x\thinspace \mathrm dx\\=\frac\pi2\left[\frac{\sin^2x}2\right]_0^{\frac\pi2}=\frac\pi4.\end{gathered}</script>

因此 <script type="math/tex">I=\frac\pi8</script>。而 <script type="math/tex">\sin^2x</script> 会变成 <script type="math/tex">\cos^2x</script>，不能像刚才那样提出相同的因子。右图中较高的竖线配上了较大的横坐标，所以直接用中点会低估结果。

</details>

## 正弦幂积分的递推与 Wallis 极限

### 为什么每次降低两次幂

固定积分区间，令非负整数 <script type="math/tex">n</script> 表示正弦的幂次。

<script type="math/tex; mode=display">I_n=\int_0^{\frac\pi2}\sin^n x\thinspace \mathrm dx.</script>

先记下两个起点。<script type="math/tex">n=0</script> 时积分的是常数 <script type="math/tex">1</script>，所以 <script type="math/tex">I_0=\frac\pi2</script>。<script type="math/tex">n=1</script> 时直接积分，<script type="math/tex">I_1=[-\cos x]_0^{\frac\pi2}=1</script>。

现在设 <script type="math/tex">n\ge2</script>。拆出一个 <script type="math/tex">\sin x\thinspace \mathrm dx</script> 作分部积分，把 <script type="math/tex">\sin^{n-1}x</script> 留给微分。边界项为

<script type="math/tex; mode=display">[-\sin^{n-1}x\cos x]_0^{\frac\pi2}=0.</script>

上限处余弦为零，下限处正弦的幂为正，故两项都消失。若 <script type="math/tex">n=1</script>，下限处留下的是常数因子，这正是递推要停下来的地方。

微分产生一个 <script type="math/tex">\cos x</script>，与原函数里的另一个余弦相乘。用 <script type="math/tex">\cos^2x=1-\sin^2x</script>，就会同时出现原次数和低两次的积分。

<script type="math/tex; mode=display">\begin{gathered}\frac{I_n}{n-1}\\=\int_0^{\frac\pi2}\sin^{n-2}x\cos^2x\thinspace \mathrm dx\\=I_{n-2}-I_n.\end{gathered}</script>

移项得到

<script type="math/tex; mode=display">\begin{gathered}nI_n=(n-1)I_{n-2},\\ I_n=\frac{n-1}{n}I_{n-2}.\end{gathered}</script>

### 两条递推链与双阶乘

把偶数和奇数分开写，可以直接看出答案里什么时候有 <script type="math/tex">\pi</script>。

| 幂次 | 偶数链 | 奇数链 |
| --- | --- | --- |
| 初值 | <script type="math/tex">I_0=\frac\pi2</script> | <script type="math/tex">I_1=1</script> |
| 第一次 | <script type="math/tex">I_2=\frac\pi4</script> | <script type="math/tex">I_3=\frac23</script> |
| 第二次 | <script type="math/tex">I_4=\frac{3\pi}{16}</script> | <script type="math/tex">I_5=\frac8{15}</script> |
| 第三次 | <script type="math/tex">I_6=\frac{5\pi}{32}</script> | <script type="math/tex">I_7=\frac{16}{35}</script> |

例如 <script type="math/tex">I_4=\frac34\cdot\frac12 I_0</script>，分子是连续奇数，分母是连续偶数。双阶乘按步长二连乘，例如 <script type="math/tex">6!!=6\cdot4\cdot2</script>，<script type="math/tex">5!!=5\cdot3\cdot1</script>。约定 <script type="math/tex">0!!=(-1)!!=1</script>，使下式也能表示初值。

记 <script type="math/tex">D_n=\frac{(n-1)!!}{n!!}</script>。Wallis 公式可以写为

<script type="math/tex; mode=display">I_n=\begin{cases}D_n\cdot\frac\pi2,&n=2k,\\D_n,&n=2k+1.\end{cases}</script>

这里 <script type="math/tex">k</script> 为非负整数。遇到余弦幂时，令 <script type="math/tex">t=\frac\pi2-x</script>，上下限反转与微分中的负号抵消，因而

<script type="math/tex; mode=display">\int_0^{\frac\pi2}\cos^n x\thinspace \mathrm dx=I_n.</script>

**自测。** 不展开六次幂，计算 <script type="math/tex">\int_0^{\frac\pi2}\cos^6x\thinspace \mathrm dx</script>。如果误把终点写成 <script type="math/tex">I_1</script>，结果会少掉什么？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

余弦先换成正弦，再沿 <script type="math/tex">6,4,2,0</script> 往下走。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

计算得到 <script type="math/tex">\frac56\cdot\frac34\cdot\frac12\cdot\frac\pi2=\frac{5\pi}{32}</script>。若把最后的 <script type="math/tex">I_0</script> 误当成 <script type="math/tex">I_1</script>，就丢掉了因子 <script type="math/tex">\frac\pi2</script>。正弦幂次非负时，增大幂次不会增大积分值，因而还可用 <script type="math/tex">I_7\lt I_6\lt I_5</script> 复核。

</details>

### 用相邻两项夹出极限

在 <script type="math/tex">[0,\frac\pi2]</script> 上，正弦的取值介于零与一之间。对 <script type="math/tex">m\ge1</script>，增加一次幂只会使曲线降低。因此 <script type="math/tex">I_{m+1}\le I_m\le I_{m-1}</script>。再利用 <script type="math/tex">I_{m+1}=\frac{m}{m+1}I_{m-1}</script>，得到

<script type="math/tex; mode=display">\frac m{m+1}\le\frac{I_m}{I_{m-1}}\le1.</script>

两端都趋于 <script type="math/tex">1</script>。还差一个量，才能由比值判断每个积分的大小。把递推式两边同乘 <script type="math/tex">I_{m-1}</script>，得到

<script type="math/tex; mode=display">mI_mI_{m-1}=(m-1)I_{m-1}I_{m-2}.</script>

一直退回 <script type="math/tex">I_1I_0</script>，可知 <script type="math/tex">mI_mI_{m-1}=\frac\pi2</script>。将这个恒等式乘刚才的比值，得到

<script type="math/tex; mode=display">mI_m^2=\frac\pi2\frac{I_m}{I_{m-1}}\longrightarrow\frac\pi2.</script>

于是 <script type="math/tex">I_m\sim\sqrt{\frac\pi{2m}}</script>。取 <script type="math/tex">m=2n+1</script>，由奇数链有

<script type="math/tex; mode=display">\begin{gathered}I_{2n+1}=\frac{(2n)!!}{(2n+1)!!},\\mI_m^2=\frac1{2n+1}\left[\frac{(2n)!!}{(2n-1)!!}\right]^2.\end{gathered}</script>

### 进阶练习　误差的首项是多少

记 <script type="math/tex">P_n=\frac1{2n+1}\left[\frac{(2n)!!}{(2n-1)!!}\right]^2</script>。已经知道 <script type="math/tex">P_n\to\frac\pi2</script>，进一步求

<script type="math/tex; mode=display">\lim_{n\to\infty}(2n+1)\left(\frac\pi2-P_n\right).</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

设 <script type="math/tex">m=2n+1</script>，令 <script type="math/tex">J_m=I_{m-1}-I_m</script>。先把误差写成 <script type="math/tex">mI_mJ_m</script>。单个差不好求，但两个相邻的差相加后，恰好能用降两次幂的递推式。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

差 <script type="math/tex">J_m</script> 是 <script type="math/tex">\sin^{m-1}t(1-\sin t)</script> 在 <script type="math/tex">[0,\frac\pi2]</script> 上的积分。这个被积函数非负，且随 <script type="math/tex">m</script> 增大而减小，故 <script type="math/tex">J_m</script> 递减。

对 <script type="math/tex">m\ge2</script>，把 <script type="math/tex">J_m</script> 与后一项平均，得到下界。与前一项平均，得到上界。

<script type="math/tex; mode=display">\begin{gathered}\frac{J_m+J_{m+1}}2=\frac{I_{m-1}}{2(m+1)},\\\frac{J_{m-1}+J_m}2=\frac{I_m}{2(m-1)}.\end{gathered}</script>

例如第一行的分子等于 <script type="math/tex">I_{m-1}-I_{m+1}</script>，代入 <script type="math/tex">I_{m+1}=\frac m{m+1}I_{m-1}</script> 就得到右边。

由于 <script type="math/tex">\frac\pi2=mI_mI_{m-1}</script>，目标量为 <script type="math/tex">m^2I_mJ_m</script>。将上下界同乘 <script type="math/tex">m^2 I_m</script> 后得到

<script type="math/tex; mode=display">\begin{gathered}\frac\pi4\frac m{m+1}\le m^2I_mJ_m\\\le\frac{m}{2(m-1)}\cdot mI_m^2.\end{gathered}</script>

两端都趋于 <script type="math/tex">\frac\pi4</script>。这说明所求极限为 <script type="math/tex">\frac\pi4</script>，也给出了误差的首项 <script type="math/tex">\frac\pi2-P_n\sim\frac{\pi}{4(2n+1)}</script>。

</details>

## 区间反射、倍角换元与周期平移

### 四分之一周期怎样扩到整周期

先把 <script type="math/tex">[\frac\pi2,\pi]</script> 反射到 <script type="math/tex">[0,\frac\pi2]</script>。由于 <script type="math/tex">\sin(\pi-t)=\sin t</script>，左右两半的积分相等。

<script type="math/tex; mode=display">\int_0^\pi\sin^n x\thinspace \mathrm dx=2I_n.</script>

再把后半周期平移回前半周期。<script type="math/tex">\sin(t+\pi)=-\sin t</script>，所以后半段积分是前半段的 <script type="math/tex">(-1)^n</script> 倍。

<script type="math/tex; mode=display">\begin{gathered}\int_0^{2\pi}\sin^n x\thinspace \mathrm dx\\=2\bigl(1+(-1)^n\bigr)I_n.\end{gathered}</script>

当 <script type="math/tex">n</script> 为偶数时，结果为 <script type="math/tex">4I_n</script>。当 <script type="math/tex">n</script> 为奇数时，结果为零。也可把积分区间平移到 <script type="math/tex">[-\pi,\pi]</script> 再用奇偶性判断。

**练习。** <script type="math/tex">\sin^3x</script> 在一个整周期上的有向积分为零。曲线和横轴之间的总面积是多少？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

平移半个周期后，绝对值是否会变号？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取绝对值后四段面积相同，因此 <script type="math/tex">\int_0^{2\pi}|\sin^3x|\thinspace \mathrm dx=4I_3=\frac83</script>。正负两部分各有面积 <script type="math/tex">\frac43</script>，只有在计算有向积分时才抵消。

</details>

### 什么时候可以用中点代替线性因子

在 <script type="math/tex">[a,b]</script> 上取可积函数 <script type="math/tex">g</script>，假设 <script type="math/tex">g(a+b-x)=g(x)</script>。记 <script type="math/tex">J=\int_a^b xg(x)\thinspace \mathrm dx</script>。反射后积分又回到原区间，这种做法叫区间再现。

<script type="math/tex; mode=display">\begin{gathered}J=\int_a^b(a+b-x)g(x)\thinspace \mathrm dx,\\2J=(a+b)\int_a^b g(x)\thinspace \mathrm dx.\end{gathered}</script>

一对横坐标的平均数就是中点，两处的函数值又相同，所以整段积分里可以把 <script type="math/tex">x</script> 换成 <script type="math/tex">\frac{a+b}2</script>。这里没有要求 <script type="math/tex">g</script> 非负，也不需要除以 <script type="math/tex">\int_a^b g</script>。

在 <script type="math/tex">[0,\pi]</script> 上，若 <script type="math/tex">g(x)=f(\sin x)</script> 且可积，对称条件自动满足。于是

<script type="math/tex; mode=display">\begin{gathered}\int_0^\pi x\sin^n x\thinspace \mathrm dx\\=\frac\pi2\cdot2I_n=\pi I_n.\end{gathered}</script>

偶数次结果是 <script type="math/tex">D_n\frac{\pi^2}2</script>，奇数次结果是 <script type="math/tex">D_n\pi</script>。例如 <script type="math/tex">n=1</script> 时是 <script type="math/tex">\pi</script>，<script type="math/tex">n=2</script> 时是 <script type="math/tex">\frac{\pi^2}4</script>。

**反例。** 取 <script type="math/tex">g(x)=x</script>，还可以在 <script type="math/tex">[0,\pi]</script> 上把外面的 <script type="math/tex">x</script> 换成中点吗？图 1 右侧的积分又相差多少？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先直接计算 <script type="math/tex">\int_0^\pi x^2\thinspace \mathrm dx</script>。右图则利用 <script type="math/tex">\sin^2x=\frac12(1-\cos 2x)</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一问的真实值为 <script type="math/tex">\frac{\pi^3}3</script>，换成中点后只得到 <script type="math/tex">\frac\pi2\int_0^\pi x\thinspace \mathrm dx=\frac{\pi^3}4</script>。核函数并不关于中点对称。

第二问分部积分得 <script type="math/tex">\int_0^{\frac\pi2}x\cos 2x\thinspace \mathrm dx=-\frac12</script>，于是

<script type="math/tex; mode=display">\int_0^{\frac\pi2}x\sin^2x\thinspace \mathrm dx=\frac{\pi^2}{16}+\frac14.</script>

若直接使用中点，只会得到 <script type="math/tex">\frac\pi4 I_2=\frac{\pi^2}{16}</script>，恰好少了 <script type="math/tex">\frac14</script>。

</details>

### 同次正弦余弦乘积，两条路线核对系数

记 <script type="math/tex">K_n=\int_0^{\frac\pi2}\sin^n x\cos^n x\thinspace \mathrm dx</script>，其中 <script type="math/tex">n</script> 为非负整数。利用 <script type="math/tex">\sin x\cos x=\frac12\sin 2x</script>，令 <script type="math/tex">t=2x</script>。

<script type="math/tex; mode=display">\begin{gathered}K_n=\frac1{2^n}\int_0^{\frac\pi2}\sin^n(2x)\thinspace \mathrm dx\\=\frac1{2^{n+1}}\int_0^\pi\sin^n t\thinspace \mathrm dt\\=\frac{I_n}{2^n}.\end{gathered}</script>

这里有两个容易漏掉的系数。换元带来 <script type="math/tex">\frac12</script>，区间从四分之一周期扩到半周期又带来 <script type="math/tex">2</script>。两者相消，最后只剩倍角公式中的 <script type="math/tex">\frac1{2^n}</script>。

也可令 <script type="math/tex">u=\sin^2x</script>，则 <script type="math/tex">\mathrm du=2\sin x\cos x\thinspace \mathrm dx</script>。记 <script type="math/tex">s=\frac{n+1}2\gt 0</script>，得到

<script type="math/tex; mode=display">\begin{gathered}K_n=\frac12\int_0^1u^{s-1}(1-u)^{s-1}\thinspace \mathrm du\\=\frac12B(s,s).\end{gathered}</script>

这就是用 Beta 积分复核的办法。即使 <script type="math/tex">n=0</script>，此时 <script type="math/tex">s=\frac12</script>，两个端点的奇性也都可积。

### 综合例题　先消去权重，再降低幂次

求 <script type="math/tex">\int_0^{\frac\pi2}x\sin^4x\cos^4x\thinspace \mathrm dx</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

反射后正弦与余弦互换。两者的幂次完全相同，先去掉线性因子，再使用 <script type="math/tex">K_4</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

关于 <script type="math/tex">\frac\pi4</script> 反射，乘积不变。原式等于 <script type="math/tex">\frac\pi4K_4</script>。由递推 <script type="math/tex">I_4=\frac34I_2=\frac{3\pi}{16}</script>，所以

<script type="math/tex; mode=display">\begin{gathered}K_4=\frac{I_4}{16}=\frac{3\pi}{256},\\\frac\pi4K_4=\frac{3\pi^2}{1024}.\end{gathered}</script>

用 Beta 积分复核时，利用 <script type="math/tex">B(s,s)=\frac{\Gamma(s)^2}{\Gamma(2s)}</script> 和 <script type="math/tex">\Gamma(a+1)=a\Gamma(a)</script>（<script type="math/tex">a\gt 0</script>）。由 <script type="math/tex">\Gamma(\frac12)=\sqrt\pi</script> 可得 <script type="math/tex">\Gamma(\frac52)=\frac{3\sqrt\pi}4</script>，而 <script type="math/tex">\Gamma(5)=24</script>，所以

<script type="math/tex; mode=display">K_4=\frac12 B\left(\frac52,\frac52\right)=\frac{3\pi}{256}.</script>

若改成 <script type="math/tex">\sin^2x\cos^4x</script>，反射后两种幂次对调，不能直接套用中点替换。

</details>

### 积分区间平移，哪些量保持不变

对于连续函数 <script type="math/tex">f</script> 和固定的 <script type="math/tex">T\gt 0</script>，令 <script type="math/tex">H(a)=\int_a^{a+T}f(t)\thinspace \mathrm dt</script>。对移动的两个端点同时求导，得到

<script type="math/tex; mode=display">H^{\prime}(a)=f(a+T)-f(a).</script>

若 <script type="math/tex">T</script> 是周期，导数恒为零，故任意一段长 <script type="math/tex">T</script> 的积分都相同。反过来，若对所有 <script type="math/tex">a</script> 积分值都相同，连续性保证上式成立，于是 <script type="math/tex">f(a+T)=f(a)</script>。例如 <script type="math/tex">|\cos x|</script> 的周期为 <script type="math/tex">\pi</script>，每段长 <script type="math/tex">\pi</script> 的积分都等于 <script type="math/tex">2</script>。

如果再乘一个 <script type="math/tex">x</script>，第 <script type="math/tex">k</script> 段令 <script type="math/tex">x=kT+t</script>。对周期为 <script type="math/tex">T</script> 的 <script type="math/tex">f</script>，有

<script type="math/tex; mode=display">\begin{gathered}\int_{kT}^{(k+1)T}xf(x)\thinspace \mathrm dx\\=kT\int_0^T f(t)\thinspace \mathrm dt+\int_0^T tf(t)\thinspace \mathrm dt.\end{gathered}</script>

所以各段带权积分排成等差数列，公差是 <script type="math/tex">T\int_0^T f(t)\thinspace \mathrm dt</script>。若 <script type="math/tex">f</script> 非负且 <script type="math/tex">k\ge0</script>，这些积分也就是每段的几何面积。

### 三道短练习　先找对称发生在哪里

**对数换元。** 计算 <script type="math/tex">\int_{\frac1e}^e\frac{\arctan(\ln x)}x\thinspace \mathrm dx</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

原来的端点互为倒数。怎样把它们变成互为相反数？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">u=\ln x</script>，有 <script type="math/tex">\mathrm du=\frac{\mathrm dx}x</script>，新端点为 <script type="math/tex">-1,1</script>。因为 <script type="math/tex">\arctan u</script> 是连续奇函数，积分为零。

</details>

**根号与周期。** 计算 <script type="math/tex">\int_0^{2\pi}\sqrt{1+\sin x}\sin x\thinspace \mathrm dx</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

用 <script type="math/tex">t=\frac x2-\frac\pi4</script>。开平方时保留绝对值，再选一段余弦非负的完整周期。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

换元得到 <script type="math/tex">\sin x=\cos2t</script>，根号等于 <script type="math/tex">\sqrt2|\cos t|</script>。新区间从 <script type="math/tex">-\frac\pi4</script> 到 <script type="math/tex">\frac{3\pi}4</script>，恰好长 <script type="math/tex">\pi</script>。函数 <script type="math/tex">|\cos t|\cos2t</script> 的周期是 <script type="math/tex">\pi</script>，可平移到 <script type="math/tex">[-\frac\pi2,\frac\pi2]</script>。

在该段 <script type="math/tex">\cos t\ge0</script>。再令 <script type="math/tex">u=\sin t</script>，便有

<script type="math/tex; mode=display">\begin{gathered}2\sqrt2\int_{-1}^1(1-2u^2)\thinspace \mathrm du\\=2\sqrt2\left[ u-\frac{2u^3}3\right]_{-1}^1\\=\frac{4\sqrt2}3.\end{gathered}</script>

</details>

**平移后变号。** 设连续函数 <script type="math/tex">f\not\equiv0</script> 满足 <script type="math/tex">f(x+\pi)=-f(x)</script>。对非负整数 <script type="math/tex">n</script> 定义

<script type="math/tex; mode=display">\begin{gathered}a_n=\int_{-\pi}^{\pi} f(x)\cos(nx)\thinspace \mathrm dx,\\b_n=\int_{-\pi}^{\pi} f(x)\sin(nx)\thinspace \mathrm dx.\end{gathered}</script>

哪些阶数的两个系数必定同时为零？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把左半段平移 <script type="math/tex">\pi</script>。分别检查 <script type="math/tex">f</script>、正弦和余弦的符号。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当 <script type="math/tex">n=2m</script> 时，正弦和余弦平移 <script type="math/tex">\pi</script> 后不变，<script type="math/tex">f</script> 却变号，所以两段相消，<script type="math/tex">a_{2m}=b_{2m}=0</script>。

奇数阶时三角因子也变号，乘积保持不变。取 <script type="math/tex">f(x)=\cos x</script> 就有 <script type="math/tex">a_1=\pi</script>，取 <script type="math/tex">f(x)=\sin x</script> 则 <script type="math/tex">b_1=\pi</script>。这两个例子说明，奇数阶没有同样的必然消去规律。

</details>

[上一篇：定积分自测：黎曼和误差、反常积分与几何建模](/notes/engineering-math-definite-integrals-07/) · [下一篇：高斯积分与 Gamma 函数：圆盘夹逼、阶乘和尾部估计](/notes/engineering-math-definite-integrals-09/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
