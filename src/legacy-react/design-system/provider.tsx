import type { CSSProperties, ReactNode } from 'react';
import { ConfigProvider } from 'antd';
import { suKeCssVars } from '../tokens';
import { suKeTheme } from '../theme';

/**
 * Single runtime boundary for generated pages.
 * Ant components read `suKeTheme`; custom Figma-mapped components read the
 * inherited `--suke-*` variables from the same project token source.
 */
export function SuKeDesignSystemProvider({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <ConfigProvider theme={suKeTheme}>
      <div className={className} style={suKeCssVars as CSSProperties}>
        {children}
      </div>
    </ConfigProvider>
  );
}
