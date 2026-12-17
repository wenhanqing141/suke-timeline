import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import {
  Close,
  Delete,
  LoadingFour,
  Down,
  More,
  Setting,
  Up,
  Upload,
} from '@icon-park/react';
import { getBadgeVariantNode, getCalendarCellVariantNode, getCapsuleTabVariantNode, getCapsuleTabsGroupVariantNode, getCheckboxOptionVariantNode, getClearButtonVariantNode, getColorPanelVariantNode, getColorPickerVariantNode, getContentCellVariantNode, getDateMenuVariantNode, getDatePickerVariantNode, getDropdownItemVariantNode, getDropdownListVariantNode, getFormLabelVariantNode, getIconButtonVariantNode, getIconWrapperVariantNode, getInputNumberInputNode, getInputNumberStepperNode, getInputNumberSuffixNode, getInputNumberVariantNode, getMenuItemVariantNode, getOutlineButtonVariantNode, getRadioOptionVariantNode, getRadioVariantNode, getRangeSliderVariantNode, getSearchVariantNode, getScrollbarVariantNode, getSliderVariantNode, getStepperVariantNode, getSwitchVariantNode, getTableVariantNode, getTabVariantNode, getTextButtonVariantNode, getTextTabVariantNode, getTextareaVariantNode, getYearCellVariantNode, type CapsuleTabSize, type CapsuleTabTheme, type CapsuleTabsGroup, type DatePickerVariantState, type RadioVariantState, type SearchVariantState, type SliderVariantState, type SwitchVariantState, type TabVariantState, type TextareaVariantState } from '../figmaVariantMatrix';
import { SpecCheckbox, SpecInput, SpecSelect } from './SpecComponents';
import { suKeTokens } from '../tokens';
import figmaIconSvgs from '../design-system/figmaIconSvgs.json';
import figmaIconWrapperSvgs from '../design-system/figmaIconWrapperSvgs.json';

export function SpecIconWrapper({ children, size = 16, className = '', nodeId }: { children?: ReactNode; size?: number; className?: string; nodeId?: string }) {
  return <span className={`spec-icon-wrap spec-icon-wrap--${size} ${className}`.trim()} data-figma-node={nodeId ?? getIconWrapperVariantNode(size)} style={{ width: size, height: size }}>{children ?? <Setting size={size} strokeWidth={2} />}</span>;
}

export function SpecIconButton({
  icon,
  state = 'default',
  size = 30,
  outlined = false,
  dark = false,
  grayBackground = false,
  theme = false,
  red = false,
  floating = false,
  nodeId,
  className = '',
  ariaLabel,
  onClick,
}: {
  icon?: ReactNode;
  state?: 'default' | 'hover' | 'selected' | 'disabled';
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
}) {
  const fallbackIcon = theme || dark
    ? '/figma-assets/button-dark.svg'
    : red
      ? '/figma-assets/button-red.svg'
      : '/figma-assets/button-light.svg';
  return <button
    type="button"
    className={`spec-icon-button spec-icon-button--${size} spec-icon-button--${state}${outlined ? ' is-outlined' : ''}${dark ? ' is-dark' : ''}${grayBackground ? ' has-gray-bg' : ''}${theme ? ' is-theme' : ''}${red ? ' is-red' : ''}${floating ? ' is-floating' : ''}${className ? ` ${className}` : ''}`}
    data-figma-node={nodeId ?? getIconButtonVariantNode({ state, size, outlined, dark, grayBackground, theme, red, floating })}
    data-figma-variant={`${state}-${size}-${outlined ? 'outlined' : 'plain'}`}
    aria-label={ariaLabel}
    disabled={state === 'disabled'}
    onClick={onClick}
  >
    <SpecIconWrapper size={Math.min(size - 8, 20)}>{icon ?? <span className="spec-icon spec-icon--asset" style={{ WebkitMaskImage: `url(${fallbackIcon})`, maskImage: `url(${fallbackIcon})` }} aria-hidden="true" />}</SpecIconWrapper>
  </button>;
}

export function SpecOutlineButton({ children = '按钮名称', color = 'gray', state = 'default', size = 'large', fill = false, icon = true, nodeId, className = '', onClick }: { children?: ReactNode; color?: 'gray' | 'blue' | 'red'; state?: 'default' | 'hover' | 'selected' | 'disabled'; size?: 'large' | 'small'; fill?: boolean; icon?: boolean; nodeId?: string; className?: string; onClick?: () => void }) {
  return <button type="button" className={`spec-outline-button spec-outline-button--${color} spec-outline-button--${size} spec-outline-button--${state}${fill ? ' is-filled' : ''}${className ? ` ${className}` : ''}`} data-figma-node={nodeId ?? getOutlineButtonVariantNode(color, state, size, fill)} data-figma-variant={`${state}-${color}-${size}-${fill ? 'filled' : 'outline'}`} disabled={state === 'disabled'} onClick={onClick}>{icon && <span className="spec-button__figma-icon" aria-hidden="true" />}{children}</button>;
}

export function SpecTextButton({ children = '文字按钮', color = 'gray', state = 'default', size = 'medium', vertical = false, icon, onClick }: { children?: ReactNode; color?: 'gray' | 'theme' | 'red'; state?: 'default' | 'hover' | 'selected' | 'disabled'; size?: 'large' | 'medium' | 'small'; vertical?: boolean; icon?: ReactNode; onClick?: () => void }) {
  const iconNode = icon ?? <span className="spec-button__figma-icon" aria-hidden="true" />;
  return <button type="button" className={`spec-text-button spec-text-button--${color} spec-text-button--${size}${vertical ? ' is-vertical' : ''} spec-text-button--${state}`} data-figma-node={getTextButtonVariantNode(color, state, size, vertical)} data-figma-variant={`${state}-${color}-${size}-${vertical ? 'vertical' : 'horizontal'}`} disabled={state === 'disabled'} onClick={onClick}>{vertical ? <span className="spec-text-button__icon"><SpecIconWrapper size={20}>{iconNode}</SpecIconWrapper></span> : iconNode}{children}</button>;
}

export function SpecMenuItem({ children = '菜单项', state = 'default', onClick }: { children?: ReactNode; state?: 'default' | 'hover' | 'selected'; onClick?: () => void }) {
  return <button type="button" className={`spec-menu-item spec-menu-item--${state}`} data-figma-node={getMenuItemVariantNode(state)} data-figma-variant={state} onClick={onClick}>
    <span className="spec-menu-item__icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: figmaIconWrapperSvgs.variants['1:13006'] }} />
    <span className="spec-menu-item__label">{children}</span>
  </button>;
}

type SideNavigationGroup = { title: string; items: string[] };

const defaultSideNavigationGroups: SideNavigationGroup[] = [
  { title: '分类1', items: ['菜单项', '菜单项'] },
  { title: '分类2', items: ['菜单项', '菜单项'] },
  { title: '分类3', items: ['菜单项', '菜单项', '菜单项', '菜单项'] },
];

export function SpecSideNavigationMenu({
  groups = defaultSideNavigationGroups,
  selectedGroup = 0,
  selectedItem = 0,
  onSelect,
}: {
  groups?: SideNavigationGroup[];
  selectedGroup?: number;
  selectedItem?: number;
  onSelect?: (groupIndex: number, itemIndex: number) => void;
}) {
  const [selection, setSelection] = useState({ groupIndex: selectedGroup, itemIndex: selectedItem });

  useEffect(() => {
    setSelection({ groupIndex: selectedGroup, itemIndex: selectedItem });
  }, [selectedGroup, selectedItem]);

  const handleSelect = (groupIndex: number, itemIndex: number) => {
    setSelection({ groupIndex, itemIndex });
    onSelect?.(groupIndex, itemIndex);
  };

  return <nav className="spec-side-navigation" data-figma-node="961:5261" aria-label="侧边导航菜单">
    {groups.map((group, groupIndex) => <section className="spec-side-navigation__group" key={`${group.title}-${groupIndex}`}>
      <div className="spec-side-navigation__title">{group.title}</div>
      {group.items.map((item, itemIndex) => <SpecMenuItem
        key={`${item}-${itemIndex}`}
        state={groupIndex === selection.groupIndex && itemIndex === selection.itemIndex ? 'selected' : 'default'}
        onClick={() => handleSelect(groupIndex, itemIndex)}
      >{item}</SpecMenuItem>)}
    </section>)}
  </nav>;
}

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
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, index) => index + 1);
  if (current <= 4) return [1, 2, 3, 4, 5, -1, pageCount];
  if (current >= pageCount - 3) return [1, -1, pageCount - 4, pageCount - 3, pageCount - 2, pageCount - 1, pageCount];
  return [1, -1, current - 1, current, current + 1, -1, pageCount];
}

export function SpecPagination({ current, total = 100, pageSize = 20, pageSizeOptions = [10, 20, 50], pageCount: pageCountOverride, onChange, onPageSizeChange }: SpecPaginationProps) {
  const isCurrentControlled = current !== undefined;
  const [internalCurrent, setInternalCurrent] = useState(current ?? 1);
  const [selectedPageSize, setSelectedPageSize] = useState(pageSize);
  const pageCount = Math.max(1, pageCountOverride ?? Math.ceil(total / selectedPageSize));
  const activeCurrent = isCurrentControlled ? current : internalCurrent;
  const safeCurrent = Math.min(Math.max(activeCurrent, 1), pageCount);
  const [jumpValue, setJumpValue] = useState(String(safeCurrent));

  useEffect(() => {
    if (isCurrentControlled && current !== undefined) setInternalCurrent(current);
  }, [current, isCurrentControlled]);
  useEffect(() => setSelectedPageSize(pageSize), [pageSize]);
  useEffect(() => setJumpValue(String(safeCurrent)), [safeCurrent]);

  const goToPage = (page: number) => {
    const nextPage = Math.min(Math.max(page, 1), pageCount);
    if (!isCurrentControlled) setInternalCurrent(nextPage);
    onChange?.(nextPage);
  };
  const commitJump = () => {
    const page = Number.parseInt(jumpValue, 10);
    if (Number.isFinite(page)) goToPage(page);
    else setJumpValue(String(safeCurrent));
  };

  return <nav className="spec-pagination" aria-label="分页器" data-figma-node="1:14144">
    <span className="spec-pagination__total" data-figma-node="1:14145">共 {total} 条</span>
    <div className="spec-pagination__pages" data-figma-node="1:14146">
      <SpecIconButton
        size={36}
        state={safeCurrent <= 1 ? 'disabled' : 'default'}
        className="spec-pagination__arrow"
        nodeId="1:14147"
        ariaLabel="上一页"
        icon={<span className="spec-pagination__icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: paginationPrevIcon }} />}
        onClick={() => goToPage(safeCurrent - 1)}
      />
      {getPaginationPages(safeCurrent, pageCount).map((page, index) => {
        const nodeId = page === safeCurrent ? '1:14148' : page === 2 ? '1:14149' : page === 3 ? '1:14150' : page === 4 ? '1:14151' : page === 5 ? '1:14152' : page === -1 ? '1:14153' : page === pageCount ? '1:14154' : '1:14149';
        return page === -1
          ? <SpecOutlineButton key={`ellipsis-${index}`} color="gray" size="large" icon={false} className="spec-pagination__page spec-pagination__ellipsis" nodeId={nodeId}>···</SpecOutlineButton>
          : <SpecOutlineButton key={page} color="gray" size="large" icon={false} state={page === safeCurrent ? 'selected' : 'default'} fill={page === safeCurrent} className="spec-pagination__page" nodeId={nodeId} onClick={() => goToPage(page)}>{page}</SpecOutlineButton>;
      })}
      <SpecIconButton
        size={36}
        state={safeCurrent >= pageCount ? 'disabled' : 'default'}
        className="spec-pagination__arrow"
        nodeId="1:14155"
        ariaLabel="下一页"
        icon={<span className="spec-pagination__icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: paginationNextIcon }} />}
        onClick={() => goToPage(safeCurrent + 1)}
      />
      <SpecSelect
        className="spec-pagination__size"
        nodeId="1:14156"
        clearable={false}
        showOptionIcon={false}
        options={pageSizeOptions.map((option) => `${option} 条/页`)}
        initialSelected={Math.max(0, pageSizeOptions.indexOf(selectedPageSize))}
        onChange={(index) => {
          const nextPageSize = pageSizeOptions[index];
          if (nextPageSize === undefined) return;
          setSelectedPageSize(nextPageSize);
          onPageSizeChange?.(nextPageSize);
        }}
      />
    </div>
    <div className="spec-pagination__jump" data-figma-node="1:14157">
      <span data-figma-node="1:14158">前往</span>
      <SpecInput
        placeholder="跳转页码"
        inputMode="numeric"
        value={jumpValue}
        clearable={false}
        className="spec-pagination__jump-input"
        nodeId="1:14159"
        onChange={(value) => setJumpValue(value.replace(/[^0-9]/g, ''))}
        onBlur={commitJump}
        onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); commitJump(); } }}
      />
      <span data-figma-node="1:14160">页</span>
    </div>
  </nav>;
}

export function SpecSearchInput({ placeholder = '请输入', disabled = false, initialValue = '', previewState }: { placeholder?: string; disabled?: boolean; initialValue?: string; previewState?: SearchVariantState }) {
  const [value, setValue] = useState(initialValue);
  const interactionState = previewState ?? (disabled ? 'disabled' : 'default');
  const isDisabled = disabled || previewState === 'disabled';
  const isFilled = value.length > 0;
  const isStaticPreview = Boolean(previewState);
  const showPreviewCaret = isStaticPreview && interactionState === 'selected';
  const showPreviewSelection = isStaticPreview && interactionState === 'selection-text';
  const nodeId = getSearchVariantNode(interactionState, isFilled);
  return <label className={`spec-search-input${isDisabled ? ' is-disabled' : ''}${previewState ? ` spec-search-input--preview-${previewState}` : ''}`} data-figma-node={nodeId} data-figma-variant={`${interactionState}-${isFilled ? 'filled' : 'empty'}`}>
    {isStaticPreview ? <span className={`spec-search-input__content${!isFilled ? ' is-placeholder' : ''}`} aria-hidden="true">
      {showPreviewCaret && <span className="spec-search-input__caret">|</span>}
      {showPreviewSelection ? <span className="spec-search-input__selection">{value}</span> : value || placeholder}
    </span> : <input aria-label={placeholder} value={value} disabled={isDisabled} placeholder={placeholder} onChange={(event) => setValue(event.target.value)} />}
    {isFilled && !isDisabled && <button type="button" className="spec-search-input__clear" tabIndex={isStaticPreview ? -1 : undefined} aria-label="清除搜索" onClick={() => { if (!isStaticPreview) setValue(''); }}><img className="spec-search-input__clear-default" src="/figma-assets/input-clear-default.svg" alt="" /><img className="spec-search-input__clear-hover" src="/figma-assets/input-clear-hover.svg" alt="" /></button>}
    <img className="spec-search-input__icon" src="/figma-assets/input-search.svg" alt="" />
  </label>;
}

export function SpecClearButton({ state = 'default', onClick }: { state?: 'default' | 'hover'; onClick?: () => void }) {
  return <button type="button" className={`spec-clear-button spec-clear-button--${state}`} data-figma-node={getClearButtonVariantNode(state)} data-figma-variant={state} aria-label="清除" onClick={onClick}><Close size={14} strokeWidth={2} /></button>;
}

export function SpecTextarea({ placeholder = '请输入', error = false, disabled = false, maxLength = 500, initialValue = '', previewState }: { placeholder?: string; error?: boolean; disabled?: boolean; maxLength?: number; initialValue?: string; previewState?: TextareaVariantState }) {
  const [value, setValue] = useState(initialValue);
  const visualState = previewState ?? (disabled ? 'disabled' : error ? 'error' : 'default');
  const isDisabled = disabled || visualState === 'disabled';
  const isStaticPreview = Boolean(previewState);
  const showPreviewCaret = isStaticPreview && (visualState === 'focus' || visualState === 'focus-hover');
  const showPreviewSelection = isStaticPreview && (visualState === 'selection' || visualState === 'selection-hover');
  const nodeId = getTextareaVariantNode(visualState, value.length > 0);
  return <label className={`spec-textarea${visualState === 'error' ? ' is-error' : ''}${isDisabled ? ' is-disabled' : ''}${previewState ? ` spec-textarea--preview-${previewState}` : ''}`} data-figma-node={nodeId} data-figma-variant={`${visualState}-${value.length > 0 ? 'filled' : 'empty'}`}>
    {isStaticPreview ? <span className={`spec-textarea__content${!value.length ? ' is-placeholder' : ''}`} aria-hidden="true">
      {showPreviewCaret && value.length === 0 && <span className="spec-textarea__caret">|</span>}
      {showPreviewSelection ? <span className="spec-textarea__selection">{value}</span> : value || placeholder}
      {showPreviewCaret && value.length > 0 && <span className="spec-textarea__caret">|</span>}
    </span> : <textarea maxLength={maxLength} value={value} disabled={isDisabled} placeholder={placeholder} onChange={(event) => setValue(event.target.value)} />}
    {visualState === 'error' && <span className="spec-textarea__error">错误提示</span>}
    <small>{isStaticPreview ? `0/${maxLength}` : `${value.length}/${maxLength}`}</small>
  </label>;
}

type SpecInputNumberState = 'default' | 'hover' | 'focus' | 'focus-hover' | 'selection' | 'selection-hover' | 'disabled';

export function SpecInputNumber({ value: initial = 888, disabled = false, suffix = true, previewState }: { value?: number | null; disabled?: boolean; suffix?: boolean; previewState?: SpecInputNumberState }) {
  const [value, setValue] = useState<number | ''>(initial ?? '');
  const [interaction, setInteraction] = useState<SpecInputNumberState>('default');
  const isDisabled = disabled || previewState === 'disabled';
  const visualState = previewState ?? (isDisabled ? 'disabled' : interaction);
  const filled = value !== '';
  const showStepper = !isDisabled && (visualState === 'hover' || visualState === 'focus-hover' || visualState === 'selection-hover');
  return <div className={`spec-input-number${isDisabled ? ' is-disabled' : ''}${showStepper ? ' has-stepper' : ''}${visualState !== 'default' ? ` spec-input-number--state-${visualState}` : ''}${previewState ? ` spec-input-number--preview-${previewState}` : ''}`} data-figma-node={getInputNumberVariantNode(visualState, filled)} data-figma-variant={`${visualState}-${filled ? 'filled' : 'empty'}-${suffix ? 'suffix' : 'plain'}`} onMouseEnter={() => !previewState && !isDisabled && setInteraction((current) => current === 'focus' ? 'focus-hover' : current === 'selection' ? 'selection-hover' : 'hover')} onMouseLeave={() => !previewState && !isDisabled && setInteraction((current) => current === 'focus-hover' ? 'focus' : current === 'selection-hover' ? 'selection' : current === 'hover' ? 'default' : current)} onFocus={() => !previewState && !isDisabled && setInteraction((current) => current === 'hover' ? 'focus-hover' : current === 'selection' ? 'selection-hover' : 'focus')} onBlur={() => !previewState && !isDisabled && setInteraction((current) => current === 'focus-hover' || current === 'selection-hover' ? 'hover' : 'default')}>
    <SpecInput
      type="number"
      placeholder="请输入"
      value={filled ? String(value) : ''}
      disabled={isDisabled}
      clearable={false}
      className="spec-input-number__input"
      nodeId={getInputNumberInputNode(visualState, filled)}
      previewState={previewState}
      onChange={(nextValue) => setValue(nextValue === '' ? '' : Number(nextValue))}
      onSelect={() => setInteraction((current) => current === 'hover' ? 'selection-hover' : 'selection')}
    />
    <div className="spec-input-number__actions">
      {showStepper && <div className="spec-input-number__stepper">
        <SpecStepperButton direction="up" state="default" nodeId={getInputNumberStepperNode(visualState as 'hover' | 'focus-hover' | 'selection-hover', 'up', filled)} onClick={() => setValue((current) => typeof current === 'number' ? current + 1 : 1)} />
        <SpecStepperButton direction="down" state="default" nodeId={getInputNumberStepperNode(visualState as 'hover' | 'focus-hover' | 'selection-hover', 'down', filled)} onClick={() => setValue((current) => typeof current === 'number' ? current - 1 : 0)} />
      </div>}
      {suffix && <span className="spec-input-number__suffix" data-figma-node={getInputNumberSuffixNode(visualState, filled)}>倍</span>}
    </div>
  </div>;
}

type RadioControlProps = {
  checked: boolean;
  disabled: boolean;
  visualState: RadioVariantState;
  onChange: () => void;
};

function RadioControl({ checked, disabled, visualState, onChange }: RadioControlProps) {
  const checkedAsset = visualState === 'disabled' ? '/figma-assets/radio-checked-disabled.svg' : '/figma-assets/radio-checked.svg';
  return <span className="spec-radio__control">
    <input type="radio" checked={checked} disabled={disabled} aria-label="单选项" onChange={() => undefined} onClick={onChange} />
    <span className="spec-radio__dot">{checked && <img src={checkedAsset} alt="" />}</span>
  </span>;
}

function resolveRadioState(state: RadioVariantState | undefined, disabled: boolean, hovered: boolean, checked: boolean): RadioVariantState {
  const requested = state ?? (disabled ? 'disabled' : hovered ? 'hover' : 'default');
  // The Figma component set has no checked-hover variant. Resolve that combination
  // to the checked default asset instead of inventing a visual state.
  return requested === 'hover' && checked ? 'default' : requested;
}

export function SpecRadio({ checked = false, disabled = false, label, state, interactive = true, allowUncheck = false, onChange }: { checked?: boolean; disabled?: boolean; label?: ReactNode; state?: RadioVariantState; interactive?: boolean; allowUncheck?: boolean; onChange?: (checked: boolean) => void }) {
  const [isChecked, setIsChecked] = useState(checked);
  const [isHovered, setIsHovered] = useState(false);
  useEffect(() => setIsChecked(checked), [checked]);
  const visualState = resolveRadioState(state, disabled, interactive && isHovered, isChecked);
  const isDisabled = disabled || visualState === 'disabled';
  const isStatic = !interactive || Boolean(state);
  const nodeId = getRadioVariantNode(visualState, isChecked);
  const handleChange = () => {
    if (isStatic || isDisabled) return;
    const nextChecked = allowUncheck ? !isChecked : true;
    setIsChecked(nextChecked);
    onChange?.(nextChecked);
  };
  return <label className={`spec-radio spec-radio--${visualState}${isChecked ? ' is-checked' : ''}${isDisabled ? ' is-disabled' : ''}${isStatic ? ' is-static' : ''}`} data-figma-node={nodeId} data-figma-variant={`${visualState}-${isChecked ? 'checked' : 'unchecked'}`} onMouseEnter={() => interactive && !state && !isDisabled && setIsHovered(true)} onMouseLeave={() => interactive && !state && setIsHovered(false)}>
    <RadioControl checked={isChecked} disabled={isDisabled} visualState={visualState} onChange={handleChange} />
    {label !== undefined && <span className="spec-radio__label">{label}</span>}
  </label>;
}

export function SpecRadioOption({ checked = false, disabled = false, label = '单选项', state, interactive = false, allowUncheck = false, info = false, onChange }: { checked?: boolean; disabled?: boolean; label?: ReactNode; state?: RadioVariantState; interactive?: boolean; allowUncheck?: boolean; info?: boolean; onChange?: (checked: boolean) => void }) {
  const [isChecked, setIsChecked] = useState(checked);
  const [isHovered, setIsHovered] = useState(false);
  useEffect(() => setIsChecked(checked), [checked]);
  const visualState = resolveRadioState(state, disabled, interactive && isHovered, isChecked);
  const isDisabled = disabled || visualState === 'disabled';
  const isStatic = !interactive || Boolean(state);
  const nodeId = getRadioOptionVariantNode(visualState, isChecked);
  const infoNode = visualState === 'hover' ? '1:13855' : '1:13851';
  const handleChange = () => {
    if (isStatic || isDisabled) return;
    const nextChecked = allowUncheck ? !isChecked : true;
    setIsChecked(nextChecked);
    onChange?.(nextChecked);
  };
  const infoIcon = info && <span className="spec-radio-option__info" data-figma-node={infoNode} aria-hidden="true" dangerouslySetInnerHTML={{ __html: figmaIconSvgs.icons.info.svg }} />;
  return <label className={`spec-choice-option spec-radio-option spec-radio-option--${visualState}${isChecked ? ' is-checked' : ''}${isDisabled ? ' is-disabled' : ''}${isStatic ? ' is-static' : ''}`} data-figma-node={nodeId} data-figma-variant={`${visualState}-${isChecked ? 'checked' : 'unchecked'}`} onMouseEnter={() => interactive && !state && !isDisabled && setIsHovered(true)} onMouseLeave={() => interactive && !state && setIsHovered(false)}>
    <RadioControl checked={isChecked} disabled={isDisabled} visualState={visualState} onChange={handleChange} />
    {visualState === 'hover' ? <><span className="spec-radio-option__text">{label}</span>{infoIcon}</> : <span className="spec-radio-option__group"><span className="spec-radio-option__text">{label}</span>{infoIcon}</span>}
  </label>;
}

export function SpecCheckboxOption({ checked = false, indeterminate = false, disabled = false, label = '复选项', state, interactive = false }: { checked?: boolean; indeterminate?: boolean; disabled?: boolean; label?: ReactNode; state?: 'default' | 'hover' | 'disabled'; interactive?: boolean }) {
  const [isHovered, setIsHovered] = useState(false);
  const visualState = state ?? (disabled ? 'disabled' : isHovered ? 'hover' : 'default');
  return <div className="spec-choice-option" data-figma-node={getCheckboxOptionVariantNode(visualState, checked, indeterminate)} data-figma-variant={`${visualState}-${indeterminate ? 'indeterminate' : checked ? 'checked' : 'unchecked'}`} onMouseEnter={() => interactive && !state && !disabled && setIsHovered(true)} onMouseLeave={() => interactive && !state && setIsHovered(false)}><SpecCheckbox checked={checked} indeterminate={indeterminate} disabled={disabled} state={visualState} interactive={false} /><span>{label}</span></div>;
}

type CalendarCellState = 'default' | 'hover' | 'range-start' | 'in-range' | 'range-end' | 'extra' | 'disabled';

export function SpecCalendarCell({ value = 1, state = 'default' }: { value?: number | string; state?: CalendarCellState }) {
  return <span className={`spec-calendar-cell spec-calendar-cell--${state}`} data-figma-node={getCalendarCellVariantNode(state)} data-figma-variant={state}><span>{value}</span></span>;
}

export function SpecYearCell({ value = 2020, state = 'default', muted = false }: { value?: ReactNode; state?: 'default' | 'hover' | 'selected' | 'disabled'; muted?: boolean }) {
  return <span className={`spec-year-cell spec-year-cell--${state}${muted ? ' is-muted' : ''}`} data-figma-node={getYearCellVariantNode(state)} data-figma-variant={state}><span>{value}</span></span>;
}

export function SpecRangeSlider({ value = 48, vertical = false, disabled = false, onChange }: { value?: number; vertical?: boolean; disabled?: boolean; onChange?: (value: number) => void }) {
  const [current, setCurrent] = useState(value);
  const clamped = Math.max(0, Math.min(100, current));
  return <div className={`spec-range-slider${vertical ? ' is-vertical' : ''}${disabled ? ' is-disabled' : ''}`} data-figma-node={getRangeSliderVariantNode(vertical)} data-figma-variant={vertical ? 'vertical' : 'horizontal'}>
    <input aria-label="滑动条" type="range" min="0" max="100" value={clamped} disabled={disabled} onChange={(event) => { const next = Number(event.target.value); setCurrent(next); onChange?.(next); }} />
  </div>;
}

const dateWeekLabels = ['一', '二', '三', '四', '五', '六', '日'];
type DateSelection = { year: number; month: number; day: number };

function dateSelectionTime(value: DateSelection) {
  return new Date(value.year, value.month - 1, value.day).getTime();
}

function formatDateSelection(value: DateSelection) {
  return `${value.year}/${String(value.month).padStart(2, '0')}/${String(value.day).padStart(2, '0')}`;
}

function DateMenuIconButton({ asset, label }: { asset: string; label: string }) {
  const iconShape = asset.includes('year') ? 'double' : 'single';
  return <button type="button" className={`spec-date-menu__icon-button spec-date-menu__icon-button--${iconShape}`} aria-label={label}><img src={asset} alt="" /></button>;
}

function getDateMenuTitleClass(part: string) {
  if (part === '2026 年') return 'spec-date-menu__title-button--year';
  if (part === '4 月' || part === '5 月') return 'spec-date-menu__title-button--month';
  if (part === '2020 – 2030') return 'spec-date-menu__title-button--range';
  if (part === '2040年') return 'spec-date-menu__title-button--full-year';
  return '';
}

function DateMenuHeader({ titleParts, navigation }: { titleParts: string[]; navigation: 'previous-month' | 'next-month' | 'year' }) {
  const leftAssets = navigation === 'previous-month' ? [['/figma-assets/date-prev-year.svg', '上一年'], ['/figma-assets/date-prev-month.svg', '上个月']] : navigation === 'year' ? [['/figma-assets/date-prev-year.svg', '上一年']] : [];
  const rightAssets = navigation === 'next-month' ? [['/figma-assets/date-next-month.svg', '下个月'], ['/figma-assets/date-next-year.svg', '下一年']] : navigation === 'year' ? [['/figma-assets/date-next-year.svg', '下一年']] : [];
  const navSlot = navigation === 'year' ? 'one' : 'two';
  return <header className="spec-date-menu__header"><span className={`spec-date-menu__nav spec-date-menu__nav--${navSlot}`}>{leftAssets.map(([asset, label]) => <DateMenuIconButton key={asset} asset={asset} label={label} />)}</span><span className="spec-date-menu__title">{titleParts.map((part) => <button type="button" key={part} className={`spec-date-menu__title-button ${getDateMenuTitleClass(part)}`}>{part}</button>)}</span><span className={`spec-date-menu__nav spec-date-menu__nav--${navSlot}`}>{rightAssets.map(([asset, label]) => <DateMenuIconButton key={asset} asset={asset} label={label} />)}</span></header>;
}

function DateCalendarPanel({ year, month, monthLabel, titleParts = [monthLabel], leading, daysInMonth, rangeStart, rangeEnd, selectedDay, selectionStart, selectionEnd, interactive = false, onSelect }: { year: number; month: number; monthLabel: string; titleParts?: string[]; leading: number; daysInMonth: number; rangeStart?: number; rangeEnd?: number; selectedDay?: number; selectionStart?: DateSelection | null; selectionEnd?: DateSelection | null; interactive?: boolean; onSelect?: (value: number, year: number, month: number) => void }) {
  const previousMonthDays = new Date(year, month - 1, 0).getDate();
  const cells = Array.from({ length: 42 }, (_, index) => {
    const day = index - leading + 1;
    const extra = day < 1 || day > daysInMonth;
    return { day: extra ? (day < 1 ? previousMonthDays + day : day - daysInMonth) : day, extra };
  });
  const getState = (day: number, extra: boolean): CalendarCellState => {
    if (extra) return 'extra';
    if (selectionStart) {
      const currentTime = dateSelectionTime({ year, month, day });
      const startTime = dateSelectionTime(selectionStart);
      const endTime = selectionEnd ? dateSelectionTime(selectionEnd) : null;
      if (currentTime === startTime) return 'range-start';
      if (endTime !== null && currentTime === endTime) return 'range-end';
      if (endTime !== null && currentTime > startTime && currentTime < endTime) return 'in-range';
    }
    if (rangeStart !== undefined && month === 4 && day === rangeStart) return 'range-start';
    if (rangeEnd !== undefined && month === 5 && day === rangeEnd) return 'range-end';
    if ((month === 4 && rangeStart !== undefined && day > rangeStart) || (month === 5 && rangeEnd !== undefined && day < rangeEnd)) return 'in-range';
    return 'default';
  };
  return <section className="spec-date-calendar"><DateMenuHeader titleParts={titleParts} navigation={month === 4 ? 'previous-month' : 'next-month'} /><div className="spec-date-calendar__body"><div className="spec-date-week">{dateWeekLabels.map((label) => <span key={label}>{label}</span>)}</div><div className="spec-date-grid">{cells.map(({ day, extra }, index) => {
    const state = getState(day, extra);
    const isSelected = !extra && selectedDay === day;
    const content = <span>{day}</span>;
    if (!interactive || extra) return <span className={`spec-date-grid__cell spec-date-grid__cell--${state}${isSelected ? ' is-selected' : ''}`} data-figma-node={getCalendarCellVariantNode(state)} data-figma-variant={state} key={`${month}-${index}`}>{content}</span>;
    return <button type="button" className={`spec-date-grid__cell spec-date-grid__cell--${state}${isSelected ? ' is-selected' : ''}`} data-figma-node={getCalendarCellVariantNode(state)} data-figma-variant={state} key={`${month}-${index}`} onClick={() => onSelect?.(day, year, month)}>{content}</button>;
  })}</div></div></section>;
}

function DateSelectionPanel({ kind }: { kind: 'year' | 'month' }) {
  const values = kind === 'year' ? Array.from({ length: 12 }, (_, index) => 2019 + index) : ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
  return <section className="spec-date-selection-panel"><DateMenuHeader titleParts={kind === 'year' ? ['2020 – 2030'] : ['2040年']} navigation="year" /><div className="spec-date-selection-grid">{values.map((value, index) => { const muted = kind === 'year' && (index === 0 || index === values.length - 1); return <SpecYearCell key={String(value)} value={value} state={muted ? 'selected' : 'default'} muted={muted} />; })}</div></section>;
}

export function SpecDateMenu({ mode = 'month', standalone = false }: { mode?: 'month' | 'year' | 'month-select'; standalone?: boolean }) {
  const standaloneClass = standalone ? ' spec-date-menu--standalone' : '';
  if (mode === 'year') return <div className={`spec-date-menu spec-date-menu--selection${standaloneClass}`} data-figma-node={getDateMenuVariantNode(mode)} data-figma-variant="year"><DateSelectionPanel kind="year" /><DateCalendarPanel year={2026} month={5} monthLabel="2026 年 5 月" titleParts={['2026 年', '5 月']} leading={4} daysInMonth={31} rangeEnd={14} /></div>;
  if (mode === 'month-select') return <div className={`spec-date-menu spec-date-menu--selection${standaloneClass}`} data-figma-node={getDateMenuVariantNode(mode)} data-figma-variant="month-select"><DateSelectionPanel kind="month" /><DateCalendarPanel year={2026} month={5} monthLabel="2026 年 5 月" titleParts={['2026 年', '5 月']} leading={4} daysInMonth={31} rangeEnd={14} /></div>;
  return <div className={`spec-date-menu spec-date-menu--month${standaloneClass}`} data-figma-node={getDateMenuVariantNode(mode)} data-figma-variant="month"><DateCalendarPanel year={2026} month={4} monthLabel="2026 年 4 月" titleParts={['2026 年', '4 月']} leading={2} daysInMonth={30} rangeStart={10} selectedDay={10} /><DateCalendarPanel year={2026} month={5} monthLabel="2026 年 5 月" titleParts={['2026 年', '5 月']} leading={4} daysInMonth={31} rangeStart={10} rangeEnd={14} selectedDay={14} /></div>;
}

export function SpecDatePicker({ selected = false, disabled = false, previewState }: { selected?: boolean; disabled?: boolean; previewState?: DatePickerVariantState }) {
  const [open, setOpen] = useState(false);
  const [startDate, setStartDate] = useState<DateSelection | null>(selected ? { year: 2026, month: 6, day: 2 } : null);
  const [endDate, setEndDate] = useState<DateSelection | null>(selected ? { year: 2026, month: 6, day: 30 } : null);
  const [hovered, setHovered] = useState(false);
  const hasRange = startDate !== null && endDate !== null;
  const hasPartialRange = startDate !== null;
  const visualState = previewState ?? (disabled ? 'default' : open ? 'selected' : hovered ? 'hover' : 'default');
  const nodeId = getDatePickerVariantNode(visualState, hasRange);
  const iconAsset = visualState === 'hover' && hasRange ? '/figma-assets/date-picker-hover-selected.svg' : visualState === 'selected' && hasRange ? '/figma-assets/date-picker-selected.svg' : visualState === 'hover' ? '/figma-assets/date-picker-hover.svg' : '/figma-assets/date-picker-default.svg';
  const selectDate = (day: number, year: number, month: number) => {
    const nextDate = { year, month, day };
    if (!startDate || endDate || dateSelectionTime(nextDate) < dateSelectionTime(startDate)) {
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
  return <div className="spec-date-picker-wrap">
    <button type="button" className={`spec-date-picker${open ? ' is-open' : ''}${hasRange ? ' has-value' : ''}${disabled ? ' is-disabled' : ''}${previewState ? ` is-preview-${previewState}` : ''}`} data-figma-node={nodeId} data-figma-variant={`${visualState}-${hasRange ? 'selected' : 'empty'}`} disabled={disabled} onMouseEnter={() => !previewState && setHovered(true)} onMouseLeave={() => !previewState && setHovered(false)} onClick={() => !previewState && setOpen((value) => !value)}><span className="spec-date-picker__value">{hasPartialRange ? <><span>{formatDateSelection(startDate)}</span><em>–</em><span>{endDate ? formatDateSelection(endDate) : '结束日期'}</span></> : <><span>开始日期</span><em>-</em><span>结束日期</span></>}</span><span className="spec-date-picker__actions">{hasRange && (hovered || previewState === 'hover') && !open && <span className="spec-date-picker__clear" role="button" tabIndex={0} aria-label="清除日期" onClick={(event) => { event.stopPropagation(); if (!previewState) clearDate(); }} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.stopPropagation(); if (!previewState) clearDate(); } }}><img className="spec-date-picker__clear-default" src="/figma-assets/input-clear-default.svg" alt="" /><img className="spec-date-picker__clear-hover" src="/figma-assets/input-clear-hover.svg" alt="" /></span>}<img className="spec-date-picker__icon" src={iconAsset} alt="" /></span></button>
    {open && <div className="spec-date-menu" data-figma-node="1:14530" data-figma-variant="month"><DateCalendarPanel year={2026} month={4} monthLabel="2026 年 4 月" titleParts={['2026 年', '4 月']} leading={2} daysInMonth={30} selectionStart={startDate} selectionEnd={endDate} interactive onSelect={selectDate} /><DateCalendarPanel year={2026} month={5} monthLabel="2026 年 5 月" titleParts={['2026 年', '5 月']} leading={4} daysInMonth={31} selectionStart={startDate} selectionEnd={endDate} interactive onSelect={selectDate} /></div>}
  </div>;
}

export function SpecSlider({ state = 'default', onChange }: { state?: SliderVariantState; onChange?: () => void }) {
  return <button type="button" className={`spec-slider spec-slider--${state}`} data-figma-node={getSliderVariantNode(state)} data-figma-variant={state} disabled={state === 'disabled'} aria-label="滑块" onClick={onChange}><span /></button>;
}

const switchAssetByState: Record<SwitchVariantState, { unchecked: string; checked: string }> = {
  default: { unchecked: '/figma-assets/switch-off-default.svg', checked: '/figma-assets/switch-on-default.svg' },
  hover: { unchecked: '/figma-assets/switch-off-hover.svg', checked: '/figma-assets/switch-on-hover.svg' },
  disabled: { unchecked: '/figma-assets/switch-off-disabled.svg', checked: '/figma-assets/switch-on-disabled.svg' },
};

export function SpecSwitch({ checked = false, disabled = false, state, interactive = true, onChange }: { checked?: boolean; disabled?: boolean; state?: SwitchVariantState; interactive?: boolean; onChange?: (checked: boolean) => void }) {
  const [isChecked, setIsChecked] = useState(checked);
  const [isHovered, setIsHovered] = useState(false);
  useEffect(() => setIsChecked(checked), [checked]);
  const isDisabled = disabled || state === 'disabled';
  const isStatic = !interactive || Boolean(state);
  const visualState = state ?? (isDisabled ? 'disabled' : isHovered ? 'hover' : 'default');
  const asset = switchAssetByState[visualState][isChecked ? 'checked' : 'unchecked'];
  const handleChange = () => {
    if (isStatic || isDisabled) return;
    const nextChecked = !isChecked;
    setIsChecked(nextChecked);
    onChange?.(nextChecked);
  };
  return <button type="button" className={`spec-switch${isChecked ? ' is-on' : ''}${isDisabled ? ' is-disabled' : ''}${isStatic ? ' is-static' : ''}`} data-figma-node={getSwitchVariantNode(visualState, isChecked)} data-figma-variant={`${visualState}-${isChecked ? 'checked' : 'unchecked'}`} aria-pressed={isChecked} disabled={isDisabled} onMouseEnter={() => interactive && !state && !isDisabled && setIsHovered(true)} onMouseLeave={() => interactive && !state && setIsHovered(false)} onClick={handleChange}><img className="spec-switch__asset" src={asset} alt="" /></button>;
}

export function SpecBadge({ color = 'blue', children = '徽标' }: { color?: 'blue' | 'orange'; children?: ReactNode }) {
  return <span className={`spec-badge spec-badge--${color}`} data-figma-node={getBadgeVariantNode(color)} data-figma-variant={color}>{children}</span>;
}

export function SpecTable({ rows = [['内容单元格', '默认值'], ['内容单元格', '悬停值'], ['内容单元格', '选中值']] }: { rows?: string[][] }) {
  return <div className="spec-table" data-figma-node={getTableVariantNode('page')} data-figma-variant="table" role="table">
    <div className="spec-table__row spec-table__row--head" role="row">
      <div className="spec-table__header-cell" data-figma-node={getTableVariantNode('headerCell')} role="columnheader">表头单元格</div>
      <div className="spec-table__header-cell" data-figma-node={getTableVariantNode('headerCell')} role="columnheader">表头单元格</div>
      <div className="spec-table__header-cell spec-table__header-cell--actions" data-figma-node={getTableVariantNode('headerCell')} role="columnheader">操作</div>
    </div>
    {rows.map((row, index) => {
      const state = index === 1 ? 'hover' : index === 2 ? 'selected' : 'default';
      return <div className={`spec-table__row${state === 'hover' ? ' is-hover' : ''}${state === 'selected' ? ' is-selected' : ''}`} key={`${row[0]}-${index}`} role="row">
        {row.slice(0, 2).map((cell, cellIndex) => <SpecContentCell key={`${cell}-${cellIndex}`} state={state}>{cell}</SpecContentCell>)}
        <span className="spec-table__actions" data-figma-node={getTableVariantNode('actionButton')} role="cell">
          <button className="spec-table__action" type="button">编辑</button>
          <button className="spec-table__action spec-table__action--icon" type="button" aria-label="更多操作"><More size={16} /></button>
        </span>
      </div>;
    })}
  </div>;
}

export function SpecContentCell({ children = '内容单元格', state = 'default' }: { children?: ReactNode; state?: 'default' | 'hover' | 'selected' }) {
  return <div className={`spec-content-cell spec-content-cell--${state}`} data-figma-node={getContentCellVariantNode(state)} data-figma-variant={state} role="cell"><span>{children}</span></div>;
}

export function SpecTitle({ children = '标题', level = 2 }: { children?: ReactNode; level?: 1 | 2 | 3 }) {
  const Heading = `h${level}` as 'h1' | 'h2' | 'h3';
  return <div className={`spec-title spec-title--${level}`} data-figma-node="1:14142"><Heading>{children}</Heading></div>;
}

type SpecTabSize = 'medium' | 'small';
type SpecTabVariant = 'item' | 'group' | 'text' | 'capsule' | 'capsule-group';
type SpecTabProps = {
  items?: string[];
  size?: SpecTabSize;
  variant?: SpecTabVariant;
  capsuleSize?: CapsuleTabSize;
  capsuleTheme?: CapsuleTabTheme;
  capsuleGroup?: CapsuleTabsGroup;
  showIcon?: boolean;
  previewStates?: TabVariantState[];
};

// The existing SVG filenames predate the verified Figma variant labels. Keep
// the files stable, but resolve each small capsule icon to the concrete Figma
// state it represents.
const capsuleSmallIconAssetByVariant: Record<string, string> = {
  'gray-default': '/figma-tabs/capsule-small-white-default.svg',
  'gray-hover': '/figma-tabs/capsule-small-gray-hover.svg',
  'gray-selected': '/figma-tabs/capsule-small-gray-selected.svg',
  'white-default': '/figma-tabs/capsule-small-gray-default.svg',
  'white-hover': '/figma-tabs/capsule-small-gray-hover.svg',
  'white-selected': '/figma-tabs/capsule-small-gray-selected.svg',
};

export function SpecTabs({ items = ['Tab1', 'Tab2', 'Tab3', 'Tab4', 'Tab5'], size = 'medium', variant = 'group', capsuleSize = 'large', capsuleTheme = 'dark', capsuleGroup = 'large', showIcon = true, previewStates }: SpecTabProps) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const isPreview = Boolean(previewStates);
  const isCapsule = variant === 'capsule' || variant === 'capsule-group';
  const effectiveStates = previewStates ?? items.map((_, index) => active === index ? 'selected' : hovered === index ? 'hover' : 'default');
  const frameNode = variant === 'group' ? '961:5377' : variant === 'text' ? '975:5737' : variant === 'capsule-group' ? ({ large: '975:5821', small: '975:5822', gray: '975:5823', white: '994:6604' } as Record<CapsuleTabsGroup, string>)[capsuleGroup] : variant === 'capsule' ? '1:14105' : '1:13069';
  return <div className={`spec-tabs spec-tabs--${size} spec-tabs--${variant}${variant === 'capsule' ? ` spec-tabs--capsule-${capsuleSize}-${capsuleTheme}` : ''}${variant === 'capsule-group' ? ` spec-tabs--capsule-group-${capsuleGroup}` : ''}`} data-figma-node={frameNode}>{items.map((item, index) => {
    const state = effectiveStates[index] as TabVariantState;
    const nodeId = variant === 'text'
      ? getTextTabVariantNode(state)
      : variant === 'capsule'
        ? getCapsuleTabVariantNode(state, capsuleSize, capsuleTheme)
        : variant === 'capsule-group'
          ? getCapsuleTabsGroupVariantNode(capsuleGroup, index, state)
          : getTabVariantNode(state, size);
    const iconNode = capsuleSize === 'large' ? '1:13003' : '1:13006';
    const capsuleIconTheme = variant === 'capsule'
      ? capsuleSize === 'small' && (capsuleTheme === 'white' || capsuleTheme === 'gray') ? capsuleTheme : null
      : variant === 'capsule-group' && (capsuleGroup === 'white' || capsuleGroup === 'gray') ? capsuleGroup : null;
    const capsuleIconSrc = capsuleIconTheme
      ? variant === 'capsule'
        ? capsuleSmallIconAssetByVariant[`${capsuleIconTheme}-${state}`]
        // The gray group uses a gray default icon; its text and icon must
        // share the same #797B80 visual token.
        : capsuleIconTheme === 'gray' && state === 'default'
          ? '/figma-tabs/capsule-small-white-default.svg'
        // The white group keeps its default icon at the selected navy color,
        // matching the corresponding standalone white capsule component.
        : capsuleIconTheme === 'white' && state === 'default'
          ? '/figma-tabs/capsule-small-white-selected.svg'
        : `/figma-tabs/capsule-small-${capsuleIconTheme}-${state}.svg`
      : null;
    const itemClass = `spec-tabs__item spec-tabs__item--${state}${variant === 'capsule-group' ? ` spec-tabs__item--group-${capsuleGroup}` : ''}`;
    return <button type="button" key={`${item}-${index}`} className={itemClass} data-figma-node={nodeId} data-figma-variant={`${variant}-${state}-${index}`} onMouseEnter={() => !isPreview && setHovered(index)} onMouseLeave={() => !isPreview && setHovered(null)} onClick={() => !isPreview && setActive(index)}>{isCapsule && showIcon && <span className="spec-tabs__icon" aria-hidden="true">{capsuleIconSrc ? <img src={capsuleIconSrc} alt="" /> : <span dangerouslySetInnerHTML={{ __html: figmaIconWrapperSvgs.variants[iconNode as keyof typeof figmaIconWrapperSvgs.variants] }} />}</span>}{item}</button>;
  })}</div>;
}

export function SpecFormLabel({ children = '字段名称', required = false, help = false, bold = false }: { children?: ReactNode; required?: boolean; help?: boolean; bold?: boolean }) {
  return <div className={`spec-form-label${bold ? ' is-bold' : ''}`} data-figma-node={getFormLabelVariantNode(required, help, bold)} data-figma-variant={`${required}-${help}-${bold}`}><span>{children}</span>{required && <em>*</em>}{help && <span className="spec-form-label__help">说明</span>}</div>;
}

export function SpecTag({ children = '标签', color = 'blue', closable = false }: { children?: ReactNode; color?: 'blue' | 'gray' | 'red' | 'green' | 'orange'; closable?: boolean }) {
  return <span className={`spec-tag spec-tag--${color}`} data-figma-variant={`color-${color}${closable ? '-closable' : ''}`}>{children}{closable && <button type="button" aria-label="关闭标签"><Close size={12} /></button>}</span>;
}

export function SpecColorPicker({ presets = true, opacity = false }: { presets?: boolean; opacity?: boolean }) {
  const [open, setOpen] = useState(false);
  const [color, setColor] = useState<string>(suKeTokens.primitive.auxiliary[3]);
  const [hue, setHue] = useState(220);
  const [alpha, setAlpha] = useState(1);
  const colors = suKeTokens.colorPicker.palette;
  const updateColorFromCanvas = (event: React.PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const saturation = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const value = Math.max(0, Math.min(1, 1 - (event.clientY - bounds.top) / bounds.height));
    setColor(hsvToHex(hue, saturation, value));
  };
  const updateHue = (event: React.PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setHue(Math.round(Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height)) * 360));
  };
  const updateOpacity = (event: React.PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setAlpha(Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)));
  };
  return <div className="spec-color-picker-wrap">
    <button type="button" className={`spec-color-picker${open ? ' is-selected' : ''}`} data-figma-node={getColorPickerVariantNode(open ? 'selected' : 'default')} data-figma-variant={open ? 'selected' : 'default'} aria-label="选择颜色" onClick={() => setOpen((value) => !value)}><span style={{ background: color }} /></button>
    {open && <div className={`spec-color-panel${opacity ? ' has-opacity' : ''}${presets ? ' has-presets' : ''}`} data-figma-node={getColorPanelVariantNode(opacity, presets)} data-figma-variant={`${opacity}-${presets}`}>
      <div className="spec-color-canvas-wrap">
        <div className="spec-color-canvas" style={{ '--spec-color': hsvToHex(hue, 1, 1) } as CSSProperties} onPointerDown={updateColorFromCanvas} onPointerMove={(event) => event.buttons === 1 && updateColorFromCanvas(event)}><span className="spec-color-canvas__point" style={{ left: `${Math.max(0, Math.min(1, hexToHsv(color).s)) * 100}%`, top: `${(1 - Math.max(0, Math.min(1, hexToHsv(color).v))) * 100}%` }} /></div>
        <div className="spec-color-hue" onPointerDown={updateHue} onPointerMove={(event) => event.buttons === 1 && updateHue(event)}><span style={{ top: `${(hue / 360) * 100}%` }} /></div>
        {opacity && <div className="spec-color-opacity-track" onPointerDown={updateOpacity} onPointerMove={(event) => event.buttons === 1 && updateOpacity(event)}><span style={{ opacity: alpha }} /><i style={{ left: `${alpha * 100}%` }} /></div>}
      </div>
      {presets && <div className="spec-color-swatches">{colors.map((item) => <button type="button" className="spec-color-swatch" key={item} aria-label={item} style={{ '--spec-swatch-color': item } as CSSProperties} onClick={() => setColor(item)} />)}</div>}
      <div className="spec-color-actions"><input aria-label="颜色值" value={color} onChange={(event) => setColor(event.target.value)} /><button type="button" className="spec-color-clear" aria-label="清空颜色" onClick={() => setColor(suKeTokens.colorPicker.empty)}><img src="/figma-assets/color-picker-clear.svg" alt="" /><span>清空</span></button><button type="button" className="spec-color-confirm" onClick={() => setOpen(false)}>确定</button></div>
    </div>}
  </div>;
}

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

export function SpecScrollbar({ horizontal = false, state = 'default' }: { horizontal?: boolean; state?: 'default' | 'hover' }) {
  return <div className={`spec-scrollbar${horizontal ? ' is-horizontal' : ''} spec-scrollbar--${state}`} data-figma-node={getScrollbarVariantNode(state, horizontal)} data-figma-variant={`${state}-${horizontal ? 'horizontal' : 'vertical'}`}><span /></div>;
}

export function SpecDropdownList({ count = 4, search = false, loading = false, noResults = false, empty = false }: { count?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | '7+'; search?: boolean; loading?: boolean; noResults?: boolean; empty?: boolean }) {
  const optionCount = count === '7+' ? 7 : count;
  const options = Array.from({ length: optionCount }, () => '下拉列表项');
  const nodeId = getDropdownListVariantNode({ count, search, loading, noResults, empty });
  const renderOptions = (withSearchHighlight = false) => options.map((option, index) => <button type="button" key={index} data-figma-node={getDropdownItemVariantNode('default')} data-figma-variant="default"><span className="spec-option-content"><span className="spec-option-icon" aria-hidden="true" /><span>{withSearchHighlight ? <><em>下拉</em>列表项</> : option}</span></span></button>);
  return <div className={`spec-dropdown-list${search ? ' has-search' : ''}${empty || noResults ? ' is-empty' : ''}`} data-figma-node={nodeId} data-figma-variant={`${count}-${search}-${loading}-${noResults}-${empty}`}>{search && <label className="spec-dropdown-list__search"><img src="/figma-assets/input-search.svg" alt="" /><input aria-label="搜索列表项" defaultValue={loading || noResults ? '下拉|' : undefined} placeholder="搜索" />{loading || noResults ? <img src="/figma-assets/select-clear.svg" alt="" /> : null}</label>}{loading ? renderOptions(true) : noResults ? <div className="spec-dropdown-list__state"><img src="/figma-assets/dropdown-empty.png" alt="" /><span>搜索暂无结果</span></div> : empty ? <div className="spec-dropdown-list__state"><img src="/figma-assets/dropdown-empty-data.png" alt="" /><span>暂无数据</span></div> : renderOptions()}</div>;
}

export function SpecOption({ children = '下拉列表项', selected = false, highlighted = false }: { children?: ReactNode; selected?: boolean; highlighted?: boolean }) {
  return <button type="button" className={`spec-option${selected ? ' is-selected' : ''}${highlighted ? ' is-highlighted' : ''}`} data-figma-node={getDropdownItemVariantNode(selected ? 'selected' : highlighted ? 'hover' : 'default')} data-figma-variant={selected ? 'selected' : highlighted ? 'hover' : 'default'}><span className="spec-option-content"><span className="spec-option-icon" aria-hidden="true" /><span>{children}</span>{selected && <img className="spec-option-check" src="/figma-assets/dropdown-check.svg" alt="" />}</span></button>;
}

export function SpecUploadButton({ children = '上传文件' }: { children?: ReactNode }) {
  return <button type="button" className="spec-upload-button" data-figma-variant="default"><Upload size={16} />{children}</button>;
}

export function SpecStepperButton({ direction = 'up', disabled = false, state, nodeId, className = '', onClick }: { direction?: 'up' | 'down'; disabled?: boolean; state?: 'default' | 'hover' | 'disabled'; nodeId?: string; className?: string; onClick?: () => void }) {
  const Icon = direction === 'up' ? Up : Down;
  const visualState = state ?? (disabled ? 'disabled' : 'default');
  return <button type="button" className={`spec-stepper-button spec-stepper-button--${visualState}${className ? ` ${className}` : ''}`} data-figma-node={nodeId ?? getStepperVariantNode(direction, visualState)} data-figma-variant={`${direction}-${visualState}`} disabled={visualState === 'disabled'} aria-label={direction === 'up' ? '增加' : '减少'} onClick={onClick}><Icon size={12} /></button>;
}
