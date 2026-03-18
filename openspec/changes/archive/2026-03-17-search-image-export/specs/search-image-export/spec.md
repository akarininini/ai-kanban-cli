## ADDED Requirements

### Requirement: Search results can be exported as image

The system SHALL allow users to export card search results as PNG or JPEG images.

#### Scenario: Export search results as image
- **WHEN** user runs `kanban card search <board> <keyword> --image`
- **THEN** system generates an image showing the board with matched cards highlighted
- **AND** image is saved to `.kanban/images/` directory
- **AND** output includes the image path

#### Scenario: Export with custom format
- **WHEN** user runs `kanban card search <board> <keyword> --image --format jpeg`
- **THEN** system generates a JPEG image instead of PNG

#### Scenario: Export with custom output path
- **WHEN** user runs `kanban card search <board> <keyword> --image --output /path/to/image.png`
- **THEN** system saves the image to the specified path

#### Scenario: Open image after generation
- **WHEN** user runs `kanban card search <board> <keyword> --image --open`
- **THEN** system opens the generated image with the system's default image viewer

### Requirement: Search image shows keyword context

The system SHALL include the search keyword in the generated image for context.

#### Scenario: Keyword displayed in image header
- **WHEN** search image is generated
- **THEN** image header includes "Search: <keyword>" text

### Requirement: No results handling

The system SHALL handle cases where search returns no results.

#### Scenario: No matches found
- **WHEN** search returns no matching cards
- **AND** user requests image export
- **THEN** system generates image with "No results for: <keyword>" message

### Requirement: Unit tests for search image export

The system SHALL have unit tests covering the search image export functionality.

#### Scenario: Test exportSearchImage function
- **WHEN** unit tests are run
- **THEN** `exportSearchImage` function is tested with valid inputs
- **AND** function handles board not found error
- **AND** function handles no results case

### Requirement: CLI integration tests for search image export

The system SHALL have integration tests for the CLI command.

#### Scenario: Test card search --image command
- **WHEN** integration tests are run
- **THEN** `kanban card search <board> <keyword> --image` command is tested
- **AND** output format options are tested
- **AND** file is created at expected location
