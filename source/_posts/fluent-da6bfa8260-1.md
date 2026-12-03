---
title: 第 4 章 Unicode 文本与字节
date: '2026-11-30 08:07:00'
description: Python 学习笔记，第 4 章 Unicode 文本与字节。
cover: /images/covers/fluent-da6bfa8260-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: be87056dc7213f67
obsidian_day: '2026-11-30'
obsidian_order: 8
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>懒人獭（第三世代）</li><li>过动猿（第三世代）</li><li>请假王（第三世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e33d0a8ebf-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3cc2f7b41c-1/">下一章</a>

## 字符、字节与编码转换

### 本章重点线索

- 从 `café` 的 4 个码点和 5 个 UTF-8 字节出发，追踪 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-da6bfa8260-1/#%E5%AD%97%E7%AC%A6%E9%97%AE%E9%A2%98">编码、解码</a> 的方向。
- 用 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-da6bfa8260-1/#%E7%90%86%E8%A7%A3%E7%BC%96%E7%A0%81%E5%92%8C%E8%A7%A3%E7%A0%81%E9%97%AE%E9%A2%98">异常类型和原始字节</a> 判断问题发生在读入还是写出，再用 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-da6bfa8260-1/#%E5%A4%84%E7%90%86%E6%96%87%E6%9C%AC%E6%96%87%E4%BB%B6">Unicode 三明治</a> 管理 I/O 边界。
- 用 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-da6bfa8260-1/#%E8%A7%84%E8%8C%83%E5%8C%96-Unicode-%E6%96%87%E6%9C%AC">规范化</a> 和大小写折叠做匹配，用 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-da6bfa8260-1/#%E6%8E%92%E5%BA%8F-Unicode-%E6%96%87%E6%9C%AC">排序规则</a> 处理人类语言的顺序。
- 看同一个 API 怎样分别处理 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-da6bfa8260-1/#%E6%8E%A5%E5%8F%97%E6%96%87%E6%9C%AC%E5%92%8C%E5%AD%97%E8%8A%82%E7%9A%84%E5%8F%8C%E6%A8%A1%E5%BC%8F-API">str 和 bytes</a>，避免正则与文件路径混用。

> 人使用文本，计算机使用字节。
>
> ——Esther Nam、Travis Fischer，PyCon 2014 演讲《Character Encoding and Unicode in Python》第 12 张幻灯片

Python 3 把用于表达文本的字符串，与原始字节组成的序列明确区分开来。字节序列隐式转换成 Unicode 文本的时代已经过去。本章讨论 Unicode 字符串、二进制序列，以及在两者之间转换所用的编码。

有些工作似乎无需懂 Unicode，但 `str` 和 `bytes` 的界线终究会遇到。二进制序列类型还提供了 Python 2 那个用途广泛的 `str` 所没有的一些功能。

本章依次讨论这些主题。

- 字符、码点及字节表示。
- 二进制序列 `bytes`、`bytearray` 和 `memoryview` 的特性。
- 能覆盖 Unicode 的编码，以及面向传统字符集的编码。
- 避免及处理编码错误。
- 文本文件的处理方式。
- 默认编码的陷阱与标准输入输出的问题。
- 用规范化可靠地比较 Unicode 文本。
- 规范化、大小写折叠和直接去除变音符号的辅助函数。
- 用 `locale` 和 `pyuca` 按照语言规则排序。
- Unicode 数据库中的字符元数据。
- 同时支持 `str` 和 `bytes` 的双模式 API。

### 本章有哪些新增内容

Python 3 对 Unicode 的支持一直比较全面和稳定。第二版最显著的新增内容是「按名称查找字符」，介绍如何用命令行工具从 Unicode 数据库找到带圈数字或微笑猫脸。Windows 上自 Python 3.6 起的改进也值得一提，见「留意默认编码」。

先从字符、码点和字节这些基本概念讲起。


<aside class="fluent-callout" data-kind="note"><strong>配套阅读</strong>

第二版扩充了 `struct` 一节，改在配套网站发布。另一篇文章展示如何组合 Unicode 字符，形成国旗、彩虹旗、不同肤色的人物以及多样的家庭图标。 [用 struct 解析二进制记录](https://www.fluentpython.com/extra/parsing-binary-struct/) · [组合多字符表情符号](https://www.fluentpython.com/extra/multi-character-emojis/)

</aside>


### 字符问题

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-782fb18381-1/#%E6%96%87%E6%9C%AC%E4%B8%8E%E5%AD%97%E8%8A%82">常用文本操作速查</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ade5187291-1/">概念 · 字符、码点与编码边界</a>

说字符串是字符序列并不难，难处在于怎样定义「字符」。作者在 2021 年写作时，以 Unicode 字符为定义「字符」的最佳出发点。Python 3 的 `str` 按码点索引，类似 Python 2 的 `unicode`，而 Python 2 的 `str` 按原始字节存储。

Unicode 标准把字符的标识与字节表示分开。

- **码点**是 0 到 1,114,111 的整数。在标准里用 `U+` 加 4 至 6 位十六进制数字表示，范围为 `U+0000` 至 `U+10FFFF`。字母 A 是 `U+0041`，欧元符号是 `U+20AC`，高音谱号是 `U+1D11E`。以 Python 3.10.0b4 所用 Unicode 13.0.0 为例，约 13% 的码点已分配给字符。
- **字节表示**依编码而异。编码规定如何在码点与字节序列之间转换。A 的 UTF-8 编码是 `41`，UTF-16LE 是 `41 00`。欧元符号的 UTF-8 编码是 `E2 82 AC`，UTF-16LE 则是 `AC 20`。

把码点转为字节叫**编码**，把字节转为码点叫**解码**。

**示例 4-1 · 编码与解码**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; s = &#39;café&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; len(s)</span>
<span class="terminal-output">4</span>
<span class="terminal-input">&gt;&gt;&gt; b = s.encode(&#39;utf8&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; b</span>
<span class="terminal-output">b&#39;caf\xc3\xa9&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; len(b)</span>
<span class="terminal-output">5</span>
<span class="terminal-input">&gt;&gt;&gt; b.decode(&#39;utf8&#39;)</span>
<span class="terminal-output">&#39;café&#39;</span></code></pre>


文本中的 `é` 是一个码点，UTF-8 用两个字节表示它。因此 `len(s)` 是 4，`len(b)` 是 5。`bytes` 字面量有 `b` 前缀。用相同编码解码得到原字符串。


<aside class="fluent-callout" data-kind="tip"><strong>记住方向</strong>

字节是存储和传输的形式。读入字节时用 `.decode()` 得到文本，写出文本时用 `.encode()` 得到字节。可以这样记：字节序列可能像机器转储一样难读，解码就是把这些字节读成人能理解的文本。人眼看到的一个字形也可能由多个码点组成。

</aside>


Python 3 的 `str` 大致是 Python 2 `unicode` 的延续，`bytes` 则与以前的 `str` 有多处差别，还有其近亲 `bytearray`。先看看二进制序列本身。

### 字节基础

`bytes` 是 Python 3 的不可变二进制序列，`bytearray` 是可变的二进制序列，自 Python 2.6 起提供。Python 2.6 和 2.7 也有 `bytes` 这个名字，它只是 `str` 的别名。有些文档用「字节串」统称两者，原书尽量用具体类型名。

这两种序列中的单项是 0 到 255 的整数。切片返回同类二进制序列，哪怕只切出一个字节。

**示例 4-2 · 用 bytes 和 bytearray 表示五个字节**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; cafe = bytes(&#39;café&#39;, encoding=&#39;utf_8&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; cafe</span>
<span class="terminal-output">b&#39;caf\xc3\xa9&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; cafe[0]</span>
<span class="terminal-output">99</span>
<span class="terminal-input">&gt;&gt;&gt; cafe[:1]</span>
<span class="terminal-output">b&#39;c&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; cafe_arr = bytearray(cafe)</span>
<span class="terminal-input">&gt;&gt;&gt; cafe_arr</span>
<span class="terminal-output">bytearray(b&#39;caf\xc3\xa9&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; cafe_arr[-1:]</span>
<span class="terminal-output">bytearray(b&#39;\xa9&#39;)</span></code></pre>


`bytearray` 没有独立字面量语法，显示时采用包住 `bytes` 字面量的构造器形式。`bytes` 的切片仍是 `bytes`，即使只截取一个字节；`bytearray` 的切片同样保留自己的类型。以下标取单项时，两种类型都返回整数。这里容易混淆，是因为非空字符串的 `s[0] == s[:1]`，其中单项本身就是长度为一的字符串。对列表、元组等常见序列，单项索引取元素，切片则返回由选中元素组成的序列。

二进制序列按如下规则显示。

- 字节值 32 至 126 使用可打印 ASCII，从空格到波浪号。
- 制表、换行、回车和反斜杠显示为 `\t`、`\n`、`\r` 和 `\\`。
- 两种引号都存在时，表示通常用单引号包住，内部单引号加反斜杠。Unicode 把 ASCII 的 `'` 命名为 APOSTROPHE，排版用左右单引号分别是 `U+2018` 和 `U+2019`。
- 其他字节使用十六进制转义，例如 `\x00` 是空字节。

所以示例中前三个字节显示为 `caf`，后两个显示为转义。两种二进制序列支持 `endswith`、`replace`、`strip`、`translate`、`upper` 等熟悉的操作。需要传入匹配串、替换串等数据时，相应参数也要使用字节。需要文本格式化或 Unicode 数据的方法，例如 `format`、`format_map`、`casefold`、`isdecimal`、`isidentifier`、`isnumeric`、`isprintable` 和 `encode`，属于 `str`。若正则表达式本身也是字节序列，`re` 就能处理二进制序列。Python 3.0 至 3.4 的二进制序列没有百分号格式化，Python 3.5 恢复了它。原书提到，早期不支持这项操作，让处理二进制数据的开发者颇为不便。 [PEP 461](https://peps.python.org/pep-0461/)

`bytes` 与 `bytearray` 都有 `fromhex` 类方法，可读取由十六进制数字对组成、可用空格隔开的文本。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; bytes.fromhex(&#39;31 4B CE A9&#39;)</span>
<span class="terminal-output">b&#39;1K\xce\xa9&#39;</span></code></pre>


构造这两种对象可以传入带编码参数的 `str`、产生 0 至 255 范围内整数的可迭代对象，或支持缓冲区协议的对象，例如 `bytes`、`bytearray`、`memoryview`、`array.array`。


<aside class="fluent-callout" data-kind="note"><strong>学习补注</strong>

原书在讨论 PEP 467 时称，这个调用形式自 Python 3.5 起被弃用，到 3.6 被移除。CPython 3.10 的实测结果与此说法不符：`bytes(3)` 和 `bytearray(3)` 仍会创建含三个零字节的对象。 [内置函数与类型](https://docs.python.org/3.10/library/functions.html#bytes)

</aside>


从缓冲区获取字节属于较低层的操作，有时涉及对底层类型的重新解释。

**示例 4-3 · 从数组的原始数据构造 bytes**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import array</span>
<span class="terminal-input">&gt;&gt;&gt; numbers = array.array(&#39;h&#39;, [-2, -1, 0, 1, 2])</span>
<span class="terminal-input">&gt;&gt;&gt; octets = bytes(numbers)</span>
<span class="terminal-input">&gt;&gt;&gt; octets</span>
<span class="terminal-output">b&#39;\xfe\xff\xff\xff\x00\x00\x01\x00\x02\x00&#39;</span></code></pre>


这里 `h` 表示有符号短整数。原书所用平台上每个短整数占 16 位，其字节序为小端。可用 `numbers.itemsize` 和 `sys.byteorder` 查本机条件。示例把数组数据复制成十个字节。需要共享底层内存时，可以用 `memoryview`，见第二章。若把现有的同一个不可变 `bytes` 传给 `bytes()`，实现可以复用原对象。

### 基本编码器与解码器

Python 包含一百多种编解码器（codec），负责文本和字节互转。编码名如 `utf_8` 常有 `utf8`、`utf-8` 和 `U8` 等别名，可传给 `open()`、`str.encode()` 和 `bytes.decode()`。

**示例 4-4 · 用三种编码表示同一文本**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; for codec in [&#39;latin_1&#39;, &#39;utf_8&#39;, &#39;utf_16&#39;]:</span>
<span class="terminal-input">...     print(codec, &#39;El Niño&#39;.encode(codec), sep=&#39;\t&#39;)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">latin_1 b&#39;El Ni\xf1o&#39;</span>
<span class="terminal-output">utf_8   b&#39;El Ni\xc3\xb1o&#39;</span>
<span class="terminal-output">utf_16  b&#39;\xff\xfeE\x00l\x00 \x00N\x00i\x00\xf1\x00o\x00&#39;</span></code></pre>


图 4-1 对比从 A 到高音谱号等不同字符在七种编码中的表示。最后三种编码可以使用多个字节，字符所占字节数也可能不同。

<img src="/images/fluent-python/485e7c38ea6e4e21.webp" alt="图4-1 不同编码的字节表示">

*图 4-1 · 字符、码点与编码的关系。插图用 A 比较三种 UTF 编码，其中 UTF-32LE 是补充对照。下表重现原图的七种编码。星号表示该编码无法表示这个字符。*

| 字符 | 码点 | ASCII | Latin-1 | CP1252 | CP437 | GB2312 | UTF-8 | UTF-16LE |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `A` | `U+0041` | `41` | `41` | `41` | `41` | `41` | `41` | `41 00` |
| `¿` | `U+00BF` | `*` | `BF` | `BF` | `A8` | `*` | `C2 BF` | `BF 00` |
| `Ã` | `U+00C3` | `*` | `C3` | `C3` | `*` | `*` | `C3 83` | `C3 00` |
| `á` | `U+00E1` | `*` | `E1` | `E1` | `A0` | `A8 A2` | `C3 A1` | `E1 00` |
| `Ω` | `U+03A9` | `*` | `*` | `*` | `EA` | `A6 B8` | `CE A9` | `A9 03` |
| `ڿ` | `U+06BF` | `*` | `*` | `*` | `*` | `*` | `DA BF` | `BF 06` |
| `“` | `U+201C` | `*` | `*` | `93` | `*` | `A1 B0` | `E2 80 9C` | `1C 20` |
| `€` | `U+20AC` | `*` | `*` | `80` | `*` | `*` | `E2 82 AC` | `AC 20` |
| `┌` | `U+250C` | `*` | `*` | `*` | `DA` | `A9 B0` | `E2 94 8C` | `0C 25` |
| `气` | `U+6C14` | `*` | `*` | `*` | `*` | `C6 F8` | `E6 B0 94` | `14 6C` |
| `氣` | `U+6C23` | `*` | `*` | `*` | `*` | `*` | `E6 B0 A3` | `23 6C` |
| `𝄞` | `U+1D11E` | `*` | `*` | `*` | `*` | `*` | `F0 9D 84 9E` | `34 D8 1E DD` |

表中的星号显示，ASCII 和 GB2312 等编码只能表示一部分 Unicode 字符。UTF 系列编码可以处理整个 Unicode 标量值范围。代理码点是定义 UTF-16 结构用的特殊范围，单独出现时不是 Unicode 标量值。

- **Latin-1**（`iso8859_1`）是理解 CP1252 等编码的基础。它的字节值直接对应同值的 Unicode 码点。
- **CP1252** 是微软设计的西欧编码。与 Latin-1 的主要区别在 `80` 至 `9F`，这一区间有弯引号、欧元符号等附加字符。部分 Windows 程序称它为「ANSI」，它并非 ANSI 标准。
- **CP437** 是原始 IBM PC 字符集，包含绘制边框的字符，与后来出现的 Latin-1 不兼容。
- **GB2312** 是中国大陆用于编码简体汉字的传统标准，也是曾在亚洲语言环境中广为部署的多种多字节编码之一。
- **UTF-8** 是 Web 上占主导地位的编码。原书引用的 W3Techs 数据为 2021 年 7 月约 97%，第一版写作时在 2014 年 9 月约为 81.4%。
- **UTF-16LE** 是 UTF-16 的小端形式。超出 `U+FFFF` 的码点用一对代理码元表示。


<aside class="fluent-callout" data-kind="note"><strong>笔记</strong>

UTF-16 于 1996 年取代了只能表示 `U+FFFF` 以内码点的 UCS-2。旧系统仍可能使用 UCS-2。按原书 2021 年的统计，当时超过 57% 的已分配码点在 `U+FFFF` 以上，其中有不少表情符号。

</aside>


## 编解码异常与文本文件

### 理解编码和解码问题

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-adb88b61d4-1/">概念 · 乱码和编码异常怎么排查</a>

Python 有通用的 `UnicodeError`，但通常会抛出更具体的异常。从 `str` 转字节遇到问题是 `UnicodeEncodeError`，从字节读取 `str` 遇到问题是 `UnicodeDecodeError`。加载编码不符合预期的 Python 源码还可能引发 `SyntaxError`。


<aside class="fluent-callout" data-kind="tip"><strong>先看异常类型</strong>

先弄清异常发生在编码、解码，还是加载源码时，才能判断该检查输入字节、目标编码，还是源文件的编码声明。

</aside>


#### 处理 UnicodeEncodeError

多数非 UTF 编码只支持 Unicode 的一部分字符。目标编码不能表示某一字符时，默认处理器 `strict` 会抛出 `UnicodeEncodeError`。可以用 `errors` 参数指定处理方法。

**示例 4-5 · 编码成功与错误处理**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; city = &#39;São Paulo&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; city.encode(&#39;utf_8&#39;)</span>
<span class="terminal-output">b&#39;S\xc3\xa3o Paulo&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; city.encode(&#39;utf_16&#39;)</span>
<span class="terminal-output">b&#39;\xff\xfeS\x00\xe3\x00o\x00 \x00P\x00a\x00u\x00l\x00o\x00&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; city.encode(&#39;iso8859_1&#39;)</span>
<span class="terminal-output">b&#39;S\xe3o Paulo&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; city.encode(&#39;cp437&#39;)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">UnicodeEncodeError: &#39;charmap&#39; codec can&#39;t encode character &#39;\xe3&#39; in position 1: character maps to &lt;undefined&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; city.encode(&#39;cp437&#39;, errors=&#39;ignore&#39;)</span>
<span class="terminal-output">b&#39;So Paulo&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; city.encode(&#39;cp437&#39;, errors=&#39;replace&#39;)</span>
<span class="terminal-output">b&#39;S?o Paulo&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; city.encode(&#39;cp437&#39;, errors=&#39;xmlcharrefreplace&#39;)</span>
<span class="terminal-output">b&#39;S&amp;#227;o Paulo&#39;</span></code></pre>


这个例子的 UTF 编码器与 Latin-1 都能表示 `São Paulo`。CP437 无法表示 `ã`，默认的 `strict` 错误处理器因此抛出 `UnicodeEncodeError`。`ignore` 会悄悄删除无法编码的字符，`replace` 会以问号替换，仍会丢失数据。`xmlcharrefreplace` 改用 XML 数字字符引用，只有接收方理解这一记法时才能读回原义。


<aside class="fluent-callout" data-kind="note"><strong>笔记</strong>

`codecs.register_error(name, handler)` 将名称和处理函数注册到编解码器系统中。随后可把这个名称传给 `errors`。处理函数会收到异常对象，并按协议给出替代内容及继续处理的位置，或重新抛出异常。 [Python 标准库 · 错误处理器](https://docs.python.org/3.10/library/codecs.html#error-handlers)

</aside>


绝大多数常见编码都能表示 ASCII 字符。Python 3.7 加入 `str.isascii()`，用于检查字符串是否只含 ASCII 码点。能表示这些字符不等于会输出相同字节，例如 UTF-16 与 ASCII 的字节布局不同。

#### 处理 UnicodeDecodeError

并非每个字节都是合法 ASCII，也并非任意字节组合都符合 UTF-8 或 UTF-16。按其中一种编码解码时，遇到不合规则的序列就会抛出 `UnicodeDecodeError`。

Latin-1、KOI8-R 等传统单字节编码为每个字节值都规定了对应字符，即使给它们随机噪声，也能得到一串字符。原书还举了 CP1252，但 Python 的 CP1252 编解码器有未定义的字节，例如 `0x81`，用默认的 `strict` 解码会报错。因此，解码没有报错只能说明字节符合当前解码器的规则，结果仍可能是乱码。乱码也被叫作 *gremlins* 或日语 *mojibake*（文字化け，字面意思是「文字变了样」）。

**示例 4-6 · 用不同编码从字节解码，观察成功、乱码和异常**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; octets = b&#39;Montr\xe9al&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; octets.decode(&#39;cp1252&#39;)</span>
<span class="terminal-output">&#39;Montréal&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; octets.decode(&#39;iso8859_7&#39;)</span>
<span class="terminal-output">&#39;Montrιal&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; octets.decode(&#39;koi8_r&#39;)</span>
<span class="terminal-output">&#39;MontrИal&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; octets.decode(&#39;utf_8&#39;)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">UnicodeDecodeError: &#39;utf-8&#39; codec can&#39;t decode byte 0xe9 in position 5: invalid continuation byte</span>
<span class="terminal-input">&gt;&gt;&gt; octets.decode(&#39;utf_8&#39;, errors=&#39;replace&#39;)</span>
<span class="terminal-output">&#39;Montr�al&#39;</span></code></pre>


这些是「Montréal」用 Latin-1 编码的字节。`E9` 在 CP1252 中同样表示 `é`，在希腊编码 ISO-8859-7 中表示 `ι`，在俄语编码 KOI8-R 中表示 `И`。UTF-8 则拒绝这段序列。以 `replace` 解码时，`E9` 被换成 Unicode 的替换字符 `U+FFFD`（�），用来标出原字符无法确定的位置。

#### 以意外编码加载模块时的 SyntaxError

Python 3 源码默认采用 UTF-8，如同 Python 2 默认采用 ASCII。如果 `.py` 文件包含无效 UTF-8 字节，且没有声明编码，可能出现以下提示。

```text
SyntaxError: Non-UTF-8 code starting with '\xe1' in file ola.py on line 1, but no encoding declared; see https://python.org/dev/peps/pep-0263/ for details
```

一种常见情况是打开用 CP1252 保存的旧 Windows 源文件。即便在 Windows 运行 Python 3，源码的默认编码也是 UTF-8。可以如示例所示，在文件开头声明实际编码。

**示例 4-7 · ola.py，以葡萄牙语打印 Hello, World!**

```python
# coding: cp1252

print('Olá, Mundo!')
```

这个声明要求文件本身确实以 CP1252 保存。将示例直接粘贴到以 UTF-8 保存的编辑器却保留这行声明，解释器会按 CP1252 读取文件，输出里的 `á` 就可能变成 `Ã¡`。编辑旧源码时，更通用的办法是先按原编码正确解码，再将文件转存为 UTF-8，然后移除旧声明。原书也建议使用支持 UTF-8 的编辑器。文件的来源编码不明时，接下来的问题就与处理其他未知文本文件相同。

#### 如何判断字节序列的编码

只看字节通常无法唯一确定编码，最好由发送方或文件格式明确告诉你。HTTP 和 XML 等协议与格式可以用标头提供编码信息。若有超过 127 的字节，便可排除 ASCII。UTF-8 与 UTF-16 也会排除某些不符合结构的字节序列。


<aside class="fluent-callout" data-kind="note"><strong>Leonardo Rochael 的经验</strong>

UTF-8 多字节序列的字节模式受限，还不会在序列内部用到 ASCII 字节。含有大于 127 的字节、同时又能通过 UTF-8 严格解码的数据，很可能采用 UTF-8，因为其他编码的文本碰巧符合这些位模式的机会较小。审阅者在接入一些连着旧后端的巴西在线服务时，先试 UTF-8，捕获 `UnicodeDecodeError` 后再试 CP1252。他说，这个做法不漂亮，但在当时的服务上管用。这样的回退依赖具体数据来源，不能从成功解码推导出编码必然正确。

</aside>


若已知二进制数据装的是人类文本，可以结合语言习惯和统计特征猜测编码。例如，普通文本里大量出现空字节，可能是 UTF-16 或 UTF-32。`20 00` 经常出现时，按小端解释是很常见的空格 `U+0020`，按大端解释则是较少见的宽空格 `U+2000`，Unicode 名称为 EN QUAD。

Chardet 就用这类启发式规则来猜测编码，原书版本有三十多种候选。它既是 Python 库，也提供 `chardetect` 命令。原书对本章源文件运行时得到如下结果。


<pre class="fluent-terminal"><code><span class="terminal-input">$ chardetect 04-text-byte.asciidoc</span>
<span class="terminal-output">04-text-byte.asciidoc: utf-8 with confidence 0.99</span></code></pre>


一般来说，编码后的文本不在字节里直接写明编码，但 UTF 格式有时会在正文前加字节序标记。

#### BOM：有用的编码标记

示例 4-4 的 UTF-16 结果开头有两个额外字节。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; u16 = &#39;El Niño&#39;.encode(&#39;utf_16&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; u16</span>
<span class="terminal-output">b&#39;\xff\xfeE\x00l\x00 \x00N\x00i\x00\xf1\x00o\x00&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; list(u16)</span>
<span class="terminal-output">[255, 254, 69, 0, 108, 0, 32, 0, 78, 0, 105, 0, 241, 0, 111, 0]</span></code></pre>


开头的 `FF FE` 是 BOM（byte-order mark，字节序标记）。这里的结果来自原书所用的 Intel 小端机器，标记告诉读端应按小端解读随后的 UTF-16 码元。在这种 UTF-16 表示中，每个 16 位码元的低位字节在前。字母 E 对应十进制 69，排成 `69, 0`，在字节序列的偏移 2 和 3；大端排列为 `0, 69`。

BOM 使用不可见字符 `U+FEFF` 的编码表示。它的 Unicode 名称是 ZERO WIDTH NO-BREAK SPACE，即零宽不换行空格。若将 `FF FE` 按大端读，会得到保留的非字符码点 `U+FFFE`，这有助于解码器判断字节序。显式使用 `utf_16le` 或 `utf_16be` 时，编码器不会自动添加 BOM。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; u16le = &#39;El Niño&#39;.encode(&#39;utf_16le&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; list(u16le)</span>
<span class="terminal-output">[69, 0, 108, 0, 32, 0, 78, 0, 105, 0, 241, 0, 111, 0]</span>
<span class="terminal-input">&gt;&gt;&gt; u16be = &#39;El Niño&#39;.encode(&#39;utf_16be&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; list(u16be)</span>
<span class="terminal-output">[0, 69, 0, 108, 0, 32, 0, 78, 0, 105, 0, 241, 0, 111]</span></code></pre>


自动处理字节序的 UTF-16 解码器会消耗开头的 BOM，使其不出现在正文中。Unicode 规范对无 BOM、也无其他字节序信息的 UTF-16 给出大端默认值，但实践中也有无 BOM 的小端文件。读这类数据时要遵照格式约定，必要时显式指定 LE 或 BE。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 同一份字节，解码入口不同</strong>

CPython 的普通 `bytes.decode('utf-16')` 可以按本机字节序解释无 BOM 的输入，文本流使用的增量解码器则会要求 BOM。若文件格式规定使用小端或大端，可直接指定对应的编解码器。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-adb88b61d4-1/#%E5%B7%A5%E7%A8%8B%E6%A1%88%E4%BE%8B-%C2%B7-%E6%AF%94%E8%BE%83%E6%97%A0-BOM-%E7%9A%84%E5%AD%97%E8%8A%82%E8%A7%A3%E7%A0%81%E4%B8%8E%E6%96%87%E6%9C%AC%E6%B5%81">UTF-16 解码实操</a>，用同一份字节核对这两条路径。

</aside>


UTF-16、UTF-32 的码元跨多个字节，才需要考虑这种字节顺序。UTF-8 在不同机器上产生同样的字节序列，无需 BOM 来决定字节序。原书以记事本和 Excel 为例，说明部分 Windows 软件曾添加或依靠这个签名判断文本是不是 UTF-8，缺少签名时可能回退到系统代码页。Python 称这种带签名的编码为 `utf-8-sig`。开头的 `EF BB BF` 正是 `U+FEFF` 对应的三个 UTF-8 字节。


<aside class="fluent-callout" data-kind="tip"><strong>Caleb 关于 UTF-8-SIG 的建议</strong>

技术审阅者 Caleb Hattingh 建议，明知文件是 UTF-8 时，也可以用 `utf-8-sig` 读取。`utf-8-sig` 能读取带或不带 BOM 的文件，带 BOM 时会自动跳过它。原书建议通用输出使用 UTF-8。Unix 脚本由 `#!/usr/bin/env python3` 启动时，最前面必须是 `#!`，在它前面插入 BOM 会破坏这个约定。目标应用明确需要签名时，可按它的要求导出 `utf-8-sig`。原书援引 `codecs` 文档，通常应避免在 UTF-8 输出里加 BOM。

</aside>


### 处理文本文件

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ade5187291-1/">概念 · 字符、码点与编码边界</a>

处理文本输入输出的一种实践是 **Unicode 三明治**。这个叫法来自 Ned Batchelder 在 2012 年 PyCon US 的演讲《Pragmatic Unicode》。读入时尽早把字节解码成 `str`，例如打开文件时就进行解码。中间的业务逻辑处理 `str`。输出时尽可能在边界将 `str` 编码成字节。Web 框架多采用这种结构。例如，Django 会处理响应文本的编码，通常采用 UTF-8，视图一般无需手动生成字节。

<img src="/images/fluent-python/1218f19a199d52cd.webp" alt="图4-2 Unicode 三明治">

*图 4-2 · Unicode 三明治。输入边界执行 bytes → str，内部处理文本，输出边界执行 str → bytes。*

Python 3 的 `open()` 在文本模式下负责解码和编码，`read()` 返回 `str`，`write(text)` 也接收 `str`。看似简单，默认编码仍可能导致跨平台问题。

**示例 4-8 · 与平台默认编码有关的乱码**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; open(&#39;cafe.txt&#39;, &#39;w&#39;, encoding=&#39;utf_8&#39;).write(&#39;café&#39;)</span>
<span class="terminal-output">4</span>
<span class="terminal-input">&gt;&gt;&gt; open(&#39;cafe.txt&#39;).read()</span>
<span class="terminal-output">&#39;cafÃ©&#39;</span></code></pre>


写入时声明了 UTF-8，读回时却省略了编码。原书实测使用 64 位 Python 3.8.1、Windows 10（构建号 18363），默认按 CP1252 读文件，因而把 `C3 A9` 当成 `Ã©`。在默认 UTF-8 的系统上，同样代码往往恰好有效。若读写均省略编码，同一台机器上可能正常，但不同平台或区域设置可能让文件字节不同。


<aside class="fluent-callout" data-kind="tip"><strong>提示</strong>

要让程序在不同机器上或不同时候处理同样格式的文件，应在读写时显式指定 `encoding=`，让它与文件约定一致。同一台机器的区域设置也可能变化。

</aside>


例中写入返回 4，误读却得到 5 个码点。示例 4-9 拆解发生了什么。

**示例 4-9 · 在 Windows 上进一步观察示例 4-8**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; fp = open(&#39;cafe.txt&#39;, &#39;w&#39;, encoding=&#39;utf_8&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; fp</span>
<span class="terminal-output">&lt;_io.TextIOWrapper name=&#39;cafe.txt&#39; mode=&#39;w&#39; encoding=&#39;utf_8&#39;&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; fp.write(&#39;café&#39;)</span>
<span class="terminal-output">4</span>
<span class="terminal-input">&gt;&gt;&gt; fp.close()</span>
<span class="terminal-input">&gt;&gt;&gt; import os</span>
<span class="terminal-input">&gt;&gt;&gt; os.stat(&#39;cafe.txt&#39;).st_size</span>
<span class="terminal-output">5</span>
<span class="terminal-input">&gt;&gt;&gt; fp2 = open(&#39;cafe.txt&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; fp2</span>
<span class="terminal-output">&lt;_io.TextIOWrapper name=&#39;cafe.txt&#39; mode=&#39;r&#39; encoding=&#39;cp1252&#39;&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; fp2.encoding</span>
<span class="terminal-output">&#39;cp1252&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; fp2.read()</span>
<span class="terminal-output">&#39;cafÃ©&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; fp3 = open(&#39;cafe.txt&#39;, encoding=&#39;utf_8&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; fp3</span>
<span class="terminal-output">&lt;_io.TextIOWrapper name=&#39;cafe.txt&#39; mode=&#39;r&#39; encoding=&#39;utf_8&#39;&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; fp3.read()</span>
<span class="terminal-output">&#39;café&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; fp4 = open(&#39;cafe.txt&#39;, &#39;rb&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; fp4</span>
<span class="terminal-output">&lt;_io.BufferedReader name=&#39;cafe.txt&#39;&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; fp4.read()</span>
<span class="terminal-output">b&#39;caf\xc3\xa9&#39;</span></code></pre>


文本模式返回 `TextIOWrapper`，可用 `.encoding` 查看采用的编码。`write` 返回写入的码点数，`os.stat` 查询文件的字节数。示例中 `é` 用两个 UTF-8 字节 `C3 A9` 表示。用 Windows CP1252 读时，`C3` 被解为带波浪号的大写 A「Ã」，`A9` 被解为版权符号「©」。用 UTF-8 重读即可得到原来的四个码点。`rb` 则返回二进制缓冲读取器，读取结果是原始 `bytes`。写独立脚本时，可用 `with` 及时关闭文件。

原书建议普通文本处理使用文本模式，把二进制模式留给图像等二进制文件，以及确实需要检查原始字节的步骤。若要猜测来源不明的文本编码，可先尝试前文介绍的 Chardet，再用数据来源的约定核对。

#### 留意默认编码

多项设置会影响 Python 的 I/O 默认编码。示例 4-10 用一组固定表达式查看它们。

**示例 4-10 · default_encodings.py，查看默认编码**

```python
import locale
import sys

expressions = """
        locale.getpreferredencoding()
        type(my_file)
        my_file.encoding
        sys.stdout.isatty()
        sys.stdout.encoding
        sys.stdin.isatty()
        sys.stdin.encoding
        sys.stderr.isatty()
        sys.stderr.encoding
        sys.getdefaultencoding()
        sys.getfilesystemencoding()
    """

with open('dummy', 'w') as my_file:
    for expression in expressions.split():
        value = eval(expression)
        print(f'{expression:>30} -> {value!r}')
```

原书在 Ubuntu 14.04 到 19.10 与 macOS 10.9 到 10.14 上得到同样的结果。直接在终端运行时，各处使用 UTF-8。


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 default_encodings.py</span>
<span class="terminal-output"> locale.getpreferredencoding() -&gt; &#39;UTF-8&#39;</span>
<span class="terminal-output">                 type(my_file) -&gt; &lt;class &#39;_io.TextIOWrapper&#39;&gt;</span>
<span class="terminal-output">              my_file.encoding -&gt; &#39;UTF-8&#39;</span>
<span class="terminal-output">           sys.stdout.isatty() -&gt; True</span>
<span class="terminal-output">           sys.stdout.encoding -&gt; &#39;utf-8&#39;</span>
<span class="terminal-output">            sys.stdin.isatty() -&gt; True</span>
<span class="terminal-output">            sys.stdin.encoding -&gt; &#39;utf-8&#39;</span>
<span class="terminal-output">           sys.stderr.isatty() -&gt; True</span>
<span class="terminal-output">           sys.stderr.encoding -&gt; &#39;utf-8&#39;</span>
<span class="terminal-output">      sys.getdefaultencoding() -&gt; &#39;utf-8&#39;</span>
<span class="terminal-output">   sys.getfilesystemencoding() -&gt; &#39;utf-8&#39;</span></code></pre>


Windows 的结果则不同。

**示例 4-11 · Windows 10 PowerShell 的默认编码，原书在 cmd.exe 中得到相同结果**


<pre class="fluent-terminal"><code><span class="terminal-input">PS C:\&gt; chcp</span>
<span class="terminal-output">Active code page: 437</span>
<span class="terminal-input">PS C:\&gt; python default_encodings.py</span>
<span class="terminal-output"> locale.getpreferredencoding() -&gt; &#39;cp1252&#39;</span>
<span class="terminal-output">                 type(my_file) -&gt; &lt;class &#39;_io.TextIOWrapper&#39;&gt;</span>
<span class="terminal-output">              my_file.encoding -&gt; &#39;cp1252&#39;</span>
<span class="terminal-output">           sys.stdout.isatty() -&gt; True</span>
<span class="terminal-output">           sys.stdout.encoding -&gt; &#39;utf-8&#39;</span>
<span class="terminal-output">            sys.stdin.isatty() -&gt; True</span>
<span class="terminal-output">            sys.stdin.encoding -&gt; &#39;utf-8&#39;</span>
<span class="terminal-output">           sys.stderr.isatty() -&gt; True</span>
<span class="terminal-output">           sys.stderr.encoding -&gt; &#39;utf-8&#39;</span>
<span class="terminal-output">      sys.getdefaultencoding() -&gt; &#39;utf-8&#39;</span>
<span class="terminal-output">   sys.getfilesystemencoding() -&gt; &#39;utf-8&#39;</span></code></pre>


`chcp` 报告控制台活动代码页 437。这里 `locale.getpreferredencoding()` 返回 CP1252，控制的是示例开文本文件时采用的默认值。输出连接控制台时 `isatty()` 为真，Python 的标准输出报告 UTF-8，和 `chcp` 的结果不同。

第一版记录的 Windows 7 与 Python 3.4 曾出现四种不同的编码。当时标准输入、输出和错误流所报的编码和 `chcp` 显示的活动代码页一致。自 Python 3.6 实现 PEP 528 起，Windows 控制台走支持 Unicode 的新路径。PEP 529 则把 Windows 文件系统编码从 MBCS 改为 UTF-8。能输出 Unicode 字符后，是否能显示出字形仍取决于字体。作者还提到 Windows 1809 改进了控制台的 Unicode 支持。 [PEP 528](https://peps.python.org/pep-0528/) · [PEP 529](https://peps.python.org/pep-0529/) · [Windows 控制台的 Unicode 文本缓冲区](https://devblogs.microsoft.com/commandline/windows-command-line-unicode-and-utf-8-output-text-buffer/)

原书将输出重定向到文件时，`sys.stdout.isatty()` 变为 `False`，机器上的标准输出改用了区域编码 CP1252。标准输入和标准错误仍连接控制台，继续报告 UTF-8。


<pre class="fluent-terminal"><code><span class="terminal-input">PS Z:\&gt; python default_encodings.py &gt; encodings.log</span></code></pre>



<aside class="fluent-callout" data-kind="tip"><strong>用 Unicode 官方名称写字符</strong>

在字符串字面量中，`\N{字符名称}` 可以引用 Unicode 字符。名称写错会触发 `SyntaxError`。示例 4-12 选择这种较长的写法，因为它直接说明所用字符，写错名称也能比写错一个仍然合法的十六进制码点更早发现问题。如果本来还要写一条注释说明码点，这样写并不会增加多少文字。

</aside>


**示例 4-12 · stdout_check.py**

```python
import sys
from unicodedata import name

print(sys.version)
print()
print('sys.stdout.isatty():', sys.stdout.isatty())
print('sys.stdout.encoding:', sys.stdout.encoding)
print()

test_chars = [
    '\N{HORIZONTAL ELLIPSIS}',      # CP1252 有，CP437 无
    '\N{INFINITY}',                 # CP437 有，CP1252 无
    '\N{CIRCLED NUMBER FORTY TWO}', # CP437、CP1252 都没有
]

for char in test_chars:
    print(f'Trying to output {name(char)}:')
    print(char)
```

程序输出当前标准输出的终端状态、编码及三个测试字符：省略号 `…`、无穷符号 `∞`、圈号 42 `㊷`。原书在 PowerShell 或 cmd.exe 上直接运行的结果见图 4-3。

<img src="/images/fluent-python/3863f06389779ff7.webp" alt="图4-3 PowerShell 直接输出">

*图 4-3 · PowerShell 直接运行。下面是原图的关键数据，方框代表当时字体缺少圈号 42 的字形。*


<pre class="fluent-terminal"><code><span class="terminal-input">PS C:\flupy&gt; chcp</span>
<span class="terminal-output">Active code page: 437</span>
<span class="terminal-input">PS C:\flupy&gt; python stdout_check.py</span>
<span class="terminal-output">sys.stdout.isatty(): True</span>
<span class="terminal-output">sys.stdout.encoding: utf-8</span>
<span class="terminal-output"></span>
<span class="terminal-output">Trying to output HORIZONTAL ELLIPSIS:</span>
<span class="terminal-output">…</span>
<span class="terminal-output">Trying to output INFINITY:</span>
<span class="terminal-output">∞</span>
<span class="terminal-output">Trying to output CIRCLED NUMBER FORTY TWO:</span>
<span class="terminal-output">□</span></code></pre>


即使 `chcp` 报 437，Python 仍通过其 UTF-8 控制台通道输出。前两个字形正常出现，最后一个显示为方框但无异常，大概是字体未提供该字形。重定向后结果见图 4-4。

<img src="/images/fluent-python/2e89b24d3d51efdb.webp" alt="图4-4 PowerShell 重定向">

*图 4-4 · 重定向到文件时，原书的标准输出改用 CP1252。在写无穷符号时抛出异常。*


<pre class="fluent-terminal"><code><span class="terminal-input">PS C:\flupy&gt; python stdout_check.py &gt; out.txt</span>
<span class="terminal-error">UnicodeEncodeError: &#39;charmap&#39; codec can&#39;t encode character &#39;\u221e&#39; in position 0: character maps to &lt;undefined&gt;</span>
<span class="terminal-input">PS C:\flupy&gt; type .\out.txt</span>
<span class="terminal-output">sys.stdout.isatty(): False</span>
<span class="terminal-output">sys.stdout.encoding: cp1252</span>
<span class="terminal-output"></span>
<span class="terminal-output">Trying to output HORIZONTAL ELLIPSIS:</span>
<span class="terminal-output">à</span>
<span class="terminal-output">Trying to output INFINITY:</span></code></pre>


CP1252 无法表示 `∞`，所以写到那里失败。作者用 `type` 命令读取 `out.txt`，也提到可以用 VS Code 或 Sublime Text 等 Windows 编辑器查看。原应显示为省略号 `…` 的位置出现了 `à`。同一个字节 `0x85` 在 CP1252 中表示 `…`，在 CP437 中表示 `à`。这解释了为什么用不同代码页读取同一文件时会看到不同的字符。原书的笔记本面向美国市场，其他地区设置可能不同，例如巴西版 Windows 控制台曾默认使用 850。

回顾示例 4-11 时，要区分下面四种编码设置。

- **文件内容** 文本模式省略 `encoding` 时，默认值由平台、区域设置和 UTF-8 模式等因素决定。示例中的区域首选值为 CP1252。
- **标准流** 交互控制台和重定向流可以采用不同编码。Windows 新式交互控制台一般不接受 `PYTHONIOENCODING` 的覆盖，除非启用 `PYTHONLEGACYWINDOWSSTDIO`。重定向文件和管道不受这一控制台限制。
- **文件名** `sys.getfilesystemencoding()` 用于路径接口，与文件内容编码无关。把 `str` 路径传给 `open()` 等接口时，解释器按文件系统的规则表示该路径。接受字节路径的接口则可以直接接收已有的字节表示，具体规则见本章最后一节。
- **解释器默认值** `sys.getdefaultencoding()` 报告 Unicode 实现采用的默认字符串编码。Python 3 报告 UTF-8，不支持把它设为其他值，它与文件内容或标准流实际采用的编码是不同的配置项。 [Python 标准库 · sys](https://docs.python.org/3.10/library/sys.html#sys.getdefaultencoding)

原书观察到常见 GNU/Linux、macOS 环境大多使用 UTF-8。在 Windows 上，同一机器可能同时使用几种代码页。像 CP850 和 CP1252 这样的代码页在 ASCII 之外能表示的字符有差异，所以同一字节在不同边界上可能被解释成不同字符。

原书引用 `locale.getpreferredencoding(do_setlocale=True)` 的文档。不同系统表达用户偏好的方式不同，有些系统甚至无法让程序查询偏好，所以函数只能给出估计。文件或通信协议若已经约定了编码，就应把它显式传给相应接口。即使字节已正确解码，Unicode 文本的比较、匹配和排序仍各有规则。 [Python 标准库 · locale](https://docs.python.org/3.10/library/locale.html#locale.getpreferredencoding)

## Unicode 规范化、排序与字符库

### 规范化 Unicode 文本

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ed225abe7a-1/">概念 · 规范化和搜索键</a>

Unicode 有附着在前面字符上的组合标记。两个码点序列可以显示成同样的字形，例如「café」可用四个码点或五个码点表示。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; s1 = &#39;café&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; s2 = &#39;cafe\N&#123;COMBINING ACUTE ACCENT&#125;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; s1, s2</span>
<span class="terminal-output">(&#39;café&#39;, &#39;café&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; len(s1), len(s2)</span>
<span class="terminal-output">(4, 5)</span>
<span class="terminal-input">&gt;&gt;&gt; s1 == s2</span>
<span class="terminal-output">False</span></code></pre>


把组合尖音符 `U+0301` 放在 `e` 后面就会呈现 `é`。Unicode 称这两种序列为**规范等价**。如果应用按 Unicode 的规范等价规则匹配文本，应把这两种写法视作等价。Python 的 `==` 比较码点序列，因此原始值不相等。

`unicodedata.normalize` 的形式参数可以是 NFC、NFD、NFKC、NFKD。NFC 先做规范分解，再按规则重组；NFD 保留规范分解后的形式。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from unicodedata import normalize</span>
<span class="terminal-input">&gt;&gt;&gt; len(normalize(&#39;NFC&#39;, s1)), len(normalize(&#39;NFC&#39;, s2))</span>
<span class="terminal-output">(4, 4)</span>
<span class="terminal-input">&gt;&gt;&gt; len(normalize(&#39;NFD&#39;, s1)), len(normalize(&#39;NFD&#39;, s2))</span>
<span class="terminal-output">(5, 5)</span>
<span class="terminal-input">&gt;&gt;&gt; normalize(&#39;NFC&#39;, s1) == normalize(&#39;NFC&#39;, s2)</span>
<span class="terminal-output">True</span>
<span class="terminal-input">&gt;&gt;&gt; normalize(&#39;NFD&#39;, s1) == normalize(&#39;NFD&#39;, s2)</span>
<span class="terminal-output">True</span></code></pre>


输入法常产生预组字符，但不宜假定所有文本来源都使用 NFC。作者举例建议，在需要统一存储形式时，可先对用户文本运行 `normalize('NFC', user_text)`。若应用有保留原始码点的需求，可单独建立规范化后的匹配键。原书引用了 W3C 的字符串匹配说明。 [W3C 字符模型 · 2019 年版](https://www.w3.org/TR/2019/NOTE-charmod-norm-20190204/)

有些单字符经 NFC 后仍是单字符，但码点会变化。欧姆符号与大写希腊字母欧米伽就是例子。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from unicodedata import normalize, name</span>
<span class="terminal-input">&gt;&gt;&gt; ohm = &#39;\u2126&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; name(ohm)</span>
<span class="terminal-output">&#39;OHM SIGN&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; ohm_c = normalize(&#39;NFC&#39;, ohm)</span>
<span class="terminal-input">&gt;&gt;&gt; name(ohm_c)</span>
<span class="terminal-output">&#39;GREEK CAPITAL LETTER OMEGA&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; ohm == ohm_c</span>
<span class="terminal-output">False</span>
<span class="terminal-input">&gt;&gt;&gt; normalize(&#39;NFC&#39;, ohm) == normalize(&#39;NFC&#39;, ohm_c)</span>
<span class="terminal-output">True</span></code></pre>


NFKC 和 NFKD 的 K 表示兼容。这两种形式还要做兼容分解，把兼容字符改写成 Unicode 定义的一个或多个码点。改写可能丢失原来的排版信息。有些码点为旧标准的往返转换而保留，例如 Latin-1 的微符号 `µ`（`U+00B5`）。它长得像小写希腊字母 `μ`（`U+03BC`），两者在 Unicode 中是不同码点。NFC 不改变微符号，却会把欧姆符号变成大写欧米伽。NFKC 与 NFKD 可以改变两者。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; half = &#39;\N&#123;VULGAR FRACTION ONE HALF&#125;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; print(half)</span>
<span class="terminal-output">½</span>
<span class="terminal-input">&gt;&gt;&gt; normalize(&#39;NFKC&#39;, half)</span>
<span class="terminal-output">&#39;1⁄2&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; for char in normalize(&#39;NFKC&#39;, half):</span>
<span class="terminal-input">...     print(char, name(char), sep=&#39;\t&#39;)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">1	DIGIT ONE</span>
<span class="terminal-output">⁄	FRACTION SLASH</span>
<span class="terminal-output">2	DIGIT TWO</span>
<span class="terminal-input">&gt;&gt;&gt; four_squared = &#39;4²&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; normalize(&#39;NFKC&#39;, four_squared)</span>
<span class="terminal-output">&#39;42&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; micro = &#39;µ&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; micro_kc = normalize(&#39;NFKC&#39;, micro)</span>
<span class="terminal-input">&gt;&gt;&gt; micro, micro_kc</span>
<span class="terminal-output">(&#39;µ&#39;, &#39;μ&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; ord(micro), ord(micro_kc)</span>
<span class="terminal-output">(181, 956)</span>
<span class="terminal-input">&gt;&gt;&gt; name(micro), name(micro_kc)</span>
<span class="terminal-output">(&#39;MICRO SIGN&#39;, &#39;GREEK SMALL LETTER MU&#39;)</span></code></pre>


把 `½` 写成 `1⁄2` 仍容易理解，但 `4²` 变成 `42` 会改变含义。应用可以另外用 `<sup>` 等标记保存样式，`normalize` 本身不了解这些格式。NFKC 或 NFKD 可生成适合搜索和索引的中间值，但兼容变换可能丢失区分。分数例中的 `⁄` 是 FRACTION SLASH，与 ASCII 十进制 47 的 SOLIDUS（斜杠 `/`）不同，因此直接搜 ASCII `1/2` 找不到它。

#### 大小写折叠

`str.casefold()` 为不区分大小写的匹配准备文本。它包含比转小写更多的变换。对于 Latin-1 字符，与 `lower()` 不同的两处是微符号和德语锐音 s。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; micro = &#39;µ&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; name(micro)</span>
<span class="terminal-output">&#39;MICRO SIGN&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; micro_cf = micro.casefold()</span>
<span class="terminal-input">&gt;&gt;&gt; name(micro_cf)</span>
<span class="terminal-output">&#39;GREEK SMALL LETTER MU&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; micro, micro_cf</span>
<span class="terminal-output">(&#39;µ&#39;, &#39;μ&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; eszett = &#39;ß&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; name(eszett)</span>
<span class="terminal-output">&#39;LATIN SMALL LETTER SHARP S&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; eszett_cf = eszett.casefold()</span>
<span class="terminal-input">&gt;&gt;&gt; eszett, eszett_cf</span>
<span class="terminal-output">(&#39;ß&#39;, &#39;ss&#39;)</span></code></pre>


原书统计，有近三百个码点的 `casefold` 和 `lower` 结果不同。各种语言的大小写仍有许多特例。Python 核心团队提供了一套希望适用于大多数使用者的通用折叠规则。

#### 规范化匹配的辅助函数

NFC 与 NFD 可以使规范等价的字符串得到一致结果。大多数应用可选择 NFC，若再要求忽略大小写，可加 `casefold()`。下面是两个实用函数。

**示例 4-13 · normeq.py，规范化比较**

```python
"""
比较规范化后的 Unicode 字符串。

用 NFC 做区分大小写的比较。

    >>> s1, s2 = 'café', 'cafe\u0301'
    >>> s1 == s2
    False
    >>> nfc_equal(s1, s2)
    True
    >>> nfc_equal('A', 'a')
    False

用 NFC 与大小写折叠做比较。

    >>> s3, s4 = 'Straße', 'strasse'
    >>> s3 == s4
    False
    >>> nfc_equal(s3, s4)
    False
    >>> fold_equal(s3, s4)
    True
    >>> fold_equal(s1, s2)
    True
    >>> fold_equal('A', 'a')
    True
"""
from unicodedata import normalize

def nfc_equal(str1, str2):
    return normalize('NFC', str1) == normalize('NFC', str2)

def fold_equal(str1, str2):
    return (normalize('NFC', str1).casefold() ==
            normalize('NFC', str2).casefold())
```


<aside class="fluent-callout" data-kind="note"><strong>补充 · 折叠后的码点仍可能需要规范化</strong>

示例 4-13 保留了原书实现。如果需要遵循 Unicode D145 的规范无大小写匹配，应使用 NFD 分解、大小写折叠、再做一次 NFD。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ed225abe7a-1/#%E5%B7%A5%E7%A8%8B%E6%A1%88%E4%BE%8B-%C2%B7-%E6%AF%94%E8%BE%83-Unicode-D145-%E4%B8%8E%E5%8E%9F%E4%B9%A6%E8%BE%85%E5%8A%A9%E5%87%BD%E6%95%B0">大小写折叠反例</a>，比较 `'ß\u0301'` 与 `'sś'`。 [Unicode 标准 · D145](https://www.unicode.org/versions/Unicode16.0.0/core-spec/chapter-3/#G53523)

</aside>


有时还需要把 `café` 转成 `cafe`。这超出了 Unicode 规范化与大小写折叠的范围，下一节说明何时使用它。

#### 更激进的「规范化」：去掉变音符号

作者猜测，Google 搜索有时会忽略重音、软音符等变音符号。去掉这些符号可能改变词义，也可能让搜索误匹配，因此它属于有损转换。它能容纳用户漏输符号的情况，也能处理拼写规则随时间变化所产生的差别。

去掉符号有时能令以拉丁字母为主的网址更好辨认。例如，维基百科的圣保罗页面可见 `S%C3%A3o_Paulo`，其中 `%C3%A3` 是字符 `ã` 的 UTF-8 字节经过 URL 转义后的结果。写作 `Sao_Paulo` 更容易辨认，但这改变了原拼写。

**示例 4-14 · simplify.py，删除具有非零组合类的标记**

```python
import unicodedata
import string


def shave_marks(txt):
    """删除使用非零组合类表示的附加标记。"""
    norm_txt = unicodedata.normalize('NFD', txt)
    shaved = ''.join(c for c in norm_txt
                     if not unicodedata.combining(c))
    return unicodedata.normalize('NFC', shaved)
```

先分解，再过滤，最后重新组合。原书称之为去除所有组合标记。确切地说，代码筛掉的是 `unicodedata.combining(c)` 非零的码点。Unicode 中还有组合类为零的标记，不一定会被删除。

**示例 4-15 · shave_marks 的两个例子**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; order = &#39;“Herr Voß: • ½ cup of Œtker™ caffè latte • bowl of açaí.”&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; shave_marks(order)</span>
<span class="terminal-output">&#39;“Herr Voß: • ½ cup of Œtker™ caffe latte • bowl of acai.”&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; Greek = &#39;Ζέφυρος, Zéfiro&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; shave_marks(Greek)</span>
<span class="terminal-output">&#39;Ζεφυρος, Zefiro&#39;</span></code></pre>


第一个例子只替换了 `è`、`ç` 和 `í`，第二个例子的希腊字母 `έ` 和拉丁字母 `é` 都变了。去符号常是为了让拉丁文字更接近 ASCII，去掉希腊字母的重音也不会把它变成 ASCII。可以只处理分解后基础字符为 ASCII 拉丁字母的情形。

**示例 4-16 · 只删除 ASCII 拉丁基础字符上的附加标记**

这是同一个 `simplify.py` 的后续部分，复用示例 4-14 的导入。

```python
def shave_marks_latin(txt):
    """去掉 ASCII 拉丁字母上的附加标记。"""
    norm_txt = unicodedata.normalize('NFD', txt)
    latin_base = False
    preserve = []
    for c in norm_txt:
        if unicodedata.combining(c) and latin_base:
            continue
        preserve.append(c)
        if not unicodedata.combining(c):
            latin_base = c in string.ascii_letters
    shaved = ''.join(preserve)
    return unicodedata.normalize('NFC', shaved)
```

分解后，遍历时记住最近一个组合类为零的字符是不是 ASCII 拉丁字母。它后面的非零组合标记被跳过，其余字符保留。最后重组。

再进一步，可以把西文的弯引号、破折号、项目符号等替换成 ASCII 近似写法。示例 4-17 中的 `asciize` 就这样做。

**示例 4-17 · 将一些西文排版符号替换成 ASCII**

```python
single_map = str.maketrans("""‚ƒ„ˆ‹‘’“”•–—˜›""",
                           """'f"^<''""---~>""")

multi_map = str.maketrans({
    '€': 'EUR',
    '…': '...',
    'Æ': 'AE',
    'æ': 'ae',
    'Œ': 'OE',
    'œ': 'oe',
    '™': '(TM)',
    '‰': '<per mille>',
    '†': '**',
    '‡': '***',
})

multi_map.update(single_map)


def dewinize(txt):
    """将所列西文符号替换为 ASCII 字符或字符串。"""
    return txt.translate(multi_map)


def asciize(txt):
    no_marks = shave_marks_latin(dewinize(txt))
    no_marks = no_marks.replace('ß', 'ss')
    return unicodedata.normalize('NFKC', no_marks)
```

先构造字符到字符、字符到字符串两种转换表，再合并。执行 `dewinize` 选择性地替换符号。随后用 `shave_marks_latin()` 去除附加标记，将 `ß` 改为 `ss`，最后以 NFKC 做兼容分解与规范重组。选择单独替换 `ß`，是为了保留其他字母原有的大小写。


<aside class="fluent-callout" data-kind="note"><strong>转换范围</strong>

原书将 `dewinize` 概括为只处理 CP1252 相对 Latin-1 增补的符号。转换表实际也包含 Latin-1 中的 `Æ` 与 `æ`。此外，`asciize` 只是尝试让文本接近 ASCII，不能保证结果全部可用 ASCII 编码。

</aside>


**示例 4-18 · dewinize 与 asciize 的结果**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; order = &#39;“Herr Voß: • ½ cup of Œtker™ caffè latte • bowl of açaí.”&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; dewinize(order)</span>
<span class="terminal-output">&#39;&quot;Herr Voß: - ½ cup of OEtker(TM) caffè latte - bowl of açaí.&quot;&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; asciize(order)</span>
<span class="terminal-output">&#39;&quot;Herr Voss: - 1⁄2 cup of OEtker(TM) caffe latte - bowl of acai.&quot;&#39;</span></code></pre>


`dewinize` 替换弯引号、项目符号和商标符等字符。第二个函数还移除附加标记、替换 `ß` 并转换分数。不同语言有不同规则，例如德语常将 `ü` 写成 `ue`，这里的策略没有处理这个规则。作者认为它对于葡萄牙语尚可。这样的变换可能改变意义，是否使用取决于语言、用户和具体用途。

### 排序 Unicode 文本

字符串按码点顺序逐项比较。这种顺序未必符合人在某种语言里的排序习惯。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; fruits = [&#39;caju&#39;, &#39;atemoia&#39;, &#39;cajá&#39;, &#39;açaí&#39;, &#39;acerola&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(fruits)</span>
<span class="terminal-output">[&#39;acerola&#39;, &#39;atemoia&#39;, &#39;açaí&#39;, &#39;caju&#39;, &#39;cajá&#39;]</span></code></pre>


葡萄牙语等许多采用拉丁字母的语言，通常把变音符号看作较低优先级的差异。因而 `cajá` 大致按 `caja` 排，要放在 `caju` 前面。按原书采用的顺序，结果是 `['açaí', 'acerola', 'atemoia', 'cajá', 'caju']`。原书脚注描述的规则是，两个词如果只差一个附加标记，带标记的写法排在不带标记的写法之后。具体仍以选用的语言和校对规则为准。

标准库提供 `locale.strxfrm`，它把字符串转换为适合按区域规则比较的排序键。需要先设置相应的区域，并且操作系统应提供它。

**示例 4-19 · locale_sort.py，用 locale.strxfrm 生成排序键**

```python
import locale

my_locale = locale.setlocale(locale.LC_COLLATE, 'pt_BR.UTF-8')
print(my_locale)
fruits = ['caju', 'atemoia', 'cajá', 'açaí', 'acerola']
sorted_fruits = sorted(fruits, key=locale.strxfrm)
print(sorted_fruits)
```

下方按脚本的实际 `print()` 形式展示。


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 locale_sort.py</span>
<span class="terminal-output">pt_BR.UTF-8</span>
<span class="terminal-output">[&#39;açaí&#39;, &#39;acerola&#39;, &#39;atemoia&#39;, &#39;cajá&#39;, &#39;caju&#39;]</span></code></pre>


上面的结果来自已安装 `pt_BR.UTF-8` 的 Ubuntu 19.10。把 `locale.strxfrm` 用作排序键之前，需要先用 `setlocale(LC_COLLATE, ...)` 设置目标区域。区域排序的结果要结合运行环境判断。

- 区域设置影响整个进程。程序或框架宜在启动时设置，库函数不宜随意切换。
- 系统必须安装该区域，否则会得到 `locale.Error`。区域名称的写法也依系统而异。
- 即使设置成功，排序行为也取决于操作系统实现。作者在 macOS 10.14 上设置葡萄牙语区域时，`setlocale()` 返回了 `'pt_BR.UTF-8'`，但排序结果仍和普通排序相同。他还尝试了 `fr_FR`、`es_ES` 和 `de_DE`，同样没有成功。作者当时没找到解决办法，但找到了其他人的同类报告。技术审阅者 Alex Martelli 在 macOS 10.9 上没有遇到该问题，因此即使是同一系列系统，实际结果也可能不同。

作者的实际体验是，这条标准库路径在 GNU/Linux 上较容易得到预期结果，熟悉 Windows 配置的人或许也能在 Windows 上用好它。即使支持排序，安装和配置相应区域仍增加部署工作。接下来介绍 PyPI 上一个更简单的方案。

#### 使用 Unicode 校对算法排序

为 Django 做过许多贡献的 James Tauber 创建了纯 Python 的 `pyuca`，它实现了 Unicode Collation Algorithm，即 Unicode 校对算法（UCA）。

**示例 4-20 · 用 pyuca.Collator.sort_key 生成排序键**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import pyuca</span>
<span class="terminal-input">&gt;&gt;&gt; coll = pyuca.Collator()</span>
<span class="terminal-input">&gt;&gt;&gt; fruits = [&#39;caju&#39;, &#39;atemoia&#39;, &#39;cajá&#39;, &#39;açaí&#39;, &#39;acerola&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; sorted_fruits = sorted(fruits, key=coll.sort_key)</span>
<span class="terminal-input">&gt;&gt;&gt; sorted_fruits</span>
<span class="terminal-output">[&#39;açaí&#39;, &#39;acerola&#39;, &#39;atemoia&#39;, &#39;cajá&#39;, &#39;caju&#39;]</span></code></pre>


原书的小样本在 GNU/Linux、macOS 与 Windows 均能得到预期结果。`pyuca` 不根据系统区域切换规则。`Collator()` 可接收自定义校对表的路径，默认使用项目自带的 `allkeys.txt`，即 Unicode 官方默认校对元素表的一份副本。


<aside class="fluent-callout" data-kind="note"><strong>Miroslav Šedivý 关于排序的建议</strong>

德语的 Ä 通常在 A 和 B 之间，瑞典语的 Ä 排在 Z 后面。需要特定语言的规则时，可考虑 PyICU，它能采用目标区域的规则而不改动进程的全局区域设置。土耳其语的 I、İ、ı、i 大小写处理同样需要语言规则。PyICU 有需编译的扩展，在一些系统上比纯 Python 的 pyuca 更难安装。

</aside>


校对表是 Unicode 数据文件之一。下一节介绍数据库能提供什么。

### Unicode 数据库

Unicode 数据库以结构化数据文件提供码点的名称、类别和关系。例如，它记录字符是不是字母、可打印字符、十进制数字或其他数值符号。`str.isalpha`、`isprintable`、`isdecimal`、`isnumeric` 依赖这些属性，`str.casefold` 也依赖 Unicode 提供的规则表。


<aside class="fluent-callout" data-kind="note"><strong>笔记</strong>

`unicodedata.category(char)` 返回两字母类别。对非空字符串，只有每个字符的类别都属于 `Lm`、`Lt`、`Lu`、`Ll` 或 `Lo`，`str.isalpha()` 才为真。这五类分别是修饰字母、标题形式字母、大写字母、小写字母和其他字母。 [Unicode 字符数据库 · 通用类别](https://www.unicode.org/reports/tr44/#General_Category_Values)

</aside>


#### 按名称查找字符

`unicodedata.name()` 返回字符的官方名称。图 4-5 的原版是截图，因为写作时 O’Reilly 的数字出版工具对表情符号支持有限。本页同时给出可复制的查询。

<img src="/images/fluent-python/2ced2994e2f57b0e.webp" alt="图4-5 Unicode 字符名称">

*图 4-5 · 在 Python 控制台查询字符名称。图下保留原查询与结果。*


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from unicodedata import name</span>
<span class="terminal-input">&gt;&gt;&gt; name(&#39;A&#39;)</span>
<span class="terminal-output">&#39;LATIN CAPITAL LETTER A&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; name(&#39;ã&#39;)</span>
<span class="terminal-output">&#39;LATIN SMALL LETTER A WITH TILDE&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; name(&#39;♛&#39;)</span>
<span class="terminal-output">&#39;BLACK CHESS QUEEN&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; name(&#39;😸&#39;)</span>
<span class="terminal-output">&#39;GRINNING CAT FACE WITH SMILING EYES&#39;</span></code></pre>


有了 `name()`，就能让用户按名称搜索。图 4-6 的 `cf.py` 从命令行取得查询词，列出官方名称包含所有查询词的字符。

<img src="/images/fluent-python/4b46f046949c2c62.webp" alt="图4-6 搜索微笑猫脸">

*图 4-6 · 用 cf.py 找带有 CAT 和 SMILING 的名称。码点和官方名称以可复制输出为准。*


<pre class="fluent-terminal"><code><span class="terminal-input">$ ./cf.py cat smiling</span>
<span class="terminal-output">U+1F638	😸	GRINNING CAT FACE WITH SMILING EYES</span>
<span class="terminal-output">U+1F63A	😺	SMILING CAT FACE WITH OPEN MOUTH</span>
<span class="terminal-output">U+1F63B	😻	SMILING CAT FACE WITH HEART-SHAPED EYES</span></code></pre>



<aside class="fluent-callout" data-kind="note"><strong>字体和终端</strong>

原书记录了 2020 年 1 月的观察。当时 macOS 终端及一些 GNU/Linux 图形终端对表情符号支持较好，Windows 旧版控制台即使能输出 Unicode，也可能显示不出表情。技术审阅者 Leonardo Rochael 当时提到微软新推出的开源 Windows Terminal，认为它可能有更好的 Unicode 支持。作者当时没来得及试。实际显示取决于终端和字体。

</aside>


示例 4-21 用 `.issubset()` 判断名称中的词是否包含查询集合，无需再写一层循环。

**示例 4-21 · cf.py，字符查找工具**

```python
#!/usr/bin/env python3
import sys
import unicodedata

START, END = ord(' '), sys.maxunicode + 1


def find(*query_words, start=START, end=END):
    query = {w.upper() for w in query_words}
    for code in range(start, end):
        char = chr(code)
        name = unicodedata.name(char, None)
        if name and query.issubset(name.split()):
            print(f'U+{code:04X}\t{char}\t{name}')


def main(words):
    if words:
        find(*words)
    else:
        print('Please provide words to find.')


if __name__ == '__main__':
    main(sys.argv[1:])
```

`START` 和 `END` 定义了默认搜索范围，从空格的码点开始，到解释器支持的最高码点之后停止。`find()` 的 `start`、`end` 是仅限关键字参数，测试时可缩小范围。查询词转成大写并放进集合。遍历时用 `chr()` 将整数转为一个字符，再用 `name(char, None)` 取名。没有名称就跳过。名称拆成单词后，只要包含全部查询词，就输出带 `U+` 前缀的码点、字符和名称。

#### 字符的数值含义

`unicodedata` 可以查询字符是否表示某个数，以及这个数的值。数值与字符的码点编号是不同的量。示例 4-22 用正则和 `str` 的判定方法对比这些属性。

**示例 4-22 · 查看字符的 Unicode 数值元数据**

```python
import unicodedata
import re

re_digit = re.compile(r'\d')

sample = '1\xbc\xb2\u0969\u136b\u216b\u2466\u2480\u3285'

for char in sample:
    print(f'U+{ord(char):04x}',
          char.center(6),
          're_dig' if re_digit.match(char) else '-',
          'isdig' if char.isdigit() else '-',
          'isnum' if char.isnumeric() else '-',
          f'{unicodedata.numeric(char):5.2f}',
          unicodedata.name(char),
          sep='\t')
```

输出依次为带 `U+` 前缀的十六进制码点、在 6 个字符的宽度内居中显示的字符、正则 `\d` 的匹配结果、`isdigit()`、`isnumeric()`、占 5 位且保留 2 位小数的数值与官方名称。终端有对应字形时，可以看到图 4-7 所示的差别。

<img src="/images/fluent-python/b300da37920b120a.webp" alt="图4-7 Unicode 数值字符">

*图 4-7 · 部分数值字符的示意图。原示例的九行精确结果如下。*

| 码点 | 字符 | 匹配 `\d` | `isdigit` | `isnumeric` | 数值 | Unicode 名称 |
| --- | --- | --- | --- | --- | --- | --- |
| U+0031 | 1 | re_dig | isdig | isnum | 1.00 | DIGIT ONE |
| U+00bc | ¼ | - | - | isnum | 0.25 | VULGAR FRACTION ONE QUARTER |
| U+00b2 | ² | - | isdig | isnum | 2.00 | SUPERSCRIPT TWO |
| U+0969 | ३ | re_dig | isdig | isnum | 3.00 | DEVANAGARI DIGIT THREE |
| U+136b | ፫ | - | isdig | isnum | 3.00 | ETHIOPIC DIGIT THREE |
| U+216b | Ⅻ | - | - | isnum | 12.00 | ROMAN NUMERAL TWELVE |
| U+2466 | ⑦ | - | isdig | isnum | 7.00 | CIRCLED DIGIT SEVEN |
| U+2480 | ⒀ | - | - | isnum | 13.00 | PARENTHESIZED NUMBER THIRTEEN |
| U+3285 | ㊅ | - | - | isnum | 6.00 | CIRCLED IDEOGRAPH SIX |

`unicodedata.numeric` 知道罗马数字、分数等符号的数值。作者举例说，这些数据可以支持接受泰米尔数字或罗马数字的电子表格。Python 的文本正则 `\d` 匹配十进制数字，包括天城文数字 3，却不匹配上标 2 等 `isdigit` 所接受的字符。原书还提到，PyPI 上的 `regex` 起初以最终替代 `re` 为设计目标，有更丰富的 Unicode 功能，在这个样本中对 `\d` 的识别并没有比 `re` 多。其他元数据可查阅标准库 `unicodedata` 文档。接下来，用正则及路径接口观察两类输入的区别。

## 文本与二进制 API 的边界

### 接受文本和字节的双模式 API

标准库的部分函数接受 `str` 或 `bytes`，并按输入的类型选择行为。`re` 和 `os` 是两个例子。

#### 正则表达式中的 str 与 bytes

字节模式中的 `\d` 和 `\w` 按 ASCII 规则匹配。文本模式中的这些写法还可以匹配 ASCII 以外的 Unicode 数字或文字字符。示例 4-23 比较了字母、ASCII 数字、上标和泰米尔数字在两种模式下的行为。

**示例 4-23 · ramanujan.py，对比文本和字节正则**

```python
import re

re_numbers_str = re.compile(r'\d+')
re_words_str = re.compile(r'\w+')
re_numbers_bytes = re.compile(rb'\d+')
re_words_bytes = re.compile(rb'\w+')

text_str = ("Ramanujan saw \u0be7\u0bed\u0be8\u0bef"
            " as 1729 = 1³ + 12³ = 9³ + 10³.")

text_bytes = text_str.encode('utf_8')

print(f'Text\n {text_str!r}')
print('Numbers')
print(' str :', re_numbers_str.findall(text_str))
print(' bytes:', re_numbers_bytes.findall(text_bytes))
print('Words')
print(' str :', re_words_str.findall(text_str))
print(' bytes:', re_words_bytes.findall(text_bytes))
```

前两个模式是 `str`，后两个是 `bytes`。括号内的代码跨了两行，但到右括号才结束这一逻辑行。相邻的字符串字面量在编译时拼接。文本中的首个 1729 由泰米尔数字组成。字节模式必须用于字节数据，所以另用 UTF-8 编码出一份副本。文本模式 `\d+` 能匹配泰米尔十进制数字和 ASCII 数字。文本模式 `\w+` 还匹配上标等其他 Unicode 字母数字字符。字节模式的这两项匹配都只依据 ASCII。

<img src="/images/fluent-python/165058c554d4f3a6.webp" alt="图4-8 文本与字节正则对比">

*图 4-8 · 文本模式与字节模式用不同匹配规则，图用两种筛子作类比。原例的匹配结果列在下方。*


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 ramanujan.py</span>
<span class="terminal-output">Text</span>
<span class="terminal-output"> &#39;Ramanujan saw ௧௭௨௯ as 1729 = 1³ + 12³ = 9³ + 10³.&#39;</span>
<span class="terminal-output">Numbers</span>
<span class="terminal-output"> str : [&#39;௧௭௨௯&#39;, &#39;1729&#39;, &#39;1&#39;, &#39;12&#39;, &#39;9&#39;, &#39;10&#39;]</span>
<span class="terminal-output"> bytes: [b&#39;1729&#39;, b&#39;1&#39;, b&#39;12&#39;, b&#39;9&#39;, b&#39;10&#39;]</span>
<span class="terminal-output">Words</span>
<span class="terminal-output"> str : [&#39;Ramanujan&#39;, &#39;saw&#39;, &#39;௧௭௨௯&#39;, &#39;as&#39;, &#39;1729&#39;, &#39;1³&#39;, &#39;12³&#39;, &#39;9³&#39;, &#39;10³&#39;]</span>
<span class="terminal-output"> bytes: [b&#39;Ramanujan&#39;, b&#39;saw&#39;, b&#39;as&#39;, b&#39;1729&#39;, b&#39;1&#39;, b&#39;12&#39;, b&#39;9&#39;, b&#39;10&#39;]</span></code></pre>


这说明可以对文本和字节分别使用正则，但在字节模式下，超出 ASCII 的字节既不匹配 `\d`，也不匹配 `\w`。在文本模式中，可加 `re.ASCII` 标志让 `\w`、`\W`、`\b`、`\B`、`\d`、`\D`、`\s`、`\S` 使用纯 ASCII 规则。下一种常见的双模式接口来自 `os`。

#### os 函数中的 str 与 bytes

GNU/Linux 文件名的底层接口使用字节。真实系统上可能碰到无法按预期编码解码的文件名。尤其是为多种操作系统的客户端服务的文件服务器，容易遇到这种情况。

`os` 中常见的路径函数可以接收 `str` 或 `bytes`。对于文本路径，Python 按平台的文件系统编码和错误处理规则在需要时转换。对多数程序而言，这符合 Unicode 三明治在边界做转换的思路。对于需要保留原始路径字节的场合，可以用字节形式的参数和返回结果。

**示例 4-24 · listdir 接收 str 或 bytes 时的结果**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import os</span>
<span class="terminal-input">&gt;&gt;&gt; os.listdir(&#39;.&#39;)</span>
<span class="terminal-output">[&#39;abc.txt&#39;, &#39;digits-of-π.txt&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; os.listdir(b&#39;.&#39;)</span>
<span class="terminal-output">[b&#39;abc.txt&#39;, b&#39;digits-of-\xcf\x80.txt&#39;]</span></code></pre>


复现时，在一个临时目录建立 `abc.txt` 和 `digits-of-π.txt`，然后在该目录启动 Python。第二个文件名包含希腊字母 `π`。传入字节路径时，`listdir` 返回字节形式的名字。这里 `CF 80` 是 `π` 的 UTF-8 编码。目录列举顺序由文件系统决定。

`os.fsencode(name_or_path)` 和 `os.fsdecode(name_or_path)` 可在文本表示和文件系统字节表示之间转换，参数可为 `str` 或 `bytes`。从 Python 3.6 起还能接收符合 `os.PathLike` 的对象。 [Python 标准库 · os.fsencode](https://docs.python.org/3.10/library/os.html#os.fsencode)


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 无法按 UTF-8 解码的路径字节</strong>

在使用 `surrogateescape` 的平台上，文件系统解码可以把无效字节暂存为特殊码点，以便重建原路径字节。这与文件系统是否接受该名称是两回事。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ade5187291-1/#%E5%B7%A5%E7%A8%8B%E6%A1%88%E4%BE%8B-%C2%B7-%E8%AE%A9%E6%9C%AA%E7%9F%A5%E6%96%87%E4%BB%B6%E5%90%8D%E5%AD%97%E8%8A%82%E6%97%A0%E6%8D%9F%E5%BE%80%E8%BF%94">文件名往返实操</a>，用 `FF` 比较严格解码和往返转换。 [PEP 383](https://peps.python.org/pep-0383/)

</aside>


### 本章小结

本章从字符和字节的区别入手。Python 3 通过类型区分文本字符串与保存在文件里的二进制表示。介绍 `bytes`、`bytearray` 和 `memoryview` 后，我们比较了多种编解码器，并讨论如何避免或处理 `UnicodeEncodeError`、`UnicodeDecodeError` 和源码编码错误导致的 `SyntaxError`。

若缺少元数据，编码不能仅凭字节内容唯一确定。Chardet 可以对几种流行编码做概率估计。BOM 是 UTF-16 与 UTF-32 文件常见的提示，有时也出现在 UTF-8 文件。

接着看了文本文件和默认编码：`encoding=` 虽然可省略，但省略会使文件内容取决于运行环境。我们还观察了几种不同的编码默认设置和查看它们的方法。Windows 上同一机器的默认值可能不一致。原书测试的 GNU/Linux 与 macOS 环境多用 UTF-8。

Unicode 可以用不止一种方式表示某些字符。比较前统一表示很重要。本章解释了规范化和大小写折叠，给出了可按需求改编的辅助函数，也讨论了去除附加标记等有损处理。随后通过标准库 `locale` 和第三方 `pyuca` 演示排序，说明了地区设置与操作系统支持方面的差异。

最后，用 Unicode 数据库写了一个命令行工具。作者用 28 行代码就能让读者按名称搜索字符。接着查看了字符的数值等元数据，并以 `re`、`os` 演示接收 `str` 或 `bytes` 的双模式 API。传入不同类型，可以得到不同的行为和结果。

### 延伸阅读

Ned Batchelder 在 2012 年 PyCon US 的演讲《Pragmatic Unicode, or, How Do I Stop the Pain?》提供了逐字稿、幻灯片和视频。Esther Nam 和 Travis Fischer 在 2014 年 PyCon 的《Character Encoding and Unicode in Python: How to (╯°□°)╯︵ ┻━┻ with Dignity》提供了本章题记。第一版技术审阅者 Lennart Regebro 在《Unconfusing Unicode: What Is Unicode?》提出了一个便于上手的「Unicode 心智模型」（Useful Mental Model of Unicode，UMMU）。

Python 官方《Unicode HOWTO》先介绍历史，再讲语法、编解码器、正则表达式、文件名和 Unicode I/O。I/O 部分介绍本章的「Unicode 三明治」做法，各节还附有便于继续查阅的链接。Mark Pilgrim 的《Dive into Python 3》第 4 章介绍字符串，第 15 章讲 Chardet 从 Python 2 到 3 的移植。旧 `str` 和新 `bytes` 之间的变化会影响大量移植工作，这个库正好以识别编码为核心任务。 [Python Unicode HOWTO](https://docs.python.org/3.10/howto/unicode.html)

熟悉 Python 2 的读者可以看 Guido van Rossum 的《What’s New in Python 3.0》，开篇就说，读者过去对二进制数据和 Unicode 的认识都得重新调整。接下来用 15 个要点和对应链接说明具体变化。Armin Ronacher 的《The Updated Guide to Unicode on Python》深入讨论了 Python 3 中一些容易出错的细节。 [Python 3.0 版本说明](https://docs.python.org/3/whatsnew/3.0.html)

David Beazley 与 Brian K. Jones 的《Python Cookbook》第 3 版第 2 章有规范化、清理文本和处理字节序列的例子。第 5 章的配方 5.17 展示如何访问文本 I/O 底层的二进制流。配方 6.11 用 `struct` 读写二进制结构数组。Nick Coghlan 的《Python 3 and ASCII Compatible Binary Protocols》和《Processing Text Files in Python 3》也直接涉及本章问题。

`codecs` 文档的「Standard Encodings」列出了 Python 支持的编解码器。要通过程序获取列表，可参考 CPython 源码提供的 `Tools/unicode/listcodecs.py`。 [标准编码列表](https://docs.python.org/3.10/library/codecs.html#standard-encodings)

Jukka K. Korpela 的《Unicode Explained》与 Richard Gillam 的《Unicode Demystified》面向一般 Unicode 读者。Victor Stinner 的《Programming with Unicode》是以 Creative Commons BY-SA 发布的免费书，涵盖主要操作系统和编程语言中的工具与接口。

W3C 的《Case Folding: An Introduction》和《Character Model for the World Wide Web: String Matching》解释规范化与字符匹配。前者便于入门，后者是工作组说明，语言接近《Unicode Standard Annex #15》这样的标准文档。想先看易读的解释，可翻阅 Unicode.org 的规范化 FAQ，或 Mark Davis 的 NFC FAQ。他参与编写过多种 Unicode 算法，原书写作时任 Unicode 联盟主席。 [Unicode 规范化标准](https://www.unicode.org/reports/tr15/)

2016 年纽约现代艺术博物馆收藏了栗田穰崇于 1999 年为 NTT DOCOMO 设计的 176 个表情符号。Emojipedia 的《Correcting the Record on the First Emoji Set》追溯到 SoftBank 于 1997 年部署的更早一套，并把 90 个进入 Unicode 的表情符号追溯到那一套，其中有 `U+1F4A9`（PILE OF POO）。Matthew Rothenberg 的 emojitracker 曾实时记录 Twitter 上的表情使用情况。原书写作时，记录数量最多的是 `U+1F602`（FACE WITH TEARS OF JOY），次数超过 3,313,667,315。

### 作者题外话

#### 源码里该用非 ASCII 标识符吗

Python 3 允许标识符含非 ASCII 字符。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; ação = &#39;PBR&#39;        # ação 表示股票</span>
<span class="terminal-input">&gt;&gt;&gt; ε = 10**-6          # ε 是 epsilon</span></code></pre>


反对者常说，只用 ASCII 会让所有人容易读写代码。作者认为，应考虑的是代码的目标读者，目标读者未必是所有人。跨国公司或面向世界招募贡献者的开源项目，适合用英语标识符，ASCII 往往就够了。

在巴西教学时，学生读到拼写正确的葡萄牙语变量名和函数名会更易懂，而且当地键盘能输入软音符与带重音的元音。既然 Python 可以解析 Unicode 名称，源码又默认采用 UTF-8，就不必像 Python 2 时代那样省掉葡萄牙语的重音符号，除非还要兼容 Python 2。作者的结论适用于其他团队：选用能让团队读懂的语言，然后使用该语言正确拼写所需的字符。

### 本章重点自测

1. 为什么 `len('café')` 与 `len('café'.encode('utf-8'))` 不同？组合形式又会怎样？
2. `b'abc'[0]` 和 `b'abc'[:1]` 的类型及结果各是什么？
3. 原文件为 UTF-8，按 CP1252 读出 `cafÃ©`。为何读文件时没有异常？要怎样验证原字节？
4. HTML 导出接口要求 CP437，客户名含 `ã`。`strict`、`ignore`、`replace` 与 `xmlcharrefreplace` 分别会怎样？
5. `FF FE` 与 `EF BB BF` 各提示什么？UTF-8 的签名是否用于决定字节序？
6. 如何解释「终端能打印 `∞`，重定向却报错」？若输出成方框，要检查什么？
7. 需要让两种 `café` 拼写和 `Straße`、`strasse` 分别匹配，该怎样生成搜索键？为什么仍保留原文？
8. `isdigit()`、`isnumeric()` 和文本正则 `\d` 对上标 `²` 的结果一致吗？字节正则又按什么规则？
9. 在 Unicode 名称搜索里，为什么 `query.issubset(name.split())` 可以代替嵌套循环？传入字节路径时，`os.listdir` 返回哪种类型的名称？
10. 无 BOM 的 UTF-16 数据在本机用 `bytes.decode('utf-16')` 成功，能否据此认为 `open(..., encoding='utf-16')` 也能读取？如果外部格式约定小端，应怎样打开？
11. `casefold()` 后两个字符串看起来相同，码点序列仍可能不同吗？Unicode D145 用哪三个步骤建立比较键？
12. 原文件名中含一个无法严格按 UTF-8 解码的字节 `FF`。使用 `surrogateescape` 时，怎样恢复原字节？转换成功后，能否确定该名称可以在本机创建？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. 预组形式是 4 个码点，UTF-8 用 5 字节。组合形式是 5 个码点，其中尖音符占两个 UTF-8 字节，合计 6 字节。
2. 单项索引得到整数 `97`。切片得到 `bytes` 值 `b'a'`。
3. 两个 UTF-8 字节刚好也能按 CP1252 解码。用二进制模式读取并检查 `C3 A9`，再按源端约定的 UTF-8 严格解码。
4. 分别是抛出异常、丢弃字符、替换为问号、写成 `&#227;`。最后一种要由接收方解释才有原义。
5. 分别提示 UTF-16 小端和带签名的 UTF-8。UTF-8 没有这类字节序选择。
6. 先比较两种运行方式的 `sys.stdout.isatty()` 和 `sys.stdout.encoding`。输出方框还要查终端字体是否有字形。
7. 用 NFC 统一规范等价形式，再按搜索需求做大小写折叠。折叠会合并原本不同的文本，展示值应保留原拼写。
8. `²` 的 `isdigit` 和 `isnumeric` 为真，文本正则 `\d` 不匹配。字节正则的 `\d` 匹配 ASCII 数字字节。
9. 子集条件直接判断查询词是否个个出现，允许名称有额外词。字节路径形式的 `listdir` 返回 `bytes` 名称。
10. 两个入口的解码状态不同，CPython 的文本流使用增量解码，可能因缺少 BOM 失败。已知该格式是无 BOM 的 UTF-16 小端，可明确使用 `encoding='utf-16-le'`。
11. 可能。例如 `'ß\u0301'` 和 `'sś'` 按原书函数计算，折叠后的第二个 `s` 分别用组合形式和预组形式表示。按 D145 先做 NFD，再折叠大小写，最后再做一次 NFD，两边都得到 `'ss\u0301'`。
12. 用相同编码和 `surrogateescape` 再编码，便可把暂存的 `U+DCFF` 恢复为 `FF`。如果平台的文件系统编码与错误处理采用这套规则，也可配对使用 `os.fsdecode()`、`os.fsencode()`。是否能创建该名称，由目标文件系统另行决定。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3cc2f7b41c-1/">第 5 章 数据类构建器</a>
