---
title: file-log
description: 基于文件的持久化请求日志记录
sidebar:
  order: 122
---

`file-log` 插件将请求日志写入文件以实现持久化存储。

## 概览

- **阶段**：Log
- **用途**：将请求日志写入文件
- **行为**：创建仅追加的日志文件

## 配置

```json
{
  "pluginName": "file-log",
  "config": {
    "path": "/var/log/minigateway/access.log",
    "format": "json",
    "rotate": true,
    "maxSize": "100MB",
    "maxFiles": 10
  }
}
```

| 选项       | 类型    | 默认值   | 描述                         |
| ---------- | ------- | -------- | ---------------------------- |
| `path`     | string  | 必填     | 日志文件路径                 |
| `format`   | string  | `json`   | 输出格式：json、text         |
| `rotate`   | boolean | `false`  | 启用文件轮转                 |
| `maxSize`  | string  | `10MB`   | 轮转前单个文件的最大大小     |
| `maxFiles` | number  | `5`      | 保留的轮转文件数量           |

## 文件轮转

启用 `rotate` 时：

1. 日志文件持续增长，直到达到 `maxSize`
2. 文件被重命名：`access.log` → `access.log.1`
3. 在原始路径创建新文件
4. 超出 `maxFiles` 的旧文件会被删除

## 使用示例

## 日志格式

## 路径配置

## 与日志分析集成

文件日志可交由以下工具处理：

- **Logrotate**：系统级轮转
- **Logstash**：ELK 栈摄取
- **Grafana Loki**：Promtail 摄取
- **Fluentd**：日志转发

## 权限

确保网关进程具有写入权限：

```bash
mkdir -p /var/log/minigateway
chmod 755 /var/log/minigateway
```

## 另请参阅

- [logger](/minigateway/plugins/builtins/logger/) - 控制台日志记录
- [rate-limit](/minigateway/plugins/builtins/rate-limit/) - 限流
