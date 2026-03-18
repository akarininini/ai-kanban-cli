## ADDED Requirements

### Requirement: Title text truncation

The system SHALL truncate card title to a single line when exporting to image.

#### Scenario: Title fits within card width
- **WHEN** card title is short enough to fit in one line
- **THEN** system displays the full title without truncation

#### Scenario: Title exceeds card width
- **WHEN** card title is too long to fit in one line
- **THEN** system truncates the title to fit within card boundaries
- **AND** system appends ellipsis character (…) to indicate truncation

### Requirement: Content text truncation

The system SHALL truncate card content preview to a maximum of 3 lines when exporting to image.

#### Scenario: Content fits within 3 lines
- **WHEN** card content preview fits within 3 lines
- **THEN** system displays the full preview without truncation

#### Scenario: Content exceeds 3 lines
- **WHEN** card content preview would exceed 3 lines
- **THEN** system truncates the content to exactly 3 lines
- **AND** system appends ellipsis character (…) to the last line to indicate truncation

#### Scenario: Card has no content
- **WHEN** card has empty content
- **THEN** system does not display content preview area

### Requirement: Text boundary containment

The system SHALL ensure all text remains within card boundaries.

#### Scenario: Long word without spaces
- **WHEN** text contains a long word without spaces
- **THEN** system truncates the word at card boundary
- **AND** system appends ellipsis character (…)

#### Scenario: Mixed width characters
- **WHEN** text contains mixed ASCII and CJK characters
- **THEN** system correctly measures character widths
- **AND** system truncates at appropriate position
