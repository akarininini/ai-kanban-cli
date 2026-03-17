## ADDED Requirements

### Requirement: Export board as image

The system SHALL allow exporting a kanban board as an image file.

#### Scenario: Export board to image
- **WHEN** user runs `kanban board export <board-name> --image`
- **THEN** system generates a PNG image of the board
- **AND** saves image to `.kanban/images/<board-name>-<timestamp>.png`
- **AND** outputs the image file path

#### Scenario: Export board with custom format
- **WHEN** user runs `kanban board export <board-name> --image --format jpeg`
- **THEN** system generates a JPEG image of the board
- **AND** saves image with `.jpg` extension

#### Scenario: Export board with quality setting
- **WHEN** user runs `kanban board export <board-name> --image --quality 90`
- **THEN** system generates image with specified quality (1-100, JPEG only)

### Requirement: Export filtered view as image

The system SHALL allow exporting a filtered view of the board with highlighted cards.

#### Scenario: Export with highlighted cards
- **WHEN** user runs `kanban board export <board-name> --image --highlight <card-ids>`
- **THEN** system generates image with specified cards visually highlighted
- **AND** highlighted cards have distinct border or background color

#### Scenario: Export overdue cards view
- **WHEN** user runs `kanban board export <board-name> --image --overdue`
- **THEN** system generates image with only overdue cards visible
- **AND** overdue cards are highlighted in red

### Requirement: Manage image storage

The system SHALL provide image storage management.

#### Scenario: List generated images
- **WHEN** user runs `kanban board images`
- **THEN** system displays all generated images with timestamps and file sizes

#### Scenario: Clean up old images
- **WHEN** user runs `kanban board images --cleanup`
- **THEN** system removes images older than retention period (default 7 days)
- **AND** displays count of removed images

#### Scenario: Clean up with custom retention
- **WHEN** user runs `kanban board images --cleanup --days 3`
- **THEN** system removes images older than specified days

### Requirement: Configure image generation

The system SHALL support image generation configuration.

#### Scenario: Configure output directory
- **WHEN** user sets `imageDir` in `.kanban.yaml`
- **THEN** system uses specified directory for image storage

#### Scenario: Configure default format
- **WHEN** user sets `imageFormat: "jpeg"` in `.kanban.yaml`
- **THEN** system uses JPEG as default format when `--image` is specified without format

#### Scenario: Configure retention period
- **WHEN** user sets `imageRetention: 14` in `.kanban.yaml`
- **THEN** cleanup command defaults to 14 days retention
