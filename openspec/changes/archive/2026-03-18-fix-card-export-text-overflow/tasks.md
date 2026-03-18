## 1. Test Setup

- [x] 1.1 Add test cases for title truncation (single line with ellipsis)
- [x] 1.2 Add test cases for content truncation (max 3 lines with ellipsis)
- [x] 1.3 Add test cases for deadline display on cards
- [x] 1.4 Add test cases for text boundary containment

## 2. Text Truncation Implementation

- [x] 2.1 Create `truncateText` function to limit text to specified lines with ellipsis
- [x] 2.2 Update `wrapTextNative` to integrate with truncation logic
- [x] 2.3 Modify `drawCardNative` to use truncated title (1 line max)
- [x] 2.4 Modify `drawCardNative` to use truncated content (3 lines max)

## 3. Deadline Display Implementation

- [x] 3.1 Add deadline display logic in `drawCardNative`
- [x] 3.2 Update `calculateCardHeight` to account for deadline row
- [x] 3.3 Format deadline text with appropriate styling

## 4. Verification

- [x] 4.1 Run all tests to verify truncation behavior
- [x] 4.2 Run all tests to verify deadline display
- [x] 4.3 Manual test with sample board containing long text and deadlines
- [x] 4.4 Verify no text overflow in generated images
