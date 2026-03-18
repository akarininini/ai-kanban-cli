## Why

The current image export has too many quality-related options (`--quality`, `--dpi`, `--format`) that confuse users. Users don't care about technical settings like DPI or JPEG quality compression - they just want high-quality images that look good. By removing these options and always outputting at maximum quality, we simplify the UX and improve user experience.

## What Changes

- **BREAKING**: Remove `--quality` flag for JPEG quality setting
- **BREAKING**: Remove `--dpi` flag for DPI/scale factor setting
- **BREAKING**: Remove `--format` flag (always export as PNG for best quality)
- Always render at 2x scale (144 DPI) for sharp output on all displays
- Always use PNG format (lossless, no compression artifacts)
- Update all documentation including README.md and skills/kanban/SKILL.md
- Remove format/quality/dpi options from CLI help text

## Capabilities

### Modified Capabilities
- `board-image-export`: Simplified to always output maximum quality PNG images

## Impact

- **Affected code**: CLI commands (board export, card search export), generator options
- **User-visible change**: Users can no longer specify format/quality/DPI - all images are high-quality PNG
- **Documentation**: README.md, skills/kanban/SKILL.md, and any other docs need updates
- **Backwards compatibility**: Breaking change - scripts that use `--format` or `--quality` will fail
