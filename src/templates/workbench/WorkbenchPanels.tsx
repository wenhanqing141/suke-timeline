import { defineComponent, watch, nextTick, onMounted, onUnmounted, ref } from 'vue';
import {
  SpecButton,
  SpecFigmaIcon,
  SpecIconButton,
  SpecInputNumber,
  SpecScrollbar,
  SpecTabs,
  SpecTextButton,
  SpecTitle,
} from '../../components';
import { suKeTokens } from '../../tokens';
import { asset, constrain, materials, slides, tools, type MaterialKey, type Placement } from './workbenchData';
import { workbenchSize } from './workbenchTokens';
import { ImageFill } from './ImageFill';
import { TimingControls } from './TimingControls';
import type { Editor } from './editor';
import { textIcon } from './WorkbenchHeader';

export const SlideList = defineComponent(
  (props: { editor: Editor; index: number; density: number; onSelect: (index: number) => void }) => {
    const list = ref<HTMLElement>();
    const progress = ref(0);
    const trackLength = ref(0);
    function updateScroll() {
      const el = list.value!;
      const overflow = el.scrollHeight - el.clientHeight;
      progress.value = overflow > 0 ? Math.min(1, Math.max(0, el.scrollTop / overflow)) : 0;
      trackLength.value =
        overflow > 0 ? Math.max(0, el.clientHeight - suKeTokens.spacing[20] - suKeTokens.spacing[16]) : 0;
    }
    let observer: ResizeObserver;
    onMounted(() => {
      observer = new ResizeObserver(updateScroll);
      observer.observe(list.value!);
      updateScroll();
    });
    onUnmounted(() => observer.disconnect());
    watch(
      () => props.editor.project.pages.length,
      () => nextTick(updateScroll),
    );
    watch(
      () => props.index,
      () =>
        nextTick(() =>
          list.value?.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }),
        ),
    );
    function scroll(value: number) {
      const el = list.value!;
      el.scrollTop = value * (el.scrollHeight - el.clientHeight);
    }
    return () => (
      <aside class="suke-wb__pages" aria-label="课件页" data-figma-node="14551:4889">
        <div ref={list} class="suke-wb__thumbnails" onScroll={updateScroll}>
          {slides.map((slide, i) => (
            <button
              key={slide.node}
              class="suke-wb__thumb"
              type="button"
              aria-label={`第 ${slide.number} 页`}
              aria-current={i === props.index ? 'page' : undefined}
              data-figma-node={slide.node}
              onClick={() => props.onSelect(i)}
            >
              {props.density > 2 || (i === 0 && props.index !== 0) ? (
                <span class="suke-wb__miniature">
                  <ImageFill src={slide.image} density={props.density} />
                </span>
              ) : (
                <img
                  src={slide.thumbnail}
                  draggable={false}
                  alt=""
                  srcset={i === 0 ? `${asset('slide-1-1x.png')} 1x, ${slide.thumbnail} 2x` : undefined}
                />
              )}
              {slide.number}
            </button>
          ))}
          {props.editor.project.pages.map(
            (page, i) =>
              page.slide === null && (
                <button
                  key={i}
                  type="button"
                  class="suke-wb__thumb"
                  aria-current={props.index === i ? 'page' : undefined}
                  aria-label={`第 ${i + 1} 页，空白页`}
                  onClick={() => props.onSelect(i)}
                >
                  <span class="suke-wb__miniature wb-blank">空白页</span>
                  {i + 1}
                </button>
              ),
          )}
          <SpecButton tone="gray" icon={false} size="large" aria-label="新增空白页" onClick={props.editor.addBlank}>
            <span class="tl-glyph" aria-hidden="true">
              <SpecFigmaIcon name="加" size={suKeTokens.icon[18]} />
            </span>
            新增空白页
          </SpecButton>
        </div>
        {trackLength.value > 0 && (
          <SpecScrollbar
            class="suke-wb__scrollbar"
            value={progress.value}
            onChange={scroll}
            trackLength={trackLength.value}
            thumbLength={Math.min(workbenchSize.scrollThumb, trackLength.value / 2)}
          >
            <img src={asset('scrollbar.svg')} draggable={false} alt="" />
          </SpecScrollbar>
        )}
      </aside>
    );
  },
  { name: 'SlideList', props: ['editor', 'index', 'density', 'onSelect'] },
);

const controls = [
  {
    title: '位置',
    fields: [
      ['x', '横'],
      ['y', '纵'],
    ],
  },
  {
    title: '大小',
    fields: [
      ['width', '宽'],
      ['height', '高'],
    ],
  },
  { title: '旋转', fields: [['angle', '角']] },
] as const;

const PlacementInput = defineComponent(
  (props: {
    field: (typeof controls)[number]['fields'][number][0];
    label: string;
    box: Placement;
    onCommit: (box: Placement) => void;
  }) => {
    const draft = ref<number | null>();
    function commit() {
      if (draft.value != null) props.onCommit(constrain({ ...props.box, [props.field]: draft.value }));
      draft.value = undefined;
    }
    return () => (
      <div
        class="suke-wb__field"
        onFocusin={(event) => {
          if (!(event.target instanceof HTMLInputElement)) return;
          const target = event.target;
          nextTick(() => target.select());
        }}
        onFocusout={commit}
        onKeydown={(event) => {
          if (!(event.target instanceof HTMLInputElement)) return;
          if (event.key === 'Escape') draft.value = undefined;
          if (event.key === 'Enter' || event.key === 'Escape') event.target.blur();
        }}
      >
        {props.label}
        <SpecInputNumber
          variant="right"
          controls
          inputLabel={props.label}
          disabled={props.box.material === 'video' && props.field === 'angle'}
          suffixText={props.field === 'angle' ? '度' : 'px'}
          value={draft.value !== undefined ? draft.value : props.box[props.field]}
          onChange={(value, source) => {
            draft.value = value;
            if (source === 'step') commit();
          }}
        />
      </div>
    );
  },
  { name: 'PlacementInput', props: ['field', 'label', 'box', 'onCommit'] },
);

const sources = ['系统素材', '我的素材'];
const categories = ['全部', '划线', '框选', '指引', '人物框', '物品'];
// Figma 14557:2121 uses the same system star in all 27 card instances.
const stars = Array<MaterialKey>(27).fill('star');
const byCategory: Record<string, MaterialKey[]> = { 全部: stars, 人物框: ['frame'], 物品: stars };

const MaterialLibrary = defineComponent(
  (props: { editor: Editor; density: number; onChoose: (material: MaterialKey) => void }) => {
    const source = ref(0);
    const category = ref(0);
    return () => {
      const cards = source.value === 0 ? (byCategory[categories[category.value]] ?? []) : [];
      return (
        <>
          <SpecTabs
            class="suke-wb__sources"
            variant="capsule-group"
            capsuleGroup="gray"
            items={sources}
            aria-label="素材来源"
            data-source-node="14557:2111"
            icons={['system-materials', 'my-materials'].map((file) => (
              <img src={asset(`${file}.svg`)} alt="" />
            ))}
            activeIndex={source.value}
            onChange={(i) => {
              source.value = i;
              category.value = 0;
            }}
          />
          {source.value === 1 ? (
            <div class="wb-mine">
              {(['frame', 'guide', 'video'] as MaterialKey[]).map((k) => (
                <button
                  type="button"
                  key={k}
                  onClick={() => props.onChoose(k)}
                  disabled={k === 'video' && props.editor.addingVideo}
                  aria-label={'添加' + materials[k].name}
                >
                  <img src={materials[k].image} alt="" />
                  <span>
                    {materials[k].name}
                    <small>
                      {k === 'frame'
                        ? '图片 · 跟随本页'
                        : k === 'guide'
                          ? 'GIF · 从播放头开始 3 秒'
                          : props.editor.addingVideo
                            ? '正在读取时长'
                            : '视频 · 从播放头开始'}
                    </small>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <>
              <SpecTabs
                class="suke-wb__categories"
                variant="text"
                items={categories}
                aria-label="素材分类"
                data-source-node="14557:2114"
                activeIndex={category.value}
                onChange={(i) => (category.value = i)}
              />
              <div
                key={`${source.value}-${category.value}`}
                class="suke-wb__materials"
                data-figma-node="14557:2121"
                role="region"
                aria-label={`${sources[source.value]} · ${categories[category.value]}`}
              >
                {cards.map((key, i) => (
                  <button
                    type="button"
                    key={i}
                    class="suke-wb__card"
                    aria-label={`${materials[key].name} ${i + 1}`}
                    data-figma-node={key === 'star' ? `14557:${2122 + i}` : undefined}
                    onClick={() => props.onChoose(key)}
                  >
                    <ImageFill src={materials[key].image} density={props.density} thumbnail={key === 'star'} />
                  </button>
                ))}
                {!cards.length && (
                  <span class="suke-wb__empty" role="status">
                    暂无素材
                  </span>
                )}
              </div>
            </>
          )}
        </>
      );
    };
  },
  { name: 'MaterialLibrary', props: ['editor', 'density', 'onChoose'] },
);

export const MaterialPanel = defineComponent(
  (props: { editor: Editor; density: number }) => {
    const inspector = ref<HTMLElement>();
    const e = props.editor;
    watch(
      () => [e.selected, e.view],
      () => {
        if (inspector.value) inspector.value.scrollTop = 0;
      },
    );
    function tool(label: string) {
      if (label !== '素材库') {
        e.notify('「' + label + '」仅展示入口');
        return;
      }
      if (e.compact && e.drawer && e.view === 'library') {
        e.closePanel();
        return;
      }
      e.setView('library');
    }
    const back = () => e.setView('library');
    const inspect = () => e.setView('editing');
    return () => {
      const open = e.compact ? e.drawer : e.open;
      const item = e.item;
      const editing = e.view === 'editing' && !!item;
      const key = item?.material ?? 'frame',
        { image } = materials[key],
        name = item?.name;
      return (
        <aside class="suke-wb__panel" aria-label="工作台工具" data-figma-node={editing ? '14551:4945' : '14557:2099'}>
          {open && (
            <div
              ref={inspector}
              class={['suke-wb__inspector', { 'suke-wb__library': !editing }]}
              data-figma-node={editing ? '14551:4946' : '14557:2100'}
            >
              <header class="suke-wb__panel-head">
                {editing ? (
                  <div class="suke-wb__panel-title">
                    <SpecTextButton size="small" icon={textIcon('chevron-left')} onClick={back}>
                      返回
                    </SpecTextButton>
                    <i class="suke-wb__line" />
                    <strong>素材编辑</strong>
                  </div>
                ) : (
                  <SpecTitle level={2}>素材库</SpecTitle>
                )}
                <SpecIconButton
                  size={suKeTokens.size[24] as 24}
                  ariaLabel="关闭面板"
                  icon={<img src={asset('close.svg')} alt="" />}
                  onClick={e.closePanel}
                />
              </header>
              {item && (
                <div class="suke-wb__material" data-figma-node={editing ? '14551:4955' : '14557:2105'}>
                  <button
                    type="button"
                    class="suke-wb__material-info"
                    title={name}
                    onClick={editing ? back : inspect}
                  >
                    <img
                      src={image}
                      srcset={key === 'frame' ? `${asset('frame-thumb.png')} 1x, ${image} 2x` : undefined}
                      alt=""
                    />
                    <span>
                      <span>当前素材：</span>
                      {name}
                    </span>
                  </button>
                  {!editing && (
                    <SpecIconButton
                      size={suKeTokens.size[24] as 24}
                      nodeId="14557:2109"
                      ariaLabel="编辑当前素材"
                      icon={<img src={asset('edit-material.svg')} alt="" />}
                      onClick={inspect}
                    />
                  )}
                </div>
              )}
              {editing && item ? (
                <div key={item.id}>
                  <div class="suke-wb__properties" data-figma-node="14551:4959">
                    <strong>基础信息</strong>
                    {controls.map(({ title, fields }) => (
                      <div class="suke-wb__group" key={title} role="group" aria-label={title}>
                        {title}
                        <div class="suke-wb__fields">
                          {fields.map(([key, label]) => (
                            <PlacementInput
                              key={key}
                              field={key}
                              label={label}
                              box={item}
                              onCommit={(b) => e.setBox(b)}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <TimingControls editor={e} />
                </div>
              ) : (
                <MaterialLibrary editor={e} density={props.density} onChoose={e.add} />
              )}
            </div>
          )}
          <nav class="suke-wb__tools" aria-label="工具栏" data-figma-node={editing ? '14551:4988' : '14557:2149'}>
            {tools.map(([key, label], i) => (
              <SpecTextButton
                key={key}
                vertical
                class={`suke-wb__tool--${key}`}
                state={key === 'material' && open ? 'selected' : 'default'}
                data-source-node={editing ? `14551:${4989 + i}` : `14557:${2150 + i}`}
                icon={<img src={asset(`${key}.svg`)} alt="" />}
                onClick={() => tool(label)}
              >
                {label}
              </SpecTextButton>
            ))}
          </nav>
        </aside>
      );
    };
  },
  { name: 'MaterialPanel', props: ['editor', 'density'] },
);
