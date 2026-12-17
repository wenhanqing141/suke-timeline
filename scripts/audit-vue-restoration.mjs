import fs from 'node:fs';
import crypto from 'node:crypto';

const read = (path) => fs.readFileSync(path, 'utf8');
const names = (source, pattern) => [...new Set([...source.matchAll(pattern)].map(match => match[1]))].sort();
const files = ['components/SpecComponents.tsx', 'components/FoundationComponents.tsx', 'components/IconCatalog.tsx'];
const legacy = files.map(file => read(`src/legacy-react/${file}`)).join('\n');
const current = files.map(file => read(`src/${file}`)).join('\n');
const oldDocs = read('src/legacy-react/DocsApp.tsx');
const newDocs = read('src/DocsApp.tsx');
const issues = [];
const compare = (label, before, after) => {
  for (const name of before) if (!after.includes(name)) issues.push(`${label} missing: ${name}`);
};

const oldExports = names(legacy, /export function (Spec\w+)/g);
const newExports = names(current, /export const (Spec\w+)/g);
compare('component', oldExports, newExports);
compare('demo section', names(oldDocs, /\bid="([^"]+)"/g), names(newDocs, /\bid="([^"]+)"/g));
compare('variant lookup', names(legacy, /\b(get\w+(?:VariantNode|InputNode|StepperNode|SuffixNode))\(/g), names(current, /\b(get\w+(?:VariantNode|InputNode|StepperNode|SuffixNode))\(/g));
// Styling now follows the explicitly requested Figma correction scope. A
// byte-identical migration stylesheet is no longer the desired behavior.
// Pixel approval remains a separate, strict check with its own report.
const stylesheetChanged = read('src/styles.css') !== read('src/legacy-react/styles.css');
if (/from ['"](?:react|antd|@icon-park\/react)|from ['"][^'"]*legacy-react/.test(current + newDocs + read('src/main.ts'))) issues.push('legacy runtime import found');
// The documentation renders the group and item loops in the dedicated catalog.
const variables = read('src/docs/DesignVariableCatalog.tsx');
if (!newDocs.includes('<DesignVariableCatalog') ||
    !variables.includes('suKeDesignVariableGroups.filter') ||
    !variables.includes('categoryGroups.value.map') ||
    !variables.includes('group.items.map')) {
  issues.push('full variable catalog is not rendered');
}
if (!read('src/design-system/index.ts').includes("from '../components'")) issues.push('public component entry is not connected');

const report = {
  status: issues.length ? 'failed' : 'passed',
  scope: 'Vue migration parity with preserved React source, independent of Figma pixel approval',
  components: newExports.length,
  componentNames: newExports,
  demoSectionIds: names(newDocs, /\bid="([^"]+)"/g),
  stylesheetSha256: crypto.createHash('sha256').update(read('src/styles.css')).digest('hex'),
  stylesheetChangedFromMigrationBaseline: stylesheetChanged,
  stylesheetValidation: 'design-qa/scoped-visual-regression-results.json (separate from source compatibility)',
  issues,
};
fs.mkdirSync('design-qa/restoration', { recursive: true });
fs.writeFileSync('design-qa/restoration/source-parity.json', JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
if (issues.length) process.exitCode = 1;
