---
title: 负载均衡
description: 在多个后端目标之间分发请求
sidebar:
  order: 60
---

MiniGateway 支持多种负载均衡算法，用于在上游目标之间分发请求。

## 可用算法

| 算法                | 描述                               | 适用场景               |
| ------------------- | ---------------------------------- | ---------------------- |
| `round-robin`       | 轮询均匀分发                       | 容量相等的后端         |
| `least-connections` | 路由到活动请求最少的服务器         | 负载模式变化较大的场景 |
| `hash`              | 基于请求键的一致哈希               | 会话保持               |
| `health-aware`      | 将最少连接与健康检查相结合         | 生产环境部署           |

## 算法详情

## 目标权重

目标可以设置不同的权重，以便进行加权分发：

```json
{
  "upstreamId": "upstream_123",
  "target": "http://server-a:5000",
  "weight": 3 // Receives 3x more requests
}
```

当权重为 `[A:3, B:1]` 且使用轮询时：

- 请求顺序：A→A→A→B→A→A→A→B...

## 目标健康状态

负载均衡器会跟踪目标的健康状态：

- **健康（Healthy）** - 响应成功
- **不健康（Unhealthy）** - 响应失败或超时

不健康的目标会自动从选择范围中排除，直到其恢复。

## 创建负载均衡器

你可以通过编程方式创建负载均衡器：

```typescript
import { createLoadBalancer } from "@minigateway/core";

const lb = createLoadBalancer("round-robin", {
  targets: [
    { url: "http://server-a:5000", weight: 1 },
    { url: "http://server-b:5000", weight: 2 },
  ],
});

const target = lb.select();
```

## 配置示例

包含目标的完整上游配置：

```json
// Create upstream
{
  "name": "backend-pool",
  "algorithm": "health-aware"
}

// Add targets
{
  "upstreamId": "upstream_xyz",
  "target": "http://10.0.0.1:5000",
  "weight": 1
}
{
  "upstreamId": "upstream_xyz",
  "target": "http://10.0.0.2:5000",
  "weight": 2
}
```

## 后续步骤

- [Upstreams 配置](/minigateway/configuration/upstreams/) - 配置上游与目标
- [代理引擎](/minigateway/core-concepts/proxy-engine/) - 请求处理流程
- [插件](/minigateway/plugins/overview/) - 修改请求路由行为
