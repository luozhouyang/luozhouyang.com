---
title: key-auth
description: API 密钥身份认证插件
sidebar:
  order: 123
---

`key-auth` 插件验证传入请求中的 API 密钥，并将其与已注册的消费者关联。

## 概览

- **阶段**：Request
- **用途**：通过 API 密钥进行身份认证
- **行为**：拒绝缺少有效 API 密钥的请求

## 配置

```json
{
  "pluginName": "key-auth",
  "config": {
    "headerName": "X-API-Key",
    "queryParam": "api_key",
    "required": true
  }
}
```

| 选项         | 类型    | 默认值      | 描述                         |
| ------------ | ------- | ----------- | ---------------------------- |
| `headerName` | string  | `X-API-Key` | 包含 API 密钥的请求头        |
| `queryParam` | string  | `api_key`   | 查询参数替代方式             |
| `required`   | boolean | `true`      | 未找到密钥时拒绝请求         |

## 密钥查找顺序

插件按以下顺序检查 API 密钥：

1. **请求头**：`X-API-Key`（或自定义请求头名称）
2. **查询参数**：`api_key`（或自定义参数名称）

## 使用示例

## 错误响应

### 缺少密钥（401）

```json
{
  "success": false,
  "error": {
    "code": "AUTH_MISSING_KEY",
    "message": "API key is required"
  }
}
```

### 无效密钥（401）

```json
{
  "success": false,
  "error": {
    "code": "AUTH_INVALID_KEY",
    "message": "Invalid API key"
  }
}
```

## 消费者关联

身份认证成功后，插件上下文中即可使用消费者信息：

```typescript
// In subsequent plugins
ctx.consumer; // The authenticated consumer
ctx.consumer.id;
ctx.consumer.username;
ctx.consumer.customId;
```

## 最佳实践

## 另请参阅

- [消费者与凭证](/minigateway/configuration/consumers/) - 管理 API 消费者
- [rate-limit](/minigateway/plugins/builtins/rate-limit/) - 与限流结合使用
