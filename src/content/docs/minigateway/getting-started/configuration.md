---
title: 配置
description: 针对你的环境配置 MiniGateway
sidebar:
  order: 30
---

MiniGateway 将配置存储在 SQLite 数据库中。你可以通过以下方式管理设置：

- **Admin API** - 位于 `/admin/` 的 RESTful 端点
- **Web 仪表盘** - 位于 `/ui/` 的可视化界面
- **CLI 命令** - `minigateway admin` 命令行管理

## 配置路径

MiniGateway 使用平台特定的目录来存储配置和数据文件：

| 平台    | 配置目录                                                                     |
| ------- | ---------------------------------------------------------------------------- |
| macOS   | `~/Library/Application Support/minigateway/`                                 |
| Linux   | `~/.config/minigateway/`                                                     |
| Windows | `%APPDATA%/minigateway/`（例如 `C:\Users\...\AppData\Roaming\minigateway\`） |

### 关键文件

| 文件              | 描述                                               |
| ----------------- | -------------------------------------------------- |
| `minigateway.db`  | SQLite 数据库（服务、路由、插件等）                |
| `cli-config.json` | CLI 配置（API URL、身份认证令牌）                  |

### 初始化配置

创建 YAML 配置模板：

```bash
# Default path (platform-specific config directory)
minigateway init

# Custom path
minigateway init ./my-config.yaml

# Force overwrite existing file
minigateway init --force
```

## 数据库配置

默认情况下，MiniGateway 将数据库存储在平台特定的配置目录中。

自定义数据库位置：

```bash
minigateway start --db /custom/path/database.db
```

## 配置实体

MiniGateway 管理多个相互关联的实体：

| 实体                               | 描述                               |
| ---------------------------------- | ---------------------------------- |
| **服务（Service）**                | 顶层 API 服务分组                  |
| **路由（Route）**                  | 针对传入请求的路径匹配规则         |
| **上游（Upstream）**               | 支持负载均衡的后端服务器池         |
| **目标（Target）**                 | 上游中的单个后端服务器             |
| **消费者（Consumer）**             | API 消费者/客户端身份              |
| **凭证（Credential）**             | 消费者的身份认证凭证               |
| **插件绑定（Plugin Binding）**     | 附加到实体的插件配置               |
| **LLM 提供商（LLM Provider）**     | LLM API 提供商配置                 |
| **LLM 模型（LLM Model）**          | 模型映射与路由规则                 |

## 实体关系

这些实体构成层级结构：

```
Service
├── Route (matches incoming requests)
│   ├── Upstream (load balancing pool)
│   │   └── Target (backend servers)
│   └── Plugin Bindings (route-level plugins)
├── Consumer (API client)
│   └── Credential (authentication)
└── Plugin Bindings (service-level plugins)
```

## 服务器选项

### 端口配置

```bash
# Default port (8080)
minigateway start

# Custom port
minigateway start --port 3000
```

### 日志级别

## CORS 配置

MiniGateway 在开发环境中默认启用 CORS。在生产环境中进行配置：

## Web UI 配置

### 启用/禁用 UI

```bash
# With UI (default)
minigateway start

# Without UI (Admin API only)
minigateway start --no-ui
```

### 自定义 UI 路径

```bash
minigateway start --ui-dist /path/to/custom/ui
```

## 后续步骤

- [Services 配置](/minigateway/configuration/services/) - 配置 API 服务
- [Routes 配置](/minigateway/configuration/routes/) - 设置路由规则
- [Upstreams 与 Targets](/minigateway/configuration/upstreams/) - 配置后端服务器
- [插件](/minigateway/plugins/overview/) - 使用插件添加功能
