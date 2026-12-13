---
title: TCP 异步流、背压与连接生命周期
date: '2026-12-13 08:58:00'
description: Python 学习笔记，TCP 异步流、背压与连接生命周期。
cover: /images/covers/fluent-b767eeb914-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: 6ffaf2f4e92bb7c6
obsidian_day: '2026-12-13'
obsidian_order: 119
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>多丽米亚（第六世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a19ada9cbe-1/#asyncio-TCP-%E6%9C%8D%E5%8A%A1">TCP 服务</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a19ada9cbe-1/#%E5%BC%82%E6%AD%A5%E4%B8%8A%E4%B8%8B%E6%96%87%E7%AE%A1%E7%90%86%E5%99%A8">异步上下文</a>

TCP 提供有序字节流。应用自己规定如何分割消息，例如每条文本记录以换行结束。**背压**是在接收方或中间缓冲跟不上时，促使发送方降低写入速度。对 asyncio 流，`write()` 将数据排入发送缓冲，`await drain()` 等待达到流控条件。收到 EOF 表示输入方向结束，不代表监听服务器要一起关闭。

## 综合练习 · 两个回环客户端共享一个服务

用随机端口启动服务器，两个客户端同时发一行数据。服务端将这一行转换为大写，并为每个连接在 `finally` 中关闭对应 writer。测试结束后，监听器也离开自己的异步上下文。

```python
import asyncio


async def main():
    closed = set()
    all_clients_closed = asyncio.Event()

    async def handle(reader, writer):
        peer = writer.get_extra_info('peername')
        try:
            request = await reader.readline()
            if request:
                writer.write(request.upper())
                await writer.drain()
        finally:
            writer.close()
            try:
                await writer.wait_closed()
            finally:
                closed.add(peer)
                if len(closed) == 2:
                    all_clients_closed.set()

    server = await asyncio.start_server(handle, '127.0.0.1', 0, limit=4096)
    async with server:
        port = server.sockets[0].getsockname()[1]

        async def call(message):
            reader, writer = await asyncio.open_connection('127.0.0.1', port)
            try:
                writer.write(message + b'\n')
                await writer.drain()
                result = await reader.readline()
                assert await reader.read() == b''
                return result
            finally:
                writer.close()
                await writer.wait_closed()

        results = await asyncio.gather(call(b'alpha'), call(b'beta'))
        assert results == [b'ALPHA\n', b'BETA\n']
        await all_clients_closed.wait()
        assert len(closed) == 2
    assert not server.is_serving()


asyncio.run(asyncio.wait_for(main(), timeout=5))
```

`gather()` 让客户端调用可以重叠，返回列表仍和输入同序。客户端读到空字节之前已取得响应。关闭任一条连接只影响这一条流，关闭监听器则停止接收新连接。业务系统若要优雅停机，还应单独等待已接入的处理任务；示例先等两个连接都收尾，再离开监听作用域。大响应可以分块写入并等待 `drain()`，测试短行只涵盖协议和清理路径。 [Python · asyncio Streams](https://docs.python.org/3.10/library/asyncio-stream.html)

## 综合练习 · 停止监听后完成在途请求

服务停机时先停止接纳新连接，再让已经接入的客户端读完响应。在同一个随机分配的回环端口上测试两条路径。用事件确定旧连接已进入处理函数，避免靠延时猜测执行顺序。

```python
import asyncio


async def main() -> None:
    handler_started = asyncio.Event()
    handler_closed = asyncio.Event()

    async def handle(
        reader: asyncio.StreamReader, writer: asyncio.StreamWriter,
    ) -> None:
        handler_started.set()
        try:
            line = await reader.readline()
            if line:
                writer.write(line.upper())
                await writer.drain()
        finally:
            writer.close()
            try:
                await writer.wait_closed()
            finally:
                handler_closed.set()

    server = await asyncio.start_server(handle, '127.0.0.1', 0)
    async with server:
        port = server.sockets[0].getsockname()[1]
        reader, writer = await asyncio.open_connection('127.0.0.1', port)
        try:
            await handler_started.wait()
            server.close()
            assert not server.is_serving()

            try:
                _, unexpected = await asyncio.open_connection('127.0.0.1', port)
            except ConnectionRefusedError:
                pass
            else:
                unexpected.close()
                await unexpected.wait_closed()
                raise AssertionError('the closed listener accepted a new client')

            writer.write(b'pending request\n')
            await writer.drain()
            assert await reader.readline() == b'PENDING REQUEST\n'
            assert await reader.read() == b''
        finally:
            writer.close()
            await writer.wait_closed()

        await handler_closed.wait()
    assert not server.is_serving()


asyncio.run(asyncio.wait_for(main(), timeout=5))
```

关闭监听之后，新的 TCP 握手无法接入，原连接上的请求仍由原处理函数完成。程序在等待服务完全退出前，先让现有连接结束，并用事件明确确认处理函数已经执行清理。业务服务器的停机协议还要规定等待多久，以及超过时限后如何处理剩余连接。 [Python 3.14 · asyncio.Server](https://docs.python.org/3.14/library/asyncio-eventloop.html#asyncio.Server)
## 综合练习 · 区分分段、空行和 EOF

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a19ada9cbe-1/#asyncio-TCP-%E6%9C%8D%E5%8A%A1">asyncio TCP 服务</a>

TCP 只交付一串有序字节。一次读取可能只收到一条消息的前半段，也可能收到不止一条消息。下面直接把数据分段送给 `StreamReader`，验证它如何按换行符划分输入。

```python
import asyncio


async def check_lines() -> None:
    reader = asyncio.StreamReader()
    read_started = asyncio.Event()

    async def read_first_line() -> bytes:
        read_started.set()
        return await reader.readline()

    reader.feed_data(b"cat")
    first = asyncio.create_task(read_first_line())
    await read_started.wait()
    assert not first.done()

    reader.feed_data(b" face\n\nfire")
    assert await first == b"cat face\n"
    assert await reader.readline() == b"\n"
    reader.feed_eof()
    assert await reader.readline() == b"fire"
    assert await reader.readline() == b""
    assert reader.at_eof()


asyncio.run(check_lines())
```

`cat` 尚未到换行，读取任务会等下去。第二段数据补齐首行，随后还有一个空行和未加换行的 `fire`。EOF 到来时最后这段仍会被交付。若自定义协议要求每条指令都必须带换行，应在解释数据前检查该终止符。本例用 `feed_data()` 模拟传输层喂入的字节，网络服务通常直接使用 `start_server()` 提供的 reader。[Python 3.10 · StreamReader.readline](https://docs.python.org/3.10/library/asyncio-stream.html#asyncio.StreamReader.readline)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-70922296ad-1/">TypedDict 与外部数据校验</a>
