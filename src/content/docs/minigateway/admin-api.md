---
title: Admin API 概述
description: 用于管理 MiniGateway 的 RESTful API
sidebar:
  order: 150
  label: Admin API
---

Admin API 为管理所有 MiniGateway 实体提供了完整的 RESTful 端点。

## 基础 URL

Admin API 可通过以下地址访问：

```
http://localhost:8080/api/
```

## 响应格式

所有端点均返回一致的 JSON 响应：

### 成功响应

```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "timestamp": "2026-04-11T00:00:00Z"
  }
}
```

### 错误响应

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [ ... ]
  }
}
```

## 身份认证

## 常见模式

### 分页

列表端点支持分页：

```bash
GET /api/services?page=1&limit=20
```

响应：

```json
{
  "success": true,
  "data": [...],
  "meta": {
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "totalPages": 5
    }
  }
}
```

### 过滤

按关联实体进行过滤：

```bash
GET /api/routes?serviceId=service_abc
GET /api/targets?upstreamId=upstream_xyz
```

### 排序

对结果进行排序：

```bash
GET /api/services?orderBy=createdAt&orderDirection=desc
```

## 可用端点

| 资源          | 端点                                                 |
| ------------- | ---------------------------------------------------- |
| Services      | `GET`, `POST`, `GET /:id`, `PUT /:id`, `DELETE /:id` |
| Routes        | `GET`, `POST`, `GET /:id`, `PUT /:id`, `DELETE /:id` |
| Upstreams     | `GET`, `POST`, `GET /:id`, `PUT /:id`, `DELETE /:id` |
| Targets       | `GET`, `POST`, `GET /:id`, `PUT /:id`, `DELETE /:id` |
| Consumers     | `GET`, `POST`, `GET /:id`, `PUT /:id`, `DELETE /:id` |
| Credentials   | `GET`, `POST`, `GET /:id`, `PUT /:id`, `DELETE /:id` |
| Plugins       | `GET`, `POST`, `GET /:id`, `PUT /:id`, `DELETE /:id` |
| LLM Providers | `GET`, `POST`, `GET /:id`, `PUT /:id`, `DELETE /:id` |
| LLM Models    | `GET`, `POST`, `GET /:id`, `PUT /:id`, `DELETE /:id` |

## 内容类型

所有 `POST` 和 `PUT` 请求都需要：

```
Content-Type: application/json
```

## 错误码

| 错误码             | 描述                 |
| ------------------ | -------------------- |
| `VALIDATION_ERROR` | 请求数据无效         |
| `NOT_FOUND`        | 未找到实体           |
| `DUPLICATE`        | 实体已存在           |
| `RELATION_ERROR`   | 关联实体引用无效     |
| `INTERNAL_ERROR`   | 服务器错误           |

## 后续步骤

- [Services 配置](/minigateway/configuration/services/) - 管理服务
- [Routes 配置](/minigateway/configuration/routes/) - 配置路由
- [LLM Gateway](/minigateway/llm-gateway/) - LLM 提供商管理
