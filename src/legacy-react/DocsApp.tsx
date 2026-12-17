import { useEffect, useState, type ReactNode } from 'react';
import { Github, Search, Setting, Translate } from '@icon-park/react';
import { Tag } from 'antd';
import {
  SpecButton,
  SpecBadge,
  SpecCheckbox,
  SpecColorPicker,
  SpecContentCell,
  SpecDatePicker,
  SpecDateMenu,
  SpecCalendarCell,
  SpecCheckboxOption,
  SpecClearButton,
  SpecDropdownList,
  SpecFormLabel,
  SpecIconButton,
  SpecIconCatalog,
  SpecIconWrapper,
  SpecInputNumber,
  SpecInput,
  SpecMenuItem,
  SpecSideNavigationMenu,
  SpecMessage,
  SpecModal,
  SpecOption,
  SpecOutlineButton,
  SpecPagination,
  SpecRadio,
  SpecRadioOption,
  SpecRangeSlider,
  SpecScrollbar,
  SpecSearchInput,
  SpecSelect,
  SpecSlider,
  SpecStepperButton,
  SpecSwitch,
  SpecTable,
  SpecTabs,
  SpecTag,
  SpecTitle,
  SpecYearCell,
  SpecTextButton,
  SpecTextarea,
  SpecTooltip,
  SpecTooltipPreview,
  SuKeDesignSystemProvider,
  suKeDesignVariableCount,
  suKeDesignVariableGroups,
  suKeFigmaVariableCount,
  suKeTokens,
} from './design-system';
import { suKeFigmaManifest } from './figmaManifest';
import type { DatePickerVariantState } from './figmaVariantMatrix';

type DocKey =
  | 'overview' | 'tokens' | 'mapping'
  | 'button' | 'icon' | 'navigation' | 'icon-button' | 'outline-button' | 'text-button' | 'menu' | 'pagination' | 'form-label' | 'clear-button' | 'option' | 'message' | 'tooltip' | 'modal'
  | 'input' | 'search' | 'textarea' | 'input-number' | 'stepper' | 'radio' | 'radio-option' | 'date-picker' | 'date-menu' | 'calendar-cell' | 'year-cell' | 'select' | 'dropdown' | 'checkbox' | 'checkbox-option' | 'slider' | 'range-slider' | 'switch' | 'color-picker'
  | 'badge' | 'table' | 'content-cell' | 'title' | 'tabs' | 'tag' | 'scrollbar' | 'feedback';

type NavItem = { key: DocKey; label: string };
type NavGroup = { label: string; items: NavItem[] };

const navGroups: NavGroup[] = [
  { label: '基础', items: [{ key: 'overview', label: '组件总览' }, { key: 'tokens', label: '设计变量' }, { key: 'mapping', label: 'Figma 映射' }] },
  { label: '通用', items: [
    { key: 'button', label: 'Button 按钮' },
    { key: 'icon', label: 'Icon 图标' },
  ] },
  { label: '导航', items: [{ key: 'menu', label: 'Menu 菜单' }, { key: 'pagination', label: 'Pagination 分页' }, { key: 'tabs', label: 'Tabs 标签页' }] },
  { label: '数据录入', items: [
    { key: 'checkbox', label: 'Checkbox 复选框' },
    { key: 'date-picker', label: 'DatePicker 日期选择器' },
    { key: 'input', label: 'Input 输入框' },
    { key: 'input-number', label: 'InputNumber 数字输入框' },
    { key: 'radio', label: 'Radio 单选框' },
    { key: 'select', label: 'Select 选择器' },
    { key: 'slider', label: 'Slider 滑动条' },
    { key: 'switch', label: 'Switch 开关' },
  ] },
  { label: '数据展示', items: [
    { key: 'badge', label: 'Badge 徽标' },
    { key: 'table', label: 'Table 表格' },
    { key: 'tag', label: 'Tag 标签' },
  ] },
  { label: '反馈', items: [
    { key: 'message', label: 'Message 全局提示' },
    { key: 'tooltip', label: 'Tooltip 文字提示' },
    { key: 'modal', label: 'Modal 弹窗' },
  ] },
  { label: '其他', items: [
    { key: 'color-picker', label: 'ColorPicker 颜色选择器' },
    { key: 'scrollbar', label: 'Scrollbar 滚动条' },
  ] },
];

const pageMeta: Record<DocKey, { title: string; english: string; description: string }> = {
  overview: { title: '组件总览', english: 'Overview', description: '速课规范组件的统一展示和使用入口。' },
  tokens: { title: '设计变量', english: 'Design Variables', description: 'Figma 视觉规范在代码侧的唯一变量来源。' },
  mapping: { title: 'Figma 映射', english: 'Figma Mapping', description: '从 Figma 节点、变量和资源到代码组件的映射关系。' },
  button: { title: '按钮', english: 'Button', description: '按钮用于开始一个即时操作。' },
  icon: { title: '图标', english: 'Icon', description: '图标用于表达对象、动作和状态。' },
  navigation: { title: '导航', english: 'Navigation', description: '用于在页面层级和内容区域之间导航。' },
  'icon-button': { title: '图标按钮', english: 'IconButton', description: '仅使用图标表达高频操作的按钮。' },
  'outline-button': { title: '描边按钮', english: 'OutlineButton', description: '用于次要操作和低强调操作。' },
  'text-button': { title: '文字按钮', english: 'TextButton', description: '无容器背景的轻量操作按钮。' },
  menu: { title: '菜单', english: 'Menu', description: '用于在侧边导航中组织分组和菜单项。' },
  pagination: { title: '分页器', english: 'Pagination', description: '用于在多页数据之间切换。' },
  'form-label': { title: '字段标签', english: 'FormLabel', description: '用于标识表单字段及其必填和说明信息。' },
  'clear-button': { title: '清除按钮', english: 'ClearButton', description: '用于清除输入、选择或筛选内容。' },
  input: { title: '输入框', english: 'Input', description: '通过键盘输入或编辑文本内容。' },
  search: { title: '搜索框', english: 'Search', description: '用于输入关键词并执行搜索。' },
  textarea: { title: '多行输入', english: 'Textarea', description: '用于输入较长的多行文本。' },
  'input-number': { title: '数字输入', english: 'InputNumber', description: '用于输入和调整数值。' },
  stepper: { title: '步进按钮', english: 'Stepper', description: '用于调整数字输入框中的数值。' },
  radio: { title: '单选框', english: 'Radio', description: '用于在互斥选项中选择一项。' },
  'radio-option': { title: '单选项', english: 'RadioOption', description: '带文本标签的单选项组合。' },
  'date-picker': { title: '日期选择', english: 'DatePicker', description: '用于选择日期，支持展开日历面板。' },
  'date-menu': { title: '日期选择菜单', english: 'DateMenu', description: '日期、年份和月份的选择面板。' },
  'calendar-cell': { title: '日历单元', english: 'CalendarCell', description: '日历面板中的日期单元状态。' },
  'year-cell': { title: '年份单元', english: 'YearCell', description: '年份选择面板中的年份单元状态。' },
  select: { title: '选择器', english: 'Select', description: '从选项集合中选择一个或多个值。' },
  dropdown: { title: '下拉列表', english: 'Dropdown', description: '用于展示可选择的列表项。' },
  option: { title: '下拉列表项', english: 'Option', description: '下拉列表中的单个选择项。' },
  checkbox: { title: '复选框', english: 'Checkbox', description: '用于在多个选项中选择任意数量的选项。' },
  'checkbox-option': { title: '复选项', english: 'CheckboxOption', description: '带文本标签的复选项组合。' },
  slider: { title: '滑块', english: 'Slider', description: '用于在连续数值范围内选择值。' },
  'range-slider': { title: '滑动条', english: 'RangeSlider', description: '用于在水平或垂直轨道上调整数值。' },
  switch: { title: '开关', english: 'Switch', description: '用于切换一个即时生效的布尔状态。' },
  'color-picker': { title: '颜色选择', english: 'ColorPicker', description: '用于选择颜色和透明度。' },
  badge: { title: '徽标', english: 'Badge', description: '用于标记数量或状态。' },
  table: { title: '表格', english: 'Table', description: '用于展示结构化的多行数据。' },
  'content-cell': { title: '内容单元格', english: 'ContentCell', description: '表格和数据列表中的内容单元格状态。' },
  title: { title: '标题', english: 'Title', description: '用于页面和区块的层级标题。' },
  tabs: { title: '标签页', english: 'Tabs', description: '用于在同一层级的内容视图之间切换。' },
  tag: { title: '标签', english: 'Tag', description: '用于标记分类、属性或状态。' },
  scrollbar: { title: '滚动条', english: 'Scrollbar', description: '用于展示可滚动区域的滚动位置。' },
  message: { title: '全局提示', english: 'Message', description: '用于反馈操作结果和即时状态。' },
  tooltip: { title: '文字提示', english: 'Tooltip', description: '用于补充说明和解释信息。' },
  modal: { title: '弹窗', english: 'Modal', description: '用于承载需要用户确认或集中处理的内容。' },
  feedback: { title: '反馈', english: 'Feedback', description: '反馈组件组合预览。' },
};

const tocItems = [
  ['usage', '何时使用'],
  ['examples', '代码演示'],
  ['api', 'API'],
  ['tokens', '设计变量'],
] as const;

function Header({ active, query, onQueryChange }: { active: DocKey; query: string; onQueryChange: (value: string) => void }) {
  return (
    <header className="docs-header">
      <div className="docs-brand">
        <span className="docs-brand__mark">速</span>
        <span className="docs-brand__name">速课组件库</span>
        <span className="docs-brand__version">v0.2</span>
      </div>
      <nav className="docs-header__nav" aria-label="主导航">
        <a className={active !== 'tokens' && active !== 'mapping' ? 'is-active' : ''} href="#overview">组件</a>
        <a className={active === 'tokens' ? 'is-active' : ''} href="#tokens">设计变量</a>
        <a className={active === 'mapping' ? 'is-active' : ''} href="#mapping">Figma 映射</a>
      </nav>
      <div className="docs-header__actions">
        <label className="docs-search">
          <Search size={16} strokeWidth={3} />
          <input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="搜索组件" aria-label="搜索组件" />
          <kbd>⌘ K</kbd>
        </label>
        <button className="docs-icon-button" type="button" aria-label="切换语言" title="切换语言"><Translate size={18} strokeWidth={2.5} /></button>
        <button className="docs-icon-button" type="button" aria-label="查看代码仓库" title="查看代码仓库"><Github size={18} strokeWidth={2.5} /></button>
      </div>
    </header>
  );
}

function Sidebar({ active, query, onSelect }: { active: DocKey; query: string; onSelect: (key: DocKey) => void }) {
  const normalizedQuery = query.trim().toLowerCase();
  return (
    <aside className="docs-sidebar" aria-label="组件导航">
      <div className="docs-sidebar__intro"><strong>组件</strong></div>
      <div className="docs-nav">
        {navGroups.map((group) => {
          const items = group.items.filter((item) => !normalizedQuery || item.label.toLowerCase().includes(normalizedQuery));
          if (!items.length) return null;
          return <section className="docs-nav__group" key={group.label}><h2>{group.label}</h2>{items.map((item) => <button key={item.key} type="button" className={`docs-nav__item${active === item.key ? ' is-active' : ''}`} onClick={() => onSelect(item.key)}><span>{item.label}</span></button>)}</section>;
        })}
        {!navGroups.some((group) => group.items.some((item) => !normalizedQuery || item.label.toLowerCase().includes(normalizedQuery))) && <div className="docs-nav__empty">没有匹配的组件</div>}
      </div>
    </aside>
  );
}

function Toc({ active }: { active: DocKey }) {
  const items = active === 'tokens'
    ? [['tokens', '设计变量']] as const
    : active === 'mapping'
      ? [['usage', '映射说明'], ['examples', '生成链路']] as const
      : active === 'overview'
        ? [['usage', '组件总览'], ['examples', '组件目录']] as const
        : active === 'button'
          ? [['usage', '基本信息'], ['button-fill', '填充按钮'], ['button-outline', '描边按钮'], ['button-text', '文字按钮'], ['button-icon', '图标按钮'], ['api', 'API'], ['tokens', '设计变量']] as const
        : active === 'input-number'
          ? [['usage', '基本信息'], ['input-number-interaction', '交互预览'], ['input-number-stepper', '步骤器组件'], ['input-number-states', '交互状态'], ['api', 'API'], ['tokens', '设计变量']] as const
        : active === 'message'
          ? [['usage', '基本信息'], ['message-variants', '消息状态'], ['api', 'API'], ['tokens', '设计变量']] as const
        : active === 'icon'
          ? [['usage', '基本信息'], ['icon-wrapper', '图标包裹层'], ['icon-linear', '线性图标'], ['icon-filled', '面性图标'], ['icon-skeuomorphic', '拟物图标'], ['api', 'API'], ['tokens', '设计变量']] as const
        : active === 'menu'
          ? [['usage', '基本信息'], ['menu-item', '菜单项'], ['menu-navigation', '侧边导航菜单'], ['api', 'API'], ['tokens', '设计变量']] as const
        : active === 'date-picker'
          ? [['usage', '基本信息'], ['date-picker-field', '日期选择器'], ['date-picker-year', '年份单元'], ['date-picker-cell', '日期单元'], ['date-picker-menu', '日期菜单'], ['api', 'API'], ['tokens', '设计变量']] as const
        : active === 'input'
          ? [['usage', '基本信息'], ['input-basic', '基础输入框'], ['input-search', '搜索框'], ['input-textarea', '多行输入'], ['api', 'API'], ['tokens', '设计变量']] as const
        : active === 'radio'
          ? [['usage', '基本信息'], ['radio-interaction', '交互预览'], ['radio-control', '单选框'], ['radio-labeled-option', '单选项'], ['radio-group', '单选项组合'], ['api', 'API'], ['tokens', '设计变量']] as const
        : active === 'switch'
          ? [['usage', '基本信息'], ['switch-interaction', '交互预览'], ['switch-control', '开关'], ['api', 'API'], ['tokens', '设计变量']] as const
        : active === 'tabs'
          ? [['usage', '基本信息'], ['tabs-standard', '普通型'], ['tabs-text', '文本型'], ['tabs-capsule', '胶囊型'], ['tabs-capsule-group', '胶囊型组合'], ['api', 'API'], ['tokens', '设计变量']] as const
        : active === 'tooltip'
          ? [['usage', '基本信息'], ['tooltip-interaction', '交互预览'], ['tooltip-positions', '位置状态'], ['api', 'API'], ['tokens', '设计变量']] as const
        : tocItems;
  return <aside className="docs-toc" aria-label="页面目录"><span className="docs-toc__title">本页内容</span>{items.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</aside>;
}

function DemoSection({ title, children, code, id = 'examples' }: { title: string; children: ReactNode; code?: string; id?: string }) {
  const [codeOpen, setCodeOpen] = useState(false);
  const codeId = `${id}-code`;
  return (
    <section className="docs-section" id={id}>
      <div className="docs-section__heading"><h2>{title}</h2>{code && <button type="button" className="docs-code-toggle" aria-expanded={codeOpen} aria-controls={codeId} onClick={() => setCodeOpen((value) => !value)}>{codeOpen ? '收起代码' : '展开代码'}</button>}</div>
      <div className="docs-demo">{children}</div>
      {codeOpen && code && <pre className="docs-code" id={codeId}><code>{code}</code></pre>}
    </section>
  );
}

type FillButtonVariant = { tone: 'theme' | 'dark' | 'gray' | 'light' | 'plain' | 'red'; state: 'default' | 'hover' | 'disabled' | 'loading' | 'selected'; size: 'large' | 'medium'; label: string };
type OutlineButtonVariant = { color: 'gray' | 'blue' | 'red'; state: 'default' | 'hover' | 'selected' | 'disabled'; size: 'large' | 'small'; fill?: boolean; label: string };
type TextButtonVariant = { color: 'gray' | 'theme' | 'red'; state: 'default' | 'hover' | 'selected' | 'disabled'; size: 'large' | 'medium' | 'small'; vertical?: boolean; label: string };
type IconButtonVariant = { size: 24 | 28 | 30 | 36; state: 'default' | 'hover' | 'selected' | 'disabled'; outlined?: boolean; dark?: boolean; theme?: boolean; red?: boolean; grayBackground?: boolean; floating?: boolean; label: string };

const fillButtonGroups: Array<{ title: string; variants: FillButtonVariant[] }> = [
  { title: '主题色 · 大', variants: [
    { tone: 'theme', state: 'default', size: 'large', label: '默认' }, { tone: 'theme', state: 'hover', size: 'large', label: '悬停' },
    { tone: 'theme', state: 'disabled', size: 'large', label: '禁用' }, { tone: 'theme', state: 'loading', size: 'large', label: '加载中' },
  ] },
  { title: '深色 · 大', variants: [
    { tone: 'dark', state: 'default', size: 'large', label: '默认' }, { tone: 'dark', state: 'hover', size: 'large', label: '悬停' },
    { tone: 'dark', state: 'disabled', size: 'large', label: '禁用' }, { tone: 'dark', state: 'loading', size: 'large', label: '加载中' },
  ] },
  { title: '灰色 · 大', variants: [
    { tone: 'gray', state: 'default', size: 'large', label: '默认' }, { tone: 'gray', state: 'hover', size: 'large', label: '悬停' },
    { tone: 'gray', state: 'selected', size: 'large', label: '选中' }, { tone: 'gray', state: 'disabled', size: 'large', label: '禁用' }, { tone: 'gray', state: 'loading', size: 'large', label: '加载中' },
  ] },
  { title: '浅色 · 大', variants: [
    { tone: 'light', state: 'default', size: 'large', label: '默认' }, { tone: 'light', state: 'hover', size: 'large', label: '悬停' },
    { tone: 'light', state: 'selected', size: 'large', label: '选中' }, { tone: 'light', state: 'loading', size: 'large', label: '加载中' },
  ] },
  { title: '无背景 · 大', variants: [
    { tone: 'plain', state: 'default', size: 'large', label: '默认' }, { tone: 'plain', state: 'hover', size: 'large', label: '悬停' }, { tone: 'plain', state: 'selected', size: 'large', label: '选中' },
  ] },
  { title: '红色 · 大 / 中', variants: [
    { tone: 'red', state: 'default', size: 'large', label: '默认 · 大' }, { tone: 'red', state: 'hover', size: 'large', label: '悬停 · 大' },
    { tone: 'red', state: 'default', size: 'medium', label: '默认 · 中' }, { tone: 'red', state: 'hover', size: 'medium', label: '悬停 · 中' },
  ] },
];

const outlineButtonGroups: Array<{ title: string; variants: OutlineButtonVariant[] }> = [
  { title: '灰色 · 大', variants: [
    { color: 'gray', state: 'default', size: 'large', label: '默认' }, { color: 'gray', state: 'hover', size: 'large', label: '悬停' },
    { color: 'gray', state: 'selected', size: 'large', label: '选中' }, { color: 'gray', state: 'selected', size: 'large', fill: true, label: '选中 · 填充' }, { color: 'gray', state: 'disabled', size: 'large', label: '禁用' },
  ] },
  { title: '蓝色 · 大', variants: [{ color: 'blue', state: 'default', size: 'large', label: '默认' }, { color: 'blue', state: 'hover', size: 'large', label: '悬停' }] },
  { title: '红色 · 大', variants: [{ color: 'red', state: 'default', size: 'large', label: '默认' }, { color: 'red', state: 'hover', size: 'large', label: '悬停' }] },
  { title: '红色 · 小', variants: [{ color: 'red', state: 'default', size: 'small', label: '默认' }, { color: 'red', state: 'hover', size: 'small', label: '悬停' }] },
];

const textButtonGroups: Array<{ title: string; variants: TextButtonVariant[] }> = [
  { title: '灰色 · 左右 · 大', variants: [{ color: 'gray', state: 'default', size: 'large', label: '默认' }, { color: 'gray', state: 'hover', size: 'large', label: '悬停' }] },
  { title: '灰色 · 左右 · 中', variants: [
    { color: 'gray', state: 'default', size: 'medium', label: '默认' }, { color: 'gray', state: 'hover', size: 'medium', label: '悬停' }, { color: 'gray', state: 'selected', size: 'medium', label: '选中' }, { color: 'gray', state: 'disabled', size: 'medium', label: '禁用' },
  ] },
  { title: '主题色 · 左右 · 中', variants: [{ color: 'theme', state: 'default', size: 'medium', label: '默认' }, { color: 'theme', state: 'hover', size: 'medium', label: '悬停' }, { color: 'theme', state: 'disabled', size: 'medium', label: '禁用' }] },
  { title: '灰色 · 上下 · 中', variants: [{ color: 'gray', state: 'default', size: 'medium', vertical: true, label: '默认' }, { color: 'gray', state: 'hover', size: 'medium', vertical: true, label: '悬停' }, { color: 'gray', state: 'selected', size: 'medium', vertical: true, label: '选中' }] },
  { title: '红色 · 左右 · 中', variants: [{ color: 'red', state: 'default', size: 'medium', label: '默认' }, { color: 'red', state: 'hover', size: 'medium', label: '悬停' }] },
  { title: '灰色 · 左右 · 小', variants: [{ color: 'gray', state: 'default', size: 'small', label: '默认' }, { color: 'gray', state: 'hover', size: 'small', label: '悬停' }, { color: 'gray', state: 'disabled', size: 'small', label: '禁用' }] },
  { title: '主题色 · 左右 · 小', variants: [{ color: 'theme', state: 'default', size: 'small', label: '默认' }, { color: 'theme', state: 'hover', size: 'small', label: '悬停' }, { color: 'theme', state: 'disabled', size: 'small', label: '禁用' }] },
  { title: '红色 · 左右 · 小', variants: [{ color: 'red', state: 'default', size: 'small', label: '默认' }, { color: 'red', state: 'hover', size: 'small', label: '悬停' }] },
];

const iconButtonGroups: Array<{ title: string; variants: IconButtonVariant[] }> = [
  { title: '24 × 24 · 基础', variants: [
    { size: 24, state: 'default', label: '默认' }, { size: 24, state: 'hover', label: '悬停' }, { size: 24, state: 'hover', grayBackground: true, label: '悬停 · 灰色背景' }, { size: 24, state: 'selected', label: '选中' }, { size: 24, state: 'disabled', label: '禁用' },
  ] },
  { title: '28 × 28 · 基础', variants: [{ size: 28, state: 'default', label: '默认' }, { size: 28, state: 'hover', label: '悬停' }, { size: 28, state: 'selected', label: '选中' }] },
  { title: '30 × 30 · 基础', variants: [{ size: 30, state: 'default', label: '默认' }, { size: 30, state: 'hover', label: '悬停' }, { size: 30, state: 'selected', label: '选中' }, { size: 30, state: 'disabled', label: '禁用' }] },
  { title: '24 × 24 · 悬浮', variants: [{ size: 24, state: 'default', floating: true, label: '默认' }, { size: 24, state: 'hover', floating: true, label: '悬停' }] },
  { title: '24 × 24 · 描边', variants: [{ size: 24, state: 'default', outlined: true, label: '默认' }, { size: 24, state: 'hover', outlined: true, label: '悬停' }] },
  { title: '28 × 28 · 描边', variants: [{ size: 28, state: 'default', outlined: true, label: '默认' }, { size: 28, state: 'hover', outlined: true, label: '悬停' }] },
  { title: '36 × 36 · 描边', variants: [{ size: 36, state: 'default', outlined: true, label: '默认' }, { size: 36, state: 'hover', outlined: true, label: '悬停' }, { size: 36, state: 'selected', outlined: true, label: '选中' }, { size: 36, state: 'disabled', outlined: true, label: '禁用' }] },
  { title: '36 × 36 · 基础', variants: [{ size: 36, state: 'default', label: '默认' }, { size: 36, state: 'hover', label: '悬停' }, { size: 36, state: 'selected', label: '选中' }, { size: 36, state: 'disabled', label: '禁用' }] },
  { title: '36 × 36 · 悬浮', variants: [{ size: 36, state: 'default', floating: true, label: '默认' }, { size: 36, state: 'hover', floating: true, label: '悬停' }] },
  { title: '24 × 24 · 深色', variants: [{ size: 24, state: 'default', dark: true, label: '默认' }, { size: 24, state: 'hover', dark: true, label: '悬停' }] },
  { title: '36 × 36 · 深色', variants: [{ size: 36, state: 'default', dark: true, label: '默认' }, { size: 36, state: 'hover', dark: true, label: '悬停' }, { size: 36, state: 'disabled', dark: true, label: '禁用' }] },
  { title: '36 × 36 · 主题色', variants: [{ size: 36, state: 'default', theme: true, label: '默认' }, { size: 36, state: 'hover', theme: true, label: '悬停' }, { size: 36, state: 'disabled', theme: true, label: '禁用' }] },
  { title: '36 × 36 · 红色', variants: [{ size: 36, state: 'default', red: true, label: '默认' }, { size: 36, state: 'hover', red: true, label: '悬停' }, { size: 36, state: 'disabled', red: true, label: '禁用' }] },
];

function ButtonVariantGroup({ title, children }: { title: string; children: ReactNode }) {
  return <div className="button-variant-group"><div className="docs-demo__label">{title}</div><div className="button-variant-group__items">{children}</div></div>;
}

function ButtonPage({ onOpenModal: _onOpenModal }: { onOpenModal: () => void }) {
  const meta = pageMeta.button;
  return <>
    <PageIntro meta={meta} />
    <DemoSection id="button-fill" title="填充按钮" code={'import { SpecButton } from \'./design-system\';\n\n<SpecButton tone="theme" />'}>
      <div className="button-variant-groups">{fillButtonGroups.map((group) => <ButtonVariantGroup key={group.title} title={group.title}>{group.variants.map((variant) => <div className="button-variant" key={`${variant.tone}-${variant.state}-${variant.size}`}><SpecButton tone={variant.tone} state={variant.state} size={variant.size}>按钮名称</SpecButton><span>{variant.label}</span></div>)}</ButtonVariantGroup>)}</div>
    </DemoSection>
    <DemoSection id="button-outline" title="描边按钮" code={'import { SpecOutlineButton } from \'./design-system\';\n\n<SpecOutlineButton color="gray" />'}>
      <div className="button-variant-groups">{outlineButtonGroups.map((group) => <ButtonVariantGroup key={group.title} title={group.title}>{group.variants.map((variant) => <div className="button-variant" key={`${variant.color}-${variant.state}-${variant.size}-${variant.fill ? 'filled' : 'outline'}`}><SpecOutlineButton color={variant.color} state={variant.state} size={variant.size} fill={variant.fill}>按钮名称</SpecOutlineButton><span>{variant.label}</span></div>)}</ButtonVariantGroup>)}</div>
    </DemoSection>
    <DemoSection id="button-text" title="文字按钮" code={'import { SpecTextButton } from \'./design-system\';\n\n<SpecTextButton color="theme" />'}>
      <div className="button-variant-groups">{textButtonGroups.map((group) => <ButtonVariantGroup key={group.title} title={group.title}>{group.variants.map((variant) => <div className="button-variant" key={`${variant.color}-${variant.state}-${variant.size}-${variant.vertical ? 'vertical' : 'horizontal'}`}><SpecTextButton color={variant.color} state={variant.state} size={variant.size} vertical={variant.vertical}>{variant.vertical ? '按钮' : '按钮名称'}</SpecTextButton><span>{variant.label}</span></div>)}</ButtonVariantGroup>)}</div>
    </DemoSection>
    <DemoSection id="button-icon" title="图标按钮" code={'import { SpecIconButton } from \'./design-system\';\n\n<SpecIconButton />'}>
      <div className="button-variant-groups">{iconButtonGroups.map((group) => <ButtonVariantGroup key={group.title} title={group.title}>{group.variants.map((variant) => <div className="button-variant button-variant--icon" key={`${variant.size}-${variant.state}-${variant.outlined ? 'outlined' : 'plain'}-${variant.floating ? 'floating' : 'static'}-${variant.dark ? 'dark' : ''}-${variant.theme ? 'theme' : ''}-${variant.red ? 'red' : ''}-${variant.grayBackground ? 'gray' : ''}`}><SpecIconButton size={variant.size} state={variant.state} outlined={variant.outlined} dark={variant.dark} theme={variant.theme} red={variant.red} grayBackground={variant.grayBackground} floating={variant.floating} /><span>{variant.label}</span></div>)}</ButtonVariantGroup>)}</div>
    </DemoSection>
    <ApiSection rows={apiRowsByDoc.button ?? defaultApiRows} />
    <TokenSection rows={[['color.brand', suKeTokens.color.brand], ['radius.md', `${suKeTokens.radius.md}px`], ['control.md', `${suKeTokens.control.md}px`]]} />
  </>;
}

function InputNumberPage() {
  const meta = pageMeta['input-number'];
  return <>
    <PageIntro meta={meta} />
    <DemoSection id="input-number-interaction" title="交互预览" code={'import { SpecInputNumber } from \'./design-system\';\n\n<SpecInputNumber value={888} />'}>
      <div className="button-variant-groups input-variant-groups">
        <ButtonVariantGroup title="240 × 36 · 可交互">
          <div className="button-variant input-variant"><SpecInputNumber value={888} /><span>可交互</span></div>
        </ButtonVariantGroup>
      </div>
    </DemoSection>
    <DemoSection id="input-number-stepper" title="步骤器组件" code={'import { SpecStepperButton } from \'./design-system\';\n\n<SpecStepperButton direction="up" />'}>
      <div className="button-variant-groups">
        <ButtonVariantGroup title="28 × 18 · 状态">
          <div className="button-variant button-variant--icon"><SpecStepperButton direction="up" /><span>默认 · 增加</span></div>
          <div className="button-variant button-variant--icon"><SpecStepperButton direction="down" /><span>默认 · 减少</span></div>
          <div className="button-variant button-variant--icon"><SpecStepperButton direction="up" state="hover" /><span>悬停 · 增加</span></div>
          <div className="button-variant button-variant--icon"><SpecStepperButton direction="down" state="hover" /><span>悬停 · 减少</span></div>
          <div className="button-variant button-variant--icon"><SpecStepperButton direction="up" disabled /><span>禁用 · 增加</span></div>
          <div className="button-variant button-variant--icon"><SpecStepperButton direction="down" disabled /><span>禁用 · 减少</span></div>
        </ButtonVariantGroup>
      </div>
    </DemoSection>
    <DemoSection id="input-number-states" title="交互状态" code={'import { SpecInputNumber } from \'./design-system\';\n\n<SpecInputNumber previewState="hover" />'}>
      <div className="button-variant-groups input-variant-groups">
        <ButtonVariantGroup title="240 × 36 · 状态">
          <div className="button-variant input-variant"><SpecInputNumber value={null} previewState="default" /><span>默认 · 空值</span></div>
          <div className="button-variant input-variant"><SpecInputNumber value={888} previewState="default" /><span>默认 · 已输入</span></div>
          <div className="button-variant input-variant"><SpecInputNumber value={null} previewState="hover" /><span>悬停 · 空值</span></div>
          <div className="button-variant input-variant"><SpecInputNumber value={888} previewState="hover" /><span>悬停 · 已输入</span></div>
          <div className="button-variant input-variant"><SpecInputNumber value={null} previewState="focus" /><span>聚焦 · 空值</span></div>
          <div className="button-variant input-variant"><SpecInputNumber value={888} previewState="focus" /><span>聚焦 · 已输入</span></div>
          <div className="button-variant input-variant"><SpecInputNumber value={null} previewState="focus-hover" /><span>聚焦悬停 · 空值</span></div>
          <div className="button-variant input-variant"><SpecInputNumber value={888} previewState="focus-hover" /><span>聚焦悬停 · 已输入</span></div>
          <div className="button-variant input-variant"><SpecInputNumber value={888} previewState="selection" /><span>选中 · 已输入</span></div>
          <div className="button-variant input-variant"><SpecInputNumber value={888} previewState="selection-hover" /><span>选中悬停 · 已输入</span></div>
          <div className="button-variant input-variant"><SpecInputNumber value={null} previewState="disabled" disabled /><span>禁用 · 空值</span></div>
          <div className="button-variant input-variant"><SpecInputNumber value={888} previewState="disabled" disabled /><span>禁用 · 已输入</span></div>
        </ButtonVariantGroup>
      </div>
    </DemoSection>
    <ApiSection rows={apiRowsByDoc['input-number'] ?? defaultApiRows} />
    <TokenSection rows={[['color.border', suKeTokens.color.border], ['color.textPrimary', suKeTokens.color.textPrimary], ['control.md', `${suKeTokens.control.md}px`]]} />
  </>;
}

function MessagePage() {
  const meta = pageMeta.message;
  return <>
    <PageIntro meta={meta} />
    <DemoSection id="message-variants" title="消息状态" code={'import { SpecMessage } from \'./design-system\';\n\n<SpecMessage type="success" />'}>
      <div className="button-variant-groups">
        <ButtonVariantGroup title="消息类型">
          <div className="button-variant"><SpecMessage type="error" /><span>错误提醒</span></div>
          <div className="button-variant"><SpecMessage type="success" /><span>操作成功</span></div>
        </ButtonVariantGroup>
      </div>
    </DemoSection>
    <ApiSection rows={apiRowsByDoc.message ?? defaultApiRows} />
    <TokenSection rows={[['color.warning', suKeTokens.color.warning], ['color.success', suKeTokens.color.success], ['component.messageHeight', `${suKeTokens.component.messageHeight}px`], ['component.messageIcon', `${suKeTokens.component.messageIconWidth} × ${suKeTokens.component.messageIconHeight}px`], ['radius.message', `${suKeTokens.radius[8]}px`], ['shadow.middle', suKeTokens.shadow.middle]]} />
  </>;
}

function SwitchPage() {
  const meta = pageMeta.switch;
  const [enabled, setEnabled] = useState(false);
  return <>
    <PageIntro meta={meta} />
    <DemoSection id="switch-interaction" title="交互预览" code={'import { SpecSwitch } from \'./design-system\';\n\n<SpecSwitch onChange={setEnabled} />'}>
      <div className="docs-demo__row docs-demo__row--wrap"><div className="button-variant"><SpecSwitch checked={enabled} onChange={setEnabled} /><span>{enabled ? '已开启' : '未开启'}</span></div></div>
    </DemoSection>
    <DemoSection id="switch-control" title="开关" code={'import { SpecSwitch } from \'./design-system\';\n\n<SpecSwitch checked state="default" />'}>
      <div className="button-variant-groups switch-variant-groups"><ButtonVariantGroup title="34 × 18 · 状态矩阵">
        <div className="button-variant button-variant--icon"><SpecSwitch state="default" interactive={false} /><span>默认关闭</span></div>
        <div className="button-variant button-variant--icon"><SpecSwitch checked state="default" interactive={false} /><span>默认开启</span></div>
        <div className="button-variant button-variant--icon"><SpecSwitch state="hover" interactive={false} /><span>悬停关闭</span></div>
        <div className="button-variant button-variant--icon"><SpecSwitch checked state="hover" interactive={false} /><span>悬停开启</span></div>
        <div className="button-variant button-variant--icon"><SpecSwitch state="disabled" disabled interactive={false} /><span>禁用关闭</span></div>
        <div className="button-variant button-variant--icon"><SpecSwitch checked state="disabled" disabled interactive={false} /><span>禁用开启</span></div>
      </ButtonVariantGroup></div>
    </DemoSection>
    <ApiSection rows={apiRowsByDoc.switch ?? defaultApiRows} />
    <TokenSection rows={[['color.brand', suKeTokens.color.brand], ['color.border', suKeTokens.color.border], ['component.switchWidth', `${suKeTokens.component.switchWidth}px`], ['component.switchHeight', `${suKeTokens.component.switchHeight}px`]]} />
  </>;
}

function RadioOptionGroupPreview() {
  const [selected, setSelected] = useState(1);
  const labels = ['选项一', '选项二', '选项三'];
  return <div className="radio-option-group-preview" role="radiogroup" aria-label="单选项组合">
    {labels.map((label, index) => <SpecRadioOption key={label} label={label} checked={selected === index} interactive onChange={() => setSelected(index)} />)}
  </div>;
}

function RadioPage() {
  const meta = pageMeta.radio;
  return <>
    <PageIntro meta={meta} />
    <DemoSection id="radio-interaction" title="交互预览" code={'import { SpecRadio, SpecRadioOption } from \'./design-system\';\n\n<SpecRadio allowUncheck />\n<SpecRadioOption interactive allowUncheck />'}>
      <div className="docs-demo__row docs-demo__row--wrap"><SpecRadio allowUncheck /><SpecRadioOption label="可交互单选项" interactive allowUncheck /></div>
    </DemoSection>
    <DemoSection id="radio-control" title="单选框" code={'import { SpecRadio } from \'./design-system\';\n\n<SpecRadio checked />'}>
      <div className="button-variant-groups radio-variant-groups"><ButtonVariantGroup title="16 × 16 · 状态矩阵">
        <div className="button-variant button-variant--icon"><SpecRadio state="default" interactive={false} /><span>默认未选</span></div>
        <div className="button-variant button-variant--icon"><SpecRadio state="hover" interactive={false} /><span>悬停未选</span></div>
        <div className="button-variant button-variant--icon"><SpecRadio disabled state="disabled" interactive={false} /><span>禁用未选</span></div>
        <div className="button-variant button-variant--icon"><SpecRadio checked state="default" interactive={false} /><span>默认已选</span></div>
        <div className="button-variant button-variant--icon"><SpecRadio checked disabled state="disabled" interactive={false} /><span>禁用已选</span></div>
      </ButtonVariantGroup></div>
    </DemoSection>
    <DemoSection id="radio-labeled-option" title="单选项" code={'import { SpecRadioOption } from \'./design-system\';\n\n<SpecRadioOption info />'}>
      <div className="button-variant-groups radio-variant-groups"><ButtonVariantGroup title="带文本 · 状态矩阵">
        <div className="button-variant"><SpecRadioOption /><span>默认未选</span></div>
        <div className="button-variant"><SpecRadioOption state="hover" label="单选项" /><span>悬停未选</span></div>
        <div className="button-variant"><SpecRadioOption checked label="单选项" /><span>默认已选</span></div>
        <div className="button-variant"><SpecRadioOption disabled state="disabled" label="单选项" /><span>禁用未选</span></div>
        <div className="button-variant"><SpecRadioOption checked disabled state="disabled" label="单选项" /><span>禁用已选</span></div>
      </ButtonVariantGroup>
      <ButtonVariantGroup title="带 info · 状态矩阵">
        <div className="button-variant"><SpecRadioOption info /><span>默认未选</span></div>
        <div className="button-variant"><SpecRadioOption state="hover" label="单选项" info /><span>悬停未选</span></div>
        <div className="button-variant"><SpecRadioOption checked label="单选项" info /><span>默认已选</span></div>
        <div className="button-variant"><SpecRadioOption disabled state="disabled" label="单选项" info /><span>禁用未选</span></div>
        <div className="button-variant"><SpecRadioOption checked disabled state="disabled" label="单选项" info /><span>禁用已选</span></div>
      </ButtonVariantGroup></div>
    </DemoSection>
    <DemoSection id="radio-group" title="单选项组合" code={'import { SpecRadioOption } from \'./design-system\';\n\n<SpecRadioOption label="选项一" />\n<SpecRadioOption label="选项二" />'}>
      <RadioOptionGroupPreview />
    </DemoSection>
    <ApiSection rows={apiRowsByDoc.radio ?? defaultApiRows} />
    <TokenSection rows={[['color.border', suKeTokens.color.border], ['color.textPrimary', suKeTokens.color.textPrimary], ['control.md', `${suKeTokens.control.md}px`], ['radius.full', `${suKeTokens.radius.full}px`]]} />
  </>;
}

type DatePickerFieldVariant = { state: DatePickerVariantState; selected?: boolean; label: string };

const datePickerFieldVariants: DatePickerFieldVariant[] = [
  { state: 'default', label: '默认 · 空值' },
  { state: 'default', selected: true, label: '默认 · 已选' },
  { state: 'hover', label: '悬停 · 空值' },
  { state: 'hover', selected: true, label: '悬停 · 已选' },
  { state: 'selected', label: '选中 · 空值' },
  { state: 'selected', selected: true, label: '选中 · 已选' },
];

function DatePickerPage() {
  const meta = pageMeta['date-picker'];
  return <>
    <PageIntro meta={meta} />
    <DemoSection id="date-picker-field" title="日期选择器" code={'import { SpecDatePicker } from \'./design-system\';\n\n<SpecDatePicker />'}>
      <div className="button-variant-groups">
        <ButtonVariantGroup title="240 × 36 · 基础状态">
          {datePickerFieldVariants.map((variant) => <div className="button-variant date-picker-variant" key={`${variant.state}-${variant.selected ? 'selected' : 'empty'}`}><SpecDatePicker previewState={variant.state} selected={variant.selected} /><span>{variant.label}</span></div>)}
        </ButtonVariantGroup>
        <ButtonVariantGroup title="交互预览">
          <div className="button-variant date-picker-variant"><SpecDatePicker /><span>可交互</span></div>
        </ButtonVariantGroup>
      </div>
    </DemoSection>
    <DemoSection id="date-picker-year" title="年份单元" code={'import { SpecYearCell } from \'./design-system\';\n\n<SpecYearCell state="selected" />'}>
      <div className="button-variant-groups">
        <ButtonVariantGroup title="年份状态">
          <div className="button-variant date-picker-year-variant"><SpecYearCell /><span>默认</span></div>
          <div className="button-variant date-picker-year-variant"><SpecYearCell state="hover" /><span>悬停</span></div>
          <div className="button-variant date-picker-year-variant"><SpecYearCell state="selected" /><span>选中</span></div>
          <div className="button-variant date-picker-year-variant"><SpecYearCell state="disabled" /><span>禁用</span></div>
        </ButtonVariantGroup>
      </div>
    </DemoSection>
    <DemoSection id="date-picker-cell" title="日期单元" code={'import { SpecCalendarCell } from \'./design-system\';\n\n<SpecCalendarCell state="range-start" />'}>
      <div className="button-variant-groups">
        <ButtonVariantGroup title="36 × 36 · 日期状态">
          <div className="button-variant button-variant--icon date-picker-cell-variant"><SpecCalendarCell /><span>默认</span></div>
          <div className="button-variant button-variant--icon date-picker-cell-variant"><SpecCalendarCell state="hover" /><span>悬停</span></div>
          <div className="button-variant button-variant--icon date-picker-cell-variant"><SpecCalendarCell state="range-start" /><span>范围开始</span></div>
          <div className="button-variant button-variant--icon date-picker-cell-variant"><SpecCalendarCell state="in-range" /><span>范围内</span></div>
          <div className="button-variant button-variant--icon date-picker-cell-variant"><SpecCalendarCell state="range-end" /><span>范围结束</span></div>
          <div className="button-variant button-variant--icon date-picker-cell-variant"><SpecCalendarCell value={30} state="extra" /><span>额外日期</span></div>
          <div className="button-variant button-variant--icon date-picker-cell-variant"><SpecCalendarCell state="disabled" /><span>禁用</span></div>
        </ButtonVariantGroup>
      </div>
    </DemoSection>
    <DemoSection id="date-picker-menu" title="日期菜单" code={'import { SpecDateMenu } from \'./design-system\';\n\n<SpecDateMenu mode="month" />'}>
      <div className="button-variant-groups date-picker-menu-groups">
        <ButtonVariantGroup title="月份面板"><div className="date-picker-menu-variant"><SpecDateMenu mode="month" standalone /></div></ButtonVariantGroup>
        <ButtonVariantGroup title="年份面板"><div className="date-picker-menu-variant"><SpecDateMenu mode="year" standalone /></div></ButtonVariantGroup>
        <ButtonVariantGroup title="月份选择面板"><div className="date-picker-menu-variant"><SpecDateMenu mode="month-select" standalone /></div></ButtonVariantGroup>
      </div>
    </DemoSection>
    <ApiSection rows={apiRowsByDoc['date-picker'] ?? defaultApiRows} />
    <TokenSection rows={[['color.border', suKeTokens.color.border], ['color.textPrimary', suKeTokens.color.textPrimary], ['control.md', `${suKeTokens.control.md}px`]]} />
  </>;
}

function IconPage() {
  const meta = pageMeta.icon;
  return <>
    <PageIntro meta={meta} />
    <DemoSection id="icon-wrapper" title="图标包裹层" code={'import { SpecIconCatalog } from \'./design-system\';\n\n<SpecIconCatalog section="wrapper" />'}>
      <SpecIconCatalog section="wrapper" showHeading={false} />
    </DemoSection>
    <DemoSection id="icon-linear" title="线性图标" code={'<SpecIconCatalog section="线性图标" />'}>
      <SpecIconCatalog section="线性图标" showHeading={false} />
    </DemoSection>
    <DemoSection id="icon-filled" title="面性图标" code={'<SpecIconCatalog section="面性图标" />'}>
      <SpecIconCatalog section="面性图标" showHeading={false} />
    </DemoSection>
    <DemoSection id="icon-skeuomorphic" title="拟物图标" code={'<SpecIconCatalog section="拟物图标" />'}>
      <SpecIconCatalog section="拟物图标" showHeading={false} />
    </DemoSection>
    <ApiSection rows={apiRowsByDoc.icon ?? defaultApiRows} />
    <TokenSection rows={[['color.icon', suKeTokens.color.textPrimary], ['control.md', `${suKeTokens.control.md}px`]]} />
  </>;
}

function MenuPage() {
  const meta = pageMeta.menu;
  return <>
    <PageIntro meta={meta} />
    <DemoSection id="menu-item" title="菜单项" code={'import { SpecMenuItem } from \'./design-system\';\n\n<SpecMenuItem state="selected">菜单项</SpecMenuItem>'}>
      <div className="spec-menu-item-preview">
        <SpecMenuItem state="default">菜单项</SpecMenuItem>
        <SpecMenuItem state="hover">菜单项</SpecMenuItem>
        <SpecMenuItem state="selected">菜单项</SpecMenuItem>
      </div>
    </DemoSection>
    <DemoSection id="menu-navigation" title="侧边导航菜单" code={'import { SpecSideNavigationMenu } from \'./design-system\';\n\n<SpecSideNavigationMenu />'}>
      <SpecSideNavigationMenu />
    </DemoSection>
    <ApiSection rows={apiRowsByDoc.menu ?? defaultApiRows} />
    <TokenSection rows={[['color.brand', suKeTokens.color.brand], ['color.surfaceHover', suKeTokens.color.surfaceHover], ['radius.lg', `${suKeTokens.radius.lg}px`], ['control.lg', `${suKeTokens.control.lg}px`]]} />
  </>;
}

function ApiSection({ rows }: { rows: Array<[string, string, string, string]> }) {
  return <section className="docs-section" id="api"><div className="docs-section__heading"><h2>API</h2></div><div className="docs-table"><div className="docs-table__row docs-table__head"><span>参数</span><span>说明</span><span>类型</span><span>默认值</span></div>{rows.map(([name, description, type, defaultValue]) => <div className="docs-table__row" key={name}><code>{name}</code><span>{description}</span><code>{type}</code><span>{defaultValue}</span></div>)}</div></section>;
}

function TokenSection({ rows }: { rows: Array<[string, string]> }) {
  return <section className="docs-section" id="tokens"><div className="docs-section__heading"><h2>设计变量</h2></div><div className="docs-token-table">{rows.map(([name, value]) => <div key={name}><code>{name}</code><span>{value}</span></div>)}</div></section>;
}

const isColorToken = (value: string | number) => typeof value === 'string' && (/^#(?:[0-9a-f]{3,8})$/i.test(value) || /^(?:rgb|rgba|hsl|hsla)\(/i.test(value) || value === 'transparent');

function DesignVariableCatalog() {
  return <section className="docs-variable-catalog" id="tokens">
    <div className="docs-variable-catalog__summary"><span>{suKeDesignVariableCount} 个合并变量 · 来源 {suKeFigmaVariableCount} 个 Figma 变量 · {suKeDesignVariableGroups.length} 个分类</span></div>
    {suKeDesignVariableGroups.map((group) => <section className="docs-variable-group" key={group.key}>
      <div className="docs-variable-group__heading"><h2>{group.label}</h2><span>{group.items.length}</span></div>
      <div className="docs-variable-table">
        <div className="docs-variable-row docs-variable-row--head"><span>变量名</span><span>变量值</span><span>CSS 变量</span><span>描述</span></div>
        {group.items.map((item) => { const colorValue = item.type === 'COLOR' ? item.resolvedValue : null; const color = typeof colorValue === 'string' && isColorToken(colorValue); const displayValue = item.type === 'FLOAT' ? String(item.value) : String(item.resolvedValue ?? item.value); return <div className="docs-variable-row" key={item.figmaId}><span className="docs-variable-name">{color && <span className="docs-variable-swatch is-color" style={{ background: colorValue }} aria-hidden="true" />}<code>{item.name}</code></span><span className="docs-variable-value">{displayValue}</span><span className="docs-variable-css"><code>{item.codeSyntax ?? '—'}</code></span><span className="docs-variable-description">{item.description}</span></div>; })}
      </div>
    </section>)}
  </section>;
}

function OverviewPage({ onSelect }: { onSelect: (key: DocKey) => void }) {
  const cards: Array<[DocKey, string]> = [
    ['button', 'Button 按钮'],
    ['icon', 'Icon 图标'],
    ['menu', 'Menu 菜单'],
    ['pagination', 'Pagination 分页'],
    ['tabs', 'Tabs 标签页'],
    ['checkbox', 'Checkbox 复选框'],
    ['date-picker', 'DatePicker 日期选择器'],
    ['input', 'Input 输入框'],
    ['input-number', 'InputNumber 数字输入框'],
    ['radio', 'Radio 单选框'],
    ['select', 'Select 选择器'],
    ['slider', 'Slider 滑动条'],
    ['switch', 'Switch 开关'],
    ['badge', 'Badge 徽标'],
    ['table', 'Table 表格'],
    ['tag', 'Tag 标签'],
    ['message', 'Message 全局提示'],
    ['modal', 'Modal 弹窗'],
    ['tooltip', 'Tooltip 文字提示'],
    ['color-picker', 'ColorPicker 颜色选择器'],
    ['scrollbar', 'Scrollbar 滚动条'],
    ['tokens', '设计变量'],
  ];
  return <>
    <section className="docs-hero docs-hero--overview" id="usage"><h1>组件总览</h1><p>速课规范组件与设计变量的统一入口。</p></section>
    <section className="docs-section" id="examples"><div className="docs-section__heading"><h2>组件目录</h2></div><div className="docs-card-grid">{cards.map(([key, title]) => <button type="button" className="docs-component-card" key={key} onClick={() => onSelect(key)}><span className="docs-component-card__icon"><Setting size={18} strokeWidth={2.5} /></span><strong>{title}</strong><span className="docs-component-card__link">查看组件 <span>→</span></span></button>)}</div></section>
  </>;
}

function MappingPage() {
  const steps = [
    ['01', 'Figma 文件', '页面、组件集、变体、变量和资源统一纳入索引。'],
    ['02', '项目 Token', 'primitive、semantic 和 component token 组成唯一视觉来源。'],
    ['03', '主题映射', 'Ant Design 读取 suKeTheme，规范 CSS 读取 --suke-*。'],
    ['04', '组件出口', '通过 design-system 统一导出，供页面和 AI 生成使用。'],
  ];
  return <><section className="docs-hero" id="usage"><span className="docs-eyebrow">IMPLEMENTATION MAP</span><h1>{pageMeta.mapping.title}</h1><p>{pageMeta.mapping.description}</p><div className="docs-hero__meta"><Tag color="processing">{suKeFigmaManifest.localCatalog.componentCount} 个组件索引</Tag><span>{suKeFigmaManifest.verifiedStyles.verifiedNodeIds.length} 个首批精确节点</span></div></section><section className="docs-section" id="examples"><div className="docs-section__heading"><h2>生成链路</h2></div><div className="docs-mapping-flow">{steps.map(([number, title, description]) => <div className="docs-mapping-step" key={number}><span>{number}</span><strong>{title}</strong><p>{description}</p></div>)}</div></section><TokenSection rows={[["source.file", suKeFigmaManifest.file.name], ["source.catalog", `${suKeFigmaManifest.localCatalog.directoryEntryCount} 个目录条目`], ["source.components", `${suKeFigmaManifest.localCatalog.componentCount} 个组件变体`], ["public.entry", "src/design-system/index.ts"]]} /></>;
}

const validDocKeys: DocKey[] = [
  'overview', 'tokens', 'mapping', 'button', 'icon', 'icon-button', 'outline-button', 'text-button', 'menu', 'pagination', 'form-label', 'clear-button', 'message', 'tooltip', 'modal',
  'input', 'search', 'textarea', 'input-number', 'stepper', 'radio', 'radio-option', 'date-picker', 'date-menu', 'calendar-cell', 'year-cell', 'select', 'dropdown', 'option', 'checkbox', 'checkbox-option', 'slider', 'range-slider', 'switch', 'color-picker',
  'badge', 'table', 'content-cell', 'title', 'tabs', 'tag', 'scrollbar', 'feedback',
];

// These keys remain readable for old links, but their content now lives in the parent component page.
const mergedDocAliases: Record<string, DocKey> = {
  'icon-button': 'button', 'outline-button': 'button', 'text-button': 'button',
  search: 'input', textarea: 'input', 'clear-button': 'input',
  stepper: 'input-number', 'radio-option': 'radio',
  'date-menu': 'date-picker', 'calendar-cell': 'date-picker', 'year-cell': 'date-picker',
  dropdown: 'select', option: 'select', 'checkbox-option': 'checkbox', 'range-slider': 'slider',
  'content-cell': 'table',
};
function readDocKey(value: string): DocKey {
  const canonical = mergedDocAliases[value] ?? value;
  return validDocKeys.includes(canonical as DocKey) ? canonical as DocKey : 'overview';
}

type ApiRow = [string, string, string, string];
const defaultApiRows: ApiRow[] = [['children', '组件内容', 'ReactNode', '-']];
const apiRowsByDoc: Partial<Record<DocKey, ApiRow[]>> = {
  button: [['tone', '按钮主题', 'theme | dark | gray | light | plain | red', 'theme'], ['state', '设计稿状态', 'default | hover | disabled | loading | selected', 'default'], ['size', '按钮尺寸', 'large | medium', 'large']],
  menu: [['state', '菜单项状态', 'default | hover | selected', 'default'], ['children', '菜单项文本', 'ReactNode', '菜单项'], ['groups', '侧边导航分组', 'SideNavigationGroup[]', 'Figma 默认分组']],
  pagination: [['current', '当前页码', 'number', '1'], ['total', '数据总条数', 'number', '100'], ['pageSize', '每页条数', 'number', '20'], ['pageCount', '总页数覆盖值', 'number', '-'], ['onChange', '页码变化回调', '(page: number) => void', '-'], ['onPageSizeChange', '每页条数变化回调', '(pageSize: number) => void', '-']],
  input: [['placeholder', '占位文本', 'string', '请输入'], ['error', '错误状态', 'boolean', 'false'], ['required', '显示必填标记', 'boolean', 'false'], ['showCount', '显示字数统计', 'boolean', 'false'], ['maxLength', '最大输入长度', 'number', '50'], ['previewState', '设计稿状态', 'default | error | hover | focus | focus-hover | selection | selection-hover | disabled', '-'], ['disabled', '禁用状态', 'boolean', 'false']],
  search: [['placeholder', '占位文本', 'string', '请输入'], ['initialValue', '初始内容', 'string', '-'], ['previewState', '设计稿状态', 'default | hover | selection-text | selected | disabled', '-'], ['disabled', '禁用状态', 'boolean', 'false']],
  textarea: [['placeholder', '占位文本', 'string', '请输入'], ['maxLength', '最大字数', 'number', '500'], ['error', '错误状态', 'boolean', 'false'], ['disabled', '禁用状态', 'boolean', 'false']],
  tooltip: [['children', '提示内容', 'ReactNode', '-'], ['position', '提示位置', 'SpecTooltipPosition', 'top-center'], ['triggerLabel', '触发器文本', 'ReactNode', '悬停查看提示']],
  message: [['type', '消息类型', 'error | success', 'error']],
  'input-number': [['value', '当前数值', 'number | null', '888 / 空值'], ['suffix', '显示后缀', 'boolean', 'true'], ['previewState', '设计稿状态', 'default | hover | focus | focus-hover | selection | selection-hover | disabled', '-'], ['disabled', '禁用状态', 'boolean', 'false']],
  radio: [['checked', '是否选中', 'boolean', 'false'], ['disabled', '是否禁用', 'boolean', 'false'], ['state', '设计稿状态', 'default | hover | disabled', 'default'], ['allowUncheck', '交互预览允许再次点击取消选中', 'boolean', 'false'], ['label', '可选的附加标签', 'ReactNode', '-']],
  'radio-option': [['checked', '是否选中', 'boolean', 'false'], ['state', '设计稿状态', 'default | hover | disabled', 'default'], ['label', '标签内容', 'ReactNode', '单选项'], ['info', '显示说明图标', 'boolean', 'false']],
  'date-picker': [['selected', '是否展示已选范围', 'boolean', 'false'], ['previewState', '设计稿状态', 'default | hover | selected', '-'], ['disabled', '是否禁用', 'boolean', 'false']],
  'date-menu': [['mode', '面板类型', 'month | year | month-select', 'month']],
  'calendar-cell': [['value', '日期内容', 'number | string', '1'], ['state', '设计稿状态', 'default | hover | range-start | in-range | range-end | extra | disabled', 'default']],
  'year-cell': [['value', '年份内容', 'ReactNode', '2020'], ['state', '设计稿状态', 'default | hover | selected | disabled', 'default']],
  select: [['open', '是否默认展开列表', 'boolean', 'false'], ['disabled', '是否禁用选择器', 'boolean', 'false']],
  dropdown: [['count', '列表数量', '1 | 2 | 3 | 4 | 5 | 6 | 7 | 7+', '4'], ['search', '显示搜索框', 'boolean', 'false'], ['loading', '搜索中状态', 'boolean', 'false'], ['noResults', '搜索无结果', 'boolean', 'false'], ['empty', '暂无数据', 'boolean', 'false']],
  option: [['children', '选项内容', 'ReactNode', '下拉列表项'], ['selected', '是否选中', 'boolean', 'false'], ['highlighted', '是否悬停', 'boolean', 'false']],
  checkbox: [['checked', '是否选中', 'boolean', 'false'], ['indeterminate', '是否半选', 'boolean', 'false'], ['disabled', '是否禁用', 'boolean', 'false']],
  'checkbox-option': [['checked', '是否选中', 'boolean', 'false'], ['indeterminate', '是否半选', 'boolean', 'false'], ['state', '设计稿状态', 'default | hover | disabled', 'default'], ['label', '标签内容', 'ReactNode', '复选项']],
  slider: [['state', '设计稿状态', 'default | hover | pressed | disabled', 'default']],
  'range-slider': [['value', '当前值', 'number', '48'], ['vertical', '是否垂直', 'boolean', 'false'], ['disabled', '是否禁用', 'boolean', 'false']],
  switch: [['checked', '是否开启', 'boolean', 'false'], ['state', '设计稿状态', 'default | hover | disabled', 'default'], ['disabled', '是否禁用', 'boolean', 'false'], ['interactive', '是否启用交互预览', 'boolean', 'true'], ['onChange', '状态变化回调', '(checked: boolean) => void', '-']],
  'color-picker': [['presets', '显示预设颜色', 'boolean', 'true'], ['opacity', '显示透明度', 'boolean', 'false']],
  badge: [['color', '徽标颜色', 'blue | orange', 'blue'], ['children', '徽标内容', 'ReactNode', '徽标']],
  table: [['rows', '表格数据', 'string[][]', '默认数据']],
  tabs: [['items', '标签项', 'string[]', 'Tab1、Tab2、Tab3、Tab4、Tab5'], ['size', '普通型尺寸', 'medium | small', 'medium'], ['variant', '展示形态', 'item | group | text | capsule | capsule-group', 'group'], ['capsuleSize', '胶囊尺寸', 'large | small', 'large'], ['capsuleTheme', '胶囊主题', 'dark | white | gray', 'dark'], ['capsuleGroup', '组合样式', 'large | small | gray | white', 'large'], ['showIcon', '显示图标', 'boolean', 'true'], ['previewStates', '静态状态预览', 'TabVariantState[]', '-']],
  tag: [['color', '标签颜色', 'blue | gray | red | green | orange', 'blue'], ['closable', '是否可关闭', 'boolean', 'false']],
  'content-cell': [['children', '单元格内容', 'ReactNode', '内容单元格'], ['state', '设计稿状态', 'default | hover | selected', 'default']],
  title: [['children', '标题内容', 'ReactNode', '标题'], ['level', '标题层级', '1 | 2 | 3', '2']],
  scrollbar: [['horizontal', '是否横向滚动条', 'boolean', 'false']],
};

function ComponentPage({ doc, onOpenModal }: { doc: DocKey; onOpenModal: () => void }) {
  const meta = pageMeta[doc];
  if (doc === 'overview') return <OverviewPage onSelect={(key) => { window.location.hash = key; }} />;
  if (doc === 'tokens') return <><section className="docs-hero docs-hero--compact" id="usage"><h1>{meta.title}</h1><p>{meta.description}</p></section><DesignVariableCatalog /></>;
  if (doc === 'mapping') return <MappingPage />;
  if (doc === 'button') return <ButtonPage onOpenModal={onOpenModal} />;
  if (doc === 'radio') return <RadioPage />;
  if (doc === 'switch') return <SwitchPage />;
  if (doc === 'icon') return <IconPage />;
  if (doc === 'menu') return <MenuPage />;
  if (doc === 'date-picker') return <DatePickerPage />;
  if (doc === 'input-number') return <InputNumberPage />;
  if (doc === 'message') return <MessagePage />;
  const examples: Partial<Record<DocKey, ReactNode>> = {
    button: <><div className="docs-demo__row docs-demo__row--wrap"><SpecButton tone="theme">按钮名称</SpecButton><SpecButton tone="dark">按钮名称</SpecButton><SpecButton tone="gray">按钮名称</SpecButton><SpecButton tone="light">按钮名称</SpecButton><SpecButton tone="plain">按钮名称</SpecButton><SpecButton tone="red">按钮名称</SpecButton><SpecOutlineButton color="gray">描边按钮</SpecOutlineButton><SpecTextButton color="theme">文字按钮</SpecTextButton></div><div className="docs-demo__label">交互预览</div><div className="docs-demo__row"><SpecButton tone="theme">默认按钮</SpecButton><SpecButton tone="plain" icon={false}>次要操作</SpecButton></div></>,
    navigation: <div className="docs-demo__stack"><div className="docs-demo__row"><SpecMenuItem>默认菜单项</SpecMenuItem><SpecMenuItem state="hover">悬停菜单项</SpecMenuItem><SpecMenuItem state="selected">选中菜单项</SpecMenuItem></div><SpecPagination total={68} current={2} /></div>,
    'icon-button': <div className="docs-demo__row"><SpecIconButton /><SpecIconButton size={36} floating theme state="hover" /><SpecIconButton size={36} state="selected" outlined /><SpecIconButton state="disabled" /></div>,
    'outline-button': <div className="docs-demo__row docs-demo__row--wrap"><SpecOutlineButton color="gray">灰色按钮</SpecOutlineButton><SpecOutlineButton color="blue" state="hover">蓝色按钮</SpecOutlineButton><SpecOutlineButton color="red">红色按钮</SpecOutlineButton><SpecOutlineButton color="gray" state="disabled">禁用按钮</SpecOutlineButton></div>,
    'text-button': <div className="docs-demo__row docs-demo__row--wrap"><SpecTextButton color="gray">灰色文字</SpecTextButton><SpecTextButton color="theme" state="hover">主题文字</SpecTextButton><SpecTextButton color="red">红色文字</SpecTextButton><SpecTextButton color="theme" vertical>竖排</SpecTextButton></div>,
    pagination: <SpecPagination total={100} pageSize={20} pageCount={10} />,
    'form-label': <div className="docs-demo__stack"><SpecFormLabel>字段名称</SpecFormLabel><SpecFormLabel required>必填字段</SpecFormLabel><SpecFormLabel help bold>带说明字段</SpecFormLabel></div>,
    'clear-button': <div className="docs-demo__row"><SpecClearButton /><SpecClearButton state="hover" /></div>,
    input: <>
      <DemoSection id="input-basic" title="基础输入框" code={'import { SpecInput } from \'./design-system\';\n\n<SpecInput />'}>
        <div className="button-variant-groups input-variant-groups">
      <ButtonVariantGroup title="交互预览">
        <div className="button-variant input-variant"><SpecInput placeholder="请输入" /><span>可交互</span></div>
      </ButtonVariantGroup>
      <ButtonVariantGroup title="240 × 36 · 状态">
        {([
          ['default', '空值'], ['default-filled', '已输入'],
          ['error', '错误 · 空值'], ['error-filled', '错误 · 已输入'],
          ['hover', '悬停 · 空值'], ['hover-filled', '悬停 · 已输入'],
          ['focus', '聚焦 · 空值'], ['focus-filled', '聚焦 · 已输入'],
          ['focus-hover', '聚焦悬停 · 空值'], ['focus-hover-filled', '聚焦悬停 · 已输入'],
          ['selection', '选中文字'], ['selection-hover', '选中文字 · 悬停'],
          ['disabled', '禁用 · 空值'], ['disabled-filled', '禁用 · 已输入'],
        ] as const).map(([state, label]) => {
          const previewState = state.replace('-filled', '') as 'default' | 'error' | 'hover' | 'focus' | 'focus-hover' | 'selection' | 'selection-hover' | 'disabled';
          const filled = state.endsWith('-filled') || previewState === 'selection' || previewState === 'selection-hover';
          return <div className="button-variant input-variant" key={state}><SpecInput placeholder="请输入" initialValue={filled ? '已输入' : ''} previewState={previewState} disabled={previewState === 'disabled'} /><span>{label}</span></div>;
        })}
      </ButtonVariantGroup>
        </div>
      </DemoSection>
      <DemoSection id="input-search" title="搜索框" code={'import { SpecSearchInput } from \'./design-system\';\n\n<SpecSearchInput />'}>
        <div className="button-variant-groups input-variant-groups">
      <ButtonVariantGroup title="交互预览">
        <div className="button-variant input-variant"><SpecSearchInput /><span>可交互</span></div>
      </ButtonVariantGroup>
      <ButtonVariantGroup title="240 × 36 · 状态">
        {([
          ['default', false, '默认 · 空值'], ['default', true, '默认 · 已输入'],
          ['hover', false, '悬停 · 空值'], ['hover', true, '悬停 · 已输入'],
          ['selection-text', true, '选中文字'], ['selected', false, '选中 · 空值'],
          ['selected', true, '选中 · 已输入'], ['disabled', false, '禁用 · 空值'],
        ] as const).map(([state, filled, label]) => <div className="button-variant input-variant" key={`${state}-${filled ? 'filled' : 'empty'}`}><SpecSearchInput initialValue={filled ? '已输入' : ''} previewState={state} disabled={state === 'disabled'} /><span>{label}</span></div>)}
      </ButtonVariantGroup>
        </div>
      </DemoSection>
      <DemoSection id="input-textarea" title="多行输入" code={'import { SpecTextarea } from \'./design-system\';\n\n<SpecTextarea />'}>
        <div className="button-variant-groups input-variant-groups">
      <ButtonVariantGroup title="交互预览">
        <div className="button-variant input-variant input-variant--textarea"><SpecTextarea /><span>可交互</span></div>
      </ButtonVariantGroup>
      <ButtonVariantGroup title="状态">
        {([
          ['default', false, '默认 · 空值'], ['default', true, '默认 · 已输入'],
          ['hover', false, '悬停 · 空值'], ['hover', true, '悬停 · 已输入'],
          ['focus', false, '聚焦 · 空值'], ['focus', true, '聚焦 · 已输入'],
          ['focus-hover', false, '聚焦悬停 · 空值'], ['focus-hover', true, '聚焦悬停 · 已输入'],
          ['selection', true, '选中文字'], ['selection-hover', true, '选中文字 · 悬停'],
          ['disabled', false, '禁用 · 空值'], ['disabled', true, '禁用 · 已输入'],
          ['error', false, '错误 · 空值'], ['error', true, '错误 · 已输入'],
        ] as const).map(([state, filled, label]) => <div className="button-variant input-variant input-variant--textarea" key={`${state}-${filled ? 'filled' : 'empty'}`}><SpecTextarea initialValue={filled ? '已输入' : ''} previewState={state} error={state === 'error'} disabled={state === 'disabled'} /><span>{label}</span></div>)}
      </ButtonVariantGroup>
        </div>
      </DemoSection>
    </>,
    search: <div className="docs-demo__state-grid"><SpecSearchInput previewState="default" /><SpecSearchInput initialValue="已输入" previewState="default" /><SpecSearchInput previewState="hover" /><SpecSearchInput initialValue="已输入" previewState="hover" /><SpecSearchInput initialValue="已输入" previewState="selection-text" /><SpecSearchInput previewState="selected" /><SpecSearchInput initialValue="已输入" previewState="selected" /><SpecSearchInput previewState="disabled" disabled /></div>,
    textarea: <div className="docs-demo__stack"><SpecTextarea /><SpecTextarea error /><SpecTextarea disabled /></div>,
    stepper: <div className="docs-demo__row"><SpecStepperButton direction="up" /><SpecStepperButton direction="down" /><SpecStepperButton direction="up" disabled /></div>,
    radio: <div className="button-variant-groups radio-variant-groups">
      <ButtonVariantGroup title="Radio · 16 × 16 控制器">
        <div className="button-variant button-variant--icon"><SpecRadio state="default" interactive={false} /><span>默认未选</span></div>
        <div className="button-variant button-variant--icon"><SpecRadio state="hover" interactive={false} /><span>悬停未选</span></div>
        <div className="button-variant button-variant--icon"><SpecRadio disabled state="disabled" interactive={false} /><span>禁用未选</span></div>
        <div className="button-variant button-variant--icon"><SpecRadio checked state="default" interactive={false} /><span>默认已选</span></div>
        <div className="button-variant button-variant--icon"><SpecRadio checked disabled state="disabled" interactive={false} /><span>禁用已选</span></div>
      </ButtonVariantGroup>
      <ButtonVariantGroup title="RadioOption · 带文本单选项">
        <div className="button-variant"><SpecRadioOption info /><span>默认未选</span></div>
        <div className="button-variant"><SpecRadioOption state="hover" label="单选项" info /><span>悬停未选</span></div>
        <div className="button-variant"><SpecRadioOption checked label="单选项" info /><span>默认已选</span></div>
        <div className="button-variant"><SpecRadioOption disabled state="disabled" label="单选项" info /><span>禁用未选</span></div>
        <div className="button-variant"><SpecRadioOption checked disabled state="disabled" label="单选项" info /><span>禁用已选</span></div>
      </ButtonVariantGroup>
      <ButtonVariantGroup title="交互预览">
        <div className="button-variant"><SpecRadio /><span>Radio 可交互</span></div>
        <div className="button-variant"><SpecRadioOption label="可交互单选项" interactive /><span>RadioOption 可交互</span></div>
      </ButtonVariantGroup>
    </div>,
    'radio-option': <div className="docs-demo__row docs-demo__row--wrap"><SpecRadioOption info /><SpecRadioOption state="hover" label="悬停单选项" info /><SpecRadioOption checked label="已选单选项" info /><SpecRadioOption disabled state="disabled" label="禁用单选项" info /><SpecRadioOption checked disabled state="disabled" label="禁用已选" info /></div>,
    'date-picker': <div className="docs-demo__stack docs-date-picker-demo">
      <div className="docs-demo__label">DatePicker · 基础状态</div>
      <div className="docs-demo__state-grid">
        <SpecDatePicker previewState="default" />
        <SpecDatePicker selected previewState="default" />
        <SpecDatePicker previewState="hover" />
        <SpecDatePicker selected previewState="hover" />
        <SpecDatePicker previewState="selected" />
        <SpecDatePicker selected previewState="selected" />
      </div>
      <div className="docs-demo__label">DatePicker · 交互预览</div>
      <SpecDatePicker />
      <div className="docs-demo__label">DateMenu · 月份面板</div>
      <SpecDateMenu mode="month" standalone />
      <div className="docs-demo__label">DateMenu · 年份面板</div>
      <SpecDateMenu mode="year" standalone />
      <div className="docs-demo__label">DateMenu · 月份选择面板</div>
      <SpecDateMenu mode="month-select" standalone />
      <div className="docs-demo__label">CalendarCell · 日期状态</div>
      <div className="docs-demo__row docs-demo__row--wrap">
        <SpecCalendarCell />
        <SpecCalendarCell state="hover" />
        <SpecCalendarCell state="range-start" />
        <SpecCalendarCell state="in-range" />
        <SpecCalendarCell state="range-end" />
        <SpecCalendarCell value={30} state="extra" />
        <SpecCalendarCell state="disabled" />
      </div>
      <div className="docs-demo__label">YearCell · 年份状态</div>
      <div className="docs-demo__row docs-demo__row--wrap">
        <SpecYearCell />
        <SpecYearCell state="hover" />
        <SpecYearCell state="selected" />
        <SpecYearCell state="disabled" />
      </div>
    </div>,
    'date-menu': <div className="docs-demo__stack"><SpecDateMenu mode="month" standalone /><SpecDateMenu mode="year" standalone /><SpecDateMenu mode="month-select" standalone /></div>,
    'calendar-cell': <div className="docs-demo__row docs-demo__row--wrap"><SpecCalendarCell /><SpecCalendarCell state="hover" /><SpecCalendarCell state="range-start" /><SpecCalendarCell state="in-range" /><SpecCalendarCell state="range-end" /><SpecCalendarCell state="disabled" /></div>,
    'year-cell': <div className="docs-demo__row"><SpecYearCell /><SpecYearCell state="hover" /><SpecYearCell state="selected" /><SpecYearCell state="disabled" /></div>,
    select: <div className="docs-demo__stack"><div className="docs-demo__state-grid"><SpecSelect /><SpecSelect previewState="hover" /><SpecSelect initialSelected={0} previewState="hover-selected" /><SpecSelect previewState="disabled" disabled /><SpecSelect initialSelected={0} previewState="disabled" disabled /><SpecSelect previewState="selected" /><SpecSelect initialSelected={0} previewState="selected" /></div><SpecDropdownList count={4} /><SpecOption selected>选中列表项</SpecOption></div>,
    dropdown: <div className="docs-demo__stack"><div className="docs-demo__row docs-demo__row--wrap"><SpecDropdownList count={4} /><SpecDropdownList count={7} search /><SpecDropdownList count={7} search loading /><SpecDropdownList count={7} search noResults /><SpecDropdownList count={5} empty /></div><div className="docs-demo__row"><SpecOption highlighted>悬停列表项</SpecOption><SpecOption selected>选中列表项</SpecOption></div></div>,
    option: <div className="docs-demo__row docs-demo__row--wrap"><SpecOption>默认列表项</SpecOption><SpecOption highlighted>悬停列表项</SpecOption><SpecOption selected>选中列表项</SpecOption></div>,
    checkbox: <><div className="docs-demo__row"><SpecCheckbox /><span>我已阅读并同意服务协议</span></div><div className="docs-checkbox-grid"><div>默认 · 未选 <SpecCheckbox interactive={false} /></div><div>悬停 · 未选 <SpecCheckbox state="hover" interactive={false} /></div><div>禁用 · 未选 <SpecCheckbox disabled interactive={false} /></div><div>默认 · 已选 <SpecCheckbox checked interactive={false} /></div><div>悬停 · 已选 <SpecCheckbox checked state="hover" interactive={false} /></div><div>禁用 · 已选 <SpecCheckbox checked disabled state="disabled" interactive={false} /></div><div>默认 · 半选 <SpecCheckbox indeterminate interactive={false} /></div><div>悬停 · 半选 <SpecCheckbox indeterminate state="hover" interactive={false} /></div><div>禁用 · 半选 <SpecCheckbox indeterminate disabled state="disabled" interactive={false} /></div></div><div className="docs-demo__label">带文本标签</div><div className="docs-demo__row docs-demo__row--wrap"><SpecCheckboxOption /><SpecCheckboxOption state="hover" label="悬停复选项" /><SpecCheckboxOption checked label="已选复选项" /><SpecCheckboxOption indeterminate label="半选复选项" /></div></>,
    'checkbox-option': <div className="docs-demo__row docs-demo__row--wrap"><SpecCheckboxOption label="默认 · 未选" /><SpecCheckboxOption state="hover" label="悬停 · 未选" /><SpecCheckboxOption disabled state="disabled" label="禁用 · 未选" /><SpecCheckboxOption checked label="默认 · 已选" /><SpecCheckboxOption checked state="hover" label="悬停 · 已选" /><SpecCheckboxOption checked disabled state="disabled" label="禁用 · 已选" /><SpecCheckboxOption indeterminate label="默认 · 半选" /><SpecCheckboxOption indeterminate state="hover" label="悬停 · 半选" /><SpecCheckboxOption indeterminate disabled state="disabled" label="禁用 · 半选" /></div>,
    slider: <div className="docs-demo__row"><SpecRangeSlider /><SpecSlider state="default" /><SpecSlider state="hover" /><SpecSlider state="pressed" /><SpecSlider state="disabled" /><SpecRangeSlider vertical /></div>,
    'range-slider': <div className="docs-demo__row"><SpecRangeSlider /><SpecRangeSlider vertical /><SpecRangeSlider disabled /></div>,
    switch: <div className="docs-demo__row docs-demo__row--wrap"><SpecSwitch state="default" /><SpecSwitch checked state="default" /><SpecSwitch state="hover" /><SpecSwitch checked state="hover" /><SpecSwitch state="disabled" disabled /><SpecSwitch checked state="disabled" disabled /></div>,
    'color-picker': <div className="docs-demo__row"><SpecColorPicker /><SpecColorPicker opacity /></div>,
    tooltip: <>
      <DemoSection id="tooltip-interaction" title="交互预览" code={'import { SpecTooltip } from \'./design-system\';\n\n<SpecTooltip>提示文本内容</SpecTooltip>'}>
        <div className="docs-demo__row"><SpecTooltip><span>提示文本内容</span></SpecTooltip></div>
      </DemoSection>
      <DemoSection id="tooltip-positions" title="位置状态" code={'import { SpecTooltipPreview } from \'./design-system\';\n\n<SpecTooltipPreview position="top-left" />'}>
        <div className="tooltip-preview-grid">
          {(['top-left', 'top-center', 'top-right', 'left-center', 'bottom-left', 'bottom-center', 'bottom-right', 'right-center'] as const).map((position) => <div className="tooltip-preview-item" key={position}><SpecTooltipPreview position={position} /><span>{({ 'top-left': '上左', 'top-center': '上中', 'top-right': '上右', 'left-center': '左中', 'bottom-left': '下左', 'bottom-center': '下中', 'bottom-right': '下右', 'right-center': '右中' } as const)[position]}</span></div>)}
        </div>
      </DemoSection>
    </>,
    modal: <div className="docs-demo__row"><SpecButton tone="plain" icon={false} onClick={onOpenModal}>打开弹窗</SpecButton></div>,
    badge: <div className="docs-demo__row"><SpecBadge color="blue">12</SpecBadge><SpecBadge color="orange">New</SpecBadge></div>,
    table: <SpecTable />,
    'content-cell': <div className="docs-demo__row"><SpecContentCell /><SpecContentCell state="hover" /><SpecContentCell state="selected">选中单元格</SpecContentCell></div>,
    title: <div className="docs-demo__stack"><SpecTitle level={1}>页面标题</SpecTitle><SpecTitle level={2}>区块标题</SpecTitle><SpecTitle level={3}>小节标题</SpecTitle></div>,
    tabs: <>
      <DemoSection id="tabs-standard" title="普通型" code={'import { SpecTabs } from \'./design-system\';\n\n<SpecTabs variant="item" />'}>
        <div className="button-variant-groups">
          <ButtonVariantGroup title="中号"><SpecTabs variant="item" size="medium" items={['Tab', 'Tab', 'Tab']} previewStates={['default', 'hover', 'selected']} /></ButtonVariantGroup>
          <ButtonVariantGroup title="小号"><SpecTabs variant="item" size="small" items={['Tab', 'Tab', 'Tab']} previewStates={['default', 'hover', 'selected']} /></ButtonVariantGroup>
          <ButtonVariantGroup title="普通型组合"><SpecTabs variant="group" items={['Tab1', 'Tab2', 'Tab3', 'Tab4', 'Tab5']} /></ButtonVariantGroup>
        </div>
      </DemoSection>
      <DemoSection id="tabs-text" title="文本型" code={'import { SpecTabs } from \'./design-system\';\n\n<SpecTabs variant="text" />'}>
        <div className="button-variant-groups">
          <ButtonVariantGroup title="文本型组合"><SpecTabs variant="text" items={['Tab1', 'Tab2', 'Tab3', 'Tab4', 'Tab5']} /></ButtonVariantGroup>
        </div>
      </DemoSection>
      <DemoSection id="tabs-capsule" title="胶囊型" code={'import { SpecTabs } from \'./design-system\';\n\n<SpecTabs variant="capsule" capsuleSize="small" capsuleTheme="white" />'}>
        <div className="button-variant-groups">
          <ButtonVariantGroup title="大号 / 深色"><SpecTabs variant="capsule" capsuleSize="large" capsuleTheme="dark" items={['tab', 'tab', 'tab']} previewStates={['default', 'hover', 'selected']} /></ButtonVariantGroup>
          <ButtonVariantGroup title="小号 / 深色"><SpecTabs variant="capsule" capsuleSize="small" capsuleTheme="dark" items={['tab', 'tab', 'tab']} previewStates={['default', 'hover', 'selected']} /></ButtonVariantGroup>
          <ButtonVariantGroup title="小号 / 灰色主题"><SpecTabs variant="capsule" capsuleSize="small" capsuleTheme="gray" items={['tab', 'tab', 'tab']} /></ButtonVariantGroup>
          <ButtonVariantGroup title="小号 / 白色主题"><SpecTabs variant="capsule" capsuleSize="small" capsuleTheme="white" items={['tab', 'tab', 'tab']} previewStates={['default', 'hover', 'selected']} /></ButtonVariantGroup>
        </div>
      </DemoSection>
      <DemoSection id="tabs-capsule-group" title="胶囊型组合" code={'import { SpecTabs } from \'./design-system\';\n\n<SpecTabs variant="capsule-group" capsuleGroup="white" />'}>
        <div className="button-variant-groups">
          <ButtonVariantGroup title="大号 / 深色"><SpecTabs variant="capsule-group" capsuleGroup="large" items={['tab1', 'tab2', 'tab3']} /></ButtonVariantGroup>
          <ButtonVariantGroup title="小号 / 深色"><SpecTabs variant="capsule-group" capsuleGroup="small" items={['tab1', 'tab2']} /></ButtonVariantGroup>
          <ButtonVariantGroup title="小号 / 灰色主题"><SpecTabs variant="capsule-group" capsuleGroup="gray" items={['tab1', 'tab2', 'tab3']} /></ButtonVariantGroup>
          <ButtonVariantGroup title="白色主题"><SpecTabs variant="capsule-group" capsuleGroup="white" items={['tab1', 'tab2', 'tab3']} /></ButtonVariantGroup>
        </div>
      </DemoSection>
    </>,
    tag: <div className="docs-demo__row docs-demo__row--wrap"><SpecTag>蓝色标签</SpecTag><SpecTag color="gray">灰色标签</SpecTag><SpecTag color="red" closable>可关闭标签</SpecTag><SpecTag color="green">绿色标签</SpecTag></div>,
    scrollbar: <div className="docs-demo__row"><SpecScrollbar /><SpecScrollbar horizontal /></div>,
  };
  if (doc === 'input') return <><PageIntro meta={meta} />{examples.input}<ApiSection rows={apiRowsByDoc.input ?? defaultApiRows} /><TokenSection rows={[['color.border', suKeTokens.color.border], ['color.textPrimary', suKeTokens.color.textPrimary], ['control.md', `${suKeTokens.control.md}px`]]} /></>;
  if (doc === 'tabs') return <><PageIntro meta={meta} />{examples.tabs}<ApiSection rows={apiRowsByDoc.tabs ?? defaultApiRows} /><TokenSection rows={[['color.border', suKeTokens.color.border], ['color.textPrimary', suKeTokens.color.textPrimary], ['control.md', `${suKeTokens.control.md}px`]]} /></>;
  if (doc === 'tooltip') return <><PageIntro meta={meta} />{examples.tooltip}<ApiSection rows={apiRowsByDoc.tooltip ?? defaultApiRows} /><TokenSection rows={[['color.tooltip', suKeTokens.color.tooltip], ['radius.md', `${suKeTokens.radius.md}px`], ['shadow.middle', suKeTokens.shadow.middle]]} /></>;
  if (doc !== 'feedback') return <><PageIntro meta={meta} /><DemoSection title="代码演示" code={`import { ${meta.english} } from './design-system';\n\n<${meta.english} />`}>{examples[doc]}</DemoSection><ApiSection rows={apiRowsByDoc[doc] ?? defaultApiRows} /><TokenSection rows={[['color.border', suKeTokens.color.border], ['color.textPrimary', suKeTokens.color.textPrimary], ['control.md', `${suKeTokens.control.md}px`]]} /></>;
  return <><PageIntro meta={meta} /><DemoSection title="组件演示" code={'import { SpecMessage, SpecTooltip, SpecModal } from \'./design-system\';'}><div className="docs-demo__stack"><SpecMessage type="error" /><SpecMessage type="success" /><div className="docs-demo__row"><SpecTooltip><span>上中文提示展示文本内容<br />上中文提示展示文本内容</span></SpecTooltip><SpecButton tone="plain" icon={false} onClick={onOpenModal}>打开弹窗</SpecButton></div></div></DemoSection><ApiSection rows={[["type", "反馈类型", "error | success", "error"], ["open", "控制弹窗显示", "boolean", "false"], ["onClose", "关闭弹窗回调", "() => void", "-"]]} /><TokenSection rows={[["color.error", suKeTokens.color.error], ["color.success", suKeTokens.color.success], ["shadow.middle", suKeTokens.shadow.middle]]} /></>;
}

function PageIntro({ meta }: { meta: { title: string; english: string; description: string } }) {
  return <section className="docs-hero" id="usage"><div className="docs-breadcrumb">组件 / {meta.title}</div><div className="docs-hero__title"><div><h1>{meta.title} <small>{meta.english}</small></h1></div></div><p>{meta.description}</p></section>;
}

function DocsApp() {
  const [active, setActive] = useState<DocKey>(() => readDocKey(window.location.hash.slice(1)));
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const handleHash = () => {
      const rawKey = window.location.hash.slice(1);
      const canonicalKey = readDocKey(rawKey);
      if (mergedDocAliases[rawKey]) window.history.replaceState(null, '', `#${canonicalKey}`);
      setActive(canonicalKey);
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const selectPage = (key: DocKey) => {
    setActive(key);
    window.history.replaceState(null, '', `#${key}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return <SuKeDesignSystemProvider className="docs-app-shell">
    <Header active={active} query={query} onQueryChange={setQuery} />
    <div className="docs-layout">
      <Sidebar active={active} query={query} onSelect={selectPage} />
      <main className="docs-main"><ComponentPage doc={active} onOpenModal={() => setModalOpen(true)} /></main>
      <Toc active={active} />
    </div>
    <SpecModal open={modalOpen} onClose={() => setModalOpen(false)} />
  </SuKeDesignSystemProvider>;
}

export default DocsApp;
