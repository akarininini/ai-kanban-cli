## Why

当前卡片导出图片时，文本溢出问题会导致卡片结构被破坏：长文本会从卡片边界伸出，影响视觉效果。同时，卡片的 deadline 信息没有在导出图片中显示，用户无法直观看到截止日期。

## What Changes

- 标题限制为单行显示，超出部分以省略号结束
- 内容预览限制为最多3行，超出部分以省略号结束
- 在卡片上新增 deadline（截止日期）显示区域
- 优化文本换行和截断逻辑，确保文本始终在卡片边界内

## Capabilities

### New Capabilities

- `card-text-truncation`: 卡片文本截断和省略号显示能力，确保长文本不会溢出卡片边界

### Modified Capabilities

- `board-image-export`: 修改现有的图片导出规格，增加文本截断和 deadline 显示的要求

## Impact

- **src/image/renderer.ts**: 修改 `drawCardNative` 和 `wrapTextNative` 函数，实现文本截断和省略号
- **src/image/layouts.ts**: 修改 `calculateCardHeight` 函数，调整卡片高度计算以容纳 deadline 显示
- **tests/integration.test.ts**: 新增测试用例验证文本截断和 deadline 显示功能
