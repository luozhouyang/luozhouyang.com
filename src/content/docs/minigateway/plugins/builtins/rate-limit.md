---
title: rate-limit
description: 请求限流插件
sidebar:
  order: 126
---

`rate-limit` 插件根据按消费者、路由或全局范围配置的限制对请求进行限流。

## 概览

- **阶段**：Request
- **用途**：防止滥用并确保公平的资源分配
- **行为**：超过限制时返回 429

## 配置

```json
{
  "pluginName": "rate-limit",
  "config": {
    "limit": 100,
    "window": 60,
    "scope": "consumer",
    "keyBy": "consumer.id"
  }
}
```

| 选项     | 类型   | 默认值        | 描述                                 |
| -------- | ------ | ------------- | ------------------------------------ |
| `limit`  | number | 100           | 允许的最大请求数                     |
| `window` | number | 60            | 时间窗口（秒）                       |
| `scope`  | string | `consumer`    | 限制范围：consumer、route、global    |
| `keyBy`  | string | `consumer.id` | 用于速率跟踪的自定义键               |

## 范围

## 使用示例

### 绑定到服务

```bash
curl -X POST http://localhost:8080/api/plugins \
  -H "Content-Type: application/json" \
  -d '{
    "serviceId": "service_xyz",
    "pluginName": "rate-limit",
    "config": {
      "limit": 1000,
      "window": 3600,
      "scope": "consumer"
    }
  }'
```

这样每个消费者每小时可发送 1000 个请求。

### 绑定到路由

```bash
curl -X POST http://localhost:8080/api/plugins \
  -H "Content-Type: application/json" \
  -d '{
    "routeId": "route_abc",
    "pluginName": "rate-limit",
    "config": {
      "limit": 10,
      "window": 60,
      "scope": "consumer"
    }
  }'
```

为特定路由设置更严格的限制（例如开销较大的操作）。

## 错误响应

超过限制时（429）：

```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMITED",
    "message": "Rate limit exceeded",
    "details": {
      "limit": 100,
      "window": 60,
      "retryAfter": 45
    }
  }
}
```

`retryAfter` 字段表示距离限制重置还剩多少秒。

## 响应头

该插件会添加信息性响应头：

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 75
X-RateLimit-Reset: 1681234567
```

## 最佳实践

## 另请参阅

- [key-auth](/minigateway/plugins/builtins/key-auth/) - 用于识别消费者的身份认证
- [插件系统](/minigateway/plugins/overview/) - 使用自定义插件和外部存储扩展 MiniGateway
