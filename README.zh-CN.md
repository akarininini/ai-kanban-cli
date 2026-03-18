# AI Kanban CLI

专为 AI agents 设计的看板命令行工具。使用纯文件系统存储（文件夹 + Markdown），无需数据库依赖。

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com)
[![Node Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

## 特性

- 🤖 **AI 友好**: 简洁可预测的命令结构，支持 JSON 输出
- 📁 **文件即数据库**: 所有数据以 Markdown 文件存储，便于版本控制
- 🎨 **自动配色**: 列颜色自动分配，与列名无关，确保视觉区分
- 🖼️ **图片导出**: 导出高质量 PNG 看板图片
- ✅ **Schema 验证**: 内置文件格式验证工具

## 技术栈

| 类别 | 技术 |
|------|------|
| 语言 | TypeScript 5.x |
| 运行时 | Node.js 18+ |
| CLI 框架 | [Commander.js](https://www.npmjs.com/package/commander) |
| Schema 验证 | [Zod](https://www.npmjs.com/package/zod) |
| Canvas 渲染 | [CanvasKit WASM](https://www.npmjs.com/package/canvaskit-wasm) |

## 安装

```bash
npm install -g ai-kanban
```

## 快速开始

```bash
# 创建看板
kanban board create my-project

# 添加卡片
kanban card add my-project Backlog "实现用户登录功能"

# 查看看板
kanban board show my-project

# 移动卡片
kanban card move my-project <card-id> "In Progress"
```

## AI 对话使用

本工具专为 Claude 等 AI 助手设计。您可以通过自然对话管理看板：

### 对话示例

**创建项目看板：**
```
你：创建一个叫 "网站改版" 的看板，列包括：待办、设计、开发、测试、完成
AI：好的，我来为您创建这个看板...
```

**添加任务：**
```
你：给网站改版看板添加这些任务：
- 设计新的首页原型
- 实现响应式导航
- 搭建 CI/CD 流水线
AI：正在将这些任务添加到待办列...
```

**跟踪进度：**
```
你：把"设计新的首页原型"移到完成
AI：正在将卡片移到完成列...
```

**查看状态：**
```
你：给我看看网站改版看板
AI：这是您当前看板的状态... [显示看板]
```

**导出图片：**
```
你：把网站改版看板导出为图片
AI：好的，我来导出看板为 PNG 图片...
```

### AI 交互技巧

- **明确名称** - 使用准确的看板和列名
- **批量操作** - 可以一次性要求做多件事
- **自然语言** - 用平常说话的方式描述需求即可
- **导出图片** - 说"导出为图片"即可获取看板快照

## 使用方法

### 看板管理

```bash
kanban board create <name>           # 创建看板
kanban board list                    # 列出所有看板
kanban board show <name>             # 查看看板详情
kanban board delete <name>           # 删除看板
kanban board archive <name>          # 归档看板
```

### 列管理

```bash
kanban column add <board> <name>               # 添加列
kanban column list <board>                   # 列出所有列
kanban column rename <board> <old> <new>      # 重命名列
kanban column move <board> <name> --pos <n>   # 调整列顺序
kanban column delete <board> <name>           # 删除列
```

### 卡片管理

```bash
kanban card add <board> <column> <title>             # 创建卡片
kanban card add <board> <column> <title> \
  --content "描述内容" \
  --tags feature urgent \
  --due 2024-03-15                                 # 带选项
kanban card show <board> <id>                        # 查看卡片
kanban card edit <board> <id> --title "新标题"       # 编辑卡片
kanban card edit <board> <id> --due none              # 移除截止日期
kanban card move <board> <id> <column>                # 移动卡片
kanban card delete <board> <id>                       # 删除卡片
kanban card list <board>                              # 列出卡片
kanban card list <board> --overdue                    # 列出逾期卡片
kanban card list <board> --due-soon --days 7          # 7天内到期
kanban card search <board> <keyword>                  # 搜索卡片
```

### 图片导出

```bash
# 导出看板为 PNG 图片（最高质量）
kanban board export <name> --image --output ./board.png

# 高亮指定卡片
kanban board export <name> --image --output ./board.png --highlight id1 id2

# 仅导出逾期卡片
kanban board export <name> --image --output ./overdue.png --overdue

# 导出搜索结果
kanban card search <board> <keyword> --image --output ./search.png
```

**列颜色说明**: 列颜色自动分配，基于列的位置而非名称。即使自定义列名，每列也会获得不同的颜色以确保视觉区分。颜色从 12 种精心调配的颜色中循环选择。

**图像质量**: 所有图片以最高质量导出（PNG 格式，2x 缩放 / 144 DPI），确保在所有显示器上清晰可见。

### Schema 验证

```bash
kanban schema validate <board>       # 验证看板格式
kanban schema validate --all         # 验证所有看板
kanban schema export --format json   # 导出 JSON Schema
```

## 存储结构

```
~/.kanban/boards/
└── my-project/
    ├── .kanban.yaml          # 看板元数据
    ├── Backlog/
    │   ├── abc123.md
    │   └── def456.md
    ├── In Progress/
    │   └── ghi789.md
    └── Done/
        └── jkl012.md
```

## 卡片文件格式

```markdown
---
id: abc123
title: 实现用户登录功能
created: 2024-01-15T10:30:00Z
updated: 2024-01-15T14:20:00Z
tags:
  - feature
  - auth
column: Backlog
dueDate: 2024-03-15
---

## 描述

实现基于 JWT 的用户登录功能...

## 任务

- [ ] 设计登录表单
- [ ] 实现后端 API
- [ ] 添加单元测试
```

## 环境变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `KANBAN_HOME` | 看板存储目录 | `~/.kanban` |

## 开发

```bash
# 安装依赖
npm install

# 构建
npm run build

# 运行测试
npm test

# 构建 skill 包
npm run build:skill
```

## 许可证

[MIT](LICENSE)

---

[README](README) English Documentation
