## 1. Remove Quality/Format Options from Core Code

- [ ] 1.1 Remove `format` option from `ExportBoardImageOptions` interface in `src/commands/board.ts`
- [ ] 1.2 Remove `quality` option from `ExportBoardImageOptions` interface
- [ ] 1.3 Remove `dpi` option from `ExportBoardImageOptions` interface
- [ ] 1.4 Update `exportBoardImage()` to hard-code PNG format and 2x scale
- [ ] 1.5 Remove `format` and `quality` from `GenerateOptions` interface in `src/image/generator.ts`

## 2. Remove CLI Flags

- [ ] 2.1 Remove `--format` flag from board export command in `src/bin/index.ts`
- [ ] 2.2 Remove `--quality` flag from board export command
- [ ] 2.3 Remove `--dpi` flag from board export command
- [ ] 2.4 Remove `--format` flag from card search export command
- [ ] 2.5 Remove `--quality` flag from card search export command (if exists)

## 3. Update Documentation

- [ ] 3.1 Remove format/quality/dpi options from README.md image export examples
- [ ] 3.2 Remove format/quality/dpi options from skills/kanban/SKILL.md image export examples
- [ ] 3.3 Update ImageFormat type usage if still needed elsewhere

## 4. Testing

- [ ] 4.1 Update tests to reflect PNG-only output
- [ ] 4.2 Remove tests for format/quality/dpi options
- [ ] 4.3 Verify all tests pass
- [ ] 4.4 Test export command produces PNG at 2x scale

## 5. Add Validation Error for Old Flags

- [ ] 5.1 Add error handling for `--format` flag (suggest it's been removed)
- [ ] 5.2 Add error handling for `--quality` flag (suggest it's been removed)
- [ ] 5.3 Add error handling for `--dpi` flag (suggest it's been removed)
