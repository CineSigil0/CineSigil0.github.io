---
title: 第 22 章 动态属性与特性
date: '2026-12-01 08:25:00'
description: Python 学习笔记，第 22 章 动态属性与特性。
cover: /images/covers/fluent-a15a21414c-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 988f85e5df32cf1c
obsidian_day: '2026-12-01'
obsidian_order: 26
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>赤面龙（第五世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a19ada9cbe-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-c89b258a9c-1/">下一章</a>

## 动态字段与计算属性

### 本章重点线索

- 用 OSCON 日程练习从 `feed['Schedule']` 走到 `feed.Schedule`，看清普通字典访问和动态属性的边界。
- 跟踪 `__new__()` 返回映射包装器、列表或原值时，`__init__()` 何时执行。
- 用属性访问串起活动、场馆和讲者，观察编号到对象的转换及缓存失效。
- 用 `property` 在维持 `item.weight` 接口的同时校验赋值。再用闭包提取重复校验。
- 画出属性查找优先级，分别验证读取、写入和删除。

> 特性之所以重要，在于有了它们，就完全可以放心地把公开数据属性纳入类的公共接口，而且这样做值得提倡。
>
> ——Alex Martelli、Anna Ravenscroft、Steve Holden，《Python in a Nutshell》第三版，第 123 页

在 Python 中，数据属性和方法合称属性。经实例访问的方法可以调用，例如 `obj.method()`。**动态属性**在读到它时计算，访问形式仍是 `obj.attr`。公开的数据属性可以先用普通字段实现，后来再用特性加入计算或校验，调用方仍可使用点号访问。

这符合 Bertrand Meyer 的**统一访问原则**。模块提供的各项服务应通过统一的记法访问，使用者可以沿用这套记法，无须知道值在内部是存储的，还是现场计算的。原书引文出自《Object-Oriented Software Construction》第二版第 57 页。

本章讲两种基本手法。`@property` 管理预先声明的属性名，`__getattr__()` 则在常规查找失败时提供后备处理。作者把一种后备查找称作**虚拟属性**。名称既未在类源码中显式声明，也未存进实例字典，访问时才从别处取值或现场计算。框架作者也用这些元编程技巧，但基本做法足够简单，日常整理数据就能派上用场。本章从这个用途开始。

### 本章有哪些新增内容

本版改写了处理 OSCON 日程的 `Record` 和 `Event`。原来的 `DbRecord` 合并进 `Record`，`shelve.Shelve` 换成普通字典，下载步骤也由仓库中的本地存档代替。缓存一节新增 Python 3.8 的 `functools.cached_property` 和 Python 3.9 的 `@property`、`@cache` 组合，并加入利用键共享字典的重构。[PEP 412](https://peps.python.org/pep-0412/)

### 使用动态属性整理数据

O’Reilly 为 OSCON 2014 发布了一份日程 JSON。整个文档包含一项 `Schedule`，下面有会议、活动、讲者和场馆四组记录。示例省略了长字段。编号和英文原标题保留，便于对照仓库中的数据。 [原书完整数据](https://github.com/fluentpython/example-code-2e/blob/cf3161ca006b106bfc0ba698e9135e9cdfb51e55/22-dyn-attr-prop/oscon/data/osconfeed.json)

**示例 22-1 · osconfeed.json 的四条节选记录**

```json
{ "Schedule":
  { "conferences": [{"serial": 115 }],
    "events": [
      { "serial": 34505,
        "name": "Why Schools Don´t Use Open Source to Teach Programming",
        "event_type": "40-minute conference session",
        "time_start": "2014-07-23 11:30:00",
        "time_stop": "2014-07-23 12:10:00",
        "venue_serial": 1462,
        "description": "Aside from the fact that high school programming...",
        "website_url": "http://oscon.com/oscon2014/public/schedule/detail/34505",
        "speakers": [157509],
        "categories": ["Education"] }
    ],
    "speakers": [
      { "serial": 157509,
        "name": "Robert Lefkowitz",
        "photo": null,
        "url": "http://sharewave.com/",
        "position": "CTO",
        "affiliation": "Sharewave",
        "twitter": "sharewaveteam",
        "bio": "Robert ´r0ml´ Lefkowitz is the CTO at Sharewave, a startup..." }
    ],
    "venues": [
      { "serial": 1462,
        "name": "F151",
        "category": "Conference Venues" }
    ]
  }
}

```

**示例 22-2 · 用交互解释器查看原始字典**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import json</span>
<span class="terminal-input">&gt;&gt;&gt; with open(&#39;data/osconfeed.json&#39;) as fp:</span>
<span class="terminal-input">...     feed = json.load(fp)</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(feed[&#39;Schedule&#39;].keys())</span>
<span class="terminal-output">[&#39;conferences&#39;, &#39;events&#39;, &#39;speakers&#39;, &#39;venues&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; for key, value in sorted(feed[&#39;Schedule&#39;].items()):</span>
<span class="terminal-input">...     print(f&#39;&#123;len(value):3&#125; &#123;key&#125;&#39;)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">  1 conferences</span>
<span class="terminal-output">484 events</span>
<span class="terminal-output">357 speakers</span>
<span class="terminal-output"> 53 venues</span>
<span class="terminal-input">&gt;&gt;&gt; feed[&#39;Schedule&#39;][&#39;speakers&#39;][-1][&#39;name&#39;]</span>
<span class="terminal-output">&#39;Carina C. Zona&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; feed[&#39;Schedule&#39;][&#39;speakers&#39;][-1][&#39;serial&#39;]</span>
<span class="terminal-output">141590</span>
<span class="terminal-input">&gt;&gt;&gt; feed[&#39;Schedule&#39;][&#39;events&#39;][40][&#39;name&#39;]</span>
<span class="terminal-output">&#39;There *Will* Be Bugs&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; feed[&#39;Schedule&#39;][&#39;events&#39;][40][&#39;speakers&#39;]</span>
<span class="terminal-output">[3471, 5199]</span></code></pre>


在练习目录下保存 `data/osconfeed.json`。OSCON 是 O’Reilly Open Source Conference 的缩写。会议受到新冠疫情冲击，作者于 2021 年 1 月 10 日核对时，原先约 744 KB 的 JSON 文件已经下线，因此本章使用仓库存档。

示例 22-1 只展示 895 条记录中的 4 条。`Schedule` 映射的四个值都是列表，会议列表只有一条，其他各有几十或几百条。`serial` 在记录所属的列表内唯一。示例 22-2 里的 `feed` 已经是 Python 字典，嵌套值包括其他字典和列表。用 `keys()` 先确认四组的名称，再用 `items()` 同时取到名称和对应列表，统计出 1、484、357、53 条。`[-1]` 读到最后一位讲者，其姓名是 Carina C. Zona，编号为 141590。活动的 `speakers` 字段装的是零个或多个讲者编号。此处活动列表下标为 `40` 的记录引用了 `3471` 和 `5199`，还得再查相应记录才能得知姓名。

#### 用动态属性探索类 JSON 数据

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-08125ddc5c-1/">先修 · 动态属性读写契约</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e635fc40d9-1/">实操 · 外部键、缺失值和命名冲突</a>

在 Python 中，`feed['Schedule']['events'][40]['name']` 要连写多层下标，在 JavaScript 则能写成 `feed.Schedule.events[40].name`。AttrDict 和 addict 等项目也为 Python 提供了类似的读法。这里的包装器只为浏览数据提供读取接口，因此实现可以再简单一些。`FrozenJSON` 是一个轻量门面，允许用点访问映射中的值。它仍能转交 `keys()`、`items()` 等字典方法。先在终端导入 `from explore0 import FrozenJSON` 再运行。

**示例 22-3 · 用 FrozenJSON 读取字段并沿用字典方法**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; import json</span>
<span class="terminal-input">&gt;&gt;&gt; with open(&#39;data/osconfeed.json&#39;, encoding=&#39;utf-8&#39;) as fp:</span>
<span class="terminal-input">...     raw_feed = json.load(fp)</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; feed = FrozenJSON(raw_feed)</span>
<span class="terminal-input">&gt;&gt;&gt; len(feed.Schedule.speakers)</span>
<span class="terminal-output">357</span>
<span class="terminal-input">&gt;&gt;&gt; feed.keys()</span>
<span class="terminal-output">dict_keys([&#39;Schedule&#39;])</span>
<span class="terminal-input">&gt;&gt;&gt; sorted(feed.Schedule.keys())</span>
<span class="terminal-output">[&#39;conferences&#39;, &#39;events&#39;, &#39;speakers&#39;, &#39;venues&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; for key, value in sorted(feed.Schedule.items()):</span>
<span class="terminal-input">...     print(f&#39;&#123;len(value):3&#125; &#123;key&#125;&#39;)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">  1 conferences</span>
<span class="terminal-output">484 events</span>
<span class="terminal-output">357 speakers</span>
<span class="terminal-output"> 53 venues</span>
<span class="terminal-input">&gt;&gt;&gt; feed.Schedule.speakers[-1].name</span>
<span class="terminal-output">&#39;Carina C. Zona&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; talk = feed.Schedule.events[40]</span>
<span class="terminal-input">&gt;&gt;&gt; type(talk)</span>
<span class="terminal-output">&lt;class &#39;explore0.FrozenJSON&#39;&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; talk.name</span>
<span class="terminal-output">&#39;There *Will* Be Bugs&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; talk.speakers</span>
<span class="terminal-output">[3471, 5199]</span>
<span class="terminal-input">&gt;&gt;&gt; talk.flavor</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">KeyError: &#39;flavor&#39;</span></code></pre>


**示例 22-4 · explore0.py 将映射、列表和简单值按需转换**

```python
from collections import abc


class FrozenJSON:
    """A read-only façade for navigating a JSON-like object
       using attribute notation
    """

    def __init__(self, mapping):
        self.__data = dict(mapping)

    def __getattr__(self, name):
        try:
            return getattr(self.__data, name)
        except AttributeError:
            return FrozenJSON.build(self.__data[name])

    def __dir__(self):
        return self.__data.keys()

    @classmethod
    def build(cls, obj):
        if isinstance(obj, abc.Mapping):
            return cls(obj)
        elif isinstance(obj, abc.MutableSequence):
            return [cls.build(item) for item in obj]
        else:
            return obj
```

实例先浅拷贝映射，存入改写为 `_FrozenJSON__data` 的实例属性。和第 12 章用 `v.x` 读取向量分量一样，只有普通属性查找以 `AttributeError` 失败后才进入 `__getattr__()`。这里先尝试获取底层字典的成员，例如 `keys` 或 `items`。如果底层字典也没有这个成员，才将名称作为键读取，并交给 `build()`。映射得到新的包装器，可变序列产生一个新列表并转换各元素，其余值直接返回。`__dir__()` 提供动态字段名，便于交互探索。

`build()` 是一个备用构造入口，用类方法里的 `cls` 创建映射包装器。这里用 `collections.abc.Mapping` 和 `MutableSequence` 检查抽象接口，这与第 13 章介绍的鹅类型做法一致。JSON 解码后，示例遇到的容器只有字典和列表。列表保留列表形式，例如 `feed.Schedule.speakers`，其中的字典则逐项成为 `FrozenJSON`。因此，访问 `feed.Schedule.events[40]` 也会得到一个包装对象。标准 Python 控制台、IPython 和 Jupyter Notebook 等交互环境可以用 `dir()` 的结果作补全提示，`__dir__()` 和按需构建结合起来后，嵌套对象也能逐层补全。

每次重复访问嵌套项都可能重新产生包装对象。原书认为，对这种体量的数据和临时探索脚本，重复构建的成本可以接受。名称中的 Frozen 表示只读门面的意图。原实现允许普通赋值建立新实例属性，底层还是浅拷贝，转交字典方法也可能暴露可变内容。

缺失的 `flavor` 在 `self.__data[name]` 这一步触发 `KeyError`。作者原先试过转换异常，但这样写几乎让 `__getattr__()` 的长度翻倍。他认为读者知道包装器来自映射和列表，看到 `KeyError` 仍能找到原因，因此为突出示例主线省略了异常转换，并把补写分支留作练习。用于通用属性接口时，可捕获这个 `KeyError` 并抛出 `AttributeError(name)`，这样 `getattr(obj, key, default)` 和 `hasattr()` 才会按属性缺失的情况处理。

#### 无效属性名的问题

JSON 的键可以是 `class` 或 `2be`。前者是 Python 保留字，后者不是标识符，两者都不能直接跟在点号之后。直接调用 `getattr(student, 'class')` 可以在输入名称为保留字时工作。这个例子在创建包装器时改名，让使用者写成 `student.class_`。

**示例 22-5 · explore1.py 为关键字字段添加下划线**

```python
def __init__(self, mapping):
    self.__data = {}
    for key, value in mapping.items():
        if keyword.iskeyword(key):
            key += '_'
        self.__data[key] = value
```

复制 22-4、导入 `keyword`，用上面的 `__init__()` 替换原方法。`str.isidentifier()` 可以检测可作为标识符的字符串，还要另行排除关键字。改名方案可能发生碰撞，例如输入同时有 `class` 和 `class_`。字段也可能叫 `items`，此时旧门面会优先返回字典方法。实用接口可以保留原键的下标访问，并清楚定义哪些字段提供点语法。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from explore1 import FrozenJSON</span>
<span class="terminal-input">&gt;&gt;&gt; student = FrozenJSON(&#123;&#39;name&#39;: &#39;Jim Bo&#39;, &#39;class&#39;: 1982&#125;)</span>
<span class="terminal-input">&gt;&gt;&gt; student.class_</span>
<span class="terminal-output">1982</span></code></pre>


改名前的 `FrozenJSON` 可以用 `getattr(student, 'class')` 取回原键。点语法则会在解析 `student.class` 时报告 `SyntaxError`。以数字开头的 `x.2be` 同样不能通过解析。捕获这类问题可以用 `compile(expression, '<example>', 'eval')`，以便在同一次交互会话里继续练习。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 点号后的标识符会归一化</strong>

`str.isidentifier()` 能判断字符串是否可组成标识符，但 Python 还会在解析源码时对标识符做 NFKC 归一化。外部 JSON 键仍保留原字符串。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e635fc40d9-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E9%AA%8C%E8%AF%81-Unicode-%E9%94%AE%E5%9C%A8%E7%82%B9%E8%AE%BF%E9%97%AE%E6%97%B6%E7%9A%84%E5%86%B2%E7%AA%81">Unicode 属性键实操</a>，比较 `view.K`、`getattr(view, 'K')` 和 `view['K']`。 [Python 语言参考 · 标识符](https://docs.python.org/3.10/reference/lexical_analysis.html#identifiers)

</aside>


#### 用 __new__ 灵活创建对象

`__init__()` 收到的 `self` 已经存在，初始化方法应返回 `None`。在通常的类调用中，Python 先将类及参数交给 `__new__()`；若返回该类的实例或其子类实例，再执行相应初始化。返回完全不同类型的对象时，原类的初始化不运行。定义 `__new__()` 时不需要额外加 `@classmethod`。

用下面的伪代码可以追踪普通类调用。它省略了自定义元类等可能改变流程的情况。参数 `cls` 要显式交给 `__new__()`。

```python
def make(cls, argument):
    result = cls.__new__(cls, argument)
    if isinstance(result, cls):
        type(result).__init__(result, argument)
    return result
```

**示例 22-6 · explore2.py 用 __new__ 代替 build**

```python
from collections import abc
import keyword

class FrozenJSON:
    """A read-only façade for navigating a JSON-like object
       using attribute notation
    """

    def __new__(cls, arg):
        if isinstance(arg, abc.Mapping):
            return super().__new__(cls)
        elif isinstance(arg, abc.MutableSequence):
            return [cls(item) for item in arg]
        else:
            return arg

    def __init__(self, mapping):
        self.__data = {}
        for key, value in mapping.items():
            if keyword.iskeyword(key):
                key += '_'
            self.__data[key] = value

    def __getattr__(self, name):
        try:
            return getattr(self.__data, name)
        except AttributeError:
            return FrozenJSON(self.__data[name])

    def __dir__(self):
        return self.__data.keys()
```

刚传入映射时，由 `super().__new__(cls)` 创建包装器，接着运行 `__init__()`。传入列表时，逐项构建并直接返回列表。传入数字、字符串等简单类型时返回原对象。属性后备读取只需要再次调用 `FrozenJSON(...)`，构建逻辑集中到了类调用入口。`super().__new__(cls)` 在本例最终会调用以 C 实现的 `object.__new__()`。它收到的 `cls` 决定实例的类型，因此对象即使由基类方法分配，`__class__` 仍会指向对应的包装类。原书也借这个行为说明类可以充当工厂。

一般的类直接继承 `object.__new__()` 就足够。这里改写它，才让同一个构造入口按输入形状返回不同类型。伪代码显式写出传给 `__new__()` 的类参数，避免把绑定方式与普通类方法混为一谈。[Python 数据模型 · `__new__`](https://docs.python.org/3.10/reference/datamodel.html#object.__new__)

原始日程用列表保存讲者。活动 40 的字段只有 `3471` 与 `5199`，若要找名字，需要扫描讲者列表并比较编号。下一节先调整数据结构以建立索引，再让属性处理这种关联查询。

### 计算型特性

第 11 章示例 11-7 使用两个特性，让 `Vector2d` 的 `x` 和 `y` 只能读。本节用特性计算值，并继续讨论何时适合缓存结果。活动记录中的整数编号指向 `venues` 和 `speakers` 里的其他条目。下面是原书用来讲解的活动记录，描述字段保留原书的节选。

```json
{
  "serial": 33950,
  "name": "There *Will* Be Bugs",
  "event_type": "40-minute conference session",
  "time_start": "2014-07-23 14:30:00",
  "time_stop": "2014-07-23 15:10:00",
  "venue_serial": 1449,
  "description": "If you're pushing the envelope of programming...",
  "website_url": "http://oscon.com/oscon2014/public/schedule/detail/33950",
  "speakers": [3471, 5199],
  "categories": ["Python"]
}
```

接下来用 `Event` 自动把编号解析成记录对象。这个过程也叫解引用。调用方就能写 `event.venue.name`，或者直接迭代 `event.speakers`。先查看最终行为，后面再逐步搭起来。

**示例 22-7 · venue 和 speakers 交付 Record 对象**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; event</span>
<span class="terminal-output">&lt;Event &#39;There *Will* Be Bugs&#39;&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; event.venue</span>
<span class="terminal-output">&lt;Record serial=1449&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; event.venue.name</span>
<span class="terminal-output">&#39;Portland 251&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; for spkr in event.speakers:</span>
<span class="terminal-input">...     print(f&#39;&#123;spkr.serial&#125;: &#123;spkr.name&#125;&#39;)</span>
<span class="terminal-input">...</span>
<span class="terminal-output">3471: Anna Martelli Ravenscroft</span>
<span class="terminal-output">5199: Alex Martelli</span></code></pre>


在完成第 3 步后，可用 `event = Record.fetch('event.33950')` 获得此处的 `event`。

#### 第 1 步 · 由数据创建属性

**示例 22-8 · 试用 schedule_v1.py**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; records = load(JSON_PATH)</span>
<span class="terminal-input">&gt;&gt;&gt; speaker = records[&#39;speaker.3471&#39;]</span>
<span class="terminal-input">&gt;&gt;&gt; speaker</span>
<span class="terminal-output">&lt;Record serial=3471&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; speaker.name, speaker.twitter</span>
<span class="terminal-output">(&#39;Anna Martelli Ravenscroft&#39;, &#39;annaraven&#39;)</span></code></pre>


**示例 22-9 · schedule_v1.py 将日程改组为有索引的记录**

```python
import json

JSON_PATH = 'data/osconfeed.json'

class Record:
    def __init__(self, **kwargs):
        self.__dict__.update(kwargs)

    def __repr__(self):
        return f'<{self.__class__.__name__} serial={self.serial!r}>'

def load(path=JSON_PATH):
    records = {}
    with open(path) as fp:
        raw_data = json.load(fp)
    for collection, raw_records in raw_data['Schedule'].items():
        record_type = collection[:-1]
        for raw_record in raw_records:
            key = f'{record_type}.{raw_record["serial"]}'
            records[key] = Record(**raw_record)
    return records
```

加载器将每组名称去掉末尾的 `s`，用形如 `speaker.3471` 的键统一索引。Python 3.9 起也可用 `collection.removesuffix('s')` 表达这个动作。日程重组后，单条记录主要是标量和列表，无需使用 `FrozenJSON` 那样的递归映射转换，也无需向外转交字典方法。

构造函数直接更新 `self.__dict__`，字段随后可用点访问。这个写法依赖实例具有字典；只用槽存储字段的实例可能没有它。Alex Martelli 在 2001 年的配方《The simple but handy “collector of a bunch of named stuff” class》中，也通过一个叫 `Bunch` 的类展示过类似做法，标准库也提供可由关键字参数建立属性的 `types.SimpleNamespace`、`argparse.Namespace` 和 `multiprocessing.managers.Namespace`。原书特意写出简单的 `Record`，用来展示批量更新实例字典的做法。对任意外部字段，上一节的非法标识符问题仍适用。带校验的类还应明确哪些字段可接收，以及哪些赋值必须走 setter。见 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-e635fc40d9-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E7%9B%B4%E6%8E%A5%E5%86%99%E5%AE%9E%E4%BE%8B%E5%AD%97%E5%85%B8%E4%BC%9A%E7%BB%95%E8%BF%87%E4%BB%80%E4%B9%88">实例字典与校验实操</a>。[Python · SimpleNamespace](https://docs.python.org/3.10/library/types.html#types.SimpleNamespace)

#### 第 2 步 · 用特性找到关联记录

这一版先实现 `venue`。访问 `event.venue` 会取到关联场馆的 `Record`，再访问 `.name` 就得到名称。原书把这个接口类比于 ORM 中的外键属性，例如 Django 模型访问 `ForeignKey` 字段时会交付相关模型对象。原始编号 `event.venue_serial` 仍可单独读取。

原书把下一步与 Django ORM 的外键接口作对照。调用者通过属性直接取得关联对象。这里的 `event.venue` 会用保存的场馆编号到内存索引取出对应的 `Record`。

**示例 22-10 · schedule_v2.py 中读取关联场馆**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; event = Record.fetch(&#39;event.33950&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; event</span>
<span class="terminal-output">&lt;Event &#39;There *Will* Be Bugs&#39;&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; event.venue</span>
<span class="terminal-output">&lt;Record serial=1449&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; event.venue.name</span>
<span class="terminal-output">&#39;Portland 251&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; event.venue_serial</span>
<span class="terminal-output">1449</span></code></pre>


**示例 22-11 · Record 类增加 fetch()**

```python
import inspect
import json

JSON_PATH = 'data/osconfeed.json'

class Record:

    __index = None

    def __init__(self, **kwargs):
        self.__dict__.update(kwargs)

    def __repr__(self):
        return f'<{self.__class__.__name__} serial={self.serial!r}>'

    @staticmethod
    def fetch(key):
        if Record.__index is None:
            Record.__index = load()
        return Record.__index[key]
```

`fetch()` 第一次查找时调用 `load()`，把索引缓存到 `Record.__index`。以后可根据形如 `event.33950` 的键直接访问。这里使用 `@staticmethod`，因为即便通过 `Event.fetch()` 调用，也会读取固定的基类索引。方法的行为不依赖调用它的实例或子类，因此无需接收 `self` 或 `cls`。查不到的键会抛出 `KeyError`。开头导入的 `inspect` 将在随后定义的 `load()` 中使用。

**示例 22-12 · Event 类计算 venue**

```python
class Event(Record):

    def __repr__(self):
        try:
            return f'<{self.__class__.__name__} {self.name!r}>'
        except AttributeError:
            return super().__repr__()

    @property
    def venue(self):
        key = f'venue.{self.venue_serial}'
        return self.__class__.fetch(key)
```

<img src="/images/fluent-python/3e34863e91b782ae.webp" alt="学习补图22-A 活动记录与场馆编号">

*学习补图 22-A · 活动存储场馆编号，`venue` 先组成完整索引键，再返回相应记录。*

`Event` 继承 `Record`。它的 `__repr__()` 优先用活动名称；取 `name` 时若出现 `AttributeError`，则回退到基类用编号生成的表示。读取 `venue` 时，先用 `venue_serial` 拼出 `venue.1449` 这样的键，再通过 `self.__class__.fetch(key)` 从继承来的静态方法取回记录。

如果 JSON 恰好带有 `fetch` 字段，`Record.__init__()` 会把它存入实例字典。`self.fetch` 会优先读出这个值，导致调用失败或调用错误的对象。由类去取方法，可以避开实例的 `fetch` 字段。这个问题依赖输入数据，本笔记样本里没有相应字段，因此测试容易漏掉。若外部字段都走 `event['fetch']` 一类映射接口，方法名和数据键就有各自的查找入口。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; imported = Event(serial=1, venue_serial=1449, fetch=&#39;imported value&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; imported.fetch</span>
<span class="terminal-output">&#39;imported value&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; imported.venue.name</span>
<span class="terminal-output">&#39;Portland 251&#39;</span></code></pre>


**示例 22-13 · 按集合名称选择记录类型**

```python
def load(path=JSON_PATH):
    records = {}
    with open(path) as fp:
        raw_data = json.load(fp)
    for collection, raw_records in raw_data['Schedule'].items():
        record_type = collection[:-1]
        cls_name = record_type.capitalize()
        cls = globals().get(cls_name, Record)
        if inspect.isclass(cls) and issubclass(cls, Record):
            factory = cls
        else:
            factory = Record
        for raw_record in raw_records:
            key = f'{record_type}.{raw_record["serial"]}'
            records[key] = factory(**raw_record)
    return records
```

把 22-11、22-12、22-13 按顺序放到 `schedule_v2.py`。加载器按集合推导类名，在模块全局命名空间查找，用 `inspect.isclass()` 与 `issubclass()` 验证，未找到适用类时使用 `Record`。因此活动构造成 `Event`，场馆等记录仍按通用类构造。项目里若集合来自外部，用显式映射登记类型会更好审计。

如果后来在模块中定义 `Speaker(Record)` 或 `Venue(Record)`，下一次实际运行 `load()` 时会自动用它们构造相应记录。已经由 `fetch()` 缓存在类上的索引仍持有此前构造的对象。

#### 第 3 步 · 计算特性遮住同名数据

**示例 22-14 · schedule_v3.py 的 speakers 特性**

```python
@property
def speakers(self):
    spkr_serials = self.__dict__['speakers']
    fetch = self.__class__.fetch
    return [fetch(f'speaker.{key}')
            for key in spkr_serials]
```

在 22-12 的 `Event` 类内加入这个方法。原始讲者编号已经放在实例字典的 `'speakers'` 键下。`Event.speakers` 成为一个数据描述符后，外部访问会优先调用 getter。getter 内若写 `self.speakers` 会再次调用自己，引发无限递归。通过 `self.__dict__['speakers']` 可以取得直接存储的编号，再查到一组讲者对象。若能自由调整数据模型，把底层字段命名成 `speaker_ids` 会更直观。

#### 第 4 步 · 手写特性缓存

作者写完取讲者的列表推导式时，曾担心每次访问都要重建列表。但每场活动只有少量讲者，当前操作只查内存，为这份数据加缓存属于过早优化。如果 `Record.fetch()` 改成查数据库或 Web API，`event.venue` 这种看起来简单的属性读取就可能很贵，才有理由考虑缓存。脚注 8 把这个取舍连到章末的<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a15a21414c-1/#%E7%BB%9F%E4%B8%80%E8%AE%BF%E9%97%AE%E7%9A%84%E6%94%B6%E7%9B%8A%E4%B8%8E%E6%88%90%E6%9C%AC">统一访问原则讨论</a>。示例 22-15 来自第一版，接着看本版在初始化时预留字段的做法。

**示例 22-15 · 用 hasattr() 检查缓存是否存在**

```python
@property
def speakers(self):
    if not hasattr(self, '__speaker_objs'):
        spkr_serials = self.__dict__['speakers']
        fetch = self.__class__.fetch
        self.__speaker_objs = [fetch(f'speaker.{key}')
                for key in spkr_serials]
    return self.__speaker_objs
```


<aside class="fluent-callout" data-kind="tip"><strong>原清单的名称改写问题</strong>

类体中的 `self.__speaker_objs` 会变成 `self._Event__speaker_objs`。字符串 `'__speaker_objs'` 不会改写。按原清单运行，第二次读取也会重新取讲者。下一例在初始化时存入 `None`，再直接读取同一个属性，避开不一致的名称。

</aside>


**示例 22-16 · 在 __init__ 中初始化缓存字段**

```python
class Event(Record):

    def __init__(self, **kwargs):
        self.__speaker_objs = None
        super().__init__(**kwargs)

    # 省略 __repr__ 和 venue
    @property
    def speakers(self):
        if self.__speaker_objs is None:
            spkr_serials = self.__dict__['speakers']
            fetch = self.__class__.fetch
            self.__speaker_objs = [fetch(f'speaker.{key}')
                    for key in spkr_serials]
        return self.__speaker_objs
```

把 `__init__()` 和 getter 装回现有 `Event` 类，保留 `venue` 和 `__repr__()`。先放入 `None`，比在首次读取时才添加新键更适合利用 CPython 实例字典的键共享。这里的列表推导式会先建立整个讲者列表，再把它写入缓存。两个线程都读到 `None` 时，眼前的风险是各自计算一遍。其他手写缓存若先发布容器、再逐步填充，读者才可能看到半成品。查询副作用、数据变化和缓存失效还需要明确定义。若接口返回可变列表，也要考虑调用者能否修改被缓存的结果。

CPython 可以让同一类的多个实例共享属性名与哈希信息，各自保存属性值。在初始化时用一致的字段布局有利于共享。动态加键对共享表的具体影响取决于版本和实例字典状态。 [PEP 412 · 键共享字典](https://peps.python.org/pep-0412/)

#### 第 5 步 · 用 functools 缓存特性

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-194d686cf2-1/">实操 · 实例缓存、失效和重算</a>

第 9 章的 `cache` 和 `lru_cache` 根据函数实参缓存调用结果。Python 3.8 新增的 `cached_property` 则把 getter 的结果存进读取它的实例。

**示例 22-17 · 用 cached_property 缓存 venue**

```python
@cached_property
def venue(self):
    key = f'venue.{self.venue_serial}'
    return self.__class__.fetch(key)
```

`cached_property` 是非数据描述符。第一次访问时运行 getter，把结果存入实例字典的同名键。以后读同名实例值就能避开 getter，赋值可覆盖这个键，删除会让下次读取再次计算。它需要实例具备可写的 `__dict__`，仅声明槽且没有实例字典的类不适用。它也可能增加键共享字典的空间开销。

脚注 9 交代了这项说明的来源。作者曾提交 bpo-42781 请求补充文档，Raymond Hettinger 在讨论中解释了同名实例属性与 `cached_property` 的优先级。他也是第 23 章所引用《描述符指南》的作者。 [Python 问题追踪 · bpo-42781](https://bugs.python.org/issue42781)

用一个只返回场馆编号的类观察同名键何时出现。手动赋值沿普通实例属性规则处理，删除后会回到计算路径。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; from functools import cached_property</span>
<span class="terminal-input">&gt;&gt;&gt; class DemoVenue:</span>
<span class="terminal-input">...     @cached_property</span>
<span class="terminal-input">...     def serial(self):</span>
<span class="terminal-input">...         return 1449</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; demo = DemoVenue()</span>
<span class="terminal-input">&gt;&gt;&gt; vars(demo)</span>
<span class="terminal-output">&#123;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; demo.serial</span>
<span class="terminal-output">1449</span>
<span class="terminal-input">&gt;&gt;&gt; vars(demo)</span>
<span class="terminal-output">&#123;&#39;serial&#39;: 1449&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; demo.serial = 1462</span>
<span class="terminal-input">&gt;&gt;&gt; demo.serial</span>
<span class="terminal-output">1462</span>
<span class="terminal-input">&gt;&gt;&gt; del demo.serial</span>
<span class="terminal-input">&gt;&gt;&gt; demo.serial</span>
<span class="terminal-output">1449</span></code></pre>


原书所用的 CPython 3.10 版本为每个 `cached_property` 描述符设置可重入锁，保护首次计算和缓存写入。锁属于描述符，因此不同实例读取同一个冷特性时也可能互相等待。Python 3.12 移除了这个锁，同一个实例的 getter 在竞争时可能重复运行。计算若有不可重复的副作用，必须安排自己的同步边界。 [Python 3.12 · cached_property](https://docs.python.org/3.12/library/functools.html#functools.cached_property)


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 用两个线程读同一个冷缓存</strong>

到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-194d686cf2-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E4%B8%A4%E4%B8%AA%E7%BA%BF%E7%A8%8B%E5%90%8C%E6%97%B6%E8%AF%BB%E5%8F%96%E5%86%B7%E7%BC%93%E5%AD%98">并发读取实操</a>，让第一次计算暂停，观察第二个线程能否进入 getter。两个版本最后都能读到同一个报价金额，但 getter 的执行次数不同。

</aside>


如果改在 `speakers` 上用 `cached_property`，实例已存在的序号列表先被读到，计算方法不会运行。可以重命名底层数据，也可以保留一个优先于实例值的 `property`，在 getter 中经函数缓存复用结果。这两段分别替换类内相关方法，需要先从 `functools` 导入相应装饰器。

**示例 22-18 · 把 @property 叠在 @cache 上**

```python
@property
@cache
def speakers(self):
    spkr_serials = self.__dict__['speakers']
    fetch = self.__class__.fetch
    return [fetch(f'speaker.{key}')
            for key in spkr_serials]
```

装饰器自下而上应用，等同于 `speakers = property(cache(speakers))`。由于第一个实参是 `self`，实例必须可散列。缓存是由函数包装器持有的，可能延长实例和结果的生命周期。`Event.speakers.fget.cache_clear()` 清空该 getter 的全部条目。`del event.speakers` 不会调用这项操作。标准库的函数缓存保护内部结构不被并发写坏，仍允许首次计算重叠。 [Python · cache](https://docs.python.org/3.10/library/functools.html#functools.cache)


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 实例为什么还活着</strong>

到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-194d686cf2-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E5%87%BD%E6%95%B0%E7%BC%93%E5%AD%98%E5%A6%82%E4%BD%95%E5%BB%B6%E9%95%BF%E5%AE%9E%E4%BE%8B%E7%94%9F%E5%91%BD%E5%91%A8%E6%9C%9F">缓存与对象回收实操</a>，比较删除两个外部变量后，为什么只有使用函数缓存的实例还活着。再清空函数缓存，观察它什么时候可以被回收。

</aside>


## 属性校验与 property 查找规则

### 用特性验证属性

Python 允许把普通公开属性改成托管属性，调用侧仍可读写 `obj.attr`。关键是把校验逻辑变成类自己的规则，让初始化与后续修改走同一入口。

#### LineItem 第 1 版 · 订单中的一行

**示例 22-19 · bulkfood_v1.py 中的基本 LineItem**

```python
class LineItem:

    def __init__(self, description, weight, price):
        self.description = description
        self.weight = weight
        self.price = price

    def subtotal(self):
        return self.weight * self.price
```

**示例 22-20 · 负重量导致负小计**


<pre class="fluent-terminal"><code><span class="terminal-output"></span>
<span class="terminal-input">&gt;&gt;&gt; raisins = LineItem(&#39;Golden raisins&#39;, 10, 6.95)</span>
<span class="terminal-input">&gt;&gt;&gt; raisins.subtotal()</span>
<span class="terminal-output">69.5</span>
<span class="terminal-input">&gt;&gt;&gt; raisins.weight = -20  # garbage in...</span>
<span class="terminal-input">&gt;&gt;&gt; raisins.subtotal()    # garbage out...</span>
<span class="terminal-output">-139.0</span></code></pre>


散装食品的计价需要重量乘单价。这个最小类会接受负重量，产生负小计。真实系统也可能因遗漏输入范围检查让订单得到反向金额。把公开属性改成托管属性，可在赋值保留原语法的前提下集中校验。

脚注 10 给出一个早期电商案例。原书引述 Jeff Bezos 的回忆，客户曾可以提交负数的购书数量，系统还会按这笔订单金额向信用卡返款。Bezos 打趣说，他猜公司接下来会等着客户把书寄回来。原书注明出处为《华尔街日报》2011 年 10 月 15 日刊载的《Birth of a Salesman》。

#### LineItem 第 2 版 · 校验型特性

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7f2c3afb6c-1/">实操 · 校验构造、修改和失败后的状态</a>

**示例 22-21 · 给 weight 加入读写特性**

```python
class LineItem:

    def __init__(self, description, weight, price):
        self.description = description
        self.weight = weight
        self.price = price

    def subtotal(self):
        return self.weight * self.price

    @property
    def weight(self):
        return self.__weight

    @weight.setter
    def weight(self, value):
        if value > 0:
            self.__weight = value
        else:
            raise ValueError('value must be > 0')
```

构造函数写入 `self.weight`，会同样经过 setter。getter 读取底层 `__weight`，setter 在验证通过后才写入。修改已存在实例失败时会保留旧重量。买家通常不能改价格，但录入错误或程序缺陷也可能带来负单价。作者借第 17 章 Paul Graham 的引语说明，重量与价格若各写一组近似的访问器，重复就提示这里值得抽取公用逻辑。构造时传 0 也会报错。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; walnuts = LineItem(&#39;walnuts&#39;, 0, 10.00)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">ValueError: value must be &gt; 0</span></code></pre>


下一步是让 `price` 也做正值校验。复制整对 getter 和 setter 会重复字段校验逻辑。可以用本章接下来要写的特性工厂生成它们，也可以用第 23 章的描述符类把规则封装成可复用的对象。实际业务还要明确类型、单位及金额精度。

### 深入认识 property

`property` 是内置类，也能用作装饰器。在 Python 中，调用构造器和调用工厂函数都用同一种括号语法，类和函数都可以作为装饰器。这里 `@property` 接收 getter 函数，返回一个能在类上管理属性访问的特性对象。

构造签名是 `property(fget=None, fset=None, fdel=None, doc=None)`。前面三个位置分别接收读取、赋值及删除的函数。缺少对应的函数时，对实例做该项操作会抛出 `AttributeError`。`getter()`、`setter()`、`deleter()` 返回带有相应函数的新特性。装饰器写法沿用原名字，类体最终把完整的 property 放进类字典。

**示例 22-22 · 不使用装饰器实现同样的特性**

```python
class LineItem:

    def __init__(self, description, weight, price):
        self.description = description
        self.weight = weight
        self.price = price

    def subtotal(self):
        return self.weight * self.price

    def get_weight(self):
        return self.__weight

    def set_weight(self, value):
        if value > 0:
            self.__weight = value
        else:
            raise ValueError('value must be > 0')

    weight = property(get_weight, set_weight)
```

`property` 在 Python 2.2 就已出现，`@` 装饰器语法到 2.4 才加入，所以早期代码常见这种显式构造。现在装饰器能把 getter 和 setter 标得更清楚，显式调用则适合工厂函数和动态构造的场合。

#### 特性优先于实例属性

<img src="/images/fluent-python/b7428afa7049afc3.webp" alt="学习补图22-B 实例属性读取顺序">

*学习补图 22-B · 常见的默认实例属性读取。先沿类的 MRO 找到首个候选，若它支持数据描述符读取就优先调用。否则先看实例字典，再使用找到的类成员。整个常规读取抛出 `AttributeError` 后，点访问才有机会调用 `__getattr__()`。*

**示例 22-23 · 实例字段遮住普通类属性**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; class Class:</span>
<span class="terminal-input">...     data = &#39;the class data attr&#39;</span>
<span class="terminal-input">...     @property</span>
<span class="terminal-input">...     def prop(self):</span>
<span class="terminal-input">...         return &#39;the prop value&#39;</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; obj = Class()</span>
<span class="terminal-input">&gt;&gt;&gt; vars(obj)</span>
<span class="terminal-output">&#123;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; obj.data</span>
<span class="terminal-output">&#39;the class data attr&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; obj.data = &#39;bar&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; vars(obj)</span>
<span class="terminal-output">&#123;&#39;data&#39;: &#39;bar&#39;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; obj.data</span>
<span class="terminal-output">&#39;bar&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; Class.data</span>
<span class="terminal-output">&#39;the class data attr&#39;</span></code></pre>


写 `obj.data = 'bar'` 只建立实例字段。以后通过 `obj.data` 看到实例值，通过 `Class.data` 仍能看到原值。

**示例 22-24 · 同名实例字段无法遮住类上的 property**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; Class.prop</span>
<span class="terminal-output">&lt;property object at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; obj.prop</span>
<span class="terminal-output">&#39;the prop value&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; obj.prop = &#39;foo&#39;</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">  ...</span>
<span class="terminal-error">AttributeError: can&#39;t set attribute &#39;prop&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; obj.__dict__[&#39;prop&#39;] = &#39;foo&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; vars(obj)</span>
<span class="terminal-output">&#123;&#39;data&#39;: &#39;bar&#39;, &#39;prop&#39;: &#39;foo&#39;&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; obj.prop</span>
<span class="terminal-output">&#39;the prop value&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; Class.prop = &#39;baz&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; obj.prop</span>
<span class="terminal-output">&#39;foo&#39;</span></code></pre>


`Class.prop` 取得 property 对象。通过 `obj.prop` 则调用 getter。由于这个特性没有 setter，`obj.prop = 'foo'` 会抛出 `AttributeError`，消息文字随 Python 版本而异。直接在实例字典中插入 `'prop'` 能让 `vars(obj)` 显示 `'foo'`，下一次读取 `obj.prop` 仍会执行类上的 getter。若把 `Class.prop` 替换成普通字符串，默认查找就会优先从实例取值，原先存入实例的 `'foo'` 随即重新可见。

**示例 22-25 · 新增类特性会遮住已有实例字段**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; obj.data</span>
<span class="terminal-output">&#39;bar&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; Class.data</span>
<span class="terminal-output">&#39;the class data attr&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; Class.data = property(lambda self: &#39;the &quot;data&quot; prop value&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; obj.data</span>
<span class="terminal-output">&#39;the &quot;data&quot; prop value&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; del Class.data</span>
<span class="terminal-input">&gt;&gt;&gt; obj.data</span>
<span class="terminal-output">&#39;bar&#39;</span></code></pre>


在运行中把 `Class.data` 换成 property，原来的实例值依然存在，只是普通点访问会先读取特性。删除类上的 property 后，访问恢复到实例值。规则不只适用于 `property`，还适用于按数据描述符协议工作的其他对象。 [Python · 描述符调用规则](https://docs.python.org/3.10/howto/descriptor.html#invocation-from-an-instance)

#### 特性文档

`property(..., doc='...')` 可以显式提供说明，例如 `weight = property(get_weight, set_weight, doc='weight in kilograms')`。没有传入 `doc` 时，通常用 getter 的文档字符串，保存在特性对象的 `__doc__` 上。`help(Foo.bar)` 查看单个特性，`help(Foo)` 则在类的描述符清单中显示它。IDE 也可以读取这份说明。

<img src="/images/fluent-python/dda2559d53c37cf2.webp" alt="图22-1 property 的帮助文档">

*图 22-1 · 分别调用 `help(Foo.bar)` 和 `help(Foo)`。图中节取两份帮助输出的重点，完整输出还会列出类的其他描述符。*

**示例 22-26 · 定义 Foo.bar 的文档**

```python
class Foo:

    @property
    def bar(self):
        """The bar attribute"""
        return self.__dict__['bar']

    @bar.setter
    def bar(self, value):
        self.__dict__['bar'] = value
```

把示例存为 `doc_property.py` 后，可在终端打开交互解释器，查看两处文档。


<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 -i doc_property.py</span>
<span class="terminal-output">&gt;&gt;&gt; help(Foo.bar)</span>
<span class="terminal-output">&gt;&gt;&gt; help(Foo)</span></code></pre>


## 属性工厂、删除与反射接口

### 编写特性工厂

同一套「必须大于零」的规则要同时用于重量和单价。定义 `quantity(storage_name)`，一次生成一个带 getter 和 setter 的 property，让类声明更接近业务含义。

**示例 22-27 · 在 LineItem 中使用 quantity 工厂**

```python
class LineItem:
    weight = quantity('weight')
    price = quantity('price')

    def __init__(self, description, weight, price):
        self.description = description
        self.weight = weight
        self.price = price

    def subtotal(self):
        return self.weight * self.price
```

**示例 22-28 · quantity 工厂的实现**

```python
def quantity(storage_name):

    def qty_getter(instance):
        return instance.__dict__[storage_name]

    def qty_setter(instance, value):
        if value > 0:
            instance.__dict__[storage_name] = value
        else:
            raise ValueError('value must be > 0')

    return property(qty_getter, qty_setter)
```

实际保存文件时，要把 22-28 放在 22-27 前面。每次调用工厂都产生一对 getter 和 setter，两者从各自的闭包里读出本次调用的 `storage_name`。这两个函数定义在工厂里，原书把第一个参数叫作 `instance`，因为真正传入的是触发属性操作的 `LineItem` 实例。最后一行把两者包装为一个 `property` 并返回。

`quantity('weight')` 与 `quantity('price')` 各管理一个键，多个实例使用同一个特性时则分别读写自己的字典。如果对不同字段传入同一个 `storage_name`，对一个字段的赋值就会覆盖另一个字段的值。getter 和 setter 通过实例字典直接取值和存值，避免因点访问同名特性而递归。

在 `weight = quantity('weight')` 中，右边的工厂调用先执行。此时新特性还没绑定到类体里的 `weight`，工厂靠显式实参获得存储名。脚注 11 注明工厂改编自《Python Cookbook》第三版配方 9.21。如果同一条验证规则用于多个类，可把工厂放在共用模块里。

**示例 22-29 · 检查两个特性的底层存储**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; nutmeg = LineItem(&#39;Moluccan nutmeg&#39;, 8, 13.95)</span>
<span class="terminal-input">&gt;&gt;&gt; nutmeg.weight, nutmeg.price</span>
<span class="terminal-output">(8, 13.95)</span>
<span class="terminal-input">&gt;&gt;&gt; nutmeg.__dict__</span>
<span class="terminal-output">&#123;&#39;description&#39;: &#39;Moluccan nutmeg&#39;, &#39;weight&#39;: 8, &#39;price&#39;: 13.95&#125;</span></code></pre>


点访问走 property，底层字典里仍存着实际数值。特性里的校验约束了公共接口；直接访问内部状态的代码仍应遵守类约定。原书指出，这个工厂和手写一对专用 getter、setter 的长度相当，多个字段都可使用它。随着规则增多，可以把校验抽取到描述符类，并由不同子类提供各自的约束。下一章还会用 `__set_name__()` 演示怎样自动取得类属性名。

### 处理属性删除

普通属性也能用 `del obj.attr` 删除。下面先看实例字典中的值如何消失，再用黑骑士的连续台词观察 property 的删除函数如何改变实际状态。示例取材自《巨蟒与圣杯》（*Monty Python and the Holy Grail*）的黑骑士桥段。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; class Demo:</span>
<span class="terminal-input">...     pass</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; d = Demo()</span>
<span class="terminal-input">&gt;&gt;&gt; d.color = &#39;green&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; d.color</span>
<span class="terminal-output">&#39;green&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; del d.color</span>
<span class="terminal-input">&gt;&gt;&gt; d.color</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">AttributeError: &#39;Demo&#39; object has no attribute &#39;color&#39;</span></code></pre>


**示例 22-30 · blackknight.py 用 deleter 推进状态**

```python
class BlackKnight:

    def __init__(self):
        self.phrases = [
            ('an arm', "'Tis but a scratch."),
            ('another arm', "It's just a flesh wound."),
            ('a leg', "I'm invincible!"),
            ('another leg', "All right, we'll call it a draw.")
        ]

    @property
    def member(self):
        print('next member is:')
        return self.phrases[0][0]

    @member.deleter
    def member(self):
        member, text = self.phrases.pop(0)
        print(f'BLACK KNIGHT (loses {member}) -- {text}')
```

**示例 22-31 · 观察连续删除 member**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; knight = BlackKnight()</span>
<span class="terminal-input">&gt;&gt;&gt; knight.member</span>
<span class="terminal-output">next member is:</span>
<span class="terminal-output">&#39;an arm&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; del knight.member</span>
<span class="terminal-output">BLACK KNIGHT (loses an arm) -- &#39;Tis but a scratch.</span>
<span class="terminal-input">&gt;&gt;&gt; del knight.member</span>
<span class="terminal-output">BLACK KNIGHT (loses another arm) -- It&#39;s just a flesh wound.</span>
<span class="terminal-input">&gt;&gt;&gt; del knight.member</span>
<span class="terminal-output">BLACK KNIGHT (loses a leg) -- I&#39;m invincible!</span>
<span class="terminal-input">&gt;&gt;&gt; del knight.member</span>
<span class="terminal-output">BLACK KNIGHT (loses another leg) -- All right, we&#39;ll call it a draw.</span></code></pre>


每次删除从队列移出一项，再打印对应句子。也可显式构造 `property(member_getter, fdel=member_deleter)`。删除语义由类决定，可能清缓存、移除存储值或更新其他字段。覆盖 `__delattr__()` 时，只要委托默认删除逻辑，property 的 deleter 仍有机会生效。

### 属性处理必备的属性与函数

#### 影响查找的特殊属性

| 名字 | 用途及边界 |
| --- | --- |
| `__class__` | 连接对象与其类。特殊方法通常在对象的类型上隐式查找 |
| `__dict__` | 存放可写实例属性的映射。类的字典通过只读代理暴露 |
| `__slots__` | 声明由槽管理的名字。是否同时拥有实例字典还取决于类层次和是否显式声明 `'__dict__'` |

对于一组固定的槽名，脚注 13 建议用元组表达。这是 Alex Martelli 在审阅时提出的建议。类建好时，解释器已按声明创建槽描述符，日后修改声明列表不会重新分配实例布局。

#### 五个内置函数

| 函数 | 行为 |
| --- | --- |
| `dir([obj])` | 为交互提供一组有用名称，可以由 `__dir__()` 定制 |
| `getattr(obj, name[, default])` | 按字符串取属性。遇到 `AttributeError` 时返回已提供的默认值，省略默认值则传播异常 |
| `hasattr(obj, name)` | 尝试读取，若抛 `AttributeError` 则返回假。也可能运行 getter |
| `setattr(obj, name, value)` | 用动态名字执行赋值，触发相应写入逻辑 |
| `vars([obj])` | 返回该对象的 `__dict__`，无字典的对象会抛 `TypeError` |

无参数的 `dir()` 和 `vars()` 分别查看当前作用域的名称和局部映射。调试描述符时，可用 `inspect.getattr_static()` 尝试静态查看定义，避开通常的动态协议。

原书用标准库 `cmd.Cmd.onecmd()` 说明动态查找的用途。解释器读取一行命令后，可以根据命令名找到对应的 `do_...` 方法，再交给它执行。`dir()` 则适合交互探索，对只有槽的实例也能列出候选名称。列表可能省略可访问的名字，例如对类使用 `dir()` 时，通常看不到来自元类的 `__mro__`、`__bases__` 和 `__name__`。读到一个候选名时，属性访问也仍可能失败。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · `hasattr()` 可能走进 getter</strong>

一个属性在类上有定义，但 getter 内部抛出 `AttributeError` 时，`hasattr()` 仍可能返回 `False`。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-7f2c3afb6c-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E5%8C%BA%E5%88%86%E5%B1%9E%E6%80%A7%E5%AE%9A%E4%B9%89%E5%92%8C%E8%AF%BB%E5%8F%96%E5%A4%B1%E8%B4%A5">属性探测实操</a>，用一个拼错的存储字段，分别检查定义是否存在、访问是否成功。

</aside>


#### 自定义属性操作的特殊方法

| 方法 | 何时会用到 |
| --- | --- |
| `__getattribute__(self, name)` | 正常显式读取属性的主入口。自定义时可用 `super().__getattribute__(name)` 委托 |
| `__getattr__(self, name)` | 常规读取抛出 `AttributeError` 后的后备入口 |
| `__setattr__(self, name, value)` | 赋值的入口。委托默认逻辑可继续触发描述符 |
| `__delattr__(self, name)` | 删除的入口。委托默认逻辑可继续触发 deleter |
| `__dir__(self)` | 为 `dir(obj)` 提供候选名称 |

`__delattr__()` 若自行截断流程，特性的 deleter 就不会收到这次删除。调用 `super().__delattr__(name)` 时，默认逻辑仍可执行 deleter。`__getattribute__()` 的委托同理，`super().__getattribute__` 已绑定当前实例，传入 `name` 即可。

`obj.attr` 和 `getattr(obj, 'attr', 42)` 都先经 `__getattribute__()`。给定的 `42` 只在属性读取以 `AttributeError` 失败时作为后备值。`obj.attr = 42` 和 `setattr(obj, 'attr', 42)` 都经 `__setattr__()`。直接操作实例字典里的条目，可以绕过对目标字段的这些钩子。

隐式调用特殊方法时，Python 通常从类型查找。例如 `repr(obj)` 会按类型的特殊方法协议取 `__repr__`，而显式读取 `obj.__repr__` 会走普通属性查找。在实例字典加入同名成员，只能影响后一条显式访问路径。覆盖底层入口会影响大量属性，也容易在读取自身状态时产生递归。公开名字已确定时，可以用 property 或描述符缩小影响范围。 [Python 数据模型 · 自定义属性访问](https://docs.python.org/3.10/reference/datamodel.html#customizing-attribute-access)

### 本章小结

本章先用几个小类简化 JSON 数据集的访问。`FrozenJSON` 把嵌套映射和列表转换成由包装对象和列表组成的结构，借助 `__getattr__()` 在读取属性时按需处理数据。最后一版用 `__new__()` 把类当作工厂，可以返回多种类型的对象。

接着将 JSON 数据整理为一个存放 `Record` 实例的字典。第一版用 `self.__dict__.update(**kwargs)`，直接把关键字实参变成实例属性，这种写法称为 bunch。第二版加入 `Event`，用特性根据编号自动取得关联记录。计算结果有时适合缓存，本章看了手工缓存和 `functools.cached_property`。后者在某些布局中不适用，还可以把 `@property` 放在 `@functools.cache` 外层。

`LineItem` 展示了特性用于验证的另一面。`weight` 的 setter 拒绝零和负值。进一步弄清 `property` 的语法及查找规则后，我们写了一个特性工厂，让 `weight` 和 `price` 共用校验。这个工厂利用闭包保留各自的存储键，也利用特性优先于实例属性的查找规则，一份逻辑就能用在多个字段上。

最后看怎样通过特性处理删除，再回顾 Python 用于属性元编程的特殊属性、内置函数和特殊方法。下一章会把特性的机制放进更一般的描述符模型里。

### 延伸阅读

- Python 语言参考解释属性访问与特殊方法查找，标准库文档列出 `getattr()`、`dir()`、`vars()` 等函数。 [内置函数](https://docs.python.org/3.10/library/functions.html) · [描述符指南](https://docs.python.org/3.10/howto/descriptor.html)
- David Beazley 和 Brian K. Jones 的《Python Cookbook》第三版有三条相关配方。8.8 展示怎样在子类中扩展继承来的特性，8.15 用代理类展示属性委托及本章多种特殊方法，9.21 讲怎样消除重复的特性方法，是示例 22-28 的来源。
- Alex Martelli、Anna Ravenscroft 和 Steve Holden 合著的《Python in a Nutshell》第三版，先用约 15 页从头交代类的语义和描述符，再用三页解释特性。本章的开头引文就出自这三页。
- Bertrand Meyer 开创了契约式设计，也设计了 Eiffel。他的《Object-Oriented Software Construction》第二版前六章讲面向对象分析与设计，第 11 章讲契约式设计，第 35 章评论 Simula、Smalltalk、CLOS、Objective-C、C++ 与 Java 等语言。书中一直用易读的记法写伪代码，最后一页才揭示那套记法就是 Eiffel。

### 题外话

#### 统一访问的收益与成本

Bertrand Meyer 的统一访问原则主张，为调用者提供一致的访问形式。作为 API 用户，看见 `product.price` 时，可以用同样的语法读取保存的值或即时计算的值。Ramalho 从消费者的角度提到，书中举例说查询经比价网站到达时，价格可能比在店内浏览时更低。这相当于让习惯在同一家店里浏览的老客户吃亏。

这段题外话也引出一个接口设计问题。一行 `product.price` 若可能变得昂贵或耗时，调用方就有理由知道读取代价。抽象能让用户用更少代码完成更多工作，同时也可能隐藏表达式的运行成本。原作者指向 Ward Cunningham 的 wiki，那里有关于统一访问原则利弊的讨论。

Smalltalk 和 Ruby 的实例字段不直接公开，需要通过方法访问，Ruby 用 `product.price` 调用 getter，Smalltalk 写成 `product price`。Java 则有四种成员访问级别，包括省略修饰符时采用的包级访问。Java 项目通常把字段声明为私有，再提供访问方法。IDE 可以生成这些方法，但维护者仍要从大量直接读写字段的方法里找出有业务逻辑的部分。

作者引用 Alex Martelli 的计数器例子。在 Python 可以写 `someInstance.widgetCounter += 1`，在传统的 Java 访问器风格下，同一操作用 `someInstance.setWidgetCounter(someInstance.getWidgetCounter() + 1)` 表达。作者也考虑过，将无额外参数、返回数据且无副作用的方法改成只读特性。本章的 `LineItem.subtotal()` 是候选。像 `list.clear()` 这样有意改变状态的操作，则应保留显式调用。

作者参与的 Pingo GPIO 库将部分交互做成特性。用户用 `pin.value` 读取模拟引脚的值，用 `pin.mode = OUT` 设置数字引脚的模式。硬件驱动可能要做不少工作，但这种写法方便在 Jupyter Notebook 等环境中探索。Python 也允许先公开一个普通属性，后来再把读写委托给特性或描述符。

#### __new__ 与工厂

Python 用相同的语法调用函数和创建实例。写下 `obj = foo()` 时，`foo` 可以是类，也可以是其他可调用对象。受 C++ 影响的一些语言用 `new` 区分实例创建和函数调用，而作者多年来曾以为 `property` 是函数，日常使用并未因此受阻。

原书脚注指向 Jonathan Amsterdam 的《Java’s new Considered Harmful》，以及 Joshua Bloch 的《Effective Java》第三版第 1 条。工厂有几种常见用途。它可以返回已经构造的实例来控制数量，单例模式就是一例。还可以缓存构建开销很大的对象，或按实参返回不同类型。普通构造器通常更简单，工厂会用额外代码换取灵活性。采用 `new` 的语言若要把公开构造器改为工厂，往往得修改调用方。Python 的相同调用语法让接口两边都容易调整，既可以把类替换成工厂函数，也可以把简单函数换成类。类本身也可借 `__new__()` 返回不同类型或已有实例。

脚注 15 将这些用途追溯到 Jonathan Amsterdam 关于 Java `new` 的文章，以及 Joshua Bloch《Effective Java》第三版第 1 条关于静态工厂方法的建议。

作者随后讨论类名的大小写。PEP 8 推荐用 CapWords 命名类，标准库里的 `OrderedDict` 遵循这种形式，`property`、`str` 和 `defaultdict` 则使用小写。虽然类和函数的调用写法相同，需要编写子类时仍要知道手里的对象是否可以作为基类。作者因此倾向在自己的代码中统一类名约定，也希望标准库类名更一致。

### 本章重点自测

1. 何时执行 `__getattr__()`？把缺失键的 `KeyError` 直接抛出去有什么后果？
2. `class`、`class_` 和 `items` 分别会给点访问带来什么问题？
3. `__new__()` 返回一个列表时，当前类的 `__init__()` 还会运行吗？
4. `event.venue` 怎样从 `venue_serial` 得到场馆 `Record`？
5. `speakers` getter 再读 `self.speakers` 时为什么会递归？
6. 为什么示例 22-15 第二次读取仍可能重新取值？
7. 为什么不能把 `Event.speakers` 直接换成 `cached_property`？
8. `cached_property` 和 `@property` 叠 `@cache` 怎样分别失效？
9. `cached_property` 在 Python 3.12 发生了哪一项并发相关变化？
10. 写入 `obj.__dict__['prop']` 后，为什么 `obj.prop` 仍走 getter？
11. 构造方法中的 `self.weight = weight` 怎样复用与后续修改相同的验证？
12. property 工厂怎样让 `weight` 与 `price` 不互相覆盖？
13. `help(Foo.bar)` 的字符串从哪里来？
14. 添加自定义 `__delattr__()` 后，怎样保留属性的 deleter 行为？
15. Python 3.12 中两个线程第一次读取同一个 `cached_property`，为什么两个调用都可能进入 getter？若计算有一次性副作用，接口要额外保证什么？
16. JSON 同时有 `'K'` 和 `'K'` 两个键。为什么 `view.K` 与 `getattr(view, 'K')` 可能返回不同值？怎样准确取到原始键？
17. 类的 `quantity` setter 拒绝负数。调用 `vars(item).update({"quantity": -1})` 会经过校验吗？随后读取 `item.quantity` 由谁决定？
18. 两个短命实例分别用 `cached_property` 和 `@property` 叠 `@cache` 缓存一个纯数字。两者都读过一次，删除外部变量后，哪一个实例可能仍被持有？怎样验证？
19. `hasattr(order, 'total')` 返回 `False`，为什么类上可能仍有 `total` 的 property？怎样区分定义存在和读取失败？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. 常规读取抛出 `AttributeError` 后才进入后备钩子。若缺失键抛 `KeyError`，带默认值的 `getattr()` 和 `hasattr()` 都可能传播异常。
2. `class` 是保留字，改成 `class_` 可能与真实键重名。`items` 可能碰到字典自身的方法。
3. 不会。普通类调用只在 `__new__()` 返回该类或其子类实例时进入初始化。
4. 将编号拼成 `venue.1449` 一类键，再在索引中取对应记录。
5. 类上的 property 比同名实例字段优先，点访问会再次进入同一个 getter。
6. 字面字符串不会发生类私有名称改写，检查的键和实际存储键不同。
7. 同名的实例字段里已有讲者编号，实例值会遮住非数据描述符。
8. 前者可删实例的同名值。后者的缓存属于 getter 包装器，清除方式是调用 `cache_clear()`，会影响该包装器的所有条目。
9. 移除了原先每个描述符一把的锁，竞争读取时 getter 可能运行多次。
10. 因为 `property` 是数据描述符，优先于实例字典。
11. 这句赋值本身调用 property 的 setter，因此走同一个范围校验。
12. 两次工厂调用创建独立闭包，分别捕获自己的存储键。
13. 来自 property 的 `__doc__`，通常从 getter 文档字符串取得，也能显式传入。
14. 把该名称交给 `super().__delattr__(name)` 继续走默认的删除协议。
15. 两次访问都可能在同名实例键尚未写入时进入 getter。若副作用只能发生一次，业务层需要明确同步与复用条件，例如在同一临界区检查自己的缓存、执行计算并保存结果。
16. Python 解析点号后的标识符时，把 `K` 归一化成 `K`。`getattr()` 接收的字符串保持原样。需要按外部拼写精确索引时，可用 `view['K']` 和 `view['K']` 分别读取。
17. 直接更新的是实例字典，setter 不会运行。点语法读取时，类上的 property 优先，读到的是 getter 返回的值。
18. 函数缓存的键包含 `self` 并持有它。用 `weakref.ref()` 在删除变量前记下对象的弱引用，再比较清空函数缓存前后的 `ref()`。实例字典里的纯数字随实例一起管理，在此例中没有让类反过来持有实例。
19. `hasattr()` 会执行读取。如果 getter 抛出 `AttributeError`，且后续没有返回有效值的 `__getattr__()`，最终结果就是 `False`。用 `inspect.getattr_static(order, 'total')` 对照描述符是否存在，再直接读取 `order.total` 检查异常的来源。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-c89b258a9c-1/">第 23 章 属性描述符</a>
