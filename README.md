# AI Kanban CLI

专为 AI agents 设计的看板命令行工具。使用纯文件系统存储（文件夹 + Markdown），无需数据库依赖。

## 特性

- **AI 友好**: 简洁可预测的命令结构，支持 JSON 输出
- **文件即数据库**: 所有数据以 Markdown 文件存储，便于版本控制
- **零依赖运行时**: 无需数据库或外部服务
- **Schema 验证**: 内置文件格式验证工具
- **自动配色**: 列颜色自动分配，与列名无关，确保视觉区分

## 技术栈

| 类别 | 技术 |
|------|------|
| 语言 | TypeScript 5.x |
| 运行时 | Node.js 18+ |
| CLI 框架 | Commander.js |
| Schema 验证 | Zod |
| Frontmatter 解析 | gray-matter |
| YAML 处理 | yaml |
| 测试框架 | Vitest |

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

## 命令概览

### Board 管理

```bash
kanban board create <name>           # 创建看板
kanban board list                    # 列出所有看板
kanban board show <name>             # 查看看板详情
kanban board delete <name>           # 删除看板
kanban board archive <name>          # 归档看板
kanban board export <name> --image --output ./board.png  # 导出看板图片
```

### 图片导出

```bash
# 基本导出（默认 144 DPI 高清）
kanban board export <board> --image --output ./board.png            # 导出为 PNG
kanban board export <board> --image --format jpeg --output ./board.jpg  # 导出为 JPEG

# 高级选项
kanban board export <board> --image --output ./board.png --highlight id1 id2  # 高亮指定卡片
kanban board export <board> --image --output ./overdue.png --overdue  # 仅显示逾期卡片
kanban board export <board> --image --output ./board.png --dpi 216  # 指定 DPI (216 = 3x)
```

**列颜色说明**: 列颜色自动分配，基于列的位置而非名称。即使自定义列名，每列也会获得不同的颜色以确保视觉区分。颜色从 12 种精心调配的颜色中循环选择。

**图像质量**: 默认使用 144 DPI (2x) 渲染，确保在所有显示器上清晰可见。可通过 `--dpi` 参数调整。

### Column 管理

```bash
kanban column add <board> <name>     # 添加列
kanban column list <board>           # 列出所有列
kanban column rename <board> <old> <new>  # 重命名列
kanban column move <board> <name> --position <n>  # 调整列顺序
kanban column delete <board> <name>  # 删除列
```

### Card 管理

```bash
kanban card add <board> <column> <title>    # 创建卡片
kanban card show <board> <id>               # 查看卡片
kanban card edit <board> <id> [options]     # 编辑卡片
kanban card move <board> <id> <column>      # 移动卡片
kanban card delete <board> <id>             # 删除卡片
kanban card list <board> [options]          # 列出卡片
kanban card search <board> <keyword>        # 搜索卡片
kanban card search <board> <keyword> --image --output ./search.png  # 导出搜索结果图片
```

### 搜索图片导出

```bash
kanban card search <board> <keyword> --image --output ./search.png  # 导出搜索结果为 PNG
kanban card search <board> <keyword> --image --format jpeg --output ./search.jpg  # 导出为 JPEG
```

### Schema 验证

```bash
kanban schema validate <board>       # 验证看板格式
kanban schema validate --all         # 验证所有看板
kanban schema validate --fix         # 自动修复问题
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

### 卡片文件格式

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

# 开发模式
npm run dev

# 运行测试
npm test
```

## 许可证

MIT
