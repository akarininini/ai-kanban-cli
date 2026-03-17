## ADDED Requirements

### Requirement: Create a new column

The system SHALL allow adding a new column to an existing board.

#### Scenario: Add column to board
- **WHEN** user runs `kanban column add <board> <column-name>`
- **THEN** system creates a new column directory in the board
- **AND** system updates the board metadata with new column order

#### Scenario: Add column at specific position
- **WHEN** user runs `kanban column add <board> <column-name> --after "In Progress"`
- **THEN** system creates column and places it after the specified column

### Requirement: Rename a column

The system SHALL allow renaming an existing column.

#### Scenario: Rename column
- **WHEN** user runs `kanban column rename <board> <old-name> <new-name>`
- **THEN** system renames the column directory
- **AND** system updates all card references to the new column name

### Requirement: Reorder columns

The system SHALL allow changing the order of columns.

#### Scenario: Move column to new position
- **WHEN** user runs `kanban column move <board> <column-name> --position 2`
- **THEN** system updates column order in board metadata
- **AND** column appears at the new position when board is displayed

### Requirement: Delete a column

The system SHALL allow deleting a column from a board.

#### Scenario: Delete empty column
- **WHEN** user runs `kanban column delete <board> <column-name>`
- **THEN** system removes the column directory
- **AND** system updates board metadata

#### Scenario: Delete column with cards
- **WHEN** user tries to delete a column containing cards
- **THEN** system prompts for confirmation or asks to move cards first
- **AND** if `--force` flag is used, deletes column and all cards within

#### Scenario: Move cards before delete
- **WHEN** user runs `kanban column delete <board> <column-name> --move-to "Done"`
- **THEN** system moves all cards to the target column before deleting

### Requirement: List columns in a board

The system SHALL allow listing all columns in a board.

#### Scenario: List columns
- **WHEN** user runs `kanban column list <board>`
- **THEN** system displays all columns in order
- **AND** shows card count for each column
