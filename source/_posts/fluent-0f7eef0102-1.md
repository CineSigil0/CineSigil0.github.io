---
title: 描述符的字段命名与实例存储
date: '2026-12-05 08:04:00'
description: Python 学习笔记，描述符的字段命名与实例存储。
cover: /images/covers/fluent-0f7eef0102-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 924ecbc13df7e36a
obsidian_day: '2026-12-05'
obsidian_order: 65
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>卡拉卡拉（第一世代）</li><li>嘎啦嘎啦（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-c89b258a9c-1/#LineItem-%E7%AC%AC-4-%E7%89%88-%C2%B7-%E8%87%AA%E5%8A%A8%E5%8F%96%E5%BE%97%E5%AD%98%E5%82%A8%E5%90%8D">自动命名</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-c89b258a9c-1/#LineItem-%E7%AC%AC-5-%E7%89%88-%C2%B7-%E6%96%B0%E7%9A%84%E6%8F%8F%E8%BF%B0%E7%AC%A6%E7%B1%BB%E5%9E%8B">校验模板</a>

一个描述符实例通常存放在托管类里，并被该类的实例共享。**字段配置**可以放在描述符上，例如范围和存储名。**字段值**属于某个被操作的实例。创建类时，`__set_name__(self, owner, name)` 告知描述符所绑定的字段。通过实例写入时，`__set__(self, instance, value)` 取得这次实际要改的对象。 [Python · 自动名称通知](https://docs.python.org/3.10/howto/descriptor.html#automatic-name-notification)

<img src="/images/fluent-python/18479f4cf817247f.webp" alt="图23-3 描述符读取实例字段">

## 综合练习 · 工单同时验证重试次数和超时

同一个描述符类服务于两个不同字段。每个字段使用独立描述符实例和自己的规则。工单 A 和工单 B 可以拥有不同的值。业务规则把布尔值排除在整数范围之外。

```python
class BoundedInt:
    def __init__(self, minimum, maximum):
        self.minimum = minimum
        self.maximum = maximum
        self.binding = None

    def __set_name__(self, owner, name):
        if self.binding is not None and self.binding != (owner, name):
            raise ValueError('use a separate descriptor for each field')
        self.binding = (owner, name)
        self.storage_name = f'_{name}'

    def __get__(self, instance, owner=None):
        if instance is None:
            return self
        return getattr(instance, self.storage_name)

    def __set__(self, instance, value):
        _, name = self.binding
        if type(value) is not int:
            raise TypeError(f'{name} must be an integer')
        if not self.minimum <= value <= self.maximum:
            raise ValueError(f'{name} is out of range')
        setattr(instance, self.storage_name, value)


class TicketPolicy:
    retries = BoundedInt(0, 5)
    timeout_ms = BoundedInt(100, 60_000)

    def __init__(self, retries, timeout_ms):
        self.retries = retries
        self.timeout_ms = timeout_ms


class AdminPolicy(TicketPolicy):
    pass


a = TicketPolicy(2, 1500)
b = AdminPolicy(4, 2500)
assert TicketPolicy.retries is AdminPolicy.retries
assert TicketPolicy.retries is not TicketPolicy.timeout_ms
assert vars(a) == {'_retries': 2, '_timeout_ms': 1500}
assert vars(b) == {'_retries': 4, '_timeout_ms': 2500}
try:
    a.retries = 6
except ValueError:
    assert a.retries == 2 and b.retries == 4
else:
    raise AssertionError('validation should reject six retries')
```

父类的描述符由子类继承，自动命名记录仍来自声明处。工单值保存在新实例各自的普通私有字段。这个示例能用 `setattr()`，因为存储名 `_retries` 是独立的，不会回到同一个公共描述符。若模型允许局部更新，至少要在验证完成后才提交该字段的值。需要跨多字段的不变量时，应设置统一的业务更新入口。

## 综合练习 · 复现并阻止描述符误共享

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-c89b258a9c-1/#LineItem-%E7%AC%AC-4-%E7%89%88-%C2%B7-%E8%87%AA%E5%8A%A8%E5%8F%96%E5%BE%97%E5%AD%98%E5%82%A8%E5%90%8D">回第 23 章 · 字段自动命名</a>

下例用与示例 23-3 相同的存储规则。描述符只有一个 `storage_name`。先预测 `broken.weight = 2` 和 `broken.price = 7` 分别会写进哪个实例键，再运行程序核对。

```python
class Quantity:
    def __set_name__(self, owner, name):
        self.storage_name = name

    def __set__(self, instance, value):
        if value <= 0:
            raise ValueError(f'{self.storage_name} must be > 0')
        instance.__dict__[self.storage_name] = value


shared = Quantity()


class BrokenItem:
    weight = shared
    price = shared


broken = BrokenItem()
broken.weight = 2
assert vars(broken) == {'price': 2}
broken.price = 7
assert vars(broken) == {'price': 7}
assert broken.weight is shared


class SingleBindingQuantity(Quantity):
    def __set_name__(self, owner, name):
        binding = (owner, name)
        if hasattr(self, 'binding') and self.binding != binding:
            raise ValueError(f'descriptor is already bound to {self.binding[1]}')
        self.binding = binding
        super().__set_name__(owner, name)


another_shared = SingleBindingQuantity()
try:
    class BadDeclaration:
        weight = another_shared
        price = another_shared
except (RuntimeError, ValueError) as error:
    cause = error.__cause__ if isinstance(error, RuntimeError) else error
    assert isinstance(cause, ValueError)
    assert str(cause) == 'descriptor is already bound to weight'
else:
    raise AssertionError('expected the duplicate binding to fail')


class Item:
    weight = SingleBindingQuantity()
    price = SingleBindingQuantity()


item = Item()
item.weight = 2
item.price = 7
assert vars(item) == {'weight': 2, 'price': 7}


class SpecialItem(Item):
    pass


assert SpecialItem.weight is Item.weight
```

`BrokenItem` 的 `weight` 与 `price` 共用同一个描述符对象。类创建时先通知 `weight`，再通知 `price`。两次赋值都写到 `price`，读取 `broken.weight` 时没有实例键可取，又没有 getter，于是拿到类上的描述符。修正版让每个字段创建自己的对象，并在再次收到不同绑定时尽早失败。子类直接继承字段时没有新的名称通知，仍可共用原声明的描述符。若事后用 `Item.extra = ...` 给类加描述符，要自行调用 `__set_name__()`；这时可以先确认绑定有效再安装。 [Python 文档 · 自动名称通知](https://docs.python.org/3.14/howto/descriptor.html#automatic-name-notification)

在测试过的 CPython 3.10.13 中，类创建会把命名钩子的 `ValueError` 包成 `RuntimeError`，可从 `__cause__` 取得原异常。在 3.14.6 中直接传播 `ValueError`，并附有类名和字段名的异常注释。练习只依赖原始错误的类型和内容。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-2f64fc08f0-1/">名称改写与子类字段冲突</a>
