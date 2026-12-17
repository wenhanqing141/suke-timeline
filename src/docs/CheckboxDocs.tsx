import { defineComponent } from 'vue';
import { SpecCheckbox, SpecCheckboxOption } from '../design-system';
import { ButtonVariantGroup, DemoSection } from './DemoSection';

const selectionKinds = [
  { label: '未选中', checked: false, indeterminate: false },
  { label: '已选中', checked: true, indeterminate: false },
  { label: '半选中', checked: false, indeterminate: true },
] as const;
const states = [['default', '默认'], ['hover', '悬停'], ['disabled', '禁用']] as const;

export const checkboxToc = [
  ['checkbox-interaction', '交互预览'],
  ['checkbox-control', '复选框状态'],
  ['checkbox-option', '带文本复选项'],
  ['api', 'API'],
  ['tokens', '设计变量'],
] as const;

function variantCode(withLabel: boolean) {
  const component = withLabel ? 'SpecCheckboxOption' : 'SpecCheckbox';
  return `import { ${component} } from './design-system';\n\n` + selectionKinds.map(kind =>
    `// ${kind.label}\n` + states.map(([state]) =>
      `<${component}${kind.checked ? ' checked' : ''}${kind.indeterminate ? ' indeterminate' : ''}${state === 'disabled' ? ' disabled' : ''} state="${state}"${withLabel ? ' label="复选项"' : ' interactive={false}'} />`
    ).join('\n')
  ).join('\n\n');
}

export const CheckboxDocs = defineComponent(() => () => <>
  <DemoSection id="checkbox-interaction" title="交互预览"
    description="点击复选框或文本，切换选中状态。"
    code={'import { SpecCheckbox } from \'./design-system\';\n\n<label class="spec-checkbox-row">\n  <SpecCheckbox />\n  我已阅读并同意服务协议\n</label>'}>
    <label class="spec-checkbox-row"><SpecCheckbox />我已阅读并同意服务协议</label>
  </DemoSection>
  <DemoSection id="checkbox-control" title="复选框状态"
    description="按未选中、已选中和半选中分组，展示默认、悬停和禁用状态。"
    code={variantCode(false)}>
    <div class="button-variant-groups checkbox-variant-groups">
      {selectionKinds.map(kind => <ButtonVariantGroup key={kind.label} title={kind.label}>
        {states.map(([state, label]) => <div class="button-variant" key={state}>
          <div class="scoped-preview" inert><SpecCheckbox checked={kind.checked} indeterminate={kind.indeterminate} state={state} disabled={state === 'disabled'} interactive={false}/></div>
          <span>{label}</span>
        </div>)}
      </ButtonVariantGroup>)}
    </div>
  </DemoSection>
  <DemoSection id="checkbox-option" title="带文本复选项"
    description="与文本标签组合展示，适用于表单选项和多项选择场景。"
    code={variantCode(true)}>
    <div class="button-variant-groups checkbox-variant-groups">
      {selectionKinds.map(kind => <ButtonVariantGroup key={kind.label} title={kind.label}>
        {states.map(([state, label]) => <div class="button-variant" key={state}>
          <div class="scoped-preview" inert><SpecCheckboxOption checked={kind.checked} indeterminate={kind.indeterminate} state={state} disabled={state === 'disabled'} label="复选项"/></div>
          <span>{label}</span>
        </div>)}
      </ButtonVariantGroup>)}
    </div>
  </DemoSection>
</>, { name: 'CheckboxDocs' });
