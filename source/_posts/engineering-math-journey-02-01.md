---
title: 集合的概念与表示
date: 2026-12-03 09:01:00
description: 用韦恩图、区间和两个例题学会读集合条件、检查端点，并区分参数与元素。
categories: [工科数学分析]
tags: [中学数学之旅, 集合]
series: 工科数学分析
mathjax: true
cover: /images/engineering-math/venn-three-sets.webp
---

<link rel="stylesheet" href="/css/engineering-math.css?v=1">

假设三个班都能报名同一项活动，怎样统计至少报名了一项活动的学生？先给每项活动列出一个名单，再把每个学生只计一次。集合正是记下这些名单的方式。韦恩图的圆内表示成员，重叠区域表示同时属于多个集合。

![三个集合及其重叠区域](/images/engineering-math/venn-three-sets.webp)

## 集合的成员与表示方法

### 怎样判断一个对象在集合里

对候选对象逐个判断。写 <script type="math/tex">x\in A</script> 表示 <script type="math/tex">x</script> 属于 <script type="math/tex">A</script>，写 <script type="math/tex">x\notin A</script> 表示它在外面。例如 <script type="math/tex">A=\lbrace 2,4,6\rbrace </script>，那么 <script type="math/tex">4\in A</script> 且 <script type="math/tex">5\notin A</script>。集合只记录成员，顺序和重复出现的次数不改变结果。

<script type="math/tex; mode=display">
\{6,2,4,2\}=\{2,4,6\}.
</script>

空集 <script type="math/tex">\varnothing</script> 没有元素。<script type="math/tex">\lbrace 0\rbrace </script> 有一个元素，即数 <script type="math/tex">0</script>。<script type="math/tex">\lbrace \varnothing\rbrace </script> 也有一个元素，这次元素本身是空集。

### 列举法、描述法和区间

| 表示法 | 例子 | 读法 |
| --- | --- | --- |
| 列举法 | <script type="math/tex">\lbrace 2,4,6,8\rbrace </script> | 直接写出四个成员 |
| 描述法 | <script type="math/tex">\lbrace x\mid x\in\mathbb Z,\ 1\le x\le 4\rbrace </script> | 收集 1 到 4 的整数 |
| 区间 | <script type="math/tex">(-1,2]</script> | 收集 <script type="math/tex">-1\lt x\le 2</script> 的实数 |

读描述法时，先看竖线左边，确认收集的是谁，再读右边的全部条件。判断区间端点可直接代入。<script type="math/tex">2\in(-1,2]</script>，而 <script type="math/tex">-1\notin(-1,2]</script>。

## 用集合条件求解与检验

### 例题一：从分母筛选正整数

写出集合 <script type="math/tex">A</script> 的全部元素。这里 <script type="math/tex">\mathbb N^*=\lbrace 1,2,3,\ldots\rbrace</script> 表示正整数集。

<script type="math/tex; mode=display">
A=\left\{d\;\middle|\;
d=\frac{6}{5-a}\in\mathbb N^*,\ a\in\mathbb Z
\right\}.
</script>

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

令 <script type="math/tex">d=\dfrac{6}{5-a}</script>。从 <script type="math/tex">d</script> 的正负判断分母的正负，再用整除条件缩小范围。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

因为 <script type="math/tex">d</script> 为正，<script type="math/tex">5-a</script> 必须为正。又因为 <script type="math/tex">d</script> 是整数，<script type="math/tex">5-a</script> 必须整除 <script type="math/tex">6</script>。分母可取 <script type="math/tex">1,2,3,6</script>，且每个分母 <script type="math/tex">m</script> 都对应整数 <script type="math/tex">a=5-m</script>。把这些分母代回去得到

<script type="math/tex; mode=display">
A=\{1,2,3,6\}.
</script>

这里要列的是商 <script type="math/tex">d</script>。参数 <script type="math/tex">a</script> 用来生成候选值。

</details>

### 例题二：先求值域，再挑整数

已知 <script type="math/tex">y=x^2</script> 且 <script type="math/tex">-1\lt x\lt 2</script>。如果只收集整数 <script type="math/tex">y</script>，能得到哪些值？

<script type="math/tex; mode=display">
S=\{y\mid y=x^2,\ -1\lt x\lt 2,\ y\in\mathbb Z\}.
</script>

![抛物线在受限定义域上的图像](/images/engineering-math/restricted-parabola.webp)

<details class="math-callout" data-kind="hint">
<summary>提示</summary>

先从图上找到最低点，再检查右端点对应的函数值能不能取到。

</details>

<details class="math-callout" data-kind="solution">
<summary>展开解答</summary>

<script type="math/tex">x=0</script> 在定义域内，所以 <script type="math/tex">y=0</script> 能取到。又因为 <script type="math/tex">|x|\lt2</script>，所以 <script type="math/tex">y\lt4</script>。任取 <script type="math/tex">y\in[0,4)</script>，选择 <script type="math/tex">x=\sqrt y</script>，便有 <script type="math/tex">0\le x\lt2</script>，所以区间内每个 <script type="math/tex">y</script> 都能取到。

<script type="math/tex; mode=display">
S=[0,4)\cap\mathbb Z=\{0,1,2,3\}.
</script>

</details>

### 自测

把 <script type="math/tex">\lbrace x\in\mathbb Z\mid -2\lt x\le 2\rbrace </script> 写成列举式，再用一句话解释为什么 <script type="math/tex">-2</script> 不在集合里。

<details class="math-callout" data-kind="solution">
<summary>查看答案</summary>

集合为 <script type="math/tex">\lbrace -1,0,1,2\rbrace </script>。左端条件是严格不等式 <script type="math/tex">-2\lt x</script>，代入 <script type="math/tex">x=-2</script> 时不成立。

</details>

[下一篇：集合的数系与运算](/notes/engineering-math-journey-02-02/)
