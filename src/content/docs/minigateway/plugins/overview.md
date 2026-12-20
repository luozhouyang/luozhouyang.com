---
title: 插件概述
description: 使用插件扩展 MiniGateway 功能
sidebar:
  order: 110
---

插件系统是 MiniGateway 的可扩展机制。插件可以修改请求和响应，并实现自定义逻辑。

## 插件生命周期

插件分两个阶段执行：

### 请求阶段

在请求被代理到目标之前运行：

```typescript
interface RequestPlugin {
  name: string;
  onRequest?: (ctx: PluginContext) => Promise<void | Response>;
}
```

使用场景：

- 身份认证与授权
- 限流
- 请求校验
- 请求头/请求体转换
- 请求日志记录

### 响应阶段

在收到后端响应之后运行：

```typescript
interface ResponsePlugin {
  name: string;
  onResponse?: (ctx: ResponseContext) => Promise<void>;
}
```

使用场景：

- 响应转换
- 缓存
- 日志记录
- 错误处理

## 插件上下文

两个阶段都会收到内容丰富的上下文：

```typescript
interface PluginContext {
  // Original request
  request: Request;

  // Matching entities
  route: Route;
  service: Service;
  upstream: Upstream;
  target?: Target;
  consumer?: Consumer;

  // Path parameters
  params: Record<string, string>;

  // Shared state (persist across phases)
  state: Record<string, unknown>;

  // Storage access
  storage: StorageContext;
}
```

## 内置插件
