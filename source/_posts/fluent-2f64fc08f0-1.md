---
title: 名称改写与子类字段冲突
date: '2026-12-05 08:05:00'
description: Python 学习笔记，名称改写与子类字段冲突。
cover: /images/covers/fluent-2f64fc08f0-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 3aebbb95beb7d52c
obsidian_day: '2026-12-05'
obsidian_order: 66
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>卡拉卡拉（第一世代）</li><li>嘎啦嘎啦（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7183f2df2d-1/#Python-%E7%9A%84%E7%A7%81%E6%9C%89%E4%B8%8E%E3%80%8C%E5%8F%97%E4%BF%9D%E6%8A%A4%E3%80%8D%E5%B1%9E%E6%80%A7">私有属性与名称改写</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bee87abc2d-1/">相关 · 实例字典与槽位</a>

名称改写（name mangling）是 Python 在生成类定义相关代码时对一部分标识符做的转换。标识符有至少两个前导下划线、至多一个尾随下划线时，Python 会在它前面加一个下划线和去掉前导下划线后的类名。如果类名全由下划线组成，标识符保留原样。[Python 语言参考 · 标识符](https://docs.python.org/3.10/reference/expressions.html#identifiers-names)

| 代码位置 | 源码中的标识符 | 实际属性名 |
| --- | --- | --- |
| `ReportBuilder` 类的一个方法里 | `__cache` | `_ReportBuilder__cache` |
| `CsvReportBuilder` 自己定义的方法里 | `__cache` | `_CsvReportBuilder__cache` |
| 任一个类里 | `_cache` | `_cache` |
| 任一个类里 | `__repr__` | `__repr__` |

决定前缀的是写下该标识符的类定义。即使 `self` 指向子类实例，父类方法也仍访问编译时确定的名字。字符串参数保持原值，例如 `getattr(obj, '__cache')` 查找的就是字符串 `'__cache'` 对应的属性。

## 工程实操 · 框架与插件各自维护缓存

假设报表框架缓存标题元组，CSV 插件另有一份文本缓存。两个方法都收到同一个实例。先预测它们是否会用同一个字典键，再运行下面的断言。

```python
class ReportBuilder:
    def __init__(self):
        self.__cache = {'header': ('id', 'name')}

    def columns(self):
        return self.__cache['header']


class CsvReportBuilder(ReportBuilder):
    def __init__(self):
        super().__init__()
        self.__cache = {'header': 'id,name'}

    def header_line(self):
        return self.__cache['header']


report = CsvReportBuilder()
assert report.columns() == ('id', 'name')
assert report.header_line() == 'id,name'
assert set(vars(report)) == {
    '_ReportBuilder__cache',
    '_CsvReportBuilder__cache',
}
assert not hasattr(report, '__cache')
```

把两个类里所有 `self.__cache` 改成 `self._cache`，再运行。两个初始化方法现在都写入 `_cache`，后写的 CSV 文本会覆盖标题元组，第一条业务断言失败。

如果插件合同允许子类替换标题，框架可以提供一个明确定义的扩展方法，并测试它返回的类型。如果缓存只供父类实现使用，名称改写可以降低子类偶然撞名的概率。改写后的名字仍可查询，业务逻辑和持久化格式宜通过公开接口获取需要的值。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-3b41ba6601-1/">命令模式、宏命令与撤销</a>
