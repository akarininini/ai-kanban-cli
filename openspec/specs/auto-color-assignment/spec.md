## ADDED Requirements

### Requirement: Automatic color assignment for columns

The system SHALL automatically assign distinct colors to columns that are independent of column names.

#### Scenario: Default columns receive distinct colors
- **WHEN** a board is created with default columns (Todo, In Progress, Done)
- **THEN** each column receives a unique, visually distinct color
- **AND** colors remain consistent even if column names are changed

#### Scenario: Custom column names receive distinct colors
- **WHEN** a user creates custom columns with unique names
- **THEN** each column receives a unique, visually distinct color
- **AND** colors are assigned based on column position/index, not name

#### Scenario: Multiple columns with same name receive different colors
- **WHEN** a user creates multiple columns with identical names
- **THEN** each column receives a unique, visually distinct color
- **AND** no two columns share the same color

#### Scenario: Colors remain consistent across sessions
- **WHEN** a board is loaded after being saved
- **THEN** column colors remain consistent with previous session
- **AND** colors are not reassigned on reload

### Requirement: Color palette for column assignment

The system SHALL provide a curated palette of visually distinct colors for automatic assignment.

#### Scenario: Default palette has sufficient colors
- **WHEN** a board is created
- **THEN** system has access to at least 12 distinct, visually pleasing colors
- **AND** colors provide sufficient contrast for readability

#### Scenario: Colors cycle when exceeding palette
- **WHEN** a board has more columns than available colors in palette
- **THEN** system cycles back to beginning of palette
- **AND** adjacent columns prefer different colors when possible
