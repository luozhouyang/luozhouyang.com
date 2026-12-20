---
title: 服务
description: 在 MiniGateway 中配置 API 服务
sidebar:
  order: 70
---

服务是 MiniGateway 中的顶层抽象。它们将路由、上游和插件组合在一起。

## 服务结构

```typescript
interface Service {
  id: string;
  name: string;
  protocol?: string; // "http" | "https"
  host?: string;
  port?: number;
  path?: string;
  connectTimeout?: number; // milliseconds
  writeTimeout?: number; // milliseconds
  readTimeout?: number; // milliseconds
  retries?: number;
  tags?: string[];
}
```

## 创建服务

## 超时配置

## 管理服务

### 列出所有服务

```bash
curl http://localhost:8080/api/services
```

### 获取指定服务

```bash
curl http://localhost:8080/api/services/service_abc123
```

### 更新服务

```bash
curl -X PATCH http://localhost:8080/api/services/service_abc123 \
  -H "Content-Type: application/json" \
  -d '{
    "retries": 5,
    "tags": ["production"]
  }'
```

### 删除服务

```bash
curl -X DELETE http://localhost:8080/api/services/service_abc123
```

## 服务级插件

绑定插件以将其应用到某个服务下的所有路由：

```bash
curl -X POST http://localhost:8080/api/plugins \
  -H "Content-Type: application/json" \
  -d '{
    "serviceId": "service_abc123",
    "pluginName": "rate-limit",
    "config": {
      "limit": 1000,
      "window": 60
    }
  }'
```

## 搜索服务

按名称或标签过滤服务：

```bash
# Search by name
curl "http://localhost:8080/api/services?name=api"

# Filter by protocol
curl "http://localhost:8080/api/services?protocol=https"
```

## 后续步骤

- [路由](/minigateway/configuration/routes/) - 为服务定义路由规则
- [插件](/minigateway/plugins/overview/) - 为服务添加功能
- [上游](/minigateway/configuration/upstreams/) - 配置后端服务器
