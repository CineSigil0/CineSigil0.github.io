---
title: 后台任务、重试与幂等
date: '2026-12-04 08:50:00'
description: Python 学习笔记，后台任务、重试与幂等。
cover: /images/covers/fluent-dbef3f91e6-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: a19c1c1829441b94
obsidian_day: '2026-12-04'
obsidian_order: 51
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>木守宫（第三世代）</li><li>森林蜥蜴（第三世代）</li><li>蜥蜴王（第三世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-89d91b46cc-1/#%E5%88%86%E5%B8%83%E5%BC%8F%E4%BB%BB%E5%8A%A1%E9%98%9F%E5%88%97">分布式任务队列</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-89d91b46cc-1/#WSGI-%E5%BA%94%E7%94%A8%E6%9C%8D%E5%8A%A1%E5%99%A8">WSGI 请求分派</a>

**后台任务**是接收后可与发起请求分开执行的工作。**生产者**产生任务消息，**消费者**领取和执行它。**确认**用于告知消息系统本次消息已处理。某些可靠交付策略会在未收到确认时重新投递，因此同一任务可能被执行多次。这里的**幂等**要求相同业务操作重复执行后，对外可观察的业务结果保持一致。

## 综合练习 · 重复投递只发布一次报表

模拟报表请求、任务执行和结果查询。客户端第一次提交得到任务号，后台工作者随后生成报表。模拟「报表已写成，但还没记成功就中断」的失败窗口，第二次处理需要认出已经产生的报表。

```python
from collections import deque

queue = deque()
requests = {}
status = {}
reports = {}
publications = []


def submit(request_key, content):
    if request_key in requests:
        task_id, original = requests[request_key]
        if original != content:
            raise ValueError('该请求编号已经用于另一份报表')
        return task_id

    task_id = f'report-{len(requests) + 1}'
    requests[request_key] = (task_id, content)
    status[task_id] = 'queued'
    queue.append((task_id, content))
    return task_id


def execute(task_id, content, *, fail_after_write=False):
    status[task_id] = 'running'
    if task_id not in reports:
        reports[task_id] = content.upper()
        publications.append(task_id)
    if fail_after_write:
        status[task_id] = 'retryable'
        raise RuntimeError('确认之前中断')
    status[task_id] = 'done'


task = submit('invoice-008/v1', 'monthly report')
assert submit('invoice-008/v1', 'monthly report') == task
assert status[task] == 'queued'
message = queue.popleft()

try:
    execute(*message, fail_after_write=True)
except RuntimeError:
    assert status[task] == 'retryable'
else:
    raise AssertionError('应触发确认之前中断')

execute(*message)
assert status[task] == 'done'
assert reports[task] == 'MONTHLY REPORT'
assert publications == [task]
```

这里用字典和列表模拟单进程的状态存储，普通的条件检查与写入在多消费者环境中会有竞争。真正部署时，任务号及去重状态要能跨进程和重启保留，并用唯一约束或能原子提交的存储操作保护单一产物。调用外部服务时，可使用该服务支持的幂等键，或用业务事务记录待发送消息并安排补偿与重试。记录失败次数和最终状态后，API 才能告诉用户应该继续等待还是处理失败原因。

## 综合练习 · 提交成功后再查询结果

提交报表时，API 先返回 `202 Accepted` 和查询地址。工作单元处理前，查询显示排队中。工作完成后，在同一地址查询才会得到报表结果。这个练习用内存队列和标准库的 WSGI 校验器模拟请求，按固定顺序推进各步骤。

```python
from collections import deque
import json
from wsgiref.util import setup_testing_defaults
from wsgiref.validate import validator


pending = deque()
tasks = {}


def reply(start_response, status, content, headers=()):
    body = json.dumps(content).encode("utf-8")
    start_response(status, [
        ("Content-Type", "application/json"),
        ("Content-Length", str(len(body))),
        *headers,
    ])
    return [body]


def application(environ, start_response):
    method = environ["REQUEST_METHOD"]
    path = environ["PATH_INFO"]
    if method == "POST" and path == "/reports":
        task_id = f"report-{len(tasks) + 1}"
        address = f"/reports/{task_id}"
        tasks[address] = {"state": "queued"}
        pending.append(address)
        return reply(start_response, "202 Accepted", {"id": task_id},
                     [("Location", address)])
    if method == "GET" and path in tasks:
        return reply(start_response, "200 OK", tasks[path])
    return reply(start_response, "404 Not Found", {"error": "unknown report"})


def request(method, path):
    environ = {}
    setup_testing_defaults(environ)
    environ.update(REQUEST_METHOD=method, PATH_INFO=path, QUERY_STRING="")
    response = {}

    def start_response(status, headers):
        response.update(status=status, headers=dict(headers))

    chunks = validator(application)(environ, start_response)
    try:
        body = json.loads(b"".join(chunks))
    finally:
        chunks.close()
    return response["status"], response["headers"], body


status, headers, receipt = request("POST", "/reports")
assert status == "202 Accepted" and receipt == {"id": "report-1"}
address = headers["Location"]
assert request("GET", address)[2] == {"state": "queued"}

job = pending.popleft()
tasks[job] = {"state": "done", "result": "monthly report"}
assert request("GET", address)[2] == {"state": "done", "result": "monthly report"}
assert request("GET", "/reports/missing")[0] == "404 Not Found"
```

`202` 表示请求已受理，任务当前结果需要到查询地址读取。查询请求返回 `200` 表示状态读取成功，正文中的 `state` 才说明后台执行进度。例中的队列与字典使用同一个进程内的内存，方便复现状态切换。部署到多个工作进程时，需要共享的任务系统和结果存储。[PEP 3333](https://peps.python.org/pep-3333/) · [WSGI 校验器](https://docs.python.org/3.10/library/wsgiref.html#wsgiref.validate.validator)

---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-521e772574-1/">缓存与单分派的工程边界</a>
