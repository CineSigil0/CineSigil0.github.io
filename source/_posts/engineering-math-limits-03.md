---
title: 极限性质的证明：保序性、加权平均与上下极限
date: 2026-12-16 10:30:00
description: 用互不相交的误差带证明唯一性与保序性，再从尾部估计推导加权平均、上下极限与递推数列的收敛。
categories: [工科数学分析]
tags: [极限与连续, 保序性, 加权平均, 上下极限]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/limit-separated-bands.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 误差带如何证明唯一性、保序性与有界性

一列数能不能同时趋于 <script type="math/tex">2</script> 和 <script type="math/tex">5</script>？给每个目标都留出 <script type="math/tex">1</script> 的误差，在数轴上画出允许的范围。假如从某一项起两个要求都满足，这一项该画在哪里？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先按两个目标各找一个分界编号 <script type="math/tex">N_1,N_2</script>。想让两份保证同时生效，应该从哪一项往后看？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">N=\max(N_1,N_2)</script>。只要 <script type="math/tex">n\gt N</script>，第 <script type="math/tex">n</script> 项就得同时属于 <script type="math/tex">(1,3)</script> 和 <script type="math/tex">(4,6)</script>。两个区间没有公共点，这样的项不存在。

</details>

### 两个目标离得再近也能分开

如果把 <script type="math/tex">2,5</script> 换成未知的 <script type="math/tex">a,b</script>，还可以取误差 <script type="math/tex">1</script> 吗？当它们相距很近时，这两条带可能重叠。只要假设 <script type="math/tex">a\ne b</script>，距离 <script type="math/tex">d=|a-b|</script> 就是一个固定正数。[极限定义](/notes/engineering-math-limits-02/)允许任选正误差，因此可以取 <script type="math/tex">\varepsilon=\dfrac d3</script>。

![两组开区间的半径各为中心间距的三分之一，中间仍有空隙](/images/engineering-math/limit-separated-bands.webp)

图中取 <script type="math/tex">a=1,b=3</script>。每条误差带向中间延伸 <script type="math/tex">\dfrac23</script>，中间还剩 <script type="math/tex">\dfrac23</script>。要让两条带之间留有正间隔，只需 <script type="math/tex">2\varepsilon\lt d</script>。

现在设 <script type="math/tex">x</script> 趋近定义域的聚点 <script type="math/tex">x_0</script>，同一个函数 <script type="math/tex">f</script> 在同一趋近过程中有两个不同的极限 <script type="math/tex">a,b</script>。分别找到半径 <script type="math/tex">\delta_1,\delta_2</script>，再取较小的半径。聚点条件保证在这个去心邻域里能找到允许的 <script type="math/tex">x</script>。于是

<script type="math/tex; mode=display">\begin{aligned}|a-b|&\le |a-f(x)|+|f(x)-b|\\ &\lt \dfrac{2|a-b|}{3}.\end{aligned}</script>

正数不可能小于自身的三分之二。这就证明了极限的唯一性。这里说的“最终”，对数列指某个下标以后的所有项，对函数指充分靠近目标点时所有允许的输入。左极限和右极限对应不同的趋近过程，可以各有一个不同的值。

### 两条带分别约束两个函数

设 <script type="math/tex">f\to a</script>、<script type="math/tex">g\to b</script>，且 <script type="math/tex">a\lt b</script>。在共同的趋近范围内，取 <script type="math/tex">\varepsilon=\dfrac{b-a}3</script>，仍让两条带分开。现在蓝带里放 <script type="math/tex">f</script>，绿带里放 <script type="math/tex">g</script>，从图上由左往右读出

<script type="math/tex; mode=display">f\lt a+\varepsilon\lt b-\varepsilon\lt g.</script>

这证明了极限严格有序时，函数值最终也严格有序。反过来，若最终 <script type="math/tex">f\le g</script> 且两者都有有限极限，就有 <script type="math/tex">a\le b</script>。否则 <script type="math/tex">a\gt b</script> 会推出最终 <script type="math/tex">f\gt g</script>，产生矛盾。

| 已知条件 | 能保证什么 |
| --- | --- |
| <script type="math/tex">a\gt 0</script> | 最终 <script type="math/tex">f\gt \dfrac a2</script> |
| 最终 <script type="math/tex">f\gt 0</script> 且 <script type="math/tex">f\to a</script> | <script type="math/tex">a\ge0</script> |
| 最终 <script type="math/tex">f\lt g</script> 且两者收敛 | <script type="math/tex">a\le b</script> |

第一行取 <script type="math/tex">\varepsilon=\dfrac a2</script> 即可。后两行中的等号不能轻易删掉。例如 <script type="math/tex">\dfrac1n</script> 每一项都为正，却趋于零。再看 <script type="math/tex">u_n=B-\dfrac1n</script>，每项都小于 <script type="math/tex">B</script>，极限却正好是 <script type="math/tex">B</script>。

想把极限严格压在 <script type="math/tex">B</script> 以下，可以找一个与 <script type="math/tex">n</script> 无关的 <script type="math/tex">\delta\gt 0</script>，使得最终 <script type="math/tex">u_n\le B-\delta</script>。若数列收敛，就有 <script type="math/tex">\lim\limits_{n\to\infty}u_n\le B-\delta\lt B</script>。

### 进阶例题　从固定区间里找出正差距

设 <script type="math/tex">f(1^+)=f(1)=1</script>，且当 <script type="math/tex">x\gt 1</script> 时满足

<script type="math/tex; mode=display">f^{\prime}(x)=\dfrac1{x^2+f(x)^2}.</script>

证明 <script type="math/tex">f(x)</script> 在正无穷远有有限极限，且极限严格小于 <script type="math/tex">1+\dfrac\pi4</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

导数为正。先利用右连续性把初值带进估计，再看 <script type="math/tex">[2,3]</script> 上导数与上界之间的差。这一段会随积分上限增大而消失吗？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由中值定理，<script type="math/tex">x\gt 1</script> 时 <script type="math/tex">f(x)\gt 1</script>，故 <script type="math/tex">0\lt f^{\prime}(x)\lt \dfrac1{1+x^2}</script>。从 <script type="math/tex">1+\varepsilon</script> 积到 <script type="math/tex">x</script> 再令 <script type="math/tex">\varepsilon\downarrow0</script>，右连续性给出 <script type="math/tex">f(x)\le 1+\arctan x-\dfrac\pi4</script>。函数递增且有上界，极限存在。

令 <script type="math/tex">h(t)=\dfrac1{1+t^2}-f^{\prime}(t)</script>。由导数方程可知 <script type="math/tex">h</script> 在 <script type="math/tex">[2,3]</script> 上连续且为正，所以 <script type="math/tex">\delta=\int_2^3h(t)\thinspace dt\gt 0</script>。当 <script type="math/tex">x\ge3</script>，积分区间 <script type="math/tex">[1,x]</script> 都包含这一段，故 <script type="math/tex">f(x)\le1+\dfrac\pi4-\delta</script>。取极限后仍保留这份正差距。单给 <script type="math/tex">f(1)=1</script> 而不要求右连续，就无法保证右边的积分从这个初值出发。

</details>

### 为什么收敛数列整体有界

若 <script type="math/tex">f(x)\to a</script>，固定 <script type="math/tex">\varepsilon=1</script>，在相应的去心邻域里就有

<script type="math/tex; mode=display">|f(x)|\le |a|+|f(x)-a|\lt |a|+1.</script>

这给出了局部的界。例如 <script type="math/tex">f(x)=x</script> 在 <script type="math/tex">x\to0</script> 时趋于零，在整条实轴上却没有统一的界。

对收敛数列，若 <script type="math/tex">n\gt N</script> 时有 <script type="math/tex">|a_n|\lt |a|+1</script>，剩下的只有前 <script type="math/tex">N</script> 个实数。把它们的绝对值和 <script type="math/tex">|a|+1</script> 放在一起取最大值，就得到对所有下标都有效的界。

### 无穷小怎样控制和、积与商

无穷小指在指定过程中趋于零的量。<script type="math/tex">\sin x</script> 在 <script type="math/tex">x\to0</script> 时是无穷小，在 <script type="math/tex">x\to\dfrac\pi2</script> 时趋于 <script type="math/tex">1</script>。常量 <script type="math/tex">0</script> 是无穷小，固定的 <script type="math/tex">0.0001</script> 则始终与零相距同一个正数。

把 <script type="math/tex">f</script> 与候选值 <script type="math/tex">a</script> 的差记为 <script type="math/tex">\alpha</script>。由 <script type="math/tex">f-a=\alpha</script> 直接得到

<script type="math/tex; mode=display">f\to a\iff f=a+\alpha,\quad\alpha\to0.</script>

- **相加**　固定 <script type="math/tex">m</script> 个无穷小。让每一项的绝对值都小于 <script type="math/tex">\dfrac\varepsilon m</script>，由三角不等式，总误差就小于 <script type="math/tex">\varepsilon</script>。若项数变为 <script type="math/tex">n</script>，把 <script type="math/tex">n</script> 个 <script type="math/tex">\dfrac1n</script> 相加就会得到 <script type="math/tex">1</script>。
- **相乘**　若 <script type="math/tex">|g|\le M</script> 在附近成立，令 <script type="math/tex">|\alpha|\lt \dfrac\varepsilon{M+1}</script> 即可保证 <script type="math/tex">|\alpha g|\lt \varepsilon</script>。所以 <script type="math/tex">x\sin\dfrac1x\to0</script>，尽管正弦因子在 <script type="math/tex">x\to0</script> 时一直振荡。
- **相除**　若 <script type="math/tex">g\to b\ne0</script>，取误差 <script type="math/tex">\dfrac{|b|}2</script>，由反三角不等式得到最终 <script type="math/tex">|g|\gt \dfrac{|b|}2</script>。因此 <script type="math/tex">\left|\dfrac\alpha g\right|\le\dfrac{2|\alpha|}{|b|}\to0</script>。

### 练习一　倒数的误差能压到多小

令 <script type="math/tex">a_n=2+\dfrac{(-1)^n}n</script>。证明 <script type="math/tex">a_n\to2</script>、<script type="math/tex">\dfrac1{a_n}\to\dfrac12</script>，并给出一个保证 <script type="math/tex">a_n\gt 1.9</script> 的下标范围。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先算 <script type="math/tex">|a_n-2|</script>。给倒数通分后，找一个对所有正整数 <script type="math/tex">n</script> 都有效的分母下界。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

<script type="math/tex">|a_n-2|=\dfrac1n\to0</script>。由 <script type="math/tex">a_n\ge2-\dfrac1n\ge1</script>，倒数的误差为 <script type="math/tex">\dfrac{|2-a_n|}{2|a_n|}\le\dfrac1{2n}</script>，也趋于零。当 <script type="math/tex">n\gt 10</script> 时，<script type="math/tex">a_n\ge2-\dfrac1n\gt 1.9</script>。

</details>

### 练习二　同时用上两个极限

已知 <script type="math/tex">a_n\to-2</script>、<script type="math/tex">b_n\to3</script>，证明最终 <script type="math/tex">b_n-a_n\gt 3</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

两个目标相距 <script type="math/tex">5</script>。两侧各留 <script type="math/tex">\dfrac12</script> 的误差，再把各自的下标要求合起来。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">\varepsilon=\dfrac12</script> 得到 <script type="math/tex">N_1,N_2</script>。当 <script type="math/tex">n\gt \max(N_1,N_2)</script>，有 <script type="math/tex">a_n\lt -\dfrac32</script> 且 <script type="math/tex">b_n\gt \dfrac52</script>。因此 <script type="math/tex">b_n-a_n\gt 4\gt 3</script>。

</details>

### 练习三　每项非零够不够

若 <script type="math/tex">a_n\to0</script>，且每项 <script type="math/tex">b_n\ne0</script>，商一定趋于零吗？请给出反例，再补一个充分条件。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

如果分子和分母以相同速度变小，商会怎样？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">a_n=b_n=\dfrac1n</script>，商恒为 <script type="math/tex">1</script>。若存在固定的 <script type="math/tex">c\gt 0</script>，使充分大的 <script type="math/tex">n</script> 都满足 <script type="math/tex">|b_n|\ge c</script>，则 <script type="math/tex">\left|\dfrac{a_n}{b_n}\right|\le\dfrac{|a_n|}c\to0</script>。分母有非零有限极限时就能找到这样的 <script type="math/tex">c</script>。

</details>

## 无穷大、加权平均与上下极限

### 越过一次和此后一直越过

当 <script type="math/tex">x\to x_0</script> 时，<script type="math/tex">f(x)\to+\infty</script> 的意思是，对任意 <script type="math/tex">M\gt 0</script>，都能选出 <script type="math/tex">\delta\gt 0</script>，使定义域中所有满足 <script type="math/tex">0\lt |x-x_0|\lt \delta</script> 的点都有 <script type="math/tex">f(x)\gt M</script>。负无穷把最后的要求换成 <script type="math/tex">f(x)\lt -M</script>。这里把不带正负号的 <script type="math/tex">f\to\infty</script> 约定为 <script type="math/tex">|f|\to+\infty</script>。

偶数项取 <script type="math/tex">n</script>、奇数项取 <script type="math/tex">0</script> 的数列无界，因为总能找到任意大的偶数项。但在任意靠后的位置都能找到零，绝对值也无法一直越过 <script type="math/tex">1</script>。若把奇数项改成 <script type="math/tex">1</script>，仍可用固定高度 <script type="math/tex">M=1</script> 否定它趋于正无穷。

相反，<script type="math/tex">a_n=(-1)^n n</script> 满足 <script type="math/tex">|a_n|\to+\infty</script>，却有无穷多个负项。要否定正无穷，找一个固定 <script type="math/tex">M\gt 0</script>，对每个 <script type="math/tex">N</script> 找到 <script type="math/tex">n\gt N</script> 使 <script type="math/tex">a_n\le M</script>。要否定绝对值趋于无穷，最后一步应改成 <script type="math/tex">|a_n|\le M</script>。

### 处理倒数和有界扰动

- 若 <script type="math/tex">|f|\to+\infty</script>，则最终 <script type="math/tex">f\ne0</script>，令 <script type="math/tex">|f|\gt \dfrac1\varepsilon</script> 就得到 <script type="math/tex">\dfrac1f\to0</script>。若 <script type="math/tex">f\to0</script> 且最终非零，则 <script type="math/tex">\left|\dfrac1f\right|\to+\infty</script>。例如 <script type="math/tex">\dfrac1x</script> 在零点两侧异号，不能写成双侧趋于正无穷。
- 当 <script type="math/tex">|g|\le B</script>，若 <script type="math/tex">f\to+\infty</script>，用 <script type="math/tex">f+g\ge f-B</script>。若 <script type="math/tex">f\to-\infty</script>，用 <script type="math/tex">f+g\le f+B</script>。这两条界各自保留了方向。
- 若 <script type="math/tex">|f|\to+\infty</script> 且 <script type="math/tex">g\to b\ne0</script>，最终 <script type="math/tex">|fg|\ge |f|\dfrac{|b|}2</script>。若改成 <script type="math/tex">0\lt |g|\le B</script>，则 <script type="math/tex">\left|\dfrac fg\right|\ge\dfrac{|f|}B</script>。要确定正负，还要检查两个因子的符号。

<script type="math/tex">\infty-\infty</script>、<script type="math/tex">0\cdot\infty</script>、<script type="math/tex">\dfrac00</script> 和 <script type="math/tex">\dfrac\infty\infty</script> 都是未定式。例如 <script type="math/tex">n</script> 乘以 <script type="math/tex">\dfrac1{n^2}</script>、<script type="math/tex">\dfrac1n</script> 或 <script type="math/tex">\dfrac1{\sqrt n}</script>，依次趋于零、等于一或趋于正无穷。

### 有限的前几项为什么能被平均掉

设 <script type="math/tex">a_k\to A</script>，权重 <script type="math/tex">w_k\ge0</script>，总权重 <script type="math/tex">W_n=\sum_{k=1}^n w_k\to+\infty</script>。对足够大的 <script type="math/tex">n</script>，分母为正，且

<script type="math/tex; mode=display">\dfrac{\sum_{k=1}^n w_ka_k}{W_n}\longrightarrow A.</script>

给定 <script type="math/tex">\varepsilon\gt 0</script>，先固定 <script type="math/tex">K</script>，使 <script type="math/tex">k\gt K</script> 时 <script type="math/tex">|a_k-A|\lt \dfrac\varepsilon2</script>。记前 <script type="math/tex">K</script> 项的加权绝对误差之和为 <script type="math/tex">C_K=\sum_{k=1}^K w_k|a_k-A|</script>。平均值与 <script type="math/tex">A</script> 的距离至多为

<script type="math/tex; mode=display">\dfrac{C_K}{W_n}+\dfrac\varepsilon2\cdot\dfrac{W_n-W_K}{W_n}.</script>

第一项的分子已经固定，最终小于 <script type="math/tex">\dfrac\varepsilon2</script>。第二项因权重非负而不超过 <script type="math/tex">\dfrac\varepsilon2</script>。两部分相加就得到所需的误差。

取 <script type="math/tex">w_k=1</script> 就是算术平均。取 <script type="math/tex">w_k=k</script>、<script type="math/tex">a_k=1+\dfrac1k</script>，平均值超出 <script type="math/tex">1</script> 的部分恰为 <script type="math/tex">\dfrac n{\sum_{k=1}^n k}=\dfrac2{n+1}</script>。若权重来自一个递增数列的相邻增量，先把增量求和，看总量是否趋于无穷。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

若 <script type="math/tex">w_k=2^{-k}</script>，且只有 <script type="math/tex">a_1=1</script>，其余项为零，第一项的贡献会消失吗？若只知道平均值收敛，能否倒推原列收敛？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

此时 <script type="math/tex">W_n=1-2^{-n}\to1</script>，平均值趋于 <script type="math/tex">\dfrac12</script>，而原列趋于零。反方向取 <script type="math/tex">a_k=(-1)^k</script>，算术平均趋于零，原列却一直在 <script type="math/tex">1</script> 与 <script type="math/tex">-1</script> 之间跳动。

</details>

### 算术平均能否继承正负无穷

若 <script type="math/tex">a_n\to+\infty</script>，任给 <script type="math/tex">M\gt 0</script>，选 <script type="math/tex">K</script> 使 <script type="math/tex">k\gt K</script> 时 <script type="math/tex">a_k\ge2M</script>。记 <script type="math/tex">s_n</script> 为前 <script type="math/tex">n</script> 项的算术平均，则

<script type="math/tex; mode=display">s_n\ge\dfrac{a_1+\cdots+a_K}n+2M\dfrac{n-K}n.</script>

右边趋于 <script type="math/tex">2M</script>，故最终 <script type="math/tex">s_n\gt M</script>。若 <script type="math/tex">a_n\to-\infty</script>，对 <script type="math/tex">-a_n</script> 使用刚才的论证即可。

只有绝对值趋于无穷时，正负项可能抵消。例如 <script type="math/tex">a_n=(-1)^n n</script>，每两项之和是 <script type="math/tex">1</script>。前 <script type="math/tex">2m</script> 项之和为 <script type="math/tex">m</script>，前 <script type="math/tex">2m+1</script> 项之和为 <script type="math/tex">-(m+1)</script>。两组平均值分别趋于 <script type="math/tex">\dfrac12</script> 和 <script type="math/tex">-\dfrac12</script>。

### 上下极限记录了哪些摆动

对于有界实数列，从第 <script type="math/tex">n</script> 项起截取整个尾部，记

<script type="math/tex; mode=display">U_n=\sup_{k\ge n}a_k,\qquad L_n=\inf_{k\ge n}a_k.</script>

每向后挪一步，可供选择的项就少一项。因此 <script type="math/tex">U_n</script> 单调不增，<script type="math/tex">L_n</script> 单调不减。两者有界，各有极限，分别记作 <script type="math/tex">\overline a=\limsup\limits_{n\to\infty}a_n</script> 与 <script type="math/tex">\underline a=\liminf\limits_{n\to\infty}a_n</script>。例如 <script type="math/tex">(-1)^n</script> 的每一段尾部都包含两个值，所以上极限是 <script type="math/tex">1</script>，下极限是 <script type="math/tex">-1</script>。

任给 <script type="math/tex">\varepsilon\gt 0</script>，充分靠后的项都落在 <script type="math/tex">[\underline a-\varepsilon,\overline a+\varepsilon]</script> 内。要找到真正逼近上极限的子列，第 <script type="math/tex">j</script> 步从上次下标之后选一个起点 <script type="math/tex">n</script>，使 <script type="math/tex">U_n\lt \overline a+\dfrac1j</script>。由上确界的定义，可选 <script type="math/tex">k\ge n</script> 使 <script type="math/tex">a_k\gt U_n-\dfrac1j</script>。把选到的下标记为 <script type="math/tex">k_j</script>，就有 <script type="math/tex">|a_{k_j}-\overline a|\lt \dfrac1j</script>。

对下确界同样操作，逐次取更大的下标 <script type="math/tex">\ell_j</script>，使 <script type="math/tex">|a_{\ell_j}-\underline a|\lt \dfrac1j</script>。因此上下极限分别是最大、最小的子列极限。两者相等时，整个尾部都被夹向同一个数，原列收敛。反过来，收敛列的所有子列都继承原极限。

### 递推式如何消除摆动

设 <script type="math/tex">a_{n+1}=qa_n+b_n</script>，其中 <script type="math/tex">0\lt q\lt 1</script>，<script type="math/tex">b_n\to B</script>。证明 <script type="math/tex">a_n</script> 收敛并求极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

直接假设 <script type="math/tex">a_n</script> 有极限，只能算出候选值。先用几何级数估计 <script type="math/tex">|a_n|</script>，再分别检查上下极限。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

收敛列有界，取 <script type="math/tex">|b_n|\le M</script>。反复代入递推式得到 <script type="math/tex">|a_n|\le |a_1|+\dfrac M{1-q}</script>。对任意 <script type="math/tex">\varepsilon\gt 0</script>，最终有

<script type="math/tex; mode=display">\begin{gathered}qa_n+B-\varepsilon\le a_{n+1},\\ a_{n+1}\le qa_n+B+\varepsilon.\end{gathered}</script>

移动一项不改变上下极限。由于 <script type="math/tex">q\gt 0</script>，取上极限再让 <script type="math/tex">\varepsilon\to0</script>，得到 <script type="math/tex">\overline a=q\overline a+B</script>。同理 <script type="math/tex">\underline a=q\underline a+B</script>。二者都等于 <script type="math/tex">\dfrac B{1-q}</script>，所以原列趋于这个值。反过来若 <script type="math/tex">a_n</script> 收敛，由 <script type="math/tex">b_n=a_{n+1}-qa_n</script> 可知 <script type="math/tex">b_n</script> 也收敛。

</details>

这里能把 <script type="math/tex">b_n</script> 夹在一个常数附近，是因为它确实收敛。若两列都振荡，上极限一般无法直接相加。例如 <script type="math/tex">(-1)^n</script> 与它的相反数各有上极限 <script type="math/tex">1</script>，两者之和却恒为零。

### 练习　变化的根次与分式求和

先求 <script type="math/tex">\dfrac1n\sum_{k=2}^n n^{\frac1k}</script> 的极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

靠前的根式最大。令 <script type="math/tex">K=\lfloor n^{\frac14}\rfloor</script>，把 <script type="math/tex">k\le K</script> 与 <script type="math/tex">k\gt K</script> 分开。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

前段至多有 <script type="math/tex">K</script> 项，每项不超过 <script type="math/tex">\sqrt n</script>，除以 <script type="math/tex">n</script> 后的贡献至多为 <script type="math/tex">n^{-\frac14}</script>。后面每项介于 <script type="math/tex">1</script> 与 <script type="math/tex">\exp(\dfrac{\ln n}{n^{\frac14}})</script> 之间，后者趋于 <script type="math/tex">1</script>，且 <script type="math/tex">\dfrac{n-K}n\to1</script>。所以原式趋于 <script type="math/tex">1</script>。

</details>

再求下面这个式子的极限。

<script type="math/tex; mode=display">\sqrt n\left(1-\sum_{k=1}^n\dfrac1{n+\sqrt k}\right).</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把 <script type="math/tex">1</script> 写成 <script type="math/tex">n</script> 个 <script type="math/tex">\dfrac1n</script> 的和。先逐项相减再乘 <script type="math/tex">\sqrt n</script>，看哪些部分可以统一估计。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

通分后得到

<script type="math/tex; mode=display">\dfrac1n\sum_{k=1}^n\dfrac{\sqrt{\frac kn}}{1+\frac{\sqrt k}n}.</script>

分母介于 <script type="math/tex">1</script> 和 <script type="math/tex">1+\dfrac1{\sqrt n}</script> 之间。把分母换成这两个端点分别给出上界与下界，两者都趋于同一个黎曼积分 <script type="math/tex">\int_0^1\sqrt t\thinspace dt=\dfrac23</script>。

</details>

### 进阶练习　积分中的误差会累积多少

当 <script type="math/tex">x\to+\infty</script>，求 <script type="math/tex">\int_0^x\sin\dfrac\pi{x+t}\thinspace dt</script> 的极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

区间长度也在增加。先用区间长度乘上最大的单点误差。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在 <script type="math/tex">0\le t\le x</script> 内令 <script type="math/tex">u=\dfrac\pi{x+t}</script>。由 <script type="math/tex">0\le u-\sin u\le\dfrac{u^3}6</script>，总误差至多为 <script type="math/tex">x\cdot\dfrac{\pi^3}{6x^3}=\dfrac{\pi^3}{6x^2}</script>，趋于零。因此所求极限等于 <script type="math/tex">\int_0^x\dfrac\pi{x+t}\thinspace dt=\pi\ln2</script>。

</details>

当 <script type="math/tex">n\to\infty</script>，求 <script type="math/tex">\int_0^2\dfrac{t^n}{1+t^n}\ln t\thinspace dt</script> 的极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

以 <script type="math/tex">1</script> 为分界点。左边估计整个被积函数，右边只估计它与 <script type="math/tex">\ln t</script> 的差。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

左段积分的绝对值不超过 <script type="math/tex">\int_0^1t^n|\ln t|\thinspace dt=\dfrac1{(n+1)^2}</script>。右段在 <script type="math/tex">n\gt 1</script> 时与 <script type="math/tex">\int_1^2\ln t\thinspace dt</script> 的差的绝对值至多为 <script type="math/tex">\ln2\int_1^2t^{-n}\thinspace dt\le\dfrac{\ln2}{n-1}</script>。两份误差都消失，答案是 <script type="math/tex">2\ln2-1</script>。

</details>

### 幂权重为什么要检查负一

当 <script type="math/tex">m\gt -1</script> 时，用单调函数 <script type="math/tex">t^m</script> 在相邻整数间的积分与矩形面积比较，得到 <script type="math/tex">\sum_{k=1}^n k^m\sim\dfrac{n^{m+1}}{m+1}</script>。因此对 <script type="math/tex">a_k\to A</script>，先用加权平均定理，再乘总权重与 <script type="math/tex">n^{m+1}</script> 的比值，得到

<script type="math/tex; mode=display">\dfrac{\sum_{k=1}^n k^ma_k}{n^{m+1}}\to\dfrac A{m+1}.</script>

当 <script type="math/tex">m=-1</script>，总权重按对数增长。若 <script type="math/tex">m\lt -1</script>，总权重趋于有限值，固定前几项的影响可能一直存在。

令 <script type="math/tex">S_n=\sum_{k=0}^n(2k+1)^\alpha</script>，<script type="math/tex">T_n=\sum_{k=1}^n(2k)^\beta</script>。设 <script type="math/tex">p=\alpha+1</script>、<script type="math/tex">q=\beta+1</script>，求 <script type="math/tex">S_n^qT_n^{-p}</script> 的极限。即使参数排除了正一，也要单独检查负一。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先分别判断两个和的量级。奇数幂和用 <script type="math/tex">2k+1</script> 与 <script type="math/tex">2k</script> 比较，首项单列。偶数幂和可以直接提出 <script type="math/tex">2^\beta</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当 <script type="math/tex">p\gt 0</script>，<script type="math/tex">S_n\sim\dfrac{2^\alpha}p n^p</script>。当 <script type="math/tex">p=0</script>，<script type="math/tex">S_n\sim\dfrac12\ln n</script>。当 <script type="math/tex">p\lt 0</script>，它趋于有限正数 <script type="math/tex">S_\infty</script>。对 <script type="math/tex">T_n</script> 把 <script type="math/tex">\alpha,p</script> 换成 <script type="math/tex">\beta,q</script> 即可。若 <script type="math/tex">p,q\gt 0</script>，两个幂次相消，极限为

<script type="math/tex; mode=display">\left(\dfrac{2^\alpha}p\right)^q\left(\dfrac q{2^\beta}\right)^p.</script>

若 <script type="math/tex">p,q\lt 0</script>，直接代入得到 <script type="math/tex">S_\infty^qT_\infty^{-p}</script>。若 <script type="math/tex">p=q=0</script>，原式恒为 <script type="math/tex">1</script>。若 <script type="math/tex">p=0</script> 且 <script type="math/tex">q\ne0</script>，只剩 <script type="math/tex">S_n^q</script>，随 <script type="math/tex">q</script> 为正或负分别趋于正无穷或零。若 <script type="math/tex">q=0</script> 且 <script type="math/tex">p\ne0</script>，只剩 <script type="math/tex">T_n^{-p}</script>，随 <script type="math/tex">p</script> 为正或负分别趋于零或正无穷。最后，<script type="math/tex">p\gt 0\gt q</script> 时极限为零，<script type="math/tex">q\gt 0\gt p</script> 时极限为正无穷。

</details>

[上一篇：数列与函数极限：从误差带读懂定义](/notes/engineering-math-limits-02/) · [下一篇：极限运算与复合函数：分母下界、去心条件与幂指型](/notes/engineering-math-limits-04/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
