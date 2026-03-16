## 1. Project Setup

- [ ] 1.1 Initialize npm project with `package.json`
- [ ] 1.2 Configure TypeScript with `tsconfig.json`
- [ ] 1.3 Set up project directory structure (src/, bin/, etc.)
- [ ] 1.4 Add dependencies: commander, zod, gray-matter, yaml
- [ ] 1.5 Configure build scripts and dev dependencies
- [ ] 1.6 Write project README.md with tech stack and usage

## 2. Core Types and Schemas

- [ ] 2.1 Define TypeScript interfaces for Board, Column, Card
- [ ] 2.2 Create Zod schemas for board metadata (`.kanban.yaml`)
- [ ] 2.3 Create Zod schemas for card frontmatter
- [ ] 2.4 Implement card ID generation utility

## 3. File Storage Layer

- [ ] 3.1 Implement storage path resolution (default + KANBAN_HOME)
- [ ] 3.2 Implement board directory creation and structure
- [ ] 3.3 Implement board metadata read/write
- [ ] 3.4 Implement card file read/write with frontmatter parsing
- [ ] 3.5 Implement directory listing utilities
- [ ] 3.6 Implement name sanitization for directories

## 4. Board Management Commands

- [ ] 4.1 Implement `kanban board create <name>`
- [ ] 4.2 Implement `kanban board list`
- [ ] 4.3 Implement `kanban board show <name>`
- [ ] 4.4 Implement `kanban board delete <name>`
- [ ] 4.5 Implement `kanban board archive <name>`

## 5. Column Management Commands

- [ ] 5.1 Implement `kanban column add <board> <name>`
- [ ] 5.2 Implement `kanban column rename <board> <old> <new>`
- [ ] 5.3 Implement `kanban column move <board> <name> --position`
- [ ] 5.4 Implement `kanban column delete <board> <name>`
- [ ] 5.5 Implement `kanban column list <board>`

## 6. Card Management Commands

- [ ] 6.1 Implement `kanban card add <board> <column> <title>`
- [ ] 6.2 Implement `kanban card show <board> <id>`
- [ ] 6.3 Implement `kanban card edit <board> <id> [options]`
- [ ] 6.4 Implement `kanban card move <board> <id> <column>`
- [ ] 6.5 Implement `kanban card delete <board> <id>`
- [ ] 6.6 Implement `kanban card list <board> [options]`
- [ ] 6.7 Implement `kanban card search <board> <keyword>`

## 7. Schema Validation Commands

- [ ] 7.1 Implement `kanban schema validate <board>`
- [ ] 7.2 Implement `kanban schema validate --all`
- [ ] 7.3 Implement `kanban schema validate --fix`
- [ ] 7.4 Implement `kanban schema export --format json|typescript`

## 8. CLI Infrastructure

- [ ] 8.1 Set up Commander.js program structure
- [ ] 8.2 Implement global options (--json, --verbose, --help)
- [ ] 8.3 Implement error handling and exit codes
- [ ] 8.4 Implement shell completion generation
- [ ] 8.5 Add interactive mode support

## 9. Testing and Documentation

- [ ] 9.1 Write unit tests for storage layer
- [ ] 9.2 Write unit tests for schema validation
- [ ] 9.3 Write integration tests for CLI commands
- [ ] 9.4 Add inline code documentation (JSDoc)
- [ ] 9.5 Create examples directory with sample workflows
