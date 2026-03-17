## 1. Type System Updates

- [x] 1.1 Add `dueDate?: string` field to `CardFrontmatter` interface in `src/types/index.ts`
- [x] 1.2 Add `dueDate?: string` field to `Card` interface in `src/types/index.ts`
- [x] 1.3 Write tests for updated type definitions

## 2. Schema Validation Updates

- [x] 2.1 Add `dueDate` field to Zod card frontmatter schema with ISO-8601 date validation
- [x] 2.2 Write tests for `dueDate` validation (valid date, invalid date, optional field)
- [x] 2.3 Write tests for `--due none` removal case

## 3. Card Add Command Enhancement

- [x] 3.1 Write tests for `kanban card add <board> <column> <title> --due YYYY-MM-DD`
- [x] 3.2 Implement `--due` option parsing in card add command
- [x] 3.3 Write tests for card creation without deadline (backward compatibility)
- [x] 3.4 Implement `dueDate` field population during card creation

## 4. Card Edit Command Enhancement

- [x] 4.1 Write tests for `kanban card edit <board> <id> --due YYYY-MM-DD`
- [x] 4.2 Implement `--due` option in card edit command
- [x] 4.3 Write tests for `kanban card edit <board> <id> --due none` (deadline removal)
- [x] 4.4 Implement deadline removal logic

## 5. Deadline Filtering Implementation

- [x] 5.1 Create `src/utils/deadline.ts` utility module
- [x] 5.2 Write tests for `isOverdue(card, today)` function
- [x] 5.3 Implement `isOverdue(card, today)` function
- [x] 5.4 Write tests for `isDueSoon(card, today, days)` function
- [x] 5.5 Implement `isDueSoon(card, today, days)` function
- [x] 5.6 Write tests for `sortByDeadline(cards)` function
- [x] 5.7 Implement `sortByDeadline(cards)` function

## 6. Card List Command Enhancement

- [x] 6.1 Write tests for `kanban card list <board> --overdue`
- [x] 6.2 Implement `--overdue` filter option
- [x] 6.3 Write tests for `kanban card list <board> --due-soon`
- [x] 6.4 Implement `--due-soon` filter option (default 3 days)
- [x] 6.5 Write tests for `kanban card list <board> --due-soon --days 7`
- [x] 6.6 Implement `--days` option for custom range
- [x] 6.7 Write tests for `kanban card list <board> --sort deadline`
- [x] 6.8 Implement `--sort deadline` option

## 7. Deadline Summary Command

- [x] 7.1 Write tests for `kanban card deadline <board>` command
- [x] 7.2 Implement `deadline` subcommand in card commands
- [x] 7.3 Write tests for `kanban card deadline <board> --json`
- [x] 7.4 Implement JSON output for deadline summary
- [x] 7.5 Write tests for deadline grouping logic (overdue, today, week, none)
- [x] 7.6 Implement deadline grouping and display

## 8. Error Handling

- [x] 8.1 Write tests for invalid date format error message
- [x] 8.2 Implement date validation with clear error: "Invalid date format. Use YYYY-MM-DD"
- [x] 8.3 **Verify**: All error cases have proper exit codes

## 9. Documentation Update

- [x] 9.1 Update `skills/kanban/SKILL.md` with new `--due` option documentation
- [x] 9.2 Add deadline filtering examples to SKILL.md
- [x] 9.3 Add `kanban card deadline` command documentation to SKILL.md
- [x] 9.4 Update card file format example with `dueDate` field

## 10. Final Verification

- [x] 10.1 Run full test suite: `npm test`
- [x] 10.2 Verify backward compatibility: existing cards work without changes
- [x] 10.3 **Verify**: Coverage remains above 80%
