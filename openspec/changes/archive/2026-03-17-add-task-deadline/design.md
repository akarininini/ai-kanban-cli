## Context

The kanban CLI currently stores cards as Markdown files with YAML frontmatter. Cards have `id`, `title`, `created`, `updated`, `tags`, and `column` fields. The system needs to add optional deadline tracking without breaking existing cards.

Current state:
- Cards stored in `~/.kanban/boards/<board>/<column>/<id>.md`
- Frontmatter parsed by gray-matter
- Zod schemas validate card structure

## Goals / Non-Goals

**Goals:**
- Add optional `dueDate` field to card frontmatter (ISO-8601 date format)
- Support setting deadline during card creation and editing
- Filter cards by deadline status (overdue, due soon)
- Maintain backward compatibility with existing cards (no dueDate = no deadline)

**Non-Goals:**
- No recurring deadlines or repeat tasks
- No deadline notifications/reminders (external concern)
- No calendar integration
- No time-of-day precision (date-only)

## Decisions

### D1: Date Format - ISO-8601 Date Only

**Decision**: Store `dueDate` as ISO-8601 date string (`YYYY-MM-DD`), not datetime.

**Rationale**:
- Simpler user input (`--due 2024-03-15` vs `--due "2024-03-15T23:59:59Z"`)
- Consistent with how humans think about deadlines
- Avoids timezone confusion

**Alternatives considered**:
- Full datetime: Rejected - adds complexity without clear benefit for task management
- Unix timestamp: Rejected - not human-readable in files

### D2: "Due Soon" Definition - 3 Days

**Decision**: Cards within 3 days of deadline are considered "due soon".

**Rationale**:
- Provides actionable window for prioritization
- Common convention in task management tools
- Can be made configurable in future if needed

### D3: CLI Option Naming - `--due`

**Decision**: Use `--due` for setting deadline, not `--deadline` or `--due-date`.

**Rationale**:
- Shorter, easier to type
- Clear semantic meaning
- Consistent with common CLI patterns

## Risks / Trade-offs

- **Invalid date handling** → Parse with Zod, show clear error message with expected format
- **Timezone edge cases** → Compare dates only, ignore time component
- **Existing cards without dueDate** → Optional field, undefined means no deadline (filter excludes these)
