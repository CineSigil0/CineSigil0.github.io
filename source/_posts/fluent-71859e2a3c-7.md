---
title: 第 2 章 序列 · 7/15
date: '2026-11-29 08:19:00'
description: Python 学习笔记，第 2 章 序列。
cover: /images/covers/fluent-71859e2a3c-7.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 26f341df50d48c2a
obsidian_day: '2026-11-29'
obsidian_order: 20
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>晃晃斑（第三世代）</li></ol></nav>

```python
def evaluate(exp: Expression, env: Environment) -> Any:
    "在给定环境中对表达式求值。"
    if isinstance(exp, Symbol):      # 变量引用
        return env[exp]
    # ……省略若干行
    elif exp[0] == 'quote':          # (quote exp)
        (_, x) = exp
        return x
    elif exp[0] == 'if':             # (if test conseq alt)
        (_, test, consequence, alternative) = exp
        if evaluate(test, env):
            return evaluate(consequence, env)
        else:
            return evaluate(alternative, env)
    elif exp[0] == 'lambda':         # (lambda (parm…) body…)
        (_, parms, *body) = exp
        return Procedure(parms, body, env)
    elif exp[0] == 'define':
        (_, name, value_exp) = exp
        env[name] = evaluate(value_exp, env)
    # ……再省略若干行
```

每个 `elif` 分支都先检查列表的第一项，再解包整个列表，并用 `_` 忽略刚检查过的那一项。Norvig 大量使用解包，可见他喜欢模式匹配。他最初用 Python 2 写这个解释器。Norvig 后来发布的版本也能在各个 Python 3 版本上运行。这里展示的是改编节选，还附有类型标注。

从 Python 3.10 起，可以用 `match/case` 重构 `evaluate`，如示例 2-12 所示。


<aside class="fluent-callout" data-kind="tip"><strong>运行两个求值器片段</strong>

示例 2-11 和 2-12 都有省略标记，用来对照分支结构。要输入完整的 Scheme 表达式，使用<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0e5cc75362-3/#%E8%A1%A5%E9%BD%90%E8%A7%A3%E6%9E%90%E5%99%A8%E4%BB%A5%E8%BF%90%E8%A1%8C%E6%A1%88%E4%BE%8B">第 18 章的完整案例</a>。这里的精简求值器用 Python 的真值规则判断 `if`，属于教学子集。例如 Python 将 `0` 视为假，Scheme 则把 `0` 视为真。

</aside>


**示例 2-12 · 用 `match/case` 做模式匹配（需要 Python 3.10 或更高版本）**

```python
def evaluate(exp: Expression, env: Environment) -> Any:
    "在给定环境中对表达式求值。"
    match exp:
        # ……省略若干行
        case ['quote', x]:
            return x
        case ['if', test, consequence, alternative]:
            if evaluate(test, env):
                return evaluate(consequence, env)
            else:
                return evaluate(alternative, env)
        case ['lambda', [*parms], *body] if body:
            return Procedure(parms, body, env)
        case ['define', Symbol() as name, value_exp]:
            env[name] = evaluate(value_exp, env)
        # ……再省略若干行
        case _:
            raise SyntaxError(lispstr(exp))
```

- `quote` 匹配以 `'quote'` 开头、恰有两项的序列。
- `if` 匹配以 `'if'` 开头、恰有四项的序列。
- `lambda` 匹配以 `'lambda'` 开头、至少有三项的序列。守卫保证 `body` 非空。
- `define` 匹配恰有三项的序列，第一项是 `'define'`，第二项是 `Symbol` 的实例。
- 最后放一个兜底分支是个好习惯。在这个示例中，如果 `exp` 和所有模式都不匹配，就说明表达式的形式无效，于是我抛出 `SyntaxError`。

如果没有兜底分支，匹配对象与所有 `case` 都不匹配时，整条 `match` 语句就什么也不做。这可能导致程序悄无声息地失败。

Norvig 刻意省去了 `lis.py` 的错误检查，以便读者理解代码。使用模式匹配，我们可以增加检查，同时保持代码易读。以 `'define'` 的模式为例，原代码没有保证 `name` 是 `Symbol` 的实例。要加上这项检查，需要一个 `if` 代码块、一次 `isinstance` 调用和更多代码。示例 2-12 比示例 2-11 更短，也更稳妥。

### lambda 的其他匹配方式

下面是 Scheme 中 `lambda` 的语法。按照语法记号的约定，后缀 `…` 表示该成分可以出现零次或多次。

```scheme
(lambda (parms…) body1 body2…)
```

`'lambda'` 分支可以写成下面这个简单的模式。

```python
case ['lambda', parms, *body] if body:
```

但它能匹配 `parms` 位置上的任何值，包括下面这个无效表达式里第一次出现的 `'x'`。

```python
['lambda', 'x', ['*', 'x', 2]]
```

在 Scheme 中，`lambda` 关键字后面的嵌套列表保存函数的形参名。即使只有一个形参，这里也必须是列表。如果函数不接受参数，这里可以是空列表，`random.random()` 就是一个无需传参的 Python 函数。

在示例 2-12 中，我用嵌套的序列模式给 `'lambda'` 加上一层检查。

```python
case ['lambda', [*parms], *body] if body:
    return Procedure(parms, body, env)
```

在一个序列模式中，`*` 只能出现一次。这里有两个序列，一个在外层，一个在内层。

把 `parms` 写在 `[*]` 这种结构里，模式就更接近它所处理的 Scheme 语法，也多了一项结构检查。

### 定义函数的简写语法

Scheme 还有另一种 `define` 语法，可以直接定义具名函数，省去嵌套的 `lambda`。语法如下。

```scheme
(define (name parm…) body1 body2…)
```

`define` 关键字后面是一个列表，包含新函数的名称和零个或多个形参名。这个列表后面是函数体，其中包含一个或多个表达式。

只要把下面两行加入 `match` 就能实现这种写法。

```python
case ['define', [Symbol() as name, *parms], *body] if body:
    env[name] = Procedure(parms, body, env)
```

我会把这个分支放在示例 2-12 中另一个 `define` 分支之后。本例中两个 `define` 分支的先后顺序不影响结果，因为没有一个匹配对象能同时匹配这两种模式。普通 `define` 的第二项必须是 `Symbol`，而函数定义简写的第二项必须是一个以 `Symbol` 开头的序列。

想象一下，如果不用模式匹配，要在示例 2-11 中支持第二种 `define` 语法，得增加多少代码。`match` 语句能做的事情比 C 风格语言的 `switch` 多得多。

模式匹配是**声明式编程**的一例。代码描述要匹配的数据结构，匹配过程由解释器执行。表 2-2 展示了代码结构怎样贴合数据结构。

**表 2-2 · 部分 Scheme 语法形式及处理它们的分支模式**

| Scheme 语法 | 序列模式 |
| --- | --- |
| `(quote exp)` | `['quote', exp]` |
| `(if test conseq alt)` | `['if', test, conseq, alt]` |
| `(lambda (parms…) body1 body2…)` | `['lambda', [*parms], *body] if body` |
| `(define name exp)` | `['define', Symbol() as name, exp]` |
| `(define (name parms…) body1 body2…)` | `['define', [Symbol() as name, *parms], *body] if body` |

我希望这次用模式匹配重构 Norvig 的 `evaluate`，能让你看到 `match/case` 如何使代码更易读、更稳妥。


<aside class="fluent-callout" data-kind="note"><strong>后续阅读</strong>

后续的「`lis.py` 中的模式匹配：案例研究」会继续介绍 `lis.py`，给出 `evaluate` 中完整的 `match/case` 示例。如果你想进一步了解 Norvig 的 `lis.py`，可以读他的文章《(How to Write a (Lisp) Interpreter (in Python))》。

</aside>


至此，我们结束了对序列解包、解构与模式匹配的初次考察。其他类型的模式会在后面的章节中介绍。

每位 Python 程序员都知道，可以用 `s[a:b]` 对序列切片。接下来，我们来看一些关于切片鲜为人知的细节。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-71859e2a3c-8/">第 2 章 序列 · 8/15</a>
