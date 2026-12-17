import { defineComponent, onMounted, onUnmounted, onUpdated, ref, type VNodeChild } from 'vue';

export const DemoSection = defineComponent((props: {
  title: string; description?: string; code?: string; id?: string; children?: VNodeChild;
}, { slots }) => {
  const codeOpen = ref(false);
  const copyState = ref('复制代码');
  let copyTimer: ReturnType<typeof setTimeout>;
  onUnmounted(() => clearTimeout(copyTimer));
  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(props.code ?? '');
      copyState.value = '已复制';
    } catch {
      codeOpen.value = true;
      copyState.value = '请选中代码复制';
    }
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => copyState.value = '复制代码', 2000);
  };
  return () => <section class="docs-section docs-example-section" id={props.id ?? 'examples'}>
    <div class="docs-section__heading"><h2>{props.title}</h2>
      <a class="docs-heading-anchor" href={`#${props.id ?? 'examples'}`} aria-label={`定位到${props.title}`}
        onClick={event => { event.preventDefault(); document.getElementById(props.id ?? 'examples')?.scrollIntoView({ behavior: 'smooth' }); }}>#</a>
    </div>
    {props.description && <p class="docs-section__description">{props.description}</p>}
    <div class="docs-demo-card">
      <div class="docs-demo">{slots.default?.() ?? props.children}</div>
      {props.code && <div class="docs-demo-toolbar">
        <span class="docs-demo-toolbar__label">Vue / TSX</span>
        <div class="docs-demo-toolbar__actions">
          <button type="button" class="docs-copy-button" onClick={copyCode} aria-label={`${copyState.value}：${props.title}`} title={copyState.value}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>
            <span aria-live="polite">{copyState.value}</span>
          </button>
          <span class="docs-demo-toolbar__divider"/>
          <button type="button" class="docs-code-toggle" aria-expanded={codeOpen.value} aria-controls={`${props.id ?? 'examples'}-code`} onClick={() => codeOpen.value = !codeOpen.value}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18"/></svg>
            {codeOpen.value ? '收起代码' : '展开代码'}
          </button>
        </div>
      </div>}
      {props.code && <pre hidden={!codeOpen.value} class="docs-code" id={`${props.id ?? 'examples'}-code`}><code>{props.code}</code></pre>}
    </div>
  </section>;
}, { name: 'DemoSection', props: ['title', 'description', 'code', 'id', 'children'] });

export const ButtonVariantGroup = defineComponent((props: { title: string; children?: VNodeChild }, { slots }) => {
  const root = ref<HTMLElement>();
  let observer: ResizeObserver | undefined;
  let observedPreview: Element | undefined;
  let frame: number | undefined;
  const alignLabel = () => {
    const row = root.value;
    if (!row) return;
    const label = row.querySelector<HTMLElement>(':scope > .docs-demo__label');
    const items = row.querySelector<HTMLElement>(':scope > .button-variant-group__items');
    const preview = items?.querySelector<HTMLElement>(':scope > .button-variant > :first-child');
    row.classList.toggle('button-variant-group--captioned', Boolean(preview));
    if (preview !== observedPreview) {
      if (observedPreview) observer?.unobserve(observedPreview);
      if (preview) observer?.observe(preview);
      observedPreview = preview ?? undefined;
    }
    // Align to the first component row, excluding captions and wrapped rows.
    // Stacked mobile layouts keep the title above the examples.
    const sideBySide = label && items && label.getBoundingClientRect().right <= items.getBoundingClientRect().left;
    const rowBounds = row.getBoundingClientRect();
    const previewBounds = preview?.getBoundingClientRect();
    const offset = sideBySide && previewBounds
      ? previewBounds.top + previewBounds.height / 2 - rowBounds.top - rowBounds.height / 2 : 0;
    row.style.setProperty('--docs-label-offset', `${offset}px`);
  };
  const scheduleAlignment = () => {
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(alignLabel);
  };
  onMounted(() => {
    observer = new ResizeObserver(scheduleAlignment);
    if (root.value) observer.observe(root.value);
    scheduleAlignment();
  });
  onUpdated(scheduleAlignment);
  onUnmounted(() => {
    observer?.disconnect();
    if (frame !== undefined) cancelAnimationFrame(frame);
  });
  return () => <div ref={root} class="button-variant-group"><div class="docs-demo__label">{props.title}</div><div class="button-variant-group__items">{slots.default?.() ?? props.children}</div></div>;
},
{ name: 'ButtonVariantGroup', props: ['title', 'children'] });
