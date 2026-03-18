## 1. Remove Quality/Format Options from Core Code

- [x] 1.1 Remove `format` option from `ExportBoardImageOptions` interface in `src/commands/board.ts`
- [x] 1.2 Remove `quality` option from `ExportBoardImageOptions` interface
- [x] 1.3 Remove `dpi` option from `ExportBoardImageOptions` interface
- [x] 1.4 Update `exportBoardImage()` to hard-code PNG format and 2x scale
- [x] 1.5 Remove `format` and `quality` from `GenerateOptions` interface in `src/image/generator.ts`

## 2. Remove CLI Flags

- [x] 2.1 Remove `--format` flag from board export command in `src/bin/index.ts`
- [x] 2.2 Remove `--quality` flag from board export command
- [x] 2.3 Remove `--dpi` flag from board export command
- [x] 2.4 Remove `--format` flag from card search export command
- [x] 2.5 Remove `--quality` flag from card search export command (if exists)

## 3. Update Documentation

- [x] 3.1 Remove format/quality/dpi options from README.md image export examples
- [x] 3.2 Remove format/quality/dpi options from skills/kanban/SKILL.md image export examples
- [x] 3.3 Update ImageFormat type usage if still needed elsewhere

## 4. Testing

- [x] 4.1 Update tests to reflect PNG-only output
- [x] 4.2 Remove tests for format/quality/dpi options
- [x] 4.3 Verify all tests pass
- [x] 4.4 Test export command produces PNG at 2x scale

## 5. Add Validation Error for Old Flags

- [x] 5.1 Add error handling for `--format` flag (suggest it's been removed)
- [x] 5.2 Add error handling for `--quality` flag (suggest it's been removed)
- [x] 5.3 Add error handling for `--dpi` flag (suggest it's been removed)

Note: Commander.js automatically throws "unknown option" error for removed flags.
