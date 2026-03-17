## Why

Currently, when users query their kanban boards through the CLI, they only receive text-based output. This makes it difficult to:
- Quickly visualize the overall board state
- Share board snapshots with team members
- Keep visual records of board progress over time

Providing image export capability allows users to generate visual representations of their boards, making it easier to view, share, and archive their work status.

## What Changes

- Add ability to generate PNG/JPEG images of kanban boards
- Create a temporary directory (`.kanban/images/`) to store generated images
- Add CLI command to export board as image
- Support exporting filtered task views (e.g., query results) with board context
- Auto-cleanup of old images (configurable retention period)

## Capabilities

### New Capabilities

- `board-image-export`: Capability to render kanban boards as images. Includes:
  - Board rendering with columns and cards
  - Task filtering/highlighting for query results
  - Image storage in temporary directory
  - Configurable image format and quality

### Modified Capabilities

- `cli-interface`: Extend CLI to support `--image` flag for image export commands
- `board-management`: Add image generation methods to board operations

## Impact

- New dependency: Image generation library (e.g., canvas, sharp, or puppeteer)
- New directory: `.kanban/images/` for storing generated images
- CLI: New `board export` command and `--image` flag options
- Storage: Temporary image files need cleanup mechanism
