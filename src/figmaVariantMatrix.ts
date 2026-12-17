/**
 * Figma component-set state axes used by the visual QA harness and runtime demos.
 * Keep this table aligned with the verified catalog entries; do not infer a node ID.
 */
export type InputVariantState = 'default' | 'error' | 'hover' | 'focus' | 'focus-hover' | 'selection' | 'selection-hover' | 'disabled';
export type SelectVariantState = 'default' | 'hover' | 'hover-selected' | 'selected' | 'disabled';
export type CheckboxVariantState = 'default' | 'hover' | 'disabled';
export type DatePickerVariantState = 'default' | 'hover' | 'selected';
export type RadioVariantState = 'default' | 'hover' | 'disabled';
export type SearchVariantState = 'default' | 'hover' | 'selection-text' | 'selected' | 'disabled';
export type SliderVariantState = 'default' | 'hover' | 'pressed' | 'disabled';
export type SwitchVariantState = 'default' | 'hover' | 'disabled';
export type ButtonVariantState = 'default' | 'hover' | 'disabled' | 'loading' | 'selected';
export type IconButtonVariantState = 'default' | 'hover' | 'selected' | 'disabled';
export type TextareaVariantState = 'default' | 'error' | 'hover' | 'focus' | 'focus-hover' | 'selection' | 'selection-hover' | 'disabled';
export type MenuItemVariantState = 'default' | 'hover' | 'selected';
export type ScrollbarVariantState = 'default' | 'hover';
export type StepperVariantState = 'default' | 'hover' | 'disabled';
export type TabVariantState = 'default' | 'hover' | 'selected';
export type CapsuleTabSize = 'large' | 'small';
export type CapsuleTabTheme = 'dark' | 'white' | 'gray';
export type CapsuleTabsGroup = 'large' | 'small' | 'gray' | 'white';

export const figmaVariantMatrix = {
  input: {
    componentSet: '1:13610',
    frame: { width: 240, height: 36, radius: 10 },
    axes: { state: ['default', 'error', 'hover', 'focus', 'focus-hover', 'selection', 'selection-hover', 'disabled'], filled: [false, true] },
    nodes: {
      default: { empty: '1:13611', filled: '1:13620' },
      error: { empty: '1:13615', filled: '1:13624' },
      hover: { empty: '1:13629', filled: '1:13633' },
      focus: { empty: '1:13638', filled: '1:13646' },
      'focus-hover': { empty: '1:13642', filled: '1:13650' },
      selection: { filled: '1:13657' },
      'selection-hover': { filled: '1:13663' },
      disabled: { empty: '1:13670', filled: '1:13674' },
    },
  },
  textarea: {
    componentSet: '1:13679',
    frame: { width: 240, height: 96, radius: 10 },
    axes: { state: ['default', 'error', 'hover', 'focus', 'focus-hover', 'selection', 'selection-hover', 'disabled'], filled: [false, true] },
    nodes: {
      default: { empty: '1:13680', filled: '1:13692' },
      error: { empty: '1:13685', filled: '1:13697' },
      hover: { empty: '1:13704', filled: '1:13709' },
      focus: { empty: '1:13714', filled: '1:13727' },
      'focus-hover': { empty: '1:13720', filled: '1:13732' },
      selection: { filled: '1:13741' },
      'selection-hover': { filled: '1:13747' },
      disabled: { empty: '1:13754', filled: '1:13759' },
    },
  },
  select: {
    componentSet: '1:13092',
    frame: { width: 240, height: 36, radius: 10 },
    axes: { state: ['default', 'hover', 'hover-selected', 'selected', 'disabled'], selected: [false, true] },
    nodes: {
      default: { empty: '1:13093', selected: '1:13097' },
      hover: { empty: '1:13101', selected: '1:13105' },
      'hover-selected': { empty: '1:13121', selected: '1:13111' },
      selected: { empty: '1:13117', selected: '1:13125' },
      disabled: { empty: '1:13129', selected: '1:13133' },
    },
  },
  checkbox: {
    componentSet: '1:13929',
    frame: { width: 16, height: 16, radius: 4 },
    axes: { state: ['default', 'hover', 'disabled'], checked: [false, true], indeterminate: [false, true] },
    nodes: {
      default: { unchecked: '1:13930', checked: '1:13936', indeterminate: '1:13945' },
      hover: { unchecked: '1:13932', checked: '1:13939', indeterminate: '1:13948' },
      disabled: { unchecked: '1:13934', checked: '1:13942', indeterminate: '1:13951' },
    },
  },
  datePicker: {
    componentSet: '1:14915',
    frame: { width: 240, height: 36, radius: 10 },
    axes: { state: ['default', 'hover', 'selected'], selected: [false, true] },
    nodes: {
      default: { empty: '1:14916', selected: '1:14923' },
      hover: { empty: '1:14930', selected: '1:14937' },
      selected: { empty: '1:14946', selected: '1:14953' },
    },
  },
  dropdownList: {
    componentSet: '1:13213',
    axes: { count: [1, 2, 3, 4, 5, 6, 7, '7+'], search: [false, true], loading: [false, true], noResults: [false, true], empty: [false, true] },
    nodes: {
      1: '1:13214', 2: '1:13216', 3: '1:13219', 4: '1:13223', 5: '1:13228', 6: '1:13237', 7: '1:13244', '7+': '1:13252',
      search: '1:13261', loading: '1:13274', noResults: '1:13288', empty: '1:13234',
      item: '1:13193', itemHover: '1:13197', itemSelected: '1:13201', itemHoverSelected: '1:13207',
    },
  },
  radio: {
    componentSet: '1:13916',
    frame: { width: 16, height: 16, radius: 9999 },
    axes: { state: ['default', 'hover', 'disabled'], checked: [false, true] },
    nodes: {
      default: { unchecked: '1:13917', checked: '1:13923' },
      hover: { unchecked: '1:13919' },
      disabled: { unchecked: '1:13921', checked: '1:13926' },
    },
  },
  search: {
    componentSet: '1:13137',
    frame: { width: 240, height: 36, radius: 10 },
    axes: { state: ['default', 'hover', 'selection-text', 'selected', 'disabled'], searched: [false, true] },
    nodes: {
      default: { empty: '1:13138', filled: '1:13146' },
      disabled: { empty: '1:13142' },
      hover: { empty: '1:13152', filled: '1:13156' },
      'selection-text': { filled: '1:13162' },
      selected: { empty: '1:13169', filled: '1:13175' },
    },
  },
  slider: {
    componentSet: '1:14441',
    axes: { state: ['default', 'hover', 'pressed', 'disabled'] },
    nodes: { default: '1:14442', hover: '1:14444', pressed: '1:14446', disabled: '144:4254' },
  },
  switch: {
    componentSet: '1:15276',
    axes: { state: ['default', 'hover', 'disabled'], checked: [false, true] },
    nodes: {
      default: { unchecked: '1:15277', checked: '1:15283' },
      hover: { unchecked: '1:15279', checked: '1:15285' },
      disabled: { unchecked: '1:15281', checked: '1:15287' },
    },
  },
  menuItem: {
    componentSet: '1:16089',
    axes: { state: ['default', 'hover', 'selected'] },
    nodes: {
      default: '1:16090',
      hover: '1:16093',
      selected: '1:16096',
    },
  },
  scrollbar: {
    componentSet: '1:13297',
    axes: { state: ['default', 'hover'], horizontal: [false, true] },
    nodes: { 'default-vertical': '1:13298', 'hover-vertical': '1:13300', 'default-horizontal': '1:13302', 'hover-horizontal': '1:13304' },
  },
  formLabel: {
    componentSet: '1:13817',
    axes: { required: [false, true], help: [false, true], bold: [false, true] },
    nodes: {
      'false-false-false': '1:13818', 'true-false-false': '1:13821', 'false-true-false': '1:13824', 'true-true-false': '1:13828',
      'false-true-true': '1:13832', 'true-true-true': '1:13836', 'true-false-true': '1:13840', 'false-false-true': '1:13843',
    },
  },
  tabs: {
    componentSet: '1:13069',
    frame: { medium: { width: 29, height: 40 }, small: { width: 25, height: 38 } },
    axes: { state: ['default', 'hover', 'selected'], size: ['medium', 'small'] },
    nodes: {
      'medium-default': '1:13070', 'medium-hover': '1:13072', 'medium-selected': '1:13074',
      'small-default': '1:13076', 'small-hover': '1:13078', 'small-selected': '1:13080',
    },
  },
  textTabs: {
    componentSet: '975:5738',
    frame: { small: { width: 25, height: 38 } },
    axes: { state: ['default', 'hover', 'selected'] },
    nodes: { default: '1:13082', hover: '1:13084', selected: '1:13086' },
  },
  capsuleTabs: {
    componentSet: '1:14105',
    axes: { state: ['default', 'hover', 'selected'], size: ['large', 'small'], theme: ['dark', 'white', 'gray'] },
    nodes: {
      'large-dark-default': '1:14106', 'large-dark-hover': '1:14109', 'large-dark-selected': '1:14112',
      'small-dark-default': '1:14115', 'small-dark-hover': '1:14118', 'small-dark-selected': '1:14121',
      // The Figma variant property is the source of truth here. The visual
      // theme labels are intentionally not inferred from the screenshot.
      'small-gray-default': '1:14124', 'small-gray-hover': '1:14127', 'small-gray-selected': '1:14130',
      'small-white-default': '1:14133', 'small-white-hover': '1:14136', 'small-white-selected': '1:14139',
    },
  },
  capsuleTabsGroups: {
    nodes: {
      large: { frame: '975:5821', selected: '975:5739', default: ['975:5747', '975:5761'] },
      small: { frame: '975:5822', selected: '975:5775', default: ['975:5783'] },
      gray: { frame: '975:5823', selected: '975:5640', default: ['975:5641', '975:5642'] },
      white: { frame: '994:6604', selected: '994:6574', default: ['994:6590', '994:6582'] },
    },
  },
  badge: { componentSet: '5:4091', axes: { color: ['blue', 'orange'] }, nodes: { blue: '5:4089', orange: '5:4088' } },
  stepper: {
    componentSet: '1:15132',
    axes: { direction: ['up', 'down'], state: ['default', 'hover', 'disabled'] },
    nodes: { 'up-default': '1:15133', 'up-hover': '1:15135', 'up-disabled': '1:15137', 'down-default': '1:15139', 'down-hover': '1:15141', 'down-disabled': '1:15143' },
  },
  inputNumber: {
    componentSet: '1:15026',
    frame: { width: 240, height: 36, radius: 10 },
    axes: { state: ['default', 'hover', 'focus', 'focus-hover', 'selection', 'selection-hover', 'disabled'], filled: [false, true], suffix: [true] },
    nodes: {
      default: { empty: '1:15027', filled: '1:15033' },
      hover: { empty: '1:15039', filled: '1:15049' },
      focus: { empty: '1:15059', filled: '1:15079' },
      'focus-hover': { empty: '1:15067', filled: '1:15087' },
      selection: { filled: '1:15099' },
      'selection-hover': { filled: '1:15107' },
      disabled: { empty: '1:15119', filled: '1:15125' },
    },
    inputNodes: {
      'default-empty': '1:15028', 'default-filled': '1:15034',
      'hover-empty': '1:15040', 'hover-filled': '1:15050',
      'focus-empty': '1:15060', 'focus-filled': '1:15080',
      'focus-hover-empty': '1:15068', 'focus-hover-filled': '1:15088', 'selection-filled': '1:15100',
      'selection-hover-filled': '1:15108', 'disabled-empty': '1:15120', 'disabled-filled': '1:15126',
    },
    suffixNodes: {
      'default-empty': '1:15031', 'default-filled': '1:15037',
      'hover-empty': '1:15047', 'hover-filled': '1:15057',
      'focus-empty': '1:15065', 'focus-filled': '1:15085',
      'focus-hover-empty': '1:15077', 'focus-hover-filled': '1:15097', 'selection-filled': '1:15105',
      'selection-hover-filled': '1:15117', 'disabled-empty': '1:15123', 'disabled-filled': '1:15130',
    },
    stepperNodes: {
      'hover-empty-up': '1:15045', 'hover-empty-down': '1:15046',
      'hover-filled-up': '1:15055', 'hover-filled-down': '1:15056',
      'focus-hover-empty-up': '1:15075', 'focus-hover-empty-down': '1:15076',
      'focus-hover-filled-up': '1:15095', 'focus-hover-filled-down': '1:15096',
      'selection-hover-filled-up': '1:15115', 'selection-hover-filled-down': '1:15116',
    },
  },
  colorPicker: {
    componentSet: '185:10905',
    axes: { state: ['default', 'hover', 'selected'], smartMatch: [false, true], toolbar: [false, true] },
    nodes: { default: '185:10906', hover: '185:10908', selected: '185:10910', 'smart-default': '185:10912', 'smart-hover': '185:10915', 'smart-selected': '185:10918', 'toolbar-default': '195:2997', 'toolbar-hover': '195:2999', 'toolbar-selected': '195:3001' },
  },
  colorPanel: {
    componentSet: '99:4486',
    axes: { opacity: [false, true], presets: [false, true] },
    nodes: { 'true-true': '99:4487', 'false-false': '99:4514' },
  },
  radioOption: {
    componentSet: '1:13846', frame: { width: 450, height: 62 },
    axes: { state: ['default', 'hover', 'disabled'], checked: [false, true] },
    nodes: { defaultUnchecked: '1:13847', hoverUnchecked: '1:13852', disabledUnchecked: '1:13856', defaultChecked: '1:13861', disabledChecked: '1:13866' },
  },
  checkboxOption: {
    componentSet: '1:13871', frame: { width: 794, height: 62 },
    axes: { state: ['default', 'hover', 'disabled'], checked: [false, true], indeterminate: [false, true] },
    nodes: {
      defaultUnchecked: '1:13872', hoverUnchecked: '1:13877', disabledUnchecked: '1:13881',
      defaultChecked: '1:13886', hoverChecked: '1:13891', disabledChecked: '1:13896',
      defaultIndeterminate: '1:13901', hoverIndeterminate: '1:13906', disabledIndeterminate: '1:13911',
    },
  },
  calendarCell: {
    componentSet: '1:14871', frame: { width: 316, height: 132 },
    axes: { state: ['default', 'hover', 'range-start', 'in-range', 'range-end', 'extra', 'disabled'] },
    nodes: { default: '1:14872', 'range-start': '1:14875', 'in-range': '1:14878', 'range-end': '1:14881', extra: '1:14884', hover: '1:14887', 'hover-range-start': '1:14890', 'hover-in-range': '1:14893', 'hover-range-end': '1:14896', 'hover-extra': '1:14899' },
  },
  yearCell: { componentSet: '1:14902', frame: { width: 300, height: 68 }, axes: { state: ['default', 'hover', 'selected', 'disabled'] }, nodes: { default: '1:14903', hover: '1:14906', selected: '1:14909', disabled: '1:14912' } },
  dateMenu: { componentSet: '1:14529', frame: { width: 568, height: 344 }, axes: { mode: ['month', 'year', 'month-select'] }, nodes: { month: '1:14530', year: '1:14677', 'month-select': '1:14774' } },
  rangeSlider: { componentSet: '1:15002', frame: { width: 266, height: 240 }, axes: { orientation: ['horizontal', 'vertical'] }, nodes: { vertical: '1:15003', horizontal: '1:15007' } },
  clearButton: { componentSet: '1:13182', frame: { width: 16, height: 16 }, axes: { state: ['default', 'hover'] }, nodes: { default: '1:13183', hover: '1:13186' } },
  table: {
    page: '798:1963',
    headerCell: '1:14418',
    contentCell: '1:14421',
    actionButton: '1:14431',
  },
  contentCell: { componentSet: '1:14421', axes: { state: ['default', 'hover', 'selected'] }, nodes: { default: '1:14422', hover: '1:14425', selected: '1:14428' } },
  tableActions: { componentSet: '1:14431', nodes: { 1: '1:14432', 2: '1:14434', 3: '1:14437' } },
  tag: { componentSet: '774:4605', nodes: { orange: '774:4606', red: '774:4608', gray: '774:4610', blue: '774:4612', green: '774:4615' } },
  modal: { componentSet: '1:14448', nodes: { standard: '1:14449', confirm: '1:14461' } },
  message: { componentSet: '1:13968', nodes: { error: '1:13969', success: '1:13972' } },
  tooltip: { componentSet: '1:14064', nodes: {
    'top-center': '1:14065', 'top-right': '1:14070', 'top-left': '1:14075',
    'bottom-left': '1:14080', 'bottom-center': '1:14085', 'bottom-right': '1:14090',
    'left-center': '1:14095', 'right-center': '1:14100',
  } },
  radioGroup: { nodes: { frame: '1000:6838' } },
  title: { componentSet: '1:14142', frame: { width: 2284, height: 60 }, axes: {}, nodes: { frame: '1:14142' } },
  structuralNodes: {
    sideNavigation: '961:5261',
    iconButton: '1:13487', outlineButton: '1:13558', textButton: '1:14161', menu: '1:16089', pagination: '1:14144',
    paginationTotal: '1:14145', paginationPages: '1:14146', paginationPrev: '1:14147', paginationCurrent: '1:14148', paginationPage2: '1:14149', paginationPage3: '1:14150', paginationPage4: '1:14151', paginationPage5: '1:14152', paginationEllipsis: '1:14153', paginationLast: '1:14154', paginationNext: '1:14155', paginationSize: '1:14156', paginationJump: '1:14157', paginationJumpLabel: '1:14158', paginationJumpInput: '1:14159', paginationJumpSuffix: '1:14160',
    textarea: '1:13679', badge: '5:4091', tabs: '1:13069', formLabel: '1:13817', tag: '774:4605', colorPicker: '185:10906',
    colorPanel: '99:4487', scrollbar: '1:13297', option: '1:13192', uploadButton: '1:16430', stepperButton: '1:15132',
    button: '1:13316', tooltip: '1:14065', modal: '1:14449',
  },
} as const;

export function getInputVariantNode(state: InputVariantState, filled: boolean) {
  const variants = figmaVariantMatrix.input.nodes[state] as { empty?: string; filled?: string };
  return (filled ? variants.filled : variants.empty) ?? figmaVariantMatrix.input.nodes.default[filled ? 'filled' : 'empty'];
}

export function getTextareaVariantNode(state: TextareaVariantState, filled: boolean) {
  const variants = figmaVariantMatrix.textarea.nodes[state] as { empty?: string; filled?: string };
  return (filled ? variants.filled : variants.empty) ?? figmaVariantMatrix.textarea.nodes.default[filled ? 'filled' : 'empty'];
}

export function getMenuItemVariantNode(state: MenuItemVariantState) {
  const nodes = figmaVariantMatrix.menuItem.nodes as Record<string, string>;
  return nodes[state] ?? nodes.default;
}

export function getScrollbarVariantNode(state: ScrollbarVariantState, horizontal: boolean) {
  return figmaVariantMatrix.scrollbar.nodes[`${state}-${horizontal ? 'horizontal' : 'vertical'}`];
}

export function getFormLabelVariantNode(required: boolean, help: boolean, bold: boolean) {
  return figmaVariantMatrix.formLabel.nodes[`${required}-${help}-${bold}`];
}

export function getTabVariantNode(state: TabVariantState, size: 'medium' | 'small') {
  const nodes = figmaVariantMatrix.tabs.nodes as Record<string, string>;
  const key = `${size}-${state}`;
  return nodes[key] ?? nodes[`small-${state}`] ?? nodes['medium-default'];
}

export function getTextTabVariantNode(state: TabVariantState) {
  return figmaVariantMatrix.textTabs.nodes[state] ?? figmaVariantMatrix.textTabs.nodes.default;
}

export function getCapsuleTabVariantNode(state: TabVariantState, size: CapsuleTabSize, theme: CapsuleTabTheme) {
  const nodes = figmaVariantMatrix.capsuleTabs.nodes as Record<string, string>;
  return nodes[`${size}-${theme}-${state}`] ?? nodes[`small-${theme}-${state}`] ?? nodes['small-white-default'];
}

export function getCapsuleTabsGroupVariantNode(group: CapsuleTabsGroup, index: number, state: TabVariantState) {
  const groupNodes = figmaVariantMatrix.capsuleTabsGroups.nodes[group];
  if (state === 'selected') return groupNodes.selected;
  return groupNodes.default[index - 1] ?? groupNodes.default[0];
}

export function getBadgeVariantNode(color: 'blue' | 'orange') {
  return figmaVariantMatrix.badge.nodes[color];
}

export function getStepperVariantNode(direction: 'up' | 'down', state: StepperVariantState) {
  return figmaVariantMatrix.stepper.nodes[`${direction}-${state}`];
}

export function getColorPickerVariantNode(state: 'default' | 'hover' | 'selected', smartMatch = false, toolbar = false) {
  const key = `${toolbar ? 'toolbar-' : smartMatch ? 'smart-' : ''}${state}`;
  return (figmaVariantMatrix.colorPicker.nodes as Record<string, string>)[key];
}

export function getColorPanelVariantNode(opacity: boolean, presets: boolean) {
  const nodes = figmaVariantMatrix.colorPanel.nodes as Record<string, string>;
  return nodes[`${opacity}-${presets}`] ?? nodes['false-false'];
}

export function getButtonVariantNode(tone: 'theme' | 'dark' | 'gray' | 'light' | 'plain' | 'red', state: ButtonVariantState, size: 'large' | 'medium') {
  const nodes: Record<string, string> = {
    'theme-default-large': '1:13317', 'theme-hover-large': '1:13320', 'theme-disabled-large': '1:13323', 'theme-loading-large': '1:13326',
    'dark-default-large': '1:13354', 'dark-hover-large': '1:13358', 'dark-disabled-large': '1:13362', 'dark-loading-large': '1:13366',
    'gray-default-large': '1:13395', 'gray-hover-large': '1:13398', 'gray-selected-large': '1:13401', 'gray-disabled-large': '1:13404', 'gray-loading-large': '1:13407',
    'light-default-large': '1:13435', 'light-hover-large': '1:13438', 'light-selected-large': '1:13441', 'light-loading-large': '1:13444',
    'plain-default-large': '1:13472', 'plain-hover-large': '1:13475', 'plain-selected-large': '1:13478',
    'red-default-large': '106:4180', 'red-hover-large': '106:4183', 'red-default-medium': '1:13481', 'red-hover-medium': '1:13484',
  };
  return nodes[`${tone}-${state}-${size}`] ?? nodes[`${tone}-default-${size}`] ?? nodes['theme-default-large'];
}

/** Return a concrete icon wrapper variant. The component-set node itself is not a renderable variant. */
export function getIconWrapperVariantNode(size: number) {
  return ({
    14: '1:13012',
    16: '1:13009',
    18: '1:13006',
    20: '1:13003',
  } as Record<number, string>)[size] ?? '1:13009';
}

/**
 * Resolve the icon-button axes to the verified Figma component variant.
 * Some combinations are intentionally absent from Figma; those fall back to
 * the closest concrete default variant instead of the parent component set.
 */
export function getIconButtonVariantNode({
  state,
  size,
  outlined = false,
  dark = false,
  grayBackground = false,
  theme = false,
  red = false,
  floating = false,
}: {
  state: IconButtonVariantState;
  size: 24 | 28 | 30 | 36;
  outlined?: boolean;
  dark?: boolean;
  grayBackground?: boolean;
  theme?: boolean;
  red?: boolean;
  floating?: boolean;
}) {
  if (size === 24) {
    if (dark) return state === 'hover' ? '1:13538' : '1:13536';
    if (floating) return state === 'hover' ? '1:13510' : '1:13508';
    if (outlined) return state === 'hover' ? '1:13514' : '1:13512';
    if (grayBackground && state === 'hover') return '1:13492';
    if (state === 'selected') return '203:4081';
    if (state === 'disabled') return '28:4075';
    return state === 'hover' ? '1:13490' : '1:13488';
  }

  if (size === 28) {
    if (outlined) return state === 'hover' ? '850:5590' : '850:5588';
    if (state === 'selected') return '1:13498';
    return state === 'hover' ? '1:13496' : '1:13494';
  }

  if (size === 30) {
    if (state === 'selected') return '1:13504';
    if (state === 'disabled') return '1:13506';
    return state === 'hover' ? '1:13502' : '1:13500';
  }

  if (outlined) {
    if (state === 'selected') return '1:13520';
    if (state === 'disabled') return '1:13522';
    return state === 'hover' ? '1:13518' : '1:13516';
  }
  if (dark) {
    if (state === 'disabled') return '1:13544';
    return state === 'hover' ? '1:13542' : '1:13540';
  }
  if (theme) {
    if (state === 'disabled') return '1:13550';
    return state === 'hover' ? '1:13548' : '1:13546';
  }
  if (red) {
    if (state === 'disabled') return '710:4382';
    return state === 'hover' ? '710:4380' : '710:4378';
  }
  if (floating) return state === 'hover' ? '1:13534' : '1:13532';
  if (state === 'selected') return '1:13528';
  if (state === 'disabled') return '1:13530';
  return state === 'hover' ? '1:13526' : '1:13524';
}

export function getOutlineButtonVariantNode(color: 'gray' | 'blue' | 'red', state: 'default' | 'hover' | 'selected' | 'disabled', size: 'large' | 'small', fill: boolean) {
  const nodes: Record<string, string> = {
    'gray-default-large-outline': '1:13559', 'gray-hover-large-outline': '1:13563', 'gray-selected-large-outline': '1:13567', 'gray-selected-large-filled': '1:13571', 'gray-disabled-large-outline': '1:13575',
    'blue-default-large-outline': '1:13579', 'blue-hover-large-outline': '1:13583',
    'red-default-large-outline': '1:13587', 'red-hover-large-outline': '1:13591', 'red-default-small-outline': '1:13595', 'red-hover-small-outline': '1:13599',
  };
  return nodes[`${color}-${state}-${size}-${fill ? 'filled' : 'outline'}`] ?? nodes['gray-default-large-outline'];
}

export function getTextButtonVariantNode(color: 'gray' | 'theme' | 'red', state: 'default' | 'hover' | 'selected' | 'disabled', size: 'large' | 'medium' | 'small', vertical: boolean) {
  const nodes: Record<string, string> = {
    'gray-default-large-horizontal': '1:14162', 'gray-hover-large-horizontal': '1:14166',
    'gray-default-medium-horizontal': '1:14170', 'gray-hover-medium-horizontal': '1:14174', 'gray-selected-medium-horizontal': '1:14178', 'gray-disabled-medium-horizontal': '1:14182',
    'theme-default-medium-horizontal': '1:14185', 'theme-hover-medium-horizontal': '1:14188', 'theme-disabled-medium-horizontal': '1:14191',
    'gray-default-medium-vertical': '1:14194', 'gray-hover-medium-vertical': '1:14198', 'gray-selected-medium-vertical': '1:14202',
    'red-default-medium-horizontal': '1:14206', 'red-hover-medium-horizontal': '1:14209',
    'gray-default-small-horizontal': '1:14212', 'gray-hover-small-horizontal': '1:14216', 'gray-disabled-small-horizontal': '1:14220',
    'theme-default-small-horizontal': '1:14224', 'theme-hover-small-horizontal': '1:14227', 'theme-disabled-small-horizontal': '1:14230',
    'red-default-small-horizontal': '1:14233', 'red-hover-small-horizontal': '1:14236',
  };
  return nodes[`${color}-${state}-${size}-${vertical ? 'vertical' : 'horizontal'}`] ?? nodes['gray-default-medium-horizontal'];
}

export function getSelectVariantNode(state: SelectVariantState, selected: boolean) {
  return figmaVariantMatrix.select.nodes[state][selected ? 'selected' : 'empty'];
}

export function getDropdownListVariantNode({ count, search = false, loading = false, noResults = false, empty = false }: { count: 1 | 2 | 3 | 4 | 5 | 6 | 7 | '7+'; search?: boolean; loading?: boolean; noResults?: boolean; empty?: boolean }) {
  if (empty) return figmaVariantMatrix.dropdownList.nodes.empty;
  if (noResults) return figmaVariantMatrix.dropdownList.nodes.noResults;
  if (loading) return figmaVariantMatrix.dropdownList.nodes.loading;
  if (search) return figmaVariantMatrix.dropdownList.nodes.search;
  return figmaVariantMatrix.dropdownList.nodes[count];
}

export function getDropdownItemVariantNode(state: 'default' | 'hover' | 'selected' | 'hover-selected') {
  return ({
    default: figmaVariantMatrix.dropdownList.nodes.item,
    hover: figmaVariantMatrix.dropdownList.nodes.itemHover,
    selected: figmaVariantMatrix.dropdownList.nodes.itemSelected,
    'hover-selected': figmaVariantMatrix.dropdownList.nodes.itemHoverSelected,
  } as const)[state];
}

export function getCheckboxVariantNode(state: CheckboxVariantState, checked: boolean, indeterminate: boolean) {
  return figmaVariantMatrix.checkbox.nodes[state][indeterminate ? 'indeterminate' : checked ? 'checked' : 'unchecked'];
}

export function getDatePickerVariantNode(state: DatePickerVariantState, selected: boolean) {
  return figmaVariantMatrix.datePicker.nodes[state][selected ? 'selected' : 'empty'];
}

export function getRadioVariantNode(state: RadioVariantState, checked: boolean) {
  const variants = figmaVariantMatrix.radio.nodes[state] as { unchecked?: string; checked?: string };
  return (checked ? variants.checked : variants.unchecked) ?? figmaVariantMatrix.radio.nodes.default[checked ? 'checked' : 'unchecked'];
}

export function getSearchVariantNode(state: SearchVariantState, filled: boolean) {
  const variants = figmaVariantMatrix.search.nodes[state] as { empty?: string; filled?: string };
  return (filled ? variants.filled : variants.empty) ?? figmaVariantMatrix.search.nodes.default[filled ? 'filled' : 'empty'];
}

export function getSliderVariantNode(state: SliderVariantState) {
  return figmaVariantMatrix.slider.nodes[state];
}

export function getSwitchVariantNode(state: SwitchVariantState, checked: boolean) {
  return figmaVariantMatrix.switch.nodes[state][checked ? 'checked' : 'unchecked'];
}

export function getInputNumberVariantNode(state: 'default' | 'hover' | 'focus' | 'focus-hover' | 'selection' | 'selection-hover' | 'disabled', filled: boolean) {
  const nodes = figmaVariantMatrix.inputNumber.nodes as Record<string, Record<string, string>>;
  return nodes[state]?.[filled ? 'filled' : 'empty'] ?? nodes.default.empty;
}

export function getInputNumberInputNode(state: 'default' | 'hover' | 'focus' | 'focus-hover' | 'selection' | 'selection-hover' | 'disabled', filled: boolean) {
  const nodes = figmaVariantMatrix.inputNumber.inputNodes as Record<string, string>;
  return nodes[`${state}-${filled ? 'filled' : 'empty'}`] ?? nodes['default-empty'];
}

export function getInputNumberSuffixNode(state: 'default' | 'hover' | 'focus' | 'focus-hover' | 'selection' | 'selection-hover' | 'disabled', filled: boolean) {
  const nodes = figmaVariantMatrix.inputNumber.suffixNodes as Record<string, string>;
  return nodes[`${state}-${filled ? 'filled' : 'empty'}`] ?? nodes['default-empty'];
}

export function getInputNumberStepperNode(state: 'hover' | 'focus-hover' | 'selection-hover', direction: 'up' | 'down', filled: boolean) {
  const nodes = figmaVariantMatrix.inputNumber.stepperNodes as Record<string, string>;
  return nodes[`${state}-${filled ? 'filled' : 'empty'}-${direction}`] ?? nodes[`hover-filled-${direction}`];
}

export function getRadioOptionVariantNode(state: RadioVariantState, checked: boolean) {
  const nodes: Record<string, string> = {
    'default-false': figmaVariantMatrix.radioOption.nodes.defaultUnchecked,
    'hover-false': figmaVariantMatrix.radioOption.nodes.hoverUnchecked,
    'disabled-false': figmaVariantMatrix.radioOption.nodes.disabledUnchecked,
    'default-true': figmaVariantMatrix.radioOption.nodes.defaultChecked,
    'disabled-true': figmaVariantMatrix.radioOption.nodes.disabledChecked,
  };
  return nodes[`${state}-${checked}`] ?? nodes[checked ? 'default-true' : 'default-false'];
}

export function getCheckboxOptionVariantNode(state: CheckboxVariantState, checked: boolean, indeterminate: boolean) {
  const nodes: Record<string, string> = {
    'default-unchecked': figmaVariantMatrix.checkboxOption.nodes.defaultUnchecked,
    'hover-unchecked': figmaVariantMatrix.checkboxOption.nodes.hoverUnchecked,
    'disabled-unchecked': figmaVariantMatrix.checkboxOption.nodes.disabledUnchecked,
    'default-checked': figmaVariantMatrix.checkboxOption.nodes.defaultChecked,
    'hover-checked': figmaVariantMatrix.checkboxOption.nodes.hoverChecked,
    'disabled-checked': figmaVariantMatrix.checkboxOption.nodes.disabledChecked,
    'default-indeterminate': figmaVariantMatrix.checkboxOption.nodes.defaultIndeterminate,
    'hover-indeterminate': figmaVariantMatrix.checkboxOption.nodes.hoverIndeterminate,
    'disabled-indeterminate': figmaVariantMatrix.checkboxOption.nodes.disabledIndeterminate,
  };
  return nodes[`${state}-${indeterminate ? 'indeterminate' : checked ? 'checked' : 'unchecked'}`] ?? nodes['default-unchecked'];
}

export function getCalendarCellVariantNode(state: string) {
  const nodes = figmaVariantMatrix.calendarCell.nodes as Record<string, string>;
  return nodes[state] ?? nodes.default;
}

export function getYearCellVariantNode(state: 'default' | 'hover' | 'selected' | 'disabled') {
  return figmaVariantMatrix.yearCell.nodes[state];
}

export function getDateMenuVariantNode(mode: 'month' | 'year' | 'month-select') {
  return figmaVariantMatrix.dateMenu.nodes[mode];
}

export function getRangeSliderVariantNode(vertical: boolean) {
  return figmaVariantMatrix.rangeSlider.nodes[vertical ? 'vertical' : 'horizontal'];
}

export function getClearButtonVariantNode(state: 'default' | 'hover') {
  return figmaVariantMatrix.clearButton.nodes[state];
}

export function getContentCellVariantNode(state: 'default' | 'hover' | 'selected') {
  return figmaVariantMatrix.contentCell.nodes[state];
}

export function getTableVariantNode(part: 'page' | 'headerCell' | 'contentCell' | 'actionButton') {
  return figmaVariantMatrix.table[part];
}
