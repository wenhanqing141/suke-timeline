import { DesignVariableCatalog } from './docs/DesignVariableCatalog';
import { DemoSection, ButtonVariantGroup } from './docs/DemoSection';
import { CheckboxDocs, checkboxToc } from './docs/CheckboxDocs';
import { OverviewPreview } from './docs/OverviewPreview';
import { DocTabBar, DocTabs, docNavigationKey, type DocView } from './docs/DocNavigation';
import { ScopedDocs, scopedDocKeys, scopedToc } from './docs/ScopedDocs';
import { PageTemplateDocs, PageTemplateSidebar, type PageTemplateKey } from './docs/PageTemplateDocs';
import { SuKeAppShell } from './layouts/SuKeAppShell';
import { HomeTemplatePreview } from './templates/home/HomeTemplatePreview';
import { WorkbenchPreview } from './templates/workbench/WorkbenchPreview';
import { computed, defineComponent, inject, nextTick, onMounted, onUnmounted, provide, ref, watch, type CSSProperties, type VNodeChild, type Component } from 'vue';
import { SpecButton, SpecBadge, SpecCheckbox, SpecColorPicker, SpecContentCell, SpecDatePicker, SpecDateMenu, SpecCalendarCell, SpecCheckboxOption, SpecClearButton, SpecDropdownList, SpecFormLabel, SpecIconButton, SpecIconCatalog, SpecIconWrapper, SpecInputNumber, SpecInput, SpecMenuItem, SpecSideNavigationMenu, SpecMessage, SpecModal, SpecOption, SpecOutlineButton, SpecPagination, SpecRadio, SpecRadioOption, SpecRangeSlider, SpecScrollbar, SpecSearchInput, SpecSelect, SpecSlider, SpecStepperButton, SpecSwitch, SpecTable, SpecTabs, SpecTag, SpecTitle, SpecYearCell, SpecTextButton, SpecTextarea, SpecTooltip, SpecTooltipPreview, SuKeDesignSystemProvider, suKeTokens, } from './design-system';
import type { DatePickerVariantState } from './figmaVariantMatrix';
type DocKey = 'overview' | 'tokens' | 'button' | 'icon' | 'navigation' | 'icon-button' | 'outline-button' | 'text-button' | 'menu' | 'pagination' | 'form-label' | 'clear-button' | 'option' | 'message' | 'tooltip' | 'modal' | 'input' | 'search' | 'textarea' | 'input-number' | 'stepper' | 'radio' | 'radio-option' | 'date-picker' | 'date-menu' | 'calendar-cell' | 'year-cell' | 'select' | 'dropdown' | 'checkbox' | 'checkbox-option' | 'slider' | 'range-slider' | 'switch' | 'color-picker' | 'badge' | 'table' | 'content-cell' | 'title' | 'tabs' | 'tag' | 'scrollbar' | 'feedback';
type NavItem = {
    key: DocKey;
    label: string;
};
type NavGroup = {
    label: string;
    items: NavItem[];
};
const navGroups: NavGroup[] = [
    { label: '基础', items: [{ key: 'overview', label: '组件总览' }, { key: 'tokens', label: '设计变量' }] },
    { label: '通用', items: [
            { key: 'button', label: 'Button 按钮' },
            { key: 'icon', label: 'Icon 图标' },
        ] },
    { label: '导航', items: [{ key: 'menu', label: 'Menu 菜单' }, { key: 'pagination', label: 'Pagination 分页' }, { key: 'tabs', label: 'Tabs 标签页' }] },
    { label: '数据录入', items: [
            { key: 'checkbox', label: 'Checkbox 复选框' },
            { key: 'color-picker', label: 'ColorPicker 颜色选择器' },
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
            { key: 'scrollbar', label: 'Scrollbar 滚动条' },
        ] },
];
const pageMeta: Record<DocKey, {
    title: string;
    english: string;
    description: string;
}> = {
    overview: { title: '组件总览', english: 'Overview', description: '速课规范组件的统一展示和使用入口。' },
    tokens: { title: '设计变量', english: 'Design Variables', description: '以统一的设计变量，构建一致的颜色、排版与空间体验。' },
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
    'color-picker': { title: '颜色选择器', english: 'ColorPicker', description: '用于选择颜色和透明度。' },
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
const Header = defineComponent((props: {
    query: string;
    onQueryChange: (value: string) => void;
    workspace: 'components' | 'templates';
    componentHref: string;
    templateHref: string;
    onWorkspaceChange: (workspace: 'components' | 'templates') => void;
}, { slots }) => {
    const query = computed(() => props.query);
    const onQueryChange = computed(() => props.onQueryChange);
    return () => { return (<header class="docs-header">
      <div class="docs-brand">
        <span class="docs-brand__mark">速</span>
        <span class="docs-brand__name">速课 <span>Design</span></span>
        <span class="docs-brand__version">v0.2</span>
      </div>
      <div class="docs-primary-nav"><DocTabBar label="内容分类" active={props.workspace}
        items={[{ key: 'components', label: '设计组件', href: props.componentHref }, { key: 'templates', label: '页面模板', href: props.templateHref }]}
        onSelect={key => props.onWorkspaceChange(key as 'components' | 'templates')}/></div>
      <div class="docs-header__actions">
        <SpecSearchInput class="docs-header-search" placeholder={props.workspace === 'templates' ? '搜索模板' : '搜索组件'} value={query.value} onChange={value => onQueryChange.value(value)}/>
        <span class="docs-framework"><span/>Vue 3</span>
      </div>
    </header>); };
}, { name: "Header", props: ["query", "onQueryChange", "workspace", "componentHref", "templateHref", "onWorkspaceChange"] });
const Sidebar = defineComponent((props: {
    active: DocKey;
    query: string;
    onSelect: (key: DocKey) => void;
}, { slots }) => {
    const active = computed(() => props.active);
    const query = computed(() => props.query);
    const onSelect = computed(() => props.onSelect);
    const normalizedQuery = computed(() => (query.value.trim().toLowerCase()));
    return () => { return (<aside class="docs-sidebar" aria-label="组件导航">
      <div class="docs-sidebar__intro"><span class="docs-eyebrow">SUKE DESIGN SYSTEM</span><strong>Vue 组件库 <span>v0.2</span></strong></div>
      <div class="docs-nav">
        {navGroups.map(group => {
        const items = group.items.filter(item => !normalizedQuery.value || item.label.toLowerCase().includes(normalizedQuery.value));
        if (!items.length)
            return null;
        return <section class="docs-nav__group" key={group.label}><h2>{group.label}</h2>{items.map(item => <button key={item.key} type="button" class={`docs-nav__item${active.value === item.key ? " is-active" : ""}`} aria-current={active.value === item.key ? "page" : undefined} onClick={() => onSelect.value(item.key)}><span>{item.label}</span></button>)}</section>;
    })}
        {!navGroups.some(group => group.items.some(item => !normalizedQuery.value || item.label.toLowerCase().includes(normalizedQuery.value))) && <div class="docs-nav__empty">没有匹配的组件</div>}
      </div>
    </aside>); };
}, { name: "Sidebar", props: ["active", "query", "onSelect"] });
const Toc = defineComponent((props: {
    active: DocKey;
}, { slots }) => {
    const active = computed(() => props.active);
    const items = computed(() => ((active.value === "checkbox" ? checkboxToc : scopedToc[active.value]) ?? (active.value === "tokens" ? [["tokens", "设计变量"]] as const : active.value === "overview" ? [["usage", "组件总览"], ["examples", "组件目录"]] as const : active.value === "button" ? [["usage", "基本信息"], ["button-fill", "填充按钮"], ["button-outline", "描边按钮"], ["button-text", "文字按钮"], ["button-icon", "图标按钮"], ["api", "API"], ["tokens", "设计变量"]] as const : active.value === "input-number" ? [["usage", "基本信息"], ["input-number-interaction", "交互预览"], ["input-number-stepper", "步骤器组件"], ["input-number-states", "交互状态"], ["api", "API"], ["tokens", "设计变量"]] as const : active.value === "message" ? [["usage", "基本信息"], ["message-variants", "消息状态"], ["api", "API"], ["tokens", "设计变量"]] as const : active.value === "icon" ? [["usage", "基本信息"], ["icon-wrapper", "图标包裹层"], ["icon-linear", "线性图标"], ["icon-filled", "面性图标"], ["icon-skeuomorphic", "拟物图标"], ["api", "API"], ["tokens", "设计变量"]] as const : active.value === "menu" ? [["usage", "基本信息"], ["menu-item", "菜单项"], ["menu-navigation", "侧边导航菜单"], ["api", "API"], ["tokens", "设计变量"]] as const : active.value === "date-picker" ? [["usage", "基本信息"], ["date-picker-field", "日期选择器"], ["date-picker-year", "年份单元"], ["date-picker-cell", "日期单元"], ["date-picker-menu", "日期菜单"], ["api", "API"], ["tokens", "设计变量"]] as const : active.value === "input" ? [["usage", "基本信息"], ["input-basic", "基础输入框"], ["input-search", "搜索框"], ["input-textarea", "多行输入"], ["api", "API"], ["tokens", "设计变量"]] as const : active.value === "radio" ? [["usage", "基本信息"], ["radio-interaction", "交互预览"], ["radio-control", "单选框"], ["radio-labeled-option", "单选项"], ["radio-group", "单选项组合"], ["api", "API"], ["tokens", "设计变量"]] as const : active.value === "switch" ? [["usage", "基本信息"], ["switch-interaction", "交互预览"], ["switch-control", "开关"], ["api", "API"], ["tokens", "设计变量"]] as const : active.value === "tabs" ? [["usage", "基本信息"], ["tabs-standard", "普通型"], ["tabs-text", "文本型"], ["tabs-capsule", "胶囊型"], ["tabs-capsule-group", "胶囊型组合"], ["api", "API"], ["tokens", "设计变量"]] as const : active.value === "tooltip" ? [["usage", "基本信息"], ["tooltip-interaction", "交互预览"], ["tooltip-positions", "位置状态"], ["api", "API"], ["tokens", "设计变量"]] as const : tocItems)));
    const navigation = inject(docNavigationKey)!;
    const isComponent = computed(() => !['overview', 'tokens'].includes(active.value));
    const visibleItems = computed(() => items.value.filter(([id]) => !isComponent.value || (navigation.view.value === 'examples' ? !['usage', 'api', 'tokens'].includes(id) : id === navigation.view.value)));
    return () => <aside class="docs-toc" aria-label="页面目录"><span class="docs-toc__title">本页目录</span><div class="docs-toc__links">{visibleItems.value.map(([id, label]) => <a key={id} href={`#${id}`} class={navigation.section.value === id ? 'is-active' : ''} aria-current={navigation.section.value === id ? 'location' : undefined} onClick={event => { event.preventDefault(); navigation.section.value = id; document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>{label}</a>)}</div><button type="button" class="docs-back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑ <span>回到顶部</span></button></aside>;
}, { name: "Toc", props: ["active"] });
type FillButtonVariant = {
    tone: 'theme' | 'dark' | 'gray' | 'light' | 'plain' | 'red';
    state: 'default' | 'hover' | 'disabled' | 'loading' | 'selected';
    size: 'large' | 'medium';
    label: string;
};
type OutlineButtonVariant = {
    color: 'gray' | 'blue' | 'red';
    state: 'default' | 'hover' | 'selected' | 'disabled';
    size: 'large' | 'small';
    fill?: boolean;
    label: string;
};
type TextButtonVariant = {
    color: 'gray' | 'theme' | 'red';
    state: 'default' | 'hover' | 'selected' | 'disabled';
    size: 'large' | 'medium' | 'small';
    vertical?: boolean;
    label: string;
};
type IconButtonVariant = {
    size: 24 | 28 | 30 | 36;
    state: 'default' | 'hover' | 'selected' | 'disabled';
    outlined?: boolean;
    dark?: boolean;
    theme?: boolean;
    red?: boolean;
    grayBackground?: boolean;
    floating?: boolean;
    label: string;
};
const fillButtonGroups: Array<{
    title: string;
    variants: FillButtonVariant[];
}> = [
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
const outlineButtonGroups: Array<{
    title: string;
    variants: OutlineButtonVariant[];
}> = [
    { title: '灰色 · 大', variants: [
            { color: 'gray', state: 'default', size: 'large', label: '默认' }, { color: 'gray', state: 'hover', size: 'large', label: '悬停' },
            { color: 'gray', state: 'selected', size: 'large', label: '选中' }, { color: 'gray', state: 'selected', size: 'large', fill: true, label: '选中 · 填充' }, { color: 'gray', state: 'disabled', size: 'large', label: '禁用' },
        ] },
    { title: '蓝色 · 大', variants: [{ color: 'blue', state: 'default', size: 'large', label: '默认' }, { color: 'blue', state: 'hover', size: 'large', label: '悬停' }] },
    { title: '红色 · 大', variants: [{ color: 'red', state: 'default', size: 'large', label: '默认' }, { color: 'red', state: 'hover', size: 'large', label: '悬停' }] },
    { title: '红色 · 小', variants: [{ color: 'red', state: 'default', size: 'small', label: '默认' }, { color: 'red', state: 'hover', size: 'small', label: '悬停' }] },
];
const textButtonGroups: Array<{
    title: string;
    variants: TextButtonVariant[];
}> = [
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
const iconButtonGroups: Array<{
    title: string;
    variants: IconButtonVariant[];
}> = [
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
const ButtonPage = defineComponent((props: {
    onOpenModal: () => void;
}, { slots }) => {
    const _onOpenModal = computed(() => props.onOpenModal);
    const meta = computed(() => (pageMeta.button));
    return () => { return <>
    <PageIntro meta={meta.value}/>
    <DemoSection id="button-fill" title="填充按钮" code={"import { SpecButton } from './design-system';\n\n<SpecButton tone=\"theme\" />"}>
      <div class="button-variant-groups">{fillButtonGroups.map(group => <ButtonVariantGroup key={group.title} title={group.title}>{group.variants.map(variant => <div class="button-variant" key={`${variant.tone}-${variant.state}-${variant.size}`}><SpecButton tone={variant.tone} state={variant.state} size={variant.size}>按钮名称</SpecButton><span>{variant.label}</span></div>)}</ButtonVariantGroup>)}</div>
    </DemoSection>
    <DemoSection id="button-outline" title="描边按钮" code={"import { SpecOutlineButton } from './design-system';\n\n<SpecOutlineButton color=\"gray\" />"}>
      <div class="button-variant-groups">{outlineButtonGroups.map(group => <ButtonVariantGroup key={group.title} title={group.title}>{group.variants.map(variant => <div class="button-variant" key={`${variant.color}-${variant.state}-${variant.size}-${variant.fill ? "filled" : "outline"}`}><SpecOutlineButton color={variant.color} state={variant.state} size={variant.size} fill={variant.fill}>按钮名称</SpecOutlineButton><span>{variant.label}</span></div>)}</ButtonVariantGroup>)}</div>
    </DemoSection>
    <DemoSection id="button-text" title="文字按钮" code={"import { SpecTextButton } from './design-system';\n\n<SpecTextButton color=\"theme\" />"}>
      <div class="button-variant-groups">{textButtonGroups.map(group => <ButtonVariantGroup key={group.title} title={group.title}>{group.variants.map(variant => <div class="button-variant" key={`${variant.color}-${variant.state}-${variant.size}-${variant.vertical ? "vertical" : "horizontal"}`}><SpecTextButton color={variant.color} state={variant.state} size={variant.size} vertical={variant.vertical}>{variant.vertical ? "按钮" : "按钮名称"}</SpecTextButton><span>{variant.label}</span></div>)}</ButtonVariantGroup>)}</div>
    </DemoSection>
    <DemoSection id="button-icon" title="图标按钮" code={"import { SpecIconButton } from './design-system';\n\n<SpecIconButton />"}>
      <div class="button-variant-groups">{iconButtonGroups.map(group => <ButtonVariantGroup key={group.title} title={group.title}>{group.variants.map(variant => <div class="button-variant button-variant--icon" key={`${variant.size}-${variant.state}-${variant.outlined ? "outlined" : "plain"}-${variant.floating ? "floating" : "static"}-${variant.dark ? "dark" : ""}-${variant.theme ? "theme" : ""}-${variant.red ? "red" : ""}-${variant.grayBackground ? "gray" : ""}`}><SpecIconButton size={variant.size} state={variant.state} outlined={variant.outlined} dark={variant.dark} theme={variant.theme} red={variant.red} grayBackground={variant.grayBackground} floating={variant.floating}/><span>{variant.label}</span></div>)}</ButtonVariantGroup>)}</div>
    </DemoSection>
    <ApiSection rows={apiRowsByDoc.button ?? defaultApiRows}/>
    <TokenSection rows={[["color.brand", suKeTokens.color.brand], ["radius.md", `${suKeTokens.radius.md}px`], ["control.md", `${suKeTokens.control.md}px`]]}/>
  </>; };
}, { name: "ButtonPage", props: ["onOpenModal"] });
const InputNumberPage = defineComponent((props: Record<string, never>, { slots }) => {
    const meta = computed(() => (pageMeta["input-number"]));
    return () => { return <>
    <PageIntro meta={meta.value}/>
    <DemoSection id="input-number-interaction" title="交互预览" code={"import { SpecInputNumber } from './design-system';\n\n<SpecInputNumber value={888} />"}>
      <div class="button-variant-groups input-variant-groups">
        <ButtonVariantGroup title="240 × 36 · 可交互">
          <div class="button-variant input-variant"><SpecInputNumber value={888}/><span>可交互</span></div>
        </ButtonVariantGroup>
      </div>
    </DemoSection>
    <DemoSection id="input-number-stepper" title="步骤器组件" code={"import { SpecStepperButton } from './design-system';\n\n<SpecStepperButton direction=\"up\" />"}>
      <div class="button-variant-groups">
        <ButtonVariantGroup title="28 × 18 · 状态">
          <div class="button-variant button-variant--icon"><SpecStepperButton direction="up"/><span>默认 · 增加</span></div>
          <div class="button-variant button-variant--icon"><SpecStepperButton direction="down"/><span>默认 · 减少</span></div>
          <div class="button-variant button-variant--icon"><SpecStepperButton direction="up" state="hover"/><span>悬停 · 增加</span></div>
          <div class="button-variant button-variant--icon"><SpecStepperButton direction="down" state="hover"/><span>悬停 · 减少</span></div>
          <div class="button-variant button-variant--icon"><SpecStepperButton direction="up" disabled/><span>禁用 · 增加</span></div>
          <div class="button-variant button-variant--icon"><SpecStepperButton direction="down" disabled/><span>禁用 · 减少</span></div>
        </ButtonVariantGroup>
      </div>
    </DemoSection>
    <DemoSection id="input-number-states" title="交互状态" code={"import { SpecInputNumber } from './design-system';\n\n<SpecInputNumber previewState=\"hover\" />"}>
      <div class="button-variant-groups input-variant-groups">
        <ButtonVariantGroup title="240 × 36 · 状态">
          <div class="button-variant input-variant"><SpecInputNumber value={null} previewState="default"/><span>默认 · 空值</span></div>
          <div class="button-variant input-variant"><SpecInputNumber value={888} previewState="default"/><span>默认 · 已输入</span></div>
          <div class="button-variant input-variant"><SpecInputNumber value={null} previewState="hover"/><span>悬停 · 空值</span></div>
          <div class="button-variant input-variant"><SpecInputNumber value={888} previewState="hover"/><span>悬停 · 已输入</span></div>
          <div class="button-variant input-variant"><SpecInputNumber value={null} previewState="focus"/><span>聚焦 · 空值</span></div>
          <div class="button-variant input-variant"><SpecInputNumber value={888} previewState="focus"/><span>聚焦 · 已输入</span></div>
          <div class="button-variant input-variant"><SpecInputNumber value={null} previewState="focus-hover"/><span>聚焦悬停 · 空值</span></div>
          <div class="button-variant input-variant"><SpecInputNumber value={888} previewState="focus-hover"/><span>聚焦悬停 · 已输入</span></div>
          <div class="button-variant input-variant"><SpecInputNumber value={888} previewState="selection"/><span>选中 · 已输入</span></div>
          <div class="button-variant input-variant"><SpecInputNumber value={888} previewState="selection-hover"/><span>选中悬停 · 已输入</span></div>
          <div class="button-variant input-variant"><SpecInputNumber value={null} previewState="disabled" disabled/><span>禁用 · 空值</span></div>
          <div class="button-variant input-variant"><SpecInputNumber value={888} previewState="disabled" disabled/><span>禁用 · 已输入</span></div>
        </ButtonVariantGroup>
      </div>
    </DemoSection>
    <ApiSection rows={apiRowsByDoc["input-number"] ?? defaultApiRows}/>
    <TokenSection rows={[["color.border", suKeTokens.color.border], ["color.textPrimary", suKeTokens.color.textPrimary], ["control.md", `${suKeTokens.control.md}px`]]}/>
  </>; };
}, { name: "InputNumberPage", props: [] });
const MessagePage = defineComponent((props: Record<string, never>, { slots }) => {
    const meta = computed(() => (pageMeta.message));
    return () => { return <>
    <PageIntro meta={meta.value}/>
    <DemoSection id="message-variants" title="消息状态" code={"import { SpecMessage } from './design-system';\n\n<SpecMessage type=\"success\" />"}>
      <div class="button-variant-groups">
        <ButtonVariantGroup title="消息类型">
          <div class="button-variant"><SpecMessage type="error"/><span>错误提醒</span></div>
          <div class="button-variant"><SpecMessage type="success"/><span>操作成功</span></div>
        </ButtonVariantGroup>
      </div>
    </DemoSection>
    <ApiSection rows={apiRowsByDoc.message ?? defaultApiRows}/>
    <TokenSection rows={[["color.warning", suKeTokens.color.warning], ["color.success", suKeTokens.color.success], ["component.messageHeight", `${suKeTokens.component.messageHeight}px`], ["component.messageIcon", `${suKeTokens.component.messageIconWidth} × ${suKeTokens.component.messageIconHeight}px`], ["radius.message", `${suKeTokens.radius[8]}px`], ["shadow.middle", suKeTokens.shadow.middle]]}/>
  </>; };
}, { name: "MessagePage", props: [] });
const SwitchPage = defineComponent((props: Record<string, never>, { slots }) => {
    const meta = computed(() => (pageMeta.switch));
    const enabled = ref(false);
    const setEnabled = (next: typeof enabled.value | ((current: typeof enabled.value) => typeof enabled.value)) => { enabled.value = typeof next === "function" ? next(enabled.value) : next; };
    return () => { return <>
    <PageIntro meta={meta.value}/>
    <DemoSection id="switch-interaction" title="交互预览" code={"import { SpecSwitch } from './design-system';\n\n<SpecSwitch onChange={setEnabled} />"}>
      <div class="docs-demo__row docs-demo__row--wrap"><div class="button-variant"><SpecSwitch checked={enabled.value} onChange={setEnabled}/><span>{enabled.value ? "已开启" : "未开启"}</span></div></div>
    </DemoSection>
    <DemoSection id="switch-control" title="开关" code={"import { SpecSwitch } from './design-system';\n\n<SpecSwitch checked state=\"default\" />"}>
      <div class="button-variant-groups switch-variant-groups"><ButtonVariantGroup title="34 × 18 · 状态矩阵">
        <div class="button-variant button-variant--icon"><SpecSwitch state="default" interactive={false}/><span>默认关闭</span></div>
        <div class="button-variant button-variant--icon"><SpecSwitch checked state="default" interactive={false}/><span>默认开启</span></div>
        <div class="button-variant button-variant--icon"><SpecSwitch state="hover" interactive={false}/><span>悬停关闭</span></div>
        <div class="button-variant button-variant--icon"><SpecSwitch checked state="hover" interactive={false}/><span>悬停开启</span></div>
        <div class="button-variant button-variant--icon"><SpecSwitch state="disabled" disabled interactive={false}/><span>禁用关闭</span></div>
        <div class="button-variant button-variant--icon"><SpecSwitch checked state="disabled" disabled interactive={false}/><span>禁用开启</span></div>
      </ButtonVariantGroup></div>
    </DemoSection>
    <ApiSection rows={apiRowsByDoc.switch ?? defaultApiRows}/>
    <TokenSection rows={[["color.brand", suKeTokens.color.brand], ["color.border", suKeTokens.color.border], ["component.switchWidth", `${suKeTokens.component.switchWidth}px`], ["component.switchHeight", `${suKeTokens.component.switchHeight}px`]]}/>
  </>; };
}, { name: "SwitchPage", props: [] });
const RadioOptionGroupPreview = defineComponent((props: Record<string, never>, { slots }) => {
    const selected = ref(1);
    const setSelected = (next: typeof selected.value | ((current: typeof selected.value) => typeof selected.value)) => { selected.value = typeof next === "function" ? next(selected.value) : next; };
    const labels = computed(() => (["选项一", "选项二", "选项三"]));
    return () => { return <div class="radio-option-group-preview" role="radiogroup" aria-label="单选项组合">
    {labels.value.map((label, index) => <SpecRadioOption key={label} label={label} checked={selected.value === index} interactive onChange={() => setSelected(index)}/>)}
  </div>; };
}, { name: "RadioOptionGroupPreview", props: [] });
const RadioPage = defineComponent((props: Record<string, never>, { slots }) => {
    const meta = computed(() => (pageMeta.radio));
    return () => { return <>
    <PageIntro meta={meta.value}/>
    <DemoSection id="radio-interaction" title="交互预览" code={"import { SpecRadio, SpecRadioOption } from './design-system';\n\n<SpecRadio allowUncheck />\n<SpecRadioOption interactive allowUncheck />"}>
      <div class="docs-demo__row docs-demo__row--wrap"><SpecRadio allowUncheck/><SpecRadioOption label="可交互单选项" interactive allowUncheck/></div>
    </DemoSection>
    <DemoSection id="radio-control" title="单选框" code={"import { SpecRadio } from './design-system';\n\n<SpecRadio checked />"}>
      <div class="button-variant-groups radio-variant-groups"><ButtonVariantGroup title="16 × 16 · 状态矩阵">
        <div class="button-variant button-variant--icon"><SpecRadio state="default" interactive={false}/><span>默认未选</span></div>
        <div class="button-variant button-variant--icon"><SpecRadio state="hover" interactive={false}/><span>悬停未选</span></div>
        <div class="button-variant button-variant--icon"><SpecRadio disabled state="disabled" interactive={false}/><span>禁用未选</span></div>
        <div class="button-variant button-variant--icon"><SpecRadio checked state="default" interactive={false}/><span>默认已选</span></div>
        <div class="button-variant button-variant--icon"><SpecRadio checked disabled state="disabled" interactive={false}/><span>禁用已选</span></div>
      </ButtonVariantGroup></div>
    </DemoSection>
    <DemoSection id="radio-labeled-option" title="单选项" code={"import { SpecRadioOption } from './design-system';\n\n<SpecRadioOption info />"}>
      <div class="button-variant-groups radio-variant-groups"><ButtonVariantGroup title="带文本 · 状态矩阵">
        <div class="button-variant"><SpecRadioOption /><span>默认未选</span></div>
        <div class="button-variant"><SpecRadioOption state="hover" label="单选项"/><span>悬停未选</span></div>
        <div class="button-variant"><SpecRadioOption checked label="单选项"/><span>默认已选</span></div>
        <div class="button-variant"><SpecRadioOption disabled state="disabled" label="单选项"/><span>禁用未选</span></div>
        <div class="button-variant"><SpecRadioOption checked disabled state="disabled" label="单选项"/><span>禁用已选</span></div>
      </ButtonVariantGroup>
      <ButtonVariantGroup title="带 info · 状态矩阵">
        <div class="button-variant"><SpecRadioOption info/><span>默认未选</span></div>
        <div class="button-variant"><SpecRadioOption state="hover" label="单选项" info/><span>悬停未选</span></div>
        <div class="button-variant"><SpecRadioOption checked label="单选项" info/><span>默认已选</span></div>
        <div class="button-variant"><SpecRadioOption disabled state="disabled" label="单选项" info/><span>禁用未选</span></div>
        <div class="button-variant"><SpecRadioOption checked disabled state="disabled" label="单选项" info/><span>禁用已选</span></div>
      </ButtonVariantGroup></div>
    </DemoSection>
    <DemoSection id="radio-group" title="单选项组合" code={"import { SpecRadioOption } from './design-system';\n\n<SpecRadioOption label=\"选项一\" />\n<SpecRadioOption label=\"选项二\" />"}>
      <RadioOptionGroupPreview />
    </DemoSection>
    <ApiSection rows={apiRowsByDoc.radio ?? defaultApiRows}/>
    <TokenSection rows={[["color.border", suKeTokens.color.border], ["color.textPrimary", suKeTokens.color.textPrimary], ["control.md", `${suKeTokens.control.md}px`], ["radius.full", `${suKeTokens.radius.full}px`]]}/>
  </>; };
}, { name: "RadioPage", props: [] });
type DatePickerFieldVariant = {
    state: DatePickerVariantState;
    selected?: boolean;
    label: string;
};
const datePickerFieldVariants: DatePickerFieldVariant[] = [
    { state: 'default', label: '默认 · 空值' },
    { state: 'default', selected: true, label: '默认 · 已选' },
    { state: 'hover', label: '悬停 · 空值' },
    { state: 'hover', selected: true, label: '悬停 · 已选' },
    { state: 'selected', label: '选中 · 空值' },
    { state: 'selected', selected: true, label: '选中 · 已选' },
];
const DatePickerPage = defineComponent((props: Record<string, never>, { slots }) => {
    const meta = computed(() => (pageMeta["date-picker"]));
    return () => { return <>
    <PageIntro meta={meta.value}/>
    <DemoSection id="date-picker-field" title="日期选择器" code={"import { SpecDatePicker } from './design-system';\n\n<SpecDatePicker />"}>
      <div class="button-variant-groups">
        <ButtonVariantGroup title="240 × 36 · 基础状态">
          {datePickerFieldVariants.map(variant => <div class="button-variant date-picker-variant" key={`${variant.state}-${variant.selected ? "selected" : "empty"}`}><SpecDatePicker previewState={variant.state} selected={variant.selected}/><span>{variant.label}</span></div>)}
        </ButtonVariantGroup>
        <ButtonVariantGroup title="交互预览">
          <div class="button-variant date-picker-variant"><SpecDatePicker /><span>可交互</span></div>
        </ButtonVariantGroup>
      </div>
    </DemoSection>
    <DemoSection id="date-picker-year" title="年份单元" code={"import { SpecYearCell } from './design-system';\n\n<SpecYearCell state=\"selected\" />"}>
      <div class="button-variant-groups">
        <ButtonVariantGroup title="年份状态">
          <div class="button-variant date-picker-year-variant"><SpecYearCell /><span>默认</span></div>
          <div class="button-variant date-picker-year-variant"><SpecYearCell state="hover"/><span>悬停</span></div>
          <div class="button-variant date-picker-year-variant"><SpecYearCell state="selected"/><span>选中</span></div>
          <div class="button-variant date-picker-year-variant"><SpecYearCell state="disabled"/><span>禁用</span></div>
        </ButtonVariantGroup>
      </div>
    </DemoSection>
    <DemoSection id="date-picker-cell" title="日期单元" code={"import { SpecCalendarCell } from './design-system';\n\n<SpecCalendarCell state=\"range-start\" />"}>
      <div class="button-variant-groups">
        <ButtonVariantGroup title="36 × 36 · 日期状态">
          <div class="button-variant button-variant--icon date-picker-cell-variant"><SpecCalendarCell /><span>默认</span></div>
          <div class="button-variant button-variant--icon date-picker-cell-variant"><SpecCalendarCell state="hover"/><span>悬停</span></div>
          <div class="button-variant button-variant--icon date-picker-cell-variant"><SpecCalendarCell state="range-start"/><span>范围开始</span></div>
          <div class="button-variant button-variant--icon date-picker-cell-variant"><SpecCalendarCell state="in-range"/><span>范围内</span></div>
          <div class="button-variant button-variant--icon date-picker-cell-variant"><SpecCalendarCell state="range-end"/><span>范围结束</span></div>
          <div class="button-variant button-variant--icon date-picker-cell-variant"><SpecCalendarCell value={30} state="extra"/><span>额外日期</span></div>
          <div class="button-variant button-variant--icon date-picker-cell-variant"><SpecCalendarCell state="disabled"/><span>禁用</span></div>
        </ButtonVariantGroup>
      </div>
    </DemoSection>
    <DemoSection id="date-picker-menu" title="日期菜单" code={"import { SpecDateMenu } from './design-system';\n\n<SpecDateMenu mode=\"month\" />"}>
      <div class="button-variant-groups date-picker-menu-groups">
        <ButtonVariantGroup title="月份面板"><div class="date-picker-menu-variant"><SpecDateMenu mode="month" standalone/></div></ButtonVariantGroup>
        <ButtonVariantGroup title="年份面板"><div class="date-picker-menu-variant"><SpecDateMenu mode="year" standalone/></div></ButtonVariantGroup>
        <ButtonVariantGroup title="月份选择面板"><div class="date-picker-menu-variant"><SpecDateMenu mode="month-select" standalone/></div></ButtonVariantGroup>
      </div>
    </DemoSection>
    <ApiSection rows={apiRowsByDoc["date-picker"] ?? defaultApiRows}/>
    <TokenSection rows={[["color.border", suKeTokens.color.border], ["color.textPrimary", suKeTokens.color.textPrimary], ["control.md", `${suKeTokens.control.md}px`]]}/>
  </>; };
}, { name: "DatePickerPage", props: [] });
const IconPage = defineComponent((props: Record<string, never>, { slots }) => {
    const meta = computed(() => (pageMeta.icon));
    return () => { return <>
    <PageIntro meta={meta.value}/>
    <DemoSection id="icon-wrapper" title="图标包裹层" code={"import { SpecIconCatalog } from './design-system';\n\n<SpecIconCatalog section=\"wrapper\" />"}>
      <SpecIconCatalog section="wrapper" showHeading={false}/>
    </DemoSection>
    <DemoSection id="icon-linear" title="线性图标" description="160 个线性图标 · 24 × 24px" code={'<SpecIconCatalog section="线性图标" />\n<SpecFigmaIcon name="play-one" />\n<SpecFigmaIcon name="pause" />'}>
      <SpecIconCatalog section="线性图标" showHeading={false}/>
    </DemoSection>
    <DemoSection id="icon-filled" title="面性图标" description="21 个面性图标 · 24 × 24px / 56 × 56px" code={"<SpecIconCatalog section=\"面性图标\" />"}>
      <SpecIconCatalog section="面性图标" showHeading={false}/>
    </DemoSection>
    <DemoSection id="icon-skeuomorphic" title="拟物图标" description="7 个拟物图标 · 56 × 56px" code={"<SpecIconCatalog section=\"拟物图标\" />"}>
      <SpecIconCatalog section="拟物图标" showHeading={false}/>
    </DemoSection>
    <ApiSection rows={apiRowsByDoc.icon ?? defaultApiRows}/>
    <TokenSection rows={[["color.icon", suKeTokens.color.textPrimary], ["control.md", `${suKeTokens.control.md}px`]]}/>
  </>; };
}, { name: "IconPage", props: [] });
const MenuPage = defineComponent((props: Record<string, never>, { slots }) => {
    const meta = computed(() => (pageMeta.menu));
    return () => { return <>
    <PageIntro meta={meta.value}/>
    <DemoSection id="menu-item" title="菜单项" code={"import { SpecMenuItem } from './design-system';\n\n<SpecMenuItem state=\"selected\">菜单项</SpecMenuItem>"}>
      <div class="spec-menu-item-preview">
        <SpecMenuItem state="default">菜单项</SpecMenuItem>
        <SpecMenuItem state="hover">菜单项</SpecMenuItem>
        <SpecMenuItem state="selected">菜单项</SpecMenuItem>
      </div>
    </DemoSection>
    <DemoSection id="menu-navigation" title="侧边导航菜单" code={"import { SpecSideNavigationMenu } from './design-system';\n\n<SpecSideNavigationMenu />"}>
      <SpecSideNavigationMenu />
    </DemoSection>
    <ApiSection rows={apiRowsByDoc.menu ?? defaultApiRows}/>
    <TokenSection rows={[["color.brand", suKeTokens.color.brand], ["color.surfaceHover", suKeTokens.color.surfaceHover], ["radius.lg", `${suKeTokens.radius.lg}px`], ["control.lg", `${suKeTokens.control.lg}px`]]}/>
  </>; };
}, { name: "MenuPage", props: [] });
const ApiSection = defineComponent((props: {
    rows: Array<[
        string,
        string,
        string,
        string
    ]>;
}, { slots }) => {
    const rows = computed(() => props.rows);
    return () => { return <section class="docs-section" id="api"><div class="docs-section__heading"><h2>API</h2></div><div class="docs-table"><div class="docs-table__row docs-table__head"><span>参数</span><span>说明</span><span>类型</span><span>默认值</span></div>{rows.value.map(([name, description, type, defaultValue]) => <div class="docs-table__row" key={name}><code>{name}</code><span>{description}</span><code>{type}</code><span>{defaultValue}</span></div>)}</div></section>; };
}, { name: "ApiSection", props: ["rows"] });
const TokenSection = defineComponent((props: {
    rows: Array<[
        string,
        string
    ]>;
}, { slots }) => {
    const rows = computed(() => props.rows);
    return () => { return <section class="docs-section" id="tokens"><div class="docs-section__heading"><h2>设计变量</h2></div><div class="docs-token-table">{rows.value.map(([name, value]) => <div key={name}><code>{name}</code><span>{value}</span></div>)}</div></section>; };
}, { name: "TokenSection", props: ["rows"] });
const overviewGroups = navGroups.slice(1).map((group, index) => ({ ...group, id: `overview-category-${index}` }));
const OverviewPage = defineComponent((props: { onSelect: (key: DocKey) => void }) => {
    const navigation = inject(docNavigationKey)!;
    const count = overviewGroups.reduce((total, group) => total + group.items.length, 0);
    const visit = (event: MouseEvent, key: DocKey) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        props.onSelect(key);
    };
    return () => <>
      <section class="docs-hero docs-hero--component docs-hero--overview" id="usage">
        <div class="docs-breadcrumb"><span>组件</span><span>/</span><span>总览</span></div>
        <h1>组件总览</h1>
        <p>探索速课的 {count} 个组件，为产品构建一致、流畅的使用体验。</p>
        <div class="overview-hero__art" aria-hidden="true"><div class="overview-hero__tile overview-hero__tile--back"/><div class="overview-hero__tile overview-hero__tile--front"><span/><span/><span/><span/></div><div class="overview-hero__bracket">&lt;/&gt;</div></div>
      </section>
      <DocTabBar items={overviewGroups.map(group => ({ key: group.id, label: group.label, count: group.items.length, href: `#${group.id}` }))} active={overviewGroups.some(group => group.id === navigation.section.value) ? navigation.section.value : overviewGroups[0]!.id} label="组件分类" onSelect={id => { navigation.section.value = id; document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} />
      <div class="overview-catalog" id="examples">
        {overviewGroups.map(group => <section class="docs-section overview-group" id={group.id} key={group.id} aria-labelledby={`${group.id}-title`}>
          <div class="overview-group__heading"><h2 id={`${group.id}-title`}>{group.label}</h2><span>{group.items.length}</span></div>
          <div class="overview-grid">{group.items.map(item => <a class="overview-card" href={`#${item.key}`} key={item.key} onClick={event => visit(event, item.key)}>
            <span class="overview-card__preview"><OverviewPreview kind={item.key}/></span>
            <span class="overview-card__caption"><span>{item.label}</span><span class="overview-card__arrow" aria-hidden="true">↗</span></span>
          </a>)}</div>
        </section>)}
      </div>
    </>;
}, { name: 'OverviewPage', props: ['onSelect'] });
const validDocKeys: DocKey[] = [
    'overview', 'tokens', 'button', 'icon', 'icon-button', 'outline-button', 'text-button', 'menu', 'pagination', 'form-label', 'clear-button', 'message', 'tooltip', 'modal',
    'input', 'search', 'textarea', 'input-number', 'stepper', 'radio', 'radio-option', 'date-picker', 'date-menu', 'calendar-cell', 'year-cell', 'select', 'dropdown', 'option', 'checkbox', 'checkbox-option', 'slider', 'range-slider', 'switch', 'color-picker',
    'badge', 'table', 'content-cell', 'title', 'tabs', 'tag', 'scrollbar', 'feedback',
];
// Resolve old links to the current documentation pages.
const mergedDocAliases: Record<string, DocKey> = {
    mapping: 'overview',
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
type ApiRow = [
    string,
    string,
    string,
    string
];
const defaultApiRows: ApiRow[] = [['children', '组件内容', 'VNodeChild', '-']];
const apiRowsByDoc: Partial<Record<DocKey, ApiRow[]>> = {
    button: [['tone', '按钮主题', 'theme | dark | gray | light | plain | red', 'theme'], ['state', '设计稿状态', 'default | hover | disabled | loading | selected', 'default'], ['size', '按钮尺寸', 'large | medium', 'large']],
    menu: [['state', '菜单项状态', 'default | hover | selected', 'default'], ['children', '菜单项文本', 'VNodeChild', '菜单项'], ['icon', '自定义菜单图标，未传时保留默认图标', 'VNodeChild', 'Figma 默认图标'], ['groups', '侧边导航分组', 'SideNavigationGroup[]', 'Figma 默认分组']],
    pagination: [['current', '当前页码', 'number', '1'], ['total', '数据总条数', 'number', '100'], ['pageSize', '每页条数', 'number', '20'], ['pageCount', '总页数覆盖值', 'number', '-'], ['onChange', '页码变化回调', '(page: number) => void', '-'], ['onPageSizeChange', '每页条数变化回调', '(pageSize: number) => void', '-']],
    input: [['placeholder', '占位文本', 'string', '请输入'], ['error', '错误状态', 'boolean', 'false'], ['required', '显示必填标记', 'boolean', 'false'], ['showCount', '显示字数统计', 'boolean', 'false'], ['maxLength', '最大输入长度', 'number', '50'], ['previewState', '设计稿状态', 'default | error | hover | focus | focus-hover | selection | selection-hover | disabled', '-'], ['disabled', '禁用状态', 'boolean', 'false']],
    search: [['placeholder', '占位文本', 'string', '请输入'], ['initialValue', '初始内容', 'string', '-'], ['previewState', '设计稿状态', 'default | hover | selection-text | selected | disabled', '-'], ['disabled', '禁用状态', 'boolean', 'false']],
    textarea: [['placeholder', '占位文本', 'string', '请输入'], ['maxLength', '最大字数', 'number', '500'], ['error', '错误状态', 'boolean', 'false'], ['disabled', '禁用状态', 'boolean', 'false']],
    tooltip: [['children', '提示内容', 'VNodeChild', '-'], ['position', '提示位置', 'SpecTooltipPosition', 'top-center'], ['triggerLabel', '图标旁的说明文字（不触发提示）', 'VNodeChild', '悬停查看提示'], ['overflowText', '直接展示文本，仅在截断时悬停提示全文，位置自动避让屏幕边缘', 'string', '-']],
    message: [['type', '消息类型', 'error | success', 'error']],
    icon: [['name', '图标名称', 'string', '-'], ['category', '同名图标所属分类', '线性图标 | 面性图标 | 拟物图标', '自动匹配'], ['nodeId', '精确选择同名图标的 Figma 节点', 'string', '-'], ['size', '图标展示尺寸', 'number', '24']],
    'input-number': [['variant', '数值调整形态', 'right | sides', 'right'], ['value', '当前数值', 'number | null', '888'], ['onChange', '数值变化回调', '(value: number | null) => void', '-'], ['suffix', '右侧调整形态显示后缀', 'boolean', 'true'], ['previewState', '设计稿状态', 'default | hover | focus | focus-hover | selection | selection-hover | disabled', '-'], ['disabled', '禁用状态', 'boolean', 'false']],
    radio: [['checked', '是否选中', 'boolean', 'false'], ['disabled', '是否禁用', 'boolean', 'false'], ['state', '设计稿状态', 'default | hover | disabled', 'default'], ['allowUncheck', '交互预览允许再次点击取消选中', 'boolean', 'false'], ['label', '可选的附加标签', 'VNodeChild', '-']],
    'radio-option': [['checked', '是否选中', 'boolean', 'false'], ['state', '设计稿状态', 'default | hover | disabled', 'default'], ['label', '标签内容', 'VNodeChild', '单选项'], ['info', '显示说明图标', 'boolean', 'false']],
    'date-picker': [['selected', '是否展示已选范围', 'boolean', 'false'], ['previewState', '设计稿状态', 'default | hover | selected', '-'], ['disabled', '是否禁用', 'boolean', 'false']],
    'date-menu': [['mode', '面板类型', 'month | year | month-select', 'month']],
    'calendar-cell': [['value', '日期内容', 'number | string', '1'], ['state', '设计稿状态', 'default | hover | range-start | in-range | range-end | extra | disabled', 'default']],
    'year-cell': [['value', '年份内容', 'VNodeChild', '2020'], ['state', '设计稿状态', 'default | hover | selected | disabled', 'default']],
    select: [['options', '选项内容', 'string[]', '下拉列表项 × 3'], ['initialSelected', '初始选项下标', 'number | null', 'null'], ['open', '是否默认展开列表', 'boolean', 'false'], ['disabled', '是否禁用选择器', 'boolean', 'false'], ['previewState', '静态状态', 'default | hover | selected | hover-selected | disabled', '-'], ['onChange', '选择回调', '(index: number) => void', '-']],
    dropdown: [['count', '列表数量', '1 | 2 | 3 | 4 | 5 | 6 | 7 | 7+', '4'], ['search', '显示搜索框', 'boolean', 'false'], ['loading', '搜索中状态', 'boolean', 'false'], ['noResults', '搜索无结果', 'boolean', 'false'], ['empty', '暂无数据', 'boolean', 'false']],
    option: [['children', '选项内容', 'VNodeChild', '下拉列表项'], ['selected', '是否选中', 'boolean', 'false'], ['highlighted', '是否悬停', 'boolean', 'false']],
    checkbox: [['checked', '是否选中', 'boolean', 'false'], ['indeterminate', '是否半选', 'boolean', 'false'], ['disabled', '是否禁用', 'boolean', 'false']],
    'checkbox-option': [['checked', '是否选中', 'boolean', 'false'], ['indeterminate', '是否半选', 'boolean', 'false'], ['state', '设计稿状态', 'default | hover | disabled', 'default'], ['label', '标签内容', 'VNodeChild', '复选项']],
    slider: [['state', '设计稿状态', 'default | hover | pressed | disabled', 'default']],
    'range-slider': [['value', '当前值', 'number', '50'], ['vertical', '是否垂直', 'boolean', 'false'], ['disabled', '是否禁用', 'boolean', 'false']],
    switch: [['checked', '是否开启', 'boolean', 'false'], ['state', '设计稿状态', 'default | hover | disabled', 'default'], ['disabled', '是否禁用', 'boolean', 'false'], ['interactive', '是否启用交互预览', 'boolean', 'true'], ['onChange', '状态变化回调', '(checked: boolean) => void', '-']],
    'color-picker': [['presets', '显示预设颜色', 'boolean', 'true'], ['opacity', '显示透明度', 'boolean', 'true'], ['smartMatch', '智能匹配图标', 'boolean', 'false'], ['toolbar', '工具栏形态', 'boolean', 'false'], ['previewState', '静态状态', 'default | hover | selected', '-']],
    modal: [['open', '显示弹窗', 'boolean', 'false'], ['variant', '弹窗类型', 'standard | confirm', 'standard'], ['preview', '静态展示', 'boolean', 'false'], ['onClose', '取消与关闭回调', '() => void', '-'], ['onConfirm', '确认回调', '() => void', '-']],
    badge: [['color', '徽标颜色', 'blue | orange', 'orange'], ['children', '徽标内容', 'VNodeChild', 'V1 / V2']],
    table: [['rows', '表格数据', 'string[][]', '默认数据']],
    tabs: [['items', '标签项', 'string[]', 'Tab1、Tab2、Tab3、Tab4、Tab5'], ['size', '普通型尺寸', 'medium | small', 'medium'], ['variant', '展示形态', 'item | group | text | capsule | capsule-group', 'group'], ['capsuleSize', '胶囊尺寸', 'large | small', 'large'], ['capsuleTheme', '胶囊主题', 'dark | white | gray', 'dark'], ['capsuleGroup', '组合样式', 'large | small | gray | white', 'large'], ['showIcon', '显示图标', 'boolean', 'true'], ['previewStates', '静态状态预览', 'TabVariantState[]', '-']],
    tag: [['color', '标签颜色', 'blue | gray | red | green | orange', 'orange'], ['closable', '是否可关闭', 'boolean', 'false']],
    'content-cell': [['children', '单元格内容', 'VNodeChild', '内容单元格'], ['state', '设计稿状态', 'default | hover | selected', 'default']],
    title: [['children', '标题内容', 'VNodeChild', '标题'], ['level', '标题层级', '1 | 2 | 3', '2']],
    scrollbar: [['horizontal', '是否横向滚动条', 'boolean', 'false'], ['state', '静态状态', 'default | hover', '-'], ['value', '滚动位置', 'number (0–1)', '0'], ['onChange', '滚动位置变化', '(value: number) => void', '-']],
};
const ComponentPage = defineComponent((props: {
    doc: DocKey;
    onOpenModal: () => void;
}, { slots }) => {
    const doc = computed(() => props.doc);
    const onOpenModal = computed(() => props.onOpenModal);
    const meta = computed(() => (pageMeta[doc.value]));
    const examples = computed<Partial<Record<DocKey, VNodeChild>>>(() => ({
        button: <><div class="docs-demo__row docs-demo__row--wrap"><SpecButton tone="theme">按钮名称</SpecButton><SpecButton tone="dark">按钮名称</SpecButton><SpecButton tone="gray">按钮名称</SpecButton><SpecButton tone="light">按钮名称</SpecButton><SpecButton tone="plain">按钮名称</SpecButton><SpecButton tone="red">按钮名称</SpecButton><SpecOutlineButton color="gray">描边按钮</SpecOutlineButton><SpecTextButton color="theme">文字按钮</SpecTextButton></div><div class="docs-demo__label">交互预览</div><div class="docs-demo__row"><SpecButton tone="theme">默认按钮</SpecButton><SpecButton tone="plain" icon={false}>次要操作</SpecButton></div></>,
        navigation: <div class="docs-demo__stack"><div class="docs-demo__row"><SpecMenuItem>默认菜单项</SpecMenuItem><SpecMenuItem state="hover">悬停菜单项</SpecMenuItem><SpecMenuItem state="selected">选中菜单项</SpecMenuItem></div><SpecPagination total={68} current={2}/></div>,
        "icon-button": <div class="docs-demo__row"><SpecIconButton /><SpecIconButton size={36} floating theme state="hover"/><SpecIconButton size={36} state="selected" outlined/><SpecIconButton state="disabled"/></div>,
        "outline-button": <div class="docs-demo__row docs-demo__row--wrap"><SpecOutlineButton color="gray">灰色按钮</SpecOutlineButton><SpecOutlineButton color="blue" state="hover">蓝色按钮</SpecOutlineButton><SpecOutlineButton color="red">红色按钮</SpecOutlineButton><SpecOutlineButton color="gray" state="disabled">禁用按钮</SpecOutlineButton></div>,
        "text-button": <div class="docs-demo__row docs-demo__row--wrap"><SpecTextButton color="gray">灰色文字</SpecTextButton><SpecTextButton color="theme" state="hover">主题文字</SpecTextButton><SpecTextButton color="red">红色文字</SpecTextButton><SpecTextButton color="theme" vertical>竖排</SpecTextButton></div>,
        pagination: <SpecPagination total={100} pageSize={20} pageCount={10}/>,
        "form-label": <div class="docs-demo__stack"><SpecFormLabel>字段名称</SpecFormLabel><SpecFormLabel required>必填字段</SpecFormLabel><SpecFormLabel help bold>带说明字段</SpecFormLabel></div>,
        "clear-button": <div class="docs-demo__row"><SpecClearButton /><SpecClearButton state="hover"/></div>,
        input: <>
      <DemoSection id="input-basic" title="基础输入框" code={"import { SpecInput } from './design-system';\n\n<SpecInput />"}>
        <div class="button-variant-groups input-variant-groups">
      <ButtonVariantGroup title="交互预览">
        <div class="button-variant input-variant"><SpecInput placeholder="请输入"/><span>可交互</span></div>
      </ButtonVariantGroup>
      <ButtonVariantGroup title="240 × 36 · 状态">
        {([
            ["default", "空值"],
            ["default-filled", "已输入"],
            ["error", "错误 · 空值"],
            ["error-filled", "错误 · 已输入"],
            ["hover", "悬停 · 空值"],
            ["hover-filled", "悬停 · 已输入"],
            ["focus", "聚焦 · 空值"],
            ["focus-filled", "聚焦 · 已输入"],
            ["focus-hover", "聚焦悬停 · 空值"],
            ["focus-hover-filled", "聚焦悬停 · 已输入"],
            ["selection", "选中文字"],
            ["selection-hover", "选中文字 · 悬停"],
            ["disabled", "禁用 · 空值"],
            ["disabled-filled", "禁用 · 已输入"],
        ] as const).map(([state, label]) => {
            const previewState = state.replace("-filled", "") as "default" | "error" | "hover" | "focus" | "focus-hover" | "selection" | "selection-hover" | "disabled";
            const filled = state.endsWith("-filled") || previewState === "selection" || previewState === "selection-hover";
            return <div class="button-variant input-variant" key={state}><SpecInput placeholder="请输入" initialValue={filled ? "已输入" : ""} previewState={previewState} disabled={previewState === "disabled"}/><span>{label}</span></div>;
        })}
      </ButtonVariantGroup>
        </div>
      </DemoSection>
      <DemoSection id="input-search" title="搜索框" code={"import { SpecSearchInput } from './design-system';\n\n<SpecSearchInput />"}>
        <div class="button-variant-groups input-variant-groups">
      <ButtonVariantGroup title="交互预览">
        <div class="button-variant input-variant"><SpecSearchInput /><span>可交互</span></div>
      </ButtonVariantGroup>
      <ButtonVariantGroup title="240 × 36 · 状态">
        {([
            ["default", false, "默认 · 空值"],
            ["default", true, "默认 · 已输入"],
            ["hover", false, "悬停 · 空值"],
            ["hover", true, "悬停 · 已输入"],
            ["selection-text", true, "选中文字"],
            ["selected", false, "选中 · 空值"],
            ["selected", true, "选中 · 已输入"],
            ["disabled", false, "禁用 · 空值"],
        ] as const).map(([state, filled, label]) => <div class="button-variant input-variant" key={`${state}-${filled ? "filled" : "empty"}`}><SpecSearchInput initialValue={filled ? "已输入" : ""} previewState={state} disabled={state === "disabled"}/><span>{label}</span></div>)}
      </ButtonVariantGroup>
        </div>
      </DemoSection>
      <DemoSection id="input-textarea" title="多行输入" code={"import { SpecTextarea } from './design-system';\n\n<SpecTextarea />"}>
        <div class="button-variant-groups input-variant-groups">
      <ButtonVariantGroup title="交互预览">
        <div class="button-variant input-variant input-variant--textarea"><SpecTextarea /><span>可交互</span></div>
      </ButtonVariantGroup>
      <ButtonVariantGroup title="状态">
        {([
            ["default", false, "默认 · 空值"],
            ["default", true, "默认 · 已输入"],
            ["hover", false, "悬停 · 空值"],
            ["hover", true, "悬停 · 已输入"],
            ["focus", false, "聚焦 · 空值"],
            ["focus", true, "聚焦 · 已输入"],
            ["focus-hover", false, "聚焦悬停 · 空值"],
            ["focus-hover", true, "聚焦悬停 · 已输入"],
            ["selection", true, "选中文字"],
            ["selection-hover", true, "选中文字 · 悬停"],
            ["disabled", false, "禁用 · 空值"],
            ["disabled", true, "禁用 · 已输入"],
            ["error", false, "错误 · 空值"],
            ["error", true, "错误 · 已输入"],
        ] as const).map(([state, filled, label]) => <div class="button-variant input-variant input-variant--textarea" key={`${state}-${filled ? "filled" : "empty"}`}><SpecTextarea initialValue={filled ? "已输入" : ""} previewState={state} error={state === "error"} disabled={state === "disabled"}/><span>{label}</span></div>)}
      </ButtonVariantGroup>
        </div>
      </DemoSection>
    </>,
        search: <div class="docs-demo__state-grid"><SpecSearchInput previewState="default"/><SpecSearchInput initialValue="已输入" previewState="default"/><SpecSearchInput previewState="hover"/><SpecSearchInput initialValue="已输入" previewState="hover"/><SpecSearchInput initialValue="已输入" previewState="selection-text"/><SpecSearchInput previewState="selected"/><SpecSearchInput initialValue="已输入" previewState="selected"/><SpecSearchInput previewState="disabled" disabled/></div>,
        textarea: <div class="docs-demo__stack"><SpecTextarea /><SpecTextarea error/><SpecTextarea disabled/></div>,
        stepper: <div class="docs-demo__row"><SpecStepperButton direction="up"/><SpecStepperButton direction="down"/><SpecStepperButton direction="up" disabled/></div>,
        radio: <div class="button-variant-groups radio-variant-groups">
      <ButtonVariantGroup title="Radio · 16 × 16 控制器">
        <div class="button-variant button-variant--icon"><SpecRadio state="default" interactive={false}/><span>默认未选</span></div>
        <div class="button-variant button-variant--icon"><SpecRadio state="hover" interactive={false}/><span>悬停未选</span></div>
        <div class="button-variant button-variant--icon"><SpecRadio disabled state="disabled" interactive={false}/><span>禁用未选</span></div>
        <div class="button-variant button-variant--icon"><SpecRadio checked state="default" interactive={false}/><span>默认已选</span></div>
        <div class="button-variant button-variant--icon"><SpecRadio checked disabled state="disabled" interactive={false}/><span>禁用已选</span></div>
      </ButtonVariantGroup>
      <ButtonVariantGroup title="RadioOption · 带文本单选项">
        <div class="button-variant"><SpecRadioOption info/><span>默认未选</span></div>
        <div class="button-variant"><SpecRadioOption state="hover" label="单选项" info/><span>悬停未选</span></div>
        <div class="button-variant"><SpecRadioOption checked label="单选项" info/><span>默认已选</span></div>
        <div class="button-variant"><SpecRadioOption disabled state="disabled" label="单选项" info/><span>禁用未选</span></div>
        <div class="button-variant"><SpecRadioOption checked disabled state="disabled" label="单选项" info/><span>禁用已选</span></div>
      </ButtonVariantGroup>
      <ButtonVariantGroup title="交互预览">
        <div class="button-variant"><SpecRadio /><span>Radio 可交互</span></div>
        <div class="button-variant"><SpecRadioOption label="可交互单选项" interactive/><span>RadioOption 可交互</span></div>
      </ButtonVariantGroup>
    </div>,
        "radio-option": <div class="docs-demo__row docs-demo__row--wrap"><SpecRadioOption info/><SpecRadioOption state="hover" label="悬停单选项" info/><SpecRadioOption checked label="已选单选项" info/><SpecRadioOption disabled state="disabled" label="禁用单选项" info/><SpecRadioOption checked disabled state="disabled" label="禁用已选" info/></div>,
        "date-picker": <div class="docs-demo__stack docs-date-picker-demo">
      <div class="docs-demo__label">DatePicker · 基础状态</div>
      <div class="docs-demo__state-grid">
        <SpecDatePicker previewState="default"/>
        <SpecDatePicker selected previewState="default"/>
        <SpecDatePicker previewState="hover"/>
        <SpecDatePicker selected previewState="hover"/>
        <SpecDatePicker previewState="selected"/>
        <SpecDatePicker selected previewState="selected"/>
      </div>
      <div class="docs-demo__label">DatePicker · 交互预览</div>
      <SpecDatePicker />
      <div class="docs-demo__label">DateMenu · 月份面板</div>
      <SpecDateMenu mode="month" standalone/>
      <div class="docs-demo__label">DateMenu · 年份面板</div>
      <SpecDateMenu mode="year" standalone/>
      <div class="docs-demo__label">DateMenu · 月份选择面板</div>
      <SpecDateMenu mode="month-select" standalone/>
      <div class="docs-demo__label">CalendarCell · 日期状态</div>
      <div class="docs-demo__row docs-demo__row--wrap">
        <SpecCalendarCell />
        <SpecCalendarCell state="hover"/>
        <SpecCalendarCell state="range-start"/>
        <SpecCalendarCell state="in-range"/>
        <SpecCalendarCell state="range-end"/>
        <SpecCalendarCell value={30} state="extra"/>
        <SpecCalendarCell state="disabled"/>
      </div>
      <div class="docs-demo__label">YearCell · 年份状态</div>
      <div class="docs-demo__row docs-demo__row--wrap">
        <SpecYearCell />
        <SpecYearCell state="hover"/>
        <SpecYearCell state="selected"/>
        <SpecYearCell state="disabled"/>
      </div>
    </div>,
        "date-menu": <div class="docs-demo__stack"><SpecDateMenu mode="month" standalone/><SpecDateMenu mode="year" standalone/><SpecDateMenu mode="month-select" standalone/></div>,
        "calendar-cell": <div class="docs-demo__row docs-demo__row--wrap"><SpecCalendarCell /><SpecCalendarCell state="hover"/><SpecCalendarCell state="range-start"/><SpecCalendarCell state="in-range"/><SpecCalendarCell state="range-end"/><SpecCalendarCell state="disabled"/></div>,
        "year-cell": <div class="docs-demo__row"><SpecYearCell /><SpecYearCell state="hover"/><SpecYearCell state="selected"/><SpecYearCell state="disabled"/></div>,
        select: <div class="docs-demo__stack"><div class="docs-demo__state-grid"><SpecSelect /><SpecSelect previewState="hover"/><SpecSelect initialSelected={0} previewState="hover-selected"/><SpecSelect previewState="disabled" disabled/><SpecSelect initialSelected={0} previewState="disabled" disabled/><SpecSelect previewState="selected"/><SpecSelect initialSelected={0} previewState="selected"/></div><SpecDropdownList count={4}/><SpecOption selected>选中列表项</SpecOption></div>,
        dropdown: <div class="docs-demo__stack"><div class="docs-demo__row docs-demo__row--wrap"><SpecDropdownList count={4}/><SpecDropdownList count={7} search/><SpecDropdownList count={7} search loading/><SpecDropdownList count={7} search noResults/><SpecDropdownList count={5} empty/></div><div class="docs-demo__row"><SpecOption highlighted>悬停列表项</SpecOption><SpecOption selected>选中列表项</SpecOption></div></div>,
        option: <div class="docs-demo__row docs-demo__row--wrap"><SpecOption>默认列表项</SpecOption><SpecOption highlighted>悬停列表项</SpecOption><SpecOption selected>选中列表项</SpecOption></div>,
        "checkbox-option": <div class="docs-demo__row docs-demo__row--wrap"><SpecCheckboxOption label="默认 · 未选"/><SpecCheckboxOption state="hover" label="悬停 · 未选"/><SpecCheckboxOption disabled state="disabled" label="禁用 · 未选"/><SpecCheckboxOption checked label="默认 · 已选"/><SpecCheckboxOption checked state="hover" label="悬停 · 已选"/><SpecCheckboxOption checked disabled state="disabled" label="禁用 · 已选"/><SpecCheckboxOption indeterminate label="默认 · 半选"/><SpecCheckboxOption indeterminate state="hover" label="悬停 · 半选"/><SpecCheckboxOption indeterminate disabled state="disabled" label="禁用 · 半选"/></div>,
        slider: <div class="docs-demo__row"><SpecRangeSlider /><SpecSlider state="default"/><SpecSlider state="hover"/><SpecSlider state="pressed"/><SpecSlider state="disabled"/><SpecRangeSlider vertical/></div>,
        "range-slider": <div class="docs-demo__row"><SpecRangeSlider /><SpecRangeSlider vertical/><SpecRangeSlider disabled/></div>,
        switch: <div class="docs-demo__row docs-demo__row--wrap"><SpecSwitch state="default"/><SpecSwitch checked state="default"/><SpecSwitch state="hover"/><SpecSwitch checked state="hover"/><SpecSwitch state="disabled" disabled/><SpecSwitch checked state="disabled" disabled/></div>,
        "color-picker": <div class="docs-demo__row"><SpecColorPicker /><SpecColorPicker opacity/></div>,
        tooltip: <>
      <DemoSection id="tooltip-interaction" title="交互预览" code={"import { SpecTooltip } from './design-system';\n\n<SpecTooltip>提示文本内容</SpecTooltip>"}>
        <div class="docs-demo__row"><SpecTooltip><span>提示文本内容</span></SpecTooltip></div>
      </DemoSection>
      <DemoSection id="tooltip-positions" title="位置状态" code={"import { SpecTooltipPreview } from './design-system';\n\n<SpecTooltipPreview position=\"top-left\" />"}>
        <div class="tooltip-preview-grid">
          {(["top-left", "top-center", "top-right", "left-center", "bottom-left", "bottom-center", "bottom-right", "right-center"] as const).map(position => <div class="tooltip-preview-item" key={position}><SpecTooltipPreview position={position}/><span>{({ "top-left": "上左", "top-center": "上中", "top-right": "上右", "left-center": "左中", "bottom-left": "下左", "bottom-center": "下中", "bottom-right": "下右", "right-center": "右中" } as const)[position]}</span></div>)}
        </div>
      </DemoSection>
    </>,
        modal: <div class="docs-demo__row"><SpecButton tone="plain" icon={false} onClick={onOpenModal.value}>打开弹窗</SpecButton></div>,
        badge: <div class="docs-demo__row"><SpecBadge color="blue">12</SpecBadge><SpecBadge color="orange">New</SpecBadge></div>,
        table: <SpecTable />,
        "content-cell": <div class="docs-demo__row"><SpecContentCell /><SpecContentCell state="hover"/><SpecContentCell state="selected">选中单元格</SpecContentCell></div>,
        title: <div class="docs-demo__stack"><SpecTitle level={1}>页面标题</SpecTitle><SpecTitle level={2}>区块标题</SpecTitle><SpecTitle level={3}>小节标题</SpecTitle></div>,
        tabs: <>
      <DemoSection id="tabs-standard" title="普通型" code={"import { SpecTabs } from './design-system';\n\n<SpecTabs variant=\"item\" />"}>
        <div class="button-variant-groups">
          <ButtonVariantGroup title="中号"><SpecTabs variant="item" size="medium" items={["Tab", "Tab", "Tab"]} previewStates={["default", "hover", "selected"]}/></ButtonVariantGroup>
          <ButtonVariantGroup title="小号"><SpecTabs variant="item" size="small" items={["Tab", "Tab", "Tab"]} previewStates={["default", "hover", "selected"]}/></ButtonVariantGroup>
          <ButtonVariantGroup title="普通型组合"><SpecTabs variant="group" items={["Tab1", "Tab2", "Tab3", "Tab4", "Tab5"]}/></ButtonVariantGroup>
        </div>
      </DemoSection>
      <DemoSection id="tabs-text" title="文本型" code={"import { SpecTabs } from './design-system';\n\n<SpecTabs variant=\"text\" />"}>
        <div class="button-variant-groups">
          <ButtonVariantGroup title="默认 / 悬停 / 选中"><SpecTabs variant="text" items={["Tab", "Tab", "Tab"]} previewStates={["default", "hover", "selected"]}/></ButtonVariantGroup>
          <ButtonVariantGroup title="文本型组合"><SpecTabs variant="text" items={["Tab1", "Tab2", "Tab3", "Tab4", "Tab5"]}/></ButtonVariantGroup>
        </div>
      </DemoSection>
      <DemoSection id="tabs-capsule" title="胶囊型" code={"import { SpecTabs } from './design-system';\n\n<SpecTabs variant=\"capsule\" capsuleSize=\"small\" capsuleTheme=\"white\" />"}>
        <div class="button-variant-groups">
          <ButtonVariantGroup title="大号 / 深色"><SpecTabs variant="capsule" capsuleSize="large" capsuleTheme="dark" items={["tab", "tab", "tab"]} previewStates={["default", "hover", "selected"]}/></ButtonVariantGroup>
          <ButtonVariantGroup title="小号 / 深色"><SpecTabs variant="capsule" capsuleSize="small" capsuleTheme="dark" items={["tab", "tab", "tab"]} previewStates={["default", "hover", "selected"]}/></ButtonVariantGroup>
          <ButtonVariantGroup title="小号 / 灰色主题"><SpecTabs variant="capsule" capsuleSize="small" capsuleTheme="gray" items={["tab", "tab", "tab"]} previewStates={["default", "hover", "selected"]}/></ButtonVariantGroup>
          <ButtonVariantGroup title="小号 / 白色主题"><SpecTabs variant="capsule" capsuleSize="small" capsuleTheme="white" items={["tab", "tab", "tab"]} previewStates={["default", "hover", "selected"]}/></ButtonVariantGroup>
        </div>
      </DemoSection>
      <DemoSection id="tabs-capsule-group" title="胶囊型组合" code={"import { SpecTabs } from './design-system';\n\n<SpecTabs variant=\"capsule-group\" capsuleGroup=\"white\" />"}>
        <div class="button-variant-groups">
          <ButtonVariantGroup title="大号 / 深色"><SpecTabs variant="capsule-group" capsuleGroup="large" items={["tab1", "tab2", "tab3"]}/></ButtonVariantGroup>
          <ButtonVariantGroup title="小号 / 深色"><SpecTabs variant="capsule-group" capsuleGroup="small" items={["tab1", "tab2"]}/></ButtonVariantGroup>
          <ButtonVariantGroup title="小号 / 灰色主题"><SpecTabs variant="capsule-group" capsuleGroup="gray" items={["tab1", "tab2", "tab3"]}/></ButtonVariantGroup>
          <ButtonVariantGroup title="白色主题"><SpecTabs variant="capsule-group" capsuleGroup="white" items={["tab1", "tab2", "tab3"]}/></ButtonVariantGroup>
        </div>
      </DemoSection>
    </>,
        tag: <div class="docs-demo__row docs-demo__row--wrap"><SpecTag>蓝色标签</SpecTag><SpecTag color="gray">灰色标签</SpecTag><SpecTag color="red" closable>可关闭标签</SpecTag><SpecTag color="green">绿色标签</SpecTag></div>,
        scrollbar: <div class="docs-demo__row"><SpecScrollbar /><SpecScrollbar horizontal/></div>,
    }));
    return () => { if (doc.value === "checkbox") return <><PageIntro meta={meta.value}/><CheckboxDocs/><ApiSection rows={apiRowsByDoc.checkbox ?? defaultApiRows}/><TokenSection rows={[["color.border", suKeTokens.color.border], ["color.textPrimary", suKeTokens.color.textPrimary], ["control.md", `${suKeTokens.control.md}px`]]}/></>; if (scopedDocKeys.includes(doc.value)) return <><PageIntro meta={meta.value}/><ScopedDocs doc={doc.value} apiRows={apiRowsByDoc[doc.value] ?? defaultApiRows}/></>; if (doc.value === "overview")
        return <OverviewPage onSelect={key => { window.location.hash = key; }}/>; if (doc.value === "tokens")
        return <><section class="docs-hero docs-hero--component" id="usage"><div class="docs-breadcrumb"><span>基础</span><span>/</span><span>设计变量</span></div><div class="docs-hero__title"><h1><span>Design Tokens</span> {meta.value.title}</h1></div><p>{meta.value.description}</p></section><DesignVariableCatalog /></>; if (doc.value === "button")
        return <ButtonPage onOpenModal={onOpenModal.value}/>; if (doc.value === "radio")
        return <RadioPage />; if (doc.value === "switch")
        return <SwitchPage />; if (doc.value === "icon")
        return <IconPage />; if (doc.value === "menu")
        return <MenuPage />; if (doc.value === "date-picker")
        return <DatePickerPage />; if (doc.value === "input-number")
        return <InputNumberPage />; if (doc.value === "message")
        return <MessagePage />; if (doc.value === "input")
        return <><PageIntro meta={meta.value}/>{examples.value.input}<ApiSection rows={apiRowsByDoc.input ?? defaultApiRows}/><TokenSection rows={[["color.border", suKeTokens.color.border], ["color.textPrimary", suKeTokens.color.textPrimary], ["control.md", `${suKeTokens.control.md}px`]]}/></>; if (doc.value === "tabs")
        return <><PageIntro meta={meta.value}/>{examples.value.tabs}<ApiSection rows={apiRowsByDoc.tabs ?? defaultApiRows}/><TokenSection rows={[["color.border", suKeTokens.color.border], ["color.textPrimary", suKeTokens.color.textPrimary], ["control.md", `${suKeTokens.control.md}px`]]}/></>; if (doc.value === "tooltip")
        return <><PageIntro meta={meta.value}/>{examples.value.tooltip}<ApiSection rows={apiRowsByDoc.tooltip ?? defaultApiRows}/><TokenSection rows={[["color.tooltip", suKeTokens.color.tooltip], ["radius.md", `${suKeTokens.radius.md}px`], ["shadow.middle", suKeTokens.shadow.middle]]}/></>; if (doc.value !== "feedback")
        return <><PageIntro meta={meta.value}/><DemoSection title="代码演示" code={`import { Spec${meta.value.english} } from './design-system';\n\n<Spec${meta.value.english} />`}>{examples.value[doc.value]}</DemoSection><ApiSection rows={apiRowsByDoc[doc.value] ?? defaultApiRows}/><TokenSection rows={[["color.border", suKeTokens.color.border], ["color.textPrimary", suKeTokens.color.textPrimary], ["control.md", `${suKeTokens.control.md}px`]]}/></>; return <><PageIntro meta={meta.value}/><DemoSection title="组件演示" code={"import { SpecMessage, SpecTooltip, SpecModal } from './design-system';"}><div class="docs-demo__stack"><SpecMessage type="error"/><SpecMessage type="success"/><div class="docs-demo__row"><SpecTooltip><span>上中文提示展示文本内容<br />上中文提示展示文本内容</span></SpecTooltip><SpecButton tone="plain" icon={false} onClick={onOpenModal.value}>打开弹窗</SpecButton></div></div></DemoSection><ApiSection rows={[["type", "反馈类型", "error | success", "error"], ["open", "控制弹窗显示", "boolean", "false"], ["onClose", "关闭弹窗回调", "() => void", "-"]]}/><TokenSection rows={[["color.error", suKeTokens.color.error], ["color.success", suKeTokens.color.success], ["shadow.middle", suKeTokens.shadow.middle]]}/></>; };
}, { name: "ComponentPage", props: ["doc", "onOpenModal"] });
const PageIntro = defineComponent((props: {
    meta: {
        title: string;
        english: string;
        description: string;
    };
}, { slots }) => {
    const meta = computed(() => props.meta);
    const category = computed(() => navGroups.find(group => group.items.some(item => pageMeta[item.key].english === meta.value.english))?.label ?? '组件');
    return () => <><section class="docs-hero docs-hero--component" id="usage">
      <div class="docs-breadcrumb"><span>组件</span><span>/</span><span>{category.value}</span></div>
      <div class="docs-hero__title"><h1><span>{meta.value.english}</span> {meta.value.title}</h1><span class="docs-hero__badge">Vue 3</span></div>
      <p>{meta.value.description}</p>
      <div class="docs-hero__visual" aria-hidden="true"><div class="docs-hero__visual-card"><i/><i/><i/><span/><span/></div></div>
    </section><DocTabs/></>;

}, { name: "PageIntro", props: ["meta"] });
const DocsApp = defineComponent((props: Record<string, never>, { slots }) => {
    type TemplateRoute = `${PageTemplateKey}-${'docs' | 'preview'}`;
    const readTemplateRoute = (hash: string): TemplateRoute | null => {
        const match = /^template-(shell|home|workbench)(-preview)?$/.exec(hash);
        return match ? `${match[1] as PageTemplateKey}-${match[2] ? 'preview' : 'docs'}` : null;
    };
    const templateRoute = ref(readTemplateRoute(window.location.hash.slice(1)));
    const templatePage = computed(() => (templateRoute.value?.split('-')[0] ?? 'shell') as PageTemplateKey);
    const lastTemplate = ref<PageTemplateKey>(templatePage.value);
    const previews = { shell: SuKeAppShell, home: HomeTemplatePreview, workbench: WorkbenchPreview };
    watch(templateRoute, route => { if (route) lastTemplate.value = templatePage.value; window.scrollTo({ top: 0 }); nextTick(revealActiveNavigation); });
    const active = ref<DocKey>((() => readDocKey(window.location.hash.slice(1)))());
    const setActive = (next: typeof active.value | ((current: typeof active.value) => typeof active.value)) => { active.value = typeof next === "function" ? next(active.value) : next; };
    const query = ref("");
    const setQuery = (next: typeof query.value | ((current: typeof query.value) => typeof query.value)) => { query.value = typeof next === "function" ? next(query.value) : next; };
    const view = ref<DocView>('examples');
    const section = ref('');
    const isComponent = computed(() => !['overview', 'tokens'].includes(active.value));
    const selectView = (next: DocView) => {
        view.value = next;
        section.value = '';
        nextTick(() => document.querySelector('.docs-page-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    };
    provide(docNavigationKey, { view, section, selectView });
    let scrollFrame = 0;
    const updateSection = () => {
        const sections = Array.from(document.querySelectorAll<HTMLElement>('.docs-main .docs-section, .docs-main .docs-variable-catalog')).filter(element => element.getClientRects().length);
        const anchorLine = window.innerWidth <= 760 ? 136 : 155;
        section.value = (sections.filter(element => element.getBoundingClientRect().top <= anchorLine).at(-1) ?? sections[0])?.id ?? '';
    };
    const handleScroll = () => {
        cancelAnimationFrame(scrollFrame);
        scrollFrame = requestAnimationFrame(updateSection);
    };
    const handleSearchShortcut = (event: KeyboardEvent) => {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            document.querySelector<HTMLInputElement>('.docs-header-search input')?.focus();
        }
        if (event.key === 'Escape' && document.activeElement?.matches('.docs-header-search input')) {
            setQuery('');
            (document.activeElement as HTMLInputElement).blur();
        }
    };
    const revealActiveNavigation = () => {
        const sidebar = document.querySelector<HTMLElement>('.docs-sidebar');
        const nav = sidebar?.querySelector<HTMLElement>('.docs-nav');
        const selected = sidebar?.querySelector<HTMLElement>('.docs-nav__item.is-active');
        if (!sidebar || !selected || !nav) return;
        if (window.innerWidth <= 760) {
            nav.scrollLeft += selected.getBoundingClientRect().left - nav.getBoundingClientRect().left - 16;
        } else {
            const bounds = sidebar.getBoundingClientRect();
            const itemBounds = selected.getBoundingClientRect();
            if (itemBounds.bottom > bounds.bottom || itemBounds.top < bounds.top) sidebar.scrollTop += itemBounds.top - bounds.top - 100;
        }
    };
    onMounted(() => {
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleScroll);
        window.addEventListener('keydown', handleSearchShortcut);
        nextTick(() => { updateSection(); revealActiveNavigation(); });
    });
    onUnmounted(() => {
        cancelAnimationFrame(scrollFrame);
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleScroll);
        window.removeEventListener('keydown', handleSearchShortcut);
    });
    watch(active, () => {
        view.value = 'examples';
        section.value = '';
        window.scrollTo({ top: 0 });
        nextTick(() => {
            updateSection();
            revealActiveNavigation();
        });
    }, { flush: 'post' });
    watch(view, () => nextTick(updateSection));
    const modalOpen = ref(false);
    const setModalOpen = (next: typeof modalOpen.value | ((current: typeof modalOpen.value) => typeof modalOpen.value)) => { modalOpen.value = typeof next === "function" ? next(modalOpen.value) : next; };
    watch(() => [], (_next, _previous, onCleanup) => { const cleanup = (() => {
        const handleHash = () => {
            const rawKey = window.location.hash.slice(1);
            templateRoute.value = readTemplateRoute(rawKey);
            if (templateRoute.value) return;
            const canonicalKey = readDocKey(rawKey);
            if (mergedDocAliases[rawKey])
                window.history.replaceState(null, "", `#${canonicalKey}`);
            setActive(canonicalKey);
        };
        handleHash();
        window.addEventListener("hashchange", handleHash);
        return () => window.removeEventListener("hashchange", handleHash);
    })(); if (typeof cleanup === "function")
        onCleanup(cleanup); }, { immediate: true });
    const selectPage = (key: DocKey) => {
        templateRoute.value = null;
        setActive(key);
        window.history.replaceState(null, "", `#${key}`);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };
    const selectWorkspace = (workspace: 'components' | 'templates') => {
        templateRoute.value = workspace === 'templates' ? `${lastTemplate.value}-docs` : null;
        setQuery('');
        window.history.pushState(null, '', workspace === 'templates' ? `#template-${lastTemplate.value}` : `#${active.value}`);
        window.scrollTo({ top: 0 });
        nextTick(() => { updateSection(); revealActiveNavigation(); });
    };
    return () => { if (templateRoute.value?.endsWith('preview')) {
        const Preview = previews[templatePage.value];
        return <SuKeDesignSystemProvider class="suke-shell-standalone"><Preview /></SuKeDesignSystemProvider>;
    }
    return <SuKeDesignSystemProvider class="docs-app-shell">
    <Header query={query.value} onQueryChange={setQuery} workspace={templateRoute.value ? 'templates' : 'components'} componentHref={`#${active.value}`} templateHref={`#template-${lastTemplate.value}`} onWorkspaceChange={selectWorkspace}/>
    <div class={`docs-layout${templateRoute.value ? ' docs-layout--templates' : ''}`} data-page={templateRoute.value ? `template-${templatePage.value}` : active.value}>
      {templateRoute.value ? <PageTemplateSidebar query={query.value} page={templatePage.value}/> : <Sidebar active={active.value} query={query.value} onSelect={selectPage}/>}
      <main class="docs-main" data-view={templateRoute.value ? 'all' : isComponent.value ? view.value : "all"}>{templateRoute.value ? <PageTemplateDocs key={templatePage.value} page={templatePage.value}/> : <ComponentPage key={active.value} doc={active.value} onOpenModal={() => setModalOpen(true)}/>}<footer class="docs-page-footer"><span>速课 Design</span><span>一致的设计，流畅的体验</span></footer></main>
      {!templateRoute.value && active.value !== "tokens" && active.value !== "overview" && <Toc active={active.value}/>}
    </div>
    <SpecModal open={modalOpen.value} onClose={() => setModalOpen(false)}/>
  </SuKeDesignSystemProvider>; };
}, { name: "DocsApp", props: [] });
export default DocsApp;
