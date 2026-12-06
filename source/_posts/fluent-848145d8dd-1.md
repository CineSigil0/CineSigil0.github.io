---
title: 上下文管理器的异常路径与文件替换
date: '2026-12-06 08:11:00'
description: Python 学习笔记，上下文管理器的异常路径与文件替换。
cover: /images/covers/fluent-848145d8dd-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 0a36030229bf1982
obsidian_day: '2026-12-06'
obsidian_order: 72
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>橡实果（第三世代）</li><li>长鼻叶（第三世代）</li><li>狡猾天狗（第三世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0e5cc75362-1/#%E4%B8%8A%E4%B8%8B%E6%96%87%E7%AE%A1%E7%90%86%E5%99%A8%E4%B8%8E-with-%E5%9D%97">上下文协议</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0e5cc75362-1/#%E4%BD%BF%E7%94%A8-contextmanager">生成器管理器</a>

上下文管理器是为 `with` 提供 `__enter__()` 与 `__exit__()` 的对象。前者提供进入逻辑与 `as` 的值。只要进入成功，后者就会在离开时调用，连 `as` 目标赋值失败也算在退出协议内。如果进入过程中获取了部分资源随后抛出异常，同一个管理器的 `__exit__()` 不会接管，进入逻辑要负责释放已取得的部分。返回真值仅在处理异常时决定抑制；清理工作仍由代码实际完成。 [Python 语言参考 · with](https://docs.python.org/3.10/reference/compound_stmts.html#the-with-statement)

## 综合练习 · 成功才替换报表

导出工具要改写已有报表。若序列化写了一半便报错，读者仍要能看见旧文件。将新内容写入同目录临时文件，成功关闭后用 `os.replace()` 发布，最后清理未使用的临时路径。

```python
import os
from contextlib import contextmanager
from pathlib import Path
from tempfile import NamedTemporaryFile, TemporaryDirectory
from typing import Iterator, TextIO


@contextmanager
def replace_text(target: Path) -> Iterator[TextIO]:
    staging = NamedTemporaryFile(
        mode='w', encoding='utf-8', dir=target.parent, delete=False
    )
    staged_path = Path(staging.name)
    try:
        with staging:
            yield staging
        os.replace(staged_path, target)
    finally:
        staged_path.unlink(missing_ok=True)


with TemporaryDirectory() as directory:
    report = Path(directory) / 'report.txt'
    report.write_text('原报表\n', encoding='utf-8')

    try:
        with replace_text(report) as out:
            out.write('写到一半\n')
            raise ValueError('报表校验失败')
    except ValueError as error:
        assert str(error) == '报表校验失败'
    else:
        raise AssertionError('应该把校验异常交给调用方')

    assert report.read_text(encoding='utf-8') == '原报表\n'
    assert list(report.parent.iterdir()) == [report]

    with replace_text(report) as out:
        out.write('完整新报表\n')

    assert report.read_text(encoding='utf-8') == '完整新报表\n'
    assert list(report.parent.iterdir()) == [report]
```

1. 进入时在目标目录创建临时文件，将可写流交给调用方。成功写完并关闭文件后，才执行替换。
2. 假如写入、校验、关闭或替换失败，`finally` 尝试删除暂存文件。这里不捕获业务异常，调用方可以根据失败采取后续动作。
3. 同一文件系统中，成功执行的替换是原子的。这个示例只解决文件名在发布时的可见性，断电耐久性、权限继承和并发写入协调需要各自的设计。 [Python · os.replace](https://docs.python.org/3.10/library/os.html#os.replace)

## 综合练习 · 打开第三个文件失败时回收前两个

合并报表前要打开一组输入文件，数量由调用方决定。假设前两个文件存在，第三个不存在。用真实临时文件记录进入和关闭的次序，同时检查合并逻辑是否已经开始。

```python
from collections.abc import Iterable, Iterator
from contextlib import ExitStack, contextmanager
from pathlib import Path
from tempfile import TemporaryDirectory
from typing import TextIO


@contextmanager
def open_part(path: Path, events: list[str]) -> Iterator[TextIO]:
    source = path.open(encoding='utf-8')
    try:
        with source:
            events.append(f'opened {path.name}')
            yield source
    finally:
        assert source.closed
        events.append(f'closed {path.name}')


@contextmanager
def open_parts(
    paths: Iterable[Path], events: list[str],
) -> Iterator[list[TextIO]]:
    with ExitStack() as stack:
        sources = [stack.enter_context(open_part(path, events)) for path in paths]
        yield sources


with TemporaryDirectory() as directory:
    root = Path(directory)
    first, second, missing = (root / name for name in ('one.txt', 'two.txt', 'missing.txt'))
    first.write_text('A\n', encoding='utf-8')
    second.write_text('B\n', encoding='utf-8')
    expected = ['opened one.txt', 'opened two.txt', 'closed two.txt', 'closed one.txt']

    events: list[str] = []
    try:
        with open_parts([first, second, missing], events):
            raise AssertionError('merge must wait for all files')
    except FileNotFoundError as error:
        assert error.filename == str(missing)
    else:
        raise AssertionError('missing file was accepted')
    assert events == expected

    events.clear()
    with open_parts([first, second], events) as sources:
        assert ''.join(source.read() for source in sources) == 'A\nB\n'
    assert all(source.closed for source in sources)
    assert events == expected
```

第三次进入失败时，`open_parts()` 还没有产出列表，调用方的 `with` 主体也没有运行。此时内部的 `ExitStack` 已登记了前两个成功进入的上下文，立即按逆序退出。正常读取完成时使用同一套清理逻辑。若单个管理器内部先取得多个资源再失败，它仍需负责自己的部分清理。 [Python 标准库 · ExitStack](https://docs.python.org/3.10/library/contextlib.html#contextlib.ExitStack)

## 综合练习 · 把成功打开的文件交给调用方关闭

接着上例运行，复用 `open_part()` 记录真实文件的关闭。初始化函数只有在所有文件都已打开时才把退出回调交给调用方。分别检查初始化失败和交接后业务失败。

```python
def prepare_parts(
    paths: Iterable[Path], events: list[str],
) -> tuple[list[TextIO], ExitStack]:
    with ExitStack() as acquiring:
        sources = [acquiring.enter_context(open_part(path, events)) for path in paths]
        return sources, acquiring.pop_all()


with TemporaryDirectory() as directory:
    root = Path(directory)
    first, second = root / 'one.txt', root / 'two.txt'
    first.write_text('A\n', encoding='utf-8')
    second.write_text('B\n', encoding='utf-8')
    events = []

    try:
        prepare_parts([first, second, root / 'missing.txt'], events)
    except FileNotFoundError:
        assert events == [
            'opened one.txt', 'opened two.txt', 'closed two.txt', 'closed one.txt',
        ]
    else:
        raise AssertionError('the missing file should abort preparation')

    events.clear()
    sources, cleanup = prepare_parts([first, second], events)
    try:
        with cleanup:
            assert events == ['opened one.txt', 'opened two.txt']
            assert all(not source.closed for source in sources)
            assert sources[0].read() == 'A\n'
            raise ValueError('merge failed after preparation')
    except ValueError as exc:
        assert str(exc) == 'merge failed after preparation'
    else:
        raise AssertionError('the merge failure should reach the caller')

    assert all(source.closed for source in sources)
    assert events == [
        'opened one.txt', 'opened two.txt', 'closed two.txt', 'closed one.txt',
    ]
```

第三个文件打开失败时，`pop_all()` 还没执行，获取阶段的栈负责清理。全部打开后，`pop_all()` 把回调转移给新栈，旧栈在函数返回时已经空了。调用方用 `with cleanup:` 接管，即使合并失败，也会逆序关闭文件。若退出回调依赖异常信息，应使用 `with` 保留调用方的异常上下文。手动 `close()` 会按无异常退出调用回调。 [Python 标准库 · ExitStack.pop_all 与 close](https://docs.python.org/3.10/library/contextlib.html#contextlib.ExitStack.pop_all)

## 综合练习 · 异常抑制放在哪一层

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0e5cc75362-1/#%E4%B8%8A%E4%B8%8B%E6%96%87%E7%AE%A1%E7%90%86%E5%99%A8%E4%B8%8E-with-%E5%9D%97">回第 18 章 · 上下文管理器与 with 块</a>

导入一批订单时，第二条记录校验失败。调用方可以选择跳过整批，并继续处理其他批次。此时要让事务先收到异常并回滚，然后再由外层处理它。下面用内存数据库观察两种顺序，无需准备数据库文件。

```python
import sqlite3
from contextlib import closing, suppress


class InvalidOrder(ValueError):
    pass


def insert_batch(db: sqlite3.Connection) -> None:
    db.execute("INSERT INTO orders VALUES (?)", ("A-11",))
    raise InvalidOrder("订单 A-12 缺少金额")


with closing(sqlite3.connect(":memory:")) as db:
    db.execute("CREATE TABLE orders (order_id TEXT NOT NULL)")

    with suppress(InvalidOrder), db:
        insert_batch(db)
    assert db.execute("SELECT order_id FROM orders").fetchall() == []

    with db, suppress(InvalidOrder):
        insert_batch(db)
    assert db.execute("SELECT order_id FROM orders").fetchall() == [("A-11",)]
```

第一段先退出 `db`，事务收到 `InvalidOrder` 并回滚。其后才由 `suppress` 抑制异常。第二段先退出 `suppress`，所以事务上下文看见的是正常结束，第一条记录会被提交。这里用连接的默认事务模式，第一条 `INSERT` 会启动事务。最后由最外层 `closing` 关闭连接。[Python 标准库 · SQLite 连接的上下文管理](https://docs.python.org/3.10/library/sqlite3.html#how-to-use-the-connection-context-manager)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-172433ffc3-1/">上下文管理器概念</a>
