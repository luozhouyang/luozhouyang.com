---
title: llm-router
description: 支持模型映射与重试的 LLM 专用路由
sidebar:
  order: 124
---

`llm-router` 插件处理 LLM API 请求，提供提供商解析、模型映射、重试和熔断能力。

## 概览

- **阶段**：Access
- **用途**：将 LLM 请求路由到已配置的提供商
- **行为**：规范化请求、解析模型、处理重试

## 配置

```json
{
  "pluginName": "llm-router",
  "config": {
    "clientProfile": "auto",
    "requestTimeoutMs": 60000,
    "maxRetries": 2,
    "retryOnStatus": [429, 500, 502, 503],
    "circuitBreaker": {
      "failureThreshold": 5,
      "successThreshold": 3,
      "openTimeoutMs": 30000,
      "minimumRequests": 10,
      "errorRateThreshold": 0.5
    },
    "logging": {
      "enabled": true,
      "storeBodies": false
    }
  }
}
```

| 选项               | 类型     | 默认值              | 描述                              |
| ------------------ | -------- | ------------------- | --------------------------------- |
| `clientProfile`    | string   | `auto`              | 客户端类型：auto、openai、claude  |
| `requestTimeoutMs` | number   | `60000`             | 请求超时（毫秒）                  |
| `maxRetries`       | number   | `0`                 | 额外的重试次数                    |
| `retryOnStatus`    | number[] | `[429,500,502,503]` | 需要重试的状态码                  |
| `circuitBreaker`   | object   | 见下文              | 熔断器设置                        |
| `logging`          | object   | 见下文              | 请求日志记录设置                  |

## 客户端配置档

## 熔断器

通过暂时阻断故障提供商来防止级联故障：

```json
{
  "circuitBreaker": {
    "failureThreshold": 5, // Failures to open circuit
    "successThreshold": 3, // Successes to close circuit
    "openTimeoutMs": 30000, // Time before retry (half-open)
    "minimumRequests": 10, // Min requests before error rate
    "errorRateThreshold": 0.5 // Error rate to open circuit
  }
}
```

## 重试配置

针对特定状态码进行重试：

```json
{
  "maxRetries": 2,
  "retryOnStatus": [429, 500, 502, 503]
}
```

## 请求日志记录

跟踪所有 LLM 请求：

```json
{
  "logging": {
    "enabled": true,
    "storeBodies": false
  }
}
```

| 选项          | 描述                         |
| ------------- | ---------------------------- |
| `enabled`     | 将尝试日志持久化到数据库     |
| `storeBodies` | 存储请求体和响应体           |

## 模型引用格式

请求使用 `provider/model` 格式：

```
provider-name/model-name
```

示例：

- `openai/gpt-4` → OpenAI 提供商，gpt-4 模型
- `anthropic/claude-3-opus` → Anthropic 提供商，claude-3-opus 模型

## 设置示例

## 提供商身份认证

在 LLM Provider 实体中配置提供商身份认证：

## 请求超时

设置上游 LLM 请求的超时时间：

```json
{
  "requestTimeoutMs": 120000 // 2 minutes
}
```

LLM 请求可能较慢。请设置合适的超时时间。

## 错误响应

### 未找到提供商（400）

```json
{
  "error": "Bad Request",
  "message": "Unknown LLM provider \"unknown-provider\""
}
```

### 未找到模型（400）

```json
{
  "error": "Bad Request",
  "message": "Unknown LLM model \"unknown-model\" for provider \"openai\""
}
```

### 提供商已禁用（503）

```json
{
  "error": "Provider Unavailable",
  "message": "LLM provider \"openai\" is disabled"
}
```

### 熔断器打开（503）

```json
{
  "error": "Provider Unavailable",
  "message": "LLM provider \"openai\" circuit is open"
}
```

## 另请参阅

- [LLM 网关概述](/minigateway/llm-gateway/) - LLM 功能
- [key-auth](/minigateway/plugins/builtins/key-auth/) - 保护 LLM 端点
- [rate-limit](/minigateway/plugins/builtins/rate-limit/) - 限制 LLM 用量
