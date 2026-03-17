---
name: kanban
description: |
  A file-based Kanban CLI tool for AI agents to manage tasks and projects. Use this skill when the user wants to:
  - Create and manage kanban boards for project tracking
  - Add, move, edit, or delete task cards
  - Organize work into columns (Backlog, In Progress, Done, etc.)
  - Track project progress with a simple file-based system
  - Search and filter tasks
  - Set and track task deadlines
  - Export boards as images for sharing and archiving
  - Export search results as images

  Trigger when users mention: kanban, task board, project board, cards, columns, backlog, sprint planning, task management, deadlines, due dates, overdue tasks, export board image, board screenshot, board/kanban search image, or want to organize/track work items.
---

# AI Kanban CLI

A file-based Kanban CLI tool designed for AI agents. All data is stored as Markdown files with YAML frontmatter - no database required.

## Key Features

- **AI-friendly**: Clean JSON output via `--json` flag
- **File-based**: All data in `~/.kanban/boards/` as Markdown files
- **Zero runtime dependencies**: Bundled as a single executable
- **Schema validation**: Built-in format validation
- **Deadline tracking**: Set due dates and filter by deadline status
- **Image export**: Export boards as PNG/JPEG images for sharing

## CLI Commands

The CLI is bundled at `scripts/kanban.bundle.cjs`. Run with: `node <skill-path>/scripts/kanban.bundle.cjs`

### Board Management

```bash
# Create a board (default columns: Backlog, In Progress, Done)
node kanban.bundle.cjs board create <name> --json

# Create with custom columns
node kanban.bundle.cjs board create <name> --columns "To Do" "Review" "Done" --json

# List all boards
node kanban.bundle.cjs board list --json

# Show board details
node kanban.bundle.cjs board show <name> --json

# Delete a board
node kanban.bundle.cjs board delete <name> --json

# Archive a board
node kanban.bundle.cjs board archive <name> --json

# Export board as image
node kanban.bundle.cjs board export <name> --image --json

# Export as JPEG with custom path
node kanban.bundle.cjs board export <name> --image --format jpeg --output ./board.jpg --json

# Export with card highlighting
node kanban.bundle.cjs board export <name> --image --highlight <card-id-1> <card-id-2> --json

# List generated images
node kanban.bundle.cjs board images --json

# Clean up old images
node kanban.bundle.cjs board images --cleanup --days 7 --json
```

### Column Management

```bash
# Add a column
node kanban.bundle.cjs column add <board> <name> --json

# Rename a column
node kanban.bundle.cjs column rename <board> <old> <new> --json

# Move column position
node kanban.bundle.cjs column move <board> <name> --position <n> --json

# Delete a column
node kanban.bundle.cjs column delete <board> <name> --json

# List columns
node kanban.bundle.cjs column list <board> --json
```

### Card Management

```bash
# Create a card
node kanban.bundle.cjs card add <board> <column> <title> --json

# Create with content and tags
node kanban.bundle.cjs card add <board> <column> <title> \
  --content "Description text" \
  --tags feature priority --json

# Create with deadline
node kanban.bundle.cjs card add <board> <column> <title> \
  --due 2024-03-15 --json

# Show card details
node kanban.bundle.cjs card show <board> <id> --json

# Edit a card
node kanban.bundle.cjs card edit <board> <id> \
  --title "New title" \
  --content "New content" \
  --tags new tags --json

# Set or update deadline
node kanban.bundle.cjs card edit <board> <id> --due 2024-03-20 --json

# Remove deadline
node kanban.bundle.cjs card edit <board> <id> --due none --json

# Move card to another column
node kanban.bundle.cjs card move <board> <id> <column> --json

# Delete a card
node kanban.bundle.cjs card delete <board> <id> --json

# List cards (optionally filter by column or tag)
node kanban.bundle.cjs card list <board> --json
node kanban.bundle.cjs card list <board> --column "In Progress" --json
node kanban.bundle.cjs card list <board> --tag feature --json

# List overdue cards
node kanban.bundle.cjs card list <board> --overdue --json

# List cards due soon (within 3 days by default)
node kanban.bundle.cjs card list <board> --due-soon --json

# List cards due within custom range
node kanban.bundle.cjs card list <board> --due-soon --days 7 --json

# Sort cards by deadline
node kanban.bundle.cjs card list <board> --sort deadline --json

# Search cards by keyword
node kanban.bundle.cjs card search <board> <keyword> --json

# Search and export results as image
node kanban.bundle.cjs card search <board> <keyword> --image --json

# Search with JPEG format
node kanban.bundle.cjs card search <board> <keyword> --image --format jpeg --json

# Search with custom output path
node kanban.bundle.cjs card search <board> <keyword> --image --output ./search.png --json

# Search and open image after generation
node kanban.bundle.cjs card search <board> <keyword> --image --open --json

# Show deadline summary
node kanban.bundle.cjs card deadline <board> --json
```

### Schema Validation

```bash
# Validate a specific board
node kanban.bundle.cjs schema validate <board> --json

# Validate all boards
node kanban.bundle.cjs schema validate --all --json

# Export JSON Schema
node kanban.bundle.cjs schema export --format json
```

## Storage Structure

```
~/.kanban/
├── boards/
│   └── my-project/
│       ├── .kanban.yaml          # Board metadata
│       ├── Backlog/
│       │   ├── abc123.md
│       │   └── def456.md
│       ├── In Progress/
│       │   └── ghi789.md
│       └── Done/
│           └── jkl012.md
└── images/                       # Generated board images
    ├── my-project-2024-03-17T10-30-00.png
    └── my-project-2024-03-17T14-20-00.jpg
```

## Card File Format

```markdown
---
id: abc123
title: Implement user login
created: 2024-01-15T10:30:00Z
updated: 2024-01-15T14:20:00Z
tags:
  - feature
  - auth
column: Backlog
dueDate: 2024-03-15
---

## Description

Implement JWT-based user login...

## Tasks

- [ ] Design login form
- [ ] Implement backend API
- [ ] Add unit tests
```

The `dueDate` field is optional and uses ISO-8601 date format (YYYY-MM-DD).

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `KANBAN_HOME` | Board storage directory | `~/.kanban` |

## Best Practices

1. **Always use `--json`** for programmatic parsing by AI agents
2. **Use meaningful tags** for filtering (e.g., `feature`, `bug`, `urgent`)
3. **Keep card titles concise** - use content field for details
4. **Regular validation** - run `schema validate --all` periodically
5. **Set deadlines** for time-sensitive tasks using `--due YYYY-MM-DD`
6. **Review overdue tasks** regularly with `card list --overdue`
7. **Export board images** for sharing status updates with team members
8. **Clean up old images** periodically with `board images --cleanup`

## Common Workflows

### Sprint Planning
```bash
# Create sprint board
node kanban.bundle.cjs board create sprint-1 --columns "To Do" "In Progress" "Review" "Done" --json

# Add tasks
node kanban.bundle.cjs card add sprint-1 "To Do" "S1-001: User auth" --tags sprint-1 feature --json
node kanban.bundle.cjs card add sprint-1 "To Do" "S1-002: Dashboard" --tags sprint-1 feature --json

# Progress tracking
node kanban.bundle.cjs card list sprint-1 --json
```

### Bug Tracking
```bash
# Create bug tracker
node kanban.bundle.cjs board create bugs --columns "New" "Investigating" "Fixed" "Verified" --json

# Report bug
node kanban.bundle.cjs card add bugs "New" "Login timeout after 5 min" --content "Users report session expires unexpectedly" --tags bug auth --json
```

### Deadline Tracking
```bash
# Add tasks with deadlines
node kanban.bundle.cjs card add my-project "In Progress" "Complete API integration" --due 2024-03-20 --json
node kanban.bundle.cjs card add my-project "Backlog" "Write documentation" --due 2024-03-25 --json

# Check deadline summary
node kanban.bundle.cjs card deadline my-project --json

# List overdue tasks
node kanban.bundle.cjs card list my-project --overdue --json

# List tasks due in next 7 days
node kanban.bundle.cjs card list my-project --due-soon --days 7 --json
```

### Image Export
```bash
# Export board as PNG image
node kanban.bundle.cjs board export my-project --image --json

# Export as JPEG with quality setting
node kanban.bundle.cjs board export my-project --image --format jpeg --quality 90 --json

# Export to custom path and open
node kanban.bundle.cjs board export my-project --image --output ./sprint-board.png --open --json

# Highlight specific cards (e.g., blocked items)
node kanban.bundle.cjs board export my-project --image --highlight abc123 def456 --json

# Export only overdue cards
node kanban.bundle.cjs board export my-project --image --overdue --json

# List all generated images
node kanban.bundle.cjs board images --json

# List images for specific board
node kanban.bundle.cjs board images --board my-project --json

# Clean up images older than 7 days
node kanban.bundle.cjs board images --cleanup --days 7 --json
```

### Search Image Export
```bash
# Export search results as image (shows board with matched cards highlighted)
node kanban.bundle.cjs card search my-project "login" --image --json

# Export search results as JPEG
node kanban.bundle.cjs card search my-project "bug" --image --format jpeg --json

# Export search results to custom path
node kanban.bundle.cjs card search my-project "urgent" --image --output ./urgent-tasks.png --json

# Export and open image
node kanban.bundle.cjs card search my-project "deadline" --image --open --json
```
