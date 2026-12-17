import figmaVariableData from './figmaVariables.full.json';
import { figmaUsesPixels } from './figmaTokens';

type FigmaVariableRecord = (typeof figmaVariableData.records)[number];

export type DesignVariable = {
  name: string;
  category: string;
  value: string | number;
  path: string;
  description: string;
  figmaId: string;
  type: FigmaVariableRecord['type'];
  resolvedValue: string | number | null;
  alias: string | null;
  codeSyntax: string | null;
  scopes: string[];
  references: Array<{ name: string; codeSyntax: string | null; description: string }>;
};

export type DesignVariableGroup = {
  key: string;
  label: string;
  description: string;
  mode: string;
  items: DesignVariable[];
};

const collectionKey = (name: string) => name.split(' ')[0].replace(/[^a-z0-9-]/gi, '-').toLowerCase();

const formatFloat = (record: FigmaVariableRecord) => {
  const value = Number(record.resolvedValue ?? record.value ?? 0);
  return figmaUsesPixels(record) ? `${value}px` : value;
};

const getCategory = (record: FigmaVariableRecord) => {
  const name = record.name;
  const key = name.match(/(\d+)$/)?.[1] || name.split('/').pop() || '';
  if (name.startsWith('基础投影/')) return '阴影';
  if (name.startsWith('主题色/')) return '主色';
  if (name.startsWith('功能色/')) {
    return ({ '1': '成功色', '2': '错误色', '3': '警示色', '4': '警示色', '5': '数据色', '6': '数据色' } as Record<string, string>)[key] || '数据色';
  }
  if (name.startsWith('背景色/') || (name.includes('/gray/') && key === '7') || name.includes('/common/white')) return '背景颜色';
  if (name.includes('/gray/') && ['4', '5', '6'].includes(key)) return '填充颜色';
  if (name.startsWith('灰度色/')) return ['1', '2', '3'].includes(key) ? '文字颜色' : key === '7' ? '背景颜色' : '填充颜色';
  if (name.startsWith('边框/')) return '边框颜色';
  if (name.startsWith('文本颜色/') || name.startsWith('图标颜色/') || (name.includes('/gray/') && ['1', '2', '3'].includes(key)) || name.includes('/common/black')) return '文字颜色';
  if (name.includes('/brand/')) return '主色';
  if (name.includes('/status/success')) return '成功色';
  if (name.includes('/status/warning') || name.includes('/status/caution')) return '警示色';
  if (name.includes('/status/error')) return '错误色';
  if (name.includes('/status/info') || name.includes('/status/accent')) return '数据色';
  if (name.includes('/success/')) return '成功色';
  if (name.includes('/warning/') || name.includes('/caution/')) return '警示色';
  if (name.includes('/error/')) return '错误色';
  if (name.includes('/info/') || name.includes('/progress/')) return '数据色';
  if (name.includes('/accent/') || name.includes('/auxiliary/') || name.startsWith('辅助色/')) return '数据色';
  if (name.startsWith('遮罩/')) return '背景颜色';
  if (record.collection === 'font 字体') {
    if (name.startsWith('font/family-')) return '字体';
    if (name.startsWith('font-style/')) return '字重';
    if (name.startsWith('font-size/')) return '字体大小';
    if (name.startsWith('line-height/')) return '行高';
  }
  if (record.collection === 'radius 圆角') return '边框圆角';
  if (record.collection === 'size 尺寸' && name.startsWith('control/')) return '组件尺寸';
  if (record.collection === 'size 尺寸') return '尺寸';
  return '尺寸';
};

const getUsageDescription = (record: FigmaVariableRecord, category: string) => {
  const name = record.name;
  const valueKey = name.match(/(\d+)$/)?.[1] || name.split('/').pop() || '';
  if (category === '主色') {
    const usage: Record<string, string> = { '1': '常规', '2': '悬浮（hover）', '3': '点击（click）', '4': '特殊场景', '5': '浅色/白底悬浮' };
    const semanticUsage: Record<string, string> = { 'brand-color': '品牌主色，用于主要操作与选中状态', 'brand-color-hover': '主要操作的悬停状态', 'brand-color-disabled': '主要操作的禁用状态', 'brand-color-focus': '主要操作的聚焦状态', 'brand-color-light-hover': '浅色品牌背景的悬停状态', 'brand-color-light': '品牌浅色背景，用于弱强调区域' };
    return semanticUsage[valueKey] || usage[valueKey] || '品牌色';
  }
  if (category === '成功色') return '成功状态';
  if (category === '警示色') return '警示状态';
  if (category === '错误色') return '错误状态';
  if (category === '数据色') {
    const source = record.alias ?? name;
    if (source === '基础色/status/info') return '链接、信息提示和配音轨道';
    if (source === '基础色/status/accent') return '数据展示和课件轨道';
    return '数据展示和辅助信息';
  }
  if (category === '文字颜色') {
    const textUsage: Record<string, string> = { primary: '主要文字，用于标题与正文', secondary: '次要文字，用于辅助说明', placeholder: '占位文字与弱提示信息', disabled: '禁用状态文字', brand: '品牌色文字，用于链接与强调', anti: '深色背景上的反色文字' };
    const iconUsage: Record<string, string> = { primary: '主要图标', secondary: '次要图标', disabled: '禁用状态图标', brand: '品牌色图标' };
    if (name.startsWith('文本颜色/')) return textUsage[valueKey.replace('text-color-', '')] || '文字颜色';
    if (name.startsWith('图标颜色/')) return iconUsage[valueKey.replace('icon-color-', '')] || '图标颜色';
    if (name.includes('/common/black')) return '深色文字';
    return valueKey === '1' ? '强调/正文标题' : valueKey === '2' ? '次强调/正文标题' : valueKey === '3' ? '次要信息' : '置灰信息';
  }
  if (category === '背景颜色') return name.startsWith('遮罩/') ? '遮罩层' : name.includes('page') || valueKey === '7' ? '整体背景色' : name.includes('hover') || valueKey === '5' ? '常规/白底悬浮' : '容器背景';
  if (category === '填充颜色') return valueKey === '5' ? '浅色/白底悬浮' : '常规填充';
  if (category === '边框颜色') return name.endsWith('subtle') ? '弱分隔线与轻量边框' : name.endsWith('strong') ? '强调边界与交互轮廓' : name.endsWith('brand') ? '选中与聚焦状态的品牌边框' : '输入框、按钮等组件的默认边框';
  if (category === '阴影') {
    const shadowPart = name.split('/')[1] || '';
    const field = valueKey === 'color' ? '颜色' : valueKey === 'offset-x' ? '水平偏移' : valueKey === 'offset-y' ? '垂直偏移' : valueKey === 'blur' ? '模糊半径' : '扩散半径';
    return `${shadowPart}的${field}`;
  }
  if (category === '边框圆角') return valueKey === 'full' ? '圆角-全圆角' : '圆角-常规';
  if (category === '组件尺寸') return '组件尺寸';
  if (category === '尺寸') return name.startsWith('space/') ? '间距' : name.startsWith('icon/') ? '图标尺寸' : '基础尺寸';
  if (category === '字体') return name.includes('numeric') ? '数字内容字体' : '界面主字体';
  if (category === '字重') return name.endsWith('regular') ? '常规字重' : name.endsWith('semibold') ? '半粗字重' : '粗体字重';
  if (category === '字体大小') return '文字字号';
  if (category === '行高') return '文字行高';
  return record.description || '设计变量';
};

const toItem = (record: FigmaVariableRecord): DesignVariable => {
  const resolvedValue = record.resolvedValue;
  const alias = record.alias;
  const category = getCategory(record);
  const themeName = record.name.match(/^基础色\/brand\/(\d)$/);
  const displayName = themeName ? `主题色/主题色${themeName[1]}` : record.name;
  const value = record.type === 'COLOR'
    ? (alias ? `${alias} → ${resolvedValue ?? record.value}` : String(resolvedValue ?? record.value))
    : record.type === 'FLOAT'
      ? formatFloat(record)
      : String(record.value ?? '');

  return {
    name: displayName,
    category,
    value,
    path: `Figma ${record.figmaId}${record.codeSyntax ? ` · ${record.codeSyntax}` : ''}`,
    description: getUsageDescription(record, category),
    figmaId: record.figmaId,
    type: record.type,
    resolvedValue,
    alias,
    codeSyntax: record.codeSyntax,
    scopes: record.scopes,
    references: [{ name: record.name, codeSyntax: record.codeSyntax, description: getUsageDescription(record, category) }],
  };
};

const records = figmaVariableData.records as FigmaVariableRecord[];
const categoryOrder = ['主色', '成功色', '警示色', '错误色', '数据色', '边框颜色', '填充颜色', '文字颜色', '背景颜色', '字体', '字重', '字体大小', '行高', '尺寸', '组件尺寸', '边框宽度', '边框圆角', '阴影'];
const categoryKeys: Record<string, string> = { '主色': 'primary', '成功色': 'success', '警示色': 'warning', '错误色': 'error', '数据色': 'data', '边框颜色': 'border-color', '填充颜色': 'fill-color', '文字颜色': 'text-color', '背景颜色': 'background-color', '字体': 'font-family', '字重': 'font-weight', '字体大小': 'font-size', '行高': 'line-height', '尺寸': 'size', '组件尺寸': 'component-size', '边框宽度': 'border-width', '边框圆角': 'border-radius', '阴影': 'shadow' };
const mergeableCategories = new Set(['主色', '成功色', '警示色', '错误色', '数据色', '边框颜色', '填充颜色', '文字颜色', '背景颜色', '尺寸']);

const mergeItems = (items: DesignVariable[]) => {
  const merged = new Map<string, DesignVariable>();
  for (const item of items) {
    if (!mergeableCategories.has(item.category)) {
      merged.set(`${item.figmaId}`, item);
      continue;
    }
    const valueKey = `${item.category}:${item.type}:${String(item.resolvedValue ?? item.value)}`;
    const previous = merged.get(valueKey);
    if (!previous) {
      merged.set(valueKey, item);
      continue;
    }
    const codeSyntaxes = Array.from(new Set([previous.codeSyntax, item.codeSyntax].filter(Boolean)));
    merged.set(valueKey, {
      ...previous,
      references: [...previous.references, ...item.references],
      codeSyntax: codeSyntaxes.join(' / ') || null,
    });
  }
  return Array.from(merged.values());
};

export const suKeDesignVariableGroups: DesignVariableGroup[] = Array.from(
  records.reduce((groups, record) => {
    const item = toItem(record);
    const existing = groups.get(item.category) ?? {
      key: categoryKeys[item.category] || collectionKey(item.category),
      label: item.category,
      description: '',
      mode: record.mode,
      items: [],
    };
    existing.items.push(item);
    groups.set(item.category, existing);
    return groups;
  }, new Map<string, DesignVariableGroup>()).values(),
).sort((a, b) => categoryOrder.indexOf(a.label) - categoryOrder.indexOf(b.label));

for (const group of suKeDesignVariableGroups) group.items = mergeItems(group.items);

export const suKeDesignVariableCount = suKeDesignVariableGroups.reduce((total, group) => total + group.items.length, 0);
export const suKeFigmaVariableCount = figmaVariableData.source.variableCount;
// A value-only sync does not rerun the document-wide usage audit.
export const suKeDirectlyBoundVariableCount: number | null = null;
