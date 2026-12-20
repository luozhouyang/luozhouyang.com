---
title: 架构概述
description: 了解 MiniGateway 的架构与组件
sidebar:
  order: 40
---

MiniGateway 围绕模块化架构构建，清晰地分离各项职责。

## 高层架构

系统由三个主要层次组成：

1. **代理引擎（Proxy Engine）** - 处理传入请求并将其路由到后端
2. **Admin API** - 用于配置管理的 RESTful 接口
3. **Web 仪表盘** - 基于 React 的可视化管理界面

## 组件概览
