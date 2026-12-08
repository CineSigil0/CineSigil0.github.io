---
title: 语法树、环境链与解释器求值
date: '2026-12-08 08:32:00'
description: Python 学习笔记，语法树、环境链与解释器求值。
cover: /images/covers/fluent-eb249030d6-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: eac6b6d27031f614
obsidian_day: '2026-12-08'
obsidian_order: 93
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>奈克洛兹玛（第七世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0e5cc75362-1/#%E8%A7%A3%E6%9E%90%E5%99%A8">解析器</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0e5cc75362-1/#%E7%8E%AF%E5%A2%83">环境</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0e5cc75362-1/#%E6%B1%82%E5%80%BC%E5%99%A8">求值器</a>

**抽象语法树**表示源码的语法层次。一个节点可以含有子表达式，标点要表达的嵌套关系保留在节点之间。**环境**提供从标识符到对象的绑定，并可按规则把多层映射串起来。**求值器**根据节点类型选择规则，必要时先求值子节点或查询环境，最后返回结果。相同的树可以用不同的输入绑定求值。

<img src="/images/fluent-python/bc35a287fd0dd182.webp" alt="图18-1 Scheme 表达式与抽象语法树">

## 综合练习 · 从结构化配置执行订单规则

规则来自已经解码的配置数据，固定三种操作：`at-least` 比较金额，`known` 检查字段存在，`and` 合并两个规则。把每笔订单的字段放在环境第一层，把共享默认值放在后面。这样同一条规则既能验证不同订单，还能在需要时覆盖默认值。

```python
from collections import ChainMap
from collections.abc import Mapping


def evaluate_rule(rule: object, env: Mapping[str, object]) -> bool:
    match rule:
        case ['at-least', str(field), int(limit)] if type(limit) is int:
            value = env[field]
            if type(value) is not int:
                raise TypeError(f'{field} must be an integer')
            return value >= limit
        case ['known', str(field)]:
            return field in env
        case ['and', left, right]:
            return evaluate_rule(left, env) and evaluate_rule(right, env)
        case _:
            raise ValueError(f'unknown or malformed rule: {rule!r}')


defaults = {'amount': 0}
rules = ['and', ['at-least', 'amount', 100], ['known', 'member']]

assert evaluate_rule(rules, ChainMap({'amount': 120, 'member': 'A7'}, defaults))
assert not evaluate_rule(rules, ChainMap({'amount': 120}, defaults))
assert not evaluate_rule(rules, ChainMap({'member': 'A7'}, defaults))
assert not evaluate_rule(
    ['and', ['known', 'missing'], ['at-least', 'missing', 1]], defaults
)
```

第一项会读取订单给的 `120`。第二项只有金额，会员检查返回假。第三项从默认环境读取 `0`，因此短路并跳过右侧。第四项的右侧若单独执行会缺少字段并抛出 `KeyError`，组合中左侧为假便不读取它。

`known` 判断键是否存在，所以值为 `None` 的键也会通过。若需求是会员编号已填且合法，就应该增加专门的操作及对应测试。这个例子把规则支持的操作限制在三个节点类型。如果配置来自外部，进入求值器之前还要验证整棵树的类型和深度，因为短路只会访问这次需要执行的分支。

## 综合练习 · 自由变量从哪里取值

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0e5cc75362-1/#Procedure-%C2%B7-%E5%AE%9E%E7%8E%B0%E9%97%AD%E5%8C%85%E7%9A%84%E7%B1%BB">Procedure 与闭包</a>

假设一个金额换算规则在创建时绑定了定义环境。调用方也有一份名为 `factor` 的配置。下面用 Python 的闭包保留定义环境，调用时再像 `lis.py` 的 `Procedure` 一样把实参放到环境链第一层。

```python
from collections import ChainMap
from collections.abc import Callable


def make_converter(definition_env: dict[str, int]) -> Callable[[int], int]:
    def convert(amount: int) -> int:
        env = ChainMap({"amount": amount}, definition_env)
        return env["amount"] * env["factor"]

    return convert


def run_order(convert: Callable[[int], int]) -> tuple[int, int]:
    factor = 9
    return factor, convert(10)


definition_env = {"factor": 2, "amount": 500}
convert = make_converter(definition_env)
assert run_order(convert) == (9, 20)
definition_env["factor"] = 3
assert run_order(convert) == (9, 30)
```

第一次计算时，`amount` 来自本次调用，`factor` 来自定义环境。调用者的局部变量 `factor` 并未进入这条查找链。这体现了词法作用域。第二次计算的结果变化，是因为闭包持有原字典的引用。如果业务要求规则创建后固定使用当时的配置，可以在创建时复制映射。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-42b919a80b-1/">运算符分派与 NotImplemented</a>
