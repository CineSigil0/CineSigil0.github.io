---
title: 有理函数与根式积分：部分分式、配方与换元
date: 2026-12-28 10:30:00
description: 从分子和分母的次数判断何时做除法，拆解重复二次因子，用三角与根式换元处理分支和积分常数。
categories: [工科数学分析]
tags: [不定积分, 部分分式, 根式换元]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/rational-quadratics.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

把 <script type="math/tex">\frac{x^2+1}{x^2-1}</script> 拆成两个一次分母的分式之前，先让 <script type="math/tex">x</script> 越来越大。原式趋于 <script type="math/tex">1</script>，两个常数分子的一次分式却都趋于零。少掉的这个 <script type="math/tex">1</script>，就是做多项式除法时得到的商。

## 部分分式如何决定对数与反正切

### 先分离多项式，再数分母的重数

分子与分母只差 <script type="math/tex">2</script>，把这个差单独写出来，余下的分式便容易处理。

<script type="math/tex; mode=display">\begin{gathered}\frac{x^2+1}{x^2-1}=1+\frac2{x^2-1}\\=1+\frac1{x-1}-\frac1{x+1}.\end{gathered}</script>

逐项积分得 <script type="math/tex">x+\ln|x-1|-\ln|x+1|+C</script>。去掉 <script type="math/tex">-1</script> 和 <script type="math/tex">1</script> 后，实轴分成三个区间，每段可以独立选择常数。

**换个分母**　分子仍为 <script type="math/tex">x^2+1</script>，分母改成 <script type="math/tex">(x-1)^2</script>。如果只在平方分母上放一个常数，会漏掉什么？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

令 <script type="math/tex">u=x-1</script>，先把分子也用 <script type="math/tex">u</script> 写出来。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

分子为 <script type="math/tex">u^2+2u+2</script>，除以 <script type="math/tex">u^2</script> 后得到 <script type="math/tex">1+\frac2u+\frac2{u^2}</script>。中间的 <script type="math/tex">\frac2u</script> 积成对数，不能省略。回到原变量，原函数是

<script type="math/tex; mode=display">\begin{gathered}x+2\ln|x-1|\\-\frac2{x-1}+C.\end{gathered}</script>

用 <script type="math/tex">x</script> 代替第一项的 <script type="math/tex">u</script> 只会改变积分常数。求导可验，结果在 <script type="math/tex">x=1</script> 两侧分别成立。

</details>

对一般的 <script type="math/tex">\frac{P(x)}{Q(x)}</script>，先记下所有让原分母为零的点。如果分子次数不低于分母，就先做长除法，再对真分式的分母作实因式分解。

记 <script type="math/tex">D=x^2+px+q</script>，且 <script type="math/tex">p^2-4q\lt 0</script>。这个二次式在实数范围没有一次因子。表中的 <script type="math/tex">j</script> 要从 <script type="math/tex">1</script> 逐个取到 <script type="math/tex">m</script>。

| 分母因子 | 第 <script type="math/tex">j</script> 阶要列的项 |
|---|---|
| <script type="math/tex">(x-a)^m</script> | <script type="math/tex">\dfrac{A_j}{(x-a)^j}</script> |
| <script type="math/tex">D^m</script> | <script type="math/tex">\dfrac{B_jx+C_j}{D^j}</script> |

分子次数要低于对应的基本因子次数。一次因子上放常数，二次因子上先放一次多项式，等通分比较系数后再看哪些系数为零。

例如 <script type="math/tex">\frac1{x(x+1)}=\frac1x-\frac1{x+1}</script>。代入 <script type="math/tex">x=1</script>，两边都为 <script type="math/tex">\frac12</script>。这个特例能帮助检查符号，要确认恒等式还得通分，保留 <script type="math/tex">x\ne0,-1</script> 的限制。

### 分子里差一个常数，原函数就多一项

对二次分母先配方，再用分母的导数去匹配分子的最高次项。

<script type="math/tex; mode=display">\begin{gathered}D=x^2+px+q\\=\left(x+\frac p2\right)^2+q-\frac{p^2}4.\end{gathered}</script>

若分子为 <script type="math/tex">\lambda D^{\prime}+r</script>，第一部分直接积成 <script type="math/tex">\lambda\ln|D|</script>。余数 <script type="math/tex">r</script> 是否为零，以及配方后常数的正负，决定了接下来要做的计算。

**试算**　求 <script type="math/tex">\int\frac{3x+5}{x^2+2x+5}\thinspace \mathrm dx</script>。分子中的 <script type="math/tex">5</script> 改成几，就只剩一个对数？

![分子与分母导数的倍数相差固定高度，两个二次分母的最低点分别在横轴上下](/images/engineering-math/rational-quadratics.webp)

*图 1　左图红线段的长度都是 2，代表分子扣除导数项后的余数。右图两条曲线的最低点分别为 4 和 −4，只有绿色曲线穿过横轴。*

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

设 <script type="math/tex">D=x^2+2x+5</script>。先确定 <script type="math/tex">D^{\prime}</script> 前的系数，再看剩下多少。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

因为 <script type="math/tex">D^{\prime}=2x+2</script>，所以 <script type="math/tex">3x+5=\frac32D^{\prime}+2</script>。配方得 <script type="math/tex">D=(x+1)^2+4</script>，在实轴上恒正。因此原函数为

<script type="math/tex; mode=display">\begin{gathered}\frac32\ln D\\+\arctan\frac{x+1}2+C.\end{gathered}</script>

反正切项的导数恰为 <script type="math/tex">\frac2D</script>。若把分子中的 <script type="math/tex">5</script> 改成 <script type="math/tex">3</script>，余数为零，便只剩 <script type="math/tex">\frac32\ln D+C</script>。

</details>

**再试一次**　分子仍为 <script type="math/tex">3x+5</script>，分母换成 <script type="math/tex">x^2+2x-3</script>。余数仍是 <script type="math/tex">2</script>，还会出现反正切吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

找出右图绿色曲线和横轴的两个交点。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

这次 <script type="math/tex">D=(x+1)^2-4=(x-1)(x+3)</script>。平方差能拆成两个一次因子。

<script type="math/tex; mode=display">\begin{gathered}\frac2D\\=\frac1{2(x-1)}-\frac1{2(x+3)}.\end{gathered}</script>

将这两项和 <script type="math/tex">\frac32\ln|D|</script> 对应的部分合并，结果为

<script type="math/tex; mode=display">2\ln|x-1|+\ln|x+3|+C.</script>

在避开 <script type="math/tex">-3</script> 和 <script type="math/tex">1</script> 的各个区间内分别取常数。

</details>

**独立练习**　求 <script type="math/tex">I=\int\frac{x}{x^2+2x+2}\thinspace \mathrm dx</script>，说明对数项和反正切项各从哪里来。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把分母写为 <script type="math/tex">Q=(x+1)^2+1</script>，再将分子写成 <script type="math/tex">(x+1)-1</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由于 <script type="math/tex">x=\frac12Q^{\prime}-1</script>，第一部分给出对数，第二部分带着负号给出反正切。

<script type="math/tex; mode=display">\begin{gathered}I=\frac12\ln Q\\-\arctan(x+1)+C.\end{gathered}</script>

求导得到 <script type="math/tex">\frac{x+1}Q-\frac1Q=\frac xQ</script>。因为 <script type="math/tex">Q\gt 0</script>，整个实轴都可使用这一个表达式。

</details>

### 四次分母为什么要给一次分子留位置

试拆 <script type="math/tex">\frac1{1+x^4}</script>。从 <script type="math/tex">(x^2+1)^2</script> 中减去 <script type="math/tex">2x^2</script>，可得两个二次因子

<script type="math/tex; mode=display">\begin{gathered}Q_{+}=x^2+\sqrt2x+1,\\ Q_{-}=x^2-\sqrt2x+1.\end{gathered}</script>

把 <script type="math/tex">x</script> 换成 <script type="math/tex">-x</script> 会让两个因子互换，而原分式不变。利用这一点，设

<script type="math/tex; mode=display">\begin{gathered}\frac1{1+x^4}\\=\frac{Ax+B}{Q_{+}}+\frac{-Ax+B}{Q_{-}}.\end{gathered}</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

通分后奇次项会抵消。常数项和二次项的系数应该分别是多少？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

通分后分子为 <script type="math/tex">2B+(2B-2\sqrt2 A)x^2</script>。要让它恒为 <script type="math/tex">1</script>，必须有

<script type="math/tex; mode=display">B=\frac12,\qquad A=\frac1{2\sqrt2}.</script>

只设常数分子就相当于强制 <script type="math/tex">A=0</script>，这时无法同时满足两条条件。

进一步将两个分子写成 <script type="math/tex">\frac{Q_{+}^{\prime}}{4\sqrt2}+\frac14</script> 和 <script type="math/tex">-\frac{Q_{-}^{\prime}}{4\sqrt2}+\frac14</script>。各分母完成平方后，剩余常数都为 <script type="math/tex">\frac12</script>。令

<script type="math/tex; mode=display">\begin{gathered}\theta_+=\arctan(\sqrt2 x+1),\\ \theta_-=\arctan(\sqrt2 x-1).\end{gathered}</script>

于是原函数为

<script type="math/tex; mode=display">\begin{gathered}\frac1{4\sqrt2}\ln\frac{Q_{+}}{Q_{-}}\\+\frac{\theta_++\theta_-}{2\sqrt2}+C.\end{gathered}</script>

两个二次因子均为正。保留两个反正切相加的形式，便不必另外处理合角后的主值跳跃。

</details>

### 重复二次因子怎样逐次降幂

求 <script type="math/tex">\int\frac{\mathrm dx}{(1+x^2)^2}</script>，若直接对 <script type="math/tex">\frac1{1+x^2}</script> 求导，分子中会多出 <script type="math/tex">x</script>。在求导前先乘上一个 <script type="math/tex">x</script>，这一次分子里会出现可以拆开的平方。

<script type="math/tex; mode=display">\begin{gathered}\left(\frac{x}{1+x^2}\right)^{\prime}=\frac{1-x^2}{(1+x^2)^2}\\=\frac2{(1+x^2)^2}-\frac1{1+x^2}.\end{gathered}</script>

移项后除以 <script type="math/tex">2</script>，得到

<script type="math/tex; mode=display">\begin{gathered}\int\frac{\mathrm dx}{(1+x^2)^2}\\=\frac{x}{2(1+x^2)}+\frac12\arctan x+C.\end{gathered}</script>

若把积分区间改为 <script type="math/tex">[0,+\infty)</script>，应先在 <script type="math/tex">[0,R]</script> 上用原函数求差，再令 <script type="math/tex">R\to+\infty</script>。第一项在零点和无穷远都趋于零，第二项给出 <script type="math/tex">\frac\pi4</script>。

**推广**　设 <script type="math/tex">a\gt 0</script>，<script type="math/tex">n</script> 为不小于 <script type="math/tex">2</script> 的整数。令 <script type="math/tex">D=x^2+a^2</script>，<script type="math/tex">I_n=\int D^{-n}\thinspace \mathrm dx</script>。怎样把 <script type="math/tex">I_n</script> 化成 <script type="math/tex">I_{n-1}</script>？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

选取 <script type="math/tex">\frac{x}{D^{n-1}}</script> 求导，遇到 <script type="math/tex">x^2</script> 就换成 <script type="math/tex">D-a^2</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

用乘积法则展开并整理。

<script type="math/tex; mode=display">\begin{gathered}\left(\frac{x}{D^{n-1}}\right)^{\prime}\\=\frac1{D^{n-1}}-\frac{2(n-1)x^2}{D^n}\\=\frac{2(n-1)a^2}{D^n}-\frac{2n-3}{D^{n-1}}.\end{gathered}</script>

两边积分。记 <script type="math/tex">K=2(n-1)a^2</script>，得到递推式。

<script type="math/tex; mode=display">\begin{gathered}I_n=\frac{x}{KD^{n-1}}\\+\frac{2n-3}{K}I_{n-1}.\end{gathered}</script>

从 <script type="math/tex">I_1=\frac1a\arctan\frac xa</script> 开始，逐阶代入，最后统一加常数。若分子含有 <script type="math/tex">x</script> 项，先把那一项用 <script type="math/tex">u=x^2+a^2</script> 换掉，只对常数分子的部分递推。

</details>

## 三角分式与根式怎样化成有理式

### 分母里的一对正余弦

设 <script type="math/tex">D=a\cos x+b\sin x</script>，其中 <script type="math/tex">a^2+b^2\gt 0</script>。求 <script type="math/tex">\int\frac{\cos x}D\thinspace \mathrm dx</script>，先试着从 <script type="math/tex">D</script> 和 <script type="math/tex">D^{\prime}</script> 拼出分子。

<script type="math/tex; mode=display">\begin{gathered}D^{\prime}=-a\sin x+b\cos x,\\ aD+bD^{\prime}=(a^2+b^2)\cos x.\end{gathered}</script>

在 <script type="math/tex">D\ne0</script> 的区间内，两边同除以分母，积分便得到

<script type="math/tex; mode=display">\begin{gathered}\int\frac{\cos x}D\thinspace \mathrm dx\\=\frac{ax+b\ln|D|}{a^2+b^2}+C.\end{gathered}</script>

若遇到三次幂，先看能否用立方和分解，再选择哪一组正余弦配微分。

**练习**　求 <script type="math/tex">\int\frac{\mathrm dx}{\sin^3x+\cos^3x}</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

记 <script type="math/tex">u=\sin x+\cos x</script>、<script type="math/tex">v=\sin x-\cos x</script>。有 <script type="math/tex">v^{\prime}=u</script>、<script type="math/tex">u^{\prime}=-v</script> 和 <script type="math/tex">u^2+v^2=2</script>。分母里已经有 <script type="math/tex">u</script>，怎样让分子也出现一个 <script type="math/tex">u</script>？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

立方和公式给出

<script type="math/tex; mode=display">\begin{gathered}\sin^3x+\cos^3x\\=u(1-\sin x\cos x)\\=\frac{u(1+v^2)}2.\end{gathered}</script>

在 <script type="math/tex">u\ne0</script> 的各段上，分子分母同乘 <script type="math/tex">u</script>。分子变成 <script type="math/tex">\mathrm dv</script>，分母中的 <script type="math/tex">u^2</script> 变成 <script type="math/tex">2-v^2</script>。于是要积的微分为

<script type="math/tex; mode=display">\begin{gathered}\frac{2\thinspace \mathrm dv}{(2-v^2)(1+v^2)}\\=\frac23\left(\frac{\mathrm dv}{2-v^2}+\frac{\mathrm dv}{1+v^2}\right).\end{gathered}</script>

平方差给对数，平方和给反正切。所得原函数为

<script type="math/tex; mode=display">\begin{gathered}\frac1{3\sqrt2}\ln\left|\frac{\sqrt2+v}{\sqrt2-v}\right|\\+\frac23\arctan v+C.\end{gathered}</script>

代回 <script type="math/tex">v=\sin x-\cos x</script>。原分母为零的点仍要排除。

</details>

**变式**　求 <script type="math/tex">\int\frac{\sin x}{\sqrt{2+\sin2x}}\thinspace \mathrm dx</script>。这次同一个根号可以用两种方式改写。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

沿用 <script type="math/tex">u,v</script>。将分子写成 <script type="math/tex">\frac{u+v}2</script>，第一项配 <script type="math/tex">\mathrm dv</script>，第二项配 <script type="math/tex">-\mathrm du</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">2+\sin2x=3-v^2=1+u^2</script>，原积分等于

<script type="math/tex; mode=display">\begin{gathered}\frac12\int\frac{\mathrm dv}{\sqrt{3-v^2}}\\-\frac12\int\frac{\mathrm du}{\sqrt{1+u^2}}.\end{gathered}</script>

逐项积分得到

<script type="math/tex; mode=display">\begin{gathered}\frac12\arcsin\frac v{\sqrt3}\\-\frac12\ln\left(u+\sqrt{1+u^2}\right)+C.\end{gathered}</script>

这里 <script type="math/tex">|v|\le\sqrt2\lt \sqrt3</script> 且 <script type="math/tex">\sqrt{1+u^2}\gt |u|</script>。反正弦的输入和对数的真数都在允许范围内。

</details>

### 正切代换引入的跳跃怎样修复

设 <script type="math/tex">a,b\gt 0</script>，计算

<script type="math/tex; mode=display">\int\frac{\mathrm dx}{a^2\sin^2x+b^2\cos^2x}.</script>

原分母处处为正。先在 <script type="math/tex">\cos x\ne0</script> 的一段内同除以 <script type="math/tex">\cos^2x</script>，令 <script type="math/tex">t=\tan x</script>，得到

<script type="math/tex; mode=display">\begin{gathered}\int\frac{\mathrm dt}{a^2t^2+b^2}\\=\frac1{ab}\arctan\left(\frac ab t\right)+C.\end{gathered}</script>

从左向右跨过 <script type="math/tex">\frac\pi2</script>，反正切主值却从接近 <script type="math/tex">\frac\pi2</script> 跳到接近 <script type="math/tex">-\frac\pi2</script>。原式连续，如何把局部结果接起来？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

算出每过一个切口会损失多少，再按所在区间补回。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

对每个 <script type="math/tex">k\in\mathbb Z</script>，在 <script type="math/tex">|x-k\pi|\lt \frac\pi2</script> 内取

<script type="math/tex; mode=display">\begin{gathered}F(x)=\frac1{ab}\arctan\left(\frac ab t\right)\\+\frac{k\pi}{ab}+C,\quad t=\tan x.\end{gathered}</script>

在 <script type="math/tex">x=k\pi+\frac\pi2</script> 处取共同极限 <script type="math/tex">\frac{(k+\frac12)\pi}{ab}+C</script>。两侧导数都趋于 <script type="math/tex">\frac1{a^2}</script>，对接点和邻近点应用中值定理可知，接点导数也等于这个值。

若 <script type="math/tex">a=0,b\gt 0</script>，原函数为 <script type="math/tex">\frac{\tan x}{b^2}+C</script>。若 <script type="math/tex">b=0,a\gt 0</script>，原函数为 <script type="math/tex">-\frac{\cot x}{a^2}+C</script>。这两种情况下原分母确实会为零，不能跨越奇点拼接。

</details>

### 根式换元如何连同微分一起处理

同一个 <script type="math/tex">x</script> 同时以 <script type="math/tex">x^{\frac12}</script> 和 <script type="math/tex">x^{\frac13}</script> 出现时，在 <script type="math/tex">x\gt 0</script> 上令 <script type="math/tex">x=t^6</script>，取 <script type="math/tex">t\gt 0</script>。两个根式分别成为 <script type="math/tex">t^3,t^2</script>，而 <script type="math/tex">\mathrm dx=6t^5\thinspace \mathrm dt</script>。

遇到 <script type="math/tex">\sqrt{x^2+2x+2}</script>，先平移 <script type="math/tex">z=x+1</script>。令 <script type="math/tex">t=z+\sqrt{z^2+1}\gt 0</script>，利用共轭式的乘积为 <script type="math/tex">1</script>，有

<script type="math/tex; mode=display">\begin{gathered}z=\frac{t-t^{-1}}2,\\\sqrt{z^2+1}=\frac{t+t^{-1}}2,\\ \mathrm dz=\frac{1+t^{-2}}2\thinspace \mathrm dt.\end{gathered}</script>

若出现两个根式的比值，可把比值整体设为新变量。例如 <script type="math/tex">t=\sqrt{\frac{x-1}{x+1}}</script>，平方后解得 <script type="math/tex">x=\frac{1+t^2}{1-t^2}</script>。应保留 <script type="math/tex">t\ge0</script>、<script type="math/tex">t\ne1</script>，分别检查 <script type="math/tex">x\lt -1</script> 与 <script type="math/tex">x\ge1</script> 上的对应关系。

### 综合练习一　根式对数与重复一次因子

在 <script type="math/tex">x\gt 1</script> 时求

<script type="math/tex; mode=display">\int\frac{x\ln(1+\sqrt x)}{(x^2-1)^2}\thinspace \mathrm dx.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先积 <script type="math/tex">\frac{x}{(x^2-1)^2}</script>，把对数留给求导。设 <script type="math/tex">t=\sqrt x</script> 后，分母 <script type="math/tex">t^4-1</script> 本身已有一个 <script type="math/tex">t+1</script>，对数求导还会再给一个。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">v=-\frac1{2(x^2-1)}</script>。分部后得到 <script type="math/tex">v\ln(1+t)+\frac12\int R(t)\thinspace \mathrm dt</script>，其中

<script type="math/tex; mode=display">\begin{gathered}R(t)=\frac1{(t^4-1)(t+1)}.\end{gathered}</script>

把 <script type="math/tex">t^4-1</script> 分解为 <script type="math/tex">(t-1)(t+1)(t^2+1)</script>，再按重数列式。

<script type="math/tex; mode=display">\begin{gathered}R(t)=\frac A{t-1}+\frac B{t+1}\\+\frac C{(t+1)^2}+\frac{Dt+E}{t^2+1}.\end{gathered}</script>

**为何可以代入区间外的数？** 清除分母后，两边的多项式在 <script type="math/tex">t\gt 1</script> 上相等。差多项式有无穷多个零点，只能恒为零。因此可以在多项式恒等式中代 <script type="math/tex">1,-1</script>，得到 <script type="math/tex">A=\frac18</script>、<script type="math/tex">C=-\frac14</script>。

**怎样单独算出 <script type="math/tex">B</script>？** 将 <script type="math/tex">R(t)</script> 乘以 <script type="math/tex">(t+1)^2</script>，约分后记为

<script type="math/tex; mode=display">H(t)=\frac1{(t-1)(t^2+1)}.</script>

右边除 <script type="math/tex">C+B(t+1)</script> 外，其余各项都带 <script type="math/tex">(t+1)^2</script>，且剩余分母在 <script type="math/tex">-1</script> 不为零。于是

<script type="math/tex; mode=display">B=H^{\prime}(-1)=-\frac38.</script>

清分母后比较四次项，再代入 <script type="math/tex">t=0</script>，分别得到

<script type="math/tex; mode=display">\begin{gathered}A+B+D=0,\\1=A-B-C-E.\end{gathered}</script>

所以 <script type="math/tex">D=\frac14</script>、<script type="math/tex">E=-\frac14</script>。积分时别忘了外面的 <script type="math/tex">\frac12</script>。令

<script type="math/tex; mode=display">L=\ln\frac{(t-1)(1+t^2)}{(t+1)^3},</script>

所求原函数可写成

<script type="math/tex; mode=display">\begin{gathered}v\ln(1+t)+\frac L{16}\\+\frac1{8(t+1)}-\frac18\arctan t\\+C_0.\end{gathered}</script>

其中 <script type="math/tex">t=\sqrt x\gt 1</script>。平方分母项积分时有一个负号，和负系数相消，故 <script type="math/tex">\frac1{8(t+1)}</script> 前取正号。

</details>

### 综合练习二　两个只差常数的二次因子

已知 <script type="math/tex">F^{\prime}(x)=\frac{\arctan\sqrt x}{(x+2)^2}</script>，其中 <script type="math/tex">x\gt 0</script>。求 <script type="math/tex">F(x)</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

让反正切求导，取 <script type="math/tex">v=-\frac1{x+2}</script>，再令 <script type="math/tex">t=\sqrt x</script>。分部公式里的减号与 <script type="math/tex">v</script> 的负号相消。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

剩余积分的分母是两个二次因子的乘积。两者相差 <script type="math/tex">1</script>，直接相减即可通分还原。

<script type="math/tex; mode=display">\begin{gathered}\frac1{(t^2+1)(t^2+2)}\\=\frac1{t^2+1}-\frac1{t^2+2}.\end{gathered}</script>

第二项用 <script type="math/tex">t=\sqrt2 s</script>，微分带出 <script type="math/tex">\sqrt2</script>，分母提出 <script type="math/tex">2</script>。合并后得到

<script type="math/tex; mode=display">\begin{gathered}F(x)=-\frac{\arctan\sqrt x}{x+2}\\+\arctan\sqrt x\\-\frac1{\sqrt2}\arctan\sqrt{\frac x2}+C.\end{gathered}</script>

求导时用 <script type="math/tex">(\arctan\sqrt x)^{\prime}=\frac1{2\sqrt x(1+x)}</script>。后两个反正切项的导数之和恰好抵消第一项分子求导带来的部分。

</details>

验算时把结果放回原来的区间。先看分母、对数和根号，再看换元有没有引入额外切口，最后对答案求导。即使某个积分无法写成初等函数，只要被积函数在区间上连续，仍可用变上限积分构造原函数。

[上一篇：分部积分：乘积求导、循环与降阶递推](/notes/engineering-math-indefinite-integrals-03/) · [下一篇：不定积分自测：原函数存在性、可积性与分支](/notes/engineering-math-indefinite-integrals-05/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
