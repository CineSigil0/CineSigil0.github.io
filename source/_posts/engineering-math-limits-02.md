---
title: 数列与函数极限：从误差带读懂定义
date: 2026-12-15 10:31:00
description: 从倒数数列的第一颗蓝点出发，用分界下标和去心邻域证明极限，构造反例并处理无穷远处的振荡。
categories: [工科数学分析]
tags: [极限与连续, 数列极限, 函数极限, 量词]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/limit-two-controls.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 数列极限的误差带与分界下标

把 <script type="math/tex">x_n=\dfrac1n</script> 的每一项画成一个点。现在要求点到横轴的距离严格小于 <script type="math/tex">\dfrac14</script>。从第几项起，你可以放心地说后面每一项都合格？把允许的误差减半，再找一次。

![两条虚线分别表示四分之一和八分之一，边界点用红色标出](/images/engineering-math/limit-first-inside.webp)

图中横轴是项号，蓝点是已经进入误差带的项。虚线上的红点决定了从哪一项开始计数。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

第 <script type="math/tex">4</script> 项和第 <script type="math/tex">8</script> 项恰好碰到各自的虚线。比较符号里有没有等号？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

左图从第 <script type="math/tex">5</script> 项起合格，右图从第 <script type="math/tex">9</script> 项起合格。正整数的倒数随项号增大而减小，因此图外的点也符合要求。若写 <script type="math/tex">n\gt N</script>，两图分别可取 <script type="math/tex">N=4,8</script>。若写 <script type="math/tex">n\ge N</script>，相应改取 <script type="math/tex">5,9</script>。

</details>

### 先给精度，再选分界线

把目标值写成 <script type="math/tex">a</script>，第 <script type="math/tex">n</script> 项离目标的距离是 <script type="math/tex">|x_n-a|</script>。说 <script type="math/tex">\lim\limits_{n\to\infty}x_n=a</script>，就是要求下面两行按顺序成立。

<script type="math/tex; mode=display">\begin{gathered}\forall\varepsilon\gt 0,\quad\exists N\in\mathbb N,\\ \forall n\gt N,\quad |x_n-a|\lt \varepsilon.\end{gathered}</script>

大写 <script type="math/tex">N</script> 是为这次精度选定的分界编号。小写 <script type="math/tex">n</script> 要走遍它之后的每一项。若先把 <script type="math/tex">N</script> 固定在 <script type="math/tex">100</script>，随后才要求误差小于 <script type="math/tex">\dfrac1{200}</script>，第 <script type="math/tex">101</script> 项就会超出误差带。

| 允许的误差 | 可取的 <script type="math/tex">N</script> | 从哪项查起 |
| --- | --- | --- |
| <script type="math/tex">0.01</script> | <script type="math/tex">100</script> | 第 <script type="math/tex">101</script> 项 |
| <script type="math/tex">0.001</script> | <script type="math/tex">1000</script> | 第 <script type="math/tex">1001</script> 项 |

第一行中，第 <script type="math/tex">100</script> 项的误差恰为 <script type="math/tex">0.01</script>。改成第二行的精度后，第 <script type="math/tex">101</script> 项又不合格了。**可以随精度重选分界线，同一次检验中却要拿它管住整个尾部。**

### 把图上的判断写成证明

对任意 <script type="math/tex">\varepsilon\gt 0</script>，由 <script type="math/tex">\dfrac1n\lt \varepsilon</script> 反推 <script type="math/tex">n\gt \dfrac1\varepsilon</script>。取

<script type="math/tex; mode=display">N=\left\lceil\dfrac1\varepsilon\right\rceil.</script>

向上取整保证 <script type="math/tex">N\ge\dfrac1\varepsilon</script>。于是只要 <script type="math/tex">n\gt N</script>，就有 <script type="math/tex">|x_n-0|=\dfrac1n\lt \varepsilon</script>。这证明了 <script type="math/tex">x_n\to0</script>。

合格的 <script type="math/tex">N</script> 通常有很多个。左图选 <script type="math/tex">4</script> 或 <script type="math/tex">40</script> 都行，所以可以把选法写成依赖 <script type="math/tex">\varepsilon</script> 的函数，但它并不唯一。改掉前 <script type="math/tex">100</script> 项，取 <script type="math/tex">\max\lbrace N,100\rbrace</script> 就能避开所有改动。若草稿得到 <script type="math/tex">n\gt 7.2</script>，因为项号是整数，写成 <script type="math/tex">n\ge8</script> 或 <script type="math/tex">n\gt 7</script> 都可以。

### 练习　正负交替会不会妨碍收敛

把 <script type="math/tex">x_n</script> 换成 <script type="math/tex">y_n=\dfrac{(-1)^n}n</script>，原来的 <script type="math/tex">N</script> 还够用吗？若去掉分母呢？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

计算到零的距离，观察变号对距离的影响。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

<script type="math/tex">|y_n-0|=\dfrac1n</script>，同一个 <script type="math/tex">N</script> 依旧适用。去掉分母后，<script type="math/tex">|(-1)^n|=1</script>。固定 <script type="math/tex">\varepsilon=\dfrac12</script>，任意靠后的项都不合格，因此它不趋于零。

</details>

### 子列继承极限，奇偶两列合回原列

依次抽出第 <script type="math/tex">n_1,n_2,\ldots</script> 项。下标严格递增，故 <script type="math/tex">n_k\ge k</script>。若原列在 <script type="math/tex">n\gt N</script> 后都满足误差要求，取 <script type="math/tex">k\gt N</script> 就有 <script type="math/tex">n_k\gt N</script>，所以子列也趋于 <script type="math/tex">a</script>。反方向若已知每条子列都趋于 <script type="math/tex">a</script>，取 <script type="math/tex">n_k=k</script> 就得到原列的结论。

有时只检查两条就够了。若奇数项 <script type="math/tex">x_{2k-1}</script> 和偶数项 <script type="math/tex">x_{2k}</script> 都趋于 <script type="math/tex">a</script>，给同一个 <script type="math/tex">\varepsilon</script>，分别得到分界 <script type="math/tex">K_1,K_2</script>。取

<script type="math/tex; mode=display">N=2\max\lbrace K_1,K_2\rbrace.</script>

任意 <script type="math/tex">n\gt N</script>，写成 <script type="math/tex">2k-1</script> 或 <script type="math/tex">2k</script> 时都有 <script type="math/tex">k\gt \max\lbrace K_1,K_2\rbrace</script>。两种情况覆盖全部项，因此原列收敛。若两条子列的极限不同，原列就不可能收敛，否则子列都会继承同一个极限。这也解释了 <script type="math/tex">(-1)^n</script> 为什么没有极限。

### 否定一个候选值要固定什么

对给定的 <script type="math/tex">A</script>，把“任意精度最终都能满足”逐层否定，得到

<script type="math/tex; mode=display">\begin{gathered}\exists\varepsilon_0\gt 0,\quad\forall N,\quad\exists n\gt N,\\ |x_n-A|\ge\varepsilon_0.\end{gathered}</script>

试着否定 <script type="math/tex">(-1)^n\to1</script>。固定 <script type="math/tex">\varepsilon_0=1</script>，无论对方选多大的 <script type="math/tex">N</script>，都能在后面挑到奇数 <script type="math/tex">n</script>，使 <script type="math/tex">|(-1)^n-1|=2</script>。例如报 <script type="math/tex">100</script> 时可选 <script type="math/tex">101</script>。每次可以换的是反例下标，选好的误差始终相同。要证明不存在有限极限，还需要排除所有其他候选值。可结合[量词和命题的否定](/notes/engineering-math-journey-02-04/)复习。

## 函数极限的去心邻域与无穷远估计

![数列沿项号向右，函数从两侧向中心靠近，两者都检查纵向误差](/images/engineering-math/limit-two-controls.webp)

左图沿横轴向右检查数列的尾部，右图从两边向中心靠近。两幅图的纵向要求相同，都是让输出落入误差带。右图中心的实心点故意画在带外，提醒我们区分点值与极限。

### 一个半径要同时管住哪些点

设 <script type="math/tex">D</script> 为函数 <script type="math/tex">f</script> 的定义域，<script type="math/tex">x_0</script> 是 <script type="math/tex">D</script> 的聚点，意思是无论半径多小，去掉中心后总能找到 <script type="math/tex">D</script> 中的点。例如 <script type="math/tex">\dfrac1n</script> 在 <script type="math/tex">n\ge2</script> 时属于 <script type="math/tex">(0,1)</script> 并趋于 <script type="math/tex">0</script>，所以 <script type="math/tex">0</script> 是这个开区间的聚点。

要使 <script type="math/tex">\lim\limits_{x\to x_0}f(x)=A</script>，对任意 <script type="math/tex">\varepsilon\gt 0</script>，都要能找到一个 <script type="math/tex">\delta\gt 0</script>，让每个 <script type="math/tex">x\in D</script> 都满足下面的推理。

<script type="math/tex; mode=display">\begin{gathered}0\lt |x-x_0|\lt \delta\\ \Longrightarrow |f(x)-A|\lt \varepsilon.\end{gathered}</script>

先指定输出误差，再选择输入半径。半径可以依赖 <script type="math/tex">\varepsilon</script> 和固定的 <script type="math/tex">x_0</script>，选定后要对范围内所有允许的点生效。严格下界 <script type="math/tex">0\lt |x-x_0|</script> 排除了中心，所以 <script type="math/tex">f(x_0)</script> 可以没有定义，也可以与 <script type="math/tex">A</script> 不同。

### 从直线的斜率读出半径

取 <script type="math/tex">f(x)=2x+1</script>，让 <script type="math/tex">x\to1</script>。因为 <script type="math/tex">|f(x)-3|=2|x-1|</script>，想把输出误差压到 <script type="math/tex">0.01</script> 以内，只需让输入距离小于 <script type="math/tex">0.005</script>。一般地，取 <script type="math/tex">\delta=\dfrac\varepsilon2</script>，便有 <script type="math/tex">|f(x)-3|\lt 2\delta=\varepsilon</script>。即使另行规定 <script type="math/tex">f(1)=100</script>，这段推理依然有效。

![线性函数中输入半径为 0.2，输出误差上限为 0.4](/images/engineering-math/limit-linear-band.webp)

图中取 <script type="math/tex">\varepsilon=0.4</script>，所以 <script type="math/tex">\delta=0.2</script>。两条竖虚线是 <script type="math/tex">0.8</script> 和 <script type="math/tex">1.2</script>，水平线是 <script type="math/tex">2.6</script> 和 <script type="math/tex">3.4</script>。三个空圈分别标出两端边界和中心，它们都不参加本次检查。若把误差减半，竖线就移到 <script type="math/tex">0.9</script> 和 <script type="math/tex">1.1</script>。

换成 <script type="math/tex">f(x)=2x</script>，取 <script type="math/tex">a=3,L=6</script>。当 <script type="math/tex">\varepsilon=0.04</script> 时，可选 <script type="math/tex">\delta=0.02</script>。代入 <script type="math/tex">3.01</script>，输入差 <script type="math/tex">0.01</script>，输出差 <script type="math/tex">0.02</script>。而 <script type="math/tex">3.02</script> 正好压在边界上，要排除。

### 分母也在变，怎样保证它远离零

要证明 <script type="math/tex">\dfrac1x</script> 在 <script type="math/tex">x\to2</script> 时趋于 <script type="math/tex">\dfrac12</script>，通分得到

<script type="math/tex; mode=display">\left|\dfrac1x-\dfrac12\right|=\dfrac{|x-2|}{2|x|}.</script>

先要求 <script type="math/tex">|x-2|\lt 1</script>，使 <script type="math/tex">x\gt 1</script>。误差现在至多为 <script type="math/tex">\dfrac{|x-2|}2</script>，再要求 <script type="math/tex">|x-2|\lt 2\varepsilon</script> 就够了。正式写证明时，任给 <script type="math/tex">\varepsilon\gt 0</script>，先取 <script type="math/tex">\delta=\min(1,2\varepsilon)</script>，再对每个满足 <script type="math/tex">0\lt |x-2|\lt \delta</script> 的 <script type="math/tex">x</script> 使用上面的估计。

![倒数曲线上输入区间与纵向误差带的交叠部分](/images/engineering-math/limit-reciprocal-band.webp)

图中 <script type="math/tex">\varepsilon=0.15</script>，对应 <script type="math/tex">\delta=0.3</script>。蓝色竖线夹出 <script type="math/tex">(1.7,2.3)</script>，绿色横线夹出 <script type="math/tex">(0.35,0.65)</script>。证明保证了整个去心区间中的输出都合格。

一般地，若在 <script type="math/tex">0\lt |x-a|\lt r</script> 内有 <script type="math/tex">|f(x)-L|\le C|x-a|</script>，其中 <script type="math/tex">C\gt 0</script>，可取 <script type="math/tex">\delta=\min\lbrace r,\dfrac\varepsilon C\rbrace</script>。例如在 <script type="math/tex">x</script> 靠近 <script type="math/tex">2</script> 时，先用 <script type="math/tex">r=\dfrac12</script> 保证 <script type="math/tex">|x-1|\gt \dfrac12</script>。若估计得到 <script type="math/tex">C=6</script>，再把半径控制在 <script type="math/tex">\dfrac\varepsilon6</script> 以内即可。

### 左右极限为什么要相等

当 <script type="math/tex">x_0</script> 两侧都有定义域中的点任意靠近它，双侧有限极限存在，当且仅当左右极限存在且相等。双侧保证自然可以分别用在左边与右边。反过来，若左边 <script type="math/tex">x\lt x_0</script>、右边 <script type="math/tex">x\gt x_0</script> 对同一目标和同一误差分别给出 <script type="math/tex">\delta_1,\delta_2</script>，取 <script type="math/tex">\delta=\min\lbrace\delta_1,\delta_2\rbrace</script> 就能同时照顾两侧。

若极限存在，任意一列定义域中的点避开中心并趋于 <script type="math/tex">x_0</script>，最终都将落在选好的半径内，输出必趋于同一值。符号函数 <script type="math/tex">\operatorname{sgn}x</script> 沿 <script type="math/tex">-\dfrac1n</script> 恒为 <script type="math/tex">-1</script>，沿 <script type="math/tex">\dfrac1n</script> 恒为 <script type="math/tex">1</script>。两列都趋近零，输出却不同，所以零点处没有双侧极限。

### 无穷远处怎样控制振荡

假设定义域向右无界。<script type="math/tex">\lim\limits_{x\to+\infty}f(x)=A</script> 表示对任意 <script type="math/tex">\varepsilon\gt 0</script> 存在 <script type="math/tex">X\gt 0</script>，使定义域内所有 <script type="math/tex">x\gt X</script> 都有 <script type="math/tex">|f(x)-A|\lt \varepsilon</script>。例如要使 <script type="math/tex">\dfrac1x\lt 0.01</script>，可以取 <script type="math/tex">X=100</script>，实际输入可以是 <script type="math/tex">100.5</script>。

| 趋近方式 | 检查条件 |
| --- | --- |
| 数列趋向极限 | <script type="math/tex">n\gt N</script> |
| 从右侧靠近有限点 | <script type="math/tex">0\lt x-x_0\lt \delta</script> |
| 走向负无穷 | <script type="math/tex">x\lt -X</script> |
| 两端趋于同一值 | <script type="math/tex">\lvert x\rvert\gt X</script> |

双向的 <script type="math/tex">x\to\infty</script> 要求正负两端趋于同一个值。对正无穷远的例子 <script type="math/tex">\dfrac{\cos x}{\sqrt x}</script>，只要用 <script type="math/tex">|\cos x|\le1</script>，就能把绝对值压在 <script type="math/tex">\dfrac1{\sqrt x}</script> 以下或与它相等。取 <script type="math/tex">X=\dfrac1{\varepsilon^2}</script> 即可证明极限为零。

若 <script type="math/tex">x\gt R</script> 时有 <script type="math/tex">|f(x)-L|\le\dfrac Cx</script> 且 <script type="math/tex">C\gt 0</script>，取 <script type="math/tex">X=\max\lbrace R,\dfrac C\varepsilon\rbrace</script>。例如 <script type="math/tex">|g(x)|\le C</script>，先令 <script type="math/tex">x\gt \sqrt C</script> 保证根式有意义，乘以共轭后有

<script type="math/tex; mode=display">\begin{gathered}\left|\sqrt{x^2+g(x)}-x\right|\\ =\dfrac{|g(x)|}{\sqrt{x^2+g(x)}+x}.\end{gathered}</script>

分母至少为 <script type="math/tex">x</script>，因此右端不超过 <script type="math/tex">\dfrac Cx</script>，原来的差就趋于零。即使 <script type="math/tex">g(x)=\sin x</script> 始终振荡，估计仍然成立。

### 从等距采样点推到整条半轴

只看整数时，<script type="math/tex">\sin(\pi x)</script> 总是零，整数之间却能取到 <script type="math/tex">1</script>。现在增加条件，假设 <script type="math/tex">g</script> 在非负半轴上一致连续，且对每个固定步长 <script type="math/tex">h\gt 0</script> 都有 <script type="math/tex">g(nh)\to0</script>。怎样说明 <script type="math/tex">g(x)\to0</script>？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先选能管住整条半轴的距离，再固定网格。若 <script type="math/tex">h=0.2</script>，那么 <script type="math/tex">x=4.37</script> 左边最近的网格点是 <script type="math/tex">4.2</script>，编号为 <script type="math/tex">21</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

给定 <script type="math/tex">\varepsilon\gt 0</script>，由一致连续性选 <script type="math/tex">\eta\gt 0</script>，使任意两点相距小于 <script type="math/tex">\eta</script> 时函数值相差不到 <script type="math/tex">\dfrac\varepsilon2</script>。固定 <script type="math/tex">h=\dfrac\eta2</script>，再选 <script type="math/tex">N</script> 使 <script type="math/tex">n\ge N</script> 时 <script type="math/tex">|g(nh)|\lt \dfrac\varepsilon2</script>。对任意 <script type="math/tex">x\ge Nh</script>，令 <script type="math/tex">n=\lfloor\dfrac xh\rfloor</script>，则 <script type="math/tex">n\ge N</script> 且 <script type="math/tex">0\le x-nh\lt h</script>。于是

<script type="math/tex; mode=display">\begin{gathered}|g(x)|\\ \le |g(x)-g(nh)|+|g(nh)|\\ \lt \dfrac\varepsilon2+\dfrac\varepsilon2=\varepsilon.\end{gathered}</script>

这里 <script type="math/tex">h,N</script> 随精度选定，只有格子编号 <script type="math/tex">n</script> 随实际输入而变。

</details>

### 练习一　平方函数改动一个点

用定义证明 <script type="math/tex">\lim\limits_{x\to2}x^2=4</script>。若将 <script type="math/tex">x=2</script> 处的值改为 <script type="math/tex">100</script>，极限和连续性分别怎样变化？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把 <script type="math/tex">|x^2-4|</script> 拆成两个因子。想让其中一个因子有统一上界，先试 <script type="math/tex">|x-2|\lt 1</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

任取 <script type="math/tex">\varepsilon\gt 0</script>，令 <script type="math/tex">\delta=\min(1,\dfrac\varepsilon5)</script>。当 <script type="math/tex">0\lt |x-2|\lt \delta</script> 时，<script type="math/tex">1\lt x\lt 3</script>，故 <script type="math/tex">|x+2|\lt 5</script>，从而 <script type="math/tex">|x^2-4|=|x-2||x+2|\lt 5\delta\le\varepsilon</script>。原函数在该点连续。改动中心后，附近的误差估计不变，极限仍为 <script type="math/tex">4</script>，但点值为 <script type="math/tex">100</script>，所以不连续。

</details>

### 练习二　倒数函数的半径

用定义证明 <script type="math/tex">\lim\limits_{x\to3}\dfrac1x=\dfrac13</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先保证 <script type="math/tex">x\gt 2</script>，再找出误差与 <script type="math/tex">|x-3|</script> 的倍数关系。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

任给 <script type="math/tex">\varepsilon\gt 0</script>，取 <script type="math/tex">\delta=\min(1,6\varepsilon)</script>。若 <script type="math/tex">0\lt |x-3|\lt \delta</script>，就有 <script type="math/tex">x\gt 2</script>，于是 <script type="math/tex">\left|\dfrac1x-\dfrac13\right|=\dfrac{|x-3|}{3|x|}\lt \dfrac{|x-3|}6\lt \varepsilon</script>。取最小值让分母下界与精度要求同时成立。

</details>

### 练习三　任意小的邻域里都能找出反例

用定义的否定证明 <script type="math/tex">\sin(\dfrac1x)</script> 在 <script type="math/tex">x\to0</script> 时不趋于零，再证明它没有极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

要排除固定的 <script type="math/tex">A</script>，先固定 <script type="math/tex">\varepsilon_0\gt 0</script>。此后每给一个 <script type="math/tex">\delta\gt 0</script>，都要找到定义域内的 <script type="math/tex">x</script> 满足 <script type="math/tex">0\lt |x-x_0|\lt \delta</script> 且 <script type="math/tex">|f(x)-A|\ge\varepsilon_0</script>。试从正弦取最大值的相位反求输入。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

先取 <script type="math/tex">\varepsilon_0=\dfrac12</script>。任给 <script type="math/tex">\delta\gt 0</script>，取足够大的正整数 <script type="math/tex">k</script>，使

<script type="math/tex; mode=display">0\lt x_k=\dfrac1{\frac\pi2+2k\pi}\lt \delta.</script>

此时 <script type="math/tex">\sin(\dfrac1{x_k})=1</script>，故零不可能是极限。再取 <script type="math/tex">y_k=\dfrac1{\frac{3\pi}2+2k\pi}</script>，有 <script type="math/tex">\sin(\dfrac1{y_k})=-1</script>。两列输入都趋于零，输出分别恒等于 <script type="math/tex">1</script> 和 <script type="math/tex">-1</script>，因此任何有限候选值都不成立。

</details>

[上一篇：极限预备：定义域、根式化简与不等式估计](/notes/engineering-math-limits-01/) · [下一篇：极限性质的证明：保序性、加权平均与上下极限](/notes/engineering-math-limits-03/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
