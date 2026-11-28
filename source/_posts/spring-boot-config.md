---
title: Spring Boot 配置排查清单
date: 2026-11-28 08:00:00
description: 从启动日志、活动 Profile 到环境变量，记录一套可复用的配置排查顺序。
categories: [Java 后端]
series: Java 后端实践
tags: [Spring Boot, 部署]
cover: /images/covers/spring-terminal.webp
---

## 先确认活动 Profile

启动时先查看日志里的活动 Profile。部署环境可以通过环境变量指定 Profile，例如：

```bash
SPRING_PROFILES_ACTIVE=prod java -jar app.jar
```

## 检查同名配置的来源

先找到正在生效的属性，再检查配置文件、环境变量和命令行参数中是否存在同名的覆盖值。以端口为例：

```yaml
server:
  port: ${APP_PORT:8080}
```

这个配置在没有 `APP_PORT` 时使用 `8080`。如果启动命令另设了 `--server.port`，也要把该参数纳入检查。

### 保留可复现的检查记录

记录启动命令、活动 Profile 和报错位置。共享日志之前先清理密钥、Token 及连接凭据。

## 最后做一次验证

用与部署一致的方式重启，确认监听端口，并访问一个已知可用的接口，检查响应状态和内容。

## 系列笔记

{% series "Java 后端实践" %}
