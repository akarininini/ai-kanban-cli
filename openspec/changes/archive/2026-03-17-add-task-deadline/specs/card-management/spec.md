## MODIFIED Requirements

### Requirement: Create a new card

The system SHALL allow creating a new card in a specified column.

#### Scenario: Create card with title only
- **WHEN** user runs `kanban card add <board> <column> "<title>"`
- **THEN** system creates a new markdown file in the column directory
- **AND** system generates a unique card ID
- **AND** system sets creation timestamp

#### Scenario: Create card with full details
- **WHEN** user runs `kanban card add <board> <column> "<title>" --description "..." --tags "bug,urgent"`
- **THEN** system creates card with all provided fields populated

#### Scenario: Create card with deadline
- **WHEN** user runs `kanban card add <board> <column> "<title>" --due 2024-03-15`
- **THEN** system creates card with `dueDate` field set to specified date

#### Scenario: Create card from stdin
- **WHEN** user pipes content to `kanban card add <board> <column> "<title>" --stdin`
- **THEN** system reads description from stdin

### Requirement: List cards in column or board

The system SHALL allow listing cards with filtering options.

#### Scenario: List all cards in board
- **WHEN** user runs `kanban card list <board>`
- **THEN** system displays all cards across all columns

#### Scenario: List cards in specific column
- **WHEN** user runs `kanban card list <board> --column "In Progress"`
- **THEN** system displays only cards in that column

#### Scenario: Filter cards by tag
- **WHEN** user runs `kanban card list <board> --tag "urgent"`
- **THEN** system displays only cards with the specified tag

#### Scenario: Filter overdue cards
- **WHEN** user runs `kanban card list <board> --overdue`
- **THEN** system displays only cards where `dueDate < today`

#### Scenario: Filter cards due soon
- **WHEN** user runs `kanban card list <board> --due-soon`
- **THEN** system displays only cards with deadline within 3 days

#### Scenario: Sort cards by deadline
- **WHEN** user runs `kanban card list <board> --sort deadline`
- **THEN** system displays cards sorted by `dueDate` (earliest first, no deadline last)
