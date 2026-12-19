---
title: 极限证明方法：误差估计、Stolz 定理与积分换元
date: 2026-12-18 10:31:00
description: 从一个辅助半径出发，练习合并误差、估计递推速度、比较相邻增量，判断积分与极限能否交换。
categories: [工科数学分析]
tags: [极限与连续, 误差估计, Stolz 定理, 积分换元]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/limit-stolz-slopes.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 从目标误差倒推范围，再证明收敛

证明 <script type="math/tex">x\to2</script> 时 <script type="math/tex">x^2\to4</script>，第一步很自然，<script type="math/tex">|x^2-4|=|x-2||x+2|</script>。可下一行为什么常常突然写出 <script type="math/tex">|x-2|\lt 1</script>？这个 <script type="math/tex">1</script> 从哪里来？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

要用 <script type="math/tex">|x-2|</script> 控制整个乘积，先想办法给另一个因子 <script type="math/tex">|x+2|</script> 找一个不再变化的上界。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

暂时把 <script type="math/tex">x</script> 限在 <script type="math/tex">(1,3)</script> 内，就有 <script type="math/tex">|x+2|\lt 5</script>。再让 <script type="math/tex">|x-2|\lt \dfrac\varepsilon5</script>，乘积就小于 <script type="math/tex">\varepsilon</script>。合并两个条件，取 <script type="math/tex">\delta=\min\lbrace1,\dfrac\varepsilon5\rbrace</script>。这里的 <script type="math/tex">1</script> 可以换成别的固定正数，另一个上界和最后的半径会跟着变。

</details>

若把 <script type="math/tex">2</script> 换成任意实数 <script type="math/tex">a</script>，在 <script type="math/tex">|x-a|\lt 1</script> 时有 <script type="math/tex">|x+a|\le |x-a|+2|a|\lt 1+2|a|</script>。这个上界即使在 <script type="math/tex">a=0</script> 时仍为正。因此可以统一取

<script type="math/tex; mode=display">\delta=\min\left\lbrace1,\dfrac\varepsilon{1+2|a|}\right\rbrace.</script>

### 草稿倒推，证明正写

先把要证明的结论写成一个误差。对 <script type="math/tex">x_n\to a</script>，目标是给定任意 <script type="math/tex">\varepsilon\gt 0</script>，找出一个 <script type="math/tex">N</script>，使所有 <script type="math/tex">n\gt N</script> 都有 <script type="math/tex">|x_n-a|\lt \varepsilon</script>。只算若干项可以帮助猜测 <script type="math/tex">a</script>，但还没有控制整个尾部。

例如要证 <script type="math/tex">\sqrt{n+1}-\sqrt n\to0</script>，先乘共轭。分母为正且至少等于 <script type="math/tex">2\sqrt n</script>，于是

<script type="math/tex; mode=display">0\lt \sqrt{n+1}-\sqrt n\le\dfrac1{2\sqrt n}.</script>

草稿从右端倒推 <script type="math/tex">n\gt \dfrac1{4\varepsilon^2}</script>。写证明时反过来，先给 <script type="math/tex">\varepsilon\gt 0</script>，取整数 <script type="math/tex">N\gt \dfrac1{4\varepsilon^2}</script>，再对所有 <script type="math/tex">n\gt N</script> 使用这条上界。

| 已经找到的限制 | 怎样合并 |
| --- | --- |
| 下标要同时越过两个值 | 取较大者 |
| 输入要同时落在两个邻域内 | 取较小半径 |
| 总误差分成三项 | 每项可分 <script type="math/tex">\dfrac\varepsilon3</script> |
| 近处与远处需要不同估计 | 分段后分别控制 |

### 练习　两个误差共用一个下标

令 <script type="math/tex">a_n=\dfrac n{n+1}</script>、<script type="math/tex">b_n=1+\dfrac{(-1)^n}{\sqrt n}</script>。直接从定义证明 <script type="math/tex">a_nb_n\to1</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

在 <script type="math/tex">a_nb_n-1</script> 中先减去再加上 <script type="math/tex">a_n</script>，看看哪个因子有统一的界。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

改写为 <script type="math/tex">a_n(b_n-1)+(a_n-1)</script>。因 <script type="math/tex">0\lt a_n\lt 1</script>，所以

<script type="math/tex; mode=display">|a_nb_n-1|\le\dfrac1{\sqrt n}+\dfrac1{n+1}.</script>

任给 <script type="math/tex">\varepsilon\gt 0</script>，取正整数 <script type="math/tex">N\gt \max(\dfrac4{\varepsilon^2},\dfrac2\varepsilon)</script>。当 <script type="math/tex">n\gt N</script>，前后两项各小于 <script type="math/tex">\dfrac\varepsilon2</script>。这就用同一个下标控制了两份误差。

</details>

### 项数也在变，先夹住整个和

考虑 <script type="math/tex">S_n=\sum_{k=1}^n\dfrac1{\sqrt{n^2+k}}</script>。固定 <script type="math/tex">k</script> 看，每一项都趋于零。然而总共有 <script type="math/tex">n</script> 项，不能把每一项的极限直接加起来。

所有分母都在 <script type="math/tex">\sqrt{n^2+1}</script> 和 <script type="math/tex">\sqrt{n^2+n}</script> 之间。利用正数取倒数时次序反转，逐项相加可得

<script type="math/tex; mode=display">\dfrac n{\sqrt{n^2+n}}\le S_n\le\dfrac n{\sqrt{n^2+1}}.</script>

两端分子分母同除以 <script type="math/tex">n</script>，都趋于 <script type="math/tex">1</script>。由[夹挤准则](/notes/engineering-math-limits-05/)，原和也趋于 <script type="math/tex">1</script>。

### 恒等变形先解决哪一步

根式相减时，乘共轭可以让分子出现平方差。多项式同时取零时，分解因式有助于找出公共零因子。幂指式底数为正时，取对数可以把指数变成乘子。它们在各自的合法范围内都保留精确等式。

[等价无穷小](/notes/engineering-math-limits-06/)允许舍去相对误差。若两项相减会消去主项，就要问被舍掉的量相对最后的分母是否还够小。例如 <script type="math/tex">\sin x-\tan x</script> 的一次项相消，直接写成 <script type="math/tex">x-x</script> 就丢掉了三次项。

### 从相邻差看出有限和的首尾

先把前三项和最后一项写出来。若中间部分可以两两抵消，先在有限范围求和，再让上限趋于无穷。

<script type="math/tex; mode=display">\sum_{k=m}^n(b_k-b_{k+1})=b_m-b_{n+1}.</script>

检验末项下标最简单的办法是令 <script type="math/tex">n=m</script>。例如把 <script type="math/tex">k</script> 写成 <script type="math/tex">(k+1)-1</script>，有

<script type="math/tex; mode=display">\dfrac{k}{(k+1)!}=\dfrac1{k!}-\dfrac1{(k+1)!}.</script>

所以从 <script type="math/tex">m</script> 加到 <script type="math/tex">n</script> 得 <script type="math/tex">\dfrac1{m!}-\dfrac1{(n+1)!}</script>，再让 <script type="math/tex">n\to\infty</script>，答案为 <script type="math/tex">\dfrac1{m!}</script>。

连乘时也可先消去相邻因子，例如 <script type="math/tex">\prod_{k=1}^n\dfrac{k+1}k=n+1</script>。若因子各不相同但都为正，对乘积取对数，再开 <script type="math/tex">n</script> 次方就相当于对各项对数求平均。遇到交错项，先分奇偶配对，再单独检查最后未配对的项。

差分还能把多项式降一次。展开 <script type="math/tex">(k+1)^3-k^3=3k^2+3k+1</script>，再求和，左边只留首尾，这就解释了平方和公式为什么会有三次项。

### 先证明收敛，再给候选值命名

对 <script type="math/tex">x_{n+1}=\varphi(x_n)</script>，若已知 <script type="math/tex">x_n\to L</script> 且 <script type="math/tex">\varphi</script> 在 <script type="math/tex">L</script> 连续，才可以推出 <script type="math/tex">L=\varphi(L)</script>。反过来，方程有解仍不够。例如 <script type="math/tex">x_1=1</script>、<script type="math/tex">x_{n+1}=-x_n</script>，方程 <script type="math/tex">L=-L</script> 有根零，但数列始终交替取 <script type="math/tex">1,-1</script>。

先找使每一步合法的不变区间。若迭代单调，就找对应一侧的界。若一步高一步低，直接估计它与候选值的距离，或比较相邻两步的差。若得到多个方程根，还要用原来的取值范围筛选。

### 练习　一步高一步低还能收敛吗

设 <script type="math/tex">x_1\ge0</script>，<script type="math/tex">x_{n+1}=\dfrac1{2+x_n}</script>。证明收敛并求极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

所有项非负。先解非负不动点，再把递推式和不动点方程相减。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取 <script type="math/tex">a=\sqrt2-1</script>。由归纳法每项非负，所以分母始终为正。相减得

<script type="math/tex; mode=display">x_{n+1}-a=-\dfrac{x_n-a}{(2+x_n)(2+a)}.</script>

负号说明除非已经到达不动点，否则每一步都换边。误差绝对值至多为上一步的 <script type="math/tex">\dfrac14</script>，连续迭代后趋于零，故 <script type="math/tex">x_n\to a</script>。

</details>

若只能得到误差倍数不超过 <script type="math/tex">1</script>，从零出发的 <script type="math/tex">x_{n+1}=1-x_n</script> 就会来回跳。还有些估计必须从第二项才开始用。例如 <script type="math/tex">x_{n+1}=3+\dfrac4{x_n}</script>，正初值保证 <script type="math/tex">x_2\gt 3</script>，从此有 <script type="math/tex">|x_{n+1}-4|=\dfrac{|x_n-4|}{x_n}\le\dfrac13|x_n-4|</script>，其中恰好等于 <script type="math/tex">4</script> 时误差保持为零。取 <script type="math/tex">x_1=\dfrac14</script> 时，<script type="math/tex">x_2=19</script>，第一步反而离目标更远。

### 用反例检查逆命题

先用小下标或图形猜方向，再尝试只破坏一项条件。下列例子分别回答四个不同的问题。

- 有界能保证收敛吗？<script type="math/tex">(-1)^n</script> 有界，奇偶两列却有不同极限。它的绝对值恒为 <script type="math/tex">1</script>，因此绝对值收敛同样不够。
- 单调就能有有限极限吗？取 <script type="math/tex">x_n=n</script>，缺少上界。
- 连续就能取到最大值吗？<script type="math/tex">f(x)=x</script> 在 <script type="math/tex">(0,1)</script> 上取不到上确界。
- 有介值性质就连续吗？令 <script type="math/tex">f(0)=0</script>，非零处取 <script type="math/tex">\sin\dfrac1x</script>。避开零点的区间上函数连续，包含零点的非退化区间里又能取遍 <script type="math/tex">[-1,1]</script>。所以它有介值性质，在零点却没有极限。

### 三条递推只问总和，怎样消去变量

设初值 <script type="math/tex">(x_1,y_1,z_1)=(-2,1,-1)</script>，并按下面三式递推。

<script type="math/tex; mode=display">\begin{aligned}x_{n+1}&=3x_n-6y_n-z_n,\\ y_{n+1}&=-x_n+2y_n+z_n,\\ z_{n+1}&=x_n+3y_n-z_n.\end{aligned}</script>

令 <script type="math/tex">s_n=x_n+y_n+z_n</script>。求 <script type="math/tex">\lim\limits_{n\to\infty}\dfrac{s_n}{3^n+5^n}</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先将三式相加。若还剩三个变量，就继续把后两次总和都写成 <script type="math/tex">x_n,y_n,z_n</script> 的线性组合。比较四行系数。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

按 <script type="math/tex">x_n,y_n,z_n</script> 的顺序，<script type="math/tex">s_n</script>、<script type="math/tex">s_{n+1}</script> 的系数分别是 <script type="math/tex">(1,1,1)</script> 和 <script type="math/tex">(3,-1,-1)</script>。再代两次得到 <script type="math/tex">(9,-23,-3)</script> 和 <script type="math/tex">(47,-109,-29)</script>。逐列比较得

<script type="math/tex; mode=display">s_{n+3}=4s_{n+2}+7s_{n+1}-10s_n.</script>

试代 <script type="math/tex">r^n</script>，特征方程为 <script type="math/tex">(r-1)(r-5)(r+2)=0</script>。前三项为 <script type="math/tex">-2,-6,-38</script>。通式 <script type="math/tex">s_n=\dfrac27[(-2)^n-5^n]</script> 同时满足递推式和三个初值，由归纳法可知它对每个 <script type="math/tex">n</script> 都成立。最后同除以 <script type="math/tex">5^n</script>，极限为 <script type="math/tex">-\dfrac27</script>。

</details>

若两条递推的增减项恰好相反，可以先加出总量，再借总量的变化估计单项。消元后仍要验证初值和递推关系，不能只凭前几项猜通式。

### 系数和为一时改看相邻差

设 <script type="math/tex">a_n=A_na_{n-1}+B_na_{n-2}</script> 且 <script type="math/tex">A_n+B_n=1</script>。直接代入极限只会得到 <script type="math/tex">L=L</script>。令 <script type="math/tex">d_n=a_n-a_{n-1}</script>，把 <script type="math/tex">a_{n-1}</script> 也按相同权重拆开就得到 <script type="math/tex">d_n=-B_nd_{n-1}</script>。

例如 <script type="math/tex">a_0=1</script>、<script type="math/tex">d_1=\dfrac14</script>，且 <script type="math/tex">B_n=\dfrac{2n-3}{4n}</script>（<script type="math/tex">n\ge2</script>）。此时 <script type="math/tex">0\lt B_n\lt \dfrac12</script>，相邻差的绝对值被等比数列控制，故尾部总移动量趋于零，柯西准则保证收敛。

要认出极限，再看比值

<script type="math/tex; mode=display">\dfrac{d_n}{d_{n-1}}=\dfrac{\frac12-(n-1)}n\cdot\dfrac12.</script>

这正是 <script type="math/tex">\sqrt{1+t}</script> 的二项级数在 <script type="math/tex">t=\dfrac12</script> 时的相邻项之比。常数项和一次项分别是 <script type="math/tex">1</script> 与 <script type="math/tex">\dfrac14</script>，也吻合。由二项级数在 <script type="math/tex">|t|\lt 1</script> 内收敛，得到 <script type="math/tex">a_n\to\sqrt{\dfrac32}</script>。

### 开普勒方程为什么可以反复代入

令 <script type="math/tex">T(x)=a+\varepsilon\sin x</script>，其中 <script type="math/tex">0\lt \varepsilon\lt 1</script>。求解 <script type="math/tex">x=T(x)</script> 时，从 <script type="math/tex">x_0=a</script> 开始迭代。怎样在还不知道根的情况下控制误差？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先确定所有输出的范围，再用和差化积和 <script type="math/tex">|\sin t|\le |t|</script> 比较两个输入的输出差。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

任意输入的输出都在 <script type="math/tex">[a-\varepsilon,a+\varepsilon]</script> 内。由[连续自映射的不动点](/notes/engineering-math-limits-07/)可知存在根 <script type="math/tex">r</script>。又有 <script type="math/tex">|T(x)-T(y)|\le\varepsilon|x-y|</script>，故不同的两个根不可能同时存在。

因为 <script type="math/tex">|a-r|\le\varepsilon</script>，连续迭代得到 <script type="math/tex">|x_n-r|\le\varepsilon^{n+1}</script>。取 <script type="math/tex">\varepsilon=\dfrac12</script>，算到 <script type="math/tex">x_3</script> 时误差已不超过 <script type="math/tex">\dfrac1{16}</script>。

</details>

## Stolz 定理、迭代速度与积分的统一估计

### 先看一步增量，再看累计比值

令 <script type="math/tex">A_n=1+2+\cdots+n</script>，<script type="math/tex">B_n=n^2</script>。当 <script type="math/tex">n=3</script>，累计比是 <script type="math/tex">\dfrac69</script>。从第三步走到第四步，分子增加 <script type="math/tex">4</script>，分母增加 <script type="math/tex">7</script>，增量之比是 <script type="math/tex">\dfrac47</script>。这两个数并不相等，为什么它们会趋于同一个值？

**Stolz 定理的递增无穷版本**要求实数列 <script type="math/tex">v_n</script> 严格递增且趋于 <script type="math/tex">+\infty</script>。若

<script type="math/tex; mode=display">\lim_{n\to\infty}\dfrac{u_{n+1}-u_n}{v_{n+1}-v_n}=L\in\mathbb R,</script>

则 <script type="math/tex">\dfrac{u_n}{v_n}\to L</script>。这里没有要求 <script type="math/tex">u_n</script> 单调，也没有假设分子趋于无穷。开头的例子中，增量之比为 <script type="math/tex">\dfrac{n+1}{2n+1}\to\dfrac12</script>，所以累计比也趋于 <script type="math/tex">\dfrac12</script>。

![把每个小段的斜率按水平增量加权，得到整段斜率](/images/engineering-math/limit-stolz-slopes.webp)

图中灰色虚线是固定的开头。从 <script type="math/tex">N</script> 起，蓝色短线表示相邻两点间的斜率，绿色线段连起尾部的两个端点。记 <script type="math/tex">\Delta u_k=u_{k+1}-u_k</script>、<script type="math/tex">\Delta v_k=v_{k+1}-v_k</script>。绿色线段的斜率为

<script type="math/tex; mode=display">\dfrac{\sum_{k=N}^{n-1}\Delta u_k}{\sum_{k=N}^{n-1}\Delta v_k}.</script>

将分子每项写成斜率乘 <script type="math/tex">\Delta v_k</script>，就能看到这是各段斜率按水平长度加权的平均值。

### 证明　分母的两个条件分别用在哪里

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

用正的水平增量乘回每段的误差，再把从 <script type="math/tex">N</script> 到 <script type="math/tex">n</script> 的所有小段加起来。最后要单独处理最初那一段。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

任给 <script type="math/tex">\varepsilon\gt 0</script>，选 <script type="math/tex">N</script> 使 <script type="math/tex">v_N\gt 0</script>，且 <script type="math/tex">k\ge N</script> 时有 <script type="math/tex">\left|\dfrac{\Delta u_k}{\Delta v_k}-L\right|\lt \dfrac\varepsilon2</script>。因为 <script type="math/tex">\Delta v_k\gt 0</script>，所以 <script type="math/tex">|\Delta u_k-L\Delta v_k|\le\dfrac\varepsilon2\Delta v_k</script>。相加并使用三角不等式，得到

<script type="math/tex; mode=display">\begin{gathered}|(u_n-u_N)-L(v_n-v_N)|\\ \le\dfrac\varepsilon2(v_n-v_N).\end{gathered}</script>

补回开头，除以正数 <script type="math/tex">v_n</script>，得到

<script type="math/tex; mode=display">\begin{gathered}\left|\dfrac{u_n}{v_n}-L\right|\\ \le\dfrac{|u_N-Lv_N|}{v_n}+\dfrac\varepsilon2.\end{gathered}</script>

固定 <script type="math/tex">N</script> 后第一项的分子不变，<script type="math/tex">v_n\to+\infty</script> 使它最终小于 <script type="math/tex">\dfrac\varepsilon2</script>。两份误差相加小于 <script type="math/tex">\varepsilon</script>。

</details>

若增量之比趋于正无穷，对任意 <script type="math/tex">M\gt 0</script>，选尾部使每段斜率大于 <script type="math/tex">2M</script>。相加得 <script type="math/tex">u_n\ge u_N+2M(v_n-v_N)</script>。两边除以 <script type="math/tex">v_n</script>，右端趋于 <script type="math/tex">2M</script>，故最终 <script type="math/tex">\dfrac{u_n}{v_n}\gt M</script>。负无穷时可对 <script type="math/tex">-u_n</script> 使用同一论证。

如果只保留严格递增，令 <script type="math/tex">v_n=2-\dfrac1n</script>、<script type="math/tex">u_n=v_n+1</script>，差分商恒为 <script type="math/tex">1</script>，累计比却趋于 <script type="math/tex">\dfrac32</script>。分母有界时，开头留下的常数不会消失。

### 练习　不用平方和公式

用 Stolz 定理求 <script type="math/tex">\lim\limits_{n\to\infty}\dfrac{1^2+2^2+\cdots+n^2}{n^3}</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

下标增加一时，分子只多了一项。分母的增量也写成多项式。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

分母 <script type="math/tex">n^3</script> 严格递增且趋于正无穷。增量之比为 <script type="math/tex">\dfrac{(n+1)^2}{3n^2+3n+1}</script>。上下同除以 <script type="math/tex">n^2</script> 后得到 <script type="math/tex">\dfrac13</script>，所以原比值也趋于 <script type="math/tex">\dfrac13</script>。

</details>

### 练习　带对数的和怎样做差

当 <script type="math/tex">n\ge2</script>，求 <script type="math/tex">\lim\limits_{n\to\infty}\dfrac{\sum_{k=1}^n k\ln k}{n^2\ln n}</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

令 <script type="math/tex">h(x)=x^2\ln x</script>，用中值定理表示 <script type="math/tex">h(n+1)-h(n)</script>。观察中间点与 <script type="math/tex">n</script> 的比值。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在 <script type="math/tex">x\ge2</script> 上，<script type="math/tex">h^{\prime}(x)=2x\ln x+x\gt 0</script>，分母严格递增且趋于无穷。存在 <script type="math/tex">\xi_n\in(n,n+1)</script>，使增量之比为

<script type="math/tex; mode=display">\dfrac{(n+1)\ln(n+1)}{2\xi_n\ln\xi_n+\xi_n}.</script>

由 <script type="math/tex">\dfrac{\xi_n}n\to1</script> 和 <script type="math/tex">0\le\ln\xi_n-\ln n\le\ln(1+\dfrac1n)</script> 得 <script type="math/tex">\dfrac{\ln\xi_n}{\ln n}\to1</script>。上下同除以 <script type="math/tex">n\ln n</script>，得到极限 <script type="math/tex">\dfrac12</script>。还可用递增函数 <script type="math/tex">x\ln x</script> 的矩形和夹住积分，利用原函数 <script type="math/tex">\dfrac{x^2}2\ln x-\dfrac{x^2}4</script> 复核。

</details>

### 练习　把整行组合数相乘

令 <script type="math/tex">P_n=\prod_{k=0}^n\binom nk</script>，求 <script type="math/tex">P_n^{\frac1{n(n+1)}}</script> 的极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先把相邻两行逐列相除。多出来的一项为 <script type="math/tex">1</script>，其余每列都能约去阶乘。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">\dfrac{\binom nk}{\binom{n-1}k}=\dfrac n{n-k}</script>（<script type="math/tex">k\lt n</script>），得到 <script type="math/tex">\dfrac{P_n}{P_{n-1}}=\dfrac{n^n}{n!}</script>。取对数，分母 <script type="math/tex">n(n+1)</script> 与上一项相差 <script type="math/tex">2n</script>，增量之比为 <script type="math/tex">\dfrac{n\ln n-\ln(n!)}{2n}</script>。

<script type="math/tex">\ln x</script> 递增，所以 <script type="math/tex">\ln(n!)</script> 介于 <script type="math/tex">\int_1^n\ln x\thinspace dx</script> 和该积分加 <script type="math/tex">\ln n</script> 之间。积分等于 <script type="math/tex">n\ln n-n+1</script>，故增量之比趋于 <script type="math/tex">\dfrac12</script>。由 Stolz 定理再取指数，答案是 <script type="math/tex">\sqrt e</script>。

</details>

### 选择让步长接近常数的新变量

设已证明 <script type="math/tex">u_n\gt 0</script>、<script type="math/tex">u_n\to0</script>，且 <script type="math/tex">u_{n+1}=u_n-cu_n^p+o(u_n^p)</script>，其中 <script type="math/tex">p\gt 1,c\gt 0</script>。要让逐步缩小的差变得容易求和，取 <script type="math/tex">v_n=u_n^{-(p-1)}</script>。

先把递推式除以 <script type="math/tex">u_n</script>，所得比值为 <script type="math/tex">1-cu_n^{p-1}+o(u_n^{p-1})</script>。在 <script type="math/tex">1</script> 附近展开它的 <script type="math/tex">-(p-1)</script> 次幂，减去 <script type="math/tex">1</script> 后再乘 <script type="math/tex">u_n^{-(p-1)}</script>，得到

<script type="math/tex; mode=display">v_{n+1}-v_n\to(p-1)c.</script>

用分母为 <script type="math/tex">n</script> 的 Stolz 定理，<script type="math/tex">\dfrac{v_n}n\to(p-1)c</script>。例如 <script type="math/tex">x_{n+1}=\sin x_n</script>、<script type="math/tex">0\lt x_1\lt \pi</script>，先由单调有界得 <script type="math/tex">x_n\to0</script>。由 <script type="math/tex">\sin x=x-\dfrac{x^3}6+o(x^3)</script>，取 <script type="math/tex">p=3</script>、<script type="math/tex">c=\dfrac16</script>，得 <script type="math/tex">\dfrac1{x_{n+1}^2}-\dfrac1{x_n^2}\to\dfrac13</script>，从而 <script type="math/tex">\sqrt n\thinspace x_n\to\sqrt3</script>。

增长的数列也能这样做。若 <script type="math/tex">a_1\gt 0</script>、<script type="math/tex">k\gt 0</script>，且 <script type="math/tex">a_{n+1}=a_n+a_n^{-\frac1k}</script>，数列递增，假设有有限极限会与正的极限增量矛盾。因此它趋于正无穷，且 <script type="math/tex">\dfrac{a_{n+1}}{a_n}\to1</script>。取 <script type="math/tex">p=1+\dfrac1k</script>，中值定理给出

<script type="math/tex; mode=display">a_{n+1}^p-a_n^p=p\left(\dfrac{\xi_n}{a_n}\right)^{\frac1k}\to p.</script>

这里 <script type="math/tex">\xi_n</script> 在相邻两项之间。先得 <script type="math/tex">\dfrac{a_n^p}n\to p</script>，两边再取 <script type="math/tex">k</script> 次幂，就有 <script type="math/tex">\dfrac{a_n^{k+1}}{n^k}\to p^k</script>。若增量换成 <script type="math/tex">\dfrac1{\ln a_n}</script> 且初值大于 <script type="math/tex">1</script>，可以试用导数为 <script type="math/tex">1+\ln u</script> 的函数 <script type="math/tex">u\ln u</script>。

### 相邻差不能只靠等价式

<script type="math/tex">n+(-1)^n\sim n</script>，但前者的相邻差在 <script type="math/tex">-1</script> 和 <script type="math/tex">3</script> 之间交替。若要求差的极限，必须多保留一些信息。

设 <script type="math/tex">b_n\gt 0</script>、<script type="math/tex">r_n=\sqrt[n]{b_n}</script>，且 <script type="math/tex">\dfrac{b_{n+1}}{nb_n}\to b\gt 0</script>。令 <script type="math/tex">w_n=\ln b_n-n\ln n</script>，则

<script type="math/tex; mode=display">\begin{gathered}w_{n+1}-w_n=\ln\dfrac{b_{n+1}}{nb_n}\\ -(n+1)\ln(1+\dfrac1n)\to\ln b-1.\end{gathered}</script>

所以 <script type="math/tex">\dfrac{w_n}n\to\ln b-1</script>，也就是 <script type="math/tex">\dfrac{r_n}n\to\dfrac be</script>。再利用精确等式

<script type="math/tex; mode=display">\begin{gathered}(n+1)\ln\dfrac{r_{n+1}}{r_n}\\ =\ln\dfrac{b_{n+1}}{nb_n}-\ln\dfrac{r_n}n\to1.\end{gathered}</script>

由对数基本极限，<script type="math/tex">(n+1)(\dfrac{r_{n+1}}{r_n}-1)\to1</script>，与 <script type="math/tex">\dfrac{r_n}{n+1}\to\dfrac be</script> 相乘，才得到 <script type="math/tex">r_{n+1}-r_n\to\dfrac be</script>。

若另有 <script type="math/tex">\dfrac{a_{n+1}-a_n}n\to a</script>，对分母 <script type="math/tex">n^2</script> 用 Stolz，得到 <script type="math/tex">\dfrac{a_n}{n^2}\to\dfrac a2</script>。把 <script type="math/tex">\dfrac{a_{n+1}}{r_{n+1}}-\dfrac{a_n}{r_n}</script> 通分拆成

<script type="math/tex; mode=display">\dfrac{a_{n+1}-a_n}{r_{n+1}}-\dfrac{a_n(r_{n+1}-r_n)}{r_nr_{n+1}}.</script>

两项分别趋于 <script type="math/tex">\dfrac{ae}b</script> 和 <script type="math/tex">\dfrac{ae}{2b}</script>，最终差为 <script type="math/tex">\dfrac{ae}{2b}</script>。

### 积分与极限什么时候能交换

若 <script type="math/tex">f_n,f</script> 在 <script type="math/tex">[a,b]</script> 可积，且整个区间上都满足 <script type="math/tex">|f_n-f|\le\eta_n</script>、<script type="math/tex">\eta_n\to0</script>，那么

<script type="math/tex; mode=display">\left|\int_a^b(f_n-f)\thinspace dx\right|\le(b-a)\eta_n\to0.</script>

例如 <script type="math/tex">[0,1]</script> 上误差不超过 <script type="math/tex">\dfrac1n</script>，积分误差也不超过 <script type="math/tex">\dfrac1n</script>。如果只有中间一段能用同一条界，可以先截去两端。先令端部积分的统一上界足够小，再固定这段范围控制中间误差。

**为什么只控制上方不够？** 在 <script type="math/tex">0\lt x\lt \dfrac1n</script> 上令 <script type="math/tex">f_n(x)=-n</script>，在 <script type="math/tex">[0,1]</script> 的其余点取零。逐点极限为零，且处处 <script type="math/tex">f_n\le0</script>，但积分恒为 <script type="math/tex">-1</script>。宽度变小与高度增大恰好抵消。

在勒贝格积分中，支配收敛定理要求可测函数 <script type="math/tex">f_n</script> 几乎处处趋于 <script type="math/tex">f</script>，并且有一个与 <script type="math/tex">n</script> 无关的非负可积函数 <script type="math/tex">G</script>，使 <script type="math/tex">|f_n|\le G</script> 几乎处处成立。这样才能由该定理推出积分收敛。几乎处处表示允许零测集上的例外。例如 <script type="math/tex">[0,1]</script> 上的 <script type="math/tex">x^n</script> 由常数 <script type="math/tex">1</script> 控制，除右端点外都趋于零，积分为 <script type="math/tex">\dfrac1{n+1}</script>。

这里还容易混淆两个记号。极限定义中的 <script type="math/tex">\delta</script> 是输入半径，狄拉克 <script type="math/tex">\delta</script> 表示集中在一点的单位质量，不能把它作为普通函数代值。类似地，用二项分布作逼近时，集中到目标点附近的是邻域内权重的总和，单个权重未必趋于一。

### 有向积分先检查经过哪些点

把 <script type="math/tex">t=xu</script> 代入从 <script type="math/tex">0</script> 到 <script type="math/tex">x</script> 的积分，新区间是 <script type="math/tex">[0,1]</script>，微分为 <script type="math/tex">dt=x\thinspace du</script>。当 <script type="math/tex">x\lt 0</script>，微分保留负号。又因 <script type="math/tex">|xu|\le|x|</script>、<script type="math/tex">|x(1-u)|\le|x|</script>，零点附近的连续性估计或泰勒余项可以同时控制整个新区间。

![负参数时两种积分区间的方向，左侧经过零点，右侧避开零点](/images/engineering-math/limit-directed-intervals.webp)

图中取 <script type="math/tex">x=-\dfrac12</script>。从 <script type="math/tex">x^2</script> 积到 <script type="math/tex">x</script> 会穿过零点。若被积式是 <script type="math/tex">\dfrac{\sin(xt)}t</script>，先固定 <script type="math/tex">x</script>，由正弦基本极限将 <script type="math/tex">t=0</script> 处补成 <script type="math/tex">x</script>。换元后两个端点依次变为 <script type="math/tex">x,1</script>。从 <script type="math/tex">x</script> 积到 <script type="math/tex">3x</script> 则始终在同一侧，换元后端点依次是 <script type="math/tex">1,3</script>。照原方向逐个代入即可。

### 练习　积分区间也在向零移动

设 <script type="math/tex">f</script> 在零点附近连续，证明

<script type="math/tex; mode=display">\lim_{x\to0^+}\dfrac1x\int_x^{2x}f(t)\thinspace dt=f(0).</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把 <script type="math/tex">f(0)</script> 也写成同一区间上的平均值。整段离零最远的点在哪里？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

任给 <script type="math/tex">\varepsilon\gt 0</script>，由连续性选 <script type="math/tex">\delta\gt 0</script>，使 <script type="math/tex">|t|\lt \delta</script> 时 <script type="math/tex">|f(t)-f(0)|\lt \varepsilon</script>。若 <script type="math/tex">0\lt x\lt \dfrac\delta2</script>，整个 <script type="math/tex">[x,2x]</script> 都满足条件。两平均值之差的绝对值至多是 <script type="math/tex">\dfrac1x\int_x^{2x}|f(t)-f(0)|\thinspace dt\lt \varepsilon</script>。

</details>

### 练习　微分约掉了哪个符号

讨论 <script type="math/tex">a\to0</script> 时下式的左右极限，并求双侧极限存在的条件。

<script type="math/tex; mode=display">\dfrac1a\int_{-a}^a\left(1-\dfrac{|x|}a\right)\cos(b-x)\thinspace dx.</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

令 <script type="math/tex">x=at</script>。微分里出现的是 <script type="math/tex">a</script>，绝对值里面提出的却是 <script type="math/tex">|a|</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

代换后端点依次是 <script type="math/tex">-1,1</script>。当 <script type="math/tex">a\gt 0</script> 时权重为 <script type="math/tex">1-|t|</script>，当 <script type="math/tex">a\lt 0</script> 时为 <script type="math/tex">1+|t|</script>。两种权重的积分分别为 <script type="math/tex">1,3</script>。因为 <script type="math/tex">|\cos(b-at)-\cos b|\le |a|</script>，右极限为 <script type="math/tex">\cos b</script>，左极限为 <script type="math/tex">3\cos b</script>。它们相同恰好要求 <script type="math/tex">b=\dfrac\pi2+k\pi</script>，其中 <script type="math/tex">k\in\mathbb Z</script>，此时极限为零。

</details>

### 从求和符号认出矩形的宽和高

一项 <script type="math/tex">\dfrac k{n^2}e^{\frac kn}</script> 可以拆成宽 <script type="math/tex">\dfrac1n</script> 和高 <script type="math/tex">te^t</script>，其中 <script type="math/tex">t=\dfrac kn</script>。从 <script type="math/tex">1</script> 加到 <script type="math/tex">n</script> 就是右端点黎曼和，趋于 <script type="math/tex">\int_0^1te^t\thinspace dt=1</script>。

若问误差再乘 <script type="math/tex">n</script> 的极限，还要估计每个矩形多算了多少。设 <script type="math/tex">f\in C^1[0,1]</script>，令 <script type="math/tex">l=\dfrac{k-1}n</script>、<script type="math/tex">r=\dfrac kn</script>。由分部积分，

<script type="math/tex; mode=display">\begin{gathered}\dfrac{f(r)}n-\int_l^r f(t)\thinspace dt\\ =\int_l^r(t-l)f^{\prime}(t)\thinspace dt.\end{gathered}</script>

权重非负，右边等于段内某点的导数乘 <script type="math/tex">\dfrac1{2n^2}</script>。对所有小段求和再乘 <script type="math/tex">n</script>，得到 <script type="math/tex">f^{\prime}</script> 的一个黎曼和的一半，极限为 <script type="math/tex">\dfrac{f(1)-f(0)}2</script>。

### 无穷区间的尾部怎样控制

当 <script type="math/tex">t\to1^-</script> 时取 <script type="math/tex">h=\sqrt{-\ln t}</script>，则 <script type="math/tex">t^{k^2}=e^{-(kh)^2}</script>。函数 <script type="math/tex">g(u)=e^{-u^2}</script> 在非负半轴递减，左右矩形的面积之差只有首项 <script type="math/tex">hg(0)=h</script>。因此

<script type="math/tex; mode=display">\begin{gathered}0\le h\sum_{k=0}^\infty g(kh)\\ -\int_0^\infty g(u)\thinspace du\le h.\end{gathered}</script>

由 <script type="math/tex">h\sim\sqrt{1-t}</script>，原和 <script type="math/tex">\sum_{k=0}^\infty t^{k^2}</script> 乘 <script type="math/tex">\sqrt{1-t}</script> 的极限为高斯积分 <script type="math/tex">\dfrac{\sqrt\pi}2</script>。如果函数不单调，左右矩形可能失去顺序，通常要先在固定有限区间内处理，再为尾部找一个随截断位置增大而趋于零的统一上界。

### 周期函数带权时，先减去平均值

设连续函数 <script type="math/tex">f</script> 的周期为 <script type="math/tex">T\gt 0</script>，一周期平均值为 <script type="math/tex">m</script>。令 <script type="math/tex">R(x)=\int_0^x(f(t)-m)\thinspace dt</script>。每个完整周期的积分都是零，剩下不足一周期的部分有界，所以 <script type="math/tex">R</script> 有界。分部积分得到

<script type="math/tex; mode=display">\begin{gathered}\int_0^x tf(t)\thinspace dt\\ =\dfrac{mx^2}2+xR(x)-\int_0^x R(t)\thinspace dt.\end{gathered}</script>

后两项合起来是 <script type="math/tex">O(x)</script>。若把权重换为 <script type="math/tex">\dfrac1t</script>，从 <script type="math/tex">1</script> 积到 <script type="math/tex">x</script>，减去 <script type="math/tex">m\ln x</script> 后的余项为

<script type="math/tex; mode=display">\dfrac{R(x)}x-R(1)+\int_1^x\dfrac{R(t)}{t^2}\thinspace dt.</script>

由于 <script type="math/tex">R</script> 有界，且 <script type="math/tex">\int_1^\infty\dfrac1{t^2}\thinspace dt</script> 有限，余项保持有界。

### 二阶差分为什么对应两次积分

若 <script type="math/tex">f</script> 在 <script type="math/tex">x</script> 附近二阶连续可导，先由微积分基本定理把 <script type="math/tex">f(x+h)-f(x)</script> 写成 <script type="math/tex">\int_0^h f^{\prime}(x+t)\thinspace dt</script>。再对相邻两个增量做差，第二次使用同一定理。

<script type="math/tex; mode=display">\begin{gathered}f(x+2h)-2f(x+h)+f(x)\\ =\int_0^h\int_0^h f^{\prime\prime}(x+s+t)\thinspace ds\thinspace dt.\end{gathered}</script>

两边除以 <script type="math/tex">h^2</script>，右边就是小正方形上的平均值。由二阶导数的连续性，极限为 <script type="math/tex">f^{\prime\prime}(x)</script>。若许多差分还乘有权重，可以先移动一格下标，让相邻权重相减，并单独核对首尾项。

### 怎样独立复练

先用定义和反例检查条件，再选一道只需有理化或夹挤的题，练习把草稿倒推写成正向证明。接着尝试递推或不动点，单独写出收敛依据。最后做差分和积分题，检查误差界能否同时管住全部下标或整段区间。合上解答后，能写清为什么选这个变形、条件在哪里用到，就能判断自己在哪一步还需要练习。

[上一篇：连续与间断：零点、最值和不动点的存在性](/notes/engineering-math-limits-07/) · [下一篇：极限与连续自测：递推、补点与相消](/notes/engineering-math-limits-09/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
