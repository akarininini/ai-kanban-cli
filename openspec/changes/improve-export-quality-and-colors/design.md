## Context

The current kanban board image export has two issues:

1. **Low image quality**: The canvas rendering produces images that appear blurry or pixelated, especially when viewed on high-DPI displays
2. **Column color assignment**: Colors are determined by matching column names (e.g., "todo", "in progress", "done") in `getColumnColor()`. When users create custom column names, all columns receive the same gray default color, making the board visually monotonous and harder to distinguish.

The color assignment logic lives in `src/image/styles.ts` with the `getColumnColor()` function. The rendering is done via CanvasKit in `src/image/renderer.ts` and `src/image/generator.ts`.

## Goals / Non-Goals

**Goals:**
- Generate sharper, higher-quality images by default
- Automatically assign distinct colors to columns independent of their names
- Maintain color consistency across board reloads
- Support a curated palette of 12+ visually distinct colors

**Non-Goals:**
- Custom color pickers or user-configurable palettes
- Color themes or dark mode variants
- Color accessibility features (contrast checking)

## Decisions

### Color assignment strategy

**Decision**: Assign colors based on column index/position rather than name

**Rationale**: Column names are user-editable and non-deterministic, while column order is more stable. Using index ensures:
- Each column gets a unique color
- Colors remain consistent when names are changed
- Colors can be persisted by storing the assigned color with the column

**Alternatives considered**:
- Hash-based on name: Would change color when name changes
- Random assignment: Colors would change on every reload
- User-configurable: Adds UI/UX complexity not requested

### Color palette

**Decision**: Use a curated palette of 12 colors, cycling when exceeded

**Rationale**: 12 colors covers typical kanban boards (3-8 columns) while maintaining visual distinction. The palette uses warm, vibrant colors that work well on light backgrounds:

```typescript
const COLUMN_COLOR_PALETTE = [
  '#d97706', // amber
  '#0288d1', // light blue
  '#2e7d32', // green
  '#7c3aed', // violet
  '#db2777', // pink
  '#dc2626', // red
  '#ea580c', // orange
  '#0891b2', // cyan
  '#059669', // emerald
  '#4f46e5', // indigo
  '#be185d', // fuchsia
  '#b45309', // yellow-brown
];
```

### Image quality improvements

**Decision**: Render at 2x scale (144 DPI) by default

**Rationale**: CanvasKit renders at 1x scale by default, resulting in blurry images on retina/high-DPI displays. Rendering at 2x provides:
- Crisp text on all displays
- No file size increase for PNG (lossless)
- Minimal quality loss for JPEG even at lower quality settings

**Implementation**: Pass `scaleFactor: 2` to `createSurface()` and multiply all dimensions

### Quality settings

**Decision**: Use quality 90 as default for JPEG, 100 for PNG

**Rationale**:
- PNG is lossless, so quality doesn't apply
- JPEG at 90 provides excellent quality with reasonable file size
- Users can override with `--quality` flag if needed

## Risks / Trade-offs

**Risk**: Larger file sizes with 2x rendering
**Mitigation**: PNG compression is effective, and file sizes remain acceptable. For JPEG, users can reduce quality if needed.

**Risk**: Color cycling may cause similar colors for boards with >12 columns
**Mitigation**: 12 colors is sufficient for 99% of use cases. Large boards are rare.

**Risk**: Existing saved boards don't have color metadata
**Migration**: Assign colors based on current index on first load. Colors will be saved going forward.

## Migration Plan

1. Update `getColumnColor()` to accept index parameter
2. Add `scaleFactor` option to render functions
3. Store assigned color index in column data structure
4. Update renderer to use scaleFactor for all dimensions
5. Add `--dpi` CLI flag for advanced users

**Rollback**: Remove scaleFactor usage, revert to name-based coloring

## Open Questions

1. Should we add a `--scale` CLI flag for users who want 3x or higher resolution?
   - **Recommendation**: No, 2x is sufficient for all practical purposes. Add later if requested.

2. Should colors be stored in the board JSON or computed dynamically?
   - **Recommendation**: Store assigned color index in board metadata for consistency.
