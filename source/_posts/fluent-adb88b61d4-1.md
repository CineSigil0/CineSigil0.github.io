---
title: 乱码和编码异常怎么排查
date: '2026-12-05 08:03:00'
description: Python 学习笔记，乱码和编码异常怎么排查。
cover: /images/covers/fluent-adb88b61d4-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: f8d5b9257c941652
obsidian_day: '2026-12-05'
obsidian_order: 64
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>卡拉卡拉（第一世代）</li><li>嘎啦嘎啦（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-da6bfa8260-1/#%E7%90%86%E8%A7%A3%E7%BC%96%E7%A0%81%E5%92%8C%E8%A7%A3%E7%A0%81%E9%97%AE%E9%A2%98">编解码问题</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ade5187291-1/">先修 · 编码边界</a>

| 现象 | 阶段 | 先检查什么 |
| --- | --- | --- |
| `UnicodeDecodeError` | 字节转文本 | 输入文件的原字节、编码约定和 BOM |
| `UnicodeEncodeError` | 文本转字节 | 输出使用的编码能否表示该字符 |
| 显示成 `cafÃ©` | 可能已用错编码成功解码 | 对照原始十六进制字节及来源元数据 |
| 正确码点显示为方框 | 可能是字体缺少字形 | `ord` 查码点，换字体或终端核对 |

严格解码失败能排除一种编码。成功解码只说明这份字节可以由该编码解释。一个文件可能恰好在多个编码中都有效，最终依据仍是来源的协议或约定。

## 工程案例 · 先复现乱码，再判定错误方向

```python
source = b"caf\xc3\xa9"
assert source.hex(" ") == "63 61 66 c3 a9"
assert source.decode("cp1252") == "cafÃ©"
assert source.decode("utf-8") == "café"

try:
    "商品".encode("cp1252")
except UnicodeEncodeError as error:
    assert error.object[error.start:error.end] == "商品"
else:
    raise AssertionError("该编码无法表示这两个字符")
```


<details class="fluent-callout" data-kind="solution"><summary>解析</summary>

前半段的字节在 CP1252 中各自有合法解释，错在所选编码。后半段已经拿到了正确文本，失败发生在写出阶段，输入文件无须重读。把数据入口或出口的编码按实际协议修正，并保留原始文件以便核验。`errors='ignore'` 会跳过数据，无法用于证明已修复。

</details>


[Python 标准库 · 编解码错误处理](https://docs.python.org/3.10/library/codecs.html#error-handlers)

## 工程案例 · 比较无 BOM 的字节解码与文本流

有个旧文件通过格式文档约定了 UTF-16 和字节序，但内容开头没有 BOM。为了让实验也能在不同字节序的机器上运行，这里用本机字节序构造该文件，比较三种读取方式。

```python
import sys
from codecs import BOM_UTF16
from pathlib import Path
from tempfile import TemporaryDirectory


text = 'El Niño'
explicit = 'utf-16-le' if sys.byteorder == 'little' else 'utf-16-be'
raw = text.encode(explicit)
assert raw.decode('utf-16') == text

with TemporaryDirectory() as directory:
    path = Path(directory) / 'report.txt'
    path.write_bytes(raw)
    try:
        path.read_text(encoding='utf-16')
    except UnicodeError as error:
        assert 'BOM' in str(error)
    else:
        raise AssertionError('the UTF-16 stream should require a BOM')

    assert path.read_text(encoding=explicit) == text

    path.write_bytes(BOM_UTF16 + raw)
    assert path.read_text(encoding='utf-16') == text
    assert path.read_text(encoding=explicit) == '\ufeff' + text
```

`bytes.decode('utf-16')` 一次收到完整数据。没有 BOM 时，CPython 在这条路径上用本机字节序。文本流按块解码，`utf-16` 增量解码器用开头的 BOM 决定后续字节序，因此无 BOM 的测试文件会报错。有 BOM 时，`utf-16` 文本流会将它从结果中去掉。固定端序的解码器则把这组字节保留为 `U+FEFF`。实际项目应先确认文件格式指定的字节序与 BOM 规则，再选读取入口。 [Python 标准库 · UTF 编码](https://docs.python.org/3.10/library/codecs.html#encodings-and-unicode)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0f7eef0102-1/">描述符的字段命名与实例存储</a>
