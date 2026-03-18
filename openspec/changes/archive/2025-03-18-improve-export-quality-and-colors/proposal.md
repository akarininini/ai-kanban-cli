## Why

The current image export functionality has two issues that degrade user experience:
1. Default image quality is low, making exported boards look blurry or pixelated
2. Card colors are tied to column names, so when users customize column names all cards end up with the same color, making the board visually unappealing and harder to distinguish

## What Changes

- Increase default image quality for exports to ensure sharper, clearer output
- Implement automatic color assignment for cards that's independent of column names
- Colors should be distributed automatically across columns to maintain visual distinction

## Capabilities

### New Capabilities
- `auto-color-assignment`: Automatic color distribution for cards/columns independent of naming

### Modified Capabilities
- `board-image-export`: Update default quality settings and color generation logic

## Impact

- **Affected code**: Image export rendering logic, color assignment algorithm
- **User-visible change**: Exported images will be sharper and colors will remain distinct regardless of column names
- **Backwards compatibility**: No breaking changes; existing exports will work with improved defaults
