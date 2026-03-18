## 1. Test Setup

- [ ] 1.1 Add test cases for title truncation (single line with ellipsis)
- [ ] 1.2 Add test cases for content truncation (max 3 lines with ellipsis)
- [ ] 1.3 Add test cases for deadline display on cards
- [ ] 1.4 Add test cases for text boundary containment

## 2. Text Truncation Implementation

- [ ] 2.1 Create `truncateText` function to limit text to specified lines with ellipsis
- [ ] 2.2 Update `wrapTextNative` to integrate with truncation logic
- [ ] 2.3 Modify `drawCardNative` to use truncated title (1 line max)
- [ ] 2.4 Modify `drawCardNative` to use truncated content (3 lines max)

## 3. Deadline Display Implementation

- [ ] 3.1 Add deadline display logic in `drawCardNative`
- [ ] 3.2 Update `calculateCardHeight` to account for deadline row
- [ ] 3.3 Format deadline text with appropriate styling

## 4. Verification

- [ ] 4.1 Run all tests to verify truncation behavior
- [ ] 4.2 Run all tests to verify deadline display
- [ ] 4.3 Manual test with sample board containing long text and deadlines
- [ ] 4.4 Verify no text overflow in generated images
