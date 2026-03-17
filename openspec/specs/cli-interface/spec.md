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
