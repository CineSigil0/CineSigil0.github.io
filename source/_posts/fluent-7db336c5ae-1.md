---
title: 对象表示与二进制协议
date: '2026-12-03 08:38:00'
description: Python 学习笔记，对象表示与二进制协议。
cover: /images/covers/fluent-7db336c5ae-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: fe01a444e02086b3
obsidian_day: '2026-12-03'
obsidian_order: 39
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>凉脊龙（第九世代）</li><li>冻脊龙（第九世代）</li><li>戟脊龙（第九世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7183f2df2d-1/#%E5%AF%B9%E8%B1%A1%E7%9A%84%E8%A1%A8%E7%A4%BA">对象的表示</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-97de5cf34b-1/">先修 · 字符串表示与格式化</a>

`repr(obj)`、`str(obj)` 与 `format(obj, spec)` 都返回字符串，分别由调试、显示和格式化的契约决定。`bytes(obj)` 通过 `__bytes__` 得到字节。二进制协议还需要说明每个字段长度、字节顺序、允许的值以及版本。只有当接收端按同样的规则校验和解释这些字节时，才能正确还原。

## 综合练习 · 用固定布局传递网格坐标

开头一个字节是版本，后面存两个有符号 32 位整数。使用大端字节序，让读取规则摆脱运行机器的默认设置。同一对象另提供紧凑的人类显示。这里构造器约定接收整数，超出字段范围在打包时由 `struct` 报错。

```python
from dataclasses import dataclass
from struct import Struct

WIRE = Struct('>Bii')


@dataclass(frozen=True)
class GridPoint:
    x: int
    y: int

    def __str__(self) -> str:
        return f'({self.x}, {self.y})'

    def __bytes__(self) -> bytes:
        return WIRE.pack(1, self.x, self.y)

    @classmethod
    def frombytes(cls, payload: bytes) -> 'GridPoint':
        if len(payload) != WIRE.size:
            raise ValueError('invalid message length')
        version, x, y = WIRE.unpack(payload)
        if version != 1:
            raise ValueError('unknown format version')
        return cls(x, y)


point = GridPoint(1, -2)
payload = bytes(point)
assert payload.hex() == '0100000001fffffffe'
assert GridPoint.frombytes(payload) == point
assert str(point) == '(1, -2)'
for bad in (payload[:-1], b'\x02' + payload[1:]):
    try:
        GridPoint.frombytes(bad)
    except ValueError:
        pass
    else:
        raise AssertionError('malformed point should fail')
```

已知字节串的断言可以发现读写两端一起改错字节序的情况，只做本地往返时这类问题容易漏掉。格式 `>Bii` 指定大端、标准字段大小和无填充，长度为 1 + 4 + 4 字节。 [Python 标准库 · 字节序、大小和对齐](https://docs.python.org/3.10/library/struct.html#byte-order-size-and-alignment)

## 综合练习 · 新版坐标读取旧数据

沿用上面的 `GridPoint`。版本 2 为每个坐标附带一个 0 到 255 的图层编号。在原布局末尾加入一个无符号字节，旧记录迁移到默认层 `0`。新版写入器只产生版本 2，新版读取器接受版本 1 和 2。仍在运行的版本 1 读取器无法读取版本 2，因此要先部署支持两版的读取端，再切换写入端。

```python
WIRE_V2 = Struct('>BiiB')


@dataclass(frozen=True)
class LayeredGridPoint:
    x: int
    y: int
    layer: int = 0

    def __bytes__(self) -> bytes:
        return WIRE_V2.pack(2, self.x, self.y, self.layer)

    @classmethod
    def frombytes(cls, payload: bytes) -> 'LayeredGridPoint':
        if not payload:
            raise ValueError('missing format version')
        version = payload[0]
        if version == 1:
            old = GridPoint.frombytes(payload)
            return cls(old.x, old.y)
        if version != 2:
            raise ValueError('unknown format version')
        if len(payload) != WIRE_V2.size:
            raise ValueError('invalid message length')
        _, x, y, layer = WIRE_V2.unpack(payload)
        return cls(x, y, layer)


old_bytes = bytes.fromhex('0100000001fffffffe')
new_bytes = bytes.fromhex('0200000001fffffffe07')
assert LayeredGridPoint.frombytes(old_bytes) == LayeredGridPoint(1, -2, 0)
assert LayeredGridPoint.frombytes(new_bytes) == LayeredGridPoint(1, -2, 7)
assert bytes(LayeredGridPoint(1, -2, 7)) == new_bytes

for invalid, reason in (
    (b'', 'missing format version'),
    (old_bytes[:-1], 'invalid message length'),
    (new_bytes[:-1], 'invalid message length'),
    (new_bytes + b'\x00', 'invalid message length'),
    (b'\x03' + new_bytes[1:], 'unknown format version'),
):
    try:
        LayeredGridPoint.frombytes(invalid)
    except ValueError as error:
        assert str(error) == reason
    else:
        raise AssertionError('expected rejected payload')
```

固定的旧字节样本模拟数据库里已经存下的记录。新版既要能读出原来的 `x`、`y`，也要按约定补出 `layer`。用截断和多出字节的样本验证布局校验，可以及时发现新版写入器与读取器对消息长度理解不同。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-b04bdaeea1-1/">对象的创建与销毁</a>
