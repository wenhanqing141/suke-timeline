import { defineComponent, onUnmounted, ref } from 'vue';
import { SpecMessage } from '../../components';
import { SuKeWorkbench } from './SuKeWorkbench';
import { createProject, makeItem, slides, type WorkbenchProject } from './workbenchData';
import { normalize } from './timelineModel';

const storageKey = 'suke:workbench:14551-4870:v2';
function loadDraft(): WorkbenchProject | undefined {
  try {
    const value = JSON.parse(
      sessionStorage.getItem(storageKey) ?? sessionStorage.getItem('suke:workbench:14551-4870:v1') ?? 'null',
    );
    if (typeof value?.title !== 'string') return;
    if (Array.isArray(value.pages) && value.pages.length >= slides.length) return value;
    if (Array.isArray(value.placements) && value.placements.length === slides.length) {
      const project = createProject();
      project.title = value.title;
      project.watermark = value.watermark;
      project.pages = project.pages.map((p, i) => {
        const box = value.placements[i];
        return normalize({
          ...p,
          items: box ? [{ ...makeItem(box.material ?? 'frame', 'image-1', 0), ...box }] : [],
        });
      });
      return project;
    }
  } catch {
    /* Storage can be disabled in embedded previews. */
  }
}

export const WorkbenchPreview = defineComponent(
  (props: { standalone?: boolean }) => {
    const draft = loadDraft();
    const message = ref('');
    let timer: ReturnType<typeof setTimeout>;
    const notify = (text: string) => {
      clearTimeout(timer);
      message.value = text;
      timer = setTimeout(() => (message.value = ''), 2200);
    };
    function save(project: WorkbenchProject) {
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(project));
        notify('已保存到当前标签页');
      } catch {
        notify('当前浏览器无法保存草稿');
      }
    }
    onUnmounted(() => clearTimeout(timer));
    return () => (
      <SuKeWorkbench
        initialProject={draft}
        onSave={save}
        onNotice={notify}
        onBack={() =>
          props.standalone
            ? notify(window.location.protocol === 'file:' ? '当前为离线预览' : '工作台预览')
            : window.self === window.top
              ? (window.location.hash = 'template-workbench')
              : notify('工作台预览')
        }
        onAction={(name) => notify(`「${name}」仅展示入口`)}
        v-slots={{
          notice: () =>
            message.value && (
              <div class="suke-wb__notice" role="status">
                <SpecMessage type={/不能|失败|必须|范围|暂无|请先/.test(message.value) ? 'error' : 'success'}>
                  {message.value}
                </SpecMessage>
              </div>
            ),
        }}
      />
    );
  },
  { name: 'WorkbenchPreview', props: ['standalone'] },
);
