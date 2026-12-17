import { defineComponent, inject, type InjectionKey, type Ref } from 'vue';

export type DocView = 'examples' | 'api' | 'tokens';
export const docNavigationKey: InjectionKey<{
  view: Ref<DocView>;
  section: Ref<string>;
  selectView: (view: DocView) => void;
}> = Symbol('doc-navigation');

type DocTabItem = { key: string; label: string; count?: number; href?: string };

// All documentation pages share this tab bar, including category navigation.
export const DocTabBar = defineComponent((props: {
  items: DocTabItem[];
  active: string;
  onSelect: (key: string) => void;
  label: string;
  hint?: string;
  panelId?: string;
  idPrefix?: string;
}) => {
  const tabId = (key: string) => `${props.idPrefix ?? 'docs-tab'}-${key}`;
  const moveTab = (event: KeyboardEvent, index: number) => {
    if (!props.panelId) return;
    const offsets: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, Home: -index, End: props.items.length - 1 - index };
    const offset = offsets[event.key];
    if (offset === undefined) return;
    event.preventDefault();
    const target = props.items[(index + offset + props.items.length) % props.items.length]!;
    props.onSelect(target.key);
    document.getElementById(tabId(target.key))?.focus();
  };
  const content = (item: DocTabItem) => <>{item.label}{item.count !== undefined && <span class="docs-page-tabs__count">{item.count}</span>}</>;
  return () => <nav class="docs-page-tabs" aria-label={props.label}>
    <div class="docs-page-tabs__items" role={props.panelId ? 'tablist' : undefined} aria-label={props.panelId ? props.label : undefined}>
      {props.items.map((item, index) => item.href
        ? <a key={item.key} href={item.href} class={props.active === item.key ? 'is-active' : ''} aria-current={props.active === item.key ? 'location' : undefined} onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
            event.preventDefault();
            props.onSelect(item.key);
          }}>{content(item)}</a>
        : <button key={item.key} type="button" id={tabId(item.key)} role={props.panelId ? 'tab' : undefined}
            tabindex={props.panelId ? (props.active === item.key || (!props.active && index === 0) ? 0 : -1) : undefined}
            class={props.active === item.key ? 'is-active' : ''}
            aria-selected={props.panelId ? props.active === item.key : undefined}
            aria-current={!props.panelId && props.active === item.key ? 'page' : undefined}
            aria-controls={props.panelId} onKeydown={event => moveTab(event, index)}
            onClick={() => props.onSelect(item.key)}>{content(item)}</button>)}
    </div>
    {props.hint && <span class="docs-page-tabs__hint">{props.hint}</span>}
  </nav>;
}, { name: 'DocTabBar', props: ['items', 'active', 'onSelect', 'label', 'hint', 'panelId', 'idPrefix'] });

export const DocTabs = defineComponent(() => {
  const navigation = inject(docNavigationKey)!;
  const items = [{ key: 'examples', label: '示例' }, { key: 'api', label: 'API' }, { key: 'tokens', label: '设计变量' }];
  return () => <DocTabBar items={items} active={navigation.view.value} onSelect={key => navigation.selectView(key as DocView)} label="文档分区" hint="Vue 3 组件" />;
}, { name: 'DocTabs' });
