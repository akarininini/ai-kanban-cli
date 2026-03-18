## REMOVED Requirements

### Requirement: Export board with custom format
**Reason**: Simplified UX - always export as PNG for maximum quality
**Migration**: Use PNG output (default behavior), no format option needed

### Requirement: Export board with quality setting
**Reason**: Quality is always maximum, no user control needed
**Migration**: Images now always render at highest quality (2x scale)

## MODIFIED Requirements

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

#### Scenario: Export board always uses PNG format
- **WHEN** user runs `kanban board export <board-name> --image --output ./board.png`
- **THEN** system generates a PNG image (lossless quality)
- **AND** image is rendered at 2x scale for sharp output on all displays
