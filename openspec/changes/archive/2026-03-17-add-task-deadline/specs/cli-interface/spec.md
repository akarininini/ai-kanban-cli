## ADDED Requirements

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
