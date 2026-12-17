import { DocTabBar } from './DocNavigation';
import { computed, defineComponent, onUnmounted, ref } from 'vue';
import { Copy, Check } from '@icon-park/vue-next';
import { suKeDesignVariableGroups, type DesignVariable } from '../design-system/variableCatalog';
import './design-variables.css';

const categories = [
  { key: 'color', label: '颜色', english: 'Color', groups: ['primary', 'success', 'warning', 'error', 'link', 'data', 'text-color', 'background-color', 'border-color', 'fill-color'], description: '通过语义区分品牌、功能与中性色，为不同场景选择合适的颜色。' },
  { key: 'font', label: '字体', english: 'Typography', groups: ['font-family', 'font-weight', 'font-size', 'line-height'], description: '统一字体、字重、字号与行高，建立清晰、易读的信息层级。' },
  { key: 'size', label: '尺寸', english: 'Size', groups: ['size', 'component-size'], description: '以统一的尺寸刻度组织间距、图标与控件，保持界面节奏一致。' },
  { key: 'radius', label: '圆角', english: 'Radius', groups: ['border-radius'], description: '根据组件体量与容器形态选择圆角，保持界面的形状语言一致。' },
  { key: 'shadow', label: '阴影', english: 'Shadow', groups: ['shadow'], description: '使用不同层级的投影表达浮起关系，为浮层和重点内容建立空间层次。' },
];
const groupDescriptions: Record<string, string> = {
  primary: '用于主要操作、选中状态与品牌强调。', success: '用于成功、完成与正向反馈。', warning: '用于提醒、注意与风险提示。', error: '用于错误、失败与危险操作。', link: '用于链接与信息提示。', data: '用于数据区分与辅助信息。',
  'text-color': '根据内容的重要程度选择文字与图标颜色。', 'background-color': '区分页面、容器、组件和遮罩的背景层级。', 'border-color': '用于组件边界、内容分隔与交互状态。', 'fill-color': '用于中性的填充区域与弱化状态。',
  'font-family': '界面文字与数字内容使用的字体。', 'font-weight': '通过字重区分正文、强调信息与标题。', 'font-size': '从辅助信息到标题的字号刻度。', 'line-height': '与对应字号配合，保持阅读节奏与垂直对齐。', size: '基础尺寸可通过间距、图标等语义变量引用。', 'component-size': '按钮、输入框等控件的高度刻度。', 'border-radius': '从直角到全圆角的完整刻度。', shadow: '每个投影由颜色、偏移、模糊与扩散五个变量组成。',
};
const cssReferences = (item: DesignVariable) => item.codeSyntax?.split(' / ').filter(Boolean) ?? [];
const displayValue = (item: DesignVariable) => String(item.type === 'FLOAT' ? item.value : item.resolvedValue ?? item.value);
const shortName = (item: DesignVariable) => cssReferences(item)[0]?.replace(/^var\((.+)\)$/, '$1') ?? item.name;
const countCategory = (groups: string[]) => suKeDesignVariableGroups.filter(group => groups.includes(group.key)).reduce((total, group) => total + group.items.length, 0);
const Preview = ({ item }: { item: DesignVariable }) => {
  const value = displayValue(item);
  if (item.category === '阴影') return <span class="docs-dv-preview docs-dv-preview--field">{item.name.split('/').at(-1)}</span>;
  if (item.type === 'COLOR') return <span class="docs-dv-preview docs-dv-preview--color"><i style={{ background: value }} /></span>;
  if (item.category === '边框圆角') return <span class="docs-dv-preview"><i class="docs-dv-preview__radius" style={{ borderRadius: value }} /></span>;
  if (['字体', '字重', '字体大小', '行高'].includes(item.category)) return <span class="docs-dv-preview docs-dv-preview--type" style={{ fontFamily: item.category === '字体' ? value : undefined, fontWeight: item.category === '字重' ? ({ Regular: 400, Semibold: 600, Bold: 700 }[value] ?? 400) : undefined, fontSize: item.category === '字体大小' ? value : undefined, lineHeight: item.category === '行高' ? value : undefined }}>Aa<span>字</span></span>;
  return <span class="docs-dv-preview docs-dv-preview--size"><i style={{ width: value }} /></span>;
};

export const DesignVariableCatalog = defineComponent(() => {
  const selected = ref('color');
  const copied = ref('');
  const notice = ref('');
  let copyTimer: ReturnType<typeof setTimeout> | undefined;
  onUnmounted(() => clearTimeout(copyTimer));
  const category = computed(() => categories.find(item => item.key === selected.value)!);
  const categoryGroups = computed(() => category.value.groups.flatMap(key => suKeDesignVariableGroups.filter(group => group.key === key)));
  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      copied.value = value;
      notice.value = '已复制 CSS 引用';
    } catch {
      notice.value = '复制失败，请选中变量手动复制';
    }
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { copied.value = ''; notice.value = ''; }, 2000);
  };
  const shadows = computed(() => {
    const group = suKeDesignVariableGroups.find(item => item.key === 'shadow');
    const names = [...new Set(group?.items.map(item => item.name.split('/')[1]))];
    return names.map(name => {
      const fields = Object.fromEntries(group!.items.filter(item => item.name.split('/')[1] === name).map(item => [item.name.split('/').at(-1), displayValue(item)]));
      return { name, value: `${fields['offset-x']} ${fields['offset-y']} ${fields.blur} ${fields.spread} ${fields.color}` };
    });
  });
  const copyButton = (value: string) => <button class="docs-dv-copy" type="button" aria-label={`复制 ${value}`} title="复制 CSS 引用" onClick={() => copy(value)}>{copied.value === value ? <Check size={15} /> : <Copy size={15} />}</button>;
  return () => <section class="docs-dv-catalog" id="variable-catalog">
    <DocTabBar items={categories.map(item => ({ key: item.key, label: item.label, count: countCategory(item.groups) }))} active={selected.value} label="设计变量类别" panelId="docs-dv-results" idPrefix="docs-dv-tab" onSelect={key => { selected.value = key; }} />
    <div class="docs-dv-toolbar">
      <div><h2>{category.value.label}<span>{category.value.english}</span></h2><p>{category.value.description}</p></div>
    </div>
    <div class="docs-dv-results" id="docs-dv-results" role="tabpanel" aria-labelledby={`docs-dv-tab-${selected.value}`}>
      <nav class="docs-dv-group-links" aria-label="当前类别分组">{categoryGroups.value.map(group => <a href={`#variable-${group.key}`} onClick={event => { event.preventDefault(); document.getElementById(`variable-${group.key}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} key={group.key}>{group.label}<span>{group.items.length}</span></a>)}</nav>
      {selected.value === 'shadow' && <div class="docs-dv-shadow-gallery">{shadows.value.map(shadow => <div class="docs-dv-shadow-card" key={shadow.name}><div style={{ boxShadow: shadow.value }}>Aa</div><strong>{shadow.name}</strong><code>{shadow.value}</code></div>)}</div>}
      {categoryGroups.value.map(group => <section class="docs-dv-group" id={`variable-${group.key}`} key={group.key}>
        <div class="docs-dv-group-heading"><h3>{group.label}<span>{group.items.length}</span></h3><p>{groupDescriptions[group.key]}</p></div>
        <div class="docs-dv-table-wrap"><table class="docs-dv-table"><colgroup><col class="docs-dv-col-preview" /><col class="docs-dv-col-name" /><col class="docs-dv-col-value" /><col class="docs-dv-col-description" /></colgroup><thead><tr><th scope="col">预览</th><th scope="col">变量 / CSS 引用</th><th scope="col">默认值</th><th scope="col">使用说明</th></tr></thead><tbody>{group.items.map(item => <tr key={item.figmaId}>
          <td><Preview item={item} /></td>
          <td><div class="docs-dv-name-line"><code>{shortName(item)}</code>{cssReferences(item)[0] && copyButton(cssReferences(item)[0]!)}</div><div class="docs-dv-figma-name">{item.name}</div><div class="docs-dv-mobile-description">{item.description}</div>{item.references.length > 1 && <details class="docs-dv-aliases"><summary>相关变量 <span>{item.references.length - 1}</span></summary><div>{item.references.slice(1).map(reference => <div class="docs-dv-alias" key={reference.name}><span>{reference.name}</span>{reference.codeSyntax && <div><code>{reference.codeSyntax}</code>{copyButton(reference.codeSyntax)}</div>}<small>{reference.description}</small></div>)}</div></details>}</td>
          <td><code class="docs-dv-value">{displayValue(item)}</code></td><td class="docs-dv-description">{item.description}</td>
        </tr>)}</tbody></table></div>
      </section>)}
    </div>
    <div class="docs-dv-usage-note"><strong>如何使用</strong><p>点击变量旁的复制按钮，获取 <code>var(--dh-…)</code> 引用。同值的相关变量收起展示，可展开查看各自的名称与用途。</p><span>分类参考 <a href="https://tdesign.tencent.com/vue-next/custom-theme" target="_blank" rel="noreferrer">TDesign Design Token ↗</a></span></div>
    <div class="docs-dv-toast" role="status" aria-live="polite">{notice.value}</div>
  </section>;
}, { name: 'DesignVariableCatalog' });
