import type { ThemeConfig } from 'antd';
import { suKeTokens } from './tokens';

/** Backwards-compatible name used by the preview page. */
export const figmaTokens = suKeTokens;

/**
 * Intermediate mapping: project tokens first, Ant Design tokens second.
 * Component-level values intentionally win where Figma specifies a concrete
 * control geometry instead of relying on Ant's derived defaults.
 */
export const suKeTheme: ThemeConfig = {
  token: {
    colorPrimary: suKeTokens.color.brand,
    colorPrimaryHover: suKeTokens.color.brandHover,
    colorPrimaryActive: suKeTokens.color.brandActive,
    colorText: suKeTokens.color.textPrimary,
    colorTextSecondary: suKeTokens.color.textSecondary,
    colorTextTertiary: suKeTokens.color.textTertiary,
    colorTextPlaceholder: suKeTokens.color.textPlaceholder,
    colorTextDisabled: suKeTokens.color.textDisabled,
    colorBgBase: suKeTokens.color.page,
    colorBgContainer: suKeTokens.color.surface,
    colorBorder: suKeTokens.color.border,
    colorError: suKeTokens.color.error,
    colorWarning: suKeTokens.color.warning,
    colorSuccess: suKeTokens.color.success,
    colorInfo: suKeTokens.color.info,
    colorLink: suKeTokens.color.brand,
    fontFamily: suKeTokens.typography.family,
    fontSize: suKeTokens.typography.sizeMd,
    fontSizeSM: suKeTokens.typography.sizeSm,
    fontSizeLG: suKeTokens.typography.sizeLg,
    borderRadius: suKeTokens.radius.md,
    borderRadiusSM: suKeTokens.radius.sm,
    borderRadiusLG: suKeTokens.radius.lg,
    controlHeight: suKeTokens.control.md,
    controlHeightSM: suKeTokens.control.sm,
    controlHeightLG: suKeTokens.control.lg,
    lineHeight: suKeTokens.typography.lineHeightMd / suKeTokens.typography.sizeMd,
    wireframe: false,
  },
  components: {
    Button: {
      fontWeight: suKeTokens.typography.regular,
      borderRadius: suKeTokens.radius.md,
      defaultBorderColor: suKeTokens.color.border,
      defaultColor: suKeTokens.color.textPrimary,
      paddingInline: suKeTokens.spacing.md,
      primaryShadow: 'none',
      defaultShadow: 'none',
    },
    Input: {
      borderRadius: suKeTokens.radius.md,
      activeBorderColor: suKeTokens.color.brand,
      hoverBorderColor: suKeTokens.color.brandHover,
      activeShadow: suKeTokens.shadow.focus,
      paddingInline: suKeTokens.spacing.md,
    },
    Select: {
      borderRadius: suKeTokens.radius.md,
      optionSelectedBg: suKeTokens.color.surfaceHover,
      optionSelectedColor: suKeTokens.color.textPrimary,
      optionActiveBg: suKeTokens.color.surfaceHover,
    },
    Checkbox: {
      colorPrimary: suKeTokens.color.brand,
      colorPrimaryHover: suKeTokens.color.brandHover,
      borderRadiusSM: suKeTokens.radius.xs,
    },
    Tooltip: {
      colorBgSpotlight: suKeTokens.color.tooltip,
      borderRadius: suKeTokens.radius.xs,
      padding: suKeTokens.spacing.sm,
      fontSize: suKeTokens.typography.sizeSm,
    },
    Modal: {
      borderRadiusLG: suKeTokens.radius.lg,
      titleColor: suKeTokens.color.textPrimary,
      contentBg: suKeTokens.color.surface,
      headerBg: suKeTokens.color.surface,
    },
  },
};
