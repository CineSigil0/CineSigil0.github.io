---
title: 绑定方法、接收者与回调
date: '2026-12-02 08:28:00'
description: Python 学习笔记，绑定方法、接收者与回调。
cover: /images/covers/fluent-2f596e444f-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: c4a62d7f1dcb50b8
obsidian_day: '2026-12-02'
obsidian_order: 29
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>胆小虫（第七世代）</li><li>具甲武者（第七世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-c89b258a9c-1/#%E6%96%B9%E6%B3%95%E4%B9%9F%E6%98%AF%E6%8F%8F%E8%BF%B0%E7%AC%A6">函数的描述符行为</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-6f698fe7a3-1/">先修 · 方法绑定与替代构造器</a>

**绑定方法**保存原函数与接收者。将用户定义函数放在类体中后，从实例读该属性会触发函数的 `__get__()`，得到已绑定接收者的对象。调用它时，接收者作为第一实参自动附上。可借 `__self__` 检查接收者，借 `__func__` 检查原始函数。普通函数本身没有这个自动附加步骤。

## 综合练习 · 同一回调入口生成不同仓库的工单

两个仓库共享一份处理逻辑。回调字典保存各自的绑定方法，所以派工时只传订单编号。再观察测试替身何时改变调用路径。

```python
class Warehouse:
    def __init__(self, name):
        self.name = name

    def make_ticket(self, order_id):
        return f'{self.name}/{order_id}'


east = Warehouse('east')
west = Warehouse('west')
handlers = {'east': east.make_ticket, 'west': west.make_ticket}

assert handlers['east']('O-17') == 'east/O-17'
assert handlers['west']('O-17') == 'west/O-17'
assert handlers['east'].__self__ is east
assert handlers['west'].__self__ is west
assert handlers['east'].__func__ is Warehouse.make_ticket
assert Warehouse.make_ticket(east, 'O-18') == 'east/O-18'

east.make_ticket = lambda order_id: f'test/{order_id}'
assert east.make_ticket('O-19') == 'test/O-19'
assert handlers['east']('O-19') == 'east/O-19'

handlers['east'] = east.make_ticket
assert handlers['east']('O-19') == 'test/O-19'
assert handlers['west']('O-19') == 'west/O-19'
```

字典保存的是注册那一刻得到的可调用对象。替换实例方法后，已有回调仍绑定原函数和对象，需要重新登记才会改用替身。排查事件监听器时，可以先确认回调是在故障前还是故障后注册的。绑定方法还会持有接收者引用，长期运行的注册表应在合适的时机解除已经废弃的监听器。 [Python · 函数与绑定方法](https://docs.python.org/3.10/howto/descriptor.html#functions-and-methods)

## 综合练习 · 让用类实现的装饰器保留方法绑定

仓库想统计工单生成方法被调用了多少次。先用一个只支持调用的装饰器，验证它能处理模块级函数，再观察放到类属性上会丢掉什么。

```python
from types import MethodType


class CountCalls:
    def __init__(self, function):
        self.function = function
        self.calls = 0

    def __call__(self, *args, **kwargs):
        self.calls += 1
        return self.function(*args, **kwargs)


@CountCalls
def tag(order_id):
    return f'order:{order_id}'


assert tag('O-17') == 'order:O-17'
assert tag.calls == 1


class BrokenWarehouse:
    @CountCalls
    def make_ticket(self, order_id):
        return f'east/{order_id}'


broken = BrokenWarehouse()
assert broken.make_ticket is BrokenWarehouse.make_ticket
try:
    broken.make_ticket('O-17')
except TypeError as exc:
    assert 'order_id' in str(exc)
else:
    raise AssertionError('expected the missing receiver to break this call')


class CountMethodCalls(CountCalls):
    def __get__(self, instance, owner=None):
        if instance is None:
            return self
        return MethodType(self, instance)


class Warehouse:
    def __init__(self, name):
        self.name = name

    @CountMethodCalls
    def make_ticket(self, order_id):
        return f'{self.name}/{order_id}'


east = Warehouse('east')
west = Warehouse('west')
assert east.make_ticket.__self__ is east
assert east.make_ticket.__func__ is Warehouse.make_ticket
assert east.make_ticket('O-17') == 'east/O-17'
assert west.make_ticket(order_id='O-18') == 'west/O-18'
assert Warehouse.make_ticket(west, 'O-19') == 'west/O-19'
assert Warehouse.make_ticket.calls == 3
```

第一个装饰器对象取代了类字典里的函数，所以点访问后得到的仍是那个对象。调用 `broken.make_ticket('O-17')` 时，原函数只有一个实参，订单号占了原来留给 `self` 的位置，`order_id` 便缺失。修订版在读取时把仓库实例绑定到包装器，包装器再把它转发给原函数。计数存在类上的装饰器对象里，由各仓库实例合用。这里统计尝试次数，测试也在单线程运行。 [Python 描述符指南 · 函数与方法](https://docs.python.org/3.10/howto/descriptor.html#functions-and-methods)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b752251b41-1/">闭包单元与 nonlocal</a>
