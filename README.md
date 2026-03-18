# AI Kanban CLI

A file-based Kanban CLI tool designed for AI agents. Store everything as Markdown files - no database required.

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com)
[![Node Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

## Features

- 🤖 **AI-friendly**: Clean command structure with JSON output
- 📁 **File-based**: All data stored as Markdown for easy version control
- 🎨 **Auto-coloring**: Columns automatically get distinct colors
- 🖼️ **Image Export**: Export boards as high-quality PNG images
- ✅ **Schema Validation**: Built-in format validation

## Tech Stack

| Category | Technology |
|----------|-----------|
| Language | TypeScript 5.x |
| Runtime | Node.js 18+ |
| CLI Framework | [Commander.js](https://www.npmjs.com/package/commander) |
| Schema Validation | [Zod](https://www.npmjs.com/package/zod) |
| Canvas Rendering | [CanvasKit WASM](https://www.npmjs.com/package/canvaskit-wasm) |

## Installation

```bash
npm install -g ai-kanban
```

## Quick Start

```bash
# Create a board
kanban board create my-project

# Add a card
kanban card add my-project Backlog "Implement user login"

# View board
kanban board show my-project

# Move card
kanban card move my-project <card-id> "In Progress"
```

## Usage with AI

This tool is designed for AI assistants like Claude. You can manage your kanban boards through natural conversation:

### Example Conversations

**Create a project board:**
```
You: Create a kanban board called "website-redesign" with columns: Backlog, Design, Development, Testing, Done
AI: I'll create that board for you with those columns...
```

**Add tasks:**
```
You: Add these tasks to the website-redesign board:
- Design new homepage mockup
- Implement responsive navigation
- Set up CI/CD pipeline
AI: Adding those tasks to the Backlog column...
```

**Track progress:**
```
You: Move "Design new homepage mockup" to Done
AI: Moving the card to the Done column...
```

**Get status:**
```
You: Show me the website-redesign board
AI: Here's your current board... [displays board]
```

**Export as image:**
```
You: Export the website-redesign board as an image
AI: I'll export the board as a PNG image...
```

### Tips for AI Interaction

- **Be specific with names** - Use exact board and column names
- **Batch operations** - Ask to do multiple things at once
- **Natural language** - Just describe what you want in plain English
- **Image exports** - Ask to "export as image" to get a visual board snapshot

### Board Management

```bash
kanban board create <name>           # Create board
kanban board list                    # List all boards
kanban board show <name>             # Show board details
kanban board delete <name>           # Delete board
kanban board archive <name>          # Archive board
```

### Column Management

```bash
kanban column add <board> <name>               # Add column
kanban column list <board>                   # List columns
kanban column rename <board> <old> <new>      # Rename column
kanban column move <board> <name> --pos <n>   # Move column
kanban column delete <board> <name>           # Delete column
```

### Card Management

```bash
kanban card add <board> <column> <title>             # Create card
kanban card add <board> <column> <title> \
  --content "Description" \
  --tags feature urgent \
  --due 2024-03-15                                 # With options
kanban card show <board> <id>                        # Show card
kanban card edit <board> <id> --title "New title"     # Edit card
kanban card edit <board> <id> --due none              # Remove deadline
kanban card move <board> <id> <column>                # Move card
kanban card delete <board> <id>                       # Delete card
kanban card list <board>                              # List cards
kanban card list <board> --overdue                    # List overdue
kanban card list <board> --due-soon --days 7          # Due within 7 days
kanban card search <board> <keyword>                  # Search cards
```

### Image Export

```bash
# Export board as PNG (maximum quality)
kanban board export <name> --image --output ./board.png

# Highlight specific cards
kanban board export <name> --image --output ./board.png --highlight id1 id2

# Export only overdue cards
kanban board export <name> --image --output ./overdue.png --overdue

# Export search results
kanban card search <board> <keyword> --image --output ./search.png
```

**Color Assignment**: Column colors are automatically assigned based on position, not names. Each column gets a unique color from a curated 12-color palette.

**Image Quality**: All images are exported at maximum quality (PNG format, 2x scale / 144 DPI) for crisp display on all screens.

### Schema Validation

```bash
kanban schema validate <board>       # Validate board format
kanban schema validate --all         # Validate all boards
kanban schema export --format json   # Export JSON Schema
```

## Storage Structure

```
~/.kanban/boards/
└── my-project/
    ├── .kanban.yaml          # Board metadata
    ├── Backlog/
    │   ├── abc123.md
    │   └── def456.md
    ├── In Progress/
    │   └── ghi789.md
    └── Done/
        └── jkl012.md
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

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `KANBAN_HOME` | Board storage directory | `~/.kanban` |

## Development

```bash
# Install dependencies
npm install

# Build
npm run build

# Run tests
npm test

# Build skill bundle
npm run build:skill
```

## License

[MIT](LICENSE)

---

[README.zh-CN](README.zh-CN) 中文文档
