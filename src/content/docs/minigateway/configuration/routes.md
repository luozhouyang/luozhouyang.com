---
title: 路由
description: 为传入请求定义路由规则
sidebar:
  order: 80
---

路由定义了传入请求如何匹配以及如何路由到后端服务。

## 路由结构

```typescript
interface Route {
  id: string;
  name: string;
  serviceId?: string;
  protocols?: string[]; // ["http", "https"]
  methods?: string[]; // ["GET", "POST", ...]
  hosts?: string[]; // ["api.example.com"]
  paths?: string[]; // ["/api/v1/*"]
  headers?: Record<string, string | string[]>;
  stripPath?: boolean;
  preserveHost?: boolean;
  tags?: string[];
}
```

## 路径匹配模式

## 创建路由

## 路径处理选项

### 去除路径前缀

在转发前移除已匹配的前缀：

```json
{
  "paths": ["/api/v1/*"],
  "stripPath": true
}
```

请求：`/api/v1/users` → 后端接收：`/users`

### 保留主机头

转发时保留原始主机头：

```json
{
  "preserveHost": true
}
```

默认行为：网关会将主机替换为后端目标主机。

## 路由优先级

路由按具体程度进行匹配：

1. **精确路径** 优先于通配符
2. **更具体的通配符** 优先于更宽泛的通配符
3. **正则优先级** 可以覆盖匹配顺序

```json
{
  "regexPriority": 100 // Higher priority wins
}
```

## 管理路由

### 列出路由

```bash
curl http://localhost:8080/api/routes
```

### 按服务获取路由

```bash
curl http://localhost:8080/api/routes?serviceId=service_abc123
```

### 更新路由

```bash
curl -X PATCH http://localhost:8080/api/routes/route_xyz789 \
  -H "Content-Type: application/json" \
  -d '{
    "methods": ["GET", "POST", "PUT", "DELETE"]
  }'
```

### 删除路由

```bash
curl -X DELETE http://localhost:8080/api/routes/route_xyz789
```

## 路由级插件

将插件绑定到特定路由：

```bash
curl -X POST http://localhost:8080/api/plugins \
  -H "Content-Type: application/json" \
  -d '{
    "routeId": "route_xyz789",
    "pluginName": "key-auth",
    "config": {
      "required": true
    }
  }'
```

## 基于主机的路由

基于域名进行路由：

```json
{
  "hosts": ["api.example.com", "internal.example.com"]
}
```

不同的域名可以路由到不同的服务。

## 协议限制

限制为特定协议：

```json
{
  "protocols": ["https"] // Only HTTPS requests
}
```

## 后续步骤

- [服务](/minigateway/configuration/services/) - 服务包含路由
- [上游](/minigateway/configuration/upstreams/) - 后端服务器池
- [代理引擎](/minigateway/core-concepts/proxy-engine/) - 请求处理
