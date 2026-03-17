# Deadline Management

This capability provides deadline tracking and filtering for kanban cards.

## Requirements

### Requirement: Set card deadline during creation

The system SHALL allow setting a deadline when creating a new card.

#### Scenario: Create card with deadline
- **WHEN** user runs `kanban card add <board> <column> "<title>" --due 2024-03-15`
- **THEN** system creates card with `dueDate: "2024-03-15"` in frontmatter

#### Scenario: Create card without deadline
- **WHEN** user creates card without `--due` option
- **THEN** system creates card without `dueDate` field

### Requirement: Update card deadline

The system SHALL allow modifying the deadline of an existing card.

#### Scenario: Set deadline on existing card
- **WHEN** user runs `kanban card edit <board> <id> --due 2024-03-20`
- **THEN** system updates card's `dueDate` field

#### Scenario: Remove deadline from card
- **WHEN** user runs `kanban card edit <board> <id> --due none`
- **THEN** system removes `dueDate` field from card

#### Scenario: Invalid date format
- **WHEN** user provides invalid date format `--due tomorrow`
- **THEN** system displays error: "Invalid date format. Use YYYY-MM-DD"

### Requirement: List overdue cards

The system SHALL allow listing cards that have passed their deadline.

#### Scenario: List all overdue cards
- **WHEN** user runs `kanban card list <board> --overdue`
- **THEN** system displays cards where `dueDate < today`

#### Scenario: List overdue cards in JSON
- **WHEN** user runs `kanban card list <board> --overdue --json`
- **THEN** system outputs JSON array of overdue cards

### Requirement: List cards due soon

The system SHALL allow listing cards approaching their deadline.

#### Scenario: List cards due within 3 days
- **WHEN** user runs `kanban card list <board> --due-soon`
- **THEN** system displays cards where `today <= dueDate <= today + 3 days`

#### Scenario: List cards due within custom range
- **WHEN** user runs `kanban card list <board> --due-soon --days 7`
- **THEN** system displays cards where `today <= dueDate <= today + 7 days`

### Requirement: Deadline summary command

The system SHALL provide a summary of deadline status.

#### Scenario: Show deadline summary
- **WHEN** user runs `kanban card deadline <board>`
- **THEN** system displays summary grouped by: overdue, due today, due this week, no deadline

#### Scenario: Deadline summary in JSON
- **WHEN** user runs `kanban card deadline <board> --json`
- **THEN** system outputs structured JSON with grouped cards
