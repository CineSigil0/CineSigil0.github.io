---
title: 类创建时序与槽位布局
date: '2026-12-05 08:00:00'
description: Python 学习笔记，类创建时序与槽位布局。
cover: /images/covers/fluent-9a9360eeae-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: a491d06309c6f300
obsidian_day: '2026-12-05'
obsidian_order: 61
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>卡拉卡拉（第一世代）</li><li>嘎啦嘎啦（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-8d098414f4-1/#%E6%B1%82%E5%80%BC%E6%97%B6%E5%BA%8F%E5%AE%9E%E9%AA%8C">求值时序实验</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bee87abc2d-1/">先修 · 实例字典、槽位与弱引用</a>

**类体命名空间**是在执行类体时用来保存名字和值的映射。常规类创建由元类提供这个映射，执行类体产生条目，再据此生成类对象。**槽位**是类创建时生成的实例存储位置，通过类上的成员描述符访问。读写槽位是运行期操作，决定槽位是否存在则发生在创建类时。

<img src="/images/fluent-python/a673bbbb3df02421.webp" alt="图24-A 类定义的执行顺序">

## 综合练习 · 给记录类添加槽位和诊断标记

托管类需要固定一项存储。先预测自定义元类在 `super().__new__()` 返回后才加入的标记，能否被父类钩子和类装饰器看到。再尝试创建一个看起来有 `__slots__`、实际仍有实例字典的类。

```python
events = []


class Field:
    def __set_name__(self, owner, name):
        events.append(f'name:{name}')


class Base:
    __slots__ = ()

    def __init_subclass__(cls, **kwargs):
        super().__init_subclass__(**kwargs)
        events.append(f'parent:{hasattr(cls, "ready")}')


class Meta(type):
    @classmethod
    def __prepare__(mcls, name, bases):
        events.append('prepare')
        return {}

    def __new__(mcls, name, bases, namespace):
        events.append('meta:new:before')
        namespace['__slots__'] = ('value',)
        cls = super().__new__(mcls, name, bases, namespace)
        events.append('meta:new:after')
        cls.ready = True
        return cls

    def __init__(cls, name, bases, namespace):
        super().__init__(name, bases, namespace)
        events.append('meta:init')


def decorate(cls):
    events.append(f'decorator:{cls.ready}')
    return cls


@decorate
class Record(Base, metaclass=Meta):
    events.append('body')
    field = Field()


assert events == [
    'prepare', 'body', 'meta:new:before', 'name:field',
    'parent:False', 'meta:new:after', 'meta:init', 'decorator:True',
]
record = Record()
record.value = 3
assert record.value == 3
assert not hasattr(record, '__dict__')


class Late:
    pass


Late.__slots__ = ('value',)
late = Late()
late.other = 4
assert vars(late) == {'other': 4}
assert 'value' not in vars(Late)
print(events)
```

`Meta.__new__` 进入 `type.__new__` 后，已生成的类先接到命名通知，再被送给父类钩子。父类看到 `ready` 缺失，因为元类的后置语句还没执行。装饰器应用时整个元类调用已结束，能看到该标记。

`Late.__slots__` 只是后加的普通类属性。可以从 `vars(Late)` 观察到没有生成 `value` 的成员描述符。把 `Base.__slots__ = ()` 从类体中去掉再执行，`Record` 会继承实例字典，针对 `__dict__` 的断言会失败。工程上先检查基类布局，再决定是否需要槽位。只需加方法或开关时，类装饰器就足够。

[Python 数据模型 · 定制类创建](https://docs.python.org/3.10/reference/datamodel.html#customizing-class-creation)

## 综合练习 · 重组命名空间时保留类闭包

某个模型元类要为类补充登记标记，因此会重组类体命名空间。先模拟一次遗漏 `__classcell__` 的实现，再检查保留该条目后无参 `super()` 怎样工作。

```python
class BaseModel:
    def describe(self) -> str:
        return 'base'


class BrokenMeta(type):
    def __new__(mcls, name, bases, namespace, **kwargs):
        prepared = dict(namespace)
        prepared.pop('__classcell__', None)
        return super().__new__(mcls, name, bases, prepared, **kwargs)


try:
    class BrokenModel(BaseModel, metaclass=BrokenMeta):
        def describe(self) -> str:
            return super().describe() + ':broken'
except RuntimeError as error:
    assert '__classcell__' in str(error)
else:
    raise AssertionError('CPython should reject the missing class cell')


class ModelMeta(type):
    def __new__(mcls, name, bases, namespace, **kwargs):
        prepared = dict(namespace)
        prepared['registered'] = True
        return super().__new__(mcls, name, bases, prepared, **kwargs)


class Model(BaseModel, metaclass=ModelMeta):
    def describe(self) -> str:
        return super().describe() + ':model'


class SpecializedModel(Model):
    pass


assert vars(Model)['registered'] is True
assert Model().describe() == SpecializedModel().describe() == 'base:model'
function = vars(Model)['describe']
cells = dict(zip(function.__code__.co_freevars, function.__closure__))
assert cells['__class__'].cell_contents is Model
```

错误发生在执行类声明时，尚未创建任何 `BrokenModel` 实例。修复后 `describe()` 的闭包单元保存定义这个方法的 `Model`。即使接收者是 `SpecializedModel` 的实例，无参 `super()` 也会在实际接收者的 MRO 中从 `Model` 后面开始找。 [Python 数据模型 · 创建类对象](https://docs.python.org/3.10/reference/datamodel.html#creating-the-class-object)

## 综合练习 · Python 3.14 下在建类前读取字段注解

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-8d098414f4-1/#Checked-%E7%9A%84%E5%85%83%E7%B1%BB%E6%96%B9%E6%A1%88">回第 24 章 · Checked 的元类方案</a>

把示例 24-21 至 24-23 按顺序保存为 `checkedmeta.py`，用 Python 3.14 运行下方程序。这里使用直接可求值的内置构造器 `str` 和 `int`，并采用 3.14 默认的延迟注解行为。先看旧元类构建出的类，再比较补齐注解的版本。

```python
import annotationlib
from typing import get_type_hints
from checkedmeta import Checked, CheckedMeta


class OriginalMovie(Checked):
    title: str
    year: int


assert OriginalMovie.__slots__ == []
assert get_type_hints(OriginalMovie) == {'title': str, 'year': int}
try:
    OriginalMovie(title='Alien', year=1979)
except AttributeError as error:
    assert 'title' in str(error)
else:
    raise AssertionError('expected an uninstalled field')


class EagerCheckedMeta(CheckedMeta):
    def __new__(mcls, name, bases, namespace):
        if '__slots__' not in namespace and '__annotations__' not in namespace:
            annotate = annotationlib.get_annotate_from_class_namespace(namespace)
            if annotate is not None:
                namespace['__annotations__'] = annotationlib.call_annotate_function(
                    annotate, format=annotationlib.Format.VALUE,
                )
        return super().__new__(mcls, name, bases, namespace)


class Movie(Checked, metaclass=EagerCheckedMeta):
    title: str
    year: int


movie = Movie(title='Alien', year='1979')
assert Movie.__slots__ == ['_title', '_year']
assert movie._asdict() == {'title': 'Alien', 'year': 1979}
assert not hasattr(movie, '__dict__')
```

原版在建类之前读命名空间时错过了延迟注解。`get_type_hints()` 在类建好后仍能得到它们，此时槽位布局已定。这里在进入原元类前取得注解函数，求出值并填入原元类读取的键，再由原代码创建槽位。`Format.VALUE` 要求相应名称此时可解析。若名称只能在类创建结束后或其他模块导入后解析，应重新设计字段声明或区分「先确定布局」和「稍后解析类型」两个步骤。这个练习覆盖两种内置构造器和本章的存储规则。 [Python 3.14 · 在元类里读取注解](https://docs.python.org/3.14/library/annotationlib.html#using-annotations-in-metaclasses)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-06b72dd4a2-1/">类的概念</a>
