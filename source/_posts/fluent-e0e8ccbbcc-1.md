---
title: 循环 else 与异常处理边界
date: '2026-12-08 08:26:00'
description: Python 学习笔记，循环 else 与异常处理边界。
cover: /images/covers/fluent-e0e8ccbbcc-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: eaa9e835b8981013
obsidian_day: '2026-12-08'
obsidian_order: 87
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>卡拉卡拉（第一世代）</li><li>嘎啦嘎啦（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0e5cc75362-1/#%E5%85%88%E5%81%9A%E8%BF%99%E4%BB%B6%E4%BA%8B%EF%BC%8C%E5%86%8D%E5%81%9A%E4%B8%8B%E4%B8%80%E4%BB%B6%E4%BA%8B-%C2%B7-if-%E4%B9%8B%E5%A4%96%E7%9A%84-else">if 之外的 else</a>

`for` 的 `else` 在迭代器耗尽时运行。`while` 的 `else` 在条件为假时运行。针对当层循环的 `break`、退出函数的 `return` 或传播中的异常都会绕过循环的 `else`。循环运行零次时仍可自然结束，而 `continue` 只是开始下一轮循环。

`try` 的 `else` 要求主体执行到末尾。若外层 `try` 的主体含有内层 `try`，内层捕获并处理异常后，外层主体依然可以正常走完。`else` 中的异常继续向外传递。同一层的 `finally` 仍会在离开时执行。 [Python 语言参考 · 复合语句](https://docs.python.org/3.10/reference/compound_stmts.html)

## 综合练习 · 选择库存点并划清异常处理范围

发货流程先选出库存足够的第一个仓库，再读货签并提交。库存不足、读不到货签、提交失败是三个独立结果。只把接受缺失文件的那一步放在 `try` 里，提交错误交给调用方。

```python
def prepare_shipment(warehouses, quantity, read_label, submit):
    for name, stock in warehouses:
        if stock >= quantity:
            break
    else:
        return '缺货'

    try:
        label = read_label(name)
    except FileNotFoundError:
        return '货签缺失'
    else:
        submit(label)
        return '已提交'


def missing_label(name):
    raise FileNotFoundError(name)


def submit_failed(label):
    raise FileNotFoundError('提交目录缺失')


submitted = []
warehouses = [('A', 1), ('B', 8)]
assert prepare_shipment([], 4, str, submitted.append) == '缺货'
assert prepare_shipment(warehouses, 4, missing_label, submitted.append) == '货签缺失'
assert submitted == []
assert prepare_shipment(warehouses, 4, str, submitted.append) == '已提交'
assert submitted == ['B']

try:
    prepare_shipment(warehouses, 4, str, submit_failed)
except FileNotFoundError as error:
    assert str(error) == '提交目录缺失'
else:
    raise AssertionError('提交阶段的错误应该交给调用方')
```

货签读取和提交会抛出同一种异常，却需要不同处理。若把 `submit(label)` 移到 `try` 中，第四项验证就会失败。可再给仓库列表加入库存恰好等于订单量的选项，检查 `>=` 的边界是否符合业务要求。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-4ba8e1ad25-1/">鸭子类型、快速失败与运行时检查</a>
