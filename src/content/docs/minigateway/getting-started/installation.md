---
title: 安装
description: 在你的环境中安装并设置 MiniGateway
sidebar:
  order: 10
---

## 前提条件

安装 MiniGateway 之前，请确保已满足以下条件：

- **Node.js** 24.x 或更高版本

## 安装

### 通过 npm 安装

```bash
# Install globally
npm install -g @minigateway/cli

# Or use npx without installing
npx @minigateway/cli start
```

安装完成后，请验证：

```bash
minigateway --version
minigateway --help
```

### 从源码构建

```bash
git clone https://github.com/luozhouyang/minigateway.git
cd minigateway
pnpm install
pnpm build

# Run locally
node packages/cli/dist/index.mjs start
```

## 目录结构

从源码构建时：

```
minigateway/
├── apps/
│   ├── web/          # Web dashboard application
│   ├── docs/         # Documentation site
│   └── website/      # Landing page
├── packages/
│   ├── core/         # Core gateway engine
│   └── cli/          # CLI tools
├── tools/            # Development tools
├── pnpm-workspace.yaml
└── package.json
```

## 验证安装

```bash
# Verify CLI works
minigateway --help

# Start server
minigateway start --port 8080
```

## 后续步骤

- [快速开始](/minigateway/getting-started/quick-start/) - 立即开始使用 MiniGateway
- [配置](/minigateway/getting-started/configuration/) - 了解配置选项
- [架构](/minigateway/core-concepts/architecture/) - 理解 MiniGateway 的工作原理
