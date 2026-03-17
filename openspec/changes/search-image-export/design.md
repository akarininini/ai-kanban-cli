## Context

The ai-kanban-ts CLI currently supports:
- `kanban board export <name> --image` - exports entire board as image
- `kanban card search <board> <keyword>` - text-only search results

Users want to export search results as images for sharing and archival purposes. The existing image generation infrastructure (`generateBoardImage`) already supports highlighting specific cards via the `highlightCardIds` option.

## Goals / Non-Goals

**Goals:**
- Add `--image` flag to `kanban card search` command
- Reuse existing image generation with highlight for matched cards
- Include search keyword in image header for context
- Support same output options as board export (`--format`, `--output`, `--open`)

**Non-Goals:**
- Advanced search visualization (heatmaps, statistics)
- Multiple search result layouts
- Real-time search preview

## Decisions

### D1: Reuse existing board image generation with highlight

**Choice**: Use `generateBoardImage` with `highlightCardIds` option

**Rationale**:
- Existing infrastructure already supports card highlighting
- Consistent visual output with board export
- Minimal code changes required

**Implementation**:
- Pass matched card IDs to `highlightCardIds` option
- Render full board with matched cards highlighted
- Add search keyword to image header

### D2: CLI command structure

**Choice**: `kanban card search <board> <keyword> --image [options]`

**Rationale**:
- Follows existing `--image` flag pattern from board export
- Consistent option naming (`--format`, `--output`, `--open`)
- Natural extension of search command

**Options**:
- `--image`: Enable image output
- `--format <png|jpeg>`: Image format (default: png)
- `--output <path>`: Custom output path
- `--open`: Open image after generation

### D3: Image filename convention

**Choice**: `<board>-search-<keyword>-<timestamp>.png`

**Rationale**:
- Distinguishes search images from board exports
- Includes keyword for easy identification
- Timestamp ensures uniqueness

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| No matches produces empty-looking image | Show "No results for: <keyword>" message |
| Long keywords in filename | Truncate keyword to 20 chars in filename |
| Large boards with few matches | Highlight makes matches visible |
