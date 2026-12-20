---
title: 上游与目标
description: 配置后端服务器池与负载均衡
sidebar:
  order: 90
---

上游是后端服务器池。目标是上游中的单个服务器。

## 上游结构

```typescript
interface Upstream {
  id: string;
  name: string;
  algorithm?: string; // Load balancing algorithm
  hashOn?: string; // Hash input for hash algorithm
  slots?: number; // Consistent hash slots
  healthcheck?: object; // Health check config
  tags?: string[];
}
```

## 目标结构

```typescript
interface Target {
  id: string;
  upstreamId: string;
  target: string; // URL or IP:port
  weight?: number; // Weight for weighted algorithms
  tags?: string[];
}
```

## 创建上游

## 负载均衡算法

## 目标权重

按比例分发请求：

```json
// Targets with weights
{ "target": "server-a", "weight": 3 }
{ "target": "server-b", "weight": 1 }
```

分发结果：A 接收 75% 的请求，B 接收 25%。

## 管理上游

### 列出上游

```bash
curl http://localhost:8080/api/upstreams
```

### 获取上游详情

```bash
curl http://localhost:8080/api/upstreams/upstream_abc123
```

### 更新算法

```bash
curl -X PATCH http://localhost:8080/api/upstreams/upstream_abc123 \
  -H "Content-Type: application/json" \
  -d '{
    "algorithm": "least-connections"
  }'
```

### 删除上游

```bash
curl -X DELETE http://localhost:8080/api/upstreams/upstream_abc123
```

## 管理目标

### 列出上游的目标

```bash
curl http://localhost:8080/api/targets?upstreamId=upstream_abc123
```

### 更新目标权重

```bash
curl -X PATCH http://localhost:8080/api/targets/target_xyz789 \
  -H "Content-Type: application/json" \
  -d '{
    "weight": 5
  }'
```

### 移除目标

```bash
curl -X DELETE http://localhost:8080/api/targets/target_xyz789
```

## 目标 URL

目标可以使用多种格式：

## 将路由连接到上游

路由通过服务配置引用上游：

1. 创建指向服务的路由
2. 服务定义上游连接
3. 上游提供目标

## 后续步骤

- [负载均衡](/minigateway/core-concepts/load-balancing/) - 算法详情
- [路由](/minigateway/configuration/routes/) - 路由到上游
- [服务](/minigateway/configuration/services/) - 服务配置
