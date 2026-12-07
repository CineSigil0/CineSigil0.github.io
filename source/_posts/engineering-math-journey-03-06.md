---
title: 分段函数
date: 2026-12-06 10:31:00
description: 检查分段点的连续与可导，利用绝对值的距离意义解题，并用换元和方程组反求解析式。
categories: [工科数学分析]
tags: [中学数学之旅, 分段函数, 绝对值, 函数方程]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/piecewise-continuity.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 分段规则、拼接条件与整体性质

### 确定采用哪一段

每条分段规则管一组输入。这些输入合在一起构成定义域。若两条规则在某点重叠，它们在该点必须给出同一输出。先把端点归给正确的段，再代入算式。阶梯票价就是一个例子，每个里程区间对应一个价位，起止点要按实际规则取舍。

![公交票价随乘坐距离落入不同的阶梯](/images/engineering-math/step-fare.webp)

### 在分界处分别检查值、极限和斜率

在内部分界点 <script type="math/tex">c</script> 上连续，要求左极限、右极限和 <script type="math/tex">f(c)</script> 都存在且相等。图上的空心点表示该段没有取到对应端点。即使两侧趋向同一个值，只要实心点标在其他位置，函数在这里仍不连续。

![分段点的左右极限与实心点决定连续性](/images/engineering-math/piecewise-continuity.webp)

可导还要检查差商的左右极限。两个斜率必须相等，而且为有限值。比如 <script type="math/tex">|x|</script> 在 <script type="math/tex">0</script> 处连续，左导数为 <script type="math/tex">-1</script>，右导数为 <script type="math/tex">1</script>，所以在零点不可导。

![连续的拼接既可能光滑，也可能有尖点](/images/engineering-math/piecewise-corner.webp)

<details class="math-callout" data-kind="hint">
<summary>提示：先解连续条件，再检查差商</summary>

左段为 <script type="math/tex">x^2</script>，适用 <script type="math/tex">x\lt1</script>。右段为 <script type="math/tex">ax+b</script>，适用 <script type="math/tex">x\ge1</script>。先比较两侧在 <script type="math/tex">1</script> 处交换规则时的值，再比较两侧斜率。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开拼接练习</summary>

左侧趋向 <script type="math/tex">1</script>，右段在分界处的值为 <script type="math/tex">a+b</script>，所以连续要求 <script type="math/tex">a+b=1</script>。满足连续条件后，左导数为 <script type="math/tex">2</script>、右导数为 <script type="math/tex">a</script>，可导要求 <script type="math/tex">a=2</script>，于是 <script type="math/tex">b=-1</script>。这两个参数同时满足连续条件和左右导数相等。

</details>

### 整体的值域、根数和单调性

值域是每段实际值域的并集。求方程 <script type="math/tex">f(x)=k</script> 时，在各段分别求解再筛回各自的输入范围，分界点最多计一次。找最值时要收集各段的临界点、可取端点和可能发生跳跃的分界点。若某段外端点不属于定义域，只能记录相应极限，不能把它当成已取到的最值。

各段递增只解决了同一段内的比较。要合并成整个定义域上的递增关系，还要验证任给前段输入和后段输入，前段输出小于后段输出。例如令 <script type="math/tex">f(x)=x+2</script> 当 <script type="math/tex">x\lt0</script>，令 <script type="math/tex">f(x)=x</script> 当 <script type="math/tex">x\ge0</script>。两段各自递增，但 <script type="math/tex">f(-1)=1\gt f(0)=0</script>。

![各段递增而拼接处向下跳，整体失去单调性](/images/engineering-math/piecewise-monotonicity.webp)

## 绝对值、距离模型与解析式反求

### 按零点切开数轴

绝对值 <script type="math/tex">|x|</script> 讲的是 <script type="math/tex">x</script> 到零的距离。对于 <script type="math/tex">|g(x)|</script>，先找 <script type="math/tex">g(x)=0</script> 的位置，再在两侧按 <script type="math/tex">g(x)</script> 的正负决定用 <script type="math/tex">g(x)</script> 还是 <script type="math/tex">-g(x)</script>。

![绝对值函数在原点换斜率](/images/engineering-math/absolute-v.webp)

从距离观点可得 <script type="math/tex">|u+v|\le |u|+|v|</script>，实数中同号或有一个为零时取等号。由 <script type="math/tex">|u|\le |u-v|+|v|</script> 和交换 <script type="math/tex">u,v</script> 得 <script type="math/tex">\thinspace \bigl||u|-|v|\bigr|\le|u-v|</script>。这两条关系可用来夹住绝对值表达式，避免不必要的逐段展开。

![从原点和两段位移理解三角不等式](/images/engineering-math/absolute-triangle.webp)

设 <script type="math/tex">a\le b</script>。<script type="math/tex">|x-a|+|x-b|</script> 在 <script type="math/tex">x\in[a,b]</script> 时为常数 <script type="math/tex">b-a</script>。走到区间外就会沿数轴多走一段再折返，距离和因此变大。两点距离差仍可按 <script type="math/tex">a,b</script> 分三段。<script type="math/tex">x</script> 位于两点之间时，带符号的差 <script type="math/tex">|x-a|-|x-b|=2x-a-b</script>。

![两定点之间的任意点都使距离和达到最小值](/images/engineering-math/distance-sum.webp)

![带符号的距离差在两点外恒定、两点之间线性变化](/images/engineering-math/distance-difference.webp)

<details class="math-callout" data-kind="hint">
<summary>提示：解距离和方程时也要保留整段解</summary>

对 <script type="math/tex">|x-1|+|x-4|=3</script>，先比较右边的 <script type="math/tex">3</script> 和两个定点之间的距离。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开距离和解答</summary>

两定点相距 <script type="math/tex">3</script>，距离和的最小值正是 <script type="math/tex">3</script>。在 <script type="math/tex">[1,4]</script> 上，距离和为 <script type="math/tex">(x-1)+(4-x)=3</script>。在区间外，它严格大于 <script type="math/tex">3</script>。所以所有 <script type="math/tex">x\in[1,4]</script> 都是解。

</details>

### 由已知条件求整个解析式

| 可用信息 | 先做的操作 |
| --- | --- |
| 函数类型已知 | 设出带参数的式子，用点值或对称条件列方程 |
| 已知奇偶、周期或对称关系 | 把未知输入送到已知区段，同时保留正负号或平移量 |
| 已知 <script type="math/tex">f(g(x))</script> | 先令 <script type="math/tex">t=g(x)</script>，求出实际的 <script type="math/tex">t</script> 范围，再将右边改写成 <script type="math/tex">t</script> 的式子 |
| 关系式同时有 <script type="math/tex">f(x)</script> 和 <script type="math/tex">f(-x)</script> | 将 <script type="math/tex">x</script> 换成 <script type="math/tex">-x</script>，得到第二条方程并消元 |
| 关系式给出 <script type="math/tex">f(x+1)</script> 与 <script type="math/tex">f(x)</script> | 用初值进行递推，说明递推实际覆盖哪些输入 |

<details class="math-callout" data-kind="hint">
<summary>提示：换元和递推都要说明能覆盖哪些输入</summary>

若 <script type="math/tex">f(x^2)=x^4+1</script> 对所有实数 <script type="math/tex">x</script> 成立，只能确定非负输入上的 <script type="math/tex">f</script>。若给出步长为一的递推，单个初值也只会确定它所在的整数平移轨道。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开换元与联立练习</summary>

令 <script type="math/tex">t=x^2</script>，则 <script type="math/tex">t\ge0</script> 且 <script type="math/tex">x^4=t^2</script>，因此 <script type="math/tex">f(t)=t^2+1</script> 对所有 <script type="math/tex">t\ge0</script> 成立。负输入没有被这条等式约束。

若对每个实数 <script type="math/tex">x</script> 都有 <script type="math/tex">f(x)+2f(-x)=3x+1</script>，把 <script type="math/tex">x</script> 换成 <script type="math/tex">-x</script> 得到 <script type="math/tex">2f(x)+f(-x)=-3x+1</script>。将第二式乘以 2 再减去第一式，消去反向输入项，可得 <script type="math/tex">f(x)=\dfrac13-3x</script>。最后代回原关系，确认等式对全部输入成立。

若 <script type="math/tex">f(x+1)-f(x)=2</script> 对所有实数成立，令 <script type="math/tex">p(x)=f(x)-2x</script>，得到 <script type="math/tex">p(x+1)=p(x)</script>。所以全部解为 <script type="math/tex">f(x)=2x+p(x)</script>，其中 <script type="math/tex">p</script> 以 <script type="math/tex">1</script> 为周期或为常数。一个点值只能固定 <script type="math/tex">p</script> 在相应轨道上的值。

</details>

[上一篇：对数函数](/notes/engineering-math-journey-03-05/) · [下一篇：函数值域的求解](/notes/engineering-math-journey-03-07/)
