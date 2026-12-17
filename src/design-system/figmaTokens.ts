import data from './figmaVariables.full.json';

// Only each collection's default mode belongs in the default CSS theme.
const defaults = new Map(data.collections.map(collection => [collection.id, collection.defaultModeId]));
const records = data.records.filter(record => record.modeId === defaults.get(record.collectionId));
const byName = new Map(records.map(record => [record.name, record]));

export const figmaString = (name: string): string => {
  const value = byName.get(name)?.resolvedValue;
  if (typeof value !== 'string') throw new Error(`Missing Figma string token: ${name}`);
  return value;
};

export const figmaNumber = (name: string): number => {
  const value = byName.get(name)?.resolvedValue;
  if (typeof value !== 'number') throw new Error(`Missing Figma number token: ${name}`);
  return value;
};

export const figmaFontWeight = (name: string): number => {
  const style = figmaString(name);
  const weight = ({ Regular: 400, Semibold: 600 } as Record<string, number>)[style];
  if (!weight) throw new Error(`Unknown Figma font weight: ${style}`);
  return weight;
};

export const figmaShadow = (name: string): string => {
  const prefix = `基础投影/${name}`;
  return `${figmaNumber(`${prefix}/offset-x`)}px ${figmaNumber(`${prefix}/offset-y`)}px ${figmaNumber(`${prefix}/blur`)}px ${figmaNumber(`${prefix}/spread`)}px ${figmaString(`${prefix}/color`)}`;
};

export const figmaUsesPixels = (record: (typeof data.records)[number]) => record.type === 'FLOAT' && (
  record.collection === 'size 尺寸' || record.collection === 'radius 圆角' ||
  record.scopes.some(scope => ['WIDTH_HEIGHT', 'GAP', 'CORNER_RADIUS', 'FONT_SIZE', 'LINE_HEIGHT', 'EFFECT_FLOAT', 'STROKE_FLOAT'].includes(scope))
);

// Expose the exact WEB references copied from the variable catalog at runtime.
export const figmaCssVars = Object.fromEntries(records.flatMap(record => {
  const property = record.codeSyntax?.match(/^var\((--[\w-]+)\)$/)?.[1];
  if (!property) return [];
  const target = record.alias ? byName.get(record.alias)?.codeSyntax : null;
  const value = target ?? (record.scopes.includes('FONT_STYLE')
    ? String(figmaFontWeight(record.name))
    : `${record.resolvedValue}${figmaUsesPixels(record) ? 'px' : ''}`);
  return [[property, value]];
}));
