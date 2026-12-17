import { suKeTokens } from '../tokens';
import scopedAssets from '../design-system/scopedAssets.json';
import { figmaVariantMatrix } from '../figmaVariantMatrix';
import { computed, defineComponent, ref, Teleport, useId, watch, type CSSProperties, type VNodeChild, type Component } from 'vue';
import { arrow, autoUpdate, computePosition, flip, offset, shift } from '@floating-ui/dom';
import { Info, LoadingFour } from '@icon-park/vue-next';
import { getButtonVariantNode, getCheckboxVariantNode, getDropdownItemVariantNode, getDropdownListVariantNode, getInputVariantNode, getSelectVariantNode, type InputVariantState, type SelectVariantState } from '../figmaVariantMatrix';
export type SpecButtonTone = 'theme' | 'dark' | 'gray' | 'light' | 'plain' | 'red';
export type SpecButtonState = 'default' | 'hover' | 'disabled' | 'loading' | 'selected';
export type SpecButtonSize = 'large' | 'medium';
export const SpecButton = defineComponent((props: {
    tone?: SpecButtonTone;
    state?: SpecButtonState;
    size?: SpecButtonSize;
    icon?: boolean;
    children?: VNodeChild;
    onClick?: () => void;
}, { slots }) => {
    const tone = computed(() => (props.tone) === undefined ? "theme" : (props.tone));
    const state = computed(() => (props.state) === undefined ? "default" : (props.state));
    const size = computed(() => (props.size) === undefined ? "large" : (props.size));
    const icon = computed(() => (props.icon) === undefined ? true : (props.icon));
    const children = () => (slots.default ? slots.default() : props.children) === undefined ? "按钮名称" : (slots.default ? slots.default() : props.children);
    const onClick = computed(() => props.onClick);
    const isIconOnly = computed(() => (children() === null));
    return () => { return (<button type="button" class={`spec-btn spec-btn--${tone.value} spec-btn--${size.value} spec-btn--${state.value}${isIconOnly.value ? " spec-btn--icon-only" : ""}`} data-figma-node={getButtonVariantNode(tone.value, state.value, size.value)} data-figma-variant={`${tone.value}-${state.value}-${size.value}`} disabled={state.value === "disabled" || state.value === "loading"} onClick={onClick.value}>
      {state.value === "loading" ? (<LoadingFour class="spec-icon spec-icon--spin" size={suKeTokens.icon[18]} strokeWidth={4}/>) : icon.value && !isIconOnly.value ? (<span class="spec-button__figma-icon" aria-hidden="true"/>) : isIconOnly.value ? (<span class="spec-button__figma-icon" aria-hidden="true"/>) : null}
      {children()}
    </button>); };
}, { name: "SpecButton", props: { "tone": null, "state": null, "size": null, "icon": { type: Boolean, default: undefined }, "children": null, "onClick": null } });
export const SpecInput = defineComponent((props: {
    type?: "text" | "number";
    placeholder?: string;
    error?: boolean;
    required?: boolean;
    showCount?: boolean;
    disabled?: boolean;
    maxLength?: number;
    initialValue?: string;
    value?: string;
    onChange?: (value: string) => void;
    clearable?: boolean;
    onBlur?: (event: FocusEvent) => void;
    onKeydown?: (event: KeyboardEvent) => void;
    onSelect?: (event: Event) => void;
    inputMode?: "none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search";
    numberAttrs?: { min?: number; max?: number; step?: number };
    nodeId?: string;
    className?: string;
    previewState?: InputVariantState;
}, { slots }) => {
    const type = computed(() => (props.type) === undefined ? "text" : (props.type));
    const placeholder = computed(() => (props.placeholder) === undefined ? "请输入" : (props.placeholder));
    const error = computed(() => (props.error) === undefined ? false : (props.error));
    const required = computed(() => (props.required) === undefined ? false : (props.required));
    const showCount = computed(() => (props.showCount) === undefined ? false : (props.showCount));
    const disabled = computed(() => (props.disabled) === undefined ? false : (props.disabled));
    const maxLength = computed(() => (props.maxLength) === undefined ? 50 : (props.maxLength));
    const initialValue = computed(() => (props.initialValue) === undefined ? "" : (props.initialValue));
    const controlledValue = computed(() => props.value);
    const onValueChange = computed(() => props.onChange);
    const clearable = computed(() => (props.clearable) === undefined ? true : (props.clearable));
    const onInputBlur = computed(() => props.onBlur);
    const onInputKeyDown = computed(() => props.onKeydown);
    const onInputSelect = computed(() => props.onSelect);
    const inputMode = computed(() => props.inputMode);
    const inputNodeId = computed(() => props.nodeId);
    const className = computed(() => (props.className) === undefined ? "" : (props.className));
    const previewState = computed(() => props.previewState);
    const internalValue = ref(initialValue.value);
    const setInternalValue = (next: typeof internalValue.value | ((current: typeof internalValue.value) => typeof internalValue.value)) => { internalValue.value = typeof next === "function" ? next(internalValue.value) : next; };
    const value = computed(() => (controlledValue.value ?? internalValue.value));
    const setValue = (nextValue: string) => {
        if (controlledValue.value === undefined)
            setInternalValue(nextValue);
        onValueChange.value?.(nextValue);
    };
    const interaction = ref<"default" | "hover" | "focus" | "focus-hover" | "selection" | "selection-hover">("default");
    const setInteraction = (next: typeof interaction.value | ((current: typeof interaction.value) => typeof interaction.value)) => { interaction.value = typeof next === "function" ? next(interaction.value) : next; };
    const isError = computed(() => (error.value || previewState.value === "error"));
    const isDisabled = computed(() => (disabled.value || previewState.value === "disabled"));
    const visualState = computed(() => (previewState.value ?? (isDisabled.value ? "disabled" : isError.value ? "error" : interaction.value)));
    const isStaticPreview = computed(() => (Boolean(previewState.value)));
    const showPreviewCaret = computed(() => (isStaticPreview.value && (visualState.value === "focus" || visualState.value === "focus-hover")));
    const showPreviewSelection = computed(() => (isStaticPreview.value && (visualState.value === "selection" || visualState.value === "selection-hover")));
    const showClear = computed(() => (clearable.value && value.value.length > 0 && !isError.value && !isDisabled.value && (visualState.value === "hover" || visualState.value === "focus-hover" || visualState.value === "selection-hover")));
    const nodeId = computed(() => (getInputVariantNode(visualState.value, value.value.length > 0)));
    return () => { return (<label class={`spec-input${isError.value ? " spec-input--error" : ""}${required.value ? " spec-input--required" : ""}${isDisabled.value ? " spec-input--disabled" : ""}${previewState.value ? ` spec-input--preview-${previewState.value}` : ""}${className.value ? ` ${className.value}` : ""}`} data-figma-node={inputNodeId.value ?? nodeId.value} data-figma-variant={`${visualState.value}-${value.value.length > 0 ? "filled" : "empty"}`} onMouseenter={() => !previewState.value && !isDisabled.value && setInteraction(current => current === "focus" ? "focus-hover" : current === "selection" ? "selection-hover" : "hover")} onMouseleave={() => !previewState.value && !isDisabled.value && setInteraction(current => current === "focus-hover" ? "focus" : current === "selection-hover" ? "selection" : current === "hover" ? "default" : current)}>
      {required.value && <span class="spec-input__required" aria-hidden="true">*</span>}
      {isStaticPreview.value ? (<span class={`spec-input__content${value.value.length === 0 ? " is-placeholder" : ""}`} aria-hidden="true">
          {showPreviewCaret.value && value.value.length === 0 && <span class="spec-input__caret">|</span>}
          {showPreviewSelection.value ? <span class="spec-input__selection">{value.value}</span> : value.value || placeholder.value}
          {showPreviewCaret.value && value.value.length > 0 && <span class="spec-input__caret">|</span>}
        </span>) : (<input type={type.value} {...props.numberAttrs} placeholder={placeholder.value} aria-label={placeholder.value} disabled={isDisabled.value} maxlength={maxLength.value} inputmode={inputMode.value} value={value.value} onInput={event => setValue((event.target as HTMLInputElement).value)} onFocus={() => setInteraction("focus")} onBlur={event => { setInteraction("default"); onInputBlur.value?.(event); }} onKeydown={onInputKeyDown.value} onSelect={event => { const input=event.target as HTMLInputElement; if(input.selectionStart!==null && input.selectionEnd!==null && input.selectionEnd>input.selectionStart) { setInteraction("selection"); onInputSelect.value?.(event); } }}/>)}
      {showCount.value && <span class="spec-input__count">{value.value.length}/{maxLength.value}</span>}
      {showClear.value && <span class="spec-input__actions"><button type="button" class="spec-input__clear" aria-label="清除输入" onMousedown={event => event.preventDefault()} onClick={event => { event.preventDefault(); event.stopPropagation(); if (!previewState.value) setValue(""); }}><img class="spec-input__clear-default" src="/figma-assets/input-clear-default.svg" alt=""/><img class="spec-input__clear-hover" src="/figma-assets/input-clear-hover.svg" alt=""/></button></span>}
      {isError.value && <span class="spec-input__error">错误提示</span>}
    </label>); };
}, { name: "SpecInput", props: { "type": null, "placeholder": null, "error": { type: Boolean, default: undefined }, "required": { type: Boolean, default: undefined }, "showCount": { type: Boolean, default: undefined }, "disabled": { type: Boolean, default: undefined }, "maxLength": null, "initialValue": null, "value": null, "onChange": null, "clearable": { type: Boolean, default: undefined }, "onBlur": null, "onKeydown": null, "onSelect": null, "inputMode": null, "numberAttrs": Object, "nodeId": null, "className": null, "previewState": null } });
const defaultOptions = ['下拉列表项', '下拉列表项', '下拉列表项'];
export const SpecSelect = defineComponent((props: {
    open?: boolean;
    disabled?: boolean;
    initialSelected?: number | null;
    selectedIndex?: number | null;
    ariaLabel?: string;
    placeholder?: string;
    disabledOptions?: Record<number, string>;
    options?: string[];
    onChange?: (index: number) => void;
    nodeId?: string;
    className?: string;
    clearable?: boolean;
    showOptionIcon?: boolean;
    previewState?: SelectVariantState;
}, { slots }) => {
    const open = computed(() => (props.open) === undefined ? false : (props.open));
    const disabled = computed(() => (props.disabled) === undefined ? false : (props.disabled));
    const initialSelected = computed(() => (props.initialSelected) === undefined ? null : (props.initialSelected));
    const options = computed(() => (props.options) === undefined ? defaultOptions : (props.options));
    const onChange = computed(() => props.onChange);
    const nodeId = computed(() => props.nodeId);
    const className = computed(() => (props.className) === undefined ? "" : (props.className));
    const clearable = computed(() => (props.clearable) === undefined ? true : (props.clearable));
    const showOptionIcon = computed(() => (props.showOptionIcon) === undefined ? true : (props.showOptionIcon));
    const previewState = computed(() => props.previewState);
    const isOpen = ref(open.value);
    const setIsOpen = (next: typeof isOpen.value | ((current: typeof isOpen.value) => typeof isOpen.value)) => { isOpen.value = typeof next === "function" ? next(isOpen.value) : next; };
    const localSelection = ref<number | null>(initialSelected.value);
    const selected = computed(() => props.selectedIndex === undefined ? localSelection.value : props.selectedIndex);
    const setSelected = (index: number | null) => { localSelection.value = index; };
    const root = ref<HTMLDivElement>();
    const menu = ref<HTMLDivElement>();
    const listId = useId();
    const opensAbove = ref(false);
    const unavailable = (index: number) => props.disabledOptions?.[index] !== undefined;
    const count = computed(() => options.value.length > 7 ? "7+" as const : Math.max(1, options.value.length) as 1|2|3|4|5|6|7);
    const highlighted = ref<number | null>(null);
    const setHighlighted = (next: typeof highlighted.value | ((current: typeof highlighted.value) => typeof highlighted.value)) => { highlighted.value = typeof next === "function" ? next(highlighted.value) : next; };
    const hoveredOption = ref<number | null>(null);
    watch(isOpen, (visible, _, cleanup) => {
        if (!visible) {
            setHighlighted(null);
            hoveredOption.value = null;
            opensAbove.value = false;
            return;
        }
        const host = root.value;
        if (!host || !menu.value || previewState.value) return;
        const closeOutside = (event: PointerEvent) => {
            if (!host.contains(event.target as Node)) setIsOpen(false);
        };
        document.addEventListener("pointerdown", closeOutside, true);
        cleanup(() => document.removeEventListener("pointerdown", closeOutside, true));
        // Anchor the menu inside a scrollable inspector when the trigger is near its edge.
        const rect = host.getBoundingClientRect();
        let parent = host.parentElement;
        while (parent && !/auto|scroll/.test(getComputedStyle(parent).overflowY)) parent = parent.parentElement;
        const bounds = parent?.getBoundingClientRect();
        const below = Math.min(window.innerHeight, bounds?.bottom ?? window.innerHeight) - rect.bottom;
        const above = rect.top - Math.max(0, bounds?.top ?? 0);
        opensAbove.value = below < menu.value.offsetHeight + suKeTokens.spacing[8] && above > below;
    }, {flush:"post"});
    const moveHighlight = (delta: 1 | -1) => {
        let index = (highlighted.value ?? selected.value ?? (delta > 0 ? -1 : options.value.length)) + delta;
        while (index >= 0 && index < options.value.length && unavailable(index)) index += delta;
        if (index >= 0 && index < options.value.length) setHighlighted(index);
    };
    const isTriggerHovered = ref(false);
    const setIsTriggerHovered = (next: typeof isTriggerHovered.value | ((current: typeof isTriggerHovered.value) => typeof isTriggerHovered.value)) => { isTriggerHovered.value = typeof next === "function" ? next(isTriggerHovered.value) : next; };
    const isDisabled = computed(() => (disabled.value || previewState.value === "disabled"));
    const visualState = computed(() => (previewState.value ?? (isDisabled.value ? "disabled" : isOpen.value ? "selected" : isTriggerHovered.value ? "hover" : "default")));
    const selectOption = (index: number) => {
        if (previewState.value || unavailable(index))
            return;
        setSelected(index);
        setHighlighted(null);
        setIsOpen(false);
        onChange.value?.(index);
    };
    const showClear = computed(() => (clearable.value && selected.value !== null && (previewState.value === "hover" || previewState.value === "hover-selected" || (!previewState.value && isTriggerHovered.value)) && !isOpen.value));
    const triggerNodeId = computed(() => (getSelectVariantNode(visualState.value, selected.value !== null)));
    const triggerIcon = computed(() => (previewState.value === "selected" || previewState.value === "hover-selected" || isOpen.value ? "/figma-assets/select-up.svg" : selected.value !== null ? "/figma-assets/select-down-selected.svg" : "/figma-assets/select-down-filled.svg"));
    return () => { return (<div ref={root} class={`spec-select-wrap${className.value ? ` ${className.value}` : ""}`}
      onFocusout={event => {
        if (!previewState.value && !root.value?.contains(event.relatedTarget as Node | null)) setIsOpen(false);
      }}>
      <button type="button" role={props.ariaLabel ? "combobox" : undefined} aria-label={props.ariaLabel}
        aria-controls={isOpen.value ? listId : undefined}
        aria-activedescendant={isOpen.value && highlighted.value != null ? listId + "-" + highlighted.value : undefined}
        class={`spec-select-trigger${isOpen.value ? " is-open" : ""}${selected.value === null ? " is-placeholder" : ""}${previewState.value ? ` is-preview-${previewState.value}` : ""}`} data-figma-node={nodeId.value ?? triggerNodeId.value} data-figma-variant={`${visualState.value}-${selected.value === null ? "empty" : "selected"}`} disabled={isDisabled.value} onMouseenter={() => !previewState.value && setIsTriggerHovered(true)} onMouseleave={() => !previewState.value && setIsTriggerHovered(false)} onClick={() => !previewState.value && setIsOpen(value => !value)} onKeydown={event => {
        if (previewState.value)
            return;
        if (event.key === "Escape" && isOpen.value) {
            event.preventDefault();
            setIsOpen(false);
        }
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setIsOpen(true);
            moveHighlight(event.key === "ArrowDown" ? 1 : -1);
        }
        if (event.key === "Enter" && isOpen.value && highlighted.value !== null) {
            event.preventDefault();
            selectOption(highlighted.value);
        }
    }} aria-expanded={isOpen.value} aria-haspopup="listbox">
        {selected.value != null && slots.icon?.({ index: selected.value })}
        <span class="spec-option-text">{selected.value === null ? (props.placeholder ?? "请选择") : options.value[selected.value] ?? "已选择"}</span>
        <span class="spec-select-trigger__actions">
          {showClear.value && <span class="spec-select-clear" role="button" tabindex={0} aria-label="清除选择" onClick={event => { event.stopPropagation(); if (!previewState.value) {
        setSelected(null);
        setHighlighted(null);
    } }} onKeydown={event => { if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        event.stopPropagation();
        if (!previewState.value) {
            setSelected(null);
            setHighlighted(null);
        }
    } }}><img src="/figma-assets/select-clear.svg" alt=""/></span>}
          <img class="spec-select-trigger__icon" src={triggerIcon.value} alt=""/>
        </span>
      </button>
      {isOpen.value && !previewState.value && (<div ref={menu} id={listId} class={["spec-select-menu", { "is-above": opensAbove.value }]} role="listbox" aria-label={props.ariaLabel ?? "下拉选择"}
          data-figma-node={getDropdownListVariantNode({ count: count.value })} data-figma-variant={`${count.value}-false-false-false-false`}>
          {options.value.map((option, index) => {
            const active = hoveredOption.value === index || highlighted.value === index;
            const state = selected.value === index ? active ? "hover-selected" : "selected" : active ? "hover" : "default";
            return (<button type="button" role="option" id={listId + "-" + index} disabled={unavailable(index)}
              onMousedown={event=>event.preventDefault()} tabindex={-1}
              aria-selected={selected.value === index} class={`spec-select-option${selected.value === index ? " is-selected" : ""}${active ? " is-highlighted" : ""}`} data-figma-node={getDropdownItemVariantNode(state)} data-figma-variant={state} key={`${option}-${index}`} onMouseenter={() => { hoveredOption.value = index; setHighlighted(null); }} onMouseleave={() => { hoveredOption.value = null; }} onClick={() => {
        selectOption(index);
    }}>
              <span class="spec-option-content">
                {slots.icon ? slots.icon({index}) : showOptionIcon.value && <span class="spec-option-icon" aria-hidden="true"/>}
                <span class="spec-option-text">{option}</span>
                {unavailable(index) && <small>{props.disabledOptions?.[index]}</small>}
                {selected.value === index && <img class="spec-option-check" src="/figma-assets/dropdown-check.svg" alt=""/>}
              </span>
            </button>);
          })}
        </div>)}
    </div>); };
}, { name: "SpecSelect", props: { "open": { type: Boolean, default: undefined }, "disabled": { type: Boolean, default: undefined }, "initialSelected": null, "selectedIndex": null, "ariaLabel": String, "placeholder": String, "disabledOptions": Object, "options": null, "onChange": null, "nodeId": null, "className": null, "clearable": { type: Boolean, default: undefined }, "showOptionIcon": { type: Boolean, default: undefined }, "previewState": null } });
type SpecCheckboxState = 'default' | 'hover' | 'disabled';
export const SpecCheckbox = defineComponent((props: {
    checked?: boolean;
    indeterminate?: boolean;
    disabled?: boolean;
    state?: SpecCheckboxState;
    interactive?: boolean;
}, { slots }) => {
    const checked = computed(() => (props.checked) === undefined ? false : (props.checked));
    const indeterminate = computed(() => (props.indeterminate) === undefined ? false : (props.indeterminate));
    const disabled = computed(() => (props.disabled) === undefined ? false : (props.disabled));
    const state = computed(() => props.state);
    const interactive = computed(() => (props.interactive) === undefined ? true : (props.interactive));
    const isChecked = ref(checked.value);
    const setIsChecked = (next: typeof isChecked.value | ((current: typeof isChecked.value) => typeof isChecked.value)) => { isChecked.value = typeof next === "function" ? next(isChecked.value) : next; };
    const isHovered = ref(false);
    const setIsHovered = (next: typeof isHovered.value | ((current: typeof isHovered.value) => typeof isHovered.value)) => { isHovered.value = typeof next === "function" ? next(isHovered.value) : next; };
    watch(() => [checked.value], (_next, _previous, onCleanup) => { const cleanup = (() => {
        setIsChecked(checked.value);
    })(); if (typeof cleanup === "function")
        onCleanup(cleanup); }, { immediate: true });
    const visualState = computed(() => (state.value ?? (disabled.value ? "disabled" : isHovered.value ? "hover" : "default")));
    const isDisabled = computed(() => (disabled.value || visualState.value === "disabled"));
    const visualKind = computed(() => (indeterminate.value ? "indeterminate" : isChecked.value ? "checked" : "unchecked"));
    const checkedAsset = computed(() => (visualState.value === "hover" ? "/figma-assets/checkbox-checked-hover.svg" : visualState.value === "disabled" ? "/figma-assets/checkbox-checked-disabled.svg" : "/figma-assets/checkbox-checked.svg"));
    const nodeId = computed(() => (getCheckboxVariantNode(visualState.value, visualKind.value === "checked", visualKind.value === "indeterminate")));
    return () => { return (<span class={`spec-checkbox spec-checkbox--${visualState.value}${!interactive.value ? " spec-checkbox--static" : ""}${indeterminate.value ? " is-indeterminate" : ""}${isChecked.value && !indeterminate.value ? " is-checked" : ""}`} data-figma-node={nodeId.value} data-figma-variant={`${visualState.value}-${visualKind.value}`} onMouseenter={() => interactive.value && !state.value && !disabled.value && setIsHovered(true)} onMouseleave={() => interactive.value && !state.value && setIsHovered(false)}>
      <input type="checkbox" class="spec-checkbox__input" checked={isChecked.value} disabled={isDisabled.value} tabindex={interactive.value ? undefined : -1} ref={element => {
        if (element)
            (element as HTMLInputElement).indeterminate = indeterminate.value;
    }} autocomplete="off" aria-label="复选框" onChange={event => setIsChecked((event.target as HTMLInputElement).checked)}/>
      <span class="spec-checkbox__box" aria-hidden="true">
        {isChecked.value && !indeterminate.value && <img src={checkedAsset.value} alt=""/>}
        {indeterminate.value && <span class="spec-checkbox__dash"/>}
      </span>
    </span>); };
}, { name: "SpecCheckbox", props: { "checked": { type: Boolean, default: undefined }, "indeterminate": { type: Boolean, default: undefined }, "disabled": { type: Boolean, default: undefined }, "state": null, "interactive": { type: Boolean, default: undefined } } });
export const SpecMessage = defineComponent((props: {
    type: "error" | "success";
}, { slots }) => {
    const type = computed(() => props.type);
    return () => { return (<div class={`spec-message spec-message--${type.value}`} role="status" data-figma-node={figmaVariantMatrix.message.nodes[type.value]}>
      <img class="spec-message__icon" src={type.value === "error" ? scopedAssets['1-13968'].img : scopedAssets['1-13968'].img1} alt=""/>
      <strong>{slots.default?.() ?? (type.value === "error" ? "错误提醒" : "成功提醒")}</strong>
    </div>); };
}, { name: "SpecMessage", props: { "type": null } });
export type SpecTooltipPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'left-center' | 'right-center';
const tooltipPositionNode: Record<SpecTooltipPosition, string> = figmaVariantMatrix.tooltip.nodes;
const tooltipPositionLabel: Record<SpecTooltipPosition, string> = {
    'top-left': '上左文字提示展示文本内容上左文字提示展示文本内容',
    'top-center': '上中文字提示展示文本内容上中文字提示展示文本内容',
    'top-right': '上右文字提示展示文本内容上右文字提示展示文本内容',
    'bottom-left': '下左文字提示展示文本内容下左文字提示展示文本内容',
    'bottom-center': '下中文字提示展示文本内容下中文字提示展示文本内容',
    'bottom-right': '下右文字提示展示文本内容下右文字提示展示文本内容',
    'left-center': '下右文字提示展示文本内容下右文字提示展示文本内容',
    'right-center': '下右文字提示展示文本内容下右文字提示展示文本内容',
};
export const SpecTooltip = defineComponent((props: {
    children?: VNodeChild;
    position?: SpecTooltipPosition;
    triggerLabel?: VNodeChild;
    overflowText?: string;
}, { slots }) => {
    const children = () => slots.default ? slots.default() : props.children ?? props.overflowText;
    const triggerLabel = computed(() => props.triggerLabel === undefined ? '悬停查看提示' : props.triggerLabel);
    const tooltipId = `spec-tooltip-${useId()}`;
    const visible = ref(false);
    const text = ref<HTMLElement>();
    const bubble = ref<HTMLElement>();
    const arrowEl = ref<HTMLElement>();
    const side = ref<SpecTooltipPosition>('top-center');
    const close = () => { visible.value = false; };
    const dismiss = (event: KeyboardEvent) => {
        if (event.key !== 'Escape') return;
        close();
        event.stopPropagation();
    };

    // A clipped label cannot contain its bubble. Position the same asset above the
    // label in the viewport and keep the arrow on target near either screen edge.
    watch(bubble, (panel, _, onCleanup) => {
        const anchor = text.value, tip = arrowEl.value;
        if (!panel || !anchor || !tip) return;
        const padding = suKeTokens.spacing.sm;
        const stop = autoUpdate(anchor, panel, async () => {
            if (anchor.scrollWidth <= anchor.clientWidth || !anchor.matches(':hover')) return close();
            const { x, y, placement, middlewareData } = await computePosition(anchor, panel, {
                strategy: 'fixed', placement: 'top',
                middleware: [
                    offset(suKeTokens.component.tooltipArrowHeight + suKeTokens.spacing.xs),
                    flip({ padding }), shift({ padding }), arrow({ element: tip, padding }),
                ],
            });
            if (panel !== bubble.value) return;
            side.value = placement === 'bottom' ? 'bottom-center' : 'top-center';
            panel.style.left = Math.round(x) + 'px';
            panel.style.top = Math.round(y) + 'px';
            panel.style.visibility = 'visible';
            tip.style.left = Math.round(middlewareData.arrow?.x ?? 0) + 'px';
        });
        document.addEventListener('keydown', dismiss);
        onCleanup(() => {
            stop();
            document.removeEventListener('keydown', dismiss);
        });
    }, { flush: 'post' });

    const renderBubble = (position: SpecTooltipPosition) => (
      <span ref={bubble} id={tooltipId} role="tooltip" data-figma-node={tooltipPositionNode[position]}
        class={['spec-tooltip-bubble', 'spec-tooltip-bubble--' + position, { 'is-floating': props.overflowText !== undefined }]}>
        {children()}<img ref={arrowEl} class="spec-tooltip-arrow" src="/figma-assets/tooltip-arrow.svg" alt=""/>
      </span>
    );
    return () => {
      if (props.overflowText !== undefined) return (
        <span ref={text} class="spec-tooltip-overflow" aria-describedby={visible.value ? tooltipId : undefined}
          onPointerenter={event => {
            const el = event.currentTarget as HTMLElement;
            visible.value = !event.buttons && event.pointerType !== 'touch' && el.scrollWidth > el.clientWidth;
          }}
          onPointerleave={close} onPointerdown={close} onPointercancel={close}>
          {props.overflowText}
          {visible.value && <Teleport to="body">{renderBubble(side.value)}</Teleport>}
        </span>
      );
      return (<div class={['spec-tooltip-wrap', { 'is-open': visible.value }]}>
      <span class="spec-tooltip-anchor">
        <button type="button" class="spec-tooltip-trigger" aria-label={typeof triggerLabel.value === 'string' ? triggerLabel.value : '查看提示'} aria-describedby={visible.value ? tooltipId : undefined} onMouseenter={() => visible.value = true} onMouseleave={close} onFocus={() => visible.value = true} onBlur={close} onKeydown={dismiss}>
          <Info size={suKeTokens.icon[16]} strokeWidth={4} aria-hidden="true"/>
        </button>
        {visible.value && renderBubble(props.position ?? 'top-center')}
      </span>
      {triggerLabel.value != null && <span class="spec-tooltip-label">{triggerLabel.value}</span>}
    </div>); };
}, { name: "SpecTooltip", props: { "children": null, "position": null, "triggerLabel": null, "overflowText": String } });
export const SpecTooltipPreview = defineComponent((props: {
    position: SpecTooltipPosition;
}, { slots }) => {
    const position = computed(() => props.position);
    const isTop = computed(() => (position.value.startsWith("top")));
    const isBottom = computed(() => (position.value.startsWith("bottom")));
    const isLeft = computed(() => (position.value === "left-center"));
    const isRight = computed(() => (position.value === "right-center"));
    const message = computed(() => (<div class="spec-tooltip-preview__message" data-name="提示文字"><span>{tooltipPositionLabel[position.value]}</span></div>));
    const arrow = computed(() => (<div class="spec-tooltip-preview__arrow" data-name="小三角"><img src="/figma-assets/tooltip-arrow.svg" alt=""/></div>));
    return () => { return (<div class={`spec-tooltip-preview spec-tooltip-preview--${position.value}`} data-figma-node={tooltipPositionNode[position.value]}>
      {isRight.value && arrow.value}
      {isTop.value && message.value}
      {isTop.value && arrow.value}
      {isLeft.value && message.value}
      {isLeft.value && arrow.value}
      {isBottom.value && arrow.value}
      {isBottom.value && message.value}
      {isRight.value && message.value}
    </div>); };
}, { name: "SpecTooltipPreview", props: { "position": null } });
export const SpecModal = defineComponent((props: { open?: boolean; preview?: boolean; variant?: 'standard' | 'confirm'; onClose?: () => void; onConfirm?: () => void }, { slots }) => {
  watch(() => props.open, (open, _, onCleanup) => {
    if (!open || props.preview) return;
    const listener=(event:KeyboardEvent)=>{if(event.key==='Escape')props.onClose?.();};
    document.addEventListener('keydown',listener);onCleanup(()=>document.removeEventListener('keydown',listener));
  }, {immediate:true});
  return () => {
    if(!props.open && !props.preview)return null;
    const confirm=props.variant==='confirm';
    const content=<section class={['spec-modal',{'spec-modal--confirm':confirm,'spec-modal--preview':props.preview}]} role="dialog" aria-modal={props.preview ? undefined : true} aria-label="弹窗标题" data-figma-node={figmaVariantMatrix.modal.nodes[confirm?'confirm':'standard']} data-figma-variant={confirm?'confirm':'standard'}>
      <header class="spec-modal__header"><h3>{confirm&&<img class="spec-modal__warning" src={scopedAssets['1-14448'].imgFrame201} alt=""/>}弹窗标题</h3><button type="button" class="spec-modal__close" aria-label="关闭" onClick={()=>props.onClose?.()}><img src="/figma-assets/modal-close.svg" alt=""/></button></header>
      <div class="spec-modal__body">{slots.default?.() ?? (confirm ? <p>提示文本</p> : <SpecInput placeholder="请输入" previewState={props.preview?'default':undefined}/>)}</div>
      <footer class="spec-modal__footer"><button type="button" class="spec-modal__cancel" onClick={()=>props.onClose?.()}>取消</button><SpecButton tone="dark" icon={false} state={confirm?'default':'disabled'} onClick={()=>props.onConfirm?.()}>确定</SpecButton></footer>
    </section>;
    return props.preview ? content : <div class="spec-modal-layer" role="presentation"><button type="button" class="spec-modal-backdrop" aria-label="关闭弹窗" onClick={()=>props.onClose?.()}/>{content}</div>;
  };
}, {name:'SpecModal',props:{open:Boolean,preview:Boolean,variant:null,onClose:null,onConfirm:null}});
