## MODIFIED Requirements

### Requirement: Support image export options in board command

The system SHALL provide image export options for board operations with required output path.

#### Scenario: Export board with image flag
- **WHEN** user runs `kanban board export <board> --image --output ./board.png`
- **THEN** system generates and saves board image to specified path
- **AND** outputs the image file path

#### Scenario: Export with format option
- **WHEN** user runs `kanban board export <board> --image --format jpeg --output ./board.jpg`
- **THEN** system generates image in specified format

#### Scenario: Export with output path option
- **WHEN** user runs `kanban board export <board> --image --output ./my-board.png`
- **THEN** system saves image to specified path
- **AND** creates parent directories if needed

## REMOVED Requirements

### Requirement: Support image management command

**Reason**: Without default image storage, the images management command is no longer needed.
**Migration**: Use standard file system tools like `ls`, `find`, or file managers to view generated images.
