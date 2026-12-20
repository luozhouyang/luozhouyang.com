---
title: response-transformer
description: 修改响应头与响应体
sidebar:
  order: 128
---

`response-transformer` 插件在响应到达客户端之前修改响应。

## 概览

- **阶段**：Response
- **用途**：转换响应头和响应体
- **行为**：在返回给客户端之前应用转换

## 配置

```json
{
  "pluginName": "response-transformer",
  "config": {
    "add": {
      "headers": ["X-Gateway-Version: 1.0"]
    },
    "set": {
      "headers": ["X-Response-Time: ${duration_ms}"]
    },
    "remove": {
      "headers": ["X-Internal-*"]
    },
    "rename": {
      "headers": ["X-Backend: X-Source"]
    }
  }
}
```

## 转换类型

## 使用示例

## 模板变量

在转换中使用变量：

| 变量             | 描述                   |
| ---------------- | ---------------------- |
| `${request_id}`  | 唯一请求 ID            |
| `${duration_ms}` | 请求耗时（毫秒）       |
| `${status}`      | 响应状态码             |
| `${consumer.id}` | 消费者 ID（若已认证）  |
| `${route.id}`    | 匹配到的路由 ID        |
| `${service.id}`  | 匹配到的服务 ID        |

示例：

```json
{
  "set": {
    "headers": ["X-Response-Time: ${duration_ms}ms"]
  }
}
```

## 响应体转换

转换 JSON 响应体字段：

```json
{
  "add": {
    "body": ["gateway_processed: true"]
  },
  "remove": {
    "body": ["internal_metadata", "debug_info"]
  },
  "rename": {
    "body": ["backend_id: gateway_id"]
  }
}
```

## 与 request-transformer 结合使用

同时使用两个插件以实现完整的请求/响应转换：

```bash
# Request transformation
curl -X POST http://localhost:8080/api/plugins \
  -d '{"serviceId":"service_abc","pluginName":"request-transformer","config":{"add":{"headers":["X-Source: gateway"]}}}'

# Response transformation
curl -X POST http://localhost:8080/api/plugins \
  -d '{"serviceId":"service_abc","pluginName":"response-transformer","config":{"add":{"headers":["X-Via: gateway"]}}}'
```

## 通配符模式

使用 `*` 进行模式匹配：

```json
{
  "remove": {
    "headers": ["X-Backend-*", "X-Debug-*"]
  }
}
```

移除所有匹配该模式的请求头。

## 正则替换

使用正则表达式进行复杂替换：

```json
{
  "replace": {
    "headers": ["Server: Apache: MiniGateway"]
  }
}
```

## 最佳实践

## 另请参阅

- [request-transformer](/minigateway/plugins/builtins/request-transformer/) - 转换请求
- [cors](/minigateway/plugins/builtins/cors/) - CORS 响应头
- [logger](/minigateway/plugins/builtins/logger/) - 响应日志记录
