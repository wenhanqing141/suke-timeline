/**
 * File-level inventory for the SuKe Figma source.
 *
 * The desktop file exposes the full page tree, while the local component
 * catalog is intentionally indexed by component shard. Keeping both scopes
 * here prevents a one-page catalog from being mistaken for the whole file.
 */
export const suKeFigmaManifest = {
  file: {
    key: 'siFKnzcTZCANFZz5mgP2Fw',
    name: '13.数字人&速课_组件库_Web端（温汉清）',
    sourceUrl: 'https://www.figma.com/design/siFKnzcTZCANFZz5mgP2Fw/13.%E6%95%B0%E5%AD%97%E4%BA%BA-%E9%80%9F%E8%AF%BE_%E7%BB%84%E4%BB%B6%E5%BA%93_Web%E7%AB%AF%EF%BC%88温汉清）?node-id=961-5378',
    inspection: 'full-page-tree-read',
  },
  pages: [
    { name: '封面', group: 'cover' },
    { name: '数字人2.0 业务组件', group: 'business' },
    { name: '速课2.0 业务组件', group: 'business' },
    { name: 'Page divider', group: 'divider' },
    { name: 'General 通用', group: 'general' },
    { name: 'Button 按钮', group: 'general', nodeId: '798:1947' },
    { name: 'Icon 图标', group: 'general' },
    { name: 'Menu 菜单', group: 'navigation' },
    { name: 'Pagination 分页', group: 'navigation' },
    { name: 'Tabs 标签页', group: 'navigation', nodeId: '961:5378' },
    { name: 'Data Entry 数据录入', group: 'data-entry' },
    { name: 'Checkbox 复选框', group: 'data-entry' },
    { name: 'DatePicker 日期选择器', group: 'data-entry' },
    { name: 'Input 输入框', group: 'data-entry' },
    { name: 'InputNumber 数字输入框', group: 'data-entry' },
    { name: 'Radio 单选框', group: 'data-entry' },
    { name: 'Select 选择器', group: 'data-entry' },
    { name: 'Slider 滑动条', group: 'data-entry' },
    { name: 'Switch 开关', group: 'data-entry' },
    { name: 'Data Display 数据展示', group: 'data-display' },
    { name: 'Badge 徽标', group: 'data-display' },
    { name: 'Table 表格', group: 'data-display' },
    { name: 'Tag 标签', group: 'data-display' },
    { name: 'Feedback 反馈', group: 'feedback' },
    { name: 'Message 全局提示', group: 'feedback' },
    { name: 'Modal 弹窗', group: 'feedback' },
    { name: 'Tooltip 文字提示', group: 'feedback' },
    { name: 'Other 其他', group: 'other' },
    { name: 'ColorPicker 颜色选择器', group: 'other' },
    { name: 'Scrollbar 滚动条', group: 'other' },
  ],
  localCatalog: {
    directoryEntryCount: 31,
    componentPageCount: 23,
    indexedPage: '通用组件',
    indexedNodeCount: 525,
    componentCount: 524,
    categories: {
      foundation: 234,
      form: 130,
      action: 109,
      'data-display': 46,
      layout: 5,
    },
    refreshPolicy: 'Refresh the component shards when the source library changes.',
  },
  verifiedStyles: {
    colorGroups: ['主题色', '辅助色', '灰度色', '功能色'],
    effectStyles: ['基础投影1', '基础投影2', '中层投影', '高亮投影'],
    verifiedNodeIds: ['1:13316', '1:13093', '1:13219', '1:13610', '1:13611', '1:13930', '1:13969', '1:13972', '1:14065', '1:14449', '994:6604'],
  },
  tokenAudit: {
    variableCollections: 5,
    variableCount: 179,
    aliasCount: 84,
    invalidAliasCount: 0,
    effectStyleCount: 4,
    textStyleCount: 0,
    normalizedScopes: ['文本颜色/text-color-secondary: 移除 STROKE_COLOR'],
  },
} as const;

export type SuKeFigmaManifest = typeof suKeFigmaManifest;

