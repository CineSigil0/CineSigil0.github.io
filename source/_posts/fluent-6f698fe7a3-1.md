---
title: 方法绑定与替代构造器
date: '2026-12-03 08:43:00'
description: Python 学习笔记，方法绑定与替代构造器。
cover: /images/covers/fluent-6f698fe7a3-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 941b7f41361e5fc4
obsidian_day: '2026-12-03'
obsidian_order: 44
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>摔角鹰人（第六世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7183f2df2d-1/#classmethod-%E4%B8%8E-staticmethod">两类方法装饰器</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-37235c64a7-1/">先修 · 属性访问</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-c89b258a9c-1/#%E6%96%B9%E6%B3%95%E4%B9%9F%E6%98%AF%E6%8F%8F%E8%BF%B0%E7%AC%A6">方法也是描述符</a>

普通实例方法从实例获得绑定的 `self`。类方法从访问者的类获得绑定的 `cls`，即使声明来自父类。静态方法不自动加实参。调用构造代码时写 `cls(...)`，调用的是这一次传入的类，所以父类的替代构造器可以被子类复用。

## 综合练习 · 同一个解析入口创建不同超时配置

解析配置文本的步骤相同，默认值由实际子类决定。实例方法展示对象当前的值；静态方法只处理输入整数的取值约束。在扩展这个接口时，子类需要保留构造器接受的参数约定。

```python
class Timeout:
    default_ms = 1000

    def __init__(self, milliseconds: int) -> None:
        self.milliseconds = self.validate(milliseconds)

    @staticmethod
    def validate(milliseconds: int) -> int:
        if milliseconds < 1:
            raise ValueError('timeout must be positive')
        return milliseconds

    @classmethod
    def from_setting(cls, raw: str | None) -> 'Timeout':
        milliseconds = cls.default_ms if raw is None else int(raw)
        return cls(milliseconds)

    def seconds(self) -> float:
        return self.milliseconds / 1000


class FastTimeout(Timeout):
    default_ms = 200


fast = FastTimeout.from_setting(None)
assert type(fast) is FastTimeout
assert fast.seconds() == 0.2
assert Timeout.from_setting(None).milliseconds == 1000
assert FastTimeout.from_setting('350').milliseconds == 350
try:
    FastTimeout.from_setting('0')
except ValueError:
    pass
else:
    raise AssertionError('zero timeout should fail')
```

若把构造器中的 `cls` 写死成 `Timeout`，`FastTimeout.from_setting()` 就无法保留子类身份。返回标注这里选择基类以兼容 Python 3.10。类方法与静态方法的规则决定参数绑定，字段验证仍由构造器执行。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0b72286df0-1/">封装概念</a>
