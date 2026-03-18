## 1. Color System Updates

- [x] 1.1 Add `COLUMN_COLOR_PALETTE` constant with 12 curated colors to `src/image/styles.ts`
- [x] 1.2 Update `getColumnColor()` function to accept `columnIndex` parameter instead of parsing column name
- [x] 1.3 Remove name-based color matching logic from `getColumnColor()`
- [x] 1.4 Add `getColumnColorByName()` as fallback for backward compatibility

## 2. Image Quality Improvements

- [x] 2.1 Add `scaleFactor` option to `RenderOptions` interface in `src/image/renderer.ts`
- [x] 2.2 Update `createSurface()` to scale dimensions by `scaleFactor` (default: 2)
- [x] 2.3 Update `surfaceToBuffer()` to handle scaled surfaces correctly
- [x] 2.4 Add default `scaleFactor: 2` to render options for crisp output

## 3. Renderer Updates

- [x] 3.1 Update `drawColumnNative()` to pass `columnIndex` to `getColumnColor()`
- [x] 3.2 Update column layout calculation to include index information
- [x] 3.3 Ensure all text and dimensions respect the `scaleFactor` for sharp rendering

## 4. Generator and CLI Updates

- [x] 4.1 Add `--dpi` flag to CLI export command for advanced users
- [x] 4.2 Update `generateBoardImage()` to pass `scaleFactor` through to renderer
- [x] 4.3 Set default JPEG quality to 90 in generator options
- [x] 4.4 Update CLI help text to document new `--dpi` flag

## 5. Testing

- [x] 5.1 Add test for color assignment with custom column names
- [x] 5.2 Add test for color cycling with 13+ columns
- [x] 5.3 Add test for 2x scaled image output quality
- [x] 5.4 Verify existing tests pass with new color logic

## 6. Documentation

- [x] 6.1 Update README with new color assignment behavior
- [x] 6.2 Document `--dpi` flag in CLI usage examples
