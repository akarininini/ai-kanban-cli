## ADDED Requirements

### Requirement: Search command supports image export flag

The CLI SHALL support `--image` flag on the `card search` command for image output.

#### Scenario: Image flag on search
- **WHEN** user runs `kanban card search <board> <keyword> --image`
- **THEN** command outputs image generation result instead of text card list

### Requirement: Search command supports image format option

The CLI SHALL support `--format` option for specifying image format when `--image` is used.

#### Scenario: JPEG format option
- **WHEN** user runs `kanban card search <board> <keyword> --image --format jpeg`
- **THEN** image is generated in JPEG format

### Requirement: Search command supports output path option

The CLI SHALL support `--output` option for specifying custom output path when `--image` is used.

#### Scenario: Custom output path
- **WHEN** user runs `kanban card search <board> <keyword> --image --output ./my-search.png`
- **THEN** image is saved to the specified path

### Requirement: Search command supports open option

The CLI SHALL support `--open` flag to open the generated image with system viewer.

#### Scenario: Open image after generation
- **WHEN** user runs `kanban card search <board> <keyword> --image --open`
- **THEN** image is opened with system's default image viewer after generation

### Requirement: Search command validates image options

The CLI SHALL validate image-related options are only used with `--image` flag.

#### Scenario: Format without image flag shows error
- **WHEN** user runs `kanban card search <board> <keyword> --format jpeg` without `--image`
- **THEN** command shows error message indicating `--format` requires `--image`
