# Basic Kanban Workflow

This example demonstrates a simple workflow for managing tasks with AI Kanban CLI.

## Creating a New Board

```bash
# Create a board for your project
kanban board create my-project

# Create a board with custom columns
kanban board create bug-tracker --columns "New" "Investigating" "Fixed" "Verified"
```

## Adding Cards

```bash
# Add a simple card
kanban card add my-project Backlog "Implement user authentication"

# Add a card with content and tags
kanban card add my-project Backlog "Add password reset" \
  --content "Users should be able to reset their password via email" \
  --tags feature auth

# Add a card with multiple tags
kanban card add my-project Backlog "Fix login timeout" \
  --tags bug urgent
```

## Moving Cards

```bash
# Move card to In Progress
kanban card move my-project <card-id> "In Progress"

# Move card to Done
kanban card move my-project <card-id> Done
```

## Viewing and Searching

```bash
# List all cards in a board
kanban card list my-project

# List cards in specific column
kanban card list my-project --column Backlog

# List cards with specific tag
kanban card list my-project --tag feature

# Search cards by keyword
kanban card search my-project authentication
```

## Board Management

```bash
# List all boards
kanban board list

# Show board details
kanban board show my-project

# Archive a board (moves to archive folder)
kanban board archive my-project

# Delete a board permanently
kanban board delete my-project
```

## JSON Output

All commands support `--json` flag for machine-readable output:

```bash
# Get board list as JSON
kanban board list --json

# Get card details as JSON
kanban card show my-project <card-id> --json

# Validate board and get JSON result
kanban schema validate my-project --json
```

## Image Export

Export boards as images for sharing and archiving:

```bash
# Export board as PNG image
kanban board export my-project --image

# Export as JPEG with custom quality
kanban board export my-project --image --format jpeg --quality 90

# Export to custom path
kanban board export my-project --image --output ./my-sprint-board.png

# Highlight specific cards
kanban board export my-project --image --highlight abc123 def456

# Show only overdue cards
kanban board export my-project --image --overdue

# Open image after generation
kanban board export my-project --image --open
```

### Managing Generated Images

```bash
# List all generated images
kanban board images

# List images for specific board
kanban board images --board my-project

# Clean up images older than 7 days
kanban board images --cleanup --days 7
```

## Example: Sprint Planning

```bash
# Create sprint board
kanban board create sprint-1 --columns "To Do" "In Progress" "Review" "Done"

# Add sprint tasks
kanban card add sprint-1 "To Do" "S1-001: User login" --tags sprint-1 feature
kanban card add sprint-1 "To Do" "S1-002: Dashboard redesign" --tags sprint-1 feature
kanban card add sprint-1 "To Do" "S1-003: API rate limiting" --tags sprint-1 backend

# Start working on a task
kanban card move sprint-1 <card-id> "In Progress"

# Mark ready for review
kanban card move sprint-1 <card-id> Review

# Complete task
kanban card move sprint-1 <card-id> Done

# Review sprint status
kanban card list sprint-1 --json | jq 'group_by(.column) | map({column: .[0].column, count: length})'
```
