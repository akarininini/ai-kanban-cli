## 1. Project Setup

- [x] 1.1 Initialize npm project with `package.json`
- [x] 1.2 Configure TypeScript with `tsconfig.json`
- [x] 1.3 Set up project directory structure (src/, bin/, tests/, etc.)
- [x] 1.4 Add dependencies: commander, zod, gray-matter, yaml
- [x] 1.5 Add dev dependencies: vitest, @types/node
- [x] 1.6 Configure build scripts and test scripts
- [x] 1.7 Set up vitest configuration
- [x] 1.8 Write project README.md with tech stack and usage
- [x] 1.9 **Verify**: `npm test` runs successfully (empty test suite passes)

> **Stage 1 完成标准**: 项目结构完整，TypeScript 编译通过，测试框架就绪

---

## 2. Core Types and Schemas

- [x] 2.1 Write tests for TypeScript interfaces (Board, Column, Card)
- [x] 2.2 Define TypeScript interfaces for Board, Column, Card
- [x] 2.3 Write tests for Zod board metadata schema
- [x] 2.4 Create Zod schemas for board metadata (`.kanban.yaml`)
- [x] 2.5 Write tests for Zod card frontmatter schema
- [x] 2.6 Create Zod schemas for card frontmatter
- [x] 2.7 Write tests for card ID generation utility
- [x] 2.8 Implement card ID generation utility
- [x] 2.9 **Verify**: `npm test` passes all schema and type tests

> **Stage 2 完成标准**: 所有类型定义和 Schema 验证测试通过

---

## 3. File Storage Layer

- [ ] 3.1 Write tests for storage path resolution
- [ ] 3.2 Implement storage path resolution (default + KANBAN_HOME)
- [ ] 3.3 Write tests for board directory creation
- [ ] 3.4 Implement board directory creation and structure
- [ ] 3.5 Write tests for board metadata read/write
- [ ] 3.6 Implement board metadata read/write
- [ ] 3.7 Write tests for card file read/write with frontmatter parsing
- [ ] 3.8 Implement card file read/write with frontmatter parsing
- [ ] 3.9 Write tests for directory listing utilities
- [ ] 3.10 Implement directory listing utilities
- [ ] 3.11 Write tests for name sanitization
- [ ] 3.12 Implement name sanitization for directories
- [ ] 3.13 **Verify**: `npm test` passes all storage layer tests

> **Stage 3 完成标准**: 所有文件存储层测试通过

---

## 4. Board Management Commands

- [ ] 4.1 Write tests for `kanban board create <name>`
- [ ] 4.2 Implement `kanban board create <name>`
- [ ] 4.3 Write tests for `kanban board list`
- [ ] 4.4 Implement `kanban board list`
- [ ] 4.5 Write tests for `kanban board show <name>`
- [ ] 4.6 Implement `kanban board show <name>`
- [ ] 4.7 Write tests for `kanban board delete <name>`
- [ ] 4.8 Implement `kanban board delete <name>`
- [ ] 4.9 Write tests for `kanban board archive <name>`
- [ ] 4.10 Implement `kanban board archive <name>`
- [ ] 4.11 **Verify**: `npm test` passes all board management tests

> **Stage 4 完成标准**: 所有看板管理命令测试通过

---

## 5. Column Management Commands

- [ ] 5.1 Write tests for `kanban column add <board> <name>`
- [ ] 5.2 Implement `kanban column add <board> <name>`
- [ ] 5.3 Write tests for `kanban column rename <board> <old> <new>`
- [ ] 5.4 Implement `kanban column rename <board> <old> <new>`
- [ ] 5.5 Write tests for `kanban column move <board> <name> --position`
- [ ] 5.6 Implement `kanban column move <board> <name> --position`
- [ ] 5.7 Write tests for `kanban column delete <board> <name>`
- [ ] 5.8 Implement `kanban column delete <board> <name>`
- [ ] 5.9 Write tests for `kanban column list <board>`
- [ ] 5.10 Implement `kanban column list <board>`
- [ ] 5.11 **Verify**: `npm test` passes all column management tests

> **Stage 5 完成标准**: 所有列管理命令测试通过

---

## 6. Card Management Commands

- [ ] 6.1 Write tests for `kanban card add <board> <column> <title>`
- [ ] 6.2 Implement `kanban card add <board> <column> <title>`
- [ ] 6.3 Write tests for `kanban card show <board> <id>`
- [ ] 6.4 Implement `kanban card show <board> <id>`
- [ ] 6.5 Write tests for `kanban card edit <board> <id> [options]`
- [ ] 6.6 Implement `kanban card edit <board> <id> [options]`
- [ ] 6.7 Write tests for `kanban card move <board> <id> <column>`
- [ ] 6.8 Implement `kanban card move <board> <id> <column>`
- [ ] 6.9 Write tests for `kanban card delete <board> <id>`
- [ ] 6.10 Implement `kanban card delete <board> <id>`
- [ ] 6.11 Write tests for `kanban card list <board> [options]`
- [ ] 6.12 Implement `kanban card list <board> [options]`
- [ ] 6.13 Write tests for `kanban card search <board> <keyword>`
- [ ] 6.14 Implement `kanban card search <board> <keyword>`
- [ ] 6.15 **Verify**: `npm test` passes all card management tests

> **Stage 6 完成标准**: 所有卡片管理命令测试通过

---

## 7. Schema Validation Commands

- [ ] 7.1 Write tests for `kanban schema validate <board>`
- [ ] 7.2 Implement `kanban schema validate <board>`
- [ ] 7.3 Write tests for `kanban schema validate --all`
- [ ] 7.4 Implement `kanban schema validate --all`
- [ ] 7.5 Write tests for `kanban schema validate --fix`
- [ ] 7.6 Implement `kanban schema validate --fix`
- [ ] 7.7 Write tests for `kanban schema export --format json|typescript`
- [ ] 7.8 Implement `kanban schema export --format json|typescript`
- [ ] 7.9 **Verify**: `npm test` passes all schema validation tests

> **Stage 7 完成标准**: 所有 Schema 验证命令测试通过

---

## 8. CLI Infrastructure

- [ ] 8.1 Write tests for Commander.js program structure
- [ ] 8.2 Set up Commander.js program structure
- [ ] 8.3 Write tests for global options (--json, --verbose, --help)
- [ ] 8.4 Implement global options (--json, --verbose, --help)
- [ ] 8.5 Write tests for error handling and exit codes
- [ ] 8.6 Implement error handling and exit codes
- [ ] 8.7 Write tests for shell completion generation
- [ ] 8.8 Implement shell completion generation
- [ ] 8.9 Write tests for interactive mode support
- [ ] 8.10 Add interactive mode support
- [ ] 8.11 **Verify**: `npm test` passes all CLI infrastructure tests

> **Stage 8 完成标准**: 所有 CLI 基础设施测试通过

---

## 9. Integration and Documentation

- [ ] 9.1 Write integration tests for complete workflows
- [ ] 9.2 Run integration tests and verify all pass
- [ ] 9.3 Add inline code documentation (JSDoc)
- [ ] 9.4 Create examples directory with sample workflows
- [ ] 9.5 Final verification: run full test suite with coverage report
- [ ] 9.6 **Verify**: All tests pass, coverage > 80%

> **Stage 9 完成标准**: 所有集成测试通过，文档完整，测试覆盖率达标

---

## TDD 工作流程说明

每个阶段遵循 **Red-Green-Refactor** 循环：
1. **Red**: 先写失败的测试
2. **Green**: 编写最小代码使测试通过
3. **Refactor**: 重构代码，确保测试仍然通过

每个阶段最后的 **Verify** 步骤是强制性的，必须 `npm test` 全部通过才能进入下一阶段。
