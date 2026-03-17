---
name: kanban
description: A file-based Kanban CLI tool for managing boards, columns, and cards. Use when the user wants to manage tasks, track project progress, or organize work items.
license: MIT
compatibility: Requires Node.js 18+ and kanban CLI installed globally or via npm link.
metadata:
  author: ai-kanban
  version: "0.1.0"
---

# AI Kanban CLI

A file-based Kanban CLI tool designed for AI agents. All data is stored as Markdown files with YAML frontmatter, making it easy to version control and human-readable.

## Installation

```bash
# Clone and build
git clone <repo-url>
cd ai-kanban-ts
npm install
npm run build

# Link globally for development
npm link

# Or install from npm (when published)
npm install -g ai-kanban
```

## Configuration

Set the storage location via environment variable:

```bash
# Default: ~/.kanban
export KANBAN_HOME=/path/to/your/kanban/data
```

## Global Options

```bash
kanban [options] [command]

Options:
  -V, --version   output the version number
  --json          Output in JSON format
  -v, --verbose   Enable verbose output
  -h, --help      display help for command
```

---

## Board Commands

### Create a Board

```bash
kanban board create <name> [options]

Options:
  -c, --columns <columns...>   Custom column names
```

Examples:
```bash
# Create with default columns (Backlog, In Progress, Done)
kanban board create my-project

# Create with custom columns
kanban board create sprint-1 --columns "To Do" "In Progress" "Review" "Done"

# JSON output
kanban board create my-project --json
```

### List Boards

```bash
kanban board list [options]

Options:
  --json   Output in JSON format
```

### Show Board Details

```bash
kanban board show <name> [options]

Options:
  --json   Output in JSON format
```

### Delete a Board

```bash
kanban board delete <name>
```

### Archive a Board

Moves the board to the archive directory with timestamp:

```bash
kanban board archive <name>
```

---

## Column Commands

### Add a Column

```bash
kanban column add <board> <name>
```

Example:
```bash
kanban column add my-project Review
```

### List Columns

```bash
kanban column list <board>
```

### Rename a Column

```bash
kanban column rename <board> <oldName> <newName>
```

Example:
```bash
kanban column rename my-project Backlog "To Do"
```

### Move a Column

```bash
kanban column move <board> <name> --position <number>

Options:
  -p, --position <number>   New position (0-indexed)
```

Example:
```bash
kanban column move my-project Done --position 0
```

### Delete a Column

```bash
kanban column delete <board> <name>
```

Note: Cannot delete the last column in a board.

---

## Card Commands

### Add a Card

```bash
kanban card add <board> <column> <title> [options]

Options:
  -c, --content <content>   Card description/content
  -t, --tags <tags...>      Tags for the card
```

Examples:
```bash
# Simple card
kanban card add my-project Backlog "Implement user login"

# With content and tags
kanban card add my-project Backlog "Add password reset" \
  --content "Users should be able to reset password via email" \
  --tags feature auth

# Multiple tags
kanban card add my-project Backlog "Fix timeout bug" \
  --tags bug urgent backend
```

### Show Card Details

```bash
kanban card show <board> <cardId>
```

### Edit a Card

```bash
kanban card edit <board> <cardId> [options]

Options:
  --title <title>       New title
  --content <content>   New content
  --tags <tags...>      Replace tags
```

Example:
```bash
kanban card edit my-project abc12345 \
  --title "Updated title" \
  --content "New description" \
  --tags feature priority
```

### Move a Card

```bash
kanban card move <board> <cardId> <column>
```

Example:
```bash
kanban card move my-project abc12345 "In Progress"
```

### Delete a Card

```bash
kanban card delete <board> <cardId>
```

### List Cards

```bash
kanban card list <board> [options]

Options:
  -c, --column <column>   Filter by column
  -t, --tag <tag>         Filter by tag
  --json                  Output in JSON format
```

Examples:
```bash
# List all cards
kanban card list my-project

# Filter by column
kanban card list my-project --column Backlog

# Filter by tag
kanban card list my-project --tag feature

# Combined with JSON output
kanban card list my-project --column Backlog --json
```

### Search Cards

```bash
kanban card search <board> <keyword>
```

Searches in both title and content (case-insensitive).

Example:
```bash
kanban card search my-project login
```

---

## Schema Commands

### Validate Board

```bash
kanban schema validate [board] [options]

Options:
  -a, --all   Validate all boards
  --json      Output in JSON format
```

Examples:
```bash
# Validate specific board
kanban schema validate my-project

# Validate all boards
kanban schema validate --all

# JSON output
kanban schema validate my-project --json
```

### Export Schema

```bash
kanban schema export [options]

Options:
  -f, --format <format>   Output format: json or typescript (default: json)
```

Examples:
```bash
# Export as JSON Schema
kanban schema export --format json

# Export as TypeScript interfaces
kanban schema export --format typescript
```

---

## Data Storage

### Directory Structure

```
~/.kanban/
├── boards/
│   └── <board-name>/
│       ├── .kanban.yaml      # Board metadata
│       ├── Backlog/
│       │   ├── abc12345.md
│       │   └── def67890.md
│       ├── In Progress/
│       │   └── ghi11111.md
│       └── Done/
│           └── jkl22222.md
└── archive/
    └── <board-name>-<timestamp>/
```

### Board Metadata Format (.kanban.yaml)

```yaml
version: "1.0"
name: my-project
created: 2026-03-17T10:00:00.000Z
columns:
  - name: Backlog
    order: 0
  - name: In Progress
    order: 1
  - name: Done
    order: 2
```

### Card File Format (.md)

```markdown
---
id: abc12345
title: Implement user login
created: 2026-03-17T10:30:00.000Z
updated: 2026-03-17T14:20:00.000Z
tags:
  - feature
  - auth
column: Backlog
---

## Description

Implement JWT-based user authentication.

## Tasks

- [ ] Design login form
- [ ] Implement backend API
- [ ] Add unit tests
```

---

## Common Workflows

### Starting a New Project

```bash
# Create project board
kanban board create my-app --columns "To Do" "Doing" "Done"

# Add initial tasks
kanban card add my-app "To Do" "Setup project structure" --tags setup
kanban card add my-app "To Do" "Implement core features" --tags feature
kanban card add my-app "To Do" "Write documentation" --tags docs
```

### Sprint Workflow

```bash
# Create sprint board
kanban board create sprint-1

# Add sprint tasks
kanban card add sprint-1 Backlog "S1-001: User auth" --tags sprint-1 feature
kanban card add sprint-1 Backlog "S1-002: Dashboard" --tags sprint-1 feature

# Start working
kanban card move sprint-1 <card-id> "In Progress"

# Complete task
kanban card move sprint-1 <card-id> Done

# Check progress
kanban card list sprint-1 --column Done --json | jq length
```

### Bug Tracking

```bash
# Create bug tracker
kanban board create bugs --columns "New" "Investigating" "Fixed" "Verified"

# Report bug
kanban card add bugs New "Login fails on mobile" \
  --content "Steps to reproduce: ..." \
  --tags bug mobile urgent

# Start investigation
kanban card move bugs <card-id> Investigating

# Mark fixed
kanban card move bugs <card-id> Fixed
```

### AI Agent Integration

```bash
# Get board state as JSON for AI processing
kanban board show my-project --json

# Get all cards for analysis
kanban card list my-project --json

# Search for related tasks
kanban card search my-project "authentication"

# Validate data integrity
kanban schema validate --all --json
```

---

## Error Handling

All commands return appropriate exit codes:
- `0`: Success
- `1`: General error (board not found, invalid input, etc.)
- `2`: Validation error

Error messages are written to stderr and include actionable information.

---

## Tips for AI Agents

1. **Always use `--json` flag** for programmatic parsing
2. **Card IDs are 8 characters** - use them for all card operations
3. **Validate after bulk changes** - use `schema validate --all`
4. **Archive instead of delete** - preserves history
5. **Use tags for categorization** - enables powerful filtering
6. **Leverage search** - quickly find related cards by keyword

---

## Version

Current version: 0.1.0

For updates and issues, visit the project repository.
