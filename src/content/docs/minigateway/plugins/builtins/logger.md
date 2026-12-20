---
title: logger
description: 将请求与响应记录到控制台
sidebar:
  order: 125
---

`logger` 插件将请求和响应活动写入进程日志（控制台）。

## 概览

- **阶段**：Access、Log
- **用途**：将请求/响应信息记录到控制台
- **行为**：输出结构化日志或文本日志

## 配置

```json
{
  "pluginName": "logger",
  "config": {
    "level": "info",
    "format": "json"
  }
}
```

| 选项     | 类型   | 默认值  | 描述                                 |
| -------- | ------ | ------- | ------------------------------------ |
| `level`  | string | `info`  | 日志级别：debug、info、warn、error   |
| `format` | string | `json`  | 输出格式：json、text                 |

## 日志级别

## 输出格式

## 使用示例

## 日志字段

### 请求阶段（debug 级别）

| 字段         | 描述               |
| ------------ | ------------------ |
| `type`       | "request"          |
| `request_id` | 唯一请求 ID        |
| `method`     | HTTP 方法          |
| `url`        | 请求 URL           |
| `headers`    | 所有请求头         |
| `route_id`   | 匹配到的路由 ID    |
| `service_id` | 匹配到的服务 ID    |
| `target`     | 选定的后端目标     |
| `timestamp`  | 日志时间戳         |

### 响应阶段

| 字段           | 描述               |
| -------------- | ------------------ |
| `type`         | "response"         |
| `request_id`   | 唯一请求 ID        |
| `method`       | HTTP 方法          |
| `url`          | 请求 URL           |
| `upstream_url` | 后端 URL           |
| `status`       | 响应状态码         |
| `duration_ms`  | 请求耗时（毫秒）   |
| `timestamp`    | 日志时间戳         |

## 与日志系统集成

JSON 格式非常适合与以下系统集成：

- 日志聚合器（ELK、Loki）
- 云日志服务
- 监控仪表盘

## 另请参阅

- [file-log](/minigateway/plugins/builtins/file-log/) - 基于文件的持久化日志记录
- [rate-limit](/minigateway/plugins/builtins/rate-limit/) - 限流日志
