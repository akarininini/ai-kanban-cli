## ADDED Requirements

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

#### Scenario: Create card from stdin
- **WHEN** user pipes content to `kanban card add <board> <column> "<title>" --stdin`
- **THEN** system reads description from stdin

#### Scenario: Create card with deadline
- **WHEN** user runs `kanban card add <board> <column> "<title>" --due 2024-03-15`
- **THEN** system creates card with `dueDate` field set to specified date

### Requirement: Read card details

The system SHALL allow viewing a specific card's content.

#### Scenario: Show card content
- **WHEN** user runs `kanban card show <board> <card-id>`
- **THEN** system displays card title, description, metadata, and history

#### Scenario: Show card in JSON format
- **WHEN** user runs `kanban card show <board> <card-id> --json`
- **THEN** system outputs card data as structured JSON

### Requirement: Update card content

The system SHALL allow modifying an existing card.

#### Scenario: Update card title
- **WHEN** user runs `kanban card edit <board> <card-id> --title "New Title"`
- **THEN** system updates the card title

#### Scenario: Update card description
- **WHEN** user runs `kanban card edit <board> <card-id> --description "New description"`
- **THEN** system updates the card description

#### Scenario: Add tags to card
- **WHEN** user runs `kanban card edit <board> <card-id> --add-tags "feature,backend"`
- **THEN** system adds new tags without removing existing ones

### Requirement: Move card between columns

The system SHALL allow moving a card to a different column.

#### Scenario: Move card to another column
- **WHEN** user runs `kanban card move <board> <card-id> <target-column>`
- **THEN** system moves the card file to the target column directory
- **AND** system updates the card's column metadata

#### Scenario: Move multiple cards
- **WHEN** user runs `kanban card move <board> <card-id-1> <card-id-2> <target-column>`
- **THEN** system moves all specified cards to the target column

### Requirement: Delete a card

The system SHALL allow deleting a card.

#### Scenario: Delete card
- **WHEN** user runs `kanban card delete <board> <card-id>`
- **THEN** system prompts for confirmation
- **AND** upon confirmation, removes the card file

#### Scenario: Force delete without confirmation
- **WHEN** user runs `kanban card delete <board> <card-id> --force`
- **THEN** system removes the card immediately without prompting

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

### Requirement: Search cards

The system SHALL allow searching cards by content.

#### Scenario: Search by keyword
- **WHEN** user runs `kanban card search <board> "<keyword>"`
- **THEN** system displays cards matching the keyword in title or description
