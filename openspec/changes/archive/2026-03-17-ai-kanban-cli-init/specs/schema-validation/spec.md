## ADDED Requirements

### Requirement: Validate board structure

The system SHALL provide a command to validate board file structure.

#### Scenario: Validate single board
- **WHEN** user runs `kanban schema validate <board>`
- **THEN** system checks the board directory structure
- **AND** system verifies `.kanban.yaml` format
- **AND** system reports any structural issues

#### Scenario: Validate all boards
- **WHEN** user runs `kanban schema validate --all`
- **THEN** system validates all boards in storage directory
- **AND** system outputs a summary of validation results

### Requirement: Validate card file format

The system SHALL validate individual card files against the schema.

#### Scenario: Valid card file
- **WHEN** a card file matches the expected format
- **THEN** validation passes silently or with success message

#### Scenario: Invalid card file
- **WHEN** a card file has invalid frontmatter
- **THEN** system reports specific validation errors
- **AND** system includes file path and field name in error message

### Requirement: Output validation results in JSON

The system SHALL support JSON output for validation results.

#### Scenario: JSON validation output
- **WHEN** user runs `kanban schema validate <board> --json`
- **THEN** system outputs structured JSON with validation results
- **AND** JSON includes `valid` boolean and `errors` array

### Requirement: Fix common validation issues

The system SHALL provide auto-fix capability for common issues.

#### Scenario: Auto-fix missing fields
- **WHEN** user runs `kanban schema validate <board> --fix`
- **THEN** system attempts to fix common issues automatically
- **AND** system reports what was fixed

### Requirement: Export schema definition

The system SHALL provide the schema definition for external use.

#### Scenario: Export JSON schema
- **WHEN** user runs `kanban schema export --format json`
- **THEN** system outputs the JSON Schema for card and board files

#### Scenario: Export TypeScript types
- **WHEN** user runs `kanban schema export --format typescript`
- **THEN** system outputs TypeScript interface definitions

### Requirement: Integrate validation with other commands

The system SHALL validate data integrity during operations.

#### Scenario: Validate before critical operations
- **WHEN** user performs operations that modify board structure
- **THEN** system validates affected files before proceeding
- **AND** system aborts operation if validation fails (unless --force)
