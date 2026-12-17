import scopedAssets from '../design-system/scopedAssets.json';
import { figmaVariantMatrix } from '../figmaVariantMatrix';
import { computed, defineComponent, ref, watch, type CSSProperties, type VNodeChild, type Component } from 'vue';
import { Close, Delete, LoadingFour, Down, More, Setting, Up, Upload, } from '@icon-park/vue-next';
import { getBadgeVariantNode, getCalendarCellVariantNode, getCapsuleTabVariantNode, getCapsuleTabsGroupVariantNode, getCheckboxOptionVariantNode, getClearButtonVariantNode, getColorPanelVariantNode, getColorPickerVariantNode, getContentCellVariantNode, getDateMenuVariantNode, getDatePickerVariantNode, getDropdownItemVariantNode, getDropdownListVariantNode, getFormLabelVariantNode, getIconButtonVariantNode, getIconWrapperVariantNode, getInputNumberInputNode, getInputNumberStepperNode, getInputNumberSuffixNode, getInputNumberVariantNode, getMenuItemVariantNode, getOutlineButtonVariantNode, getRadioOptionVariantNode, getRadioVariantNode, getRangeSliderVariantNode, getSearchVariantNode, getScrollbarVariantNode, getSliderVariantNode, getStepperVariantNode, getSwitchVariantNode, getTableVariantNode, getTabVariantNode, getTextButtonVariantNode, getTextTabVariantNode, getTextareaVariantNode, getYearCellVariantNode, type CapsuleTabSize, type CapsuleTabTheme, type CapsuleTabsGroup, type DatePickerVariantState, type RadioVariantState, type SearchVariantState, type SliderVariantState, type SwitchVariantState, type TabVariantState, type TextareaVariantState } from '../figmaVariantMatrix';
import { SpecCheckbox, SpecInput, SpecSelect } from './SpecComponents';
import { suKeTokens } from '../tokens';
import type { ButtonHTMLAttributes, HTMLAttributes } from 'vue';
import figmaIconSvgs from '../design-system/figmaIconSvgs.json';
import figmaIconWrapperSvgs from '../design-system/figmaIconWrapperSvgs.json';
export const SpecIconWrapper = defineComponent((props: {
    children?: VNodeChild;
    size?: number;
    className?: string;
    nodeId?: string;
}, { slots }) => {
    const children = () => slots.default ? slots.default() : props.children;
    const size = computed(() => (props.size) === undefined ? suKeTokens.icon[16] : (props.size));
    const className = computed(() => (props.className) === undefined ? "" : (props.className));
    const nodeId = computed(() => props.nodeId);
    return () => { return <span class={`spec-icon-wrap spec-icon-wrap--${size.value} ${className.value}`.trim()} data-figma-node={nodeId.value ?? getIconWrapperVariantNode(size.value)} style={{ width: `${size.value}px`, height: `${size.value}px` }}>{children() ?? <Setting size={size.value} strokeWidth={2}/>}</span>; };
}, { name: "SpecIconWrapper", props: { "children": null, "size": null, "className": null, "nodeId": null } });
export const SpecIconButton = defineComponent((props: {
    icon?: VNodeChild;
    state?: "default" | "hover" | "selected" | "disabled";
    size?: 24 | 28 | 30 | 36;
    outlined?: boolean;
    dark?: boolean;
    grayBackground?: boolean;
    theme?: boolean;
    red?: boolean;
    floating?: boolean;
    nodeId?: string;
    className?: string;
    ariaLabel?: string;
    onClick?: () => void;
}, { slots }) => {
    const icon = computed(() => props.icon);
    const state = computed(() => (props.state) === undefined ? "default" : (props.state));
    const size = computed(() => (props.size) === undefined ? suKeTokens.size[30] as NonNullable<typeof props.size> : (props.size));
    const outlined = computed(() => (props.outlined) === undefined ? false : (props.outlined));
    const dark = computed(() => (props.dark) === undefined ? false : (props.dark));
    const grayBackground = computed(() => (props.grayBackground) === undefined ? false : (props.grayBackground));
    const theme = computed(() => (props.theme) === undefined ? false : (props.theme));
    const red = computed(() => (props.red) === undefined ? false : (props.red));
    const floating = computed(() => (props.floating) === undefined ? false : (props.floating));
    const nodeId = computed(() => props.nodeId);
    const className = computed(() => (props.className) === undefined ? "" : (props.className));
    const ariaLabel = computed(() => props.ariaLabel);
    const onClick = computed(() => props.onClick);
    const fallbackIcon = computed(() => (theme.value || dark.value ? "/figma-assets/button-dark.svg" : red.value ? "/figma-assets/button-red.svg" : "/figma-assets/button-light.svg"));
    return () => { return <button type="button" class={`spec-icon-button spec-icon-button--${size.value} spec-icon-button--${state.value}${outlined.value ? " is-outlined" : ""}${dark.value ? " is-dark" : ""}${grayBackground.value ? " has-gray-bg" : ""}${theme.value ? " is-theme" : ""}${red.value ? " is-red" : ""}${floating.value ? " is-floating" : ""}${className.value ? ` ${className.value}` : ""}`} data-figma-node={nodeId.value ?? getIconButtonVariantNode({ state: state.value, size: size.value, outlined: outlined.value, dark: dark.value, grayBackground: grayBackground.value, theme: theme.value, red: red.value, floating: floating.value })} data-figma-variant={`${state.value}-${size.value}-${outlined.value ? "outlined" : "plain"}`} aria-label={ariaLabel.value} disabled={state.value === "disabled"} onClick={onClick.value}>
    <SpecIconWrapper size={Math.min(size.value - suKeTokens.spacing[8], suKeTokens.icon[20])}>{icon.value ?? <span class="spec-icon spec-icon--asset" style={{ WebkitMaskImage: `url(${fallbackIcon.value})`, maskImage: `url(${fallbackIcon.value})` }} aria-hidden="true"/>}</SpecIconWrapper>
  </button>; };
}, { name: "SpecIconButton", props: { "icon": null, "state": null, "size": null, "outlined": { type: Boolean, default: undefined }, "dark": { type: Boolean, default: undefined }, "grayBackground": { type: Boolean, default: undefined }, "theme": { type: Boolean, default: undefined }, "red": { type: Boolean, default: undefined }, "floating": { type: Boolean, default: undefined }, "nodeId": null, "className": null, "ariaLabel": null, "onClick": null } });
export const SpecOutlineButton = defineComponent((props: {
    children?: VNodeChild;
    color?: "gray" | "blue" | "red";
    state?: "default" | "hover" | "selected" | "disabled";
    size?: "large" | "small";
    fill?: boolean;
    icon?: boolean;
    nodeId?: string;
    className?: string;
    onClick?: () => void;
}, { slots }) => {
    const children = () => (slots.default ? slots.default() : props.children) === undefined ? "按钮名称" : (slots.default ? slots.default() : props.children);
    const color = computed(() => (props.color) === undefined ? "gray" : (props.color));
    const state = computed(() => (props.state) === undefined ? "default" : (props.state));
    const size = computed(() => (props.size) === undefined ? "large" : (props.size));
    const fill = computed(() => (props.fill) === undefined ? false : (props.fill));
    const icon = computed(() => (props.icon) === undefined ? true : (props.icon));
    const nodeId = computed(() => props.nodeId);
    const className = computed(() => (props.className) === undefined ? "" : (props.className));
    const onClick = computed(() => props.onClick);
    return () => { return <button type="button" class={`spec-outline-button spec-outline-button--${color.value} spec-outline-button--${size.value} spec-outline-button--${state.value}${fill.value ? " is-filled" : ""}${className.value ? ` ${className.value}` : ""}`} data-figma-node={nodeId.value ?? getOutlineButtonVariantNode(color.value, state.value, size.value, fill.value)} data-figma-variant={`${state.value}-${color.value}-${size.value}-${fill.value ? "filled" : "outline"}`} disabled={state.value === "disabled"} onClick={onClick.value}>{icon.value && <span class="spec-button__figma-icon" aria-hidden="true"/>}{children()}</button>; };
}, { name: "SpecOutlineButton", props: { "children": null, "color": null, "state": null, "size": null, "fill": { type: Boolean, default: undefined }, "icon": { type: Boolean, default: undefined }, "nodeId": null, "className": null, "onClick": null } });
export const SpecTextButton = defineComponent((props: {
    children?: VNodeChild;
    color?: "gray" | "theme" | "red";
    state?: "default" | "hover" | "selected" | "disabled";
    size?: "large" | "medium" | "small";
    vertical?: boolean;
    icon?: VNodeChild;
    onClick?: () => void;
}, { slots }) => {
    const children = () => (slots.default ? slots.default() : props.children) === undefined ? "文字按钮" : (slots.default ? slots.default() : props.children);
    const color = computed(() => (props.color) === undefined ? "gray" : (props.color));
    const state = computed(() => (props.state) === undefined ? "default" : (props.state));
    const size = computed(() => (props.size) === undefined ? "medium" : (props.size));
    const vertical = computed(() => (props.vertical) === undefined ? false : (props.vertical));
    const icon = computed(() => props.icon);
    const onClick = computed(() => props.onClick);
    const iconNode = computed(() => (icon.value ?? <span class="spec-button__figma-icon" aria-hidden="true"/>));
    return () => { return <button type="button" class={`spec-text-button spec-text-button--${color.value} spec-text-button--${size.value}${vertical.value ? " is-vertical" : ""} spec-text-button--${state.value}`} data-figma-node={getTextButtonVariantNode(color.value, state.value, size.value, vertical.value)} data-figma-variant={`${state.value}-${color.value}-${size.value}-${vertical.value ? "vertical" : "horizontal"}`} disabled={state.value === "disabled"} onClick={onClick.value}>{vertical.value ? <span class="spec-text-button__icon"><SpecIconWrapper size={suKeTokens.icon[20]}>{iconNode.value}</SpecIconWrapper></span> : iconNode.value}{children()}</button>; };
}, { name: "SpecTextButton", props: { "children": null, "color": null, "state": null, "size": null, "vertical": { type: Boolean, default: undefined }, "icon": null, "onClick": null } });
export const SpecMenuItem = defineComponent((props: {
    children?: VNodeChild;
    icon?: VNodeChild;
    state?: "default" | "hover" | "selected";
    onClick?: () => void;
}, { slots }) => {
    const children = () => (slots.default ? slots.default() : props.children) === undefined ? "菜单项" : (slots.default ? slots.default() : props.children);
    const state = computed(() => (props.state) === undefined ? "default" : (props.state));
    const onClick = computed(() => props.onClick);
    return () => { return <button type="button" class={`spec-menu-item spec-menu-item--${state.value}`} data-figma-node={getMenuItemVariantNode(state.value)} data-figma-variant={state.value} onClick={onClick.value}>
    {props.icon !== undefined ? <span class="spec-menu-item__icon" aria-hidden="true">{props.icon}</span> : <span class="spec-menu-item__icon" aria-hidden="true" innerHTML={ figmaIconWrapperSvgs.variants["1:13006"] }/>}
    <span class="spec-menu-item__label">{children()}</span>
  </button>; };
}, { name: "SpecMenuItem", props: { "children": null, "icon": null, "state": null, "onClick": null } });
type SideNavigationGroup = {
    title: string;
    items: string[];
};
const defaultSideNavigationGroups: SideNavigationGroup[] = [
    { title: '分类1', items: ['菜单项', '菜单项'] },
    { title: '分类2', items: ['菜单项', '菜单项'] },
    { title: '分类3', items: ['菜单项', '菜单项', '菜单项', '菜单项'] },
];
export const SpecSideNavigationMenu = defineComponent((props: {
    groups?: SideNavigationGroup[];
    selectedGroup?: number;
    selectedItem?: number;
    onSelect?: (groupIndex: number, itemIndex: number) => void;
}, { slots }) => {
    const groups = computed(() => (props.groups) === undefined ? defaultSideNavigationGroups : (props.groups));
    const selectedGroup = computed(() => (props.selectedGroup) === undefined ? 0 : (props.selectedGroup));
    const selectedItem = computed(() => (props.selectedItem) === undefined ? 0 : (props.selectedItem));
    const onSelect = computed(() => props.onSelect);
    const selection = ref({ groupIndex: selectedGroup.value, itemIndex: selectedItem.value });
    const setSelection = (next: typeof selection.value | ((current: typeof selection.value) => typeof selection.value)) => { selection.value = typeof next === "function" ? next(selection.value) : next; };
    watch(() => [selectedGroup.value, selectedItem.value], (_next, _previous, onCleanup) => { const cleanup = (() => {
        setSelection({ groupIndex: selectedGroup.value, itemIndex: selectedItem.value });
    })(); if (typeof cleanup === "function")
        onCleanup(cleanup); }, { immediate: true });
    const handleSelect = (groupIndex: number, itemIndex: number) => {
        setSelection({ groupIndex, itemIndex });
        onSelect.value?.(groupIndex, itemIndex);
    };
    return () => { return <nav class="spec-side-navigation" data-figma-node="961:5261" aria-label="侧边导航菜单">
    {groups.value.map((group, groupIndex) => <section class="spec-side-navigation__group" key={`${group.title}-${groupIndex}`}>
      <div class="spec-side-navigation__title">{group.title}</div>
      {group.items.map((item, itemIndex) => <SpecMenuItem key={`${item}-${itemIndex}`} state={groupIndex === selection.value.groupIndex && itemIndex === selection.value.itemIndex ? "selected" : "default"} onClick={() => handleSelect(groupIndex, itemIndex)}>{item}</SpecMenuItem>)}
    </section>)}
  </nav>; };
}, { name: "SpecSideNavigationMenu", props: { "groups": null, "selectedGroup": null, "selectedItem": null, "onSelect": null } });
type SpecPaginationProps = {
    current?: number;
    total?: number;
    pageSize?: number;
    pageSizeOptions?: number[];
    pageCount?: number;
    onChange?: (page: number) => void;
    onPageSizeChange?: (pageSize: number) => void;
};
const paginationPrevIcon = figmaIconSvgs.icons['左'].svg;
const paginationNextIcon = figmaIconSvgs.icons['右'].svg;
function getPaginationPages(current: number, pageCount: number) {
    if (pageCount <= 7)
        return Array.from({ length: pageCount }, (_, index) => index + 1);
    if (current <= 4)
        return [1, 2, 3, 4, 5, -1, pageCount];
    if (current >= pageCount - 3)
        return [1, -1, pageCount - 4, pageCount - 3, pageCount - 2, pageCount - 1, pageCount];
    return [1, -1, current - 1, current, current + 1, -1, pageCount];
}
export const SpecPagination = defineComponent((props: SpecPaginationProps, { slots }) => {
    const current = computed(() => props.current);
    const total = computed(() => (props.total) === undefined ? 100 : (props.total));
    const pageSize = computed(() => (props.pageSize) === undefined ? 20 : (props.pageSize));
    const pageSizeOptions = computed(() => (props.pageSizeOptions) === undefined ? [10, 20, 50] : (props.pageSizeOptions));
    const pageCountOverride = computed(() => props.pageCount);
    const onChange = computed(() => props.onChange);
    const onPageSizeChange = computed(() => props.onPageSizeChange);
    const isCurrentControlled = computed(() => (current.value !== undefined));
    const internalCurrent = ref(current.value ?? 1);
    const setInternalCurrent = (next: typeof internalCurrent.value | ((current: typeof internalCurrent.value) => typeof internalCurrent.value)) => { internalCurrent.value = typeof next === "function" ? next(internalCurrent.value) : next; };
    const selectedPageSize = ref(pageSize.value);
    const setSelectedPageSize = (next: typeof selectedPageSize.value | ((current: typeof selectedPageSize.value) => typeof selectedPageSize.value)) => { selectedPageSize.value = typeof next === "function" ? next(selectedPageSize.value) : next; };
    const pageCount = computed(() => (Math.max(1, pageCountOverride.value ?? Math.ceil(total.value / selectedPageSize.value))));
    const activeCurrent = computed(() => (current.value ?? internalCurrent.value));
    const safeCurrent = computed(() => (Math.min(Math.max(activeCurrent.value, 1), pageCount.value)));
    const jumpValue = ref(String(safeCurrent.value));
    const setJumpValue = (next: typeof jumpValue.value | ((current: typeof jumpValue.value) => typeof jumpValue.value)) => { jumpValue.value = typeof next === "function" ? next(jumpValue.value) : next; };
    watch(() => [current.value, isCurrentControlled.value], (_next, _previous, onCleanup) => { const cleanup = (() => {
        if (isCurrentControlled.value && current.value !== undefined)
            setInternalCurrent(current.value);
    })(); if (typeof cleanup === "function")
        onCleanup(cleanup); }, { immediate: true });
    watch(() => [pageSize.value], (_next, _previous, onCleanup) => { const cleanup = (() => setSelectedPageSize(pageSize.value))(); if (typeof cleanup === "function")
        onCleanup(cleanup); }, { immediate: true });
    watch(() => [safeCurrent.value], (_next, _previous, onCleanup) => { const cleanup = (() => setJumpValue(String(safeCurrent.value)))(); if (typeof cleanup === "function")
        onCleanup(cleanup); }, { immediate: true });
    const goToPage = (page: number) => {
        const nextPage = Math.min(Math.max(page, 1), pageCount.value);
        if (!isCurrentControlled.value)
            setInternalCurrent(nextPage);
        onChange.value?.(nextPage);
    };
    const commitJump = () => {
        const page = Number.parseInt(jumpValue.value, 10);
        if (Number.isFinite(page))
            goToPage(page);
        else
            setJumpValue(String(safeCurrent.value));
    };
    return () => { return <nav class="spec-pagination" aria-label="分页器" data-figma-node="1:14144">
    <span class="spec-pagination__total" data-figma-node="1:14145">共 {total.value} 条</span>
    <div class="spec-pagination__pages" data-figma-node="1:14146">
      <SpecIconButton size={suKeTokens.control.md as 36} state={safeCurrent.value <= 1 ? "disabled" : "default"} class="spec-pagination__arrow" nodeId="1:14147" ariaLabel="上一页" icon={<span class="spec-pagination__icon" aria-hidden="true" innerHTML={ paginationPrevIcon }/>} onClick={() => goToPage(safeCurrent.value - 1)}/>
      {getPaginationPages(safeCurrent.value, pageCount.value).map((page, index) => {
        const nodeId = page === safeCurrent.value ? "1:14148" : page === 2 ? "1:14149" : page === 3 ? "1:14150" : page === 4 ? "1:14151" : page === 5 ? "1:14152" : page === -1 ? "1:14153" : page === pageCount.value ? "1:14154" : "1:14149";
        return page === -1 ? <SpecOutlineButton key={`ellipsis-${index}`} color="gray" size="large" icon={false} class="spec-pagination__page spec-pagination__ellipsis" nodeId={nodeId}>···</SpecOutlineButton> : <SpecOutlineButton key={page} color="gray" size="large" icon={false} state={page === safeCurrent.value ? "selected" : "default"} fill={page === safeCurrent.value} class="spec-pagination__page" nodeId={nodeId} onClick={() => goToPage(page)}>{page}</SpecOutlineButton>;
    })}
      <SpecIconButton size={suKeTokens.control.md as 36} state={safeCurrent.value >= pageCount.value ? "disabled" : "default"} class="spec-pagination__arrow" nodeId="1:14155" ariaLabel="下一页" icon={<span class="spec-pagination__icon" aria-hidden="true" innerHTML={ paginationNextIcon }/>} onClick={() => goToPage(safeCurrent.value + 1)}/>
      <SpecSelect class="spec-pagination__size" nodeId="1:14156" clearable={false} showOptionIcon={false} options={pageSizeOptions.value.map(option => `${option} 条/页`)} initialSelected={Math.max(0, pageSizeOptions.value.indexOf(selectedPageSize.value))} onChange={index => {
        const nextPageSize = pageSizeOptions.value[index];
        if (nextPageSize === undefined)
            return;
        setSelectedPageSize(nextPageSize);
        onPageSizeChange.value?.(nextPageSize);
    }}/>
    </div>
    <div class="spec-pagination__jump" data-figma-node="1:14157">
      <span data-figma-node="1:14158">前往</span>
      <SpecInput placeholder="跳转页码" inputMode="numeric" value={jumpValue.value} clearable={false} class="spec-pagination__jump-input" nodeId="1:14159" onChange={value => setJumpValue(value.replace(/[^0-9]/g, ""))} onBlur={commitJump} onKeydown={event => { if (event.key === "Enter") {
        event.preventDefault();
        commitJump();
    } }}/>
      <span data-figma-node="1:14160">页</span>
    </div>
  </nav>; };
}, { name: "SpecPagination", props: { "current": null, "total": null, "pageSize": null, "pageSizeOptions": null, "pageCount": null, "onChange": null, "onPageSizeChange": null } });
export const SpecSearchInput = defineComponent((props: {
    placeholder?: string;
    disabled?: boolean;
    initialValue?: string;
    value?: string;
    onChange?: (value: string) => void;
    previewState?: SearchVariantState;
}, { slots }) => {
    const placeholder = computed(() => (props.placeholder) === undefined ? "请输入" : (props.placeholder));
    const disabled = computed(() => (props.disabled) === undefined ? false : (props.disabled));
    const initialValue = computed(() => (props.initialValue) === undefined ? "" : (props.initialValue));
    const previewState = computed(() => props.previewState);
    const internalValue = ref(initialValue.value);
    const value = computed(() => props.value ?? internalValue.value);
    const setValue = (next: string) => {
        if (props.value === undefined) internalValue.value = next;
        props.onChange?.(next);
    };
    const interactionState = computed(() => (previewState.value ?? (disabled.value ? "disabled" : "default")));
    const isDisabled = computed(() => (disabled.value || previewState.value === "disabled"));
    const isFilled = computed(() => (value.value.length > 0));
    const isStaticPreview = computed(() => (Boolean(previewState.value)));
    const showPreviewCaret = computed(() => (isStaticPreview.value && interactionState.value === "selected"));
    const showPreviewSelection = computed(() => (isStaticPreview.value && interactionState.value === "selection-text"));
    const nodeId = computed(() => (getSearchVariantNode(interactionState.value, isFilled.value)));
    return () => { return <label class={`spec-search-input${isDisabled.value ? " is-disabled" : ""}${previewState.value ? ` spec-search-input--preview-${previewState.value}` : ""}`} data-figma-node={nodeId.value} data-figma-variant={`${interactionState.value}-${isFilled.value ? "filled" : "empty"}`}>
    {isStaticPreview.value ? <span class={`spec-search-input__content${!isFilled.value ? " is-placeholder" : ""}`} aria-hidden="true">
      {showPreviewCaret.value && <span class="spec-search-input__caret">|</span>}
      {showPreviewSelection.value ? <span class="spec-search-input__selection">{value.value}</span> : value.value || placeholder.value}
    </span> : <input aria-label={placeholder.value} value={value.value} disabled={isDisabled.value} placeholder={placeholder.value} onInput={event => setValue((event.target as HTMLInputElement).value)}/>}
    {isFilled.value && !isDisabled.value && <button type="button" class="spec-search-input__clear" tabindex={isStaticPreview.value ? -1 : undefined} aria-label="清除搜索" onClick={() => { if (!isStaticPreview.value)
        setValue(""); }}><img class="spec-search-input__clear-default" src="/figma-assets/input-clear-default.svg" alt=""/><img class="spec-search-input__clear-hover" src="/figma-assets/input-clear-hover.svg" alt=""/></button>}
    <img class="spec-search-input__icon" src="/figma-assets/input-search.svg" alt=""/>
  </label>; };
}, { name: "SpecSearchInput", props: { "placeholder": null, "disabled": { type: Boolean, default: undefined }, "initialValue": null, "value": null, "onChange": null, "previewState": null } });
export const SpecClearButton = defineComponent((props: {
    state?: "default" | "hover";
    onClick?: () => void;
}, { slots }) => {
    const state = computed(() => (props.state) === undefined ? "default" : (props.state));
    const onClick = computed(() => props.onClick);
    return () => { return <button type="button" class={`spec-clear-button spec-clear-button--${state.value}`} data-figma-node={getClearButtonVariantNode(state.value)} data-figma-variant={state.value} aria-label="清除" onClick={onClick.value}><Close size={suKeTokens.icon[14]} strokeWidth={2}/></button>; };
}, { name: "SpecClearButton", props: { "state": null, "onClick": null } });
export const SpecTextarea = defineComponent((props: {
    placeholder?: string;
    error?: boolean;
    disabled?: boolean;
    maxLength?: number;
    initialValue?: string;
    previewState?: TextareaVariantState;
}, { slots }) => {
    const placeholder = computed(() => (props.placeholder) === undefined ? "请输入" : (props.placeholder));
    const error = computed(() => (props.error) === undefined ? false : (props.error));
    const disabled = computed(() => (props.disabled) === undefined ? false : (props.disabled));
    const maxLength = computed(() => (props.maxLength) === undefined ? 500 : (props.maxLength));
    const initialValue = computed(() => (props.initialValue) === undefined ? "" : (props.initialValue));
    const previewState = computed(() => props.previewState);
    const value = ref(initialValue.value);
    const setValue = (next: typeof value.value | ((current: typeof value.value) => typeof value.value)) => { value.value = typeof next === "function" ? next(value.value) : next; };
    const visualState = computed(() => (previewState.value ?? (disabled.value ? "disabled" : error.value ? "error" : "default")));
    const isDisabled = computed(() => (disabled.value || visualState.value === "disabled"));
    const isStaticPreview = computed(() => (Boolean(previewState.value)));
    const showPreviewCaret = computed(() => (isStaticPreview.value && (visualState.value === "focus" || visualState.value === "focus-hover")));
    const showPreviewSelection = computed(() => (isStaticPreview.value && (visualState.value === "selection" || visualState.value === "selection-hover")));
    const nodeId = computed(() => (getTextareaVariantNode(visualState.value, value.value.length > 0)));
    return () => { return <label class={`spec-textarea${visualState.value === "error" ? " is-error" : ""}${isDisabled.value ? " is-disabled" : ""}${previewState.value ? ` spec-textarea--preview-${previewState.value}` : ""}`} data-figma-node={nodeId.value} data-figma-variant={`${visualState.value}-${value.value.length > 0 ? "filled" : "empty"}`}>
    {isStaticPreview.value ? <span class={`spec-textarea__content${!value.value.length ? " is-placeholder" : ""}`} aria-hidden="true">
      {showPreviewCaret.value && value.value.length === 0 && <span class="spec-textarea__caret">|</span>}
      {showPreviewSelection.value ? <span class="spec-textarea__selection">{value.value}</span> : value.value || placeholder.value}
      {showPreviewCaret.value && value.value.length > 0 && <span class="spec-textarea__caret">|</span>}
    </span> : <textarea maxlength={maxLength.value} value={value.value} disabled={isDisabled.value} placeholder={placeholder.value} onInput={event => setValue((event.target as HTMLInputElement).value)}/>}
    {visualState.value === "error" && <span class="spec-textarea__error">错误提示</span>}
    <small>{isStaticPreview.value ? `0/${maxLength.value}` : `${value.value.length}/${maxLength.value}`}</small>
  </label>; };
}, { name: "SpecTextarea", props: { "placeholder": null, "error": { type: Boolean, default: undefined }, "disabled": { type: Boolean, default: undefined }, "maxLength": null, "initialValue": null, "previewState": null } });
type SpecInputNumberState = 'default' | 'hover' | 'focus' | 'focus-hover' | 'selection' | 'selection-hover' | 'disabled';
export const SpecInputNumber = defineComponent((props: {
    value?: number | null;
    variant?: "right" | "sides";
    onChange?: (value: number | null, source: 'input' | 'step') => void;
    disabled?: boolean;
    suffix?: boolean;
    suffixText?: string;
    inputLabel?: string;
    precision?: number;
    controls?: boolean;
    min?: number;
    max?: number;
    previewState?: SpecInputNumberState;
}, { slots }) => {
    const initial = computed(() => (props.value) === undefined ? (props.variant === "sides" ? 100 : 888) : (props.value));
    const disabled = computed(() => (props.disabled) === undefined ? false : (props.disabled));
    const suffix = computed(() => (props.suffix) === undefined ? true : (props.suffix));
    const previewState = computed(() => props.previewState);
    const value = ref<number | "">(initial.value ?? "");
    const setValue = (next: number | "", source: 'input' | 'step' = "input") => {
        value.value = next;
        props.onChange?.(next === "" ? null : next, source);
    };
    watch(() => props.value, next => { if(next!==undefined)value.value=next??""; });
    const interaction = ref<SpecInputNumberState>("default");
    const setInteraction = (next: typeof interaction.value | ((current: typeof interaction.value) => typeof interaction.value)) => { interaction.value = typeof next === "function" ? next(interaction.value) : next; };
    const isDisabled = computed(() => (disabled.value || previewState.value === "disabled"));
    const visualState = computed(() => (previewState.value ?? (isDisabled.value ? "disabled" : interaction.value)));
    const filled = computed(() => (value.value !== ""));
    // Keep the raw decimal during entry (including trailing zeroes). Format only after blur.
    const rawInput = ref<string>();
    const digits = computed(() => props.precision === undefined ? undefined : Math.max(0, Math.min(100, Math.trunc(props.precision))));
    const inputText = computed(() => {
        if (digits.value === undefined) return String(value.value);
        return rawInput.value ?? (value.value === "" ? "" : value.value.toFixed(digits.value));
    });
    const step = computed(() => 10 ** -(digits.value ?? 0));
    function increment(direction: 1 | -1) {
        const current = value.value === "" ? 0 : value.value;
        const next = Number((current + direction * step.value).toFixed(digits.value ?? 10));
        rawInput.value = undefined;
        setValue(Math.max(props.min ?? -Infinity, Math.min(props.max ?? Infinity, next)), "step");
    }
    const atMinimum = computed(() => props.min != null && value.value !== "" && value.value <= props.min);
    const atMaximum = computed(() => props.max != null && value.value !== "" && value.value >= props.max);
    const showStepper = computed(() => (props.controls !== false && !isDisabled.value && (visualState.value === "hover" || visualState.value === "focus-hover" || visualState.value === "selection-hover")));
    return () => { if (props.variant === "sides") return <div class={`spec-input-number-sides${isDisabled.value ? " is-disabled" : ""}`} data-figma-node="1518:3401" data-figma-variant="sides">
      <SpecIconButton size={suKeTokens.control.md as 36} outlined nodeId="1518:3382" ariaLabel="减少数值" state={isDisabled.value ? "disabled" : "default"} icon={<img src="/figma-assets/input-number-minus.svg" alt=""/>} onClick={() => increment(-1)}/>
      <SpecInput type="number" nodeId="1518:3383" clearable={false} value={value.value === "" ? "" : String(value.value)} disabled={isDisabled.value} previewState={previewState.value} onChange={next => setValue(next === "" ? "" : Number(next))}/>
      <SpecIconButton size={suKeTokens.control.md as 36} outlined nodeId="1518:3384" ariaLabel="增加数值" state={isDisabled.value ? "disabled" : "default"} icon={<img src="/figma-assets/input-number-plus.svg" alt=""/>} onClick={() => increment(1)}/>
    </div>; return <div
    class={`spec-input-number${isDisabled.value ? " is-disabled" : ""}${showStepper.value ? " has-stepper" : ""}${visualState.value !== "default" ? ` spec-input-number--state-${visualState.value}` : ""}${previewState.value ? ` spec-input-number--preview-${previewState.value}` : ""}`}
    data-figma-node={getInputNumberVariantNode(visualState.value, filled.value)}
    data-figma-variant={`${visualState.value}-${filled.value ? "filled" : "empty"}-${suffix.value ? "suffix" : "plain"}`}
    onMouseenter={() => !previewState.value && !isDisabled.value && setInteraction(current => current === "focus" ? "focus-hover" : current === "selection" ? "selection-hover" : "hover")}
    onMouseleave={() => !previewState.value && !isDisabled.value && setInteraction(current => current === "focus-hover" ? "focus" : current === "selection-hover" ? "selection" : current === "hover" ? "default" : current)}
    onFocusin={() => !previewState.value && !isDisabled.value && setInteraction(current => current === "hover" ? "focus-hover" : current === "selection" ? "selection-hover" : "focus")}
    onFocusout={() => !previewState.value && !isDisabled.value && setInteraction(current => current === "focus-hover" || current === "selection-hover" ? "hover" : "default")}
  >
    <SpecInput type="number" placeholder={props.inputLabel ?? "请输入"} value={inputText.value}
      inputMode={digits.value === undefined ? undefined : "decimal"}
      numberAttrs={{ min: props.min, max: props.max, step: digits.value === undefined ? undefined : step.value }}
      disabled={isDisabled.value} clearable={false} class="spec-input-number__input"
      nodeId={getInputNumberInputNode(visualState.value, filled.value)} previewState={previewState.value}
      onBlur={() => { rawInput.value = undefined; }}
      onChange={nextValue => {
        if (digits.value !== undefined) rawInput.value = nextValue;
        setValue(nextValue === "" ? "" : Number(nextValue));
        setInteraction(current => current.endsWith("hover") ? "focus-hover" : "focus");
      }} onKeydown={event=>{if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="a")setInteraction(current=>current.endsWith("hover")?"selection-hover":"selection");}} onSelect={() => setInteraction(current => current === "hover" ? "selection-hover" : "selection")}/>
    <div class="spec-input-number__actions">
      {showStepper.value && <div class="spec-input-number__stepper">
        <SpecStepperButton direction="up" state={atMaximum.value ? "disabled" : "default"} nodeId={getInputNumberStepperNode(visualState.value as "hover" | "focus-hover" | "selection-hover", "up", filled.value)} onClick={() => increment(1)}/>
        <SpecStepperButton direction="down" state={atMinimum.value ? "disabled" : "default"} nodeId={getInputNumberStepperNode(visualState.value as "hover" | "focus-hover" | "selection-hover", "down", filled.value)} onClick={() => increment(-1)}/>
      </div>}
      {suffix.value && <span class="spec-input-number__suffix" data-figma-node={getInputNumberSuffixNode(visualState.value, filled.value)}>{props.suffixText ?? '倍'}</span>}
    </div>
  </div>; };
}, { name: "SpecInputNumber", props: { "value": null, "variant": null, "onChange": null, "disabled": { type: Boolean, default: undefined }, "suffix": { type: Boolean, default: undefined }, "suffixText": String, "inputLabel": String, "precision": Number, "controls": { type: Boolean, default: true }, "min": Number, "max": Number, "previewState": null } });
type RadioControlProps = {
    checked: boolean;
    disabled: boolean;
    visualState: RadioVariantState;
    onChange: () => void;
};
const RadioControl = defineComponent((props: RadioControlProps, { slots }) => {
    const checked = computed(() => props.checked);
    const disabled = computed(() => props.disabled);
    const visualState = computed(() => props.visualState);
    const onChange = computed(() => props.onChange);
    const checkedAsset = computed(() => (visualState.value === "disabled" ? "/figma-assets/radio-checked-disabled.svg" : "/figma-assets/radio-checked.svg"));
    return () => { return <span class="spec-radio__control">
    <input type="radio" checked={checked.value} disabled={disabled.value} aria-label="单选项" onInput={() => undefined} onClick={onChange.value}/>
    <span class="spec-radio__dot">{checked.value && <img src={checkedAsset.value} alt=""/>}</span>
  </span>; };
}, { name: "RadioControl", props: { "checked": { type: Boolean, default: undefined }, "disabled": { type: Boolean, default: undefined }, "visualState": null, "onChange": null } });
function resolveRadioState(state: RadioVariantState | undefined, disabled: boolean, hovered: boolean, checked: boolean): RadioVariantState {
    const requested = state ?? (disabled ? 'disabled' : hovered ? 'hover' : 'default');
    // The Figma component set has no checked-hover variant. Resolve that combination
    // to the checked default asset instead of inventing a visual state.
    return requested === 'hover' && checked ? 'default' : requested;
}
export const SpecRadio = defineComponent((props: {
    checked?: boolean;
    disabled?: boolean;
    label?: VNodeChild;
    state?: RadioVariantState;
    interactive?: boolean;
    allowUncheck?: boolean;
    onChange?: (checked: boolean) => void;
}, { slots }) => {
    const checked = computed(() => (props.checked) === undefined ? false : (props.checked));
    const disabled = computed(() => (props.disabled) === undefined ? false : (props.disabled));
    const label = computed(() => props.label);
    const state = computed(() => props.state);
    const interactive = computed(() => (props.interactive) === undefined ? true : (props.interactive));
    const allowUncheck = computed(() => (props.allowUncheck) === undefined ? false : (props.allowUncheck));
    const onChange = computed(() => props.onChange);
    const isChecked = ref(checked.value);
    const setIsChecked = (next: typeof isChecked.value | ((current: typeof isChecked.value) => typeof isChecked.value)) => { isChecked.value = typeof next === "function" ? next(isChecked.value) : next; };
    const isHovered = ref(false);
    const setIsHovered = (next: typeof isHovered.value | ((current: typeof isHovered.value) => typeof isHovered.value)) => { isHovered.value = typeof next === "function" ? next(isHovered.value) : next; };
    watch(() => [checked.value], (_next, _previous, onCleanup) => { const cleanup = (() => setIsChecked(checked.value))(); if (typeof cleanup === "function")
        onCleanup(cleanup); }, { immediate: true });
    const visualState = computed(() => (resolveRadioState(state.value, disabled.value, interactive.value && isHovered.value, isChecked.value)));
    const isDisabled = computed(() => (disabled.value || visualState.value === "disabled"));
    const isStatic = computed(() => (!interactive.value || Boolean(state.value)));
    const nodeId = computed(() => (getRadioVariantNode(visualState.value, isChecked.value)));
    const handleChange = () => {
        if (isStatic.value || isDisabled.value)
            return;
        const nextChecked = allowUncheck.value ? !isChecked.value : true;
        setIsChecked(nextChecked);
        onChange.value?.(nextChecked);
    };
    return () => { return <label class={`spec-radio spec-radio--${visualState.value}${isChecked.value ? " is-checked" : ""}${isDisabled.value ? " is-disabled" : ""}${isStatic.value ? " is-static" : ""}`} data-figma-node={nodeId.value} data-figma-variant={`${visualState.value}-${isChecked.value ? "checked" : "unchecked"}`} onMouseenter={() => interactive.value && !state.value && !isDisabled.value && setIsHovered(true)} onMouseleave={() => interactive.value && !state.value && setIsHovered(false)}>
    <RadioControl checked={isChecked.value} disabled={isDisabled.value} visualState={visualState.value} onChange={handleChange}/>
    {label.value !== undefined && <span class="spec-radio__label">{label.value}</span>}
  </label>; };
}, { name: "SpecRadio", props: { "checked": { type: Boolean, default: undefined }, "disabled": { type: Boolean, default: undefined }, "label": null, "state": null, "interactive": { type: Boolean, default: undefined }, "allowUncheck": { type: Boolean, default: undefined }, "onChange": null } });
export const SpecRadioOption = defineComponent((props: {
    checked?: boolean;
    disabled?: boolean;
    label?: VNodeChild;
    state?: RadioVariantState;
    interactive?: boolean;
    allowUncheck?: boolean;
    info?: boolean;
    onChange?: (checked: boolean) => void;
}, { slots }) => {
    const checked = computed(() => (props.checked) === undefined ? false : (props.checked));
    const disabled = computed(() => (props.disabled) === undefined ? false : (props.disabled));
    const label = computed(() => (props.label) === undefined ? "单选项" : (props.label));
    const state = computed(() => props.state);
    const interactive = computed(() => (props.interactive) === undefined ? false : (props.interactive));
    const allowUncheck = computed(() => (props.allowUncheck) === undefined ? false : (props.allowUncheck));
    const info = computed(() => (props.info) === undefined ? false : (props.info));
    const onChange = computed(() => props.onChange);
    const isChecked = ref(checked.value);
    const setIsChecked = (next: typeof isChecked.value | ((current: typeof isChecked.value) => typeof isChecked.value)) => { isChecked.value = typeof next === "function" ? next(isChecked.value) : next; };
    const isHovered = ref(false);
    const setIsHovered = (next: typeof isHovered.value | ((current: typeof isHovered.value) => typeof isHovered.value)) => { isHovered.value = typeof next === "function" ? next(isHovered.value) : next; };
    watch(() => [checked.value], (_next, _previous, onCleanup) => { const cleanup = (() => setIsChecked(checked.value))(); if (typeof cleanup === "function")
        onCleanup(cleanup); }, { immediate: true });
    const visualState = computed(() => (resolveRadioState(state.value, disabled.value, interactive.value && isHovered.value, isChecked.value)));
    const isDisabled = computed(() => (disabled.value || visualState.value === "disabled"));
    const isStatic = computed(() => (!interactive.value || Boolean(state.value)));
    const nodeId = computed(() => (getRadioOptionVariantNode(visualState.value, isChecked.value)));
    const infoNode = computed(() => (visualState.value === "hover" ? "1:13855" : "1:13851"));
    const handleChange = () => {
        if (isStatic.value || isDisabled.value)
            return;
        const nextChecked = allowUncheck.value ? !isChecked.value : true;
        setIsChecked(nextChecked);
        onChange.value?.(nextChecked);
    };
    const infoIcon = computed(() => (info.value && <span class="spec-radio-option__info" data-figma-node={infoNode.value} aria-hidden="true" innerHTML={ figmaIconSvgs.icons.info.svg }/>));
    return () => { return <label class={`spec-choice-option spec-radio-option spec-radio-option--${visualState.value}${isChecked.value ? " is-checked" : ""}${isDisabled.value ? " is-disabled" : ""}${isStatic.value ? " is-static" : ""}`} data-figma-node={nodeId.value} data-figma-variant={`${visualState.value}-${isChecked.value ? "checked" : "unchecked"}`} onMouseenter={() => interactive.value && !state.value && !isDisabled.value && setIsHovered(true)} onMouseleave={() => interactive.value && !state.value && setIsHovered(false)}>
    <RadioControl checked={isChecked.value} disabled={isDisabled.value} visualState={visualState.value} onChange={handleChange}/>
    {visualState.value === "hover" ? <><span class="spec-radio-option__text">{label.value}</span>{infoIcon.value}</> : <span class="spec-radio-option__group"><span class="spec-radio-option__text">{label.value}</span>{infoIcon.value}</span>}
  </label>; };
}, { name: "SpecRadioOption", props: { "checked": { type: Boolean, default: undefined }, "disabled": { type: Boolean, default: undefined }, "label": null, "state": null, "interactive": { type: Boolean, default: undefined }, "allowUncheck": { type: Boolean, default: undefined }, "info": { type: Boolean, default: undefined }, "onChange": null } });
export const SpecCheckboxOption = defineComponent((props: {
    checked?: boolean;
    indeterminate?: boolean;
    disabled?: boolean;
    label?: VNodeChild;
    state?: "default" | "hover" | "disabled";
    interactive?: boolean;
}, { slots }) => {
    const checked = computed(() => (props.checked) === undefined ? false : (props.checked));
    const indeterminate = computed(() => (props.indeterminate) === undefined ? false : (props.indeterminate));
    const disabled = computed(() => (props.disabled) === undefined ? false : (props.disabled));
    const label = computed(() => (props.label) === undefined ? "复选项" : (props.label));
    const state = computed(() => props.state);
    const interactive = computed(() => (props.interactive) === undefined ? false : (props.interactive));
    const isHovered = ref(false);
    const setIsHovered = (next: typeof isHovered.value | ((current: typeof isHovered.value) => typeof isHovered.value)) => { isHovered.value = typeof next === "function" ? next(isHovered.value) : next; };
    const visualState = computed(() => (state.value ?? (disabled.value ? "disabled" : isHovered.value ? "hover" : "default")));
    return () => { return <div class="spec-choice-option" data-figma-node={getCheckboxOptionVariantNode(visualState.value, checked.value, indeterminate.value)} data-figma-variant={`${visualState.value}-${indeterminate.value ? "indeterminate" : checked.value ? "checked" : "unchecked"}`} onMouseenter={() => interactive.value && !state.value && !disabled.value && setIsHovered(true)} onMouseleave={() => interactive.value && !state.value && setIsHovered(false)}><SpecCheckbox checked={checked.value} indeterminate={indeterminate.value} disabled={disabled.value} state={visualState.value} interactive={false}/><span>{label.value}</span></div>; };
}, { name: "SpecCheckboxOption", props: { "checked": { type: Boolean, default: undefined }, "indeterminate": { type: Boolean, default: undefined }, "disabled": { type: Boolean, default: undefined }, "label": null, "state": null, "interactive": { type: Boolean, default: undefined } } });
type CalendarCellState = 'default' | 'hover' | 'range-start' | 'in-range' | 'range-end' | 'extra' | 'disabled';
export const SpecCalendarCell = defineComponent((props: {
    value?: number | string;
    state?: CalendarCellState;
}, { slots }) => {
    const value = computed(() => (props.value) === undefined ? 1 : (props.value));
    const state = computed(() => (props.state) === undefined ? "default" : (props.state));
    return () => { return <span class={`spec-calendar-cell spec-calendar-cell--${state.value}`} data-figma-node={getCalendarCellVariantNode(state.value)} data-figma-variant={state.value}><span>{value.value}</span></span>; };
}, { name: "SpecCalendarCell", props: { "value": null, "state": null } });
export const SpecYearCell = defineComponent((props: {
    value?: VNodeChild;
    state?: "default" | "hover" | "selected" | "disabled";
    muted?: boolean;
}, { slots }) => {
    const value = computed(() => (props.value) === undefined ? 2020 : (props.value));
    const state = computed(() => (props.state) === undefined ? "default" : (props.state));
    const muted = computed(() => (props.muted) === undefined ? false : (props.muted));
    return () => { return <span class={`spec-year-cell spec-year-cell--${state.value}${muted.value ? " is-muted" : ""}`} data-figma-node={getYearCellVariantNode(state.value)} data-figma-variant={state.value}><span>{value.value}</span></span>; };
}, { name: "SpecYearCell", props: { "value": null, "state": null, "muted": { type: Boolean, default: undefined } } });
export const SpecRangeSlider = defineComponent((props: { value?: number; vertical?: boolean; disabled?: boolean; onChange?: (value: number) => void }) => {
  const current = ref(props.value ?? 50);
  watch(() => props.value, next => { if (next !== undefined) current.value = next; });
  return () => <div class={['spec-range-slider', { 'is-vertical': props.vertical, 'is-disabled': props.disabled }]} style={{ '--spec-progress': `${Math.max(0, Math.min(100, current.value))}%` }} data-figma-node={getRangeSliderVariantNode(!!props.vertical)} data-figma-variant={props.vertical ? 'vertical' : 'horizontal'}>
    <span class="spec-range-slider__fill"/><span class="spec-range-slider__thumb" data-figma-node={getSliderVariantNode(props.disabled ? 'disabled' : 'default')}/>
    <input aria-label="滑动条" aria-orientation={props.vertical ? 'vertical' : 'horizontal'} type="range" min="0" max="100" value={current.value} disabled={props.disabled} onInput={event => { current.value = Number((event.target as HTMLInputElement).value); props.onChange?.(current.value); }}/>
  </div>;
}, { name: 'SpecRangeSlider', props: { value: null, vertical: Boolean, disabled: Boolean, onChange: null } });
const dateWeekLabels = ['一', '二', '三', '四', '五', '六', '日'];
type DateSelection = {
    year: number;
    month: number;
    day: number;
};
function dateSelectionTime(value: DateSelection) {
    return new Date(value.year, value.month - 1, value.day).getTime();
}
function formatDateSelection(value: DateSelection) {
    return `${value.year}/${String(value.month).padStart(2, '0')}/${String(value.day).padStart(2, '0')}`;
}
const DateMenuIconButton = defineComponent((props: {
    asset: string;
    label: string;
}, { slots }) => {
    const asset = computed(() => props.asset);
    const label = computed(() => props.label);
    const iconShape = computed(() => (asset.value.includes("year") ? "double" : "single"));
    return () => { return <button type="button" class={`spec-date-menu__icon-button spec-date-menu__icon-button--${iconShape.value}`} aria-label={label.value}><img src={asset.value} alt=""/></button>; };
}, { name: "DateMenuIconButton", props: { "asset": null, "label": null } });
function getDateMenuTitleClass(part: string) {
    if (part === '2026 年')
        return 'spec-date-menu__title-button--year';
    if (part === '4 月' || part === '5 月')
        return 'spec-date-menu__title-button--month';
    if (part === '2020 – 2030')
        return 'spec-date-menu__title-button--range';
    if (part === '2040年')
        return 'spec-date-menu__title-button--full-year';
    return '';
}
const DateMenuHeader = defineComponent((props: {
    titleParts: string[];
    navigation: "previous-month" | "next-month" | "year";
}, { slots }) => {
    const titleParts = computed(() => props.titleParts);
    const navigation = computed(() => props.navigation);
    const leftAssets = computed(() => (navigation.value === "previous-month" ? [["/figma-assets/date-prev-year.svg", "上一年"], ["/figma-assets/date-prev-month.svg", "上个月"]] : navigation.value === "year" ? [["/figma-assets/date-prev-year.svg", "上一年"]] : []));
    const rightAssets = computed(() => (navigation.value === "next-month" ? [["/figma-assets/date-next-month.svg", "下个月"], ["/figma-assets/date-next-year.svg", "下一年"]] : navigation.value === "year" ? [["/figma-assets/date-next-year.svg", "下一年"]] : []));
    const navSlot = computed(() => (navigation.value === "year" ? "one" : "two"));
    return () => { return <header class="spec-date-menu__header"><span class={`spec-date-menu__nav spec-date-menu__nav--${navSlot.value}`}>{leftAssets.value.map(([asset, label]) => <DateMenuIconButton key={asset} asset={asset} label={label}/>)}</span><span class="spec-date-menu__title">{titleParts.value.map(part => <button type="button" key={part} class={`spec-date-menu__title-button ${getDateMenuTitleClass(part)}`}>{part}</button>)}</span><span class={`spec-date-menu__nav spec-date-menu__nav--${navSlot.value}`}>{rightAssets.value.map(([asset, label]) => <DateMenuIconButton key={asset} asset={asset} label={label}/>)}</span></header>; };
}, { name: "DateMenuHeader", props: { "titleParts": null, "navigation": null } });
const DateCalendarPanel = defineComponent((props: {
    year: number;
    month: number;
    monthLabel: string;
    titleParts?: string[];
    leading: number;
    daysInMonth: number;
    rangeStart?: number;
    rangeEnd?: number;
    selectedDay?: number;
    selectionStart?: DateSelection | null;
    selectionEnd?: DateSelection | null;
    interactive?: boolean;
    onSelect?: (value: number, year: number, month: number) => void;
}, { slots }) => {
    const year = computed(() => props.year);
    const month = computed(() => props.month);
    const monthLabel = computed(() => props.monthLabel);
    const titleParts = computed(() => (props.titleParts) === undefined ? [monthLabel.value] : (props.titleParts));
    const leading = computed(() => props.leading);
    const daysInMonth = computed(() => props.daysInMonth);
    const rangeStart = computed(() => props.rangeStart);
    const rangeEnd = computed(() => props.rangeEnd);
    const selectedDay = computed(() => props.selectedDay);
    const selectionStart = computed(() => props.selectionStart);
    const selectionEnd = computed(() => props.selectionEnd);
    const interactive = computed(() => (props.interactive) === undefined ? false : (props.interactive));
    const onSelect = computed(() => props.onSelect);
    const previousMonthDays = computed(() => (new Date(year.value, month.value - 1, 0).getDate()));
    const cells = computed(() => (Array.from({ length: 42 }, (_, index) => {
        const day = index - leading.value + 1;
        const extra = day < 1 || day > daysInMonth.value;
        return { day: extra ? (day < 1 ? previousMonthDays.value + day : day - daysInMonth.value) : day, extra };
    })));
    const getState = (day: number, extra: boolean): CalendarCellState => {
        if (extra)
            return "extra";
        if (selectionStart.value) {
            const currentTime = dateSelectionTime({ year: year.value, month: month.value, day });
            const startTime = dateSelectionTime(selectionStart.value);
            const endTime = selectionEnd.value ? dateSelectionTime(selectionEnd.value) : null;
            if (currentTime === startTime)
                return "range-start";
            if (endTime !== null && currentTime === endTime)
                return "range-end";
            if (endTime !== null && currentTime > startTime && currentTime < endTime)
                return "in-range";
        }
        if (rangeStart.value !== undefined && month.value === 4 && day === rangeStart.value)
            return "range-start";
        if (rangeEnd.value !== undefined && month.value === 5 && day === rangeEnd.value)
            return "range-end";
        if ((month.value === 4 && rangeStart.value !== undefined && day > rangeStart.value) || (month.value === 5 && rangeEnd.value !== undefined && day < rangeEnd.value))
            return "in-range";
        return "default";
    };
    return () => { return <section class="spec-date-calendar"><DateMenuHeader titleParts={titleParts.value} navigation={month.value === 4 ? "previous-month" : "next-month"}/><div class="spec-date-calendar__body"><div class="spec-date-week">{dateWeekLabels.map(label => <span key={label}>{label}</span>)}</div><div class="spec-date-grid">{cells.value.map(({ day, extra }, index) => {
        const state = getState(day, extra);
        const isSelected = !extra && selectedDay.value === day;
        const content = <span>{day}</span>;
        if (!interactive.value || extra)
            return <span class={`spec-date-grid__cell spec-date-grid__cell--${state}${isSelected ? " is-selected" : ""}`} data-figma-node={getCalendarCellVariantNode(state)} data-figma-variant={state} key={`${month.value}-${index}`}>{content}</span>;
        return <button type="button" class={`spec-date-grid__cell spec-date-grid__cell--${state}${isSelected ? " is-selected" : ""}`} data-figma-node={getCalendarCellVariantNode(state)} data-figma-variant={state} key={`${month.value}-${index}`} onClick={() => onSelect.value?.(day, year.value, month.value)}>{content}</button>;
    })}</div></div></section>; };
}, { name: "DateCalendarPanel", props: { "year": null, "month": null, "monthLabel": null, "titleParts": null, "leading": null, "daysInMonth": null, "rangeStart": null, "rangeEnd": null, "selectedDay": null, "selectionStart": null, "selectionEnd": null, "interactive": { type: Boolean, default: undefined }, "onSelect": null } });
const DateSelectionPanel = defineComponent((props: {
    kind: "year" | "month";
}, { slots }) => {
    const kind = computed(() => props.kind);
    const values = computed(() => (kind.value === "year" ? Array.from({ length: 12 }, (_, index) => 2019 + index) : ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"]));
    return () => { return <section class="spec-date-selection-panel"><DateMenuHeader titleParts={kind.value === "year" ? ["2020 – 2030"] : ["2040年"]} navigation="year"/><div class="spec-date-selection-grid">{values.value.map((value, index) => { const muted = kind.value === "year" && (index === 0 || index === values.value.length - 1); return <SpecYearCell key={String(value)} value={value} state={muted ? "selected" : "default"} muted={muted}/>; })}</div></section>; };
}, { name: "DateSelectionPanel", props: { "kind": null } });
export const SpecDateMenu = defineComponent((props: {
    mode?: "month" | "year" | "month-select";
    standalone?: boolean;
}, { slots }) => {
    const mode = computed(() => (props.mode) === undefined ? "month" : (props.mode));
    const standalone = computed(() => (props.standalone) === undefined ? false : (props.standalone));
    const standaloneClass = computed(() => (standalone.value ? " spec-date-menu--standalone" : ""));
    return () => { if (mode.value === "year")
        return <div class={`spec-date-menu spec-date-menu--selection${standaloneClass.value}`} data-figma-node={getDateMenuVariantNode(mode.value)} data-figma-variant="year"><DateSelectionPanel kind="year"/><DateCalendarPanel year={2026} month={5} monthLabel="2026 年 5 月" titleParts={["2026 年", "5 月"]} leading={4} daysInMonth={31} rangeEnd={14}/></div>; if (mode.value === "month-select")
        return <div class={`spec-date-menu spec-date-menu--selection${standaloneClass.value}`} data-figma-node={getDateMenuVariantNode(mode.value)} data-figma-variant="month-select"><DateSelectionPanel kind="month"/><DateCalendarPanel year={2026} month={5} monthLabel="2026 年 5 月" titleParts={["2026 年", "5 月"]} leading={4} daysInMonth={31} rangeEnd={14}/></div>; return <div class={`spec-date-menu spec-date-menu--month${standaloneClass.value}`} data-figma-node={getDateMenuVariantNode(mode.value)} data-figma-variant="month"><DateCalendarPanel year={2026} month={4} monthLabel="2026 年 4 月" titleParts={["2026 年", "4 月"]} leading={2} daysInMonth={30} rangeStart={10} selectedDay={10}/><DateCalendarPanel year={2026} month={5} monthLabel="2026 年 5 月" titleParts={["2026 年", "5 月"]} leading={4} daysInMonth={31} rangeStart={10} rangeEnd={14} selectedDay={14}/></div>; };
}, { name: "SpecDateMenu", props: { "mode": null, "standalone": { type: Boolean, default: undefined } } });
export const SpecDatePicker = defineComponent((props: {
    selected?: boolean;
    disabled?: boolean;
    previewState?: DatePickerVariantState;
}, { slots }) => {
    const selected = computed(() => (props.selected) === undefined ? false : (props.selected));
    const disabled = computed(() => (props.disabled) === undefined ? false : (props.disabled));
    const previewState = computed(() => props.previewState);
    const open = ref(false);
    const setOpen = (next: typeof open.value | ((current: typeof open.value) => typeof open.value)) => { open.value = typeof next === "function" ? next(open.value) : next; };
    const startDate = ref<DateSelection | null>(selected.value ? { year: 2026, month: 6, day: 2 } : null);
    const setStartDate = (next: typeof startDate.value | ((current: typeof startDate.value) => typeof startDate.value)) => { startDate.value = typeof next === "function" ? next(startDate.value) : next; };
    const endDate = ref<DateSelection | null>(selected.value ? { year: 2026, month: 6, day: 30 } : null);
    const setEndDate = (next: typeof endDate.value | ((current: typeof endDate.value) => typeof endDate.value)) => { endDate.value = typeof next === "function" ? next(endDate.value) : next; };
    const hovered = ref(false);
    const setHovered = (next: typeof hovered.value | ((current: typeof hovered.value) => typeof hovered.value)) => { hovered.value = typeof next === "function" ? next(hovered.value) : next; };
    const hasRange = computed(() => (startDate.value !== null && endDate.value !== null));
    const hasPartialRange = computed(() => (startDate.value !== null));
    const visualState = computed(() => (previewState.value ?? (disabled.value ? "default" : open.value ? "selected" : hovered.value ? "hover" : "default")));
    const nodeId = computed(() => (getDatePickerVariantNode(visualState.value, hasRange.value)));
    const iconAsset = computed(() => (visualState.value === "hover" && hasRange.value ? "/figma-assets/date-picker-hover-selected.svg" : visualState.value === "selected" && hasRange.value ? "/figma-assets/date-picker-selected.svg" : visualState.value === "hover" ? "/figma-assets/date-picker-hover.svg" : "/figma-assets/date-picker-default.svg"));
    const selectDate = (day: number, year: number, month: number) => {
        const nextDate = { year, month, day };
        if (!startDate.value || endDate.value || dateSelectionTime(nextDate) < dateSelectionTime(startDate.value)) {
            setStartDate(nextDate);
            setEndDate(null);
            setOpen(true);
            return;
        }
        setEndDate(nextDate);
        setOpen(false);
    };
    const clearDate = () => {
        setStartDate(null);
        setEndDate(null);
    };
    return () => { return <div class="spec-date-picker-wrap">
    <button type="button" class={`spec-date-picker${open.value ? " is-open" : ""}${hasRange.value ? " has-value" : ""}${disabled.value ? " is-disabled" : ""}${previewState.value ? ` is-preview-${previewState.value}` : ""}`} data-figma-node={nodeId.value} data-figma-variant={`${visualState.value}-${hasRange.value ? "selected" : "empty"}`} disabled={disabled.value} onMouseenter={() => !previewState.value && setHovered(true)} onMouseleave={() => !previewState.value && setHovered(false)} onClick={() => !previewState.value && setOpen(value => !value)}><span class="spec-date-picker__value">{hasPartialRange.value ? <><span>{formatDateSelection(startDate.value!)}</span><em>–</em><span>{endDate.value ? formatDateSelection(endDate.value!) : "结束日期"}</span></> : <><span>开始日期</span><em>-</em><span>结束日期</span></>}</span><span class="spec-date-picker__actions">{hasRange.value && (hovered.value || previewState.value === "hover") && !open.value && <span class="spec-date-picker__clear" role="button" tabindex={0} aria-label="清除日期" onClick={event => { event.stopPropagation(); if (!previewState.value)
        clearDate(); }} onKeydown={event => { if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        event.stopPropagation();
        if (!previewState.value)
            clearDate();
    } }}><img class="spec-date-picker__clear-default" src="/figma-assets/input-clear-default.svg" alt=""/><img class="spec-date-picker__clear-hover" src="/figma-assets/input-clear-hover.svg" alt=""/></span>}<img class="spec-date-picker__icon" src={iconAsset.value} alt=""/></span></button>
    {open.value && <div class="spec-date-menu" data-figma-node="1:14530" data-figma-variant="month"><DateCalendarPanel year={2026} month={4} monthLabel="2026 年 4 月" titleParts={["2026 年", "4 月"]} leading={2} daysInMonth={30} selectionStart={startDate.value} selectionEnd={endDate.value} interactive onSelect={selectDate}/><DateCalendarPanel year={2026} month={5} monthLabel="2026 年 5 月" titleParts={["2026 年", "5 月"]} leading={4} daysInMonth={31} selectionStart={startDate.value} selectionEnd={endDate.value} interactive onSelect={selectDate}/></div>}
  </div>; };
}, { name: "SpecDatePicker", props: { "selected": { type: Boolean, default: undefined }, "disabled": { type: Boolean, default: undefined }, "previewState": null } });
export const SpecSlider = defineComponent((props: {
    state?: SliderVariantState;
    onChange?: () => void;
}, { slots }) => {
    const state = computed(() => (props.state) === undefined ? "default" : (props.state));
    const onChange = computed(() => props.onChange);
    return () => { return <button type="button" class={`spec-slider spec-slider--${state.value}`} data-figma-node={getSliderVariantNode(state.value)} data-figma-variant={state.value} disabled={state.value === "disabled"} aria-label="滑块" onClick={onChange.value}><img src={scopedAssets['1-14441'][({default:'img',hover:'img1',pressed:'img2',disabled:'img3'} as const)[state.value]]} alt=""/></button>; };
}, { name: "SpecSlider", props: { "state": null, "onChange": null } });
const switchAssetByState: Record<SwitchVariantState, {
    unchecked: string;
    checked: string;
}> = {
    default: { unchecked: '/figma-assets/switch-off-default.svg', checked: '/figma-assets/switch-on-default.svg' },
    hover: { unchecked: '/figma-assets/switch-off-hover.svg', checked: '/figma-assets/switch-on-hover.svg' },
    disabled: { unchecked: '/figma-assets/switch-off-disabled.svg', checked: '/figma-assets/switch-on-disabled.svg' },
};
export const SpecSwitch = defineComponent((props: {
    checked?: boolean;
    disabled?: boolean;
    state?: SwitchVariantState;
    interactive?: boolean;
    onChange?: (checked: boolean) => void;
}, { slots }) => {
    const checked = computed(() => (props.checked) === undefined ? false : (props.checked));
    const disabled = computed(() => (props.disabled) === undefined ? false : (props.disabled));
    const state = computed(() => props.state);
    const interactive = computed(() => (props.interactive) === undefined ? true : (props.interactive));
    const onChange = computed(() => props.onChange);
    const isChecked = ref(checked.value);
    const setIsChecked = (next: typeof isChecked.value | ((current: typeof isChecked.value) => typeof isChecked.value)) => { isChecked.value = typeof next === "function" ? next(isChecked.value) : next; };
    const isHovered = ref(false);
    const setIsHovered = (next: typeof isHovered.value | ((current: typeof isHovered.value) => typeof isHovered.value)) => { isHovered.value = typeof next === "function" ? next(isHovered.value) : next; };
    watch(() => [checked.value], (_next, _previous, onCleanup) => { const cleanup = (() => setIsChecked(checked.value))(); if (typeof cleanup === "function")
        onCleanup(cleanup); }, { immediate: true });
    const isDisabled = computed(() => (disabled.value || state.value === "disabled"));
    const isStatic = computed(() => (!interactive.value || Boolean(state.value)));
    const visualState = computed(() => (state.value ?? (isDisabled.value ? "disabled" : isHovered.value ? "hover" : "default")));
    const asset = computed(() => (switchAssetByState[visualState.value][isChecked.value ? "checked" : "unchecked"]));
    const handleChange = () => {
        if (isStatic.value || isDisabled.value)
            return;
        const nextChecked = !isChecked.value;
        setIsChecked(nextChecked);
        onChange.value?.(nextChecked);
    };
    return () => { return <button type="button" class={`spec-switch${isChecked.value ? " is-on" : ""}${isDisabled.value ? " is-disabled" : ""}${isStatic.value ? " is-static" : ""}`} data-figma-node={getSwitchVariantNode(visualState.value, isChecked.value)} data-figma-variant={`${visualState.value}-${isChecked.value ? "checked" : "unchecked"}`} aria-pressed={isChecked.value} disabled={isDisabled.value} onMouseenter={() => interactive.value && !state.value && !isDisabled.value && setIsHovered(true)} onMouseleave={() => interactive.value && !state.value && setIsHovered(false)} onClick={handleChange}>{!isChecked.value && visualState.value === "default" && slots.off ? slots.off() : <img class="spec-switch__asset" src={asset.value} alt=""/>}</button>; };
}, { name: "SpecSwitch", props: { "checked": { type: Boolean, default: undefined }, "disabled": { type: Boolean, default: undefined }, "state": null, "interactive": { type: Boolean, default: undefined }, "onChange": null } });
export const SpecBadge = defineComponent((props: { color?: 'blue' | 'orange'; children?: VNodeChild }, { slots }) => () => {
  const color = props.color ?? 'orange';
  return <span class={`spec-badge spec-badge--${color}`} data-figma-node={getBadgeVariantNode(color)} data-figma-variant={color}>{slots.default?.() ?? props.children ?? (color === 'orange' ? 'V1' : 'V2')}</span>;
}, { name: 'SpecBadge', props: ['color', 'children'] });

export const SpecTableHeaderCell = defineComponent((props: { children?: VNodeChild }, { slots }) => () => <div class="spec-table__header-cell" role="columnheader" data-figma-node={getTableVariantNode('headerCell')}>{slots.default?.() ?? props.children ?? '表头'}</div>, { name: 'SpecTableHeaderCell', props: ['children'] });
export const SpecTableActions = defineComponent((props: { count?: 1 | 2 | 3; onAction?: (index: number) => void }) => () => {
  const count = props.count ?? 1;
  return <div class="spec-table-actions" data-figma-node={figmaVariantMatrix.tableActions.nodes[count]} data-figma-variant={String(count)}>{Array.from({ length: count }, (_, index) => <button type="button" onClick={() => props.onAction?.(index)}>{`操作按钮${index + 1}`}</button>)}</div>;
}, { name: 'SpecTableActions', props: ['count', 'onAction'] });
export const SpecTable = defineComponent((props: {
    rows?: string[][];
}, { slots }) => {
    const rows = computed(() => (props.rows) === undefined ? [["单元格", "单元格"], ["单元格", "单元格"], ["单元格", "单元格"]] : (props.rows));
    return () => { return <div class="spec-table" data-figma-page={getTableVariantNode("page")} data-figma-variant="table" role="table">
    <div class="spec-table__row spec-table__row--head" role="row">
      <div class="spec-table__header-cell" data-figma-node={getTableVariantNode("headerCell")} role="columnheader">表头</div>
      <div class="spec-table__header-cell" data-figma-node={getTableVariantNode("headerCell")} role="columnheader">表头</div>
      <div class="spec-table__header-cell spec-table__header-cell--actions" data-figma-node={getTableVariantNode("headerCell")} role="columnheader">操作</div>
    </div>
    {rows.value.map((row, index) => {
        const state = index === 1 ? "hover" : index === 2 ? "selected" : "default";
        return <div class={`spec-table__row${state === "hover" ? " is-hover" : ""}${state === "selected" ? " is-selected" : ""}`} key={`${row[0]}-${index}`} role="row">
        {row.slice(0, 2).map((cell, cellIndex) => <SpecContentCell key={`${cell}-${cellIndex}`} state={state}>{cell}</SpecContentCell>)}
        <span class="spec-table__actions" data-figma-node={getTableVariantNode("actionButton")} role="cell">
          <button class="spec-table__action" type="button">操作按钮1</button>
          <button class="spec-table__action spec-table__action--icon" type="button" aria-label="更多操作"><More size={suKeTokens.icon[16]}/></button>
        </span>
      </div>;
    })}
  </div>; };
}, { name: "SpecTable", props: { "rows": null } });
export const SpecContentCell = defineComponent((props: {
    children?: VNodeChild;
    state?: "default" | "hover" | "selected";
}, { slots }) => {
    const children = () => (slots.default ? slots.default() : props.children) === undefined ? "单元格" : (slots.default ? slots.default() : props.children);
    const state = computed(() => (props.state) === undefined ? "default" : (props.state));
    return () => { return <div class={`spec-content-cell spec-content-cell--${state.value}`} data-figma-node={getContentCellVariantNode(state.value)} data-figma-variant={state.value} role="cell"><span>{children()}</span></div>; };
}, { name: "SpecContentCell", props: { "children": null, "state": null } });
export const SpecTitle = defineComponent((props: {
    children?: VNodeChild;
    level?: 1 | 2 | 3;
}, { slots }) => {
    const children = () => (slots.default ? slots.default() : props.children) === undefined ? "标题" : (slots.default ? slots.default() : props.children);
    const level = computed(() => (props.level) === undefined ? 2 : (props.level));
    const Heading = computed(() => (`h${level.value}` as "h1" | "h2" | "h3"));
    return () => { return <div class={`spec-title spec-title--${level.value}`} data-figma-node="1:14142"><Heading.value>{children()}</Heading.value></div>; };
}, { name: "SpecTitle", props: { "children": null, "level": null } });
type SpecTabSize = 'medium' | 'small';
type SpecTabVariant = 'item' | 'group' | 'text' | 'capsule' | 'capsule-group';
type SpecTabProps = {
    items?: string[];
    icons?: VNodeChild[];
    activeIndex?: number;
    onChange?: (index: number) => void;
    panelId?: string;
    size?: SpecTabSize;
    variant?: SpecTabVariant;
    capsuleSize?: CapsuleTabSize;
    capsuleTheme?: CapsuleTabTheme;
    capsuleGroup?: CapsuleTabsGroup;
    showIcon?: boolean;
    previewStates?: TabVariantState[];
};
// Original 20px / 18px assets from the actual tab instances, including white
// icons for dark selection and distinct primary / secondary / accent colors.
function capsuleTabIcon(size: CapsuleTabSize, theme: CapsuleTabTheme, state: TabVariantState) {
    const asset = size === 'large' ? `large-${state === 'selected' ? 'selected' : 'default'}`
        : state === 'selected' ? theme === 'dark' ? 'small-selected' : 'small-accent-selected'
        : theme === 'gray' && state === 'default' ? 'small-gray-default' : 'small-default';
    return `/figma-tabs/${asset}.svg`;
}
export const SpecTabs = defineComponent((props: SpecTabProps, { slots }) => {
    const items = computed(() => (props.items) === undefined ? ["Tab1", "Tab2", "Tab3", "Tab4", "Tab5"] : (props.items));
    const size = computed(() => (props.size) === undefined ? "medium" : (props.size));
    const variant = computed(() => (props.variant) === undefined ? "group" : (props.variant));
    const capsuleSize = computed(() => (props.capsuleSize) === undefined ? "large" : (props.capsuleSize));
    const capsuleTheme = computed(() => (props.capsuleTheme) === undefined ? "dark" : (props.capsuleTheme));
    const capsuleGroup = computed(() => (props.capsuleGroup) === undefined ? "large" : (props.capsuleGroup));
    const showIcon = computed(() => (props.showIcon) === undefined ? true : (props.showIcon));
    const previewStates = computed(() => props.previewStates);
    const active = ref(0);
    const activeIndex = computed(() => props.activeIndex ?? active.value);
    const setActive = (next: number) => { active.value = next; props.onChange?.(next); };
    const hovered = ref<number | null>(null);
    const setHovered = (next: typeof hovered.value | ((current: typeof hovered.value) => typeof hovered.value)) => { hovered.value = typeof next === "function" ? next(hovered.value) : next; };
    const isPreview = computed(() => (Boolean(previewStates.value)));
    const isCapsule = computed(() => (variant.value === "capsule" || variant.value === "capsule-group"));
    const effectiveStates = computed(() => (previewStates.value ?? items.value.map((_, index) => activeIndex.value === index ? "selected" : hovered.value === index ? "hover" : "default")));
    const frameNode = computed(() => (variant.value === "group" ? "961:5377" : variant.value === "text" ? "975:5737" : variant.value === "capsule-group" ? ({ large: "975:5821", small: "975:5822", gray: "975:5823", white: "994:6604" } as Record<CapsuleTabsGroup, string>)[capsuleGroup.value] : variant.value === "capsule" ? "1:14105" : "1:13069"));
    return () => { return <div class={`spec-tabs spec-tabs--${size.value} spec-tabs--${variant.value}${variant.value === "capsule" ? ` spec-tabs--capsule-${capsuleSize.value}-${capsuleTheme.value}` : ""}${variant.value === "capsule-group" ? ` spec-tabs--capsule-group-${capsuleGroup.value}` : ""}`} data-figma-node={frameNode.value} inert={isPreview.value || undefined} role={isPreview.value ? undefined : 'tablist'} onKeydown={(event) => {
    if (isPreview.value || !items.value.length) return;
    const last = items.value.length - 1;
    const next = event.key === 'ArrowRight' ? (activeIndex.value + 1) % items.value.length
      : event.key === 'ArrowLeft' ? (activeIndex.value + last) % items.value.length
      : event.key === 'Home' ? 0 : event.key === 'End' ? last : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    (event.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>('.spec-tabs__item')[next]?.focus();
  }}>{items.value.map((item, index) => {
        const state = effectiveStates.value[index] as TabVariantState;
        const nodeId = variant.value === "text" ? getTextTabVariantNode(state) : variant.value === "capsule" ? getCapsuleTabVariantNode(state, capsuleSize.value, capsuleTheme.value) : variant.value === "capsule-group" ? getCapsuleTabsGroupVariantNode(capsuleGroup.value, index, state) : getTabVariantNode(state, size.value);
        const iconSize = variant.value === 'capsule-group' ? capsuleGroup.value === 'large' ? 'large' : 'small' : capsuleSize.value;
        const iconTheme = variant.value === 'capsule-group' ? capsuleGroup.value === 'gray' || capsuleGroup.value === 'white' ? capsuleGroup.value : 'dark' : capsuleTheme.value;
        const capsuleIconSrc = capsuleTabIcon(iconSize, iconTheme, state);
        const itemClass = `spec-tabs__item spec-tabs__item--${state}${variant.value === "capsule-group" ? ` spec-tabs__item--group-${capsuleGroup.value}` : ""}`;
        return <button type="button" key={`${item}-${index}`} class={itemClass} role={isPreview.value ? undefined : 'tab'} id={props.panelId ? `${props.panelId}-tab-${index}` : undefined} aria-controls={props.panelId} aria-selected={isPreview.value ? undefined : activeIndex.value === index} tabindex={isPreview.value ? -1 : activeIndex.value === index ? 0 : -1} data-figma-node={nodeId} data-figma-variant={`${variant.value}-${state}-${index}`} onMouseenter={() => !isPreview.value && setHovered(index)} onMouseleave={() => !isPreview.value && setHovered(null)} onClick={() => !isPreview.value && setActive(index)}>{isCapsule.value && showIcon.value && <span class="spec-tabs__icon" aria-hidden="true">{props.icons?.[index] ?? <img src={capsuleIconSrc} alt=""/>}</span>}<span class="spec-tabs__label">{item}</span></button>;
    })}</div>; };
}, { name: "SpecTabs", props: { "items": null, "icons": null, "activeIndex": null, "onChange": null, "panelId": null, "size": null, "variant": null, "capsuleSize": null, "capsuleTheme": null, "capsuleGroup": null, "showIcon": { type: Boolean, default: undefined }, "previewStates": null } });
export const SpecFormLabel = defineComponent((props: { children?: VNodeChild; required?: boolean; help?: boolean; bold?: boolean }, { slots }) => () => <div class={['spec-form-label', { 'is-bold': props.bold }]} data-figma-node={getFormLabelVariantNode(!!props.required, !!props.help, !!props.bold)} data-figma-variant={`${!!props.required}-${!!props.help}-${!!props.bold}`}><span>{slots.default?.() ?? props.children ?? '标签名称'}</span>{props.required && <em>*</em>}{props.help && <img class="spec-form-label__help" src={scopedAssets['1-13817'].imgIconInfo} alt="说明"/>}</div>, { name: 'SpecFormLabel', props: { children: null, required: Boolean, help: Boolean, bold: Boolean } });

export const SpecTag = defineComponent((props: { children?: VNodeChild; color?: 'blue' | 'gray' | 'red' | 'green' | 'orange'; closable?: boolean; onClose?: () => void }, { slots }) => {
  const visible = ref(true);
  return () => {
    const color = props.color ?? 'orange';
    const label = { orange: '橙色', red: '红色', gray: '灰色', blue: '蓝色', green: '绿色' }[color];
    return visible.value ? <span class={`spec-tag spec-tag--${color}`} data-figma-node={figmaVariantMatrix.tag.nodes[color]} data-figma-variant={color}>{slots.default?.() ?? props.children ?? label}{props.closable && <button type="button" aria-label="关闭标签" onClick={() => { visible.value = false; props.onClose?.(); }}><Close size={suKeTokens.size[12]}/></button>}</span> : null;
  };
}, { name: 'SpecTag', props: { children: null, color: null, closable: Boolean, onClose: null } });

export const SpecColorPanel = defineComponent((props: { opacity?: boolean; presets?: boolean; value?: string; preview?: boolean; onChange?: (value: string) => void; onConfirm?: () => void }) => {
  const color = ref(props.value ?? suKeTokens.colorPicker.empty);
  const hue = ref(0);
  const saturation = ref(0), brightness = ref(1);
  const alpha = ref(1);
  const moved = ref(false);
  const nativePicker = ref<HTMLInputElement | null>(null);
  const rgb = computed(() => hsvToHex(hue.value, saturation.value, brightness.value));
  let lastEmitted = '';
  const publish = () => {
    color.value = rgb.value + (alpha.value < 1 ? Math.round(alpha.value * 255).toString(16).padStart(2, '0').toUpperCase() : '');
    lastEmitted = color.value;
    props.onChange?.(color.value);
  };
  const syncColor = (value: string) => {
    if (!/^#?(?:[\da-f]{6}|[\da-f]{8})$/i.test(value)) return false;
    const hex = value.replace('#', '').toUpperCase();
    const hsv = hexToHsv(hex);
    hue.value = hsv.h;
    saturation.value = hsv.s;
    brightness.value = hsv.v;
    alpha.value = hex.length === 8 ? Number.parseInt(hex.slice(6), 16) / 255 : 1;
    color.value = `#${hex}`;
    return true;
  };
  watch(() => props.value, value => {
    // Preserve continuous HSV coordinates when the parent echoes rounded hex.
    if (value && value.toUpperCase() !== lastEmitted) syncColor(value);
  }, { immediate: true });
  const update = (value: string) => {
    color.value = value;
    if (syncColor(value)) publish();
  };
  type ColorDrag = 'canvas' | 'hue' | 'alpha';
  let drag: { kind: ColorDrag; pointerId: number; grabOffset: number } | null = null;
  const clamp = (value: number) => Math.max(0, Math.min(1, value));
  const applyPointer = (event: PointerEvent) => {
    if (!drag || drag.pointerId !== event.pointerId) return;
    const target = event.currentTarget as HTMLElement;
    const track = drag.kind === 'canvas' ? target : target.parentElement!;
    const bounds = track.getBoundingClientRect();
    if (drag.kind === 'canvas') {
      saturation.value = clamp((event.clientX - bounds.left) / bounds.width);
      brightness.value = clamp(1 - (event.clientY - bounds.top) / bounds.height);
      moved.value = true;
    } else {
      const vertical = drag.kind === 'hue';
      const thumb = Number.parseFloat(getComputedStyle(track).getPropertyValue('--suke-color-slider-thumb'));
      const ratio = clamp(((vertical ? event.clientY - bounds.top : event.clientX - bounds.left) - thumb / 2 - drag.grabOffset) / ((vertical ? bounds.height : bounds.width) - thumb));
      if (vertical) hue.value = ratio * 360;
      else alpha.value = ratio;
    }
    publish();
  };
  const startDrag = (kind: ColorDrag, event: PointerEvent) => {
    if (props.preview || !event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    const target = event.currentTarget as HTMLElement;
    let grabOffset = 0;
    if (kind !== 'canvas') {
      const track = target.parentElement!;
      const bounds = track.getBoundingClientRect();
      const thumb = Number.parseFloat(getComputedStyle(track).getPropertyValue('--suke-color-slider-thumb'));
      const vertical = kind === 'hue';
      const center = thumb / 2 + ((vertical ? bounds.height : bounds.width) - thumb) * (vertical ? hue.value / 360 : alpha.value);
      const offset = (vertical ? event.clientY - bounds.top : event.clientX - bounds.left) - center;
      if (Math.abs(offset) <= thumb / 2) grabOffset = offset;
      target.focus({ preventScroll: true });
    }
    drag = { kind, pointerId: event.pointerId, grabOffset };
    target.setPointerCapture(event.pointerId);
    applyPointer(event);
  };
  const endDrag = (event: PointerEvent) => {
    if (!drag || drag.pointerId !== event.pointerId) return;
    applyPointer(event);
    drag = null;
    const target = event.currentTarget as HTMLElement;
    if (target.hasPointerCapture(event.pointerId)) target.releasePointerCapture(event.pointerId);
  };
  const cancelDrag = (event: PointerEvent) => { if (drag?.pointerId === event.pointerId) drag = null; };
  const sliderKey = (kind: 'hue' | 'alpha', event: KeyboardEvent) => {
    const maximum = kind === 'hue' ? 360 : 1;
    const step = (kind === 'hue' ? 1 : .01) * (event.shiftKey ? 10 : 1);
    const current = kind === 'hue' ? hue.value : alpha.value;
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? maximum
      : ['ArrowUp', 'ArrowRight'].includes(event.key) ? current + step
      : ['ArrowDown', 'ArrowLeft'].includes(event.key) ? current - step : undefined;
    if (next === undefined) return;
    event.preventDefault();
    if (kind === 'hue') hue.value = Math.max(0, Math.min(maximum, next));
    else alpha.value = clamp(next);
    publish();
  };
  const sampleColor = async () => {
    if(props.preview)return;
    const NativeEyeDropper=(window as unknown as {EyeDropper?:new()=>{open:()=>Promise<{sRGBHex:string}>}}).EyeDropper;
    if(!NativeEyeDropper){nativePicker.value?.click();return;}
    try {update((await new NativeEyeDropper().open()).sRGBHex);} catch { /* User cancelled the native picker. */ }
  };
  return () => {
    const full = props.opacity !== false && props.presets !== false;
    const assets = scopedAssets['99-4486'];
    return <div class={['spec-color-panel', { 'has-opacity': full, 'has-presets': full, 'is-compact': !full, 'is-preview': props.preview }]} data-figma-node={getColorPanelVariantNode(full, full)} data-figma-variant={`${full}-${full}`}>
      <div class="spec-color-canvas-wrap">
        <div class="spec-color-canvas" style={props.preview ? { backgroundImage: `url(${assets.imgRectangle})` } : { '--spec-color': hsvToHex(hue.value, 1, 1) }} onPointerdown={event => startDrag('canvas', event)} onPointermove={applyPointer} onPointerup={endDrag} onPointercancel={cancelDrag} onLostpointercapture={cancelDrag}>
          {!props.preview && moved.value && <span class="spec-color-canvas__point" style={{ left: `${saturation.value * 100}%`, top: `${(1 - brightness.value) * 100}%` }}/>}</div>
        <div class="spec-color-hue" style={{ '--hue-position': hue.value / 360 }}>
          {props.preview ? <img class="spec-color-hue__preview" src={assets.imgFrame2136637578} alt="" draggable={false}/> : <>
            <img class="spec-color-hue__gradient" src={assets.imgHueGradient} alt="" draggable={false}/>
            <span class="spec-color-hue__thumb" style={{ backgroundColor: hsvToHex(hue.value, 1, 1) }}><img src={assets.imgHueThumb} alt="" draggable={false}/></span>
            <input class="spec-color-slider-input spec-color-slider-input--hue" type="range" aria-label="色相" aria-orientation="vertical" min={0} max={360} step="any" value={hue.value} onInput={event => { hue.value = (event.target as HTMLInputElement).valueAsNumber; publish(); }} onKeydown={event => sliderKey('hue', event)} onPointerdown={event => startDrag('hue', event)} onPointermove={applyPointer} onPointerup={endDrag} onPointercancel={cancelDrag} onLostpointercapture={cancelDrag}/>
          </>}
        </div>
        {full && <div class="spec-color-opacity-track" style={{ '--checker': `url(${assets.imgImage4})`, '--alpha-position': alpha.value, '--spec-color': rgb.value }}>
          <img class="spec-color-opacity-track__thumb" src={assets.imgAlpha} alt="" draggable={false}/>
          {!props.preview && <input class="spec-color-slider-input spec-color-slider-input--alpha" type="range" aria-label="不透明度" min={0} max={100} step="any" value={alpha.value * 100} onInput={event => { alpha.value = (event.target as HTMLInputElement).valueAsNumber / 100; publish(); }} onKeydown={event => sliderKey('alpha', event)} onPointerdown={event => startDrag('alpha', event)} onPointermove={applyPointer} onPointerup={endDrag} onPointercancel={cancelDrag} onLostpointercapture={cancelDrag}/>}
        </div>}
      </div>
      {full && <div class="spec-color-swatches">{suKeTokens.colorPicker.palette.map(value => <button type="button" aria-label={value} style={{ backgroundColor: value }} onClick={() => !props.preview && update(value)}/>)}</div>}
      <div class="spec-color-actions">
        <div class="spec-color-actions__field">
        {!full && <><button type="button" class="spec-color-eyedropper" aria-label="取色" onClick={sampleColor}><img src={assets.img1} alt=""/></button><input ref={nativePicker} type="color" class="spec-color-native-picker" value={rgb.value} aria-label="系统取色" tabindex={-1} onInput={event=>update((event.target as HTMLInputElement).value)}/></>}
        <input aria-label="颜色值" value={color.value} readonly={props.preview} onInput={event => update((event.target as HTMLInputElement).value)} onBlur={() => !props.preview && !/^#?(?:[\da-f]{6}|[\da-f]{8})$/i.test(color.value) && publish()}/>
        </div>
        <div class="spec-color-actions__buttons"><button type="button" class="spec-color-clear" onClick={() => !props.preview && update(suKeTokens.colorPicker.empty)}><img src={assets.img} alt=""/><span>清空</span></button><button type="button" class="spec-color-confirm" onClick={() => !props.preview && props.onConfirm?.()}>确定</button></div>
      </div>
    </div>;
  };
}, { name: 'SpecColorPanel', props: { opacity: { type: Boolean, default: undefined }, presets: { type: Boolean, default: undefined }, value: null, preview: Boolean, onChange: null, onConfirm: null } });

export const SpecColorPicker = defineComponent((props: { presets?: boolean; opacity?: boolean; smartMatch?: boolean; toolbar?: boolean; previewState?: 'default' | 'hover' | 'selected' }) => {
  const open = ref(false), hovered = ref(false), color = ref<string>(suKeTokens.primitive.auxiliary[3]);
  return () => {
    const smart=!!props.smartMatch && !props.toolbar;
    const state = props.previewState ?? (open.value ? 'selected' : hovered.value ? 'hover' : 'default');
    return <div class="spec-color-picker-wrap">
      <button type="button" class={['spec-color-picker', `spec-color-picker--${state}`, { 'is-selected': state === 'selected', 'is-toolbar': props.toolbar, 'is-smart': smart }]} data-figma-node={getColorPickerVariantNode(state, smart, !!props.toolbar)} data-figma-variant={`${state}-${smart}-${!!props.toolbar}`} aria-label="选择颜色" aria-expanded={open.value} onMouseenter={() => hovered.value = true} onMouseleave={() => hovered.value = false} onClick={() => !props.previewState && (open.value = !open.value)}><span style={smart ? undefined : { backgroundColor: color.value }}>{smart && <img src={scopedAssets['185-10905'].imgIcon} alt="智能匹配"/>}</span></button>
      {open.value && <SpecColorPanel opacity={props.opacity} presets={props.presets} value={color.value} onChange={value => color.value = value} onConfirm={() => open.value = false}/>}</div>;
  };
}, { name: 'SpecColorPicker', props: { presets: { type: Boolean, default: undefined }, opacity: { type: Boolean, default: undefined }, smartMatch: Boolean, toolbar: Boolean, previewState: null } });
function hsvToHex(hue: number, saturation: number, value: number) {
    const chroma = value * saturation;
    const section = hue / 60;
    const x = chroma * (1 - Math.abs((section % 2) - 1));
    const match = value - chroma;
    const rgb = section < 1 ? [chroma, x, 0] : section < 2 ? [x, chroma, 0] : section < 3 ? [0, chroma, x] : section < 4 ? [0, x, chroma] : section < 5 ? [x, 0, chroma] : [chroma, 0, x];
    return `#${rgb.map((channel) => Math.round((channel + match) * 255).toString(16).padStart(2, '0')).join('').toUpperCase()}`;
}
function hexToHsv(hex: string) {
    const normalized = hex.replace('#', '').padEnd(6, '0').slice(0, 6);
    const rgb = [0, 2, 4].map((offset) => Number.parseInt(normalized.slice(offset, offset + 2), 16) / 255);
    const max = Math.max(...rgb);
    const min = Math.min(...rgb);
    const delta = max - min;
    const hue = delta === 0 ? 0 : max === rgb[0] ? 60 * (((rgb[1] - rgb[2]) / delta) % 6) : max === rgb[1] ? 60 * ((rgb[2] - rgb[0]) / delta + 2) : 60 * ((rgb[0] - rgb[1]) / delta + 4);
    return { h: (hue + 360) % 360, s: max === 0 ? 0 : delta / max, v: max };
}
export const SpecScrollbar = defineComponent((props:{
  horizontal?:boolean; state?:'default'|'hover'; value?:number; onChange?:(value:number)=>void;
  trackLength?:number; thumbLength?:number;
}, { slots })=>{
  const hovered=ref(false),position=ref(props.value??0);
  watch(()=>props.value,value=>{if(value!==undefined)position.value=value;});
  const length = computed(() => props.trackLength ?? (props.horizontal ? suKeTokens.component.scrollbarHorizontalWidth : suKeTokens.component.scrollbarVerticalHeight));
  const thumb = computed(() => props.thumbLength ?? suKeTokens.component.scrollbarThumbLength);
  const move=(event:PointerEvent)=>{
    if(props.state)return;
    const node=event.currentTarget as HTMLElement;node.setPointerCapture(event.pointerId);
    const bounds=node.getBoundingClientRect();
    const fraction = props.horizontal ? (event.clientX-bounds.left)/bounds.width : (event.clientY-bounds.top)/bounds.height;
    const next = Math.max(0, Math.min(1, (fraction * length.value - thumb.value / 2) / Math.max(1, length.value - thumb.value)));
    position.value=next;props.onChange?.(next);
  };
  return ()=>{const state=props.state??(hovered.value?'hover':'default');const offset=position.value*(length.value-thumb.value);
    const axis = props.horizontal ? 'width' : 'height';
    return <div class={['spec-scrollbar',`spec-scrollbar--${state}`,{'is-horizontal':props.horizontal}]} data-figma-node={getScrollbarVariantNode(state,!!props.horizontal)} data-figma-variant={`${state}-${props.horizontal?'horizontal':'vertical'}`}
      style={props.trackLength ? { [axis]: `${length.value}px` } : undefined}
      onMouseenter={()=>hovered.value=true} onMouseleave={()=>hovered.value=false} onPointerdown={move} onPointermove={event=>event.buttons===1&&move(event)}>
      <span style={{[axis]: props.thumbLength ? `${thumb.value}px` : undefined, transform:`translate${props.horizontal?'X':'Y'}(${offset}px)`}}>{slots.default?.()}</span>
    </div>;
  };
},{name:'SpecScrollbar',props:{horizontal:Boolean,state:null,value:null,onChange:null,trackLength:Number,thumbLength:Number}});
export const SpecDropdownList = defineComponent((props: { count?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | '7+'; search?: boolean; loading?: boolean; noResults?: boolean; empty?: boolean } & Pick<HTMLAttributes, 'id' | 'role'>, { slots }) => () => {
  const count=props.count ?? 4;
  const rows=count === '7+' ? 8 : count;
  return <div class={['spec-dropdown-list', { 'has-search': props.search, 'has-scrollbar': count === '7+', 'is-empty': props.empty || props.noResults }]} data-figma-node={getDropdownListVariantNode({count,search:props.search,loading:props.loading,noResults:props.noResults,empty:props.empty})} data-figma-variant={`${count}-${!!props.search}-${!!props.loading}-${!!props.noResults}-${!!props.empty}`}>
    {props.search && <label class={['spec-dropdown-list__search', { 'is-searching': props.loading && !props.noResults }]}><img src="/figma-assets/input-search.svg" alt=""/><input aria-label="搜索列表项" value={props.loading || props.noResults ? '下拉' : undefined} placeholder="搜索"/>{(props.loading || props.noResults) && <img src="/figma-assets/select-clear.svg" alt=""/>}</label>}
    {props.noResults || props.empty ? <div class="spec-dropdown-list__state"><img src={scopedAssets['1-13213'].imgImage18} alt=""/><span>{props.noResults ? '搜索暂无结果' : '暂无数据'}</span></div> : <div class="spec-dropdown-list__items">{slots.default?.() ?? Array.from({length:props.search ? 7 : rows},(_,index)=><SpecOption key={index}>{props.loading ? <><em>下拉</em>列表项</> : '下拉列表项'}</SpecOption>)}</div>}
    {count === '7+' && !props.empty && !props.noResults && <span class="spec-dropdown-list__scrollbar"/>}
  </div>;
}, { name: 'SpecDropdownList', props: { count:null, search:Boolean, loading:Boolean, noResults:Boolean, empty:Boolean } });

export const SpecOption = defineComponent((props: { children?: VNodeChild; icon?: VNodeChild; selected?: boolean; highlighted?: boolean } & Pick<ButtonHTMLAttributes, 'role' | 'tabindex' | 'onClick'>, { slots }) => {
  const hovered=ref(false);
  return () => {
    const hover=props.highlighted ?? hovered.value;
    const state=props.selected ? hover ? 'hover-selected' : 'selected' : hover ? 'hover' : 'default';
    return <button type="button" class={['spec-option', {'is-highlighted':hover,'is-selected':props.selected}]} data-figma-node={getDropdownItemVariantNode(state)} data-figma-variant={state} onMouseenter={()=>hovered.value=true} onMouseleave={()=>hovered.value=false}><span class="spec-option-content">{props.icon !== undefined ? <span class="spec-option-custom-icon" aria-hidden="true">{props.icon}</span> : <span class="spec-option-icon" aria-hidden="true"/>}<span class="spec-option-text">{slots.default?.() ?? props.children ?? '下拉列表项'}</span>{props.selected && <img class="spec-option-check" src="/figma-assets/dropdown-check.svg" alt=""/>}</span></button>;
  };
}, { name: 'SpecOption', props: { children:null,icon:null,selected:Boolean,highlighted:{type:Boolean,default:undefined} } });
export const SpecUploadButton = defineComponent((props: {
    children?: VNodeChild;
}, { slots }) => {
    const children = () => (slots.default ? slots.default() : props.children) === undefined ? "上传文件" : (slots.default ? slots.default() : props.children);
    return () => { return <button type="button" class="spec-upload-button" data-figma-variant="default"><Upload size={suKeTokens.icon[16]}/>{children()}</button>; };
}, { name: "SpecUploadButton", props: { "children": null } });
export const SpecStepperButton = defineComponent((props: {
    direction?: "up" | "down";
    disabled?: boolean;
    state?: "default" | "hover" | "disabled";
    nodeId?: string;
    className?: string;
    onClick?: () => void;
}, { slots }) => {
    const direction = computed(() => (props.direction) === undefined ? "up" : (props.direction));
    const disabled = computed(() => (props.disabled) === undefined ? false : (props.disabled));
    const state = computed(() => props.state);
    const nodeId = computed(() => props.nodeId);
    const className = computed(() => (props.className) === undefined ? "" : (props.className));
    const onClick = computed(() => props.onClick);
    const Icon = computed(() => (direction.value === "up" ? Up : Down));
    const visualState = computed(() => (state.value ?? (disabled.value ? "disabled" : "default")));
    return () => { return <button type="button" class={`spec-stepper-button spec-stepper-button--${visualState.value}${className.value ? ` ${className.value}` : ""}`} data-figma-node={nodeId.value ?? getStepperVariantNode(direction.value, visualState.value)} data-figma-variant={`${direction.value}-${visualState.value}`} disabled={visualState.value === "disabled"} aria-label={direction.value === "up" ? "增加" : "减少"} onMousedown={event => event.preventDefault()} onClick={onClick.value}><img src={direction.value === 'up' ? visualState.value === 'disabled' ? scopedAssets['1-15132'].imgIcon1 : scopedAssets['1-15132'].imgIcon : visualState.value === 'disabled' ? scopedAssets['1-15132'].imgIcon3 : scopedAssets['1-15132'].imgIcon2} alt=""/></button>; };
}, { name: "SpecStepperButton", props: { "direction": null, "disabled": { type: Boolean, default: undefined }, "state": null, "nodeId": null, "className": null, "onClick": null } });

export const SpecRadioGroup = defineComponent((props: { interactive?:boolean; selected?:number; onChange?:(index:number)=>void })=>{
  const active=ref(props.selected??0);
  watch(()=>props.selected,next=>{if(next!==undefined)active.value=next;});
  return ()=> <div class="radio-option-group-preview" role="radiogroup" aria-label="单选项组合" data-figma-node={figmaVariantMatrix.radioGroup.nodes.frame}>{Array.from({length:5},(_,index)=><SpecRadioOption label={`单选项${index+1}`} checked={active.value===index} interactive={props.interactive!==false} onChange={()=>{active.value=index;props.onChange?.(index);}}/>)}</div>;
},{name:'SpecRadioGroup',props:{interactive:{type:Boolean,default:true},selected:null,onChange:null}});
