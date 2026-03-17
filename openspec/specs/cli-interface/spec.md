## ADDED Requirements

### Requirement: Provide consistent command structure

The system SHALL use a consistent `<noun> <verb>` command pattern.

#### Scenario: Command pattern
- **WHEN** user interacts with the CLI
- **THEN** commands follow the pattern `kanban <noun> <verb> [options] [args]`
- **AND** nouns include: `board`, `column`, `card`, `schema`
- **AND** verbs include: `create/add`, `list`, `show`, `edit`, `delete`, `move`

### Requirement: Support global options

The system SHALL provide consistent global options across all commands.

#### Scenario: JSON output option
- **WHEN** user adds `--json` flag to any list/show command
- **THEN** system outputs structured JSON instead of formatted text

#### Scenario: Help option
- **WHEN** user runs `kanban --help` or `kanban <command> --help`
- **THEN** system displays relevant help information

#### Scenario: Version option
- **WHEN** user runs `kanban --version`
- **THEN** system displays the CLI version

### Requirement: Provide meaningful error messages

The system SHALL output clear, actionable error messages.

#### Scenario: Board not found
- **WHEN** user references a non-existent board
- **THEN** system displays "Board '<name>' not found" with suggestion to list boards

#### Scenario: Invalid command
- **WHEN** user provides an invalid command
- **THEN** system displays error and shows similar valid commands

### Requirement: Support exit codes

The system SHALL use standard exit codes for scripting.

#### Scenario: Success exit code
- **WHEN** a command completes successfully
- **THEN** system exits with code 0

#### Scenario: Error exit code
- **WHEN** a command fails
- **THEN** system exits with code 1

#### Scenario: Validation error exit code
- **WHEN** schema validation fails
- **THEN** system exits with code 2

### Requirement: Support interactive mode

The system SHALL provide an interactive mode for guided operations.

#### Scenario: Interactive card creation
- **WHEN** user runs `kanban card add --interactive`
- **THEN** system prompts for title, description, tags, and column

### Requirement: Support batch operations

The system SHALL allow operations on multiple items.

#### Scenario: Bulk card creation from file
- **WHEN** user runs `kanban card import <board> --file cards.json`
- **THEN** system creates multiple cards from the JSON file

#### Scenario: Export all cards
- **WHEN** user runs `kanban card export <board> --file cards.json`
- **THEN** system exports all cards to a JSON file

### Requirement: Provide shell completion

The system SHALL support shell completion for bash, zsh, and fish.

#### Scenario: Generate completion script
- **WHEN** user runs `kanban completion <shell>`
- **THEN** system outputs completion script for the specified shell

### Requirement: Support verbose output

The system SHALL provide verbose mode for debugging.

#### Scenario: Verbose mode
- **WHEN** user adds `--verbose` or `-v` flag
- **THEN** system outputs additional details about operations

### Requirement: Support deadline options in card commands

The system SHALL provide deadline-related options for card operations.

#### Scenario: Add card with due date
- **WHEN** user runs `kanban card add <board> <column> <title> --due YYYY-MM-DD`
- **THEN** system creates card with specified deadline

#### Scenario: Edit card deadline
- **WHEN** user runs `kanban card edit <board> <id> --due YYYY-MM-DD`
- **THEN** system updates card's deadline

#### Scenario: Remove card deadline
- **WHEN** user runs `kanban card edit <board> <id> --due none`
- **THEN** system removes deadline from card

### Requirement: Support deadline filtering in list command

The system SHALL provide deadline-based filtering for card list command.

#### Scenario: List overdue cards
- **WHEN** user runs `kanban card list <board> --overdue`
- **THEN** system shows only cards past their deadline

#### Scenario: List cards due soon
- **WHEN** user runs `kanban card list <board> --due-soon`
- **THEN** system shows cards due within default 3 days

#### Scenario: List cards due within custom range
- **WHEN** user runs `kanban card list <board> --due-soon --days 7`
- **THEN** system shows cards due within specified number of days

### Requirement: Provide deadline summary command

The system SHALL provide a dedicated deadline summary command.

#### Scenario: Show deadline overview
- **WHEN** user runs `kanban card deadline <board>`
- **THEN** system displays grouped summary of cards by deadline status

#### Scenario: Deadline summary output format
- **WHEN** deadline summary is displayed
- **THEN** groups include: Overdue, Due Today, Due This Week, No Deadline
- **AND** each group shows card count and list of cards

### Requirement: Support image export options in board command

The system SHALL provide image export options for board operations.

#### Scenario: Export board with image flag
- **WHEN** user runs `kanban board export <board> --image`
- **THEN** system generates and saves board image
- **AND** outputs the image file path

#### Scenario: Export with format option
- **WHEN** user runs `kanban board export <board> --image --format <png|jpeg>`
- **THEN** system generates image in specified format

#### Scenario: Export with output path option
- **WHEN** user runs `kanban board export <board> --image --output ./my-board.png`
- **THEN** system saves image to specified path
- **AND** creates parent directories if needed

#### Scenario: Export with open option
- **WHEN** user runs `kanban board export <board> --image --open`
- **THEN** system generates image and opens it with system default viewer

### Requirement: Support image management command

The system SHALL provide a command to manage generated images.

#### Scenario: List generated images
- **WHEN** user runs `kanban board images`
- **THEN** system displays table of generated images with:
  - Filename
  - Board name
  - Creation timestamp
  - File size

#### Scenario: List images for specific board
- **WHEN** user runs `kanban board images --board <name>`
- **THEN** system displays only images for specified board

#### Scenario: Cleanup images command
- **WHEN** user runs `kanban board images --cleanup`
- **THEN** system removes images older than retention period
- **AND** displays summary of removed files
