## MODIFIED Requirements

### Requirement: Export board as image

The system SHALL allow exporting a kanban board as an image file with an explicit output path.

#### Scenario: Export board to image with required output path
- **WHEN** user runs `kanban board export <board-name> --image --output ./board.png`
- **THEN** system generates a PNG image of the board
- **AND** saves image to the specified path
- **AND** outputs the image file path

#### Scenario: Export board without output path fails
- **WHEN** user runs `kanban board export <board-name> --image` without `--output`
- **THEN** system displays error message requiring `--output` option
- **AND** exits with non-zero status

#### Scenario: Export board with custom format
- **WHEN** user runs `kanban board export <board-name> --image --output ./board.jpg --format jpeg`
- **THEN** system generates a JPEG image of the board
- **AND** saves image to the specified path

#### Scenario: Export board with quality setting
- **WHEN** user runs `kanban board export <board-name> --image --output ./board.jpg --quality 90`
- **THEN** system generates JPEG image with specified quality (1-100)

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

## REMOVED Requirements

### Requirement: Manage image storage

**Reason**: Images are now saved directly to user-specified paths; no internal storage needed.
**Migration**: Use standard file system tools to manage generated images.

### Requirement: Configure image generation

**Reason**: Configuration for default storage and retention is no longer needed with explicit output paths.
**Migration**: Specify output path directly with `--output` option.
