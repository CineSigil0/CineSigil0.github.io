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

### 定义域、陪域与像集

映射 <script type="math/tex">f:A\to B</script> 对 <script type="math/tex">A</script> 中每个 <script type="math/tex">x</script> 指定 <script type="math/tex">B</script> 中唯一一个值 <script type="math/tex">f(x)</script>。<script type="math/tex">A</script> 是定义域，<script type="math/tex">B</script> 是陪域，而实际产生的所有输出构成像集。

<script type="math/tex; mode=display">
f(A)=\{f(x)\mid x\in A\}\subseteq B.
</script>

检查箭头图时，先逐个看左边的点。每个点都必须恰有一条出边。几个不同输入可以落到同一个输出，陪域中的某些点也可以始终接不到箭头。

![定义域映到陪域，实际到达的元素组成像集](/images/engineering-math/mapping-image.webp)

### 三种映射怎样逐项检查

| 性质 | 检查方法 |
| --- | --- |
| 单射 | 若 <script type="math/tex">f(x_1)=f(x_2)</script>，必有 <script type="math/tex">x_1=x_2</script> |
| 满射 | 对每个 <script type="math/tex">y\in B</script>，都存在 <script type="math/tex">x\in A</script> 使 <script type="math/tex">f(x)=y</script> |
| 双射 | 同时满足单射和满射，每个 <script type="math/tex">y\in B</script> 恰有一个原像 |

**练习 2.17–2.18。** 比较同一条平方规则 <script type="math/tex">x\mapsto x^2</script> 在三种定义域、陪域设置下的性质。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先找 <script type="math/tex">-1</script> 与 <script type="math/tex">1</script> 是否都允许作为输入。要检查满射，再问负数是否属于陪域，并尝试给非负输出 <script type="math/tex">y</script> 选择 <script type="math/tex">x=\sqrt y</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

| 映射 | 像集 | 性质及理由 |
| --- | --- | --- |
| <script type="math/tex">f_1:\mathbb R\to\mathbb R</script> | <script type="math/tex">[0,+\infty)</script> | <script type="math/tex">-1</script> 与 <script type="math/tex">1</script> 都映到 <script type="math/tex">1</script>，且没有负数输出 |
| <script type="math/tex">f_2:\mathbb R\to[0,+\infty)</script> | <script type="math/tex">[0,+\infty)</script> | 每个陪域成员都能取到，仍有不同输入映到同一值，所以是满射 |
| <script type="math/tex">f_3:[0,+\infty)\to[0,+\infty)</script> | <script type="math/tex">[0,+\infty)</script> | 每个输出有且只有一个非负平方根，所以是双射 |

如果写成 <script type="math/tex">f_4:\mathbb R\to(-\infty,-1)</script>，平方后的值永远非负，无法落入指定的陪域，这条定义没有给出有效的映射。

同一条规则能否成为双射，要结合定下来的定义域和陪域判断。对第三个映射，逆映射可以写成 <script type="math/tex">f_3^{-1}(y)=\sqrt y</script>。

</details>

## 从命题到证明：联结词、充要条件与量词

### 逻辑联结词和集合区域

命题有确定的真值。谓词 <script type="math/tex">P(x)</script> 在选定论域并给 <script type="math/tex">x</script> 赋值后，才能判断该实例是否成立。对共同论域 <script type="math/tex">U</script>，令 <script type="math/tex">A</script>、<script type="math/tex">B</script> 分别为使 <script type="math/tex">P(x)</script>、<script type="math/tex">Q(x)</script> 成立的点组成的集合。

| 逻辑表达 | 对应集合 | 判断条件 |
| --- | --- | --- |
| <script type="math/tex">P\land Q</script> | <script type="math/tex">A\cap B</script> | 两个都真 |
| <script type="math/tex">P\lor Q</script> | <script type="math/tex">A\cup B</script> | 至少一个真，也允许两个都真 |
| <script type="math/tex">\neg P</script> | <script type="math/tex">\complement_U A</script> | <script type="math/tex">P</script> 为假 |

![逻辑联结词与交集、并集、补集的对应](/images/engineering-math/logic-and-sets.webp)

### 充分条件、必要条件与逆否命题

<script type="math/tex">P\implies Q</script> 表示每当 <script type="math/tex">P</script> 成立，<script type="math/tex">Q</script> 就成立。此时 <script type="math/tex">P</script> 是 <script type="math/tex">Q</script> 的充分条件，<script type="math/tex">Q</script> 是 <script type="math/tex">P</script> 的必要条件。对应到上面的解集，它等价于 <script type="math/tex">A\subseteq B</script>；若两个方向都成立，就有 <script type="math/tex">P\iff Q</script> 和 <script type="math/tex">A=B</script>。

以实数为论域，<script type="math/tex">x=2\implies x^2=4</script>。反方向的反例是 <script type="math/tex">x=-2</script>。若改成 <script type="math/tex">x\in\lbrace -2,2\rbrace </script>，两个方向同时成立。

![从条件箭头判断充分、必要和充要](/images/engineering-math/necessary-sufficient.webp)

<details class="math-callout" data-kind="hint">
<summary>提示：怎样写出逆否命题</summary>

先确认原来的起点与终点，再把箭头换向并同时否定两端。只把箭头掉转得到的是逆命题。

</details>

<details class="math-callout" data-kind="solution">
<summary>核对四个命题</summary>

| 命题 | 写法 |
| --- | --- |
| 原命题 | <script type="math/tex">P\implies Q</script> |
| 逆命题 | <script type="math/tex">Q\implies P</script> |
| 否命题 | <script type="math/tex">\neg P\implies\neg Q</script> |
| 逆否命题 | <script type="math/tex">\neg Q\implies\neg P</script> |

原命题与逆否命题等价。要否定蕴含本身，必须给出 <script type="math/tex">P</script> 真且 <script type="math/tex">Q</script> 假的反例，条件写作 <script type="math/tex">P\land\neg Q</script>。

</details>

### 全称、存在与否定

全称量词 <script type="math/tex">\forall</script> 要覆盖论域中的每个成员，存在量词 <script type="math/tex">\exists</script> 只需要一个见证。否定时保留论域，互换量词并否定量词所管的谓词。

<script type="math/tex; mode=display">
\begin{aligned}
\neg(\forall x\in U,\ P(x))
 &\iff \exists x\in U,\ \neg P(x),\\
\neg(\exists x\in U,\ P(x))
 &\iff \forall x\in U,\ \neg P(x).
\end{aligned}
</script>

**练习 2.19。** 写出「所有正方形的对角线都互相垂直」的否定，再判断这个否定命题的真值。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

论域仍是正方形。否定「每个」只需要声称有一个反例。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

否定是「存在一个正方形，它的两条对角线不互相垂直」。平面欧氏几何中的任何正方形都没有这种反例，所以否定命题为假。写证明时先标出论域，再看目标是给出见证、证明每个实例，还是证明一个蕴含方向。

</details>

[上一篇：集合运算与有限集计数](/notes/engineering-math-journey-02-03/) · [下一篇：势与对角线法](/notes/engineering-math-journey-02-05/)
