---
title: 映射与逻辑用语
date: 2026-12-03 11:04:00
description: 区分定义域、陪域和像集，用平方映射理解单射与满射，练习从集合关系读量词和充要条件。
categories: [工科数学分析]
tags: [中学数学之旅, 集合, 映射, 数学逻辑]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/mapping-image.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

## 从定义域到像集：映射、单射与满射

### 2.2 映射

#### 2.2.1 映射的概念

我们先观察数集之间的对应关系. 例如，<script type="math/tex">f(x)=x^2</script> 把每个实数 <script type="math/tex">x</script> 对应到 <script type="math/tex">x^2</script>；平面上的旋转变换把每个点对应到旋转后的点. 我们把这种对应关系推广到一般集合，就得到**映射**.

> **定义 2.7（映射）**　设 <script type="math/tex">A,B</script> 是两个非空集合. 如果存在法则 <script type="math/tex">f</script>，使得对每个 <script type="math/tex">x\in A</script> 都有唯一确定的 <script type="math/tex">y\in B</script> 与之对应，那么我们称 <script type="math/tex">f</script> 为从 <script type="math/tex">A</script> 到 <script type="math/tex">B</script> 的一个**映射**，并记作
>
> <script type="math/tex; mode=display">
> f\colon A\to B.
> </script>
>
> 其中 <script type="math/tex">A</script> 称为映射的**定义域**，<script type="math/tex">B</script> 称为映射的**陪域**.

这一定义包含三个要素，即定义域 <script type="math/tex">A</script>、陪域 <script type="math/tex">B</script> 和对应法则 <script type="math/tex">f</script>. 它同时对 <script type="math/tex">f</script> 提出两条要求.

- **全域性**定义域中每个元素都有像.
- **单值性**每个元素的像唯一.

若 <script type="math/tex">x\in A</script> 在 <script type="math/tex">B</script> 中对应 <script type="math/tex">y</script>，则称 <script type="math/tex">y</script> 为 <script type="math/tex">x</script> 在 <script type="math/tex">f</script> 下的**像**，记作 <script type="math/tex">y=f(x)</script>；称 <script type="math/tex">x</script> 为 <script type="math/tex">y</script> 的一个**原像**. 定义域中所有元素的像构成集合，称为 <script type="math/tex">f</script> 的**像集**或**值域**，记作 <script type="math/tex">f(A)</script>.

<script type="math/tex; mode=display">
f(A)=\lbrace f(x)\mid x\in A\rbrace .
</script>

显然 <script type="math/tex">f(A)\subseteq B</script>；陪域 <script type="math/tex">B</script> 包含所有可能的像，而像集是这些像中实际取到的部分.

![映射与像集](/images/engineering-math/mapping-image.webp)

**图 2.10**　映射图示. 定义域 <script type="math/tex">A</script> 中每个元素都有唯一箭头指向其在陪域 <script type="math/tex">B</script> 中的像. 陪域中 <script type="math/tex">b_2,b_4</script> 没有原像；<script type="math/tex">b_3</script> 有两个原像 <script type="math/tex">a_2,a_3</script>.

##### 例题 2.17

我们考察函数 <script type="math/tex">f(x)=x^2</script>. 将其视为映射，分析定义域、陪域和像集对性质的影响.

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　定义域、陪域与实际像集

**公式**

<script type="math/tex; mode=display">
f(D)=\lbrace x^2:x\in D\rbrace
</script>

**读题与分析**　固定平方这条规则，分别改变允许输入的集合 <script type="math/tex">D</script> 与声明的输出集合。用 <script type="math/tex">x,-x</script> 检查重复，用负数或非负数有没有原像检查覆盖。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　我们先说明，一个映射的性质由定义域、陪域和对应法则共同决定.

1. 取 <script type="math/tex">f_1\colon\mathbb R\to\mathbb R</script>，<script type="math/tex">f_1(x)=x^2</script>. 像集为 <script type="math/tex">f_1(\mathbb R)=[0,+\infty)</script>，是陪域的真子集.
2. 取 <script type="math/tex">f_2\colon\mathbb R\to[0,+\infty)</script>，<script type="math/tex">f_2(x)=x^2</script>. 对应法则与 <script type="math/tex">f_1</script> 相同，但陪域缩小为非负实数集. 像集 <script type="math/tex">f_2(\mathbb R)=[0,+\infty)</script> 与陪域相等.
3. 取 <script type="math/tex">f_3\colon[0,+\infty)\to[0,+\infty)</script>，<script type="math/tex">f_3(x)=x^2</script>. 定义域也被限制为非负实数. 像集仍是 <script type="math/tex">[0,+\infty)</script>.
4. 取 <script type="math/tex">f_4\colon\mathbb R\to(-\infty,-1)</script>，<script type="math/tex">f_4(x)=x^2</script>. 这个定义不合法. 因为对任意 <script type="math/tex">x\in\mathbb R</script> 都有 <script type="math/tex">x^2\ge0</script>，不属于陪域 <script type="math/tex">(-\infty,-1)</script>.

因此，同一法则配以不同的定义域或陪域，会得到不同的映射.

</details>

#### 2.2.2 特殊映射

我们按像与原像的对应关系，对映射作进一步分类.

> **定义 2.8（单射、满射、双射）**　设 <script type="math/tex">f\colon A\to B</script> 为映射.
>
> - 若对定义域中任意两个不同元素，像也互不相同，即
>
> <script type="math/tex; mode=display">
> \forall x_1,x_2\in A,\quad x_1\ne x_2\implies f(x_1)\ne f(x_2),
> </script>
>
> 则称 <script type="math/tex">f</script> 为**单射**或一对一映射.
>
> - 若陪域中每个元素都至少有一个原像，即像集等于陪域（<script type="math/tex">f(A)=B</script>），亦即
>
> <script type="math/tex; mode=display">
> \forall y\in B,\quad\exists x\in A,\quad f(x)=y,
> </script>
>
> 则称 <script type="math/tex">f</script> 为**满射**或映上映射.
>
> - 若 <script type="math/tex">f</script> 既是单射又是满射，则称 <script type="math/tex">f</script> 为**双射**或一一对应.

单射意味着不同输入对应不同输出；满射意味着陪域中的每个元素都被取到；双射则给出两个集合之间一一对应，并且是可逆的.

##### 例题 2.18

我们回到 <script type="math/tex">f(x)=x^2</script> 的例子，判断 <script type="math/tex">f_1,f_2,f_3</script> 各为何种映射.

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　单射、满射、双射

**公式**

<script type="math/tex; mode=display">
x_1^2=x_2^2\quad\Longleftrightarrow\quad x_1=x_2\ \text{或}\ x_1=-x_2
</script>

**读题与分析**　对每个映射分别问两件事：不同输入能否得到同一个值，陪域中的每个值能否由某个输入取得。前一问用正负成对的输入，后一问用 <script type="math/tex">x=\sqrt y</script> 或负值反例。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　我们逐一对照单射与满射的定义来检验 <script type="math/tex">f_1,f_2,f_3</script>.

1. <script type="math/tex">f_1\colon\mathbb R\to\mathbb R</script> 不是单射，因为 <script type="math/tex">f_1(-2)=4=f_1(2)</script> 而 <script type="math/tex">-2\ne2</script>；也不是满射，因为像集 <script type="math/tex">[0,+\infty)\ne\mathbb R</script>，例如 <script type="math/tex">-1</script> 没有原像.
2. <script type="math/tex">f_2\colon\mathbb R\to[0,+\infty)</script> 仍不是单射，但它是满射. 任意 <script type="math/tex">y\in[0,+\infty)</script> 都有原像 <script type="math/tex">\sqrt y</script> 和 <script type="math/tex">-\sqrt y</script>.
3. <script type="math/tex">f_3\colon[0,+\infty)\to[0,+\infty)</script> 是单射. 若 <script type="math/tex">f_3(x_1)=f_3(x_2)</script>，则 <script type="math/tex">x_1^2=x_2^2</script>，而 <script type="math/tex">x_1,x_2\ge0</script>，所以 <script type="math/tex">x_1=x_2</script>. 它也是满射. 任意 <script type="math/tex">y\in[0,+\infty)</script> 都有唯一原像 <script type="math/tex">\sqrt y</script>.

　因此 <script type="math/tex">f_3</script> 是双射. 平方根函数 <script type="math/tex">\sqrt x</script> 取非负实数域为定义域，正是为了保证它是双射.

</details>

## 从命题到证明：联结词、充要条件与量词

### 2.3 逻辑用语初步

我们先说明数学推理所用的语言. 推理要求精确、没有歧义，这种语言就是逻辑用语.

#### 2.3.1 命题及其真值

> **定义 2.9（命题）**　我们称能判断真假的陈述句为**命题**.

我们把一个命题的判断结果称为其**真值**，真值只有真、假两种.

例如，<script type="math/tex">3\gt 2</script> 是真命题，“所有素数都是奇数”是假命题（<script type="math/tex">2</script> 是素数且为偶数），而 <script type="math/tex">x\gt 5</script> 在 <script type="math/tex">x</script> 的值确定之前无法判断真假，不是命题. 我们称含有变量的陈述句为谓词或开命题.

#### 2.3.2 逻辑联结词与集合运算

我们可以通过逻辑联结词把简单命题组合成复合命题. 这些联结词与集合运算存在对应关系.

> **定义 2.10（基本逻辑联结词）**　设 <script type="math/tex">p,q</script> 为两个命题.
>
> - **否定**（<script type="math/tex">\neg p</script>，读作“非 <script type="math/tex">p</script>”）. <script type="math/tex">p</script> 真则 <script type="math/tex">\neg p</script> 假，<script type="math/tex">p</script> 假则 <script type="math/tex">\neg p</script> 真. 这对应集合的**补集**运算. 若 <script type="math/tex">P</script> 是使 <script type="math/tex">p</script> 为真的情形集合，则使 <script type="math/tex">\neg p</script> 为真的情形集合就是 <script type="math/tex">\complement_U P</script>.
> - **合取**（<script type="math/tex">p\land q</script>，读作 <script type="math/tex">p</script> 且 <script type="math/tex">q</script>）. 仅当 <script type="math/tex">p</script> 和 <script type="math/tex">q</script> 同时为真时，<script type="math/tex">p\land q</script> 为真. 这对应集合的**交集** <script type="math/tex">P\cap Q</script>.
> - **析取**（<script type="math/tex">p\lor q</script>，读作 <script type="math/tex">p</script> 或 <script type="math/tex">q</script>）. 仅当 <script type="math/tex">p</script> 和 <script type="math/tex">q</script> 同时为假时，<script type="math/tex">p\lor q</script> 为假. 这是包容性的或，对应集合的**并集** <script type="math/tex">P\cup Q</script>.

![逻辑联结词与集合运算](/images/engineering-math/logic-and-sets.webp)

**图 2.11**　逻辑联结词与集合运算的对应关系

#### 2.3.3 蕴含关系与充要条件

我们讨论条件命题，数学中的定理大多写成“若 <script type="math/tex">p</script> 则 <script type="math/tex">q</script>”的形式.

> **定义 2.11（蕴含命题）**　我们称形如“若 <script type="math/tex">p</script> 则 <script type="math/tex">q</script>”的命题为**蕴含命题**，并记作 <script type="math/tex">p\implies q</script>. <script type="math/tex">p</script> 称为**前提**或**条件**，<script type="math/tex">q</script> 称为**结论**. 我们规定，<script type="math/tex">p\implies q</script> 的真值如下. **仅在 <script type="math/tex">p</script> 真且 <script type="math/tex">q</script> 假时为假**，其余情况均为真.

我们在集合论中把蕴含关系对应到**子集关系**. 命题 <script type="math/tex">p\implies q</script> 为真，当且仅当使 <script type="math/tex">p</script> 为真的情形集合 <script type="math/tex">P</script> 是使 <script type="math/tex">q</script> 为真的情形集合 <script type="math/tex">Q</script> 的子集，即 <script type="math/tex">P\subseteq Q</script>.

- 若前提 <script type="math/tex">p</script> 为假，即 <script type="math/tex">x\notin P</script>，则 <script type="math/tex">x</script> 是否在 <script type="math/tex">Q</script> 中与 <script type="math/tex">P\subseteq Q</script> 的真假无关. 因此，前提为假时蕴含命题恒为真，我们称这种情况为**空虚的真**.

对蕴含命题 <script type="math/tex">p\implies q</script>，我们构造三个关联命题.

- **逆命题** <script type="math/tex">q\implies p</script>.
- **否命题** <script type="math/tex">\neg p\implies\neg q</script>.
- **逆否命题** <script type="math/tex">\neg q\implies\neg p</script>.

> **定理 2.4**　一个蕴含命题与其逆否命题**逻辑等价**，即真值相同.
>
> <script type="math/tex; mode=display">
> (p\implies q)\iff(\neg q\implies\neg p).
> </script>
>
> 逆命题与否命题也逻辑等价.

**证明**　<script type="math/tex">p\implies q</script> 仅在 <script type="math/tex">p</script> 真且 <script type="math/tex">q</script> 假时为假；其逆否命题 <script type="math/tex">\neg q\implies\neg p</script> 仅在“<script type="math/tex">\neg q</script> 真且 <script type="math/tex">\neg p</script> 假”时为假，也就是 <script type="math/tex">q</script> 假且 <script type="math/tex">p</script> 真. 两者同时为假的情形完全相同，所以真值相同，即

<script type="math/tex; mode=display">
(p\implies q)\iff(\neg q\implies\neg p).
</script>

同理，逆命题 <script type="math/tex">q\implies p</script> 仅在 <script type="math/tex">q</script> 真且 <script type="math/tex">p</script> 假时为假；否命题 <script type="math/tex">\neg p\implies\neg q</script> 仅在“<script type="math/tex">\neg p</script> 真且 <script type="math/tex">\neg q</script> 假”时为假，即 <script type="math/tex">p</script> 假且 <script type="math/tex">q</script> 真. 两者同真假，所以逆命题与否命题逻辑等价. □

这一定理是**反证法**的依据. 要证 <script type="math/tex">p\implies q</script>，我们可以改证其逆否命题，即由 <script type="math/tex">\neg q</script> 推出 <script type="math/tex">\neg p</script>.

如果 <script type="math/tex">p\implies q</script> 成立，那么我们称 <script type="math/tex">p</script> 是 <script type="math/tex">q</script> 的**充分条件**，<script type="math/tex">q</script> 是 <script type="math/tex">p</script> 的**必要条件**.

- <script type="math/tex">p</script> 成立足以保证 <script type="math/tex">q</script> 成立.
- <script type="math/tex">q</script> 成立是 <script type="math/tex">p</script> 成立的必要前提.

若 <script type="math/tex">p\implies q</script> 与 <script type="math/tex">q\implies p</script> 同时成立，记作 <script type="math/tex">p\iff q</script>，则称 <script type="math/tex">p</script> 是 <script type="math/tex">q</script> 的**充分必要条件**，也称**充要条件**. 这在集合论中对应 <script type="math/tex">P=Q</script>.

#### 2.3.4 量词及其否定

为把谓词变成命题，我们引入量词.

> **定义 2.12（量词）**
>
> - **全称量词** <script type="math/tex">\forall</script>，读作“对任意”或“所有”. 命题 <script type="math/tex">\forall x\in M,p(x)</script> 为真，当且仅当 <script type="math/tex">M</script> 中每个元素 <script type="math/tex">x</script> 都使 <script type="math/tex">p(x)</script> 成立.
> - **存在量词** <script type="math/tex">\exists</script>，读作“存在”或“有些”. 命题 <script type="math/tex">\exists x\in M,p(x)</script> 为真，当且仅当 <script type="math/tex">M</script> 中至少存在一个元素 <script type="math/tex">x_0</script> 使 <script type="math/tex">p(x_0)</script> 成立.

在证明与反驳中，我们需要对量词命题作出正确的否定.

> **定理 2.5（量词的否定）**
>
> <script type="math/tex; mode=display">
> \begin{aligned}
> \neg(\forall x\in M,\ p(x))&\iff\exists x\in M,\ \neg p(x)\\
> \neg(\exists x\in M,\ p(x))&\iff\forall x\in M,\ \neg p(x)
> \end{aligned}
> </script>

**证明**　<script type="math/tex">\forall x\in M,p(x)</script> 为假，当且仅当 <script type="math/tex">M</script> 中存在某个 <script type="math/tex">x_0</script> 使 <script type="math/tex">p(x_0)</script> 不成立，即 <script type="math/tex">\exists x\in M,\neg p(x)</script>.

<script type="math/tex">\exists x\in M,p(x)</script> 为假，当且仅当 <script type="math/tex">M</script> 中没有元素使 <script type="math/tex">p(x)</script> 成立，即每个 <script type="math/tex">x\in M</script> 都使 <script type="math/tex">p(x)</script> 不成立，也就是 <script type="math/tex">\forall x\in M,\neg p(x)</script>. □

##### 例题 2.19

我们写出命题“所有正方形的对角线都互相垂直”的否定.

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点**　全称命题的否定与量词转换

**公式**

<script type="math/tex; mode=display">
\neg(\forall x\in D,\ P(x))\quad\Longleftrightarrow\quad \exists x\in D,\ \neg P(x)
</script>

**读题与分析**　保留“正方形”这个对象范围，将“所有”换成“存在一个”，并把“互相垂直”改成“不互相垂直”。写出否定和判断它的真假是两件事。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

**解**　设 <script type="math/tex">S</script> 为正方形集合，<script type="math/tex">p(x)</script> 表示“<script type="math/tex">x</script> 的对角线互相垂直”. 原命题符号化为 <script type="math/tex">\forall x\in S,p(x)</script>.

由量词否定规则，其否定为 <script type="math/tex">\exists x\in S,\neg p(x)</script>，即“存在一个正方形，它的对角线不互相垂直”.

原命题为真，因此其否定为假.

</details>

##### 如何读证明：把每一行归入四种动作

- **展开定义**：把“收敛”“单调”写成可用的不等式。
- **代数改写**：约分、加减同一项、有理化、换元。
- **受条件约束的估计**：使用哪个条件、在什么范围内成立？
- **调用已建立结论**：哪条定理，它的前提齐不齐？

每次卡住时，不要只抄下一行；写一句“这一步想把什么变成什么”。再尝试去掉一个条件，找反例。这与 极限证明中的方法 中“拆目标、建桥、检查条件”的方法接上。

##### 先看两个具体的数

问：**4 的倍数一定是偶数吗？偶数一定是 4 的倍数吗？**

第一个问题的答案是「一定」。任取一个 4 的倍数 <script type="math/tex">n</script>，可以写成 <script type="math/tex">n=4k</script>，其中 <script type="math/tex">k</script> 是整数。因为 <script type="math/tex">4k=2(2k)</script>，而 <script type="math/tex">2k</script> 也是整数，所以 <script type="math/tex">n</script> 是偶数。第二个问题只要试 <script type="math/tex">6</script>：它是偶数，但 <script type="math/tex">4</script> 除不尽 <script type="math/tex">6</script>。一个反例就能推翻「一定」。

现在给两句话取短名字。令 <script type="math/tex">n</script> 为整数，<script type="math/tex">P</script> 表示「<script type="math/tex">n</script> 是 4 的倍数」，<script type="math/tex">Q</script> 表示「<script type="math/tex">n</script> 是偶数」。<script type="math/tex">P</script> 和 <script type="math/tex">Q</script> 各代表一整句判断。<script type="math/tex">P\Rightarrow Q</script> 读作「**如果 <script type="math/tex">P</script> 成立，那么 <script type="math/tex">Q</script> 一定成立**」。写证明时，箭头左边是你可以先使用的条件，右边是你要推出的结论。

![充分必要条件](/images/engineering-math/necessary-sufficient.webp)

图中蓝框完全落在绿框内。从蓝框找一个数，它一定也在绿框里。若从绿框出发，还可以选到蓝框外的 <script type="math/tex">6</script>，所以反方向推不出来。<script type="math/tex">3</script> 在两个框外。它一开始就没有满足 <script type="math/tex">P</script>，不能用来反驳 <script type="math/tex">P\Rightarrow Q</script>。真正的反例必须**符合左边、违背右边**。

##### 充分条件与必要条件的判别

| 想回答的问题 | 套回整数的例子 | 判断 |
|---|---|---|
| 已经知道 <script type="math/tex">P</script>，**够不够**保证 <script type="math/tex">Q</script>？ | 知道是 4 的倍数，够不够判定它是偶数？ | 够。所以 <script type="math/tex">P</script> 是 <script type="math/tex">Q</script> 的**充分条件**。 |
| 如果 <script type="math/tex">P</script> 成立，<script type="math/tex">Q</script> **能不能缺**？ | 要成为 4 的倍数，偶数这个条件能不能缺？ | 不能缺。所以 <script type="math/tex">Q</script> 是 <script type="math/tex">P</script> 的**必要条件**。 |

两行都在说同一条箭头 <script type="math/tex">P\Rightarrow Q</script>。最容易看乱的是句子里重新交换了主语。做题时先把题干翻成箭头：**「A 是 B 的充分条件」写 <script type="math/tex">A\Rightarrow B</script>；「A 是 B 的必要条件」写 <script type="math/tex">B\Rightarrow A</script>。** 如果问「A 是 B 的充要条件吗」，就把两个方向分开判，都成立才写 <script type="math/tex">A\Leftrightarrow B</script>。

在实数范围内，分别判断 <script type="math/tex">x\gt 3</script> 与 <script type="math/tex">x\gt 0</script>、<script type="math/tex">|x|\lt 2</script> 与 <script type="math/tex">-2\lt x\lt 2</script> 之间的充分、必要关系，并说明理由。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

**知识点和公式**

如果 <script type="math/tex">P\Rightarrow Q</script>，则 <script type="math/tex">P</script> 是 <script type="math/tex">Q</script> 的充分条件，<script type="math/tex">Q</script> 是 <script type="math/tex">P</script> 的必要条件。两个方向都成立时写 <script type="math/tex">P\Leftrightarrow Q</script>。

**读题与分析思路**

分别检查两个方向。若要否定反方向，可先在 <script type="math/tex">0</script> 和 <script type="math/tex">3</script> 之间选一个实数。含绝对值的不等式可从「到零的距离」读起。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开自检</summary>

<script type="math/tex">x\gt 3</script> 能保证 <script type="math/tex">x\gt 0</script>，所以它是充分条件。反过来，<script type="math/tex">x=1</script> 满足 <script type="math/tex">x\gt 0</script>，却没有满足 <script type="math/tex">x\gt 3</script>，所以它并非必要条件。

若 <script type="math/tex">|x|\lt 2</script>，<script type="math/tex">x</script> 到 <script type="math/tex">0</script> 的距离小于 <script type="math/tex">2</script>，故 <script type="math/tex">-2\lt x\lt 2</script>。若 <script type="math/tex">-2\lt x\lt 2</script>，无论 <script type="math/tex">x</script> 在 <script type="math/tex">0</script> 左边还是右边，到 <script type="math/tex">0</script> 的距离都小于 <script type="math/tex">2</script>，故 <script type="math/tex">|x|\lt 2</script>。两个方向都成立，所以是充要条件。

</details>

<details class="math-callout" data-kind="info">
<summary>已看懂箭头后再读：逆命题与逆否命题</summary>

把 <script type="math/tex">P\Rightarrow Q</script> 的箭头反过来，得到逆命题 <script type="math/tex">Q\Rightarrow P</script>。在这里，它是「偶数一定是 4 的倍数」，<script type="math/tex">6</script> 能推翻。

把左右交换，再各自取否定，得到逆否命题 <script type="math/tex">\neg Q\Rightarrow\neg P</script>。<script type="math/tex">\neg</script> 读作「不」。在这里，它是「如果一个整数不是偶数，它就不可能是 4 的倍数」。理由是，假如它是 4 的倍数，原箭头就会强迫它成为偶数，和已知矛盾。一般情形也一样：<script type="math/tex">P\Rightarrow Q</script> 与 <script type="math/tex">\neg Q\Rightarrow\neg P</script> 都只排除「<script type="math/tex">P</script> 成立、<script type="math/tex">Q</script> 不成立」这一种情况，所以等价。

两边只加否定、保留原来顺序，得到否命题 <script type="math/tex">\neg P\Rightarrow\neg Q</script>。它在这个例子里是「一个整数不是 4 的倍数，就不是偶数」，仍可用 <script type="math/tex">6</script> 推翻。至于「整条箭头不成立」，要找的是一个符合 <script type="math/tex">P</script> 却违反 <script type="math/tex">Q</script> 的反例。

</details>

##### 迁移到概念选择和存在性题

做选择题时，为每个错项找一个满足条件但结论失败的反例，并写出缺条件的正确版本。每日3.31的“存在唯一”可用 <script type="math/tex">f=g=\mathrm{id}</script> 立刻否定唯一性，再单独证明存在性；不要因为题目说“证明”就认定命题必真。

- [ ] 不看笔记写出 <script type="math/tex">a_n\to L</script> 与其否定。
- [ ] 解释 <script type="math/tex">N</script> 为什么可以依赖 <script type="math/tex">\varepsilon</script>、不能依赖尾项 <script type="math/tex">n</script>。
- [ ] 完成定义证明题中的基础题，再做蔡讲义概念选择22—33。

### 页末短注｜词、符号与小例子

#### 现在要懂

**映射 <script type="math/tex">f:A\to B</script> 怎么读。** 从 <script type="math/tex">A</script> 选输入，每一项都要得到一个在 <script type="math/tex">B</script> 里的确定输出。若 <script type="math/tex">A=\lbrace -1,0,1\rbrace </script>、<script type="math/tex">B=\lbrace 0,1,2\rbrace </script> 且 <script type="math/tex">f(x)=x^2</script>，<script type="math/tex">f(-1)=1</script>。

**陪域、像集与原像。** 上例标明的陪域是 <script type="math/tex">B</script>，实际得到的 <script type="math/tex">f(A)=\lbrace 0,1\rbrace </script> 是像集。输出 <script type="math/tex">1</script> 有两个原像 <script type="math/tex">-1,1</script>，而 <script type="math/tex">2</script> 没有原像。

**单射、满射、双射。** 单射检查同一个输出有没有两个不同输入，满射检查陪域有没有漏掉的值。例子 <script type="math/tex">x^2:\lbrace 0,1,2\rbrace \to\lbrace 0,1,4\rbrace </script> 每个输出正好配一个输入，因而是双射。

**<script type="math/tex">\forall</script>、<script type="math/tex">\exists</script> 与箭头。** “每个整数都大于 <script type="math/tex">1</script>”是 <script type="math/tex">\forall n\in\mathbb Z,\ n\gt 1</script>，否定只需举一个 <script type="math/tex">n\le1</script>，例如 <script type="math/tex">0</script>。<script type="math/tex">x=3\Rightarrow x^2=9</script> 正确，逆箭头不成立，因为 <script type="math/tex">x=-3</script> 也满足平方等于 <script type="math/tex">9</script>。

**原像可以有几个。** <script type="math/tex">f(x)=x^2</script> 在全实轴上，<script type="math/tex">-1</script> 没有原像，<script type="math/tex">0</script> 有一个，<script type="math/tex">1</script> 有两个。形式 <script type="math/tex">f^{-1}(\lbrace 1\rbrace )=\lbrace -1,1\rbrace </script> 是集合的逆像写法。若要反函数给出唯一的数，还得限制原函数的输入范围。

**必要条件的阅读顺序。** “能被 <script type="math/tex">6</script> 整除”可以推出“能被 <script type="math/tex">3</script> 整除”，所以后者是前者的必要条件。把数 <script type="math/tex">3</script> 放进去就能检验反方向为何不够。

**“每个输入恰有一个输出”分两步查。** 输入有 <script type="math/tex">1,2</script> 时，留下 <script type="math/tex">2</script> 没有配对就不满足全域性；同一个 <script type="math/tex">1</script> 同时指向 <script type="math/tex">4</script> 和 <script type="math/tex">5</script> 就不满足单值性。两个不同输入都指向 <script type="math/tex">4</script> 则仍是映射，只是它不是单射。

**<script type="math/tex">p(x)</script> 是一句等着填数字的话。** 设 <script type="math/tex">p(x)</script> 表示 <script type="math/tex">x\gt 2</script>，先填 <script type="math/tex">x=3</script>，得到真命题；填 <script type="math/tex">x=1</script>，得到假命题。<script type="math/tex">\neg p(x)</script> 是原话的否定，所以在实数范围里是 <script type="math/tex">x\le2</script>，特别要收进等号。

**<script type="math/tex">\land</script>、<script type="math/tex">\lor</script> 的“且”“或”可用同一个数检验。** 若 <script type="math/tex">p</script> 是“<script type="math/tex">x</script> 是 <script type="math/tex">2</script> 的倍数”，<script type="math/tex">q</script> 是“<script type="math/tex">x</script> 是 <script type="math/tex">3</script> 的倍数”，代 <script type="math/tex">x=6</script> 两句话都真。<script type="math/tex">p\land q</script> 为真，<script type="math/tex">p\lor q</script> 也为真。题中只有说“恰好一个成立”才排除两真。

**逆否命题、逆命题和整句的否定。** 原话是“若整数能被 <script type="math/tex">4</script> 整除，则它是偶数”。逆否是“若它不是偶数，就不能被 <script type="math/tex">4</script> 整除”，同样为真。逆命题把前后互换，<script type="math/tex">6</script> 就能推翻它。要否定整句，得举出一个能被 <script type="math/tex">4</script> 整除却不是偶数的反例。

**两次出现的量词顺序可以改变整句话。** 在 <script type="math/tex">\lbrace 1,2\rbrace </script> 中，“每个 <script type="math/tex">x</script> 都能找一个 <script type="math/tex">y=x</script>”成立，可随 <script type="math/tex">x</script> 换 <script type="math/tex">y</script>。若改成“先找一个 <script type="math/tex">y</script>，使它与每一个 <script type="math/tex">x</script> 都相等”，取 <script type="math/tex">y=1</script> 会在 <script type="math/tex">x=2</script> 失败，取 <script type="math/tex">y=2</script> 又会在 <script type="math/tex">x=1</script> 失败。

#### 后面再学

**反证法可以先看“假设错了会卡在哪”。** 若说奇数 <script type="math/tex">3</script> 是 <script type="math/tex">2</script> 的倍数，就得有整数 <script type="math/tex">k</script> 满足 <script type="math/tex">3=2k</script>，却只能解出 <script type="math/tex">k=\dfrac32</script>。这个矛盾排除了原假设。正式写证明时，再仔细区分“改证逆否”和“假设结论不成立”两种写法。

[下一篇](/notes/engineering-math-journey-02-05/)
