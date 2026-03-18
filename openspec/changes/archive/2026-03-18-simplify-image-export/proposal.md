## Why

The current image export implementation has unnecessary complexity with temporary file storage in the `.kanban/images/` directory and an `--open` option that is not needed. Simplifying to require explicit output paths makes the CLI more predictable and removes unnecessary code.

## What Changes

- **BREAKING**: Remove `--open` option from `board export --image` and `card search --image` commands
- **BREAKING**: Remove default image storage in `.kanban/images/` directory
- **BREAKING**: Make `--output` required when using `--image` flag (e.g., `--image --output ./board.png`)
- Remove `kanban board images` command (no longer needed without storage)
- Remove `src/image/storage.ts` module (no longer needed)
- Update all related tests to use explicit output paths

## Capabilities

### New Capabilities

None - this is a simplification of existing capabilities.

### Modified Capabilities

- `board-image-export`: Change from optional output with default storage to required explicit output path; remove `--open` option
- `cli-interface`: Remove `--open` option from image export commands; update image management command documentation

## Impact

- `src/bin/index.ts`: Remove `--open` option handling; make `--output` required for `--image`
- `src/commands/board.ts`: Remove `ensureImagesDir()` call; simplify `exportBoardImage`
- `src/commands/card.ts`: Remove `ensureImagesDir()` call; simplify `exportSearchImage`
- `src/image/generator.ts`: Remove fallback to images directory
- `src/image/storage.ts`: Delete entire file
- `src/image/index.ts`: Remove storage exports
- `openspec/specs/board-image-export/spec.md`: Update requirements
- `openspec/specs/cli-interface/spec.md`: Remove `--open` and `board images` scenarios
- `skills/kanban/SKILL.md`: Remove `--open`, add `--output` requirement, remove `board images` docs
- `README.md`: Update image export examples if present
- All test files: Update to use explicit `--output` paths
