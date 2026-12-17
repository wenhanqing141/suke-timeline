import { defineComponent, onMounted, onUnmounted, ref } from 'vue';
import { WorkbenchHeader } from './WorkbenchHeader';
import { MaterialPanel, SlideList } from './WorkbenchPanels';
import { SlideStage } from './SlideStage';
import { TimelinePanel } from './TimelinePanel';
import { workbenchSize } from './workbenchTokens';
import type { TimelineContext, WorkbenchProject } from './workbenchData';
import { useEditor } from './editor';
import { PagePreview } from './PagePreview';
import './workbench.css';

export const SuKeWorkbench = defineComponent(
  (
    props: {
      initialProject?: WorkbenchProject;
      onSave?: (project: WorkbenchProject) => void;
      onBack?: () => void;
      onAction?: (name: string) => void;
      onNotice?: (text: string) => void;
    },
    { slots },
  ) => {
    const e = useEditor(props.initialProject, (t) => props.onNotice?.(t));
    const host = ref<HTMLElement>();
    const density = ref(window.devicePixelRatio || 1);
    const updateDensity = () => (density.value = window.devicePixelRatio || 1);
    let observer: ResizeObserver;
    onMounted(() => {
      observer = new ResizeObserver(([entry]) => {
        e.compact = entry.contentRect.width < workbenchSize.compactWidth;
        if (!e.compact) e.drawer = false;
      });
      observer.observe(host.value!);
      window.addEventListener('resize', updateDensity);
      window.addEventListener('keydown', keydown);
    });
    onUnmounted(() => {
      observer.disconnect();
      window.removeEventListener('resize', updateDensity);
      window.removeEventListener('keydown', keydown);
    });
    function keydown(ev: KeyboardEvent) {
      const target = ev.target as HTMLElement;
      if (
        ev.defaultPrevented ||
        ev.isComposing ||
        target.closest?.('input, textarea, select, [contenteditable], .el-select, .el-popper')
      )
        return;
      if (e.preview) {
        if (ev.key === ' ' && !target.closest('button') && !e.preparing) {
          ev.preventDefault();
          e.play();
        }
        return;
      }
      if (ev.key === 'Escape') {
        if (e.drawer) e.closePanel();
        else if (e.pending) e.pending = '';
        else e.select('');
        return;
      }
      if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'z') {
        ev.preventDefault();
        e.history(ev.shiftKey);
        return;
      }
      if (ev.key === ' ' && (!target.closest('button,[role=button]') || target.closest('.tl-clip'))) {
        ev.preventDefault();
        e.play();
        return;
      }
      if (target.closest('.suke-wb__panel') || !e.item) return;
      if (ev.key === 'Delete') {
        ev.preventDefault();
        e.remove();
        return;
      }
    }
    return () => {
      const context: TimelineContext = {
        slideIndex: e.index,
        slideCount: e.project.pages.length,
        placement: e.item ?? null,
        selectSlide: e.switchPage,
      };
      return (
        <div class="suke-wb-host" ref={host}>
          <div
            class={['suke-wb', { 'is-compact': e.compact }]}
            data-figma-node="14551:4870"
            tabindex={-1}
            onPointerdown={(ev) => {
              if (!(ev.target as Element).closest('.suke-wb__panel')) {
                e.drawer = false;
                e.pending = '';
              }
            }}
          >
            <WorkbenchHeader
              project={e.project}
              compact={e.compact}
              canUndo={e.canUndo}
              canRedo={e.canRedo}
              onEdit={e.edit}
              onHistory={e.history}
              onAction={(name) => props.onAction?.(name)}
              onSave={() => props.onSave?.(e.project)}
              onBack={() => props.onBack?.()}
            />
            <main class="suke-wb__body" data-figma-node="14551:4887">
              <SlideList editor={e} index={e.index} density={density.value} onSelect={e.switchPage} />
              <div class="suke-wb__middle" data-figma-node="14551:4900">
                <SlideStage editor={e} density={density.value} />
                <TimelinePanel editor={e} context={context} v-slots={{ default: slots.timeline }} />
              </div>
              <MaterialPanel editor={e} density={density.value} />
            </main>
            {slots.notice?.()}
            {e.preview && <PagePreview editor={e} density={density.value} />}
          </div>
        </div>
      );
    };
  },
  { name: 'SuKeWorkbench', props: ['initialProject', 'onSave', 'onAction', 'onBack', 'onNotice'] },
);
