# Demo Project 创建过程

本文档记录了使用 AI Kanban CLI 创建示例看板的完整过程。

## 1. 构建项目

首先需要构建 TypeScript 项目：

```bash
npm run build
```

## 2. 创建看板

使用 `KANBAN_HOME` 环境变量指定存储位置，创建一个新的看板：

```bash
KANBAN_HOME=examples/demo-board node dist/bin/index.js board create demo-project --json
```

输出：
```json
{
  "name": "demo-project",
  "path": "examples/demo-board/boards/demo-project",
  "metadata": {
    "version": "1.0",
    "name": "demo-project",
    "created": "2026-03-17T09:50:05.396Z",
    "columns": [
      { "name": "Backlog", "order": 0 },
      { "name": "In Progress", "order": 1 },
      { "name": "Done", "order": 2 }
    ]
  }
}
```

## 3. 添加卡片

### 添加功能卡片（带内容和标签）

```bash
KANBAN_HOME=examples/demo-board node dist/bin/index.js card add demo-project Backlog "用户登录功能" \
  --content "实现基于 JWT 的用户认证系统" \
  --tags feature auth
```

输出：
```
Card '6qrsme07' created
{
  "id": "6qrsme07",
  "title": "用户登录功能",
  "created": "2026-03-17T09:50:57.693Z",
  "updated": "2026-03-17T09:50:57.693Z",
  "tags": ["feature", "auth"],
  "column": "Backlog",
  "content": "实现基于 JWT 的用户认证系统"
}
```

### 添加更多卡片

```bash
# 功能卡片
KANBAN_HOME=examples/demo-board node dist/bin/index.js card add demo-project Backlog "数据导出功能" \
  --content "支持导出为 CSV 和 JSON 格式" \
  --tags feature export

# Bug 卡片（放在 In Progress 列）
KANBAN_HOME=examples/demo-board node dist/bin/index.js card add demo-project "In Progress" "修复登录超时问题" \
  --tags bug urgent

# 已完成的卡片
KANBAN_HOME=examples/demo-board node dist/bin/index.js card add demo-project Done "项目初始化" \
  --tags completed
```

## 4. 查看看板

```bash
KANBAN_HOME=examples/demo-board node dist/bin/index.js board show demo-project
```

输出：
```
Board: demo-project
{
  "name": "demo-project",
  "path": "examples/demo-board/boards/demo-project",
  "metadata": {
    "version": "1.0",
    "name": "demo-project",
    "created": "2026-03-17T09:50:05.396Z",
    "columns": [
      { "name": "Backlog", "order": 0 },
      { "name": "In Progress", "order": 1 },
      { "name": "Done", "order": 2 }
    ]
  }
}
```

## 5. 列出所有卡片

```bash
KANBAN_HOME=examples/demo-board node dist/bin/index.js card list demo-project --json
```

输出：
```json
[
  {
    "id": "6qrsme07",
    "title": "用户登录功能",
    "tags": ["feature", "auth"],
    "column": "Backlog",
    "content": "实现基于 JWT 的用户认证系统"
  },
  {
    "id": "mtlnwmca",
    "title": "数据导出功能",
    "tags": ["feature", "export"],
    "column": "Backlog",
    "content": "支持导出为 CSV 和 JSON 格式"
  },
  {
    "id": "jzvesyp0",
    "title": "修复登录超时问题",
    "tags": ["bug", "urgent"],
    "column": "In Progress",
    "content": ""
  },
  {
    "id": "xh6we8e2",
    "title": "项目初始化",
    "tags": ["completed"],
    "column": "Done",
    "content": ""
  }
]
```

## 6. 生成的目录结构

```
examples/demo-board/
└── boards/
    └── demo-project/
        ├── .kanban.yaml          # 看板元数据
        ├── Backlog/
        │   ├── 6qrsme07.md       # 用户登录功能
        │   └── mtlnwmca.md       # 数据导出功能
        ├── In Progress/
        │   └── jzvesyp0.md       # 修复登录超时问题
        └── Done/
            └── xh6we8e2.md       # 项目初始化
```

## 7. 卡片文件格式

每个卡片都是一个 Markdown 文件，包含 YAML frontmatter：

```markdown
---
id: 6qrsme07
title: 用户登录功能
created: 2026-03-17T09:50:57.693Z
updated: 2026-03-17T09:50:57.693Z
tags:
  - feature
  - auth
column: Backlog
---

实现基于 JWT 的用户认证系统
```

## 8. 看板元数据格式

`.kanban.yaml` 文件：

```yaml
version: "1.0"
name: demo-project
created: 2026-03-17T09:50:05.396Z
columns:
  - name: Backlog
    order: 0
  - name: In Progress
    order: 1
  - name: Done
    order: 2
```

## 9. 其他常用操作

### 按列筛选卡片

```bash
KANBAN_HOME=examples/demo-board node dist/bin/index.js card list demo-project --column Backlog --json
```

### 按标签筛选卡片

```bash
KANBAN_HOME=examples/demo-board node dist/bin/index.js card list demo-project --tag feature --json
```

### 搜索卡片

```bash
KANBAN_HOME=examples/demo-board node dist/bin/index.js card search demo-project "登录" --json
```

### 移动卡片

```bash
KANBAN_HOME=examples/demo-board node dist/bin/index.js card move demo-project 6qrsme07 "In Progress"
```

### 验证看板格式

```bash
KANBAN_HOME=examples/demo-board node dist/bin/index.js schema validate demo-project --json
```

## 10. 导出看板图片

将看板导出为图片，方便分享和归档：

```bash
# 导出为 PNG 图片
KANBAN_HOME=examples/demo-board node dist/bin/index.js board export demo-project --image
```

输出：
```json
{
  "path": "examples/demo-board/images/demo-project-2026-03-17T12-00-00.png",
  "format": "png",
  "width": 912,
  "height": 400,
  "size": 25000
}
```

### 高亮指定卡片

```bash
# 高亮显示特定卡片
KANBAN_HOME=examples/demo-board node dist/bin/index.js board export demo-project --image --highlight 6qrsme07 jzvesyp0
```

### 仅显示逾期卡片

```bash
# 只显示逾期的卡片（红色高亮）
KANBAN_HOME=examples/demo-board node dist/bin/index.js board export demo-project --image --overdue
```

### 列出和管理图片

```bash
# 列出所有生成的图片
KANBAN_HOME=examples/demo-board node dist/bin/index.js board images --json

# 清理 7 天前的旧图片
KANBAN_HOME=examples/demo-board node dist/bin/index.js board images --cleanup --days 7
```

## 11. 设置全局默认位置

可以设置 `KANBAN_HOME` 环境变量为默认存储位置：

```bash
# 添加到 ~/.bashrc 或 ~/.zshrc
export KANBAN_HOME=~/.kanban

# 之后命令可以简化
kanban board create my-project
kanban card add my-project Backlog "新任务"
```
