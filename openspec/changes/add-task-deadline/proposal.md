## Why

Tasks often have time constraints. Currently, the kanban CLI lacks deadline tracking, making it difficult to prioritize work based on urgency. Users need the ability to set deadlines on cards and query tasks that are approaching or past their due dates.

## What Changes

- Add `dueDate` optional field to card frontmatter
- Extend `card add` command with `--due` option
- Extend `card edit` command with `--due` option
- Add `card list` filtering by deadline status (`--overdue`, `--due-soon`)
- Add new `card deadline` command to list deadline-aware task summaries
- Update SKILL.md documentation with new deadline commands

## Capabilities

### New Capabilities

- `deadline-management`: New capability for deadline-related operations including setting, querying, and filtering by due dates

### Modified Capabilities

- `card-management`: Add deadline field support and deadline-based filtering requirements
- `cli-interface`: Add deadline-related CLI options and commands

## Impact

- **Types**: `CardFrontmatter` and `Card` interfaces will add optional `dueDate` field
- **Schemas**: Zod schemas for card frontmatter will include `dueDate` validation
- **Commands**: `card add`, `card edit`, `card list` will accept new deadline options
- **SKILL.md**: Documentation update for new commands
