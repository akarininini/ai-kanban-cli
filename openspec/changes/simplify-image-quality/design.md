## Context

The current image export provides too many technical options (`--format`, `--quality`, `--dpi`) that confuse users. Most users just want a high-quality image they can share. These options add cognitive load without providing real value - PNG at 2x scale is optimal for all use cases.

## Goals / Non-Goals

**Goals:**
- Simplify CLI by removing format/quality/dpi options
- Always output maximum quality images (PNG, 2x scale)
- Update all documentation to reflect simplified interface
- Improve user experience by reducing configuration burden

**Non-Goals:**
- Preserving backwards compatibility (breaking change)
- Supporting JPEG format (PNG is better quality)
- User-configurable quality settings

## Decisions

### Remove format option

**Decision**: Always export as PNG, remove `--format` flag

**Rationale**: PNG is lossless and provides the best quality. JPEG introduces compression artifacts that make text harder to read. File size differences are negligible for kanban boards.

### Remove quality option

**Decision**: Remove `--quality` flag, always use maximum quality

**Rationale**: The only case where quality mattered was JPEG. Since we're removing JPEG support, quality is no longer relevant.

### Remove DPI option

**Decision**: Remove `--dpi` flag, always render at 2x scale

**Rationale**: 2x scale (144 DPI) looks sharp on all displays including retina screens. Higher scales increase file size without visible benefit.

### Keep 2x scale rendering

**Decision**: Maintain the 2x scale rendering introduced in previous change

**Rationale**: This provides crisp text on all displays. Users get great quality without having to configure anything.

## Risks / Trade-offs

**Risk**: Breaking change for users with scripts using `--format` or `--quality`
**Mitigation**: Clear error message if these flags are used, directing users to simplified command

**Risk**: PNG files may be larger than JPEG for large boards
**Mitigation**: PNG compression is effective, and kanban boards are mostly text which compresses well

**Risk**: Some workflows may require JPEG format
**Mitigation**: Users can convert PNG to JPEG using external tools if needed (imagemagick, etc.)

## Migration Plan

1. Remove `format`, `quality`, and `dpi` options from `ExportBoardImageOptions` interface
2. Remove corresponding CLI flags from board export and card search commands
3. Hard-code PNG format and 2x scale in generator
4. Add validation error if old flags are used
5. Update README.md to remove quality/format examples
6. Update skills/kanban/SKILL.md to remove quality/format examples

**Rollback**: Restore format/quality/dpi options from previous implementation

## Open Questions

None - the simplification is straightforward. All technical options are removed in favor of sensible defaults.
