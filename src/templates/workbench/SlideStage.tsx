import { defineComponent, ref, watch, onMounted, onUnmounted } from 'vue';
import { ImageFill } from './ImageFill';
import { textIcon } from './WorkbenchHeader';
import { SpecTextButton } from '../../components';
import { asset, constrain, materials, slides, type Placement } from './workbenchData';
import { visibleAt, type Material } from './timelineModel';
import type { Editor } from './editor';
import { workbenchSize } from './workbenchTokens';

const corners = ['nw', 'ne', 'se', 'sw'] as const;
type Gesture = 'move' | 'rotate' | (typeof corners)[number];

const TimedVideo = defineComponent(
  (props: { box: Material; editor: Editor; preview?: boolean }) => {
    const el = ref<HTMLVideoElement>();
    const e = props.editor;
    function sync() {
      const video = el.value;
      if (!video) return;
      const active = !!props.preview === e.preview;
      const t =
        (e.now - props.box.start) * (Number.isFinite(video.duration) ? video.duration / props.box.duration : 1);
      video.volume = props.box.volume / 100;
      video.muted = props.box.volume === 0;
      const playing = active && e.playing && !e.preparing;
      if (!playing) video.pause();
      if (Number.isFinite(video.duration)) {
        const rate = video.duration / props.box.duration;
        video.playbackRate = Math.min(4, Math.max(0.25, rate));
      }
      if (video.readyState && Math.abs(video.currentTime - t) > (playing ? 0.2 : 0.015))
        video.currentTime = Math.min(t, video.duration || 0);
      if (playing && video.paused && !video.ended) video.play().catch(() => {});
    }
    watch(
      () => [e.now, e.playing, e.preview, e.preparing, props.box.volume, props.box.start, props.box.duration],
      sync,
      { flush: 'post' },
    );
    onMounted(sync);
    onUnmounted(() => el.value?.pause());
    return () => (
      <video
        ref={el}
        class="suke-wb__art"
        playsinline
        preload="auto"
        src={asset('lesson.mp4')}
        poster={materials.video.image}
        onLoadedmetadata={sync}
      />
    );
  },
  { name: 'TimedVideo', props: ['box', 'editor', 'preview'] },
);

export const SlideStage = defineComponent(
  (props: { editor: Editor; density: number; preview?: boolean }) => {
    const e = props.editor;
    const previewBox = (box: Placement) => e.setBox(box, true);
    const slide = ref<HTMLElement>();
    let drag: { pointer: number; start: Placement; kind: Gesture; from: { x: number; y: number } } | undefined;
    // Material data stays in the slide's own pixel coordinates as the available space changes.
    function point(event: PointerEvent) {
      const rect = slide.value!.getBoundingClientRect();
      return {
        x: ((event.clientX - rect.left) * workbenchSize.slideWidth) / rect.width,
        y: ((event.clientY - rect.top) * workbenchSize.slideHeight) / rect.height,
      };
    }

    function begin(event: PointerEvent, box: Material) {
      if (event.button !== 0 || drag) return;
      const target = event.currentTarget as HTMLElement;
      const handle = (event.target as Element).closest<HTMLElement>('[data-handle]');
      drag = {
        pointer: event.pointerId,
        start: box,
        from: point(event),
        kind: (handle?.dataset.handle ?? 'move') as Gesture,
      };
      target.setPointerCapture(event.pointerId);
      e.pause();
      e.select(box.id, 'canvas');
    }

    function move(event: PointerEvent) {
      if (!drag || event.pointerId !== drag.pointer) return;
      const { from, start, kind } = drag;
      const p = point(event);
      const dx = p.x - from.x,
        dy = p.y - from.y;
      if (kind === 'move') {
        previewBox(constrain({ ...start, x: start.x + dx, y: start.y + dy }));
      } else if (kind === 'rotate') {
        const angle = (pos: typeof p) =>
          Math.atan2(pos.y - start.y - start.height / 2, pos.x - start.x - start.width / 2);
        const degrees = start.angle + ((angle(p) - angle(from)) * 180) / Math.PI;
        previewBox(constrain({ ...start, angle: event.shiftKey ? Math.round(degrees / 15) * 15 : degrees }));
      } else {
        // Resolve the pointer delta in the rotated axes and keep the opposite corner stationary.
        const r = (start.angle * Math.PI) / 180,
          c = Math.cos(r),
          s = Math.sin(r);
        const sx = kind.endsWith('e') ? 1 : -1,
          sy = kind.startsWith('s') ? 1 : -1;
        const width = Math.max(16, start.width + sx * (dx * c + dy * s));
        const height = Math.max(16, start.height + sy * (dy * c - dx * s));
        const dw = width - start.width,
          dh = height - start.height;
        previewBox(
          constrain({
            ...start,
            width,
            height,
            x: start.x + (sx * dw * c - sy * dh * s - dw) / 2,
            y: start.y + (sx * dw * s + sy * dh * c - dh) / 2,
          }),
        );
      }
    }

    function finish(event: PointerEvent) {
      if (drag?.pointer !== event.pointerId) return;
      const changed = e.page !== e.base;
      drag = undefined;
      if (event.type === 'pointerup' && changed) e.commit(e.page);
      else {
        e.cancelDraft();
        if (e.compact && event.type === 'pointerup') e.select(e.selected);
      }
    }

    function object(box: Material) {
      if (!visibleAt(box, e.now)) return null;
      const selected = box.id === e.selected && !props.preview;
      const info = materials[box.material];
      return (
        <div
          key={box.id}
          class={[
            'suke-wb__object',
            { 'is-selected': selected, 'is-related': !props.preview && e.related.has(box.id) },
          ]}
          role={props.preview ? 'img' : 'button'}
          tabindex={props.preview ? undefined : 0}
          aria-label={box.name}
          aria-pressed={props.preview ? undefined : selected}
          data-object={box.id}
          style={{
            left: (100 * box.x) / workbenchSize.slideWidth + '%',
            top: (100 * box.y) / workbenchSize.slideHeight + '%',
            width: (100 * box.width) / workbenchSize.slideWidth + '%',
            height: (100 * box.height) / workbenchSize.slideHeight + '%',
            transform: 'rotate(' + box.angle + 'deg)',
          }}
          onPointerdown={(ev) => {
            if (!props.preview) begin(ev, box);
          }}
          onPointermove={move}
          onPointerup={finish}
          onPointercancel={finish}
          onLostpointercapture={finish}
          onDblclick={() => e.select(box.id)}
          onKeydown={(ev) => {
            if (ev.key === 'Enter' || ev.key === ' ') {
              ev.preventDefault();
              e.select(box.id);
            }
          }}
        >
          {box.material === 'video' ? (
            <TimedVideo editor={e} box={box} preview={props.preview} />
          ) : box.material === 'guide' ? (
            <img src={info.image} draggable={false} alt="" class="suke-wb__art" />
          ) : (
            <ImageFill class="suke-wb__art" src={info.image} density={props.density} />
          )}
          {selected && (
            <div class="suke-wb__outline">
              {box.material !== 'video' && (
                <img data-handle="rotate" src={asset('rotation.svg')} alt="旋转素材" draggable={false} />
              )}
              {corners.map((c, i) => (
                <img
                  key={c}
                  data-handle={c}
                  src={asset(i === 0 ? 'handle-first.svg' : 'handle.svg')}
                  alt=""
                  draggable={false}
                />
              ))}
            </div>
          )}
        </div>
      );
    }
    return () => {
      const p = e.page,
        i = p.slide;
      const fade = p.effects.find((o) => o.id === 'fade');
      const transition = p.effects.find((o) => o.id === 'transition');
      const progress = (o: typeof fade) =>
        !o || !e.ready ? 1 : Math.max(0, Math.min(1, (e.now - o.start) / o.duration));
      const content = fade && e.ready ? progress(fade) : 1;
      return (
        <div
          class={['suke-wb__stage', { 'is-preview': props.preview }]}
          aria-label="画布预览"
          onPointerdown={(ev) => {
            if (!props.preview && !(ev.target as Element).closest('.suke-wb__object,.suke-wb__toolbar'))
              e.select('');
          }}
        >
          <div class="suke-wb__slide" ref={slide}>
            {i !== null && p.courseVisible && (
              <div
                class="wb-course-image"
                style={{
                  opacity: 0.35 + 0.45 * progress(transition) + 0.2 * content,
                  transform: 'translateX(' + (1 - progress(transition)) * -4 + '%)',
                }}
              >
                <ImageFill
                  key={i}
                  class="suke-wb__cover"
                  src={slides[i].image}
                  density={props.density}
                  alt={'第 ' + (i + 1) + ' 页课件'}
                />
              </div>
            )}
            {p.items.map(object)}
          </div>
          {e.item && !props.preview && (
            <div class="suke-wb__toolbar" role="toolbar" aria-label="素材操作">
              <SpecTextButton
                aria-label="同步至其他页"
                icon={textIcon('sync')}
                state={e.item.material === 'video' ? 'disabled' : 'default'}
                onClick={e.sync}
              >
                <span class="suke-wb__operation">同步至其他页</span>
              </SpecTextButton>
              <i class="suke-wb__line" />
              <SpecTextButton aria-label="删除" icon={textIcon('delete')} onClick={() => e.remove()}>
                <span class="suke-wb__operation">删除</span>
              </SpecTextButton>
            </div>
          )}
        </div>
      );
    };
  },
  { name: 'SlideStage', props: ['editor', 'density', 'preview'] },
);
