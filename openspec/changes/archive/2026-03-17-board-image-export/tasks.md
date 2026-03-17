## 1. Dependencies & Setup

- [x] 1.1 Add `canvas` dependency to package.json
- [x] 1.2 Create `src/image/` module directory structure
- [x] 1.3 Add image storage directory `.kanban/images/` to .gitignore template

## 2. Image Generation Core

- [x] 2.1 Create `src/image/renderer.ts` - Board canvas rendering logic
- [x] 2.2 Create `src/image/layouts.ts` - Layout calculations for columns and cards
- [x] 2.3 Create `src/image/styles.ts` - Color schemes and styling constants
- [x] 2.4 Create `src/image/generator.ts` - Canvas to PNG/JPEG conversion
- [x] 2.5 Add card highlighting support in renderer

## 3. Image Storage Management

- [x] 3.1 Create `src/image/storage.ts` - Image file management utilities
- [x] 3.2 Implement image listing functionality
- [x] 3.3 Implement cleanup by retention period
- [x] 3.4 Add configuration support in `.kanban.yaml` schema

## 4. CLI Commands

- [x] 4.1 Add `board export` command with `--image` flag
- [x] 4.2 Add `--format` option (png/jpeg)
- [x] 4.3 Add `--output` option for custom path
- [x] 4.4 Add `--open` option to open image after generation
- [x] 4.5 Add `--highlight` option for card highlighting
- [x] 4.6 Add `board images` command for listing images
- [x] 4.7 Add `--cleanup` option to images command

## 5. Integration & Testing

- [x] 5.1 Write unit tests for renderer (33 tests added)
- [x] 5.2 Write unit tests for storage utilities (33 tests added)
- [x] 5.3 Write integration tests for CLI commands (33 tests added)
- [x] 5.4 Update README with image export documentation

## 6. Finalization

- [x] 6.1 Verify all specs are satisfied
- [x] 6.2 Run full test suite (206 tests pass)
- [x] 6.3 Update CLI help text and examples
