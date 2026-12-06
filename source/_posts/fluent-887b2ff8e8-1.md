---
title: 浅拷贝、深拷贝与接口边界
date: '2026-12-06 08:08:00'
description: Python 学习笔记，浅拷贝、深拷贝与接口边界。
cover: /images/covers/fluent-887b2ff8e8-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 66a887b4ffeda0bc
obsidian_day: '2026-12-06'
obsidian_order: 69
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>小嘴蜗（第五世代）</li><li>敏捷虫（第五世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-19f2e12bc7-1/#%E9%BB%98%E8%AE%A4%E6%98%AF%E6%B5%85%E6%8B%B7%E8%B4%9D">浅拷贝</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-19f2e12bc7-1/#%E5%8F%AF%E5%8F%98%E5%AE%9E%E5%8F%82%E7%9A%84%E9%98%B2%E5%BE%A1%E6%80%A7%E5%A4%84%E7%90%86">防御性复制</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-bd12865425-1/">先修 · 引用与别名</a>

给内置列表做浅拷贝，会得到一个新的外层列表，原来的各个对象仍能从对应槽位访问。深拷贝递归处理对象图，记录复制过的对象，以保留副本内部应有的共享与循环。某些不可变对象或自定义类型的行为可以复用现有对象。

<img src="/images/fluent-python/f1066c2f424080c2.webp" alt="图6-3 浅拷贝后共享内层对象">

| 本次会改动什么 | 边界做法 |
| --- | --- |
| 只增删或重排外层列表 | 复制外层 |
| 会改列表中某项持有的可变字段 | 复制该项与会改动的字段 |
| 需要独立编辑整棵普通数据结构 | 评估 `deepcopy()` 或构造独立的业务快照 |
| 需要就地更新调用方提供的容器 | 明确写进接口契约，并验证调用方能观察到变化 |

文件、套接字等外部资源一般没有能通用复制的独立副本。复杂对象含有这些资源时，应以其领域规则定义哪些状态需要重建。

## 工程案例 · 排班编辑器保护传入数据

编辑器要允许添加某个班次的员工。试着先浅拷贝，再只复制本例需要隔离的层。

```python
schedule = [{"day": "Monday", "staff": ["Ana"]}]

shallow = list(schedule)
assert shallow[0] is schedule[0]
assert shallow[0]["staff"] is schedule[0]["staff"]

editable = [
    {**shift, "staff": list(shift["staff"])}
    for shift in schedule
]
editable[0]["staff"].append("Bo")
assert editable[0]["staff"] == ["Ana", "Bo"]
assert schedule[0]["staff"] == ["Ana"]
```


<details class="fluent-callout" data-kind="solution"><summary>解析</summary>

浅拷贝只断开外层的共享。编辑器将班次字典和员工列表重新构造，就切断了这次编辑会触及的别名。员工名是字符串，可以共享。未来如果员工变成含联系方式的字典，且编辑器允许改它，就需要重新定义复制范围。

</details>


## 工程案例 · 整批复制和逐班复制

周一和周二暂时共用一份排班模板。需求一是克隆整周，同时让两天继续共用新模板。需求二是分别编辑每一天。先预测哪一种复制做法会产生哪个结果。

```python
from copy import deepcopy


template = ['Ana']
week = {'Monday': template, 'Tuesday': template}

weekly_snapshot = deepcopy(week)
assert weekly_snapshot['Monday'] is weekly_snapshot['Tuesday']
assert weekly_snapshot['Monday'] is not template
weekly_snapshot['Monday'].append('Bo')
assert weekly_snapshot['Tuesday'] == ['Ana', 'Bo']
assert week['Tuesday'] == ['Ana']

editable_days = {day: deepcopy(staff) for day, staff in week.items()}
assert editable_days['Monday'] is not editable_days['Tuesday']
editable_days['Monday'].append('Bo')
assert editable_days['Tuesday'] == ['Ana']
assert week['Monday'] == ['Ana']
```

`deepcopy()` 在本次调用中维护一份 `memo`，记录已复制的对象。整周一起复制时，周二遇到的源列表已经有副本，于是两天继续共享。逐天复制会发起两次独立调用，所以两天能各自编辑。验收时可以用 `is` 检查共享关系，再修改一天并观察另一天和原始数据。[Python 标准库 · copy](https://docs.python.org/3.10/library/copy.html#copy.deepcopy)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-cff32d2a66-1/">切片对象与索引协议</a>
