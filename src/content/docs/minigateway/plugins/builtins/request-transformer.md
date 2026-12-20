---
title: request-transformer
description: 修改请求头、查询参数与请求体
sidebar:
  order: 127
---

`request-transformer` 插件在请求到达后端之前修改请求。

## 概览

- **阶段**：Access
- **用途**：转换请求头、查询参数、请求体和路径
- **行为**：在代理前应用转换

## 配置

```json
{
  "pluginName": "request-transformer",
  "config": {
    "add": {
      "headers": ["X-Gateway: true"],
      "query": ["source=gateway"]
    },
    "set": {
      "headers": ["X-Forwarded-Proto: https"]
    },
    "remove": {
      "headers": ["X-Internal-*"]
    },
    "rename": {
      "headers": ["X-Old: X-New"]
    },
    "replace": {
      "path": "/api/v1/: /v2/"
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
| `${timestamp}`   | 当前时间戳             |
| `${consumer.id}` | 消费者 ID（若已认证）  |
| `${route.id}`    | 匹配到的路由 ID        |
| `${service.id}`  | 匹配到的服务 ID        |

示例：

```json
{
  "add": {
    "headers": ["X-Consumer-ID: ${consumer.id}"]
  }
}
```

## 请求体转换

转换 JSON 请求体字段：

```json
{
  "add": {
    "body": ["source: gateway"]
  },
  "remove": {
    "body": ["internal_field"]
  },
  "rename": {
    "body": ["oldName: newName"]
  }
}
```

## 查询参数转换

添加或修改查询参数：

```json
{
  "add": {
    "query": ["api_version=2"]
  },
  "remove": {
    "query": ["debug"]
  }
}
```

## 通配符模式

使用 `*` 进行模式匹配：

```json
{
  "remove": {
    "headers": ["X-Internal-*", "X-Debug-*"]
  }
}
```

移除所有匹配该模式的请求头。

## 正则替换

使用正则表达式进行复杂替换：

```json
{
  "replace": {
    "headers": ["User-Agent: (.*): Gateway/$1"]
  }
}
```

## 最佳实践

## 另请参阅

- [response-transformer](/minigateway/plugins/builtins/response-transformer/) - 转换响应
- [key-auth](/minigateway/plugins/builtins/key-auth/) - 身份认证请求头
