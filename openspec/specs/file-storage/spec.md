## ADDED Requirements

### Requirement: Define board directory structure

The system SHALL store all kanban data in a standardized directory structure.

#### Scenario: Board directory layout
- **WHEN** a board is created
- **THEN** the following structure SHALL be created:
  ```
  boards/
  └── <board-name>/
      ├── .kanban.yaml      # Board metadata
      ├── Backlog/
      │   └── <card-id>.md
      ├── In Progress/
      │   └── <card-id>.md
      └── Done/
          └── <card-id>.md
  ```

### Requirement: Define board metadata format

The system SHALL maintain board-level metadata in YAML format.

#### Scenario: Board metadata content
- **WHEN** a board is created
- **THEN** the `.kanban.yaml` file SHALL contain:
  ```yaml
  version: "1.0"
  name: "<board-name>"
  created: "<ISO-8601-timestamp>"
  columns:
    - name: "Backlog"
      order: 0
    - name: "In Progress"
      order: 1
    - name: "Done"
      order: 2
  ```

### Requirement: Define card file format

The system SHALL store each card as a markdown file with frontmatter.

#### Scenario: Card file structure
- **WHEN** a card is created
- **THEN** the card file SHALL have the following format:
  ```markdown
  ---
  id: <uuid>
  title: "<card-title>"
  created: "<ISO-8601-timestamp>"
  updated: "<ISO-8601-timestamp>"
  tags:
    - tag1
    - tag2
  column: "<column-name>"
  ---

  <card description in markdown>
  ```

### Requirement: Generate unique card IDs

The system SHALL generate unique identifiers for each card.

#### Scenario: ID format
- **WHEN** a card is created
- **THEN** the system SHALL generate a unique ID
- **AND** the ID SHALL be a short alphanumeric string (8 characters)
- **AND** the ID SHALL be case-insensitive

### Requirement: Handle special characters in names

The system SHALL safely handle special characters in board and column names.

#### Scenario: Sanitize directory names
- **WHEN** a board or column name contains special characters
- **THEN** the directory name SHALL be sanitized (spaces to hyphens, remove invalid chars)
- **AND** the original name SHALL be preserved in metadata

### Requirement: Support configurable storage location

The system SHALL allow customizing where boards are stored.

#### Scenario: Custom storage path
- **WHEN** user sets `KANBAN_HOME` environment variable
- **THEN** system stores all boards in that directory

#### Scenario: Default storage path
- **WHEN** no custom path is set
- **THEN** system uses `~/.kanban/boards/` as default

### Requirement: Preserve file timestamps

The system SHALL maintain accurate timestamps for cards.

#### Scenario: Update timestamp on edit
- **WHEN** a card is modified
- **THEN** the `updated` field in frontmatter SHALL be updated to current time
