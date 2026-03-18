## 1. CLI Changes

- [x] 1.1 Remove `--open` option from `board export` command in `src/bin/index.ts`
- [x] 1.2 Remove `--open` option from `card search` command in `src/bin/index.ts`
- [x] 1.3 Make `--output` required when `--image` flag is used for `board export`
- [x] 1.4 Make `--output` required when `--image` flag is used for `card search`
- [x] 1.5 Remove `board images` command and its handler from `src/bin/index.ts`

## 2. Command Layer Changes

- [x] 2.1 Remove `ensureImagesDir()` call from `exportBoardImage` in `src/commands/board.ts`
- [x] 2.2 Remove `ensureImagesDir()` call from `exportSearchImage` in `src/commands/card.ts`
- [x] 2.3 Remove `listBoardImages` and `cleanupBoardImages` exports from `src/commands/board.ts`

## 3. Image Generation Changes

- [x] 3.1 Update `generateBoardImage` in `src/image/generator.ts` to require `outputPath`
- [x] 3.2 Remove fallback to `getImagesDir()` in `src/image/generator.ts`

## 4. Storage Module Cleanup

- [x] 4.1 Delete `src/image/storage.ts` file
- [x] 4.2 Remove storage exports from `src/image/index.ts`

## 5. Test Updates

- [x] 5.1 Update `tests/image.test.ts` to use explicit `--output` paths
- [x] 5.2 Update `tests/integration.test.ts` to use explicit `--output` paths
- [x] 5.3 Update `tests/commands-card.test.ts` to use explicit `--output` paths
- [x] 5.4 Run all tests to verify changes pass

## 6. Spec Updates

- [x] 6.1 Update `openspec/specs/board-image-export/spec.md` with new requirements
- [x] 6.2 Update `openspec/specs/cli-interface/spec.md` to remove `--open` and `board images`

## 7. Documentation Updates

- [x] 7.1 Update `skills/kanban/SKILL.md` to remove `--open` option from all examples
- [x] 7.2 Update `skills/kanban/SKILL.md` to add `--output` requirement to all `--image` commands
- [x] 7.3 Remove `board images` command documentation from `skills/kanban/SKILL.md`
- [x] 7.4 Remove `images/` directory from storage structure diagram in `skills/kanban/SKILL.md`
- [x] 7.5 Update `README.md` if it contains image export examples
