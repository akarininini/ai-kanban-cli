## ADDED Requirements

### Requirement: Render board to canvas

The system SHALL provide functionality to render a board to a canvas for image generation.

#### Scenario: Render board with all columns
- **WHEN** render function is called with a board
- **THEN** system creates canvas with all columns visible
- **AND** each column has header with column name and card count

#### Scenario: Render cards in columns
- **WHEN** render function processes a column
- **THEN** system renders each card with:
  - Card title (truncated if too long)
  - Card ID in corner
  - Visual indicator for overdue cards (red border)

#### Scenario: Render with card limit
- **WHEN** render function is called with `maxCards` option
- **THEN** system renders at most specified cards per column
- **AND** displays "+N more" indicator if cards exceed limit

### Requirement: Support card highlighting

The system SHALL support visual highlighting of specific cards.

#### Scenario: Highlight specified cards
- **WHEN** render function is called with `highlight` option containing card IDs
- **THEN** specified cards have highlighted background color
- **AND** other cards use default styling

#### Scenario: Highlight overdue cards
- **WHEN** render function is called with `highlightOverdue: true`
- **THEN** cards past their deadline have red accent styling
- **AND** overdue indicator is visible

### Requirement: Generate image from canvas

The system SHALL convert rendered canvas to image file.

#### Scenario: Generate PNG image
- **WHEN** image generation is requested with PNG format
- **THEN** system creates lossless PNG file
- **AND** image dimensions match board content

#### Scenario: Generate JPEG image
- **WHEN** image generation is requested with JPEG format
- **THEN** system creates JPEG file with specified quality
- **AND** file size is typically smaller than PNG

#### Scenario: Handle generation errors
- **WHEN** image generation fails (e.g., disk full)
- **THEN** system displays error message
- **AND** returns non-zero exit code
