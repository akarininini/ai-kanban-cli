## Why

AI agents 需要一个简单、可预测的看板管理工具来跟踪任务进度。现有的看板工具（Trello、Jira、Notion）都需要 API 认证或复杂交互，不适合 AI 通过 CLI 直接操作。本项目创建一个专门为 AI 设计的看板 CLI，使用纯文件系统存储（文件夹 + Markdown），让 AI 可以轻松创建、读取、修改看板数据，无需数据库或外部依赖。

## What Changes

- 创建全新的 TypeScript CLI 项目结构
- 实现基于文件系统的看板存储引擎（Board -> Column -> Card 三层结构）
- 提供简洁的 CLI 命令集用于看板操作
- 实现文件格式验证工具（Schema CLI）
- 编写项目 README 和技术文档

## Capabilities

### New Capabilities

- `board-management`: 看板的创建、读取、更新、删除（CRUD）操作，包括初始化看板、列出看板、归档看板等
- `column-management`: 列（泳道）的管理，支持创建、重命名、排序、删除列
- `card-management`: 卡片（任务）的管理，支持创建、移动、编辑、删除卡片
- `file-storage`: 基于文件夹和 Markdown 文件的存储系统，定义目录结构和文件格式规范
- `schema-validation`: 文件格式验证工具，用于检查看板文件是否符合规范
- `cli-interface`: 命令行接口设计，提供简洁易用的命令语法

### Modified Capabilities

无（新项目）

## Impact

- **新建项目**: 从零开始的 TypeScript 项目
- **技术栈**: TypeScript + Node.js + Commander.js（CLI框架）+ Zod（Schema验证）+ Vitest（测试框架）
- **存储格式**: 纯 Markdown 文件，无需数据库
- **目标用户**: AI agents（主要）、开发者（次要）

## Testing Strategy

采用 **测试驱动开发（TDD）** 方法论：

### 工作流程
每个阶段遵循 **Red-Green-Refactor** 循环：
1. **Red**: 先编写失败的单元测试
2. **Green**: 实现最小代码使测试通过
3. **Refactor**: 重构代码，确保测试仍然通过

### 阶段验收标准
- 每个阶段结束时必须运行 `npm test`
- 所有该阶段的单元测试必须通过
- 无法通过测试的阶段视为未完成

### 测试覆盖范围
- **Stage 2**: 类型定义和 Schema 验证测试
- **Stage 3**: 文件存储层测试
- **Stage 4-7**: 各命令的功能测试
- **Stage 8**: CLI 基础设施测试
- **Stage 9**: 集成测试和覆盖率报告（目标 > 80%）