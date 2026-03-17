## 1. Type System Updates

- [ ] 1.1 Add `dueDate?: string` field to `CardFrontmatter` interface in `src/types/index.ts`
- [ ] 1.2 Add `dueDate?: string` field to `Card` interface in `src/types/index.ts`
- [ ] 1.3 Write tests for updated type definitions

## 2. Schema Validation Updates

- [ ] 2.1 Add `dueDate` field to Zod card frontmatter schema with ISO-8601 date validation
- [ ] 2.2 Write tests for `dueDate` validation (valid date, invalid date, optional field)
- [ ] 2.3 Write tests for `--due none` removal case

## 3. Card Add Command Enhancement

- [ ] 3.1 Write tests for `kanban card add <board> <column> <title> --due YYYY-MM-DD`
- [ ] 3.2 Implement `--due` option parsing in card add command
- [ ] 3.3 Write tests for card creation without deadline (backward compatibility)
- [ ] 3.4 Implement `dueDate` field population during card creation

## 4. Card Edit Command Enhancement

- [ ] 4.1 Write tests for `kanban card edit <board> <id> --due YYYY-MM-DD`
- [ ] 4.2 Implement `--due` option in card edit command
- [ ] 4.3 Write tests for `kanban card edit <board> <id> --due none` (deadline removal)
- [ ] 4.4 Implement deadline removal logic

## 5. Deadline Filtering Implementation

- [ ] 5.1 Create `src/utils/deadline.ts` utility module
- [ ] 5.2 Write tests for `isOverdue(card, today)` function
- [ ] 5.3 Implement `isOverdue(card, today)` function
- [ ] 5.4 Write tests for `isDueSoon(card, today, days)` function
- [ ] 5.5 Implement `isDueSoon(card, today, days)` function
- [ ] 5.6 Write tests for `sortByDeadline(cards)` function
- [ ] 5.7 Implement `sortByDeadline(cards)` function

## 6. Card List Command Enhancement

- [ ] 6.1 Write tests for `kanban card list <board> --overdue`
- [ ] 6.2 Implement `--overdue` filter option
- [ ] 6.3 Write tests for `kanban card list <board> --due-soon`
- [ ] 6.4 Implement `--due-soon` filter option (default 3 days)
- [ ] 6.5 Write tests for `kanban card list <board> --due-soon --days 7`
- [ ] 6.6 Implement `--days` option for custom range
- [ ] 6.7 Write tests for `kanban card list <board> --sort deadline`
- [ ] 6.8 Implement `--sort deadline` option

## 7. Deadline Summary Command

- [ ] 7.1 Write tests for `kanban card deadline <board>` command
- [ ] 7.2 Implement `deadline` subcommand in card commands
- [ ] 7.3 Write tests for `kanban card deadline <board> --json`
- [ ] 7.4 Implement JSON output for deadline summary
- [ ] 7.5 Write tests for deadline grouping logic (overdue, today, week, none)
- [ ] 7.6 Implement deadline grouping and display

## 8. Error Handling

- [ ] 8.1 Write tests for invalid date format error message
- [ ] 8.2 Implement date validation with clear error: "Invalid date format. Use YYYY-MM-DD"
- [ ] 8.3 **Verify**: All error cases have proper exit codes

## 9. Documentation Update

- [ ] 9.1 Update `skills/kanban/SKILL.md` with new `--due` option documentation
- [ ] 9.2 Add deadline filtering examples to SKILL.md
- [ ] 9.3 Add `kanban card deadline` command documentation to SKILL.md
- [ ] 9.4 Update card file format example with `dueDate` field

## 10. Final Verification

- [ ] 10.1 Run full test suite: `npm test`
- [ ] 10.2 Verify backward compatibility: existing cards work without changes
- [ ] 10.3 **Verify**: Coverage remains above 80%
