---
title: 消费者与凭证
description: 管理 API 消费者与身份认证凭证
sidebar:
  order: 100
---

消费者代表 API 客户端。凭证为消费者提供身份认证。

## 消费者结构

```typescript
interface Consumer {
  id: string;
  username?: string; // Unique username
  customId?: string; // External identifier
  tags?: string[];
}
```

## 凭证结构

```typescript
interface Credential {
  id: string;
  consumerId: string;
  credentialType: string; // "api_key", "jwt", etc.
  credential: object; // Credential data
  tags?: string[];
}
```

## 创建消费者

## 凭证类型

## 管理消费者

### 列出消费者

```bash
curl http://localhost:8080/api/consumers
```

### 按用户名获取消费者

```bash
curl http://localhost:8080/api/consumers?username=api-client
```

### 更新消费者

```bash
curl -X PATCH http://localhost:8080/api/consumers/consumer_abc123 \
  -H "Content-Type: application/json" \
  -d '{
    "tags": ["premium", "production"]
  }'
```

### 删除消费者

```bash
curl -X DELETE http://localhost:8080/api/consumers/consumer_abc123
```

## 管理凭证

### 列出凭证

```bash
curl http://localhost:8080/api/credentials
```

### 按消费者获取凭证

```bash
curl http://localhost:8080/api/credentials?consumerId=consumer_abc123
```

### 删除凭证

```bash
curl -X DELETE http://localhost:8080/api/credentials/credential_xyz789
```

## 与 key-auth 插件配合使用

将 `key-auth` 插件绑定到路由或服务：

```bash
curl -X POST http://localhost:8080/api/plugins \
  -H "Content-Type: application/json" \
  -d '{
    "serviceId": "service_abc123",
    "pluginName": "key-auth",
    "config": {
      "required": true
    }
  }'
```

请求必须包含 API 密钥：

## 插件上下文中的消费者

身份认证成功后，插件上下文中即可使用消费者信息：

```typescript
// In plugin code
ctx.consumer.id; // Consumer ID
ctx.consumer.username; // Username
ctx.consumer.customId; // External ID
ctx.consumer.tags; // Tags
```

使用消费者身份来实现：

- 按消费者限流
- 访问控制决策
- 携带身份的请求日志记录

## 消费者级插件

将插件绑定到特定消费者：

```bash
curl -X POST http://localhost:8080/api/plugins \
  -H "Content-Type: application/json" \
  -d '{
    "consumerId": "consumer_abc123",
    "pluginName": "rate-limit",
    "config": {
      "limit": 500
    }
  }'
```

## 最佳实践

## 后续步骤

- [key-auth 插件](/minigateway/plugins/builtins/key-auth/) - API 密钥身份认证
- [rate-limit 插件](/minigateway/plugins/builtins/rate-limit/) - 按消费者限流
- [插件](/minigateway/plugins/overview/) - 插件配置
