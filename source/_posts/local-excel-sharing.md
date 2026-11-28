---
title: 局域网共享 Excel 的实现原理
date: 2026-11-28 09:10:00
description: 用一条进销存单据串起 WPS VBA、Spring Boot、MySQL、提交幂等、版本冲突和断线恢复。
categories: [Java 后端]
tags: [WPS, VBA, Spring Boot, MySQL, 局域网]
series: Java 后端实践
---

几名员工仍在 Windows 上用熟悉的 WPS 宏工作簿录入进销存。每人打开自己的本地副本，点「提交」时才把单据送给局域网主机。主机上的 Spring Boot 服务把数据写进 MySQL。其他人点「查询」或「刷新」，才能看到中心库里的最新记录。

{% note info %}
这里的共享是**单据级提交和查询**。例如两人同时打开库存表时，本地单元格各自独立。真正需要解决的是如何让两人的正式提交落到同一个账套，以及如何处理重复提交和旧版本覆盖。
{% endnote %}

## 一条单据如何进入中心库

{% mermaid %}
sequenceDiagram
    participant W as Windows / WPS 副本
    participant S as Spring Boot
    participant D as MySQL 业务库
    W->>W: 从表单提取字段并保存 requestId 与请求正文
    W->>S: POST /companies/{company}/mutations
    S->>S: 校验身份、账套及岗位权限
    S->>D: 锁住该账套的写入互斥行
    S->>D: 查请求回执、检查记录版本、校验业务字段
    S->>D: 同事务写记录、业务明细、回执和审计
    S-->>W: 返回 id、单号、version
    W->>W: 更新本地记录元数据并保存
{% endmermaid %}

接口统一带有 `/api/v1` 前缀。登录态和账套授权放在控制库，两套业务数据各自放在独立的 MySQL 数据库。调用者请求某个账套时，服务先校验 `Principal.company(company)`，再由 `DatabaseRegistry.company(company)` 选连接。注册数据源时还会检查 MySQL 实例标识与数据库名组成的实际身份，避免两个 JDBC 地址写法不同却指向同一个库。

## 关键代码一 · VBA 先保存再发送

`client/vba/LanTransport.bas` 负责 HTTP、UTF‑8 编解码以及提交生命周期。`LanHttp` 通过 `WinHttp.WinHttpRequest.5.1` 向后端发 JSON，请求头携带当前会话的 Bearer Token。表单和表格行的取值则由 `LanForms.bas`、`LanTables.bas` 等模块负责。

下面是 `LanSubmitRequest` 的核心几行，展示第一次提交时的顺序。

```vb
mutation.Add "requestId", LanRequestId()
current = JEncode(mutation)
LanSetState "pending:" & context, current
If ThisWorkbook.ReadOnly Then Err.Raise 5, , "客户端为只读"
ThisWorkbook.Save
Set response = LanHttp("POST", LanPath() & "/mutations", current)
```

正式单号由服务端生成。客户端生成的 `requestId` 标识这一次操作，中心记录的 `id` 则标识这条单据。更新同一条单据要继续使用它的 `id`，但提交一次新的修改要用新的 `requestId` 并携带读到的 `version`。

这样即使点击提交后立即断线或 WPS 退出，本地可写副本里也已经有恢复所需的请求标识和正文。有人在等待期间编辑草稿时，恢复仍以原来保存的正文为准。

## 关键代码二 · 事务中同时解决重试与冲突

`ApiController.submit` 把写请求交给 `BusinessService.mutate`。进入 `db.tx().execute(...)` 后，下面这段代码先锁住当前账套，再检查是否已有回执。

```java
JdbcTemplate jdbc = db.jdbc();
jdbc.queryForObject(
    "SELECT id FROM write_mutex WHERE id=1 FOR UPDATE", Integer.class);

var previous = jdbc.queryForList(
    "SELECT actor,fingerprint,response FROM submit_request WHERE request_id=?",
    in.requestId());
if (!previous.isEmpty()) {
    var result = previous.get(0);
    if (!p.username().equals(result.get("actor"))
            || !fingerprint.equals(result.get("fingerprint"))) {
        throw ApiException.conflict("提交标识已用于其他内容");
    }
    return response(p, json.read((String) result.get("response")));
}
```

如果没有回执且这是一次更新，服务端还会核对客户端带来的版本。成功写入后，主记录的 `version` 加一。

```java
if (!before.kind().equals(in.kind())
        || in.version() == null || in.version() != before.version()) {
    throw ApiException.conflict("记录已被他人修改，请刷新后核对");
}
```

| 情况 | 后端结果 |
| --- | --- |
| 同一人用相同 `requestId` 重发相同内容 | 返回已保存的回执，复用相同的记录 ID 和正式单号。 |
| 同一 `requestId` 携带不同正文 | 请求指纹变化，返回 `409`。 |
| 两人都从 `version = 1` 开始编辑 | 第一笔成功后版本升为 `2`。第二笔携带旧版本，收到 `409`，操作者刷新后核对草稿。 |
| 主记录写完，写业务明细时失败 | 整个事务回滚，业务记录、明细、提交回执和审计保持一致。 |

**互斥行和版本号解决的是两件事。** `FOR UPDATE` 给同一账套的写事务排序，让查重、发号和业务校验可以在一个事务里完成。`version` 判断操作者是否还在基于旧内容做修改。两个账套分别锁自己的互斥行，普通查询通常不取这把写锁。

`RecordStore` 保存带 `kind`、`code`、`version` 和 JSON `payload` 的主记录。随后 `rebuildJournal` 同步派生的业务记录，给库存、应收应付等查询提供结构化数据。发票走 `InvoiceService`，确认时用 `BigDecimal` 核对分摊合计是否等于价税合计，并限制单据累计开票金额。

## 关键代码三 · 断线后先问服务器

假设中心库已经提交成功，但 HTTP 响应没有到达 WPS。客户端看到一次超时，实际结果仍未知。它下次会先用原始 `requestId` 查询 `/companies/{company}/requests/{id}`。

{% tabs pending-recovery %}
<!-- tab 查到已有回执 -->
服务端返回原记录。恢复流程按表单、表格行或发票更新本地元数据和基线。断线后继续录入的内容仍保留为草稿，由操作者核对后提交。
<!-- endtab -->

<!-- tab 返回 404 -->
服务端没有找到已完成的提交。客户端使用此前保存的**原始 JSON 和原始请求 ID**重发。即使提交和查询发生竞态，事务内的查重也能把两次写入收敛为同一结果。
<!-- endtab -->

<!-- tab 仍无法确认 -->
如果查询再次超时或返回其他异常，客户端保留待提交状态与草稿，提示稍后重试。首次 POST 收到明确的 4xx 响应时，代码会清理待提交标记，保留录入内容供下一次修正。
<!-- endtab -->
{% endtabs %}

{% hideToggle 源码定位清单 %}
- `client/vba/LanTransport.bas`：`LanHttp`、`LanSubmitRequest`。
- `client/vba/LanTables.bas`：`LanSubmitRow`、`LanRowMeta`、`LanWriteMeta`。
- `client/vba/LanRecovery.bas`：`LanRecoverPending`。
- `backend/src/main/java/cn/localinventory/`：`ApiController`、`BusinessService`、`DatabaseRegistry`、`RecordStore`、`InvoiceService`。
- `database/`：控制库、业务库和发票表初始化脚本。
{% endhideToggle %}

## 这套方案适合什么场景

它适合几名员工在一个局域网内继续用熟悉的工作簿录入。单账套写入串行化的代价是高并发时吞吐量有限，Windows 主机休眠或网络断开时也只能先留草稿。改动过的本地副本和中心库备份承担不同职责，恢复正式账目要依赖中心库的备份和恢复演练。

项目的 `InventoryIntegrationTest` 已编写并发发号、重复请求、版本冲突及事务回滚测试用例。本文依据源码整理，**未运行 Excel 项目测试或 Windows/WPS 双机验收**。文章只使用脱敏的结构说明与代码节选，示例流程中的数据均为演示。

## 系列笔记

{% series "Java 后端实践" %}
