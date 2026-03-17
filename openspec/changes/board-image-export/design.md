## Context

The ai-kanban-ts CLI currently provides text-based output for board visualization. Users need a way to generate visual snapshots of their boards for:
- Quick visual reference
- Sharing with team members via messaging apps
- Archiving board states over time

This feature adds image generation capability using Node.js canvas libraries.

## Goals / Non-Goals

**Goals:**
- Generate PNG/JPEG images of kanban boards
- Support highlighting specific cards (e.g., query results)
- Store images in `.kanban/images/` temporary directory
- Provide CLI command for image export
- Auto-cleanup of old images

**Non-Goals:**
- Real-time board synchronization (this is static image generation)
- Advanced image editing or annotations
- Cloud storage of images (local only)
- Multiple board layouts (single standard layout for now)

## Decisions

### D1: Use `canvas` library for image generation

**Choice**: node-canvas (canvas npm package)

**Rationale**:
- Pure JavaScript implementation, no external dependencies like Puppeteer
- Lightweight compared to headless browser solutions
- Good performance for 2D rendering
- Supports PNG and JPEG output

**Alternatives considered**:
- Puppeteer/Playwright: Too heavy, requires browser binary
- Sharp: Better for image manipulation, not generation
- SVG + conversion: More complex pipeline

### D2: Image storage location

**Choice**: `.kanban/images/` directory in project root

**Rationale**:
- Consistent with existing `.kanban.yaml` convention
- Easy to add to `.gitignore`
- Simple cleanup mechanism

**Retention policy**: Keep images for 7 days by default, configurable

### D3: Board rendering layout

**Choice**: Horizontal columns with vertical card stacking

**Rationale**:
- Matches standard kanban visual convention
- Works well for typical column counts (3-7)
- Responsive width based on content

**Layout details**:
- Fixed column width: 280px
- Card height: dynamic based on content (min 80px)
- Padding: 16px between elements
- Header: Board name at top

### D4: CLI command structure

**Choice**: `kanban board export <name> --image [options]`

**Rationale**:
- Follows existing `<noun> <verb>` pattern
- `export` subcommand is extensible (could add JSON, CSV later)
- `--image` flag enables image output

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Large boards create huge images | Limit max cards per column, add pagination option |
| Image generation slow for many cards | Async generation, progress indicator |
| Disk space from accumulated images | Auto-cleanup after 7 days, manual cleanup command |
| Font rendering issues on some systems | Bundle default fonts, use system fonts as fallback |

## Open Questions

- Default image format preference (PNG vs JPEG)? → Start with PNG for quality
- Should images include timestamps in filename? → Yes, for uniqueness and archival
