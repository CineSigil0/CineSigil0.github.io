---
title: 局域网共享 Excel 的实现原理
date: 2026-11-28 09:10:00
description: 结合三张架构与流程图，拆解 WPS 局域网进销存的录入、权限、事务恢复、库存、对账、发票和迁移备份。
categories: [Java 后端]
tags: [WPS, VBA, Spring Boot, MySQL, 局域网]
series: Java 后端实践
cover: /images/covers/excel-fieldwork.webp
---

几名员工仍在 Windows 上用熟悉的 WPS 宏工作簿录入进销存。每人打开自己的本地副本，点「提交」时才把单据送给局域网主机。主机上的 Spring Boot 服务把数据写进 MySQL。其他人点「查询」或「刷新」，才能看到中心库里的最新记录。

{% note info %}
这里的共享是**单据级提交和查询**。例如两人同时打开库存表时，本地单元格各自独立。真正需要解决的是如何让两人的正式提交落到同一个账套，以及如何处理重复提交和旧版本覆盖。
{% endnote %}

## 整体架构 · 工作簿负责录入，中心库负责共享

![图 1 本地 WPS 副本通过局域网访问 Spring Boot，服务端连接一个控制库与两个相互独立的业务库](/images/excel-sharing/system-architecture.png)

这套系统面对的是原来就靠宏工作簿处理业务的小团队。把文件放进共享目录虽然方便打开，却很难定义两个人改了同一张单据时应该保留什么。项目把协作粒度收窄到一张单据或者一行基础资料，由服务端统一确认写入。用户继续使用熟悉的表单和打印布局，需要最新数据时主动刷新。工作簿关掉后，已经提交的业务记录仍保存在中心库。

客户端和数据库之间有一层明确的接口边界。VBA 只负责采集输入、展示查询结果和保留草稿。Spring Boot 负责授权、固定业务口径、分配正式单号及处理事务。MySQL 保存业务记录、提交回执和审计，给其他客户端提供一致的数据来源。图中的 A、B 是两个结构相同的独立账套，控制库只负责用户和会话等公共信息。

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

## 登录、岗位权限与账套隔离

登录入口由 `AuthService` 校验账号和密码，成功后生成随机会话令牌。数据库里存的是令牌哈希和过期时间，客户端把收到的令牌附在 HTTP 请求头上。后续请求还要判断账号是否启用、会话是否过期。用户从本地副本换到账套选择界面时，能够看到的账套来自服务端授权。

岗位控制分成两个位置。VBA 的 `LanPermissions` 根据登录返回的权限显示可操作的工作表和按钮；后端的 `AccessPolicy` 再对查询、写入和响应字段做限制。以仓库岗位为例，它可以录入相应单据和可新增的基础资料，财务对账、收付款及发票操作有各自的岗位限制。取回旧提交回执时也会重新走响应过滤，让恢复路径与普通查询采用同样的权限口径。

## 录入、基础资料与查询回填

基础资料和收付款通常按行处理，采购、销售和 BOM 则按完整单据处理。`LanTables` 把指定行的单元格映射成字段，并用行元数据记录中心 ID、版本等信息。`LanForms.LanPayload` 则从分散的单头与明细区域提取表单值，把它们拼成同一份业务对象。服务端使用稳定的商品、物料或往来单位编码来核对引用，显示名称仍可在表格里方便人工阅读。

查询和刷新要处理用户刚输入但没保存的内容。`LanLoadForm` 和 `LanRefreshTable` 在装载中心数据前检查本地编辑状态，尽量避免一次刷新把草稿覆盖掉。查询成功后把数据回填到原模板，同时更新这份副本对应的记录标识与版本。清空一个录入区域只改变本地内容，正式删除要另外提交操作，服务端检查引用后才写入删除状态。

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

![图 2 超时后查询原提交回执，已完成则恢复结果，404 则以原始内容重发，其他错误继续保留草稿](/images/excel-sharing/submission-recovery.png)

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

## 主记录、派生明细与数据库事务

![图 3 主记录派生成单据、收付和发票明细，分别支撑库存、往来与开票进度](/images/excel-sharing/report-data-flow.png)

`business_record` 管每条记录的身份、类型、单号、版本和完整 JSON。这个结构接得住不同表单的字段差异，也方便服务端查到一条单据后把它原样回填。库存和对账却经常要按日期、商品或往来单位汇总。服务端因此另外维护 `document_line`、`payment_entry` 与 `bom_line` 等结构化表。

修改记录时，`rebuildJournal` 按记录 ID 清理上一版派生数据，再依据新正文重建。删除记录时清理派生行，使之后的汇总不再计入该记录。主记录、派生行、回执和审计都在同一笔事务里修改。这样即使写明细的 SQL 中途失败，也不会留下只能在表单查询中看见、报表却统计不到的单据。

## 库存、BOM 与往来报表

库存由 `ReportService.stock` 按截止日期读取单据明细，先分开汇总采购和销售，再把相关产品数量按 BOM 的基准数量和材料用量折算。按源码的业务库存口径，结存等于期初数量加采购数量，再减直接销售和 BOM 耗用。服务端还返回供旧报表使用的全账口径字段。两种结果的起点和计算项不同，迁移对账时要先对齐口径。

用料查询走 `requirements`。输入产品和计划数量后，按该产品 BOM 的基准数量同比放大或缩小每项材料用量。库存报表回答「截至某天还剩多少」，用料查询回答「这批产品按配方大约要多少」。两者复用 BOM 数据，但输入和输出各不相同。

往来对账把业务单和收付款流水串起来。系统先将区间开始日前的业务滚入期初余额，再汇总本期单据金额和收付金额，得出期末余额。明细账在此基础上逐笔更新余额，方便解释某个金额是在哪一笔发生变化的。服务端在只读快照事务中查询报表，避免报表的一部分按旧数据算、另一部分又读到刚提交的新记录。

## 发票登记、分摊与作废

`LanInvoices` 负责工作簿端的发票录入、关联弹窗和回填，`InvoiceService` 负责状态与金额规则。发票单独保存，可将一张发票分摊到多张业务单。服务端逐项检查被关联的单据是否仍有效、是否属于同一往来单位和收票或开票方向，同时用 `BigDecimal` 核对金额。

草稿可以逐项补齐分摊。确认时，分摊合计必须等于价税合计，同一业务单上所有确认发票占用的金额也不能超过单据金额。业务单被确认发票引用后，系统会限制删除和关键财务字段的修改。要纠正已确认发票，按作废和重新登记的流程处理，开票进度再根据有效分摊重新计算。

## 历史迁移、部署与备份

迁移工具把历史工作簿当成一次可核对的数据输入。`workbook_reader.py` 读取工作簿中的表页与单元格，`migrate.py` 分成准备、应用和核对三步。准备阶段把来源行转换成可导入记录并列出问题，管理员检查编码、引用和历史金额后再导入。导入结束后，通过核对接口对比记录数、单据明细数及数量和金额汇总。历史表缺失的字段要在问题清单里注明原因，才能解释迁移前后的差异。

部署时由一台 Windows 主机运行 Spring Boot 和 MySQL，员工电脑用可写的个人 WPS 副本访问局域网接口。`backup.ps1` 导出数据库并生成 SHA-256 校验信息，再复制到异机位置复核。`restore.ps1` 在导入前核对备份哈希。日常验收至少要做一次异机恢复演练，再用查询和报表确认恢复的数据库能接替原服务。

## 验收与适用边界

最有价值的演练是让两台电脑打开同一版本的单据，依次提交，看第二台能否收到版本冲突并保留草稿。还可以模拟服务器已保存、客户端没收到回执，检查恢复时是否复用原单号。项目的 `InventoryIntegrationTest` 另有并发发号、重复请求和事务回滚测试用例，可用隔离的测试账套验证。

这套方案适合几名员工在同一局域网内工作。一个账套的写事务串行化，吞吐量会受每次事务的耗时影响。主机休眠或连接断开时，员工可继续保留本地草稿，中心提交和跨电脑刷新要等主机恢复。本文依据脱敏的源码节选与项目说明整理，三张图为机制示意。**未运行 Excel 项目测试或 Windows/WPS 双机验收。**

## 系列笔记

{% series "Java 后端实践" %}
