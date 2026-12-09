---
title: 注解驱动的字段构造与校验
date: '2026-12-09 08:39:00'
description: Python 学习笔记，注解驱动的字段构造与校验。
cover: /images/covers/fluent-c78ed19262-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 03b15ec2a84b1127
obsidian_day: '2026-12-09'
obsidian_order: 100
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>卡拉卡拉（第一世代）</li><li>嘎啦嘎啦（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-8d098414f4-1/#%E5%88%9D%E8%AF%86-init-subclass">Checked 的字段构造</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-540a561d84-1/">先修 · 数据类字段与运行时校验</a>

**类型注解**是给代码工具或运行时消费者提供的类型信息。**转换**把外部值变成约定的内部表示，例如把 `'3'` 转为 `3`。**验证**按业务规则决定是否接受输入，比如数量必须大于零。框架可以用注解找到转换器，但真实业务需要明确每个字段允许的输入形式和约束。

## 综合练习 · 导入一条库存记录

约定库存记录接收整数或十进制 ASCII 数字字符串，内部保存正整数。保留输入是「未提供」还是明确给出 `None` 的区别。拒绝布尔值，避免 `bool` 作为 `int` 子类带来的隐式通过。验证失败时保留之前已写入的数量。

```python
MISSING = object()


def positive_count(raw: object) -> int:
    if type(raw) is int:
        count = raw
    elif isinstance(raw, str) and raw.isascii() and raw.isdecimal():
        count = int(raw)
    else:
        raise TypeError('count must be an integer or ASCII digits')
    if count <= 0:
        raise ValueError('count must be positive')
    return count


class Stock:
    def __init__(self, *, count=MISSING):
        self.count = 1 if count is MISSING else count

    @property
    def count(self) -> int:
        return self._count

    @count.setter
    def count(self, raw: object) -> None:
        self._count = positive_count(raw)


stock = Stock(count='03')
assert stock.count == 3
assert Stock().count == 1
for raw, error in [(None, TypeError), (True, TypeError), ('3.0', TypeError),
                   (0, ValueError)]:
    try:
        stock.count = raw
    except error:
        assert stock.count == 3
    else:
        raise AssertionError(f'unexpected acceptance: {raw!r}')

print(stock.count)
```

构造入口与后续赋值共享同一个 setter。紧挨写入前执行同一转换和校验，因此失败时旧值仍在。若只写 `int(raw)`，`True` 会得到 `1`，浮点数 `3.9` 会得到 `3`。这些转换在 Python 中定义明确，但超出了本练习为库存数量选择的输入合同。

本例沿用原书「一个字段集中处理转换」的想法。少量字段直接用 property 即可。若多个实体真的遵循同样的字段契约，再把转换规则复用为普通函数或描述符。要测试的边界包括接受形式、拒绝形式、缺参默认值和校验失败后的状态。

[Python · typing](https://docs.python.org/3.10/library/typing.html) · [Python · property](https://docs.python.org/3.10/library/functions.html#property)

## 综合练习 · 检查派生类的字段是否真的安装

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-8d098414f4-1/#%E7%94%A8%E7%B1%BB%E8%A3%85%E9%A5%B0%E5%99%A8%E5%A2%9E%E5%BC%BA%E7%B1%BB">回第 24 章 · 使用 @checked</a>

按正文步骤把示例 24-4 至 24-6 保存成 `checkedlib.py`，把 24-4、24-8 和 24-9 保存成 `checkeddeco.py`。将下方程序保存为同目录的 `check_inheritance.py` 并运行。先预测只继承父类、给子类添加注解、给子类重新应用装饰器这三种情况各会导出哪些值。

```python
from typing import get_type_hints
from checkedlib import Checked
from checkeddeco import checked


@checked
class Film:
    title: str


class FilmAlias(Film):
    pass


alias = FilmAlias(title='Alien')
assert alias.title == 'Alien'
assert alias._asdict() == {}


class RatedFilm(Film):
    rating: float


assert get_type_hints(RatedFilm) == {'title': str, 'rating': float}
assert 'rating' not in vars(RatedFilm)
try:
    RatedFilm(title='Alien', rating=8)
except AttributeError as error:
    assert 'rating' in str(error)
else:
    raise AssertionError('expected a missing descriptor')


@checked
class DecoratedRatedFilm(Film):
    rating: float


class FilmModel(Checked):
    title: str


class RatedFilmModel(FilmModel):
    rating: float


for model in (DecoratedRatedFilm, RatedFilmModel):
    film = model(title='Alien', rating=8)
    assert type(film.rating) is float
    assert film._asdict() == {'title': 'Alien', 'rating': 8.0}
```

`FilmAlias` 沿继承链找到 `title` 的描述符，所以能赋值和读取，但自己的类字典没有 `Field`，导出为空。`RatedFilm` 的新注解进入了合并后的字段名列表，构造器却无法找到 `rating` 对应的类成员。重新装饰具体类会根据合并后的注解安装字段。基类 `Checked` 的 `__init_subclass__()` 则在子类定义时完成相同工作。测试框架或业务模型时，可以同时断言「注解已经声明」「赋值产生预期类型」和「导出值完整」。 [Python 文档 · get_type_hints](https://docs.python.org/3.10/library/typing.html#typing.get_type_hints)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3367185111-1/">装饰器的执行时机与包装契约</a>
