## Why

Currently, image export is only available for the entire board via `kanban board export <name> --image`. When users search for cards using `kanban card search`, they can only view results as text output. This limits the ability to:
- Share search results visually with team members
- Create visual snapshots of filtered/queried cards
- Archive specific card subsets as images

Adding image export to search commands enables users to generate visual representations of search results, making it easier to share and archive filtered card views.

## What Changes

- Add `--image` flag to `kanban card search` command
- Generate images showing only matching cards with search context (keyword highlighted)
- Reuse existing image generation infrastructure with search result filtering
- Store search result images in the same `.kanban/images/` directory

## Capabilities

### New Capabilities

- `search-image-export`: Capability to export search results as images. Includes:
  - Rendering search results with highlighted matching cards
  - Search keyword display in image header
  - Integration with existing image storage and cleanup

### Modified Capabilities

- `cli-interface`: Extend CLI to support `--image` flag for search command with image output options (`--format`, `--output`, `--open`)

## Impact

- CLI: New `--image` flag on `card search` command
- Code: Reuse existing `generateBoardImage` with highlight mechanism for matched cards
- Storage: Images stored in existing `.kanban/images/` directory
