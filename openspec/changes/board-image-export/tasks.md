## 1. Dependencies & Setup

- [ ] 1.1 Add `canvas` dependency to package.json
- [ ] 1.2 Create `src/image/` module directory structure
- [ ] 1.3 Add image storage directory `.kanban/images/` to .gitignore template

## 2. Image Generation Core

- [ ] 2.1 Create `src/image/renderer.ts` - Board canvas rendering logic
- [ ] 2.2 Create `src/image/layouts.ts` - Layout calculations for columns and cards
- [ ] 2.3 Create `src/image/styles.ts` - Color schemes and styling constants
- [ ] 2.4 Create `srcimage/generator.ts` - Canvas to PNG/JPEG conversion
- [ ] 2.5 Add card highlighting support in renderer

## 3. Image Storage Management

- [ ] 3.1 Create `src/image/storage.ts` - Image file management utilities
- [ ] 3.2 Implement image listing functionality
- [ ] 3.3 Implement cleanup by retention period
- [ ] 3.4 Add configuration support in `.kanban.yaml` schema

## 4. CLI Commands

- [ ] 4.1 Add `board export` command with `--image` flag
- [ ] 4.2 Add `--format` option (png/jpeg)
- [ ] 4.3 Add `--output` option for custom path
- [ ] 4.4 Add `--open` option to open image after generation
- [ ] 4.5 Add `--highlight` option for card highlighting
- [ ] 4.6 Add `board images` command for listing images
- [ ] 4.7 Add `--cleanup` option to images command

## 5. Integration & Testing

- [ ] 5.1 Write unit tests for renderer
- [ ] 5.2 Write unit tests for storage utilities
- [ ] 5.3 Write integration tests for CLI commands
- [ ] 5.4 Update README with image export documentation

## 6. Finalization

- [ ] 6.1 Verify all specs are satisfied
- [ ] 6.2 Run full test suite
- [ ] 6.3 Update CLI help text and examples
