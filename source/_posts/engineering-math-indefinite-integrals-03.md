---
title: 分部积分：乘积求导、循环与降阶递推
date: 2026-12-27 10:30:01
description: 用乘积求导确定分部顺序，解出指数与三角函数的循环积分，推导幂次递推，并用差商处理反函数的竖直切线。
categories: [工科数学分析]
tags: [不定积分, 分部积分, 递推公式]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/integration-parts.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

算 <script type="math/tex">\int xe^x\thinspace \mathrm dx</script>，可以先问一个更小的问题。把 <script type="math/tex">xe^x</script> 求导，除了题目要的那一项，还会多出什么？

<script type="math/tex; mode=display">\begin{gathered}(xe^x)^{\prime}=xe^x+e^x,\\ xe^x=(xe^x)^{\prime}-e^x.\end{gathered}</script>

多出的 <script type="math/tex">e^x</script> 很容易积。把它的原函数减掉，答案就是 <script type="math/tex">(x-1)e^x+C</script>。分部积分的关键选择，正是让多出来的那一项更好处理。

## 乘积求导如何变成分部积分

在同一区间内，设 <script type="math/tex">u,v</script> 可导，所需积分存在。把乘积的微分展开，移项后积分。

<script type="math/tex; mode=display">\begin{gathered}\mathrm d(uv)=u\thinspace \mathrm dv+v\thinspace \mathrm du,\\ \int u\thinspace \mathrm dv=uv-\int v\thinspace \mathrm du.\end{gathered}</script>

选 <script type="math/tex">u</script> 的时候，写出它的导数。选 <script type="math/tex">\mathrm dv</script> 的时候，写出它的一个原函数 <script type="math/tex">v</script>。把这两个结果相乘，再和原题比较。中途取一组相容的原函数，最后统一补上常数 <script type="math/tex">C</script>。

| 题中结构 | 尝试求导的部分 | 下一步看什么 |
|---|---|---|
| <script type="math/tex">x^ne^x</script> | <script type="math/tex">x^n</script> | 次数是否下降 |
| <script type="math/tex">x^n\sin x</script> | <script type="math/tex">x^n</script> | 正余弦符号 |
| <script type="math/tex">e^x\cos x</script> | <script type="math/tex">\cos x</script> | 能否联立 |
| 对数或反三角 | 特殊函数 | 分母能否约去 |
| <script type="math/tex">(x^2+a^2)^{-n}</script> | 构造乘积 | 相邻阶关系 |

### 多项式为什么能保证终止

开头那道题中，取 <script type="math/tex">u=x</script>、<script type="math/tex">\mathrm dv=e^x\thinspace \mathrm dx</script>，于是 <script type="math/tex">\mathrm du=\mathrm dx</script>、<script type="math/tex">v=e^x</script>。再加一个 <script type="math/tex">x</script>，相同的选择需要重复几次？

**自测**　求 <script type="math/tex">\int x^2e^x\thinspace \mathrm dx</script>，再用求导验算。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把 <script type="math/tex">x^2</script> 连续求导两次，记录每一步的系数。指数函数每次积分都保持原样。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

第一次分部得到

<script type="math/tex; mode=display">x^2e^x-2\int xe^x\thinspace \mathrm dx.</script>

第二次把剩下的积分写成 <script type="math/tex">xe^x-e^x</script>，合并后得到

<script type="math/tex; mode=display">e^x(x^2-2x+2)+C.</script>

设 <script type="math/tex">P=x^2-2x+2</script>。求导后是 <script type="math/tex">e^x(P+P^{\prime})</script>，其中 <script type="math/tex">P^{\prime}=2x-2</script>，所以 <script type="math/tex">P+P^{\prime}=x^2</script>。

每次剩余多项式的次数都减一。若反过来让多项式积分，下一次就得处理三次幂。

</details>

### 三个因子中哪两个应该一起积

计算

<script type="math/tex; mode=display">\int x\arctan x\ln(1+x^2)\thinspace \mathrm dx.</script>

先试着让反正切求导，得到 <script type="math/tex">\frac1{1+x^2}</script>。如果另外两项积完能带出 <script type="math/tex">1+x^2</script>，就能把新分母约掉。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

记 <script type="math/tex">L=\ln(1+x^2)</script>。把 <script type="math/tex">xL\thinspace \mathrm dx</script> 看成一个整体，用 <script type="math/tex">1+x^2</script> 换元。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

有 <script type="math/tex">v=\frac12(1+x^2)(L-1)</script>。求导核对，第一部分给 <script type="math/tex">x(L-1)</script>，第二部分补上 <script type="math/tex">x</script>。于是原积分化为

<script type="math/tex; mode=display">\begin{gathered}v\arctan x\\-\frac12\int(L-1)\thinspace\mathrm dx.\end{gathered}</script>

再对 <script type="math/tex">L</script> 分部，令 <script type="math/tex">\mathrm dv=\mathrm dx</script>。利用 <script type="math/tex">\frac{x^2}{1+x^2}=1-\frac1{1+x^2}</script>，得

<script type="math/tex; mode=display">\begin{gathered}\int L\thinspace\mathrm dx\\=x(L-2)\\+2\arctan x+C.\end{gathered}</script>

代回可得

<script type="math/tex; mode=display">\begin{gathered}(v-1)\arctan x\\-\frac{xL}2+\frac{3x}2+C.\end{gathered}</script>

若第一步只把 <script type="math/tex">x</script> 积掉，剩下两项的乘积求导会分出两条计算路线。

</details>

### 循环积分为什么能列方程

把 <script type="math/tex">e^x\cos x</script> 和 <script type="math/tex">e^x\sin x</script> 的原函数分别记作 <script type="math/tex">I,J</script>。这一次三角函数求两次导数后会变号，正好给出第二条独立关系。

**自测**　求 <script type="math/tex">\int e^x\cos x\thinspace \mathrm dx</script>，再用同一组式子求 <script type="math/tex">\int e^x\sin x\thinspace \mathrm dx</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

两次都把 <script type="math/tex">e^x</script> 积成 <script type="math/tex">e^x</script>。注意余弦的导数前有负号，分部公式本身还要减去一项。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

暂时忽略相差的常数，依次得到

<script type="math/tex; mode=display">\begin{gathered}I=e^x\cos x+J,\\ J=e^x\sin x-I.\end{gathered}</script>

代入第一行得 <script type="math/tex">2I=e^x(\cos x+\sin x)</script>。再把 <script type="math/tex">I</script> 代回第二行，就得到两个原函数族。

<script type="math/tex; mode=display">\small\begin{gathered}I=\frac{e^x}2(\cos x+\sin x)+C_1,\\ J=\frac{e^x}2(\sin x-\cos x)+C_2.\end{gathered}</script>

求导核对第一式，两个正弦项相消。第二式中相消的是余弦项。

</details>

![指数与余弦的积分经过两次分部回到原积分的相反数](/images/engineering-math/integration-parts.webp)

*图 1　沿箭头检查第二步的负号。把右边的负 I 移到左边，就能合并为两倍的 I。*

如果第二次把第一步倒过来做，只能得到 <script type="math/tex">J=I-e^x\cos x</script>，代回就是 <script type="math/tex">I=I</script>。一般地，遇到 <script type="math/tex">I=A+cI</script>，先看 <script type="math/tex">1-c</script> 是否为零。只要 <script type="math/tex">c\ne1</script>，就能解出 <script type="math/tex">I=\frac A{1-c}</script>。

### 指数和三角函数的参数不同怎么办

取实数 <script type="math/tex">a,b</script>，先设 <script type="math/tex">a\ne0</script>。从同一个基点 <script type="math/tex">x_0</script> 起算，定义

<script type="math/tex; mode=display">\begin{gathered}I(x)=\int_{x_0}^x e^{at}\cos(bt)\thinspace \mathrm dt,\\ J(x)=\int_{x_0}^x e^{at}\sin(bt)\thinspace \mathrm dt.\end{gathered}</script>

用 <script type="math/tex">\Delta P=P(x)-P(x_0)</script> 表示端点差。分部后乘回 <script type="math/tex">a</script>，得到

<script type="math/tex; mode=display">\begin{gathered}aI=\Delta(e^{ax}\cos bx)+bJ,\\ aJ=\Delta(e^{ax}\sin bx)-bI.\end{gathered}</script>

第一行乘 <script type="math/tex">a</script>，第二行乘 <script type="math/tex">b</script>，相加后消去 <script type="math/tex">J</script>。把下端点贡献并入常数，得到

<script type="math/tex; mode=display">\begin{gathered}\int e^{ax}\cos(bx)\thinspace \mathrm dx\\=\frac{e^{ax}(a\cos bx+b\sin bx)}{a^2+b^2}+C.\end{gathered}</script>

**不做第二次分部，怎样检查系数？**

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

正弦和余弦求导只会互换位置并改变系数。试设原函数为 <script type="math/tex">e^{ax}(U\cos bx+V\sin bx)</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

求导后，余弦系数应为 <script type="math/tex">1</script>，正弦系数应为 <script type="math/tex">0</script>。因此

<script type="math/tex; mode=display">\begin{gathered}aU+bV=1,\\aV-bU=0,\\ U=\frac a{a^2+b^2},\\ V=\frac b{a^2+b^2}.\end{gathered}</script>

只要 <script type="math/tex">a,b</script> 不同时为零，这个检验就成立。若 <script type="math/tex">a=0</script>、<script type="math/tex">b\ne0</script>，原函数退化为 <script type="math/tex">\frac{\sin bx}{b}+C</script>。若 <script type="math/tex">a=b=0</script>，要积的函数恒为 <script type="math/tex">1</script>，答案为 <script type="math/tex">x+C</script>。

</details>

### 反函数的原函数从哪里来

设 <script type="math/tex">g=f^{-1}</script>，<script type="math/tex">F^{\prime}=f</script>。先选好 <script type="math/tex">f</script> 的单调分支，假设对应的 <script type="math/tex">g</script> 可导。把 <script type="math/tex">g(x)</script> 看成 <script type="math/tex">g(x)\cdot1</script>，分部得到

<script type="math/tex; mode=display">\begin{gathered}\int g(x)\thinspace \mathrm dx\\=xg(x)-\int xg^{\prime}(x)\thinspace \mathrm dx.\end{gathered}</script>

现在正好有 <script type="math/tex">\mathrm dt=g^{\prime}(x)\thinspace \mathrm dx</script>。令 <script type="math/tex">t=g(x)</script>，旁边的 <script type="math/tex">x</script> 就等于 <script type="math/tex">f(t)</script>，剩余积分变成 <script type="math/tex">F(t)</script>。所以

<script type="math/tex; mode=display">H(x)=xg(x)-F(g(x))</script>

是 <script type="math/tex">g</script> 的一个原函数。取 <script type="math/tex">f(t)=e^t</script>，在 <script type="math/tex">x\gt 0</script> 上得到 <script type="math/tex">x\ln x-x+C</script>。再取 <script type="math/tex">f(t)=t^2</script> 的非负分支，同样在 <script type="math/tex">x\gt 0</script> 上，

<script type="math/tex; mode=display">\begin{gathered}\int\sqrt x\thinspace \mathrm dx=x\sqrt x-\frac{(\sqrt x)^3}3+C\\=\frac23x^{\frac32}+C.\end{gathered}</script>

**进阶**　取 <script type="math/tex">f(t)=t^3</script>，反函数在零点的切线竖直。若只知道 <script type="math/tex">f</script> 连续且严格单调，怎样在值域内部证明 <script type="math/tex">H^{\prime}=g</script>？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

考察 <script type="math/tex">H(x+h)-H(x)</script>。把 <script type="math/tex">F</script> 的增量写成积分，把剩余窄条的高度限制在 <script type="math/tex">|h|</script> 内。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">p=g(x)</script>、<script type="math/tex">q=g(x+h)</script>。前后两次的乘积相减，得到

<script type="math/tex; mode=display">\begin{gathered}H(x+h)-H(x)\\=hq+\int_p^q[x-f(t)]\thinspace \mathrm dt.\end{gathered}</script>

无论递增还是递减，<script type="math/tex">f(t)</script> 在两个端点值 <script type="math/tex">x</script> 与 <script type="math/tex">x+h</script> 之间，因而

<script type="math/tex; mode=display">\begin{gathered}\left|\int_p^q[x-f(t)]\thinspace\mathrm dt\right|\\\le |h|\thinspace|q-p|.\end{gathered}</script>

差商里积分项的绝对值至多为 <script type="math/tex">|q-p|</script>。连续严格单调函数的反函数连续，故 <script type="math/tex">q\to p</script>。差商第一项趋于 <script type="math/tex">p</script>，第二项趋于零，得到 <script type="math/tex">H^{\prime}(x)=g(x)</script>。整个估计没有使用 <script type="math/tex">g^{\prime}</script>。

</details>

## 降阶递推如何确定步长与初值

先给同一类积分加上下标，再看一次求导后出现哪些幂次。下标减一时，通常只需一个起点。若每次减二，奇数和偶数要分别找起点。以下各题的 <script type="math/tex">I_n</script> 在题内单独定义。

### 指数乘多项式，每次降一阶

令 <script type="math/tex">I_n=\int x^ne^{kx}\thinspace \mathrm dx</script>，其中 <script type="math/tex">k\ne0</script>，<script type="math/tex">n</script> 为正整数。取 <script type="math/tex">u=x^n</script>、<script type="math/tex">v=\frac{e^{kx}}k</script>，得到

<script type="math/tex; mode=display">\begin{gathered}I_n=\frac{x^ne^{kx}}k-\frac nk I_{n-1},\\ I_0=\frac{e^{kx}}k.\end{gathered}</script>

这里先选定一组原函数，最后再补 <script type="math/tex">C</script>。取 <script type="math/tex">k=1</script>、<script type="math/tex">n=2</script>，就回到了开头的自测。若 <script type="math/tex">k=0</script>，直接用幂函数积分公式。

### 二次分母的高次幂，怎样凑出相邻两阶

设 <script type="math/tex">a\ne0</script>，<script type="math/tex">n</script> 为正整数，记 <script type="math/tex">D=x^2+a^2</script>，<script type="math/tex">I_n=\int D^{-n}\thinspace \mathrm dx</script>。考虑 <script type="math/tex">xD^{-n}</script>，因为求导后会同时出现 <script type="math/tex">D^{-n}</script> 和 <script type="math/tex">D^{-n-1}</script>。

<script type="math/tex; mode=display">\begin{gathered}(xD^{-n})^{\prime}=D^{-n}-2nx^2D^{-n-1}\\=(1-2n)D^{-n}+2na^2D^{-n-1}.\end{gathered}</script>

第二步用了 <script type="math/tex">x^2=D-a^2</script>。两边积分，移项得到

<script type="math/tex; mode=display">\begin{gathered}2na^2I_{n+1}=\frac{x}{D^n}+(2n-1)I_n,\\ I_{n+1}=\frac{x}{2na^2D^n}+\frac{2n-1}{2na^2}I_n.\end{gathered}</script>

初值可取 <script type="math/tex">I_1=\frac1a\arctan\frac xa</script>。由于 <script type="math/tex">D\gt 0</script>，可以在实轴上核查。

**练习**　求 <script type="math/tex">I_2</script>，并检查两个系数。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

代入 <script type="math/tex">n=1</script> 后再求导，通分时保留 <script type="math/tex">D</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

选取

<script type="math/tex; mode=display">\begin{gathered}I_2=\frac{x}{2a^2D}\\+\frac1{2a^3}\arctan\frac xa+C.\end{gathered}</script>

第一项的导数为 <script type="math/tex">\frac{D-2x^2}{2a^2D^2}</script>，第二项的导数为 <script type="math/tex">\frac1{2a^2D}</script>。通分后分子为 <script type="math/tex">2D-2x^2=2a^2</script>，故和为 <script type="math/tex">\frac1{D^2}</script>。

</details>

### 正弦幂在第一象限内的积分

设 <script type="math/tex">I_n=\int_0^{\frac\pi2}\sin^n x\thinspace \mathrm dx</script>。当整数 <script type="math/tex">n\ge2</script> 时，留下一个 <script type="math/tex">\sin x\thinspace \mathrm dx</script> 积成 <script type="math/tex">-\cos x</script>，对其余 <script type="math/tex">n-1</script> 个正弦求导。

端点项 <script type="math/tex">-\sin^{n-1}x\cos x</script> 在左端因正弦为零而消失，右端因余弦为零而消失。剩下的两个余弦正好合成 <script type="math/tex">\cos^2x</script>。

<script type="math/tex; mode=display">\begin{gathered}\frac{I_n}{n-1}\\=\int_0^{\frac\pi2}\sin^{n-2}x\cos^2x\thinspace\mathrm dx\\=I_{n-2}-I_n.\end{gathered}</script>

用 <script type="math/tex">\cos^2x=1-\sin^2x</script> 就得到最后一行。移项后，<script type="math/tex">I_n=\frac{n-1}{n}I_{n-2}</script>。

**练习**　分别求 <script type="math/tex">I_4</script> 和 <script type="math/tex">I_5</script>。为什么不能从 <script type="math/tex">I_0</script> 一路算到 <script type="math/tex">I_5</script>？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

每次下标减二。直接积分求出 <script type="math/tex">I_0</script> 与 <script type="math/tex">I_1</script>，再分别往前推。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

偶数次从常函数起步，奇数次从一次正弦起步。

<script type="math/tex; mode=display">\begin{gathered}I_0=\frac\pi2,\quad I_1=1,\\ I_2=\frac\pi4,\quad I_3=\frac23,\\ I_4=\frac{3\pi}{16},\quad I_5=\frac8{15}.\end{gathered}</script>

若强套 <script type="math/tex">n=1</script>，左端的边界项不会消失，递推的推导条件已经改变。

</details>

### 三角商与根式为什么也隔两阶

**三角商**　设 <script type="math/tex">I_n=\int\frac{\sin(nx)}{\sin x}\thinspace \mathrm dx</script>，在 <script type="math/tex">\sin x\ne0</script> 的区间计算。想消去分母，先看和差化积中的半差。

<script type="math/tex; mode=display">\begin{gathered}\sin(nx)-\sin((n-2)x)\\=2\cos((n-1)x)\sin x.\end{gathered}</script>

当 <script type="math/tex">n\ge2</script> 时，除以 <script type="math/tex">\sin x</script> 再积分，得到

<script type="math/tex; mode=display">I_n-I_{n-2}=\frac{2\sin((n-1)x)}{n-1}.</script>

选 <script type="math/tex">I_0=0</script>、<script type="math/tex">I_1=x</script>，则 <script type="math/tex">I_2=2\sin x</script>，进而 <script type="math/tex">I_4=2\sin x+\frac23\sin3x+C</script>。这些不定积分关系都按相容的常数理解。

**根式**　设 <script type="math/tex">I_n=\int\frac{x^n}{\sqrt{1+x^2}}\thinspace \mathrm dx</script>。怎样得到不含 <script type="math/tex">I_{n-1}</script> 的关系？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把 <script type="math/tex">x^{n-1}</script> 与 <script type="math/tex">\sqrt{1+x^2}</script> 相乘，再求导通分。留意根号平方后会出现哪些次数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当整数 <script type="math/tex">n\ge2</script> 时，记 <script type="math/tex">q=\sqrt{1+x^2}</script>，则

<script type="math/tex; mode=display">\begin{gathered}(x^{n-1}q)^{\prime}\\=(n-1)x^{n-2}q+\frac{x^n}q\\=\frac{nx^n+(n-1)x^{n-2}}q.\end{gathered}</script>

由此

<script type="math/tex; mode=display">I_n=\frac{x^{n-1}q}{n}-\frac{n-1}{n}I_{n-2}.</script>

起点可以取 <script type="math/tex">I_0=\ln(x+q)</script> 与 <script type="math/tex">I_1=q</script>。因为 <script type="math/tex">q\gt |x|</script>，对数真数始终为正。

</details>

### 综合练习　把对数求导后怎样拆分分母

在 <script type="math/tex">-1\lt x\lt 1</script> 上求

<script type="math/tex; mode=display">\int\frac{x}{(1+x^2)^2}\ln\frac{1+x}{1-x}\thinspace \mathrm dx.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

记 <script type="math/tex">L=\ln\frac{1+x}{1-x}</script>。用 <script type="math/tex">1+x^2</script> 换元求出另一因子的原函数，再算 <script type="math/tex">L^{\prime}</script>。相乘后的分母可以分成哪两个二次因子？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

有 <script type="math/tex">L^{\prime}=\frac2{1-x^2}</script>，取 <script type="math/tex">v=-\frac1{2(1+x^2)}</script>，分部得

<script type="math/tex; mode=display">-\frac{L}{2(1+x^2)}+\int\frac{\mathrm dx}{1-x^4}.</script>

先按两个二次因子拆分，再拆一次因子。

<script type="math/tex; mode=display">\begin{gathered}\frac2{1-x^4}\\=\frac1{1-x^2}+\frac1{1+x^2},\\ \frac2{1-x^2}\\=\frac1{1-x}+\frac1{1+x}.\end{gathered}</script>

含减号的二次分母对应对数，含加号的二次分母对应反正切。总结果为

<script type="math/tex; mode=display">\begin{gathered}-\frac{L}{2(1+x^2)}+\frac14L\\+\frac12\arctan x+C.\end{gathered}</script>

区间内 <script type="math/tex">1+x</script> 和 <script type="math/tex">1-x</script> 都为正，可以直接合并对数。

</details>

### 收尾检验　局部答案能否在整个区间成立

**分段原函数**　若题目给出的函数在连接点也有定义，先按函数值连续确定两侧积分常数之差，再检查左右导数是否都等于该点的函数值。仅靠曲线相接，还不能保证可导。

**复合条件**　能否在所有实数 <script type="math/tex">x</script> 上要求 <script type="math/tex">f^{\prime}(\cos x)=\sin x</script>？若改成 <script type="math/tex">0\lt x\lt \pi</script>，又能得到什么？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

对比 <script type="math/tex">x</script> 与 <script type="math/tex">-x</script>。同一个自变量传给 <script type="math/tex">f^{\prime}</script>，输出必须相同。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

例如 <script type="math/tex">\frac\pi2</script> 与 <script type="math/tex">-\frac\pi2</script> 会同时要求 <script type="math/tex">f^{\prime}(0)=1</script> 和 <script type="math/tex">f^{\prime}(0)=-1</script>。限制到 <script type="math/tex">0\lt x\lt \pi</script> 后，正弦为正，令 <script type="math/tex">t=\cos x</script>，就有 <script type="math/tex">f^{\prime}(t)=\sqrt{1-t^2}</script>，其中 <script type="math/tex">-1\lt t\lt 1</script>。

再取 <script type="math/tex">t=\sin u</script>，选 <script type="math/tex">\cos u\gt 0</script> 的分支，积分化成 <script type="math/tex">\int\cos^2 u\thinspace \mathrm du</script>。降幂回代得到

<script type="math/tex; mode=display">\begin{gathered}f(t)=\frac{t\sqrt{1-t^2}}2\\+\frac{\arcsin t}2+C.\end{gathered}</script>

这里选定的正号来自原题的角度范围。把 <script type="math/tex">t=\cos x</script> 代回导数，正好恢复 <script type="math/tex">\sin x</script>。

</details>

[上一篇：换元积分：微分匹配、定义域与分支](/notes/engineering-math-indefinite-integrals-02/) · [下一篇：有理函数与根式积分：部分分式、配方与换元](/notes/engineering-math-indefinite-integrals-04/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
