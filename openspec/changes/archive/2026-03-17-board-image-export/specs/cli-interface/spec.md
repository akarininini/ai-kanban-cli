## ADDED Requirements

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
