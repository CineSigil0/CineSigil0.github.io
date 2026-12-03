---
title: 集合的数系与运算
date: 2026-12-03 09:02:00
description: 从运算封闭性理解数系扩张，用上确界和戴德金分割区分有理数与实数，再练习判定子集。
categories: [工科数学分析]
tags: [中学数学之旅, 集合, 实数]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/rational-cut.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

本篇用两个问题连接数系和集合关系。计算结果是否还属于原数集？一个集合的每个元素是否也属于另一个集合？

## 数系扩张与实数完备性

### 从自然数到实数

本文约定 <script type="math/tex">\mathbb N=\lbrace 0,1,2,\ldots\rbrace </script>，<script type="math/tex">\mathbb N^*</script> 表示从 1 开始的正整数集。如果两个元素在某个集合里，做指定运算得到的结果也总在里面，就称这个集合对该运算封闭。

| 数集 | 它解决的问题 | 可以验证的例子 |
| --- | --- | --- |
| 自然数 <script type="math/tex">\mathbb N</script> | 用于计数，加法、乘法后仍为自然数 | <script type="math/tex">8-11=-3\notin\mathbb N</script> |
| 整数 <script type="math/tex">\mathbb Z</script> | 让加、减、乘的结果仍为整数 | <script type="math/tex">\dfrac{5}{2}\notin\mathbb Z</script> |
| 有理数 <script type="math/tex">\mathbb Q</script> | 允许除以非零数并保留结果 | <script type="math/tex">\dfrac{5}{2}\in\mathbb Q</script> |
| 实数 <script type="math/tex">\mathbb R</script> | 补上数轴中有理数逼近却无法取到的位置 | <script type="math/tex">\sqrt2\in\mathbb R</script>，且 <script type="math/tex">\sqrt2\notin\mathbb Q</script> |

<script type="math/tex; mode=display">
\mathbb N\subsetneq\mathbb Z\subsetneq\mathbb Q\subsetneq\mathbb R.
</script>

两个不同有理数之间可以取它们的平均数，仍然是有理数。这说明有理数稠密。实数的完备性关心另一个问题，即一个非空、有上界的实数集合是否拥有实数上确界。

### 上界、最大值和上确界

如果每个 <script type="math/tex">x\in S</script> 都满足 <script type="math/tex">x\le M</script>，那么 <script type="math/tex">M</script> 是 <script type="math/tex">S</script> 的一个上界。所有上界中最小的一个叫上确界，记为 <script type="math/tex">\sup S</script>。最大值还要求这个上界本身属于 <script type="math/tex">S</script>。

以 <script type="math/tex">S=[0,1)</script> 为例。<script type="math/tex">1</script> 是上界。设 <script type="math/tex">M\lt1</script>，则 <script type="math/tex">s=\dfrac{\max\lbrace 0,M\rbrace +1}{2}</script> 满足 <script type="math/tex">s\in S</script> 且 <script type="math/tex">s\gt M</script>，所以 <script type="math/tex">M</script> 无法作为上界。因此 <script type="math/tex">\sup S=1</script>。由于 <script type="math/tex">1\notin S</script>，这个集合没有最大值。

判断候选上确界 <script type="math/tex">\alpha</script> 时，可以分两步：

1. 证明所有 <script type="math/tex">x\in S</script> 都满足 <script type="math/tex">x\le\alpha</script>。
2. 对每个 <script type="math/tex">\varepsilon\gt0</script>，找一个成员满足 <script type="math/tex">\alpha-\varepsilon\lt x\le\alpha</script>，从而排除更小的上界。

### 用有理数分割定位一个边界

把有理数分到 <script type="math/tex">\sqrt2</script> 两侧。只用有理数的条件就能描述左边这一组：

<script type="math/tex; mode=display">
\begin{aligned}
L &= \{x\in\mathbb Q\mid x\lt0\text{ 或 }x^2\lt2\},\\
R &= \{x\in\mathbb Q\mid x\gt0\text{ 且 }x^2\gt2\}.
\end{aligned}
</script>

先收进所有负数。对非负有理数，平方后和 <script type="math/tex">2</script> 比较即可。右侧集合 <script type="math/tex">R</script> 由余下的有理数组成。<script type="math/tex">1.41</script> 在左，<script type="math/tex">1.42</script> 在右，两边都能用更细的小数继续逼近同一边界。

![有理数分割的边界示意图](/images/engineering-math/rational-cut.webp)

在 <script type="math/tex">\mathbb R</script> 中，<script type="math/tex">L</script> 的上确界是 <script type="math/tex">\sqrt2</script>。在 <script type="math/tex">\mathbb Q</script> 中，任意有理上界都严格大于 <script type="math/tex">\sqrt2</script>，还可以在两者之间取另一个更小的有理上界，因此 <script type="math/tex">L</script> 在 <script type="math/tex">\mathbb Q</script> 中没有上确界。这里同一组元素有无上确界，取决于允许从哪个数系中选上界。

<details class="math-callout" data-kind="solution">
<summary>为什么根号 2 不属于有理数？</summary>

若 <script type="math/tex">\sqrt2=\dfrac{p}{q}</script> 是最简分数，其中 <script type="math/tex">p,q</script> 为正整数，则 <script type="math/tex">p^2=2q^2</script>。因此 <script type="math/tex">p^2</script> 为偶数，<script type="math/tex">p</script> 也为偶数。把 <script type="math/tex">p=2k</script> 代回得到 <script type="math/tex">q^2=2k^2</script>，所以 <script type="math/tex">q</script> 也为偶数。这与分数已约为最简矛盾。

</details>

## 集合包含关系与综合练习

### 判断包含关系

<script type="math/tex; mode=display">
A\subseteq B
\iff
\forall x\, (x\in A\implies x\in B).
</script>

用这条定义检验三个常见情况：

- <script type="math/tex">\lbrace 2\rbrace \subseteq\lbrace 1,2\rbrace </script> 成立，因为左边唯一的元素 <script type="math/tex">2</script> 在右边。
- <script type="math/tex">A=B</script> 可以通过分别证明 <script type="math/tex">A\subseteq B</script> 和 <script type="math/tex">B\subseteq A</script> 得到。
- <script type="math/tex">\varnothing\subseteq A</script> 对任何 <script type="math/tex">A</script> 成立，因为无法找到属于空集、却不属于 <script type="math/tex">A</script> 的反例。

真子集 <script type="math/tex">A\subsetneq B</script> 还需要在 <script type="math/tex">B</script> 中找出一个不属于 <script type="math/tex">A</script> 的元素。例如 <script type="math/tex">[1,3]\subsetneq[1,4]</script>，右边的 <script type="math/tex">4</script> 就是见证。

### 自测：边界会不会被取到？

设 <script type="math/tex">S=\lbrace 2-\dfrac{1}{n}\mid n\in\mathbb N,\ n\ge1\rbrace </script>。求 <script type="math/tex">\sup S</script>，再判断集合有没有最大值。

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先观察 <script type="math/tex">\dfrac{1}{n}</script> 为正。然后给定任意 <script type="math/tex">\varepsilon\gt0</script>，尝试选择一个使 <script type="math/tex">\dfrac{1}{n}\lt\varepsilon</script> 的整数 <script type="math/tex">n</script>。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

每一项都严格小于 <script type="math/tex">2</script>。任取 <script type="math/tex">\varepsilon\gt0</script>，可选整数 <script type="math/tex">n\gt\max\lbrace 1,\dfrac{1}{\varepsilon}\rbrace </script>，此时 <script type="math/tex">2-\dfrac{1}{n}\gt2-\varepsilon</script>。所以 <script type="math/tex">\sup S=2</script>。集合没有一项等于 <script type="math/tex">2</script>，因此没有最大值。

</details>

[上一篇：集合的概念与表示](/notes/engineering-math-journey-02-01/) · [下一篇：集合运算与有限集计数](/notes/engineering-math-journey-02-03/)
