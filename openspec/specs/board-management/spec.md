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

### Requirement: Render board to canvas

The system SHALL provide functionality to render a board to a canvas for image generation.

#### Scenario: Render board with all columns
- **WHEN** render function is called with a board
- **THEN** system creates canvas with all columns visible
- **AND** each column has header with column name and card count

#### Scenario: Render cards in columns
- **WHEN** render function processes a column
- **THEN** system renders each card with:
  - Card title (truncated if too long)
  - Card ID in corner
  - Visual indicator for overdue cards (red border)

#### Scenario: Render with card limit
- **WHEN** render function is called with `maxCards` option
- **THEN** system renders at most specified cards per column
- **AND** displays "+N more" indicator if cards exceed limit

### Requirement: Support card highlighting

The system SHALL support visual highlighting of specific cards.

#### Scenario: Highlight specified cards
- **WHEN** render function is called with `highlight` option containing card IDs
- **THEN** specified cards have highlighted background color
- **AND** other cards use default styling

#### Scenario: Highlight overdue cards
- **WHEN** render function is called with `highlightOverdue: true`
- **THEN** cards past their deadline have red accent styling
- **AND** overdue indicator is visible

### Requirement: Generate image from canvas

The system SHALL convert rendered canvas to image file.

#### Scenario: Generate PNG image
- **WHEN** image generation is requested with PNG format
- **THEN** system creates lossless PNG file
- **AND** image dimensions match board content

#### Scenario: Generate JPEG image
- **WHEN** image generation is requested with JPEG format
- **THEN** system creates JPEG file with specified quality
- **AND** file size is typically smaller than PNG

#### Scenario: Handle generation errors
- **WHEN** image generation fails (e.g., disk full)
- **THEN** system displays error message
- **AND** returns non-zero exit code
