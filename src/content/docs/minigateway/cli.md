---
title: CLI 概述
description: MiniGateway 命令行界面
sidebar:
  order: 140
  label: CLI
---

MiniGateway 提供命令行界面，用于服务器管理和行政管理。

## 安装

```bash
# From npm
npm install -g @minigateway/cli
minigateway [command]

# Or use npx
npx @minigateway/cli [command]
```

## 可用命令

| 命令         | 描述                 |
| ------------ | -------------------- |
| `start`      | 启动统一服务器       |
| `init`       | 初始化配置文件       |
| `status`     | 检查服务器状态       |
| `admin`      | 实体管理命令         |
| `llm-router` | LLM 专用命令         |

## 全局选项

| 选项            | 描述         |
| --------------- | ------------ |
| `-h, --help`    | 显示帮助     |
| `-V, --version` | 显示版本     |

## init 命令

初始化新的配置文件：

```bash
minigateway init [path] [options]
```

### 参数

| 参数     | 默认值                             | 描述         |
| -------- | ---------------------------------- | ------------ |
| `[path]` | 平台特定的配置目录                 | 配置文件路径 |

### 选项

| 选项          | 描述                   |
| ------------- | ---------------------- |
| `-f, --force` | 覆盖现有配置文件       |

### 示例

```bash
# Create default config
minigateway init

# Create config in current directory
minigateway init ./minigateway.yaml

# Force overwrite
minigateway init --force
```

## start 命令

启动 MiniGateway 服务器：

```bash
minigateway start [options]
```

### 选项

| 选项                  | 默认值                                                                    | 描述               |
| --------------------- | ------------------------------------------------------------------------- | ------------------ |
| `-p, --port <port>`   | 8080                                                                      | 服务器端口         |
| `--db <path>`         | 平台特定（参见 [配置](/minigateway/getting-started/configuration/)）      | 数据库路径         |
| `--ui-dist <path>`    | auto                                                                      | Web UI 构建目录    |
| `--log-level <level>` | info                                                                      | 日志详细程度       |
| `--no-ui`             | false                                                                     | 禁用 Web UI        |

### 示例

```bash
# Start with default settings
minigateway start

# Start on custom port
minigateway start --port 3000

# Start without Web UI
minigateway start --no-ui

# Start with custom database
minigateway start --db /data/minigateway.db
```

## admin 命令

通过 CLI 管理实体：

```bash
minigateway admin <entity> <action> [options]
```

### 子命令

| 实体            | 操作                         |
| --------------- | ---------------------------- |
| `services`      | list, create, update, delete |
| `routes`        | list, create, update, delete |
| `upstreams`     | list, create, update, delete |
| `targets`       | list, create, update, delete |
| `consumers`     | list, create, update, delete |
| `credentials`   | list, create, update, delete |
| `plugins`       | list, create, update, delete |
| `llm-models`    | list, create, update, delete |
| `llm-providers` | list, create, update, delete |

### 示例

```bash
# List services
minigateway admin services list

# Create service
minigateway admin services create --name "my-api"

# Create route
minigateway admin routes create \
  --service-id "service_abc" \
  --path "/api/v1/*" \
  --methods "GET,POST"
```

## 环境变量

| 变量                    | 描述               |
| ----------------------- | ------------------ |
| `MINIGATEWAY_LOG_LEVEL` | 默认日志级别       |
| `MINIGATEWAY_UI_DIST`   | Web UI 构建路径    |
| `MINIGATEWAY_DB_PATH`   | 数据库文件路径     |

## 后续步骤

- [Admin API](/minigateway/admin-api/) - CLI 的 RESTful 替代方案
- [配置](/minigateway/getting-started/configuration/) - 服务器选项
