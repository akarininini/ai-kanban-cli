## 1. CLI Changes

- [x] 1.1 Add `--image`, `--format`, `--output`, `--open` options to `card search` command in `src/bin/index.ts`
- [x] 1.2 Add `exportSearchImage` function to `src/commands/card.ts`

## 2. Image Generation

- [x] 2.1 Implement search result image generation using existing `generateBoardImage` with highlight
- [x] 2.2 Add keyword context to image header (optional enhancement to renderer)
- [x] 2.3 Handle no-results case with appropriate message in image

## 3. Testing

- [x] 3.1 Add unit tests for `exportSearchImage` function in `tests/commands-card.test.ts`
- [x] 3.2 Add CLI integration tests for `card search --image` command
- [x] 3.3 Test edge cases: board not found, no results, invalid format option

## 4. Documentation

- [x] 4.1 Update README.md with search image export examples
- [x] 4.2 Update `skills/kanban/SKILL.md` with new `card search --image` command examples
