import { useEffect, useState, type FocusEvent, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import { Info, LoadingFour } from '@icon-park/react';
import { getButtonVariantNode, getCheckboxVariantNode, getDropdownItemVariantNode, getDropdownListVariantNode, getInputVariantNode, getSelectVariantNode, type InputVariantState, type SelectVariantState } from '../figmaVariantMatrix';

export type SpecButtonTone = 'theme' | 'dark' | 'gray' | 'light' | 'plain' | 'red';
export type SpecButtonState = 'default' | 'hover' | 'disabled' | 'loading' | 'selected';
export type SpecButtonSize = 'large' | 'medium';

export function SpecButton({
  tone = 'theme',
  state = 'default',
  size = 'large',
  icon = true,
  children = '按钮名称',
  onClick,
}: {
  tone?: SpecButtonTone;
  state?: SpecButtonState;
  size?: SpecButtonSize;
  icon?: boolean;
  children?: ReactNode;
  onClick?: () => void;
}) {
  const isIconOnly = children === null;
  return (
    <button
      type="button"
      className={`spec-btn spec-btn--${tone} spec-btn--${size} spec-btn--${state}${isIconOnly ? ' spec-btn--icon-only' : ''}`}
      data-figma-node={getButtonVariantNode(tone, state, size)}
      data-figma-variant={`${tone}-${state}-${size}`}
      disabled={state === 'disabled' || state === 'loading'}
      onClick={onClick}
    >
      {state === 'loading' ? (
        <LoadingFour className="spec-icon spec-icon--spin" size={18} strokeWidth={4} />
      ) : icon && !isIconOnly ? (
        <span className="spec-button__figma-icon" aria-hidden="true" />
      ) : isIconOnly ? (
        <span className="spec-button__figma-icon" aria-hidden="true" />
      ) : null}
      {children}
    </button>
  );
}

export function SpecInput({
  type = 'text',
  placeholder = '请输入',
  error = false,
  required = false,
  showCount = false,
  disabled = false,
  maxLength = 50,
  initialValue = '',
  value: controlledValue,
  onChange: onValueChange,
  clearable = true,
  onBlur: onInputBlur,
  onKeyDown: onInputKeyDown,
  onSelect: onInputSelect,
  inputMode,
  nodeId: inputNodeId,
  className = '',
  previewState,
}: {
  type?: 'text' | 'number';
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
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  onKeyDown?: (event: ReactKeyboardEvent<HTMLInputElement>) => void;
  onSelect?: () => void;
  inputMode?: 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search';
  nodeId?: string;
  className?: string;
  previewState?: InputVariantState;
}) {
  const [internalValue, setInternalValue] = useState(initialValue);
  const value = controlledValue ?? internalValue;
  const setValue = (nextValue: string) => {
    if (controlledValue === undefined) setInternalValue(nextValue);
    onValueChange?.(nextValue);
  };
  const [interaction, setInteraction] = useState<'default' | 'hover' | 'focus' | 'focus-hover' | 'selection' | 'selection-hover'>('default');
  const isError = error || previewState === 'error';
  const isDisabled = disabled || previewState === 'disabled';
  const visualState = previewState ?? (isDisabled ? 'disabled' : isError ? 'error' : interaction);
  const isStaticPreview = Boolean(previewState);
  const showPreviewCaret = isStaticPreview && (visualState === 'focus' || visualState === 'focus-hover');
  const showPreviewSelection = isStaticPreview && (visualState === 'selection' || visualState === 'selection-hover');
  const showClear = clearable && value.length > 0 && !isError && !isDisabled && (visualState === 'hover' || visualState === 'focus-hover' || visualState === 'selection-hover');
  const nodeId = getInputVariantNode(visualState, value.length > 0);
  return (
    <label className={`spec-input${isError ? ' spec-input--error' : ''}${required ? ' spec-input--required' : ''}${isDisabled ? ' spec-input--disabled' : ''}${previewState ? ` spec-input--preview-${previewState}` : ''}${className ? ` ${className}` : ''}`} data-figma-node={inputNodeId ?? nodeId} data-figma-variant={`${visualState}-${value.length > 0 ? 'filled' : 'empty'}`} onMouseEnter={() => !previewState && !isDisabled && setInteraction((current) => current === 'focus' ? 'focus-hover' : current === 'selection' ? 'selection-hover' : 'hover')} onMouseLeave={() => !previewState && !isDisabled && setInteraction((current) => current === 'focus-hover' ? 'focus' : current === 'selection-hover' ? 'selection' : current === 'hover' ? 'default' : current)}>
      {required && <span className="spec-input__required" aria-hidden="true">*</span>}
      {isStaticPreview ? (
        <span className={`spec-input__content${value.length === 0 ? ' is-placeholder' : ''}`} aria-hidden="true">
          {showPreviewCaret && value.length === 0 && <span className="spec-input__caret">|</span>}
          {showPreviewSelection ? <span className="spec-input__selection">{value}</span> : value || placeholder}
          {showPreviewCaret && value.length > 0 && <span className="spec-input__caret">|</span>}
        </span>
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          aria-label={placeholder}
          disabled={isDisabled}
          maxLength={maxLength}
          inputMode={inputMode}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onFocus={() => setInteraction('focus')}
          onBlur={(event) => { setInteraction('default'); onInputBlur?.(event); }}
          onKeyDown={onInputKeyDown}
          onSelect={() => { setInteraction('selection'); onInputSelect?.(); }}
        />
      )}
      {showCount && <span className="spec-input__count">{value.length}/{maxLength}</span>}
      {showClear && <span className="spec-input__actions"><button type="button" className="spec-input__clear" aria-label="清除输入" onClick={() => setValue('')}><img className="spec-input__clear-default" src="/figma-assets/input-clear-default.svg" alt="" /><img className="spec-input__clear-hover" src="/figma-assets/input-clear-hover.svg" alt="" /></button></span>}
      {isError && <span className="spec-input__error">错误提示</span>}
    </label>
  );
}

const defaultOptions = ['下拉列表项', '下拉列表项', '下拉列表项'];

export function SpecSelect({ open = false, disabled = false, initialSelected = null, options = defaultOptions, onChange, nodeId, className = '', clearable = true, showOptionIcon = true, previewState }: { open?: boolean; disabled?: boolean; initialSelected?: number | null; options?: string[]; onChange?: (index: number) => void; nodeId?: string; className?: string; clearable?: boolean; showOptionIcon?: boolean; previewState?: SelectVariantState }) {
  const [isOpen, setIsOpen] = useState(open);
  const [selected, setSelected] = useState<number | null>(initialSelected);
  const [highlighted, setHighlighted] = useState<number | null>(null);
  const [isTriggerHovered, setIsTriggerHovered] = useState(false);
  const isDisabled = disabled || previewState === 'disabled';
  const visualState = previewState ?? (isDisabled ? 'disabled' : isOpen ? 'selected' : isTriggerHovered ? 'hover' : 'default');
  const selectOption = (index: number) => {
    if (previewState) return;
    setSelected(index);
    setHighlighted(index);
    setIsOpen(false);
    onChange?.(index);
  };
  const showClear = clearable && selected !== null && (previewState === 'hover-selected' || (!previewState && isTriggerHovered)) && !isOpen;
  const triggerNodeId = getSelectVariantNode(visualState, selected !== null);
  const triggerIcon = previewState === 'hover-selected'
    ? '/figma-assets/select-up.svg'
    : isOpen
      ? '/figma-assets/select-up.svg'
      : selected !== null
        ? '/figma-assets/select-down-selected.svg'
        : '/figma-assets/select-down-filled.svg';
  return (
    <div className={`spec-select-wrap${className ? ` ${className}` : ''}`}>
      <button
        type="button"
        className={`spec-select-trigger${isOpen ? ' is-open' : ''}${selected === null ? ' is-placeholder' : ''}${previewState ? ` is-preview-${previewState}` : ''}`}
        data-figma-node={nodeId ?? triggerNodeId}
        data-figma-variant={`${visualState}-${selected === null ? 'empty' : 'selected'}`}
        disabled={isDisabled}
        onMouseEnter={() => !previewState && setIsTriggerHovered(true)}
        onMouseLeave={() => !previewState && setIsTriggerHovered(false)}
        onClick={() => !previewState && setIsOpen((value) => !value)}
        onKeyDown={(event) => {
          if (previewState) return;
          if (event.key === 'Escape') setIsOpen(false);
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            setIsOpen(true);
            setHighlighted((value) => value === null ? 0 : Math.min(value + 1, options.length - 1));
          }
          if (event.key === 'ArrowUp') {
            event.preventDefault();
            setIsOpen(true);
            setHighlighted((value) => value === null ? options.length - 1 : Math.max(value - 1, 0));
          }
          if (event.key === 'Enter' && isOpen && highlighted !== null) selectOption(highlighted);
        }}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span>{selected === null ? '请选择' : options[selected] ?? '已选择'}</span>
        <span className="spec-select-trigger__actions">
          {showClear && <span className="spec-select-clear" role="button" tabIndex={0} aria-label="清除选择" onClick={(event) => { event.stopPropagation(); if (!previewState) { setSelected(null); setHighlighted(null); } }} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.stopPropagation(); if (!previewState) { setSelected(null); setHighlighted(null); } } }}><img src="/figma-assets/select-clear.svg" alt="" /></span>}
          <img className="spec-select-trigger__icon" src={triggerIcon} alt="" />
        </span>
      </button>
      {isOpen && !previewState && (
        <div className="spec-select-menu" role="listbox" aria-label="下拉选择" data-figma-node={getDropdownListVariantNode({ count: 3 })} data-figma-variant="3-false-false-false-false">
          {options.map((option, index) => (
            <button
              type="button"
              role="option"
              aria-selected={selected === index}
              className={`spec-select-option${selected === index ? ' is-selected' : ''}${highlighted === index ? ' is-highlighted' : ''}`}
              data-figma-node={selected === index ? getDropdownItemVariantNode('selected') : highlighted === index ? getDropdownItemVariantNode('hover') : getDropdownItemVariantNode('default')}
              data-figma-variant={selected === index ? 'selected' : highlighted === index ? 'hover' : 'default'}
              key={`${option}-${index}`}
              onClick={() => {
                selectOption(index);
              }}
            >
              <span className="spec-option-content">
                {showOptionIcon && <span className="spec-option-icon" aria-hidden="true" />}
                <span>{option}</span>
                {selected === index && <img className="spec-option-check" src="/figma-assets/dropdown-check.svg" alt="" />}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

type SpecCheckboxState = 'default' | 'hover' | 'disabled';

export function SpecCheckbox({
  checked = false,
  indeterminate = false,
  disabled = false,
  state,
  interactive = true,
}: {
  checked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  state?: SpecCheckboxState;
  interactive?: boolean;
}) {
  const [isChecked, setIsChecked] = useState(checked);
  const [isHovered, setIsHovered] = useState(false);
  useEffect(() => {
    setIsChecked(checked);
  }, [checked]);
  const visualState = state ?? (disabled ? 'disabled' : isHovered ? 'hover' : 'default');
  const isDisabled = disabled || visualState === 'disabled';
  const visualKind = indeterminate ? 'indeterminate' : isChecked ? 'checked' : 'unchecked';
  const checkedAsset = visualState === 'hover'
    ? '/figma-assets/checkbox-checked-hover.svg'
    : visualState === 'disabled'
      ? '/figma-assets/checkbox-checked-disabled.svg'
      : '/figma-assets/checkbox-checked.svg';
  const nodeId = getCheckboxVariantNode(visualState, visualKind === 'checked', visualKind === 'indeterminate');
  return (
    <span
      className={`spec-checkbox spec-checkbox--${visualState}${!interactive ? ' spec-checkbox--static' : ''}${indeterminate ? ' is-indeterminate' : ''}${isChecked && !indeterminate ? ' is-checked' : ''}`}
      data-figma-node={nodeId}
      data-figma-variant={`${visualState}-${visualKind}`}
      onMouseEnter={() => interactive && !state && !disabled && setIsHovered(true)}
      onMouseLeave={() => interactive && !state && setIsHovered(false)}
    >
      <input
        type="checkbox"
        className="spec-checkbox__input"
        checked={isChecked}
        disabled={isDisabled}
        tabIndex={interactive ? undefined : -1}
        ref={(element) => {
          if (element) element.indeterminate = indeterminate;
        }}
        autoComplete="off"
        aria-label="复选框"
        onChange={(event) => setIsChecked(event.target.checked)}
      />
      <span className="spec-checkbox__box" aria-hidden="true">
        {isChecked && !indeterminate && <img src={checkedAsset} alt="" />}
        {indeterminate && <span className="spec-checkbox__dash" />}
      </span>
    </span>
  );
}

export function SpecMessage({ type }: { type: 'error' | 'success' }) {
  return (
    <div className={`spec-message spec-message--${type}`} role="status" data-figma-node={type === 'error' ? '1:13969' : '1:13972'}>
      <img className="spec-message__icon" src={type === 'error' ? '/figma-assets/message-error.svg' : '/figma-assets/message-success.svg'} alt="" />
      <strong>{type === 'error' ? '错误提醒' : '操作成功'}</strong>
    </div>
  );
}

export type SpecTooltipPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'left-center' | 'right-center';

const tooltipPositionNode: Record<SpecTooltipPosition, string> = {
  'top-center': '1:14065',
  'top-right': '1:14070',
  'top-left': '1:14075',
  'bottom-left': '1:14080',
  'bottom-center': '1:14085',
  'bottom-right': '1:14090',
  'left-center': '1:14095',
  'right-center': '1:14100',
};

const tooltipPositionLabel: Record<SpecTooltipPosition, string> = {
  'top-left': '上左文字提示展示文本内容上左文字提示展示文本内容',
  'top-center': '上中文字提示展示文本内容上中文字提示展示文本内容',
  'top-right': '上右文字提示展示文本内容上右文字提示展示文本内容',
  'bottom-left': '下左文字提示展示文本内容下左文字提示展示文本内容',
  'bottom-center': '下中文字提示展示文本内容下中文字提示展示文本内容',
  'bottom-right': '下右文字提示展示文本内容下右文字提示展示文本内容',
  'left-center': '左中文字提示展示文本内容左中文字提示展示文本内容',
  'right-center': '右中文字提示展示文本内容右中文字提示展示文本内容',
};

export function SpecTooltip({ children, position = 'top-center', triggerLabel = '悬停查看提示' }: { children: ReactNode; position?: SpecTooltipPosition; triggerLabel?: ReactNode }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="spec-tooltip-wrap" onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)} onFocusCapture={() => setVisible(true)} onBlurCapture={() => setVisible(false)}>
      <SpecButton tone="plain" icon={false}>
        <Info size={16} strokeWidth={4} />
        {triggerLabel}
      </SpecButton>
      {visible && <div className={`spec-tooltip-bubble spec-tooltip-bubble--${position}`} role="tooltip" data-figma-node={tooltipPositionNode[position]}>{children}<img className="spec-tooltip-arrow" src="/figma-assets/tooltip-arrow.svg" alt="" /></div>}
    </div>
  );
}

export function SpecTooltipPreview({ position }: { position: SpecTooltipPosition }) {
  const isTop = position.startsWith('top');
  const isBottom = position.startsWith('bottom');
  const isLeft = position === 'left-center';
  const isRight = position === 'right-center';
  const message = <div className="spec-tooltip-preview__message" data-name="提示文字"><span>{tooltipPositionLabel[position]}</span></div>;
  const arrow = <div className="spec-tooltip-preview__arrow" data-name="小三角"><img src="/figma-assets/tooltip-arrow.svg" alt="" /></div>;
  return (
    <div className={`spec-tooltip-preview spec-tooltip-preview--${position}`} data-figma-node={tooltipPositionNode[position]}>
      {isRight && arrow}
      {isTop && message}
      {isTop && arrow}
      {isLeft && message}
      {isLeft && arrow}
      {isBottom && arrow}
      {isBottom && message}
      {isRight && message}
    </div>
  );
}

export function SpecModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="spec-modal-layer" role="presentation">
      <button type="button" className="spec-modal-backdrop" aria-label="关闭弹窗" onClick={onClose} />
      <section className="spec-modal" role="dialog" aria-modal="true" aria-labelledby="spec-modal-title" data-figma-node="1:14449">
        <header className="spec-modal__header">
          <h3 id="spec-modal-title">弹窗标题</h3>
          <button type="button" className="spec-modal__close" aria-label="关闭" onClick={onClose}>
            <img src="/figma-assets/modal-close.svg" alt="" />
          </button>
        </header>
        <div className="spec-modal__body"><SpecInput placeholder="请输入" /></div>
        <footer className="spec-modal__footer">
          <SpecButton tone="plain" icon={false} onClick={onClose}>取消</SpecButton>
          <SpecButton tone="dark" icon={false} state="disabled">确定</SpecButton>
        </footer>
      </section>
    </div>
  );
}
