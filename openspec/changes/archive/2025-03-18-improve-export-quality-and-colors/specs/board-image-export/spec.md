## MODIFIED Requirements

### Requirement: Export board with quality setting

The system SHALL use higher default quality settings for image exports to ensure sharper output.

#### Scenario: Export board with default quality
- **WHEN** user runs `kanban board export <board-name> --image --output ./board.png`
- **THEN** system generates PNG image with maximum quality (no compression)
- **AND** text and elements are crisp and clear

#### Scenario: Export board with quality setting
- **WHEN** user runs `kanban board export <board-name> --image --output ./board.jpg --quality 90`
- **THEN** system generates JPEG image with specified quality (1-100)
- **AND** defaults to quality 90 if not specified for JPEG format

#### Scenario: Export board with high DPI setting
- **WHEN** user runs `kanban board export <board-name> --image --output ./board.png --dpi 144`
- **THEN** system generates image with specified DPI for sharper output
- **AND** default DPI is 144 (2x standard) for better clarity
