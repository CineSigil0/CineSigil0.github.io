---
title: 命令模式、宏命令与撤销
date: '2026-12-06 08:06:00'
description: Python 学习笔记，命令模式、宏命令与撤销。
cover: /images/covers/fluent-3b41ba6601-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 6f7f578951fd5c4d
obsidian_day: '2026-12-06'
obsidian_order: 67
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>可可多拉（第三世代）</li><li>可多拉（第三世代）</li><li>波士可多拉（第三世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a162247a69-1/#%E5%91%BD%E4%BB%A4%E6%A8%A1%E5%BC%8F">命令模式</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a021a0756e-1/">先修 · 部分应用与接口适配</a>

**命令模式**将请求封装成可在稍后执行的操作。调用者控制何时触发，接收者提供实施动作，命令负责适配接收者和所需参数。宏命令把多个兼容命令组合为一个入口。顺序执行遇到异常时，已完成步骤通常仍有效，除非有事务或补偿规则。

若要撤销，系统需要能恢复执行前的状态，或明确补偿动作。撤销应只针对成功执行的操作，并且一般按与执行相反的顺序。对外部系统，补偿本身可能失败，不能把本地列表恢复等同于跨服务原子回滚。

## 综合练习 · 为单用户文本缓冲区追加与撤销

命令绑定具体缓冲区和文本。保存第一次执行前的快照。这里用严格的后进先出历史，且约定修改都通过这个入口。菜单只要交出命令，完全不必知道文档中的字符串细节。

```python
from dataclasses import dataclass


@dataclass
class Document:
    text: str = ''


@dataclass
class AppendText:
    document: Document
    suffix: str
    previous: str | None = None

    def __call__(self) -> None:
        if self.previous is not None:
            raise RuntimeError('command already executed')
        self.previous = self.document.text
        self.document.text += self.suffix

    def undo(self) -> None:
        if self.previous is None:
            raise RuntimeError('command has not executed')
        self.document.text = self.previous
        self.previous = None


document = Document('hello')
history: list[AppendText] = []
for word in (' world', '!'):
    command = AppendText(document, word)
    command()
    history.append(command)
assert document.text == 'hello world!'
history.pop().undo()
assert document.text == 'hello world'
history.pop().undo()
assert document.text == 'hello'
```

再把命令和撤销历史放到不同模块，检查编辑器的事件处理函数是否只依赖命令契约。若其他协作者也能编辑文档，旧快照可能覆盖别人的改动，此时需要版本或更细粒度的操作记录。

## 综合练习 · 验证宏命令失败后的撤销边界

接着上例运行。第一步修改正文，第二步修改标题，第三步再改正文。规定标题最多 8 个字符，第二步故意使用超长后缀。预测异常之后两个文档分别是什么内容，再检查撤销历史。

```python
def write_title_then_validate(document: Document, suffix: str) -> None:
    document.text += suffix
    if len(document.text) > 8:
        raise ValueError('title is too long')


def validate_then_write_title(document: Document, suffix: str) -> None:
    candidate = document.text + suffix
    if len(candidate) > 8:
        raise ValueError('title is too long')
    document.text = candidate


for update_title, expected_title in (
    (write_title_then_validate, 'Draft - updated'),
    (validate_then_write_title, 'Draft'),
):
    body = Document('Hello')
    title = Document('Draft')
    append_body = AppendText(body, ' world')
    finish_body = AppendText(body, '!')
    history: list[AppendText] = []

    try:
        append_body()
        history.append(append_body)
        update_title(title, ' - updated')
        finish_body()
        history.append(finish_body)
    except ValueError as exc:
        assert str(exc) == 'title is too long'
    else:
        raise AssertionError('the title update should fail')

    assert body.text == 'Hello world'
    assert title.text == expected_title
    assert history == [append_body]
    history[-1].undo()
    history.pop()
    assert body.text == 'Hello'
    assert title.text == expected_title
```

第一种实现抛异常时，标题已经被写入。历史里只有正常完成的正文命令，撤销后正文回到原状，标题仍然超长。第二种实现先计算并校验候选标题，只有通过校验才写入。对于这个单线程示例，一次赋值就能提交单个文档的修改。若一步命令要同时写多个对象或调用外部服务，应另外定义失败时的恢复规则。历史记录能撤销哪些修改，取决于每个命令怎样报告成功、记录状态和处理异常。

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-68db3758ea-1/">命名元组与数据类如何选择</a>
