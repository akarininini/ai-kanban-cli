---
name: kanban
description: |
  A file-based Kanban CLI tool for managing tasks and projects. Use when users want to: organize work into boards/columns/cards, track deadlines, export board images, or manage project tasks.

  Trigger for: kanban, task board, project tracking, sprint planning, task management, deadlines, overdue tasks, export board image, or organizing work items.
---

# AI Kanban CLI

File-based kanban tool. Data stored as Markdown in `~/.kanban/boards/`. Always use `--json` flag for AI-friendly output.

## CLI Location

```bash
node <skill-path>/scripts/kanban.bundle.cjs <command> [options] --json
```

## Quick Reference

### Boards
```bash
board create <name>                    # Create board
board create <name> --columns "A" "B"  # Custom columns
board list                             # List all
board show <name>                      # Show details
board delete <name>                    # Delete
```

### Columns
```bash
column add <board> <name>               # Add column
column rename <board> <old> <new>       # Rename
column move <board> <name> --pos <n>    # Move position
column delete <board> <name>            # Delete
```

### Cards
```bash
card add <board> <column> <title>       # Create card
card add <board> <column> <title> \
  --content "desc" --tags t1 t2 \
  --due 2024-03-15                      # With options
card show <board> <id>                  # Show details
card edit <board> <id> --title "..."    # Edit
card edit <board> <id> --due none       # Remove deadline
card move <board> <id> <column>         # Move card
card delete <board> <id>                # Delete
card list <board>                       # List cards
card list <board> --overdue             # Overdue only
card list <board> --due-soon --days 7   # Due soon
card search <board> <keyword>           # Search
```

### Image Export
```bash
# Export board image (use ./tmp/ for output)
board export <name> --image --output ./tmp/board.png

# Highlight cards, export overdue only
board export <name> --image --output ./tmp/board.png --highlight id1 id2
board export <name> --image --output ./tmp/overdue.png --overdue

# Export search results
card search <board> <keyword> --image --output ./tmp/search.png
```

### Storage
```
~/.kanban/boards/<name>/
├── .kanban.yaml
├── Column1/
│   └── card.md
└── Column2/
```

### Card Format
```markdown
---
id: abc123
title: Task name
tags: [feature, urgent]
dueDate: 2024-03-15
---
Description content...
```

## Environment

| Variable | Default |
|----------|---------|
| `KANBAN_HOME` | `~/.kanban` |

## Tips

- Always append `--json` for programmatic output
- Use `./tmp/<name>.png` for image exports
- Export images to share status updates
- Set deadlines with `--due YYYY-MM-DD`
