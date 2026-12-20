---
title: cors
description: 跨源资源共享（CORS）配置插件
sidebar:
  order: 121
---

`cors` 插件控制跨源请求并处理预检响应。

## 概览

- **阶段**：Access、Response
- **用途**：为跨源请求配置 CORS 响应头
- **行为**：处理预检请求并添加 CORS 响应头

## 配置

```json
{
  "pluginName": "cors",
  "config": {
    "origins": ["https://example.com", "https://app.example.com"],
    "methods": ["GET", "POST", "PUT", "DELETE"],
    "headers": ["Content-Type", "Authorization"],
    "exposed_headers": ["X-Custom-Header"],
    "credentials": true,
    "max_age": 3600
  }
}
```

| 选项                 | 类型     | 默认值                 | 描述                               |
| -------------------- | -------- | ---------------------- | ---------------------------------- |
| `origins`            | string[] | `["*"]`                | 允许的源                           |
| `methods`            | string[] | 默认 HTTP 动词         | 允许的方法                         |
| `headers`            | string[] | 镜像请求头             | 允许的请求头                       |
| `exposed_headers`    | string[] | `[]`                   | 暴露给客户端的响应头               |
| `credentials`        | boolean  | `false`                | 允许 Cookie/凭证                   |
| `max_age`            | number   | `0`                    | 预检缓存时长（秒）                 |
| `private_network`    | boolean  | `false`                | 允许私有网络访问                   |
| `preflight_continue` | boolean  | `false`                | 将 OPTIONS 请求转发到上游          |

## 源配置

## 预检处理

OPTIONS 请求会自动处理：

1. 检查源是否在允许列表中
2. 验证请求方法是否被允许
3. 返回带 CORS 响应头的 204

## 使用示例

## 错误响应

### 源不被允许（403）

当源不在允许列表中时，预检请求会返回 403。

### 方法不被允许

当请求方法不在允许的方法列表中时。

## 私有网络访问

允许从公共网络访问私有网络：

```json
{
  "private_network": true
}
```

处理 `Access-Control-Request-Private-Network` 请求头。

## 将预检请求转发到上游

将 OPTIONS 转发到后端，而不是在本地处理：

```json
{
  "preflight_continue": true
}
```

当后端需要自行处理 CORS 时使用。

## 最佳实践

## 另请参阅

- [key-auth](/minigateway/plugins/builtins/key-auth/) - 与身份认证结合使用
- [rate-limit](/minigateway/plugins/builtins/rate-limit/) - 限制跨源请求
