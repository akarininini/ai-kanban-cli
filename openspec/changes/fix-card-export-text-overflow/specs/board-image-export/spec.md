## MODIFIED Requirements

### Requirement: Export board as image

The system SHALL allow exporting a kanban board as an image file.

#### Scenario: Export board to image
- **WHEN** user runs `kanban board export <board-name> --image`
- **THEN** system generates a PNG image of the board
- **AND** saves image to `.kanban/images/<board-name>-<timestamp>.png`
- **AND** outputs the image file path
- **AND** card titles are truncated to 1 line with ellipsis if needed
- **AND** card content is truncated to 3 lines with ellipsis if needed
- **AND** card deadlines are displayed on the card

#### Scenario: Export board with custom format
- **WHEN** user runs `kanban board export <board-name> --image --format jpeg`
- **THEN** system generates a JPEG image of the board
- **AND** saves image with `.jpg` extension

#### Scenario: Export board with quality setting
- **WHEN** user runs `kanban board export <board-name> --image --quality 90`
- **THEN** system generates image with specified quality (1-100, JPEG only)

## ADDED Requirements

### Requirement: Display card deadline

The system SHALL display the card's deadline (due date) on the exported image when present.

#### Scenario: Card has deadline
- **WHEN** card has a dueDate property
- **THEN** system displays the deadline on the card
- **AND** deadline is displayed in a readable format (e.g., "Due: 2024-03-15")

#### Scenario: Card has no deadline
- **WHEN** card does not have a dueDate property
- **THEN** system does not display deadline information on the card

#### Scenario: Overdue card with deadline
- **WHEN** card has a dueDate that is in the past
- **THEN** system displays the deadline with overdue indicator
- **AND** system continues to show "OVERDUE" badge
