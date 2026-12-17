import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const strict = process.argv.includes('--strict');
const matrixPath = path.join(root, 'src/figmaVariantMatrix.ts');
const componentPaths = [
  path.join(root, 'src/components/SpecComponents.tsx'),
  path.join(root, 'src/components/FoundationComponents.tsx'),
];
const protocolPath = path.join(root, 'src/design-system/figma-1to1-protocol.md');
const evidenceRoot = path.join(root, 'design-qa');
const requiredEvidenceFiles = [
  'source-manifest.json',
  'variant-registry.json',
  'token-provenance.json',
  'asset-map.json',
  'qa-results.json',
];

const requiredMatrixEntries = [
  'input', 'inputNumber', 'textarea', 'select', 'checkbox', 'datePicker', 'dropdownList', 'radio', 'search',
  'slider', 'switch', 'radioOption', 'checkboxOption',
  'calendarCell', 'yearCell', 'dateMenu', 'rangeSlider', 'clearButton',
  'contentCell', 'title', 'menuItem', 'scrollbar', 'formLabel', 'tabs', 'badge', 'stepper', 'colorPicker', 'colorPanel',
];

const issues = [];
const warnings = [];
const read = (file) => fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
const matrix = read(matrixPath);
const components = componentPaths.map(read).join('\n');
const protocol = read(protocolPath);

if (!matrix) issues.push(`missing matrix: ${path.relative(root, matrixPath)}`);
if (!protocol.includes('variant-registry.json') || !protocol.includes('qa-results.json') || !protocol.includes('audit:visual:strict')) {
  issues.push('protocol does not define the required evidence artifacts');
}
const visualManifestPath = path.join(evidenceRoot, 'visual-regression.json');
if (!fs.existsSync(visualManifestPath)) {
  issues.push('visual regression manifest missing: design-qa/visual-regression.json');
} else {
  try {
    const visualManifest = JSON.parse(fs.readFileSync(visualManifestPath, 'utf8'));
    if (!Array.isArray(visualManifest.pairs) || visualManifest.pairs.length === 0) {
      issues.push('visual regression manifest has no reference/implementation pairs');
    }
    if (visualManifest.captureContract?.browserSessionCaptureIsNotPixelEvidence !== true) {
      warnings.push('visual regression manifest must explicitly reject browser-session captures as pixel evidence');
    }
  } catch {
    issues.push('visual regression manifest is not valid JSON: design-qa/visual-regression.json');
  }
}
for (const file of requiredEvidenceFiles) {
  const artifactPath = path.join(evidenceRoot, file);
  if (!fs.existsSync(artifactPath)) {
    issues.push(`evidence artifact missing: design-qa/${file}`);
    continue;
  }
  try {
    const artifact = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));
    if (artifact.status !== 'verified') issues.push(`evidence artifact is not verified: design-qa/${file}`);
  } catch {
    issues.push(`evidence artifact is not valid JSON: design-qa/${file}`);
  }
}

for (const key of requiredMatrixEntries) {
  const entry = new RegExp(`^  ${key}: \\{`, 'm').test(matrix);
  if (!entry) issues.push(`matrix entry missing: ${key}`);
}

// A component-set ID is not a variant ID. Entries with axes but no node map
// cannot provide traceable DOM evidence and remain incomplete until filled.
const entryPattern = /^  ([A-Za-z][A-Za-z0-9]*): \{([\s\S]*?)(?=^  [A-Za-z][A-Za-z0-9]*: \{|^\} as const;)/gm;
for (const match of matrix.matchAll(entryPattern)) {
  const [, key, body] = match;
  if (body.includes('axes:') && !body.includes('nodes:')) {
    issues.push(`state entry has no variant node map: ${key}`);
  }
}

// Helper functions repeat lookup IDs intentionally. Duplicate validation
// applies to the declarative matrix only, not implementation fallbacks.
const declarativeMatrix = matrix.split('export function ')[0];
const declarativeNodeIds = [...declarativeMatrix.matchAll(/["'](\d+:\d+)["']/g)].map((match) => match[1]);
// structuralNodes is an implementation lookup index, not a variant declaration.
// Its IDs intentionally repeat verified nodes and must not trigger duplicate warnings.
const variantOnlyMatrix = declarativeMatrix
  .replace(/componentSet:\s*['"]\d+:\d+['"]/g, '')
  .replace(/\n  structuralNodes:[\s\S]*?\n  },\n}/, '\n}');
const variantNodeIds = [...variantOnlyMatrix.matchAll(/["'](\d+:\d+)["']/g)].map((match) => match[1]);
const duplicateIds = [...new Set(variantNodeIds.filter((id, index) => variantNodeIds.indexOf(id) !== index))];
for (const id of duplicateIds) warnings.push(`node ID appears more than once in matrix: ${id}`);

const matrixIds = new Set(declarativeNodeIds);
for (const match of components.matchAll(/data-figma-node=\{?['"](\d+:\d+)['"]\}?/g)) {
  if (!matrixIds.has(match[1])) warnings.push(`component uses an unmapped node ID: ${match[1]}`);
}

for (const [index, line] of components.split('\n').entries()) {
  if (/#[0-9A-Fa-f]{3,8}|rgba?\(/.test(line) && !line.includes('style={{ background: color')) {
    warnings.push(`visual literal outside token layer: component line ${index + 1}`);
  }
}

const report = {
  status: issues.length ? 'incomplete' : warnings.length ? 'review' : 'verified',
  strict,
  matrix: path.relative(root, matrixPath),
  requiredMatrixEntries,
  issues,
  warnings,
};

console.log(JSON.stringify(report, null, 2));
if (strict && (issues.length || warnings.length)) process.exitCode = 1;
