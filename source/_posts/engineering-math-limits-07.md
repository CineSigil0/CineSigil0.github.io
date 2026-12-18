---
title: 连续与间断：零点、最值和不动点的存在性
date: 2026-12-18 10:30:00
description: 从分段函数的左右极限判断间断类型，用二分法定位零点，区分不动点的存在、唯一与迭代收敛。
categories: [工科数学分析]
tags: [极限与连续, 介值定理, 不动点, 一致连续]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/limit-bisection-root.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 从左右极限判断连续性与间断点

在纸上标出 <script type="math/tex">(-1,-1)</script> 和 <script type="math/tex">(1,1)</script>。用直线连接这两点，必然经过横轴。如果允许在 <script type="math/tex">0</script> 处跳一次，能不能让函数的两个端点仍然一负一正，整条图像却没有零点？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把横轴左侧的高度固定为 <script type="math/tex">-1</script>，右侧固定为 <script type="math/tex">1</script>。还要决定原点处取什么值。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">x\lt 0</script> 时 <script type="math/tex">f(x)=-1</script>，<script type="math/tex">x\ge0</script> 时 <script type="math/tex">f(x)=1</script>。它从负值直接跳到正值，中间没有任何一个输入给出零。两端异号只告诉我们起点和终点在哪里，还要靠连续性保证中间的高度不会漏掉。

</details>

### 在拼接处写下三个数

判断 <script type="math/tex">f</script> 在区间内点 <script type="math/tex">x_0</script> 是否连续，先分别计算左极限、右极限和点值。前两个都存在且相等，才能得到双侧有限极限。再检查点值是否存在且等于这个极限。

<script type="math/tex; mode=display">\begin{gathered}\lim_{x\to x_0^-}f(x)=\lim_{x\to x_0^+}f(x)\\ =f(x_0).\end{gathered}</script>

也可以从输入增量入手。令 <script type="math/tex">\Delta y=f(x_0+\Delta x)-f(x_0)</script>。当 <script type="math/tex">\Delta x\to0</script> 时，要求 <script type="math/tex">\Delta y\to0</script>。增量可以为负。若只在闭区间 <script type="math/tex">[a,b]</script> 上讨论，左端点只须右连续，右端点只须左连续。

| 情形 | 左右有限极限 | 改点值有用吗 |
| --- | --- | --- |
| 连续 | 相等 | 已等于点值 |
| 可去间断 | 相等 | 补成极限即可 |
| 跳跃间断 | 都存在但不同 | 无法消除跳跃 |
| 第二类间断 | 至少一侧不存在有限极限 | 无法修复 |

例如 <script type="math/tex">\dfrac{\sin x}x</script> 在零点补成 <script type="math/tex">1</script> 就连续，<script type="math/tex">\operatorname{sgn}x</script> 在零点的左右极限分别为 <script type="math/tex">-1,1</script>。第二类间断还有不同表现。<script type="math/tex">\tan x</script> 在 <script type="math/tex">\dfrac\pi2</script> 两侧趋于符号相反的无穷大，<script type="math/tex">\sin\dfrac1x</script> 在零点附近反复振荡。仅看到分母为零，还不能给间断点分类。

### 练习　用基本极限补上点值

设 <script type="math/tex">x\ne0</script> 时 <script type="math/tex">f(x)=\dfrac{e^{2x}-1}x</script>，并规定 <script type="math/tex">f(0)=a</script>。求使函数在零点连续的 <script type="math/tex">a</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

令 <script type="math/tex">u=2x</script>，分母也要随之换元。再检查从两侧趋近时得到的结果是否一致。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在非零处有 <script type="math/tex">f(x)=2\dfrac{e^u-1}u</script>。由[两个重要极限及其推论](/notes/engineering-math-limits-05/)，两侧极限均为 <script type="math/tex">2</script>，所以恰好在 <script type="math/tex">a=2</script> 时连续。

</details>

### 练习　去心极限能决定右导数吗

设 <script type="math/tex">x\lt 0</script> 时 <script type="math/tex">f(x)=\dfrac{\sin x}x</script>，<script type="math/tex">x=0</script> 时 <script type="math/tex">f(0)=a</script>，<script type="math/tex">x\gt 0</script> 时 <script type="math/tex">f(x)=1+x\sin\dfrac1x</script>。下列说法中哪一项正确？

- A　零点处的极限随 <script type="math/tex">a</script> 改变。
- B　在零点连续的充要条件是 <script type="math/tex">a=1</script>。
- C　当 <script type="math/tex">a=1</script> 时，右导数存在。
- D　可以选取 <script type="math/tex">a</script> 使 <script type="math/tex">|f(x)|</script> 在零点右可导。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

右侧的振荡项被 <script type="math/tex">x</script> 压住了。形成差商后，这个因子还在吗？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

选 B。左侧由正弦基本极限得到 <script type="math/tex">1</script>，右侧用 <script type="math/tex">|x\sin\dfrac1x|\le |x|</script> 也得到 <script type="math/tex">1</script>。改变 <script type="math/tex">a</script> 只影响点值。取 <script type="math/tex">a=1</script> 时，右差商变成 <script type="math/tex">\sin\dfrac1x</script>，没有极限。

若绝对值函数右可导，它必须先右连续，所以 <script type="math/tex">|a|=1</script>。当 <script type="math/tex">0\lt x\lt 1</script>，<script type="math/tex">f(x)\ge1-x\gt 0</script>，取绝对值后右差商仍为同一个振荡项。故 D 也不成立。

</details>

### 和、积与复合能否反过来判断

连续函数相加、相减、相乘仍连续，相除要保证分母在该点非零。若 <script type="math/tex">g</script> 在 <script type="math/tex">x_0</script> 连续，且 <script type="math/tex">f</script> 在 <script type="math/tex">g(x_0)</script> 连续，就可以用[复合函数的极限法则](/notes/engineering-math-limits-04/)证明 <script type="math/tex">f\circ g</script> 在 <script type="math/tex">x_0</script> 连续。

反推之前要检查运算保留了哪些信息。例如 <script type="math/tex">g</script> 在该点连续且非零，已知 <script type="math/tex">fg</script> 连续，就能借助 <script type="math/tex">f=\dfrac{fg}g</script> 推回去。若 <script type="math/tex">g(x)=x</script>，令 <script type="math/tex">f</script> 只在零点取 <script type="math/tex">1</script>，别处取零。乘积恒为零，<script type="math/tex">f</script> 自己却在零点间断。

### 练习　余弦连续能否推出内层趋于零

已知 <script type="math/tex">g</script> 在零点附近有定义，<script type="math/tex">g(0)=0</script>，且 <script type="math/tex">\cos(g(x))</script> 在零点连续。下列哪种条件足以推出 <script type="math/tex">g(x)\to0</script>？

- A　不加其他条件。
- B　<script type="math/tex">g(x)\ge0</script>。
- C　<script type="math/tex">|g(x)|\le2\pi</script>。
- D　<script type="math/tex">|g(x)|\le\pi</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

余弦会把哪些输入送到 <script type="math/tex">1</script>？试把输入限制在能用反余弦还原绝对值的范围。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

选 D。若 <script type="math/tex">g(0)=0</script>，其余点都取 <script type="math/tex">2\pi</script>，则余弦恒为 <script type="math/tex">1</script>，而 <script type="math/tex">g(x)\to2\pi</script>。这同时排除了 A、B、C。在 D 的范围内有 <script type="math/tex">|g(x)|=\arccos(\cos(g(x)))</script>。由反余弦在 <script type="math/tex">1</script> 处的单侧连续性，右边趋于 <script type="math/tex">\arccos1=0</script>，所以 <script type="math/tex">g(x)\to0</script>。

</details>

### 练习　两个跳跃能否互相抵消

设 <script type="math/tex">x\lt 0</script> 时 <script type="math/tex">(u(x),v(x))=(1+x,2-x)</script>，<script type="math/tex">x\gt 0</script> 时 <script type="math/tex">(u(x),v(x))=(2+x,1-x)</script>。规定 <script type="math/tex">u(0)=a</script>、<script type="math/tex">v(0)=b</script>。选出正确的结论。

- A　和与积都连续，当且仅当 <script type="math/tex">(a,b)</script> 为 <script type="math/tex">(1,2)</script> 或 <script type="math/tex">(2,1)</script>。
- B　取 <script type="math/tex">a=b=\dfrac32</script>，和与积都连续。
- C　可以通过选取 <script type="math/tex">a</script> 使 <script type="math/tex">u</script> 连续。
- D　可以通过选取 <script type="math/tex">a,b</script> 使 <script type="math/tex">\dfrac uv</script> 连续。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把左右两侧分别看成一对数。交换这两个数，哪些运算的结果不变？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

选 A。两侧的和都趋于 <script type="math/tex">3</script>，积都趋于 <script type="math/tex">2</script>。点值须满足 <script type="math/tex">a+b=3</script>、<script type="math/tex">ab=2</script>，故 <script type="math/tex">a,b</script> 是方程 <script type="math/tex">t^2-3t+2=0</script> 的两根。B 的积为 <script type="math/tex">\dfrac94</script>。函数 <script type="math/tex">u</script> 两侧分别趋于 <script type="math/tex">1,2</script>，商两侧分别趋于 <script type="math/tex">\dfrac12,2</script>，改点值都不能让两侧相等。

</details>

### 练习　两个跳跃点合并时，跃变量怎样变化

设实参数 <script type="math/tex">a</script>，当 <script type="math/tex">x\ne\pm a</script> 时定义

<script type="math/tex; mode=display">f_a(x)=\dfrac{|x-a|}{x-a}+\dfrac{|x+a|}{x+a}.</script>

写出各区间的函数值，计算每个间断点的左右极限及跃变量，并判断能否补成在 <script type="math/tex">\mathbb R</script> 上连续的函数。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

令 <script type="math/tex">r=|a|</script>，就不用分别讨论 <script type="math/tex">a</script> 的正负。先考虑 <script type="math/tex">r\gt 0</script>，再看 <script type="math/tex">r=0</script> 时中间一段是否还存在。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

当 <script type="math/tex">r\gt 0</script>，在 <script type="math/tex">x\lt -r</script>、<script type="math/tex">-r\lt x\lt r</script>、<script type="math/tex">x\gt r</script> 三个区间，函数值依次为 <script type="math/tex">-2,0,2</script>。在 <script type="math/tex">-r</script> 处左右极限为 <script type="math/tex">-2,0</script>，在 <script type="math/tex">r</script> 处为 <script type="math/tex">0,2</script>。用右极限减左极限，两次跃变量均为 <script type="math/tex">2</script>。

当 <script type="math/tex">a=0</script>，只有零点一处跳跃，左极限为 <script type="math/tex">-2</script>，右极限为 <script type="math/tex">2</script>，跃变量为 <script type="math/tex">4</script>。两种情形的单侧极限都不相等，所以都无法靠补点连续。

</details>

## 闭区间上的零点、最值与不动点

### 闭区间为什么能保住最大值

设 <script type="math/tex">a,b</script> 是有限实数，<script type="math/tex">a\le b</script>，且 <script type="math/tex">f\in C[a,b]</script>。要证明最大值存在，先要证明所有函数值有界，再说明上确界确实被某个点取到。

两步都会用到同一个事实。取闭区间中的任意数列，将区间二分，至少有一半含无穷多个项。反复选择这样的闭半段，每次从中选一个下标更大的项。区间长度趋于零，两端趋向同一点，所选子列也趋向它。由于端点没有被删去，极限仍在 <script type="math/tex">[a,b]</script> 中。这是[有界数列存在收敛子列](/notes/engineering-math-journey-07-05/)在这里的用法。

**先证有界。** 假如无界，就能选 <script type="math/tex">t_n\in[a,b]</script>，使 <script type="math/tex">|f(t_n)|\gt n</script>。取收敛子列 <script type="math/tex">t_{n_k}\to t</script>，由连续性有 <script type="math/tex">f(t_{n_k})\to f(t)</script>。这与函数值的绝对值越来越大矛盾。

**再证取到。** 令 <script type="math/tex">M=\sup f([a,b])</script>。对每个正整数 <script type="math/tex">n</script>，选取 <script type="math/tex">t_n</script> 使 <script type="math/tex">M-\dfrac1n\lt f(t_n)\le M</script>。再取收敛子列，连续性和夹挤准则给出 <script type="math/tex">f(t)=M</script>。把函数换成 <script type="math/tex">-f</script> 就能得到最小值 <script type="math/tex">m</script>。

去掉端点，<script type="math/tex">f(x)=x</script> 在 <script type="math/tex">(0,1)</script> 上的上确界为 <script type="math/tex">1</script>，却取不到。把区间换成实轴，同一函数就无界。即使留在 <script type="math/tex">[0,1]</script>，若把 <script type="math/tex">f(1)</script> 改成零，而在其他点仍取 <script type="math/tex">x</script>，也会失去最大值。

### 用二分证明介值定理

设 <script type="math/tex">f(a)\lt c\lt f(b)</script>，令 <script type="math/tex">F(x)=f(x)-c</script>。左端为负，右端为正。若中点的函数值为零，就已经找到解。否则，保留两端仍异号的闭半段。端点原本符号相反时，也可先把 <script type="math/tex">F</script> 换成 <script type="math/tex">-F</script>，使左负右正。

经过 <script type="math/tex">n</script> 次二分，区间 <script type="math/tex">[a_n,b_n]</script> 长度为 <script type="math/tex">\dfrac{b-a}{2^n}</script>。左端递增有上界，右端递减有下界，两者的差趋于零，所以都趋于同一点 <script type="math/tex">\xi</script>。由连续性，<script type="math/tex">F(\xi)\le0</script> 且 <script type="math/tex">F(\xi)\ge0</script>，从而 <script type="math/tex">f(\xi)=c</script>。端点的值与 <script type="math/tex">c</script> 不同，所以 <script type="math/tex">\xi\in(a,b)</script>。

取 <script type="math/tex">c=0</script> 就得到零点定理。再结合最值定理，连续函数在闭区间上恰好取遍 <script type="math/tex">[m,M]</script>。这并不要求它按顺序取值，例如平方函数在 <script type="math/tex">[-1,1]</script> 上先减后增。

### 图解　先把根夹住，再排除第二个根

要求 <script type="math/tex">f(x)=g(x)</script>，可以先画出差函数 <script type="math/tex">H=f-g</script>。例如 <script type="math/tex">H(x)=x^2+x-1</script>，有 <script type="math/tex">H(0)=-1</script>、<script type="math/tex">H(1)=1</script>。先取中点 <script type="math/tex">\dfrac12</script>，得到 <script type="math/tex">-\dfrac14</script>。再取 <script type="math/tex">\dfrac34</script>，得到 <script type="math/tex">\dfrac5{16}</script>。

![两次二分后，异号端点把零点夹在二分之一和四分之三之间](/images/engineering-math/limit-bisection-root.webp)

图中阴影是两次二分后留下的区间 <script type="math/tex">[\dfrac12,\dfrac34]</script>。取中点 <script type="math/tex">\dfrac58</script> 近似其中的根，误差至多是半个区间长，即 <script type="math/tex">\dfrac18</script>。一般地，二分 <script type="math/tex">n</script> 次后，中点近似的误差不超过 <script type="math/tex">\dfrac{b-a}{2^{n+1}}</script>。

唯一性需要单独证明。对 <script type="math/tex">0\le x\lt y\le1</script>，有 <script type="math/tex">H(y)-H(x)=(y-x)(x+y+1)\gt 0</script>，所以这段区间内不可能有两个不同的零点。

换成 <script type="math/tex">F(x)=x^2-2</script>，在 <script type="math/tex">[1,2]</script> 上端点异号。中点 <script type="math/tex">\dfrac32</script> 的函数值为 <script type="math/tex">\dfrac14\gt 0</script>，应保留左半段 <script type="math/tex">[1,\dfrac32]</script>。如果端点或中点恰好就是零点，直接记录该点即可。

### 练习　两个方程各有几个解

不用导数，分别证明 <script type="math/tex">\cos x=x</script> 和 <script type="math/tex">x^3+x=1</script> 在 <script type="math/tex">(0,1)</script> 内各有且仅有一个解。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把等式左边减去右边。先比较端点符号，再比较区间内任意两个不同点的函数值。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

令 <script type="math/tex">F(x)=\cos x-x</script>。它连续，<script type="math/tex">F(0)=1</script>、<script type="math/tex">F(1)=\cos1-1\lt 0</script>，所以内部有零点。余弦在此区间严格递减，<script type="math/tex">-x</script> 也严格递减，所以零点唯一。

再令 <script type="math/tex">G(x)=x^3+x-1</script>，它连续且两端分别取 <script type="math/tex">-1,1</script>。对 <script type="math/tex">0\lt x\lt y\lt 1</script>，有 <script type="math/tex">G(y)-G(x)=(y-x)(y^2+xy+x^2+1)\gt 0</script>，所以内部也恰有一个零点。

</details>

### 练习　两个零点之间为什么有水平切线

设 <script type="math/tex">f</script> 在 <script type="math/tex">[-1,1]</script> 连续，在 <script type="math/tex">(-1,1)</script> 可导，且 <script type="math/tex">f(-1)\lt 0</script>、<script type="math/tex">f(0)\gt 0</script>、<script type="math/tex">f(1)\lt 0</script>。证明两侧各有零点，二者之间存在 <script type="math/tex">\xi</script> 使 <script type="math/tex">f^{\prime}(\xi)=0</script>。若导数严格递减，零点共有几个？只保留三个点的符号和单侧极限是否足够？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先对两个小区间分别使用零点定理。若有三个不同零点，能在相邻两段各用一次罗尔定理吗？

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在 <script type="math/tex">(-1,0)</script> 和 <script type="math/tex">(0,1)</script> 中分别找到零点 <script type="math/tex">u,v</script>。在 <script type="math/tex">[u,v]</script> 上，端点值都为零，罗尔定理给出 <script type="math/tex">f^{\prime}(\xi)=0</script>。若有三个不同零点，两段之间就会各有一个导数为零的点，与导数严格递减矛盾，所以恰有两个零点。

仅有单侧极限仍可跳跃。例如当 <script type="math/tex">|x|\lt \dfrac12</script> 时取 <script type="math/tex">1</script>，其余点取 <script type="math/tex">-1</script>。三个指定点的符号都正确，各处相应的单侧极限也存在，但整个区间没有零点。

</details>

### 如何构造一对等高点

设 <script type="math/tex">f</script> 在 <script type="math/tex">[0,1]</script> 连续且 <script type="math/tex">f(0)=f(1)</script>。给定正整数 <script type="math/tex">n</script>，证明存在一对横坐标相距 <script type="math/tex">\dfrac1n</script> 的等高点。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

把竖直方向的差写成函数 <script type="math/tex">g(x)=f(x+\dfrac1n)-f(x)</script>。沿着间距为 <script type="math/tex">\dfrac1n</script> 的网格把它们相加。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

在 <script type="math/tex">[0,1-\dfrac1n]</script> 上，<script type="math/tex">g</script> 连续。将 <script type="math/tex">g(\dfrac kn)</script> 从 <script type="math/tex">k=0</script> 加到 <script type="math/tex">n-1</script>，中间项两两抵消，和为 <script type="math/tex">f(1)-f(0)=0</script>。若有一项为零就已找到。否则必有正有负，介值定理保证其间有零点。这个论证依赖步长恰好能走完整个区间。

</details>

若目标高度换成几个函数值的加权平均，先确认权重非负且总和为 <script type="math/tex">1</script>。此时平均值落在 <script type="math/tex">[m,M]</script> 中，再用介值定理就能找到相应输入。

### 不动点的存在、唯一与迭代速度

若连续函数 <script type="math/tex">T</script> 把 <script type="math/tex">[a,b]</script> 映入自身，令 <script type="math/tex">g(x)=T(x)-x</script>。由 <script type="math/tex">g(a)\ge0</script> 和 <script type="math/tex">g(b)\le0</script>，若端点未取零，就在内部用零点定理。于是存在 <script type="math/tex">u</script> 使 <script type="math/tex">T(u)=u</script>。例如 <script type="math/tex">T(x)=\dfrac12x+1</script> 的不动点为 <script type="math/tex">2</script>。

还有一种题目直接给出第二个端点。若连续的区间自映射满足 <script type="math/tex">f(f(x))=x</script>，设 <script type="math/tex">F(x)=f(x)-x</script>。任取 <script type="math/tex">x_0</script>，若它还不是不动点，就有 <script type="math/tex">F(f(x_0))=-F(x_0)</script>。因此在 <script type="math/tex">x_0</script> 与 <script type="math/tex">f(x_0)</script> 之间能找到零点。

若对所有 <script type="math/tex">x,y\in[a,b]</script> 都有 <script type="math/tex">|T(x)-T(y)|\le q|x-y|</script>，其中 <script type="math/tex">0\le q\lt 1</script>，那么 <script type="math/tex">T</script> 自动连续。假设 <script type="math/tex">u,v</script> 都是不动点，就有 <script type="math/tex">|u-v|\le q|u-v|</script>，只能 <script type="math/tex">u=v</script>。

从任意 <script type="math/tex">x_0\in[a,b]</script> 开始，令 <script type="math/tex">x_{n+1}=T(x_n)</script>。每个点都留在区间内，逐步估计可得 <script type="math/tex">|x_n-u|\le q^n|x_0-u|</script>。即使还不知道 <script type="math/tex">u</script>，也能对 <script type="math/tex">m\gt n</script> 累加每一步移动的距离。

<script type="math/tex; mode=display">\begin{gathered}|x_m-x_n|\le\sum_{k=n}^{m-1}|x_{k+1}-x_k|\\ \le\dfrac{q^n}{1-q}|x_1-x_0|.\end{gathered}</script>

令 <script type="math/tex">m\to\infty</script>，就得到只用已知数据计算的误差界。以 <script type="math/tex">T(x)=1-\dfrac x2</script> 为例，它把 <script type="math/tex">[0,1]</script> 映到 <script type="math/tex">[\dfrac12,1]</script>。从 <script type="math/tex">0</script> 出发，接着得到 <script type="math/tex">1,\dfrac12,\dfrac34,\ldots</script>。因为 <script type="math/tex">x_{n+1}-\dfrac23=-\dfrac12(x_n-\dfrac23)</script>，每次都换边，误差却减半。改用 <script type="math/tex">T(x)=1-x</script>，不动点仍然唯一，但从零出发只会在 <script type="math/tex">0,1</script> 之间来回跳。

### 练习　为什么选择最小的不动点

设 <script type="math/tex">f,g</script> 是 <script type="math/tex">[0,1]</script> 上的连续自映射，且 <script type="math/tex">f(g(x))=g(f(x))</script>。证明存在 <script type="math/tex">x</script> 使 <script type="math/tex">f(x)=g(x)</script>。这样的点一定唯一吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

假设两图始终不相交。若 <script type="math/tex">f\gt g</script>，把 <script type="math/tex">f</script> 最小的不动点交给 <script type="math/tex">g</script>，看看得到的新点还在不在原来的不动点集合中。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由连续性，若 <script type="math/tex">f-g</script> 从不取零，它必恒同号。先设 <script type="math/tex">f\gt g</script>。函数 <script type="math/tex">f</script> 的不动点集非空，又是闭区间中的闭集，故有最小元 <script type="math/tex">c</script>。但 <script type="math/tex">f(g(c))=g(f(c))=g(c)</script>，所以 <script type="math/tex">g(c)</script> 也是不动点，且 <script type="math/tex">g(c)\lt f(c)=c</script>，矛盾。另一种顺序交换角色即可。取 <script type="math/tex">f(x)=g(x)=x</script> 可见，所有点都能重合。

</details>

同样的思路也适用于最小绝对值。若连续函数在闭区间内的每一点都能找到另一点，使函数值的绝对值至少减半，就在 <script type="math/tex">|f|</script> 取到最小值的位置使用这个条件。最小值非负又不超过自身的一半，只能等于零。

### 练习　方程的根也随下标移动

对正整数 <script type="math/tex">n</script>，证明 <script type="math/tex">e^x+x^{2n+1}=0</script> 有唯一实根 <script type="math/tex">x_n</script>，求 <script type="math/tex">x_n</script> 与 <script type="math/tex">n(x_n+1)</script> 的极限。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先把所有根限制在同一个区间，再把奇次幂的负号移入括号。第二问可用指数基本极限。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

左边连续且严格递增，在 <script type="math/tex">-1</script> 和 <script type="math/tex">0</script> 两处异号，故恰有一个根，且 <script type="math/tex">-1\lt x_n\lt 0</script>。由 <script type="math/tex">(-x_n)^{2n+1}=e^{x_n}</script> 得 <script type="math/tex">x_n=-e^{u_n}</script>，其中 <script type="math/tex">u_n=\dfrac{x_n}{2n+1}</script>。由于 <script type="math/tex">|u_n|\lt \dfrac1{2n+1}</script>，有 <script type="math/tex">u_n\to0</script>，所以 <script type="math/tex">x_n\to-1</script>。

再写成 <script type="math/tex">n(x_n+1)=-\dfrac{e^{u_n}-1}{u_n}\cdot\dfrac{nx_n}{2n+1}</script>。第一因子含负号趋于 <script type="math/tex">-1</script>，第二因子趋于 <script type="math/tex">-\dfrac12</script>，答案是 <script type="math/tex">\dfrac12</script>。

</details>

### 连续严格单调的函数为什么有连续反函数

设 <script type="math/tex">f:I\to\mathbb R</script> 在非空实区间 <script type="math/tex">I</script> 上连续且严格递增。任取两个已取到的函数值，介值定理保证它们之间的值也都能取到，因此 <script type="math/tex">J=f(I)</script> 是区间。严格递增保证每个值恰有一个原像，反函数也严格递增。

固定 <script type="math/tex">y_0=f(x_0)</script>，给定 <script type="math/tex">\varepsilon\gt 0</script>。若 <script type="math/tex">x_0-\varepsilon\in I</script>，则 <script type="math/tex">y_0-f(x_0-\varepsilon)\gt 0</script>。只要 <script type="math/tex">y\in J</script> 与 <script type="math/tex">y_0</script> 的距离小于这个正差，就有 <script type="math/tex">f^{-1}(y)\gt x_0-\varepsilon</script>。若该输入已经在区间左边，所有原像自然满足下界。右侧用 <script type="math/tex">x_0+\varepsilon</script> 同样处理。

把存在的正差取最小值作为 <script type="math/tex">\delta</script>，若两边都不受限则任取正数。于是 <script type="math/tex">|y-y_0|\lt \delta</script> 就保证 <script type="math/tex">|f^{-1}(y)-x_0|\lt \varepsilon</script>。严格递减时对 <script type="math/tex">-f</script> 应用同一证明，反函数也严格递减。

例如正弦在 <script type="math/tex">[-\dfrac\pi2,\dfrac\pi2]</script> 上连续严格递增，故 <script type="math/tex">\arcsin</script> 在 <script type="math/tex">[-1,1]</script> 上连续，包括两个端点。又如 <script type="math/tex">x^3</script> 的反函数 <script type="math/tex">\sqrt[3]y</script> 在零点连续，但这里没有有限导数。

### 一致连续为什么常用两列点检验

逐点连续允许半径随位置变化。一致连续则要求对每个 <script type="math/tex">\varepsilon\gt 0</script>，用同一个 <script type="math/tex">\delta\gt 0</script> 管住区间里所有相距小于 <script type="math/tex">\delta</script> 的点对。

若做不到，就有固定的 <script type="math/tex">\varepsilon_0\gt 0</script>，对每个 <script type="math/tex">n</script> 都能选出 <script type="math/tex">x_n,y_n</script>，使 <script type="math/tex">|x_n-y_n|\lt \dfrac1n</script>，但 <script type="math/tex">|f(x_n)-f(y_n)|\ge\varepsilon_0</script>。在有限闭区间上，取子列 <script type="math/tex">x_{n_j}\to c</script>，同下标的 <script type="math/tex">y_{n_j}</script> 也趋于 <script type="math/tex">c</script>。若函数连续，两列输出之差必趋于零，产生矛盾。这就证明了闭区间上的连续函数一致连续。

对照平方函数。在 <script type="math/tex">[0,2]</script> 上，<script type="math/tex">|x^2-y^2|\le4|x-y|</script>。在正半轴上取 <script type="math/tex">x_n=n</script>、<script type="math/tex">y_n=n+\dfrac1n</script>，输入越来越近，输出之差却趋于 <script type="math/tex">2</script>。如果两段函数分别一致连续，且在公共端点 <script type="math/tex">c</script> 处衔接，跨端点时可插入 <script type="math/tex">f(c)</script>，两段各用 <script type="math/tex">\dfrac\varepsilon2</script> 的误差。

### 有限开区间的两个端点

设 <script type="math/tex">a\lt b</script> 有限，<script type="math/tex">f</script> 在 <script type="math/tex">(a,b)</script> 上连续。它一致连续的充要条件是左右端点朝区间内部的极限都存在且有限。

若两个单侧极限都有限，用它们补齐端点，得到闭区间上的连续函数。刚才的结论保证可以统一选半径，限制回开区间仍成立。

反方向，若 <script type="math/tex">f</script> 一致连续，任取 <script type="math/tex">x_n\to a^+</script>，则 <script type="math/tex">f(x_n)</script> 满足柯西准则，设其极限为 <script type="math/tex">A</script>。按 <script type="math/tex">\dfrac\varepsilon2</script> 选统一半径 <script type="math/tex">\delta</script>，再固定一个 <script type="math/tex">x_N</script>，同时满足 <script type="math/tex">x_N-a\lt \dfrac\delta2</script> 与 <script type="math/tex">|f(x_N)-A|\lt \dfrac\varepsilon2</script>。当 <script type="math/tex">a\lt x\lt a+\dfrac\delta2</script> 时，<script type="math/tex">x</script> 与 <script type="math/tex">x_N</script> 的距离小于 <script type="math/tex">\delta</script>，三角不等式给出 <script type="math/tex">|f(x)-A|\lt \varepsilon</script>。这证明了完整的右极限。另一端同理。

因此 <script type="math/tex">\dfrac1x</script> 在 <script type="math/tex">(0,1)</script> 不一致连续，而 <script type="math/tex">\sqrt x</script> 虽然在零点附近导数无界，仍可连续补到闭区间上，因而一致连续。

### 进阶　用幂次估计控制所有点对

若存在 <script type="math/tex">C\ge0</script> 和 <script type="math/tex">0\lt \alpha\le1</script>，使区间内任意两点满足 <script type="math/tex">|f(x)-f(y)|\le C|x-y|^\alpha</script>，称为 <script type="math/tex">\alpha</script> 阶 Hölder 连续。<script type="math/tex">C\gt 0</script> 时可取 <script type="math/tex">\delta=(\dfrac\varepsilon C)^{\frac1\alpha}</script>，<script type="math/tex">C=0</script> 时函数为常数。<script type="math/tex">\alpha=1</script> 时称为 Lipschitz 连续。

先证幂差估计。固定 <script type="math/tex">0\lt \alpha\lt 1</script> 和 <script type="math/tex">h\gt 0</script>，令 <script type="math/tex">G(y)=(y+h)^\alpha-y^\alpha</script>。当 <script type="math/tex">y\gt 0</script>，因 <script type="math/tex">\alpha-1\lt 0</script>，有 <script type="math/tex">G^{\prime}(y)=\alpha[(y+h)^{\alpha-1}-y^{\alpha-1}]\lt 0</script>。故 <script type="math/tex">0\lt G(y)\le G(0)=h^\alpha</script>。取 <script type="math/tex">h=|x-y|</script>，将较小的输入放在前面，就得 <script type="math/tex">|x^\alpha-y^\alpha|\le|x-y|^\alpha</script>，相等输入也成立。

现在令 <script type="math/tex">f(x)=x\ln x</script>（<script type="math/tex">0\lt x\le1</script>），补 <script type="math/tex">f(0)=0</script>。取 <script type="math/tex">g_\alpha(x)=x^\alpha</script>，利用正幂压过对数，有

<script type="math/tex; mode=display">\dfrac{|f^{\prime}(x)|}{g_\alpha^{\prime}(x)}=\dfrac{x^{1-\alpha}|1+\ln x|}{\alpha}\to0.</script>

该比值在 <script type="math/tex">(0,1]</script> 上连续，且在零端有界，所以能取统一上界 <script type="math/tex">C</script>。于是 <script type="math/tex">\pm f-Cg_\alpha</script> 的导数均非正。对 <script type="math/tex">0\lt x\lt y\le1</script> 使用中值定理，得 <script type="math/tex">|f(y)-f(x)|\le C(y^\alpha-x^\alpha)\le C|y-x|^\alpha</script>。令 <script type="math/tex">x\downarrow0</script>，同一界延伸到端点。

最后检查边界 <script type="math/tex">\alpha=1</script>。从零点出发的比值 <script type="math/tex">\dfrac{|f(x)-f(0)|}x=|\ln x|</script> 无界。因此这个函数对每个 <script type="math/tex">0\lt \alpha\lt 1</script> 都满足上述估计，却没有统一的 Lipschitz 常数。

[上一篇：等价无穷小：相消与余项估计](/notes/engineering-math-limits-06/) · [下一篇：极限证明方法：误差估计、Stolz 定理与积分换元](/notes/engineering-math-limits-08/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
