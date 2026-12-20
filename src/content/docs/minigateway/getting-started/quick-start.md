---
title: 快速开始
description: 在几分钟内启动并运行 MiniGateway
sidebar:
  order: 20
---

本指南将帮助你启动 MiniGateway 并发出第一个 API 代理请求。

## 启动服务器

```bash
# Install MiniGateway
npm install -g @minigateway/cli

# Start the server
minigateway start

# Or with custom options
minigateway start --port 8080 --log-level debug
```

服务器将启动并显示：

```
╔════════════════════════════════════════════════════════════╗
║                   MiniGateway                              ║
╠════════════════════════════════════════════════════════════╣
║  Server: http://localhost:8080                             ║
║                                                            ║
║  Endpoints:                                                ║
║    - Web UI:       http://localhost:8080/ui                ║
║    - Admin API:    http://localhost:8080/admin             ║
║    - Proxy:        http://localhost:8080/ (via routes)     ║
╚════════════════════════════════════════════════════════════╝
```

## 初始化配置

创建配置模板：

```bash
# Create default config file
minigateway init

# View the generated config
cat ~/Library/Application\ Support/minigateway/config.yaml  # macOS
cat ~/.config/minigateway/config.yaml                        # Linux
```

## 创建你的第一个服务

使用 Admin API 或 CLI 创建服务：

```bash
# Via CLI
minigateway admin services create --name "my-api" --url "https://httpbin.org"

# Via Admin API
curl -X POST http://localhost:8080/admin/services \
  -H "Content-Type: application/json" \
  -d '{"name": "my-api", "url": "https://httpbin.org"}'
```

## 创建路由

```bash
# Via CLI
minigateway admin routes create \
  --service-id "<service-id>" \
  --path "/api/*" \
  --methods "GET,POST"

# Via Admin API
curl -X POST http://localhost:8080/admin/routes \
  -H "Content-Type: application/json" \
  -d '{"service_id": "<service-id>", "path": "/api/*", "methods": ["GET", "POST"]}'
```

## 测试代理

```bash
# Request through the proxy
curl http://localhost:8080/api/get
```

## 常用 CLI 选项

| 选项          | 描述                                     | 默认值            |
| ------------- | ---------------------------------------- | ----------------- |
| `--port`      | 服务器端口                               | 8080              |
| `--db`        | 数据库文件路径                           | 平台特定          |
| `--log-level` | 日志详细程度（debug、info、warn、error） | info              |
| `--no-ui`     | 禁用 Web UI                              | false             |
| `--ui-dist`   | 自定义 UI 构建输出路径                   | 自动检测          |

## 环境变量

| 变量                    | 描述           |
| ----------------------- | -------------- |
| `MINIGATEWAY_LOG_LEVEL` | 默认日志级别   |
| `MINIGATEWAY_UI_DIST`   | Web UI 构建路径 |

## 后续步骤

- [配置指南](/minigateway/getting-started/configuration/) - 详细的配置选项
- [核心概念](/minigateway/core-concepts/architecture/) - 理解架构
- [插件](/minigateway/plugins/overview/) - 添加身份认证与限流
