## ADDED Requirements

### Requirement: Export board as image

The system SHALL allow exporting a kanban board as a PNG image file with an explicit output path. All images are rendered at maximum quality (2x scale, 144 DPI).

#### Scenario: Export board to image with required output path
- **WHEN** user runs `kanban board export <board-name> --image --output ./board.png`
- **THEN** system generates a high-quality PNG image of the board
- **AND** saves image to the specified path
- **AND** outputs the image file path

#### Scenario: Export board without output path fails
- **WHEN** user runs `kanban board export <board-name> --image` without `--output`
- **THEN** system displays error message requiring `--output` option
- **AND** exits with non-zero status

### Requirement: Export filtered view as image

The system SHALL allow exporting a filtered view of the board with highlighted cards.

#### Scenario: Export with highlighted cards
- **WHEN** user runs `kanban board export <board-name> --image --output ./board.png --highlight <card-ids>`
- **THEN** system generates image with specified cards visually highlighted
- **AND** highlighted cards have distinct border or background color

#### Scenario: Export overdue cards view
- **WHEN** user runs `kanban board export <board-name> --image --output ./overdue.png --overdue`
- **THEN** system generates image with only overdue cards visible
- **AND** overdue cards are highlighted in red
