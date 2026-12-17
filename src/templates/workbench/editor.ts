import { computed, onUnmounted, reactive, ref, shallowReactive, shallowRef } from 'vue';
import {
  asset,
  constrain,
  createProject,
  makeItem,
  makePage,
  type MaterialKey,
  type Placement,
  type WorkbenchProject,
} from './workbenchData';
import {
  canBind,
  changeMode,
  courseKey,
  duration,
  end,
  minDuration,
  normalize,
  relations,
  removeItem,
  round,
  updateItem,
  voiceTrack,
  volumePatch,
  type LessonPage,
  type Material,
  type Mode,
} from './timelineModel';

type View = 'editing' | 'library';
type Snapshot = { project: WorkbenchProject; index: number; selected: string; view: View };
export function useEditor(initial: WorkbenchProject | undefined, notify: (text: string) => void) {
  const project = shallowRef(initial ?? createProject());
  const index = ref(0),
    selected = ref(project.value.pages[0].items[0]?.id ?? '');
  const view = ref<View>(selected.value ? 'editing' : 'library');
  const pending = ref(''),
    revision = ref(0);
  const compact = ref(false),
    drawer = ref(false),
    open = ref(true);
  const draft = shallowRef<LessonPage>();
  const base = computed(() => project.value.pages[index.value]);
  const page = computed(() => draft.value ?? base.value);
  const item = computed(() => page.value.items.find((o) => o.id === selected.value));
  const related = computed(() => relations(page.value.items, selected.value));
  const tail = computed(() => duration(page.value));
  const now = ref(Math.min(6, tail.value)),
    playing = ref(false);
  const expanded = reactive({ course: true, materials: true }),
    script = ref(false);
  const preview = ref(false),
    preparing = ref(false),
    prepared = reactive(new Set<string>());
  const ready = computed(() => prepared.has(courseKey(page.value)));
  const status = computed(() => {
    const p = page.value;
    if (!p.courseVisible || !p.effects.length) return '';
    if (ready.value) return '课件动态已就绪';
    if (p.effects.some((clip, i) => clip.start !== [0, 4, 6.35][i])) return '课件内部动效已调整，请重新单页预览';
    return '单页预览后可查看课件动态效果';
  });
  let animation = 0,
    timer = 0,
    savedTime = 0;
  function pause() {
    playing.value = false;
    cancelAnimationFrame(animation);
  }
  function seek(t: number) {
    now.value = round(Math.min(tail.value, Math.max(0, t)));
  }
  function play() {
    if (playing.value) {
      pause();
      return;
    }
    if (now.value >= tail.value) seek(0);
    const time = now.value,
      at = performance.now();
    playing.value = true;
    const tick = (ms: number) => {
      if (!playing.value) return;
      seek(time + Math.max(0, ms - at) / 1000);
      if (now.value >= tail.value) pause();
      else animation = requestAnimationFrame(tick);
    };
    animation = requestAnimationFrame(tick);
  }
  function openPreview() {
    if (preview.value) return;
    pause();
    savedTime = now.value;
    preview.value = true;
    preparing.value = true;
    timer = window.setTimeout(() => {
      if (page.value.courseVisible && page.value.effects.length) prepared.add(courseKey(page.value));
      preparing.value = false;
      seek(0);
      play();
    }, 3000);
  }
  function closePreview() {
    clearTimeout(timer);
    pause();
    seek(savedTime);
    preview.value = false;
    preparing.value = false;
  }
  onUnmounted(() => {
    pause();
    clearTimeout(timer);
  });

  const undo = shallowReactive<Snapshot[]>([]),
    redo = shallowReactive<Snapshot[]>([]);
  const canUndo = computed(() => undo.length > 0),
    canRedo = computed(() => redo.length > 0);
  const snapshot = (): Snapshot => ({
    project: project.value,
    index: index.value,
    selected: selected.value,
    view: view.value,
  });
  function edit(change: Partial<WorkbenchProject>) {
    const next = { ...project.value, ...change };
    if (JSON.stringify(project.value) === JSON.stringify(next)) return;
    undo.push(snapshot());
    if (undo.length > 100) undo.shift();
    redo.length = 0;
    project.value = next;
  }
  function history(forward: boolean) {
    const next = (forward ? redo : undo).pop();
    if (!next) return;
    pause();
    cancelDraft();
    pending.value = '';
    (forward ? undo : redo).push(snapshot());
    project.value = next.project;
    if (index.value !== next.index) now.value = 0;
    index.value = next.index;
    selected.value = next.selected;
    view.value = next.view;
    seek(now.value);
    revision.value++;
  }
  let beforeDraft: number | undefined;
  function showDraft(next: LessonPage) {
    if (!draft.value) beforeDraft = now.value;
    draft.value = next;
    seek(beforeDraft ?? now.value);
  }
  function cancelDraft() {
    draft.value = undefined;
    if (beforeDraft !== undefined) seek(beforeDraft);
    beforeDraft = undefined;
  }
  function commit(next: LessonPage) {
    pause();
    draft.value = undefined;
    beforeDraft = undefined;
    const pages = project.value.pages.slice();
    pages[index.value] = normalize(next);
    edit({ pages });
    seek(now.value);
  }
  function setView(next: View) {
    pending.value = '';
    view.value = next;
    if (compact.value) drawer.value = true;
    else open.value = true;
  }
  function closePanel() {
    pending.value = '';
    if (compact.value) drawer.value = false;
    else open.value = false;
  }
  function select(id: string, source: 'canvas' | 'track' | 'panel' = 'panel') {
    if (id !== selected.value || source !== 'panel') pending.value = '';
    selected.value = id;
    if (page.value.items.some((o) => o.id === id)) {
      expanded.materials = true;
      view.value = 'editing';
      if (!compact.value) open.value = true;
      else if (source !== 'canvas') drawer.value = true;
    } else if (view.value === 'editing') view.value = 'library';
    if (id !== '') script.value = false;
  }
  function switchPage(i: number) {
    if (!project.value.pages[i] || i === index.value) return;
    pause();
    cancelDraft();
    index.value = i;
    seek(0);
    pending.value = '';
    selected.value = page.value.items[0]?.id ?? '';
    view.value = selected.value ? 'editing' : 'library';
    drawer.value = false;
    script.value = false;
  }
  function addBlank() {
    edit({ pages: [...project.value.pages, makePage(null)] });
    switchPage(project.value.pages.length - 1);
    open.value = true;
    notify('已新增空白页，默认 5 秒');
  }
  function setDuration(seconds: number) {
    const minimum = minDuration(page.value);
    const value = Math.max(minimum, round(seconds));
    if (seconds < minimum) notify('已调整至本页最短时长 ' + minimum.toFixed(2) + ' 秒');
    commit({ ...base.value, customDuration: value });
  }
  function setVoice(text: string) {
    if (page.value.voice.map((c) => c.name).join('') === text) return;
    commit({
      ...base.value,
      voice: voiceTrack(text),
      customDuration: text.trim() ? null : base.value.customDuration,
    });
  }
  function setBox(box: Placement, previewOnly = false) {
    if (!item.value) return;
    const { x, y, width, height, angle } = constrain(box);
    const next = updateItem(base.value, selected.value, { x, y, width, height, angle });
    if (previewOnly) showDraft(next);
    else commit(next);
  }
  function setMode(mode: Mode, target?: string) {
    const id = selected.value;
    if (mode === 'bind' && !target) {
      if (!page.value.items.some((o) => canBind(page.value, id, o.id))) {
        notify('暂无可绑定元素');
        return;
      }
      pending.value = id;
      notify('请选择需要绑定的元素');
      return;
    }
    if (target && !canBind(page.value, id, target)) {
      notify('不能绑定自身或形成循环');
      return;
    }
    const wasBound = item.value?.mode === 'bind';
    pending.value = '';
    const next = changeMode(page.value, id, mode, target);
    commit(next);
    if (target) {
      expanded.materials = true;
      notify('已绑定至 ' + next.items.find((o) => o.id === target)?.name);
    } else if (wasBound) notify('已解除绑定');
  }
  function volume(value: number, previewOnly = false) {
    const o = base.value.items.find((i) => i.id === selected.value);
    if (!o || o.material !== 'video') return;
    const next = updateItem(base.value, o.id, volumePatch(o, value));
    if (previewOnly) showDraft(next);
    else commit(next);
  }
  function remove(id = selected.value) {
    const p = page.value;
    if (!p.items.some((o) => o.id === id)) return;
    const count = p.items.filter((o) => o.target === id).length;
    commit(removeItem(p, id));
    pending.value = '';
    if (id === selected.value) select('');
    if (count) notify('已删除目标，' + count + ' 个跟随素材已保留原区间并转为自定义');
    else notify('已删除素材');
  }
  let sequence = 0;
  const newId = () => 'clip-' + Date.now() + '-' + ++sequence;
  const addingVideo = ref(false);
  function readLength() {
    return new Promise<number>((resolve, reject) => {
      const video = document.createElement('video');
      const timeout = window.setTimeout(() => finish(), 5000);
      function finish(n?: number) {
        clearTimeout(timeout);
        video.onloadedmetadata = null;
        video.onerror = null;
        video.removeAttribute('src');
        video.load();
        if (n && isFinite(n)) resolve(round(n));
        else reject();
      }
      video.onloadedmetadata = () => finish(video.duration);
      video.onerror = () => finish();
      video.preload = 'metadata';
      video.src = asset('lesson.mp4');
    });
  }
  async function add(key: MaterialKey) {
    pause();
    const from = index.value,
      start = now.value;
    let length;
    if (key === 'video') {
      if (addingVideo.value) return;
      addingVideo.value = true;
      try {
        length = await readLength();
      } catch {
        notify('视频时长读取失败，请重新添加');
        return;
      } finally {
        addingVideo.value = false;
      }
      if (from !== index.value) return;
    }
    const added = makeItem(key, newId(), start, length);
    const p = page.value;
    const names = new Set(p.items.map((o) => o.name));
    const name = added.name;
    for (let n = 2; names.has(added.name); n++) added.name = name.replace('.', ' (' + n + ').');
    const offset = 18 * (p.items.filter((o) => o.material === key).length % 7);
    const placed = constrain({ ...added, x: added.x + offset, y: added.y + offset });
    commit({ ...p, items: [...p.items, { ...added, ...placed }] });
    select(added.id);
  }
  function sync() {
    const o = item.value;
    if (!o || o.material === 'video') return;
    const origin = o.origin ?? index.value + ':' + o.id;
    const pages = project.value.pages.map((p, i) => {
      if (i === index.value) return p;
      const existing = p.items.find((it) => it.origin === origin);
      const copy: Material = {
        ...o,
        id: existing?.id ?? newId(),
        origin,
        target: undefined,
        mode: o.mode === 'bind' ? 'custom' : o.mode,
      };
      return normalize({
        ...p,
        items: existing ? p.items.map((it) => (it === existing ? copy : it)) : [...p.items, copy],
      });
    });
    edit({ pages });
    notify('已同步至其他页');
  }
  return reactive({
    project,
    index,
    base,
    page,
    item,
    selected,
    related,
    revision,
    view,
    open,
    compact,
    drawer,
    script,
    expanded,
    pending,
    tail,
    now,
    playing,
    preview,
    preparing,
    ready,
    status,
    addingVideo,
    canUndo,
    canRedo,
    notify,
    edit,
    commit,
    showDraft,
    cancelDraft,
    history,
    pause,
    seek,
    play,
    openPreview,
    closePreview,
    closePanel,
    setView,
    select,
    switchPage,
    addBlank,
    setDuration,
    setVoice,
    setBox,
    setMode,
    volume,
    remove,
    add,
    sync,
  });
}
export type Editor = ReturnType<typeof useEditor>;
