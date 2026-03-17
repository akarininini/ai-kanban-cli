## ADDED Requirements

### Requirement: Create a new kanban board

The system SHALL allow creating a new kanban board with a specified name.

#### Scenario: Create board with valid name
- **WHEN** user runs `kanban board create <name>`
- **THEN** system creates a new board directory with default columns (Backlog, In Progress, Done)
- **AND** system creates a `.kanban.yaml` metadata file in the board root

#### Scenario: Create board with custom columns
- **WHEN** user runs `kanban board create <name> --columns "To Do,Doing,Done"`
- **THEN** system creates board with specified columns instead of defaults

#### Scenario: Create board with duplicate name
- **WHEN** user tries to create a board with an existing name
- **THEN** system displays an error message and does not overwrite existing board

### Requirement: List all kanban boards

The system SHALL allow listing all existing kanban boards.

#### Scenario: List boards in default directory
- **WHEN** user runs `kanban board list`
- **THEN** system displays all boards in the default storage directory
- **AND** each board shows name and card count summary

#### Scenario: List boards in JSON format
- **WHEN** user runs `kanban board list --json`
- **THEN** system outputs a JSON array of board objects

### Requirement: Display board details

The system SHALL allow viewing detailed information about a specific board.

#### Scenario: Show board overview
- **WHEN** user runs `kanban board show <name>`
- **THEN** system displays board name, columns, and card count per column

#### Scenario: Show board with card preview
- **WHEN** user runs `kanban board show <name> --verbose`
- **THEN** system displays board info plus first 3 cards in each column

### Requirement: Delete a kanban board

The system SHALL allow deleting an existing kanban board.

#### Scenario: Delete board with confirmation
- **WHEN** user runs `kanban board delete <name>`
- **THEN** system prompts for confirmation
- **AND** upon confirmation, removes the board directory

#### Scenario: Force delete without confirmation
- **WHEN** user runs `kanban board delete <name> --force`
- **THEN** system removes the board directory without prompting

### Requirement: Archive a kanban board

The system SHALL allow archiving a board instead of deleting it.

#### Scenario: Archive board
- **WHEN** user runs `kanban board archive <name>`
- **THEN** system moves the board to an archive directory
- **AND** the board no longer appears in normal list

#### Scenario: List archived boards
- **WHEN** user runs `kanban board list --archived`
- **THEN** system displays only archived boards
