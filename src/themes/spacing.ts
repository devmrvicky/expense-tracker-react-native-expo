// src/theme/spacing.ts

/**
 * Base spacing unit (4px system)
 * All spacing values are multiples of 4
 */
const BASE = 4;

export const spacing = {
  // Absolute values (recommended)
  none: 0,
  xs: BASE * 1, // 4
  sm: BASE * 2, // 8
  md: BASE * 3, // 12
  lg: BASE * 4, // 16
  xl: BASE * 5, // 20
  xxl: BASE * 6, // 24
  xxxl: BASE * 8, // 32
  huge: BASE * 10, // 40

  // Screen padding
  screenPadding: BASE * 4, // 16
  screenPaddingLg: BASE * 5, // 20

  // Component spacing
  buttonPaddingVertical: BASE * 3, // 12
  buttonPaddingHorizontal: BASE * 4, // 16

  inputPaddingVertical: BASE * 3, // 12
  inputPaddingHorizontal: BASE * 4, // 16

  cardPadding: BASE * 4, // 16
  listItemPadding: BASE * 4, // 16

  // Gaps
  gapXs: BASE * 2, // 8
  gapSm: BASE * 3, // 12
  gapMd: BASE * 4, // 16
  gapLg: BASE * 6, // 24
};
