---
title: 代理引擎
description: MiniGateway 如何处理和路由传入请求
sidebar:
  order: 50
---

代理引擎是核心组件，负责处理传入的 API 请求并将其路由到已配置的后端目标。

## 请求处理管线

当请求到达时，它会经历多个阶段：

### 1. 路由匹配

引擎将传入请求与已配置的路由进行匹配：

```typescript
// Route matching logic
const route = routeMatcher.match(request.path, request.method);
```

匹配时会考虑：

- **路径模式** - 精确路径、通配符路径或参数化路径
- **HTTP 方法** - GET、POST、PUT、DELETE 等
- **服务上下文** - 路由归属于服务

### 2. 插件执行（请求阶段）

在代理之前，请求阶段插件会执行：

```typescript
// Request phase plugins
for (const plugin of requestPlugins) {
  await plugin.onRequest(requestContext);
}
```

常见的请求插件：

- `key-auth` - API 密钥验证
- `rate-limit` - 请求限流
- `request-transformer` - 请求头/请求体修改

### 3. 负载均衡

选择一个上游目标：

```typescript
const target = loadBalancer.select(upstream);
```

算法详情请参见 [负载均衡](/minigateway/core-concepts/load-balancing/)。

### 4. 代理请求

请求会被转发到选定的目标：

```typescript
const response = await fetch(target.url, {
  method: request.method,
  headers: proxyHeaders,
  body: request.body,
});
```

### 5. 插件执行（响应阶段）

收到响应后：

```typescript
// Response phase plugins
for (const plugin of responsePlugins) {
  await plugin.onResponse(responseContext);
}
```

常见的响应插件：

- `response-transformer` - 修改响应体/响应头
- `logger` - 记录请求/响应详情

### 6. 客户端响应

处理后的响应会返回给客户端。

## 路由匹配模式

## 请求上下文

插件会收到一个内容丰富的上下文对象：

```typescript
interface PluginContext {
  request: Request;
  route: Route;
  service: Service;
  upstream: Upstream;
  target?: Target;
  consumer?: Consumer;
  params: Record<string, string>;
  state: Record<string, unknown>;
}
```

`state` 对象允许插件在整个管线中共享数据。

## 错误处理

## 性能考量

代理引擎针对以下方面进行了优化：

- **最小延迟** - Hono 的轻量级路由
- **高效匹配** - 编译后的路由模式
- **连接复用** - HTTP 客户端连接池
- **流式传输** - 大负载直通

## 后续步骤

- [负载均衡](/minigateway/core-concepts/load-balancing/) - 目标选择算法
- [插件](/minigateway/plugins/overview/) - 自定义请求/响应处理
- [Routes 配置](/minigateway/configuration/routes/) - 设置路由
