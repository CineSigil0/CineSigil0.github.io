---
title: 字符、码点与编码边界
date: '2026-12-09 08:43:00'
description: Python 学习笔记，字符、码点与编码边界。
cover: /images/covers/fluent-ade5187291-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 01716357ddfc5eb0
obsidian_day: '2026-12-09'
obsidian_order: 104
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>鬼斯（第一世代）</li><li>鬼斯通（第一世代）</li><li>耿鬼（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-da6bfa8260-1/#%E5%AD%97%E7%AC%A6%E9%97%AE%E9%A2%98">字符问题</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-da6bfa8260-1/#%E5%A4%84%E7%90%86%E6%96%87%E6%9C%AC%E6%96%87%E4%BB%B6">处理文本文件</a>

**码点**是 Unicode 编码空间内用于标识某个位置的整数，例如 `U+00E9`。Python `str` 的长度按码点计数。**字素簇**近似用户眼中的一个字符，例如 `e` 和组合尖音符可以构成一个字素簇。**字节**是 0 至 255 的值，是文件、网络传输与二进制数据的基本单位。UTF-8 规定 Unicode 标量值怎样变成一个到四个字节。

<img src="/images/fluent-python/1218f19a199d52cd.webp" alt="图4-2 Unicode 三明治">

例如 `"é"` 是一个码点，UTF-8 下为 `C3 A9`。`"e\u0301"` 有两个码点，UTF-8 下为 `65 CC 81`。两者通常显示得一样。因此，输入框限制「10 个字」、协议限制「10 字节」和 Python 的 `len()` 是三种不同口径。

## 工程案例 · 在边界处理一份 CSV

导入文件可能带 UTF-8 BOM，下游要求纯 UTF-8。读入时消耗签名，程序内部只对文本做操作，然后按下游契约输出。

```python
from csv import DictReader, DictWriter
from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as work:
    source = Path(work) / "input.csv"
    output = Path(work) / "output.csv"
    source.write_bytes("name,city\r\nZoë,上海\r\n".encode("utf-8-sig"))

    with source.open(encoding="utf-8-sig", newline="") as stream:
        rows = list(DictReader(stream))

    with output.open("w", encoding="utf-8", newline="") as stream:
        writer = DictWriter(stream, fieldnames=["name", "city"])
        writer.writeheader()
        writer.writerows(rows)

    assert rows == [{"name": "Zoë", "city": "上海"}]
    assert output.read_bytes().startswith(b"name,city")
```


<details class="fluent-callout" data-kind="solution"><summary>检查步骤</summary>

如果改用普通 `utf-8` 读带签名文件，首列列名可能以 `U+FEFF` 开头。保留业务文本，再用目标编码写出就能避免在业务处理里残留字节转换。

</details>


[Python Unicode HOWTO](https://docs.python.org/3.10/howto/unicode.html)

## 工程案例 · 让未知文件名字节无损往返

假设迁移工具从旧系统拿到一条名字，其中有无法按 UTF-8 解码的字节。工具需要保留原名，以便核对源数据。先用严格解码定位问题，再用 `surrogateescape` 比较一次往返。这个实验只处理名字的表示，无需在磁盘上创建这个文件名。

```python
import os
import sys
from codecs import lookup


raw_name = b'legacy-\xff.txt'
try:
    raw_name.decode('utf-8')
except UnicodeDecodeError as error:
    assert raw_name[error.start:error.end] == b'\xff'
else:
    raise AssertionError('FF cannot be decoded as UTF-8')

path_text = raw_name.decode('utf-8', errors='surrogateescape')
assert path_text == 'legacy-\udcff.txt'
assert path_text.encode('utf-8', errors='surrogateescape') == raw_name
assert 'ff' in raw_name.hex(' ').split()

try:
    path_text.encode('utf-8')
except UnicodeEncodeError:
    pass
else:
    raise AssertionError('a surrogate is not a Unicode scalar value')

if (lookup(sys.getfilesystemencoding()).name == 'utf-8'
        and sys.getfilesystemencodeerrors() == 'surrogateescape'):
    assert os.fsdecode(raw_name) == path_text
    assert os.fsencode(path_text) == raw_name
```

`U+DCFF` 在这里是 `FF` 的临时表示。需要把原名字交回支持该约定的路径接口时，就沿用匹配的编解码器和错误处理规则。导出普通文本日志时可以记录文件名的十六进制字节，保留无歧义的证据。即使转换能往返，文件系统仍可能拒绝该名字。例如，本机 macOS 的路径编解码允许这种往返，实验所在文件系统却拒绝创建这个名字。 [PEP 383](https://peps.python.org/pep-0383/) · [Python 标准库 · 文件系统编码](https://docs.python.org/3.10/library/os.html#file-names-command-line-arguments-and-environment-variables)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-97de5cf34b-1/">字符串表示与格式化</a>
