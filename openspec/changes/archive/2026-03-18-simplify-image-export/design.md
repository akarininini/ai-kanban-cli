## Context

The current image export implementation stores generated images in `.kanban/images/` directory by default. This creates unnecessary complexity:
- Users must remember to clean up old images
- The `--open` option adds platform-specific code for opening images
- Default storage location may not be where users want their files
- The `board images` command adds maintenance overhead

The goal is to simplify to a direct model where users explicitly specify where the image should be saved.

## Goals / Non-Goals

**Goals:**
- Require `--output` path when using `--image` flag
- Remove `--open` option entirely
- Remove image storage directory and management code
- Ensure all existing tests pass with new required `--output` parameter

**Non-Goals:**
- Changing image generation quality or format options
- Modifying the visual appearance of generated images
- Adding new image export features

## Decisions

### Decision 1: Make `--output` required for `--image` flag

**Rationale:** Explicit output paths are clearer and prevent unexpected file accumulation. Users know exactly where their files will be saved.

**Alternative considered:** Keep optional `--output` with error message requiring it. Decided against this as it adds unnecessary validation code for a case that should just work.

### Decision 2: Remove `--open` option

**Rationale:** The `--open` option adds platform-specific complexity (different commands for macOS, Windows, Linux) and is rarely used. Users who want to open the file can do so easily after it's saved.

**Alternative considered:** Keep `--open` but document as optional. Decided against this to reduce maintenance burden.

### Decision 3: Remove `board images` command entirely

**Rationale:** Without a default storage location, there's nothing to list or clean up. The command becomes meaningless.

**Alternative considered:** Keep command for listing images in a user-specified directory. Decided against this as it's easily done with standard tools like `ls`.

## Risks / Trade-offs

- **Risk: Breaking change for existing users** → Mitigation: This is a major version change; users will need to update their scripts to include `--output`
- **Risk: Test coverage gaps** → Mitigation: All tests must pass before merge; explicitly verify `--output` is required
