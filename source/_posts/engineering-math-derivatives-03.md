---
title: 微分与误差：线性近似、弹性和相关变化率
date: 2026-12-21 10:31:00
description: 从正方形角落漏算的小块看懂微分，用导数估计误差范围，再算梯子下滑、水面上升和两船分离的瞬时速度。
categories: [工科数学分析]
tags: [导数与微分, 线性近似, 误差估计, 相关变化率]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/differential-square.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 微分、真实增量与线性近似的误差

把一块边长为 <script type="math/tex">3</script> 的正方形向上、向右各扩出 <script type="math/tex">0.1</script>。沿原来两条边的方向画延长线，新增面积分成了哪三块？只算两条长边外面的窄条，会漏掉多少？

![左图给出边长从三增到三点一的完整正方形，右图放大右上角两条窄带之间的小方块](/images/engineering-math/differential-square.webp)

左图里，右上角的橙色方块小得几乎看不到。右图放大了同一个角。两条绿色长条的长度由原边长决定，橙色小块的长和宽都由这次的步长决定。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先算两块 <script type="math/tex">3\times0.1</script> 的长条。再把步长换成 <script type="math/tex">h</script>，比较长条与角块的面积随步长如何变化。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

长条共 <script type="math/tex">0.6</script>，角块为 <script type="math/tex">0.01</script>，所以总面积增加 <script type="math/tex">0.61</script>。一般地，

<script type="math/tex; mode=display">\begin{aligned}\Delta S&=(3+h)^2-9\\&=6h+h^2.\end{aligned}</script>

微分为 <script type="math/tex">dS=6h</script>。角块面积与步长绝对值的比为 <script type="math/tex">|h|</script>，当 <script type="math/tex">h\to0</script> 时趋于零。步长缩小一半，长条面积减半，角块面积只剩四分之一。

</details>

**如果改成缩短边长呢？** 取 <script type="math/tex">h=-0.1</script>，微分给出的有符号变化量偏大还是偏小？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

区分“面积减少了多少”和“新面积减去原面积”。后者带符号。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

实际变化为 <script type="math/tex">2.9^2-9=-0.59</script>，微分为 <script type="math/tex">-0.6</script>。有符号估计仍比实际变化小 <script type="math/tex">0.01</script>。从图形看，减去两条窄带时，角落被重复减了一次，需要补回 <script type="math/tex">h^2</script>。

</details>

### 可微就是能提取一个固定的线性部分

固定基点 <script type="math/tex">x_0</script>，把自变量增量记为 <script type="math/tex">h</script>。对 <script type="math/tex">y=f(x)</script>，真实变化是

<script type="math/tex; mode=display">\Delta y=f(x_0+h)-f(x_0).</script>

若能找到与 <script type="math/tex">h</script> 无关的常数 <script type="math/tex">A</script>，使 <script type="math/tex">\Delta y=Ah+o(h)</script>，就称函数在 <script type="math/tex">x_0</script> 可微。线性映射 <script type="math/tex">h\mapsto Ah</script> 在这次步长上的取值叫作微分。

在一元情形，可微与可导等价。将上式除以非零的 <script type="math/tex">h</script>，余项的商趋于零，故差商极限就是 <script type="math/tex">A</script>。反过来，若差商趋于 <script type="math/tex">f^{\prime}(x_0)</script>，可将它写成 <script type="math/tex">f^{\prime}(x_0)+\varepsilon(h)</script>，其中 <script type="math/tex">\varepsilon(h)\to0</script>。乘回 <script type="math/tex">h</script>，便得到可微的表达式。

令 <script type="math/tex">dx=h</script>，于是

<script type="math/tex; mode=display">\begin{gathered}dy=f^{\prime}(x_0)dx,\\\Delta y-dy=o(h).\end{gathered}</script>

例如固定 <script type="math/tex">f(x)=x^2</script>、<script type="math/tex">x_0=1</script>，同一个步长可以算出三种量。

| <script type="math/tex">dx</script> | <script type="math/tex">dy</script> | <script type="math/tex">\Delta y</script> | <script type="math/tex">\Delta y-dy</script> |
| --- | --- | --- | --- |
| <script type="math/tex">0.1</script> | <script type="math/tex">0.2</script> | <script type="math/tex">0.21</script> | <script type="math/tex">0.01</script> |
| <script type="math/tex">-0.1</script> | <script type="math/tex">-0.2</script> | <script type="math/tex">-0.19</script> | <script type="math/tex">0.01</script> |

只有当 <script type="math/tex">f^{\prime}(x_0)\ne0</script> 时，才可以把 <script type="math/tex">\Delta y=dy+o(h)</script> 除以 <script type="math/tex">dy</script>，推出 <script type="math/tex">\Delta y\sim dy</script>。例如把平方函数的基点改成零，微分恒为零，实际增量却是 <script type="math/tex">h^2</script>。

### 圆面积的相对变化要除以谁

设 <script type="math/tex">S(r)=\pi r^2</script>，半径从 <script type="math/tex">r_0</script> 变到 <script type="math/tex">r_0+\Delta r</script>。展开平方可得

<script type="math/tex; mode=display">\begin{aligned}\Delta S&=2\pi r_0\Delta r+\pi(\Delta r)^2,\\dS&=2\pi r_0\Delta r.\end{aligned}</script>

若 <script type="math/tex">r_0\gt 0</script>，余项与线性部分之比为 <script type="math/tex">\dfrac{\Delta r}{2r_0}</script>，趋于零。若从零半径开始，第一项消失，只剩二次项。

**练习。** 半径从 <script type="math/tex">10</script> 增至 <script type="math/tex">10.1</script>。分别算出微分、实际增量、相对于原面积的实际变化率，以及用微分估计这次增量时的相对误差。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

原面积为 <script type="math/tex">100\pi</script>。最后一问的比较对象换成了实际增加的面积。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">\Delta r=0.1</script> 得 <script type="math/tex">dS=2\pi</script>，<script type="math/tex">\Delta S=2.01\pi</script>。相对于原面积，实际增加了 2.01%，线性预测为 2%。

若比较微分与真实增量本身，取绝对误差除以真实增量，得到

<script type="math/tex; mode=display">\dfrac{0.01\pi}{2.01\pi}=\dfrac1{201}.</script>

约为 0.498%。前两项百分数回答面积相对原来改变了多少，最后一个回答这次估算相对实际增量差了多少。

</details>

### 一阶微分形式不变，二阶多出什么

对 <script type="math/tex">y=f(u)</script>、<script type="math/tex">u=g(x)</script>，两层可导时有 <script type="math/tex">du=g^{\prime}(x)dx</script>。因此

<script type="math/tex; mode=display">\begin{aligned}dy&=f^{\prime}(u)du\\&=f^{\prime}(g(x))g^{\prime}(x)dx.\end{aligned}</script>

无论把 <script type="math/tex">u</script> 当作独立变量还是中间量，<script type="math/tex">dy=f^{\prime}(u)du</script> 这个写法都保留。四则运算也可以从导数法则乘同一个 <script type="math/tex">dx</script> 得到。

<script type="math/tex; mode=display">\begin{aligned}d(u\pm v)&=du\pm dv,\\d(uv)&=v\thinspace du+u\thinspace dv,\\d\left(\dfrac uv\right)&=\dfrac{v\thinspace du-u\thinspace dv}{v^2}.\end{aligned}</script>

最后一式要求 <script type="math/tex">v\ne0</script>。若以 <script type="math/tex">x</script> 为独立变量并固定 <script type="math/tex">dx</script>，对 <script type="math/tex">y=f(x)</script> 有 <script type="math/tex">d^2y=f^{\prime\prime}(x)(dx)^2</script>。但当 <script type="math/tex">u=g(x)</script> 时，<script type="math/tex">du</script> 本身也会随 <script type="math/tex">x</script> 变化。再次求微分要对整个乘积使用法则。

<script type="math/tex; mode=display">\begin{aligned}d^2y&=d(f^{\prime}(u)du)\\&=f^{\prime\prime}(u)(du)^2+f^{\prime}(u)d^2u.\end{aligned}</script>

除以 <script type="math/tex">(dx)^2</script> 就得到二阶链式法则。

<script type="math/tex; mode=display">\begin{gathered}\dfrac{d^2y}{dx^2}=f^{\prime\prime}(g(x))[g^{\prime}(x)]^2\\{}+f^{\prime}(g(x))g^{\prime\prime}(x).\end{gathered}</script>

**练习。** 令 <script type="math/tex">y=u^2</script>、<script type="math/tex">u=x^2</script>。若只保留第一项，二阶导数会少多少？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先合成 <script type="math/tex">x^4</script> 直接求导，再把链式法则的两项分别算一遍。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

直接求得 <script type="math/tex">12x^2</script>。第一项为 <script type="math/tex">2(2x)^2=8x^2</script>，第二项为 <script type="math/tex">2x^2\cdot2=4x^2</script>。漏掉中间变量的二阶变化，就少了 <script type="math/tex">4x^2</script>。

</details>

### 线性主部到底代哪个增量

从 <script type="math/tex">x=-1</script> 走到 <script type="math/tex">-1.1</script>。对 <script type="math/tex">u=x^2</script> 有 <script type="math/tex">\Delta u=1.21-1=0.21</script>，而 <script type="math/tex">du=2(-1)(-0.1)=0.2</script>。若 <script type="math/tex">y=f(x^2)</script> 的增量线性主部为 <script type="math/tex">0.1</script>，求 <script type="math/tex">f^{\prime}(1)</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

线性部分里的系数在原基点计算。先写 <script type="math/tex">dy=f^{\prime}(u)du</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

原来的输入为 <script type="math/tex">u=1</script>，所以 <script type="math/tex">0.2f^{\prime}(1)=0.1</script>，得到 <script type="math/tex">f^{\prime}(1)=\dfrac12</script>。若把 <script type="math/tex">0.21</script> 代入，就把平方函数的二阶余项也带入了一阶计算。

</details>

**反向练习。** 若 <script type="math/tex">f</script> 在零点可导且 <script type="math/tex">f(0)</script> 与 <script type="math/tex">f^{\prime}(0)</script> 都非零，如何选取常数 <script type="math/tex">a,b</script>，使 <script type="math/tex">af(h)+bf(2h)-f(0)=o(h)</script>？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分别写出 <script type="math/tex">f(h)</script> 和 <script type="math/tex">f(2h)</script> 的局部线性式。先让常数项消失，再处理一次项。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

记组合为 <script type="math/tex">D(h)</script>。代入展开式得到

<script type="math/tex; mode=display">\begin{aligned}D(h)&=(a+b-1)f(0)\\&\quad+(a+2b)hf^{\prime}(0)\\&\quad+o(h).\end{aligned}</script>

令 <script type="math/tex">h\to0</script> 得 <script type="math/tex">a+b=1</script>。消去常数项后再除以 <script type="math/tex">h</script>，得到 <script type="math/tex">a+2b=0</script>。解得 <script type="math/tex">a=2,b=-1</script>。代入 <script type="math/tex">f(x)=3+5x</script>，原组合恒为零，正好验证常数项和一次项都已抵消。

</details>

### 当一次项为零，怎样判断误差方向

若 <script type="math/tex">f</script> 在 <script type="math/tex">x_0</script> 有二阶导数，二阶 Peano 展开给出

<script type="math/tex; mode=display">\begin{gathered}\Delta y-dy\\=\dfrac12 f^{\prime\prime}(x_0)h^2+o(h^2),\\\dfrac{\Delta y-dy}{h^2}\to\dfrac{f^{\prime\prime}(x_0)}2.\end{gathered}</script>

当二阶系数非零时，正负号说明了切线预测在真实值的哪一边。若 <script type="math/tex">f^{\prime}(x_0)\ne0</script>，还能得到更精细的相对偏差。

<script type="math/tex; mode=display">\dfrac{\Delta y-dy}{dy}=\dfrac{f^{\prime\prime}(x_0)}{2f^{\prime}(x_0)}h+o(h).</script>

若在整段上 <script type="math/tex">f^{\prime}\gt 0</script>、<script type="math/tex">f^{\prime\prime}\gt 0</script>，向右走时，中值定理给出的中间斜率比起点斜率大，所以 <script type="math/tex">0\lt dy\lt \Delta y</script>。同时 <script type="math/tex">\dfrac{\Delta y}{dy}\to1</script>，严格的大小关系和渐近等价可以同时成立。

若 <script type="math/tex">f^{\prime}(x_0)=0</script>，分母 <script type="math/tex">dy</script> 无法使用。此时可改看 <script type="math/tex">h^2</script>。例如 <script type="math/tex">f(x)=1-\cos x</script> 在零点有 <script type="math/tex">dy=0</script>，但 <script type="math/tex">\Delta y\sim\dfrac{h^2}2</script>。若一、二阶系数都为零，只能从二阶展开推出 <script type="math/tex">\Delta y=o(h^2)</script>，还不能断言首项一定是三次项。

### 从近似值到有保证的误差区间

在基点处用切线预测函数值，

<script type="math/tex; mode=display">f(x_0+h)\approx f(x_0)+f^{\prime}(x_0)h.</script>

例如在 <script type="math/tex">1</script> 处估算立方根，<script type="math/tex">\sqrt[3]{1.021}\approx1+\dfrac{0.021}3=1.007</script>，实际值约为 <script type="math/tex">1.0069516</script>。若用三角函数近似，先把 <script type="math/tex">1^\circ</script> 化成 <script type="math/tex">\dfrac\pi{180}</script> 弧度。

设 <script type="math/tex">R</script> 为真实值减去线性预测值。若连接两点的区间上函数二阶连续可导，且 <script type="math/tex">|f^{\prime\prime}|\le M</script>，由泰勒公式，存在两点之间的 <script type="math/tex">\xi</script>，使

<script type="math/tex; mode=display">R=\dfrac{f^{\prime\prime}(\xi)}2h^2,\quad |R|\le\dfrac M2h^2.</script>

**练习。** 估算 <script type="math/tex">\sqrt{4.04}</script>，判断高估还是低估，并给出严格的误差上界。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

基点取 <script type="math/tex">4</script>。用二阶导数的符号判方向，再找它在 <script type="math/tex">[4,4.04]</script> 上的绝对值上界。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

对 <script type="math/tex">f(x)=\sqrt x</script>，有 <script type="math/tex">f(4)=2</script>、<script type="math/tex">f^{\prime}(4)=\dfrac14</script>。线性估计为 <script type="math/tex">2+\dfrac{0.04}4=2.01</script>。

由于 <script type="math/tex">f^{\prime\prime}(x)=-\dfrac1{4x^{\frac32}}\lt 0</script>，切线给出高估。区间上 <script type="math/tex">|f^{\prime\prime}|\le\dfrac1{32}</script>，故

<script type="math/tex; mode=display">\begin{aligned}|R|&\le\dfrac12\cdot\dfrac1{32}(0.04)^2\\&=0.000025.\end{aligned}</script>

结合方向可得

<script type="math/tex; mode=display">2.009975\le\sqrt{4.04}\lt 2.01.</script>

</details>

## 测量误差、弹性与相关变化率

### 测量误差如何传给结果

若测得 <script type="math/tex">x_0</script>，真实输入是 <script type="math/tex">x_0+h</script>，且 <script type="math/tex">|h|\le\delta</script>，用一阶微分估计最大绝对变化量得到 <script type="math/tex">|f^{\prime}(x_0)|\delta</script>。以测量值对应的结果为基准，当 <script type="math/tex">f(x_0)\ne0</script> 时，估计的相对变化上限为

<script type="math/tex; mode=display">\left|\dfrac{f^{\prime}(x_0)}{f(x_0)}\right|\delta.</script>

若要作出严格保证，可以在整个误差区间内找导数的上界。令

<script type="math/tex; mode=display">L=\sup_{|t-x_0|\le\delta}|f^{\prime}(t)|.</script>

当 <script type="math/tex">L</script> 有限且满足中值定理条件时，<script type="math/tex">|\Delta y|\le L\delta</script>。若还掌握二阶导数上界 <script type="math/tex">M</script>，也能把刚才的余项加回去。

<script type="math/tex; mode=display">|\Delta y|\le |f^{\prime}(x_0)|\delta+\dfrac M2\delta^2.</script>

测量误差来自输入不准，截断误差来自省去高阶项，舍入误差来自有限位数计算。提高计算精度能减轻舍入误差，却不会让原测量更准确。

### 弹性比较两个相对变化

当 <script type="math/tex">x\ne0</script> 且 <script type="math/tex">y=f(x)\ne0</script>，把 <script type="math/tex">dy=f^{\prime}(x)dx</script> 改写成

<script type="math/tex; mode=display">\dfrac{dy}y=\dfrac{xf^{\prime}(x)}{f(x)}\cdot\dfrac{dx}x.</script>

中间的系数称为弹性。对 <script type="math/tex">y=x^2</script> 且 <script type="math/tex">x\gt 0</script>，弹性为 <script type="math/tex">2</script>。输入小幅增加 1%，输出约增加 2%。若把它用于价格和需求量，要先说明是否保留符号。负弹性还包含变化方向的信息。

**练习。** 球的半径增大 1%，体积恰好增加 3% 吗？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

分别用球体积的微分和实际体积之比计算。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">V=\dfrac43\pi r^3</script> 可得 <script type="math/tex">\dfrac{dV}V=3\dfrac{dr}r</script>。令 <script type="math/tex">z=\dfrac{\Delta r}r</script>，真实相对变化为

<script type="math/tex; mode=display">\begin{aligned}\dfrac{\Delta V}V&=(1+z)^3-1\\&=3z+3z^2+z^3.\end{aligned}</script>

代入 <script type="math/tex">z=0.01</script> 得 <script type="math/tex">0.030301</script>，即 3.0301%。微分保留了前面的 3%，要保证有限误差的范围，还需估计后两项。

</details>

### 梯子下滑时，哪个数是常数

长 <script type="math/tex">5</script> 米的梯子靠墙，底端离墙 <script type="math/tex">x</script> 米，顶端离地 <script type="math/tex">y</script> 米。底端以每秒 <script type="math/tex">2</script> 米远离墙。求 <script type="math/tex">x=3,y=4</script> 时顶端的速度。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

梯长始终为 <script type="math/tex">5</script>。横、纵距离只在这个时刻等于 <script type="math/tex">3,4</script>。先对时间求导，再代入当前值。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">x^2+y^2=25</script> 得

<script type="math/tex; mode=display">2x\dfrac{dx}{dt}+2y\dfrac{dy}{dt}=0.</script>

因此

<script type="math/tex; mode=display">\begin{aligned}\dfrac{dy}{dt}&=-\dfrac xy\dfrac{dx}{dt}\\&=-\dfrac34\cdot2=-\dfrac32.\end{aligned}</script>

单位为米每秒。负号表示高度下降，下降速率为每秒 <script type="math/tex">\dfrac32</script> 米。原式求导后每项都是长度乘速度，除以长度才得到速度。

当 <script type="math/tex">y</script> 接近零，给定的底端速度会在这个理想模型里对应很大的顶端速率。分母 <script type="math/tex">y</script> 反映了梯子接近水平时的敏感性。

</details>

### 一架梯子同时求三个变化率

把梯长改为 <script type="math/tex">6</script> 米，令 <script type="math/tex">\theta</script> 为梯子与地面的夹角，<script type="math/tex">A</script> 为墙、地面与梯子围成的三角形面积。字母上方的一点表示对时间求导。当 <script type="math/tex">x=5</script>、<script type="math/tex">y=\sqrt{11}</script>、<script type="math/tex">\dot x=\dfrac15</script> 米每秒时，求 <script type="math/tex">\dot y</script>、<script type="math/tex">\dot A</script>、<script type="math/tex">\dot\theta</script>。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先用定长关系消去 <script type="math/tex">\dot y</script>。面积写成 <script type="math/tex">\dfrac{xy}2</script>，角度用 <script type="math/tex">x=6\cos\theta</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">x^2+y^2=36</script> 得 <script type="math/tex">x\dot x+y\dot y=0</script>，因此 <script type="math/tex">\dot y=-\dfrac1{\sqrt{11}}</script> 米每秒。面积的两个因子都在变，

<script type="math/tex; mode=display">\begin{aligned}\dot A&=\dfrac{y\dot x+x\dot y}2\\&=\dfrac{(y^2-x^2)\dot x}{2y}\\&=-\dfrac7{5\sqrt{11}}.\end{aligned}</script>

面积正以每秒 <script type="math/tex">\dfrac7{5\sqrt{11}}</script> 平方米的速率减小。底端向外滑时，若 <script type="math/tex">x\lt y</script>，面积反而增加。两直角边相等时，面积瞬时变化率为零。

角度方面，<script type="math/tex">\dot x=-6\sin\theta\thinspace\dot\theta=-y\dot\theta</script>，故 <script type="math/tex">\dot\theta=-\dfrac1{5\sqrt{11}}</script> 弧度每秒。

</details>

### 水位上升只需要当前截面积

倒置圆锥形容器的高度为 <script type="math/tex">H</script> 厘米，顶面半径为 <script type="math/tex">R</script> 厘米。每秒注入 <script type="math/tex">25</script> 立方厘米的水。水深 <script type="math/tex">s(t)</script> 达到容器一半时，水面上升得多快？

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

想象水面上新增了一层很薄的水。先用相似三角形求当前半径，再看每增加一厘米水深大约要多少水。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

水深为 <script type="math/tex">s</script> 时，水面半径为 <script type="math/tex">\dfrac{Rs}H</script>。薄层体积的一阶部分为当前截面积 <script type="math/tex">A(s)</script> 乘水深增量，故

<script type="math/tex; mode=display">\dfrac{dV}{dt}=A(s)\dfrac{ds}{dt}.</script>

在 <script type="math/tex">s=\dfrac H2</script> 处，半径为 <script type="math/tex">\dfrac R2</script>，面积为 <script type="math/tex">\dfrac{\pi R^2}4</script>。因此

<script type="math/tex; mode=display">\dfrac{ds}{dt}=\dfrac{25}{\frac{\pi R^2}4}=\dfrac{100}{\pi R^2}.</script>

单位为厘米每秒。流量是体积除以时间，再除以面积，恰好得到长度除以时间。

</details>

### 气球升高时，两个相等的距离哪个在变

观察者离气球起飞点的水平距离固定为 <script type="math/tex">500</script> 米。气球竖直上升，在高度恰好为 <script type="math/tex">500</script> 米时，上升速度为每分钟 <script type="math/tex">140</script> 米。求此时仰角的变化率。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

水平距离是常数，高度要写成 <script type="math/tex">h(t)</script>。拍照时两个长度相等，不代表它们一直相等。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

由 <script type="math/tex">\tan\theta=\dfrac h{500}</script>，两边对时间求导得到 <script type="math/tex">\sec^2\theta\thinspace\theta^{\prime}=\dfrac{h^{\prime}}{500}</script>。当前 <script type="math/tex">\theta=\dfrac\pi4</script>，所以

<script type="math/tex; mode=display">\theta^{\prime}=\dfrac{140}{500}\cdot\dfrac12=0.14.</script>

角度用弧度计，仰角正以每分钟 <script type="math/tex">0.14</script> 弧度的速率增大。如果一开始就把两个 <script type="math/tex">500</script> 约掉，会把观察瞬间的角度误当成常数。

</details>

### 两船的距离正在增加还是减小

甲船从乙船出发点以北 <script type="math/tex">40</script> 千米处向南航行，速度为每小时 <script type="math/tex">15</script> 千米。乙船向东航行，速度为每小时 <script type="math/tex">25</script> 千米。观测时甲已南行 <script type="math/tex">20</script> 千米，乙已东行 <script type="math/tex">15</script> 千米。求两船距离此刻的变化率。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

甲已走的路程 <script type="math/tex">s</script> 在增加，南北间距 <script type="math/tex">y=40-s</script> 却在减小。两者此刻数值相等，导数符号相反。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

取东西间距为 <script type="math/tex">x</script>，南北间距为 <script type="math/tex">y</script>。当前 <script type="math/tex">x=15</script>、<script type="math/tex">y=20</script>、<script type="math/tex">x^{\prime}=25</script>、<script type="math/tex">y^{\prime}=-15</script>。由 <script type="math/tex">D^2=x^2+y^2</script> 得 <script type="math/tex">D=25</script>，并且

<script type="math/tex; mode=display">\begin{aligned}D^{\prime}&=\dfrac{xx^{\prime}+yy^{\prime}}D\\&=\dfrac{15\cdot25-20\cdot15}{25}\\&=3.\end{aligned}</script>

两船正在分离，瞬时速率为每小时 <script type="math/tex">3</script> 千米。随着位置改变，速率也会改变，不能据此断言一小时后距离恰好增加 <script type="math/tex">3</script> 千米。

</details>

做相关变化率题时，可以先在图上给每个变化量画一支箭头，写出任意时刻都成立的等式，再对同一个时间变量求导。最后代数值，用箭头核对正负，用量纲核对结果。例如圆柱半径增大、高度减小时，体积与表面积各有自己的变化公式，不能只看其中一个量的方向。

[上一篇：求导法则：复合函数、反函数与曲线切线](/notes/engineering-math-derivatives-02/) · [下一篇：高阶导数：莱布尼茨公式、定点递推与系数提取](/notes/engineering-math-derivatives-04/) · [返回笔记导航](/notes/start-here/#engineering-math-notes)
