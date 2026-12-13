---
title: 等差数列、等比数列与差比求和
date: 2026-12-13 10:31:00
description: 从相邻项的差与倍数出发，用倒序相加、错位相减和待定系数求有限和。
categories: [工科数学分析]
tags: [中学数学之旅, 数列, 等差数列, 等比数列]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/arithmetic-reverse-pairing.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 等差与等比数列的通项和有限和

### 公差、通项与任意起点

若每一步都加同一个数 <script type="math/tex">d</script>，则 <script type="math/tex">a_{k+1}-a_k=d</script>。从第 <script type="math/tex">m</script> 项走到第 <script type="math/tex">n</script> 项经过 <script type="math/tex">n-m</script> 次变化，所以 <script type="math/tex">a_n=a_m+(n-m)d</script>。取 <script type="math/tex">m=1</script> 得到 <script type="math/tex">a_n=a_1+(n-1)d</script>。这个推导也适用于 <script type="math/tex">d=0</script> 和负公差。若已知两项 <script type="math/tex">a_m,a_n</script> 且 <script type="math/tex">m\ne n</script>，可先用 <script type="math/tex">d=\dfrac{a_n-a_m}{n-m}</script> 找到公差，再补首项。

### 倒序相加与部分和

设 <script type="math/tex">S_n=\sum_{k=1}^n a_k</script>。将它另写一遍并倒序，逐列求和。第 <script type="math/tex">k</script> 列有 <script type="math/tex">a_k+a_{n+1-k}=a_1+a_n</script>，共有 <script type="math/tex">n</script> 列。两行把每一项各数两次，因此
<script type="math/tex; mode=display">
\begin{aligned}
S_n&=\dfrac{n(a_1+a_n)}2\\
   &=na_1+\dfrac{n(n-1)}2d .
\end{aligned}
</script>

![等差数列倒序后，逐列配成和为六的五对](/images/engineering-math/arithmetic-reverse-pairing.webp)

*图中用首项为一、公差为一的五项说明配对。奇数项的中间一列也有两份，最后统一除以二。*

因此等差数列的部分和是关于 <script type="math/tex">n</script> 的至多二次式，无常数项。反过来，若 <script type="math/tex">S_n=An^2+Bn</script> 且 <script type="math/tex">S_0=0</script>，相邻的部分和作差得到 <script type="math/tex">a_n=2An+B-A</script>，所以公差为 <script type="math/tex">2A</script>。

### 通项的指数与公比的分支

每一步都乘同一个非零常数 <script type="math/tex">q</script> 时，<script type="math/tex">b_{k+1}=qb_k</script>，因此 <script type="math/tex">b_n=b_1q^{n-1}</script>。按通常的等比数列定义，首项非零，公比可由相邻项相除取得。负公比会使项的符号交替，分段讨论求和时只需先判断 <script type="math/tex">q</script> 是否等于 <script type="math/tex">1</script>。

令 <script type="math/tex">T_n=\sum_{k=1}^n b_k</script>。把 <script type="math/tex">T_n</script> 乘 <script type="math/tex">q</script> 后，指数整体向右移动一位。相减只剩首项和末端多出来的一项，故 <script type="math/tex">(1-q)T_n=b_1(1-q^n)</script>。
<script type="math/tex; mode=display">
T_n=
\begin{cases}
nb_1,&q=1,\\[3pt]
\dfrac{b_1(1-q^n)}{1-q},&q\ne1.
\end{cases}
</script>

有限和对负公比同样成立。只有继续取 <script type="math/tex">n\to\infty</script> 且 <script type="math/tex">\lvert q\rvert\lt1</script> 时，才能令 <script type="math/tex">q^n\to0</script>，在极限里得到 <script type="math/tex">\dfrac{b_1}{1-q}</script>。

| 已知的信息 | 找通项先做什么 | 求有限和先做什么 |
| --- | --- | --- |
| 相邻项的差恒定 | 数清走了几步 | 倒序配对 |
| 相邻项的比恒定 | 数清乘了几次 | 乘公比对齐幂次 |
| 每项是线性因子乘指数因子 | 分别读出公差和公比 | 错位相减或构造反差分 |

### 练习：从七加到七十九

求 <script type="math/tex">7+11+15+\cdots+79</script>。

<details class="math-callout" data-kind="hint">
<summary>提示 · 先数间隔，再数项数</summary>

从首项走到末项共跨过多少个公差？项数比间隔数多一。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

公差为 <script type="math/tex">4</script>，间隔数是 <script type="math/tex">\dfrac{79-7}{4}=18</script>，共有 <script type="math/tex">19</script> 项。首尾配对后，所求和为 <script type="math/tex">\dfrac{19(7+79)}{2}=817</script>。

</details>

### 练习：有限等比和与无穷极限

求 <script type="math/tex">\sum_{k=0}^{n-1}(-\dfrac12)^k</script>，并求它在 <script type="math/tex">n\to\infty</script> 时的极限。

<details class="math-callout" data-kind="hint">
<summary>提示 · 先保留末尾的幂</summary>

指数从零到 <script type="math/tex">n-1</script>，共有 <script type="math/tex">n</script> 项。写完有限和，再判断公比的绝对值。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

首项为 <script type="math/tex">1</script>，公比为 <script type="math/tex">-\dfrac12</script>，有限和为 <script type="math/tex">\dfrac23\left[1-(-\dfrac12)^n\right]</script>。尾项的符号随 <script type="math/tex">n</script> 改变，绝对值趋于零，所以极限是 <script type="math/tex">\dfrac23</script>。

</details>

## 差比数列的错位相减和裂项

### 同次幂相减，把一次系数降成常数

设 <script type="math/tex">c_k=(a+(k-1)d)r^{k-1}</script>，记 <script type="math/tex">S_n=\sum_{k=1}^n c_k</script>。写出 <script type="math/tex">S_n</script> 和 <script type="math/tex">rS_n</script>，按指数从零到 <script type="math/tex">n</script> 对齐。中间同次幂从两个相邻线性系数各取一个，作差恒为 <script type="math/tex">d</script>。于是
<script type="math/tex; mode=display">
\begin{aligned}
(1-r)S_n={}&a+d\sum_{j=1}^{n-1}r^j\\
 &-(a+(n-1)d)r^n.
\end{aligned}
</script>

若 <script type="math/tex">r\ne1</script>，中间的和等于 <script type="math/tex">\dfrac{r(1-r^{n-1})}{1-r}</script>，代回即可解出 <script type="math/tex">S_n</script>。若 <script type="math/tex">r=1</script>，原式直接是等差和。写完以后，用 <script type="math/tex">n=1</script> 检查：中间是空和，等式两边均为 <script type="math/tex">a(1-r)</script>。

### 待定系数与差比和公式

同样的一类和可以先构造反差分。用 <script type="math/tex">c_k=(ak+b)q^{k-1}</script> 表示通项，假设 <script type="math/tex">q\ne1</script>，设 <script type="math/tex">F(k)=(Ak+B)q^k</script>。计算相邻两项之差：
<script type="math/tex; mode=display">
\begin{aligned}
F(k)-F(k-1)
&=[A(q-1)k+A+B(q-1)]q^{k-1}.
\end{aligned}
</script>

若令 <script type="math/tex">A(q-1)=a</script>、<script type="math/tex">A+B(q-1)=b</script>，差分就与 <script type="math/tex">c_k</script> 相同。通项有一次因子，待定式也选一次因子，原因是差分后这一次数在 <script type="math/tex">q\ne1</script> 时仍会保留。将差分从 <script type="math/tex">1</script> 累加到 <script type="math/tex">n</script>，中间项相消，得到课堂笔记称为「苹果公式」的闭式：
<script type="math/tex; mode=display">
\begin{aligned}
A&=\dfrac{a}{q-1},&
B&=\dfrac{b-A}{q-1},\\
S_n&=F(n)-F(0)=(An+B)q^n-B .
\end{aligned}
</script>

同一个公式也可以用分部求和推出。令 <script type="math/tex">u_k=q^{k-1}</script>、<script type="math/tex">v_k=ak+b</script>、<script type="math/tex">U_k=\sum_{i=1}^ku_i</script>。由 <script type="math/tex">u_k=U_k-U_{k-1}</script> 并移一次指标，得到 <script type="math/tex">S_n=U_nv_n-a\sum_{k=1}^{n-1}U_k</script>。原来的线性因子经过差分变成常数，剩余的 <script type="math/tex">U_k</script> 只含常数和几何幂。

### 例题：用两种方法核对同一个和

求 <script type="math/tex">S_n=\sum_{k=1}^n(2k+1)3^k</script>。

<details class="math-callout" data-kind="hint">
<summary>提示 · 对齐幂次，也可以先配系数</summary>

错位相减时，先找零阶和最高阶的端项，再算中间系数。若用反差分，先把指数写成与通用公式相同的 <script type="math/tex">3^{k-1}</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开两种解法</summary>

改写成 <script type="math/tex">(6k+3)3^{k-1}</script>。通式中 <script type="math/tex">a=6</script>、<script type="math/tex">b=3</script>、<script type="math/tex">q=3</script>，所以 <script type="math/tex">A=3</script>、<script type="math/tex">B=0</script>，得到 <script type="math/tex">S_n=3n3^n</script>。也可检查 <script type="math/tex">F(k)=3k3^k</script> 的差分：
<script type="math/tex; mode=display">
3k3^k-3(k-1)3^{k-1}=(2k+1)3^k.
</script>

用错位相减复核时，首项是 <script type="math/tex">9</script>，中间每个 <script type="math/tex">3^j</script> 的系数为 <script type="math/tex">2</script>，末端为 <script type="math/tex">-(2n+1)3^{n+1}</script>。
<script type="math/tex; mode=display">
\begin{aligned}
-2S_n&=9+2\sum_{j=2}^{n}3^j-(2n+1)3^{n+1}\\
     &=-2n3^{n+1}.
\end{aligned}
</script>

两种方法都给出 <script type="math/tex">n3^{n+1}</script>，且 <script type="math/tex">n=1</script> 时确实为 <script type="math/tex">9</script>。

</details>

### 练习：公式分母为零时回到通项

计算 <script type="math/tex">\sum_{k=1}^n(3k-2)q^{k-1}</script> 在 <script type="math/tex">q=1</script> 时的值，并说出 <script type="math/tex">q\ne1</script> 时待定系数满足的关系。

<details class="math-callout" data-kind="hint">
<summary>提示 · 先看指数因子还在不在</summary>

当 <script type="math/tex">q=1</script> 时，写出第一项和第 <script type="math/tex">n</script> 项。另一个分支直接比较一次项与常数项。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当 <script type="math/tex">q=1</script> 时，第一项为 <script type="math/tex">1</script>，末项为 <script type="math/tex">3n-2</script>，和为 <script type="math/tex">\dfrac{n(3n-1)}2</script>。当 <script type="math/tex">q\ne1</script> 时，<script type="math/tex">A(q-1)=3</script>、<script type="math/tex">A+B(q-1)=-2</script>，求得系数后代入 <script type="math/tex">(An+B)q^n-B</script>。

</details>

[上一篇：数学归纳法](/notes/engineering-math-journey-07-01/) · [下一篇：斐波那契数列与数列求和](/notes/engineering-math-journey-07-03/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
