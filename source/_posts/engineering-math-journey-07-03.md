---
title: 斐波那契数列与数列求和
date: 2026-12-13 10:32:00
description: 从二阶递推推出比内公式和几个斐波那契恒等式，再学习裂项、分部求和以及部分和与通项的互化。
categories: [工科数学分析]
tags: [中学数学之旅, 斐波那契数列, 数列求和, 递推]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/fibonacci-square-tiling.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 斐波那契递推、比内公式与求和恒等式

### 两个初值决定整个数列

从 <script type="math/tex">F_0=0</script> 和 <script type="math/tex">F_1=1</script> 出发，规定 <script type="math/tex">F_n=F_{n-1}+F_{n-2}</script>（<script type="math/tex">n\ge2</script>）。于是得到 <script type="math/tex">0,1,1,2,3,5,8,13,\ldots</script>。连续两项可算出再后一项，所以只要两个候选数列遵守相同的递推，又在前两项相等，它们就逐项相同。

取非零的 <script type="math/tex">x</script>，问等比数列 <script type="math/tex">x^n</script> 何时满足这个相邻关系。代入式子并同除以 <script type="math/tex">x^{n-2}</script>，得到 <script type="math/tex">x^2-x-1=0</script>，两根分别是
<script type="math/tex; mode=display">
\varphi=\dfrac{1+\sqrt5}{2},\qquad
\psi=\dfrac{1-\sqrt5}{2}.
</script>

递推对加法和数乘封闭，因此 <script type="math/tex">A\varphi^n+B\psi^n</script> 也满足。利用初值得到 <script type="math/tex">A+B=0</script> 与 <script type="math/tex">A\varphi+B\psi=1</script>，而 <script type="math/tex">\varphi-\psi=\sqrt5</script>。唯一的结果就是比内公式：
<script type="math/tex; mode=display">
F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}.
</script>

求 <script type="math/tex">\dfrac{F_{n+1}}{F_n}</script> 时，将分子、分母同时除以 <script type="math/tex">\varphi^n</script>。由于 <script type="math/tex">\lvert\dfrac{\psi}{\varphi}\rvert\lt1</script>，两处 <script type="math/tex">\psi</script> 的贡献都消失，故比值趋于 <script type="math/tex">\varphi</script>。

### 前几项和、平方和与对称项

递推式可以改写成 <script type="math/tex">F_k=F_{k+2}-F_{k+1}</script>。将它相加，只剩 <script type="math/tex">F_{n+2}-F_2</script>。平方和使用同样的思路，但要先把一个 <script type="math/tex">F_k</script> 写成 <script type="math/tex">F_{k+1}-F_{k-1}</script>，于是有
<script type="math/tex; mode=display">
F_k^2=F_kF_{k+1}-F_{k-1}F_k.
</script>

这两个乘积可理解为相邻拼接阶段的矩形面积。逐项相加后，中间矩形各出现两次且符号相反。由于 <script type="math/tex">F_0F_1=0</script>，得到
<script type="math/tex; mode=display">
\sum_{k=1}^nF_k=F_{n+2}-1,\qquad
\sum_{k=1}^nF_k^2=F_nF_{n+1}.
</script>

![边长为斐波那契数的正方形逐个拼成矩形](/images/engineering-math/fibonacci-square-tiling.webp)

*已有矩形的两边为相邻斐波那契数。沿较长的边拼接一个同边长的正方形，就得到两边为下一组相邻数的新矩形。*

如果要化简相隔两项的对称和，把两头往中间消元即可。对 <script type="math/tex">n\ge2</script>，有 <script type="math/tex">F_{n+2}=2F_n+F_{n-1}</script>、<script type="math/tex">F_{n-2}=F_n-F_{n-1}</script>，相加得到 <script type="math/tex">F_{n+2}+F_{n-2}=3F_n</script>。这里的 <script type="math/tex">n\ge2</script> 保证左边的最小下标不小于零。

### 相邻项乘积和需要区分奇偶

记 <script type="math/tex">S_n=\sum_{k=1}^nF_kF_{k+1}</script>。奇、偶末项的公式分别为
<script type="math/tex; mode=display">
S_n=
\begin{cases}
F_{n+1}^2,& n\text{ 为奇数},\\
F_nF_{n+2},& n\text{ 为偶数}.
\end{cases}
</script>

在 <script type="math/tex">n=1</script> 时和等于 <script type="math/tex">1=F_2^2</script>。若奇数下标的式子成立，加入下一项后得到
<script type="math/tex; mode=display">
S_{2m}=F_{2m}^2+F_{2m}F_{2m+1}=F_{2m}F_{2m+2}.
</script>
再加入一项，得到 <script type="math/tex">S_{2m+1}=(F_{2m}+F_{2m+1})F_{2m+2}=F_{2m+2}^2</script>。两个式子彼此推动，所以覆盖所有正整数。

### 练习：求一段斐波那契数的和

计算 <script type="math/tex">F_4+F_5+\cdots+F_9</script> 和 <script type="math/tex">F_4^2+F_5^2+\cdots+F_9^2</script>。

<details class="math-callout" data-kind="hint">
<summary>提示 · 从前九项里扣除前三项</summary>

两种和对应两种前缀公式。代入前先写清较小前缀的末项下标。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

一次和为 <script type="math/tex">F_{11}-F_5=89-5=84</script>。平方和为 <script type="math/tex">F_9F_{10}-F_3F_4=34\cdot55-2\cdot3=1864</script>。平方和由末两项确定，前缀差分时需将整个乘积扣除。

</details>

## 裂项、分部求和与通项的互化

### 先识别什么能抵消

| 通项的结构 | 可先尝试的方法 | 需要检查的边界 |
| --- | --- | --- |
| 等差或等比 | 直接用前项和公式 | 项数与公比 |
| 一次因子乘指数 | 错位相减或比较系数 | 首项、末项以及公比等于一的情形 |
| 相邻因子的分式或根式之差 | 拆成相邻项的差 | 能留下几层端项 |
| 一因子好累加，另一因子好求差 | Abel 分部求和 | 部分和的零号项与最后一项 |

对已知的求和公式，最直接的核对是验证初值和 <script type="math/tex">S_n-S_{n-1}=a_n</script>。这一思路也能构造公式。比如 <script type="math/tex">\sum_{k=1}^n k</script> 可先从倒序配对猜到 <script type="math/tex">\dfrac{n(n+1)}2</script>，再作差验证。若要找 <script type="math/tex">\sum_{k=1}^n k^2</script>，可用三次差分
<script type="math/tex; mode=display">
(k+1)^3-k^3=3k^2+3k+1.
</script>
求和后，左边只剩 <script type="math/tex">(n+1)^3-1</script>，右边除平方和外均为已知量，由此解得 <script type="math/tex">\dfrac{n(n+1)(2n+1)}6</script>。也可对该闭式作归纳验证，或设反差分是三次多项式，再比较系数确定它。

### 裂项、差分和根式的尺度

若 <script type="math/tex">a_k=G(k)-G(k-1)</script>，有限求和给出 <script type="math/tex">G(n)-G(0)</script>。在有理分式里，可以逐项写出首尾检查；如 <script type="math/tex">\dfrac1{k(k+2)}=\dfrac12\big(\dfrac1k-\dfrac1{k+2}\big)</script>，下标错开两格，两边各留两项。阶乘也可以裂项，例子是 <script type="math/tex">k\cdot k!=(k+1)!-k!</script>。从依次列项的角度，这些方法都在为 <script type="math/tex">a_k</script> 寻找一个「累积量」的相邻差分。

根式差常要先乘共轭。比如
<script type="math/tex; mode=display">
\sqrt{k+1}-\sqrt{k}=\dfrac1{\sqrt{k+1}+\sqrt{k}}.
</script>
后一个形式便于看单项大小，前一个形式便于看求和如何相消。若原式是 <script type="math/tex">\sqrt{k^2+k}-\sqrt{k^2-k}</script>，乘共轭得到
<script type="math/tex; mode=display">
\dfrac{2}{\sqrt{1+\frac1k}+\sqrt{1-\frac1k}},
</script>
因此单项趋于 <script type="math/tex">1</script>。另一个同类例子是 <script type="math/tex">r_n=\sqrt{n^2+2n}-n</script>。乘共轭后得到：
<script type="math/tex; mode=display">
r_n=\dfrac{2}{\sqrt{1+\dfrac2n}+1}\to1 .
</script>
它的分母从较大的值趋于二，所以图中的点从下方向一靠近。相消需要真实的下标配对，极限只说明量级。

![根式差有理化后观察分子和分母的量级](/images/engineering-math/radical-difference-limit.webp)

### 练习：求有两层尾项的和

求 <script type="math/tex">\sum_{k=1}^n\dfrac1{k(k+2)}</script>，用 <script type="math/tex">n=1</script> 检查答案。

<details class="math-callout" data-kind="hint">
<summary>提示 · 两列的下标错开了两格</summary>

将各项写成两个倒数之差，并保留前两项与后两项。也可以把第二列整体换成从 <script type="math/tex">3</script> 开始的求和。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

逐项抵消后，留下 <script type="math/tex">\dfrac12\big(1+\dfrac12-\dfrac1{n+1}-\dfrac1{n+2}\big)</script>。代入 <script type="math/tex">n=1</script> 得 <script type="math/tex">\dfrac13</script>，等于第一项。原和的项数很大时，这个答案仍只需代入两个下标。

</details>

### 从相邻比值寻找反差分：Gosper 的思路

若非零项的相邻比值 <script type="math/tex">r(k)=\dfrac{a_k}{a_{k-1}}</script> 是下标的有理函数，可以寻找形如 <script type="math/tex">G(k)=y(k)a_k</script> 的反差分，其中 <script type="math/tex">y</script> 为有理函数。把假设代入 <script type="math/tex">G(k)-G(k-1)=a_k</script>，便得到
<script type="math/tex; mode=display">
r(k)y(k)-y(k-1)=r(k).
</script>
只要解出 <script type="math/tex">y</script> 并复核差分，就能写出首尾相消的闭式。例如 <script type="math/tex">a_k=\dfrac1{k(k+1)}</script> 在 <script type="math/tex">k\ge2</script> 有 <script type="math/tex">r(k)=\dfrac{k-1}{k+1}</script>，代入可检验 <script type="math/tex">y(k)=-k</script> 成立。因此 <script type="math/tex">G(k)=-\dfrac1{k+1}</script>；在 <script type="math/tex">k=0</script> 直接用这个化简后的表达式取边界，再把 <script type="math/tex">k=1</script> 代入差分复核。遇到原式或相邻比值的零点时，这一步尤其重要。

### Abel 分部求和：一边求和，另一边求差

记 <script type="math/tex">A_k=\sum_{i=1}^k a_i</script> 且 <script type="math/tex">A_0=0</script>。将 <script type="math/tex">a_k=A_k-A_{k-1}</script> 代入 <script type="math/tex">\sum_{k=1}^n a_kb_k</script>。第二列改用下标 <script type="math/tex">j=k-1</script>，与第一列对齐后，中间两项合并为 <script type="math/tex">A_k(b_k-b_{k+1})</script>，边界剩 <script type="math/tex">A_nb_n</script>：
<script type="math/tex; mode=display">
\begin{aligned}
\sum_{k=1}^n a_k b_k
&=A_nb_n\\
&\quad-\sum_{k=1}^{n-1}A_k(b_{k+1}-b_k).
\end{aligned}
</script>

和式中的指数因子适合先累加，多项式因子适合求差降次。两部分的选择决定新的和是否更容易算。

### 练习：用分部求和复核一个差比和

求 <script type="math/tex">\sum_{k=1}^n k2^{k-1}</script>。

<details class="math-callout" data-kind="hint">
<summary>提示 · 先累加指数因子</summary>

用 <script type="math/tex">a_k=2^{k-1}</script>、<script type="math/tex">b_k=k</script>。列出 <script type="math/tex">A_k</script>，并写出相邻的 <script type="math/tex">b_k</script> 之差。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

有 <script type="math/tex">A_k=2^k-1</script>，且 <script type="math/tex">b_{k+1}-b_k=1</script>。因此原和等于 <script type="math/tex">n(2^n-1)-\sum_{k=1}^{n-1}(2^k-1)</script>。用等比和化简，得到 <script type="math/tex">(n-1)2^n+1</script>，其中 <script type="math/tex">n=1</script> 时结果为 <script type="math/tex">1</script>。

</details>

### 部分和、连乘积和递推式怎样换回单项

若 <script type="math/tex">S_n=\sum_{k=1}^n a_k</script>，则 <script type="math/tex">a_1=S_1</script>，对 <script type="math/tex">n\ge2</script> 有 <script type="math/tex">a_n=S_n-S_{n-1}</script>。把 <script type="math/tex">S_0=0</script> 补进来后可统一写成作差。若题设的显式公式只对正整数成立，代入零只是代数上的外推，必须另验其常数项是否为零。例如对所有正整数有 <script type="math/tex">S_n=n^2+2</script>，则 <script type="math/tex">a_1=3</script>，而 <script type="math/tex">a_n=2n-1</script> 只适用于 <script type="math/tex">n\ge2</script>。

![两根相邻部分和柱子的高度差为当前项](/images/engineering-math/partial-sum-and-term.webp)

连乘积 <script type="math/tex">P_n=\prod_{k=1}^n a_k</script> 的对应操作是求商：若 <script type="math/tex">P_{n-1}\ne0</script>，则 <script type="math/tex">a_n=\dfrac{P_n}{P_{n-1}}</script>。一旦前面的因子使连乘积为零，就不能再单靠相邻的乘积恢复后来各项。若把 <script type="math/tex">P_0</script> 约定为 <script type="math/tex">1</script>，同一公式也覆盖首项。

若题目给出 <script type="math/tex">S_n</script> 和 <script type="math/tex">a_n</script> 的混合关系，可以分别写出下标为 <script type="math/tex">n</script> 和 <script type="math/tex">n-1</script> 的两条等式，通过作差把总和消去，或者用 <script type="math/tex">a_n=S_n-S_{n-1}</script> 将关系完全改写成关于 <script type="math/tex">S_n</script> 的递推。带平方或根式的隐式关系还要检查取根时的符号；变形得到的候选解须代回原关系。

### 练习：从部分和关系推出通项

已知 <script type="math/tex">S_n=2a_n-1</script> 对每个正整数 <script type="math/tex">n</script> 成立，求 <script type="math/tex">a_n</script>。

<details class="math-callout" data-kind="hint">
<summary>提示 · 首项与后续两步分别算</summary>

先用 <script type="math/tex">S_1=a_1</script>。当 <script type="math/tex">n\ge2</script> 时，从 <script type="math/tex">S_n-S_{n-1}=a_n</script> 消去两边的部分和。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

首项满足 <script type="math/tex">a_1=2a_1-1</script>，故 <script type="math/tex">a_1=1</script>。对 <script type="math/tex">n\ge2</script>，有 <script type="math/tex">a_n=2a_n-2a_{n-1}</script>，所以 <script type="math/tex">a_n=2a_{n-1}</script>，进而 <script type="math/tex">a_n=2^{n-1}</script>。其前 <script type="math/tex">n</script> 项和等于 <script type="math/tex">2^n-1</script>，代回恰为 <script type="math/tex">2a_n-1</script>。

</details>

[上一篇：等差数列、等比数列与差比求和](/notes/engineering-math-journey-07-02/) · [下一篇：数列递推、迭代与不动点](/notes/engineering-math-journey-07-04/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
