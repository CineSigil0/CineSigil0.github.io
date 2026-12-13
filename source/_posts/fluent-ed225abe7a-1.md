---
title: Unicode 规范化和搜索键
date: '2026-12-13 08:01:00'
description: Python 学习笔记，Unicode 规范化和搜索键。
cover: /images/covers/fluent-ed225abe7a-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 8a81186eefc32c8b
obsidian_day: '2026-12-13'
obsidian_order: 122
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>顽皮熊猫（第六世代）</li><li>霸道熊猫（第六世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-da6bfa8260-1/#%E8%A7%84%E8%8C%83%E5%8C%96-Unicode-%E6%96%87%E6%9C%AC">规范化 Unicode 文本</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-ade5187291-1/">先修 · 码点</a>

**规范等价**是 Unicode 定义的等价关系。对规范等价的两个字符串应用同一种规范化，它们的结果相等。NFC 会在规范分解后重组，NFD 保留分解。NFKC 与 NFKD 还会折叠兼容差异，例如数字上的上标形式。`casefold()` 用于不区分大小写的匹配，能把 `ß` 折叠成 `ss`，比 `lower()` 的转换更充分。

## 工程案例 · 保持商品原名，同时让搜索好用

下面的策略将规范等价和大小写差异合并为相同的搜索键。使用列表保存命中记录，防止搜索键重合时覆盖商品。

```python
from collections import defaultdict
from unicodedata import normalize

def search_key(value):
    return normalize("NFC", normalize("NFC", value).casefold())

catalog = [(1, "café"), (2, "cafe\u0301"), (3, "Straße"), (4, "strasse")]
index = defaultdict(list)
for item_id, label in catalog:
    index[search_key(label)].append((item_id, label))

assert [i for i, _ in index[search_key("CAFÉ")]] == [1, 2]
assert [i for i, _ in index[search_key("STRASSE")]] == [3, 4]
assert normalize("NFKC", "4²") == "42"
```


<details class="fluent-callout" data-kind="solution"><summary>检查匹配口径</summary>

同一搜索键可能对应多个不同名称，所以索引按键分组，并保留原文用于展示。这个例子的规则面向文本搜索。业务标识符、账号或需要保留数学区分的字段应按各自的契约重新定义匹配。

</details>


[Unicode 规范化标准](https://www.unicode.org/reports/tr15/)

<span id="工程案例-·-比较-Unicode-D145-与原书辅助函数"></span>

## 工程案例 · 比较 Unicode D145 与 NFC 后折叠

一种简化写法先做 NFC 再折叠大小写。对于下面的一对字符串，折叠会让它们呈现相同的字形，但一个末尾使用组合尖音符，另一个末尾用预组字符 `ś`。如果匹配契约要求遵循 Unicode D145，就要在折叠前后各做一次 NFD。

```python
from unicodedata import normalize


def book_key(text: str) -> str:
    return normalize('NFC', text).casefold()


def canonical_caseless_key(text: str) -> str:
    decomposed = normalize('NFD', text)
    return normalize('NFD', decomposed.casefold())


left = 'ß\u0301'
right = 'sś'

assert book_key(left) == 'ss\u0301'
assert book_key(right) == 's\u015b'
assert book_key(left) != book_key(right)

assert canonical_caseless_key(left) == 'ss\u0301'
assert canonical_caseless_key(left) == canonical_caseless_key(right)
assert canonical_caseless_key('4²') != canonical_caseless_key('42')
```

两条 D145 比较键都以 `U+0073 U+0073 U+0301` 表示。NFD 同时保留兼容差异，所以上标 `²` 仍可与普通 `2` 区分。应用若改用更宽松的搜索规则，应根据自己的契约选择要合并的差异，并保留原值供展示。 [Unicode 标准 · D145](https://www.unicode.org/versions/Unicode16.0.0/core-spec/chapter-3/#G53523)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bbff5b027d-1/">yield 的控制流与流式管道</a>
