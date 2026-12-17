import { computed, defineComponent, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { LinkOne } from '@icon-park/vue-next';
import { SpecFigmaIcon, SpecIconButton, SpecTag, SpecTextButton, SpecTooltip } from '../../components';
import figmaIconSvgs from '../../design-system/figmaIconSvgs.json';
import { suKeTokens } from '../../tokens';
import { asset, type TimelineContext } from './workbenchData';
import { workbenchSize } from './workbenchTokens';
import {
  canTrim,
  duration,
  end,
  fmt,
  latest,
  maySetDuration,
  occupancy,
  retime,
  round,
  snap,
  summaryGeometry,
  trackOrder,
  type Clip,
  type Edge,
  type LessonPage,
  type Material,
  type Span,
} from './timelineModel';
import type { Editor } from './editor';
import { NumericField } from './TimingControls';
import './timeline.css';

type Drag = {
  pointer: number;
  x: number;
  scroll: number;
  original: LessonPage;
  scale: number;
  startTime: number;
  clip?: Clip;
  edge: Edge;
  changed: boolean;
};
const minZoom = 24;
const maxZoom = 100;
const toolbarIcon = (name: '试听' | '成功' | '错误') => {
  const icon = figmaIconSvgs.icons[name];
  return <span class="tl-glyph" aria-hidden="true" data-figma-node={icon.figmaId} innerHTML={icon.svg} />;
};
const glyph = (name: string, size: number = suKeTokens.icon[16]) => (
  <span class="tl-glyph" aria-hidden="true">
    <SpecFigmaIcon name={name} size={size} />
  </span>
);

export const TimelinePanel = defineComponent(
  (props: { context: TimelineContext; editor: Editor }, { slots }) => {
    const e = props.editor;
    const host = ref<HTMLElement>(),
      ruler = ref<HTMLElement>(),
      labels = ref<HTMLElement>(),
      scroll = ref<HTMLElement>();
    const scrollbarWidth = ref(0);
    const scrollbarHeight = ref(0);
    let initialLayout = true;
    const scrollX = ref(0);
    const width = ref(0);
    // The zoom slider represents pixels per second, independent of page length.
    const scale = ref(30);
    const label = computed(() => (width.value < 460 ? 100 : width.value < 750 ? 120 : 136));
    const inset = suKeTokens.spacing[12];
    const room = computed(() => Math.max(100, width.value - label.value - inset));
    const active = ref(''),
      text = ref('');
    const height = ref<number>(workbenchSize.timelineHeight);
    const bounds = ref({ min: 180, max: 600 });
    const size = computed(() => Math.min(bounds.value.max, Math.max(bounds.value.min, height.value)));
    let observer: ResizeObserver;
    let sizing: { y: number; old: number; pointer: number } | undefined;
    let drag: Drag | undefined;
    onMounted(() => {
      if (!host.value) return;
      host.value.addEventListener('pointerdown', clearOnBackground, true);
      observer = new ResizeObserver(() => {
        const el = host.value!;
        if (!el?.parentElement) return;
        const h = el.parentElement!.clientHeight;
        const min = h < 330 ? Math.max(100, Math.floor(h * 0.52)) : h < 510 ? 150 : 180;
        // Allow the default height in split view while keeping space for the slide.
        const max = Math.max(
          min,
          Math.min(workbenchSize.timelineHeight, h - 125),
          Math.min(h * 0.7, h - (h < 510 ? 125 : 228)),
        );
        // Leave selected material in view without overriding user-chosen folds.
        if (initialLayout && h > 0) {
          if (h < 610 && e.item) e.expanded.course = false;
          initialLayout = false;
        }
        const viewport = scroll.value;
        if (viewport?.parentElement) {
          scrollbarWidth.value = viewport.offsetWidth - viewport.clientWidth;
          width.value = viewport.parentElement.clientWidth - scrollbarWidth.value;
          scrollbarHeight.value = viewport.offsetHeight - viewport.clientHeight;
        }
        bounds.value = { min, max: Math.floor(max) };
      });
      observer.observe(host.value!.parentElement!);
      observer.observe(host.value!);
      if (scroll.value) observer.observe(scroll.value);
    });
    onBeforeUnmount(() => {
      host.value?.removeEventListener('pointerdown', clearOnBackground, true);
      observer?.disconnect();
    });
    function changeHeight(n: number) {
      height.value = Math.round(Math.max(bounds.value.min, Math.min(bounds.value.max, n)));
    }
    function endResize(ev: PointerEvent) {
      if (!sizing || sizing.pointer !== ev.pointerId) return;
      if (ev.type === 'pointercancel') height.value = sizing.old;
      sizing = undefined;
    }
    function returnToTimeline() {
      e.pause();
      e.setVoice(text.value);
      e.script = false;
    }
    function follow() {
      const el = scroll.value;
      if (!el || drag) return;
      const x = e.now * scale.value - el.scrollLeft;
      if (x < 0 || x > room.value) el.scrollLeft = Math.max(0, e.now * scale.value - room.value * 0.38);
    }
    function setZoom(value: number) {
      scale.value = Math.min(maxZoom, Math.max(minZoom, value));
    }
    function reveal() {
      const el = scroll.value;
      if (!el || !e.selected || drag) return;
      const row = el.querySelector('.tl-clip[aria-pressed="true"]')?.closest<HTMLElement>('.tl-row');
      if (!row) return;
      const top = row.offsetTop,
        bottom = top + row.offsetHeight;
      if (top < el.scrollTop) el.scrollTop = top;
      else if (bottom > el.scrollTop + el.clientHeight) el.scrollTop = bottom - el.clientHeight;
    }
    watch(
      () => [e.selected, e.revision, e.item?.target],
      () => nextTick(reveal),
    );
    watch(
      [() => e.revision, () => e.script],
      () => {
        if (e.script) text.value = e.page.voice.map((o) => o.name).join('');
      },
      { immediate: true },
    );
    watch(
      () => e.index,
      () => {
        scrollX.value = 0;
        if (scroll.value) scroll.value.scrollTo(0, 0);
      },
    );
    // Measure the actual lane before following the playhead on initial load.
    // Restore its scroll origin when the script view hands back the track area.
    watch(
      scroll,
      (el, previous) => {
        if (previous) observer?.unobserve(previous);
        if (el) {
          observer?.observe(el);
          el.scrollLeft = scrollX.value;
        }
      },
      { flush: 'post' },
    );
    watch(
      [() => e.now, room, scale, scroll],
      () => {
        if (width.value > 0 && !e.preview && scroll.value) follow();
      },
      { flush: 'post' },
    );
    watch(
      () => e.preview,
      () => nextTick(() => follow()),
    );
    // A gutter appearing or disappearing can clamp one axis before its companion has resized.
    watch([scrollbarWidth, scrollbarHeight], () => syncScroll(), { flush: 'post' });
    // The ruler shares only the horizontal axis. The label list shares only the vertical axis.
    function syncScroll(ev?: Event) {
      const el = ev ? (ev.currentTarget as HTMLElement) : scroll.value;
      if (!el) return;
      if (el !== labels.value) {
        scrollX.value = el.scrollLeft;
        const horizontal = el === scroll.value ? ruler.value : scroll.value;
        if (horizontal && horizontal.scrollLeft !== el.scrollLeft) horizontal.scrollLeft = el.scrollLeft;
      }
      if (el !== ruler.value) {
        const vertical = el === scroll.value ? labels.value : scroll.value;
        if (vertical && vertical.scrollTop !== el.scrollTop) vertical.scrollTop = el.scrollTop;
      }
    }
    function pointer(x: number) {
      const el = scroll.value!;
      return round(Math.max(0, (x - el.getBoundingClientRect().left + el.scrollLeft - inset) / scale.value));
    }
    // Check the original hit before the scroll container captures a clip or playhead drag.
    function clearOnBackground(ev: PointerEvent) {
      if (ev.button !== 0 || !ev.isPrimary || drag || sizing || e.script) return;
      const target = ev.target as Element;
      // Scrollbars target the viewport itself. Its content covers the empty track area.
      if (target === scroll.value) return;
      if (target.closest('button, input, [role="button"], [role="slider"], [role="separator"], .wb-number')) return;
      if (target.closest('.tl-line, .tl-block, .tl-label > *, .tl-duration, .tl-state')) return;
      host.value?.querySelector<HTMLElement>('.tl-clip:focus')?.blur();
      if (e.selected) e.select('');
    }
    function start(ev: PointerEvent, clip?: Clip, edge: Edge = 'move') {
      if (ev.button !== 0 || drag) return;
      if (!clip && (ev.target as Element).closest('.tl-block')) return;
      ev.stopPropagation();
      if (clip?.id === 'transition') {
        e.notify('切页动效已锁定');
        return;
      }
      const el = scroll.value!;
      e.pause();
      if (clip) e.select(clip.id, 'canvas');
      drag = {
        pointer: ev.pointerId,
        x: ev.clientX,
        scroll: el.scrollLeft,
        scale: scale.value,
        original: e.base,
        clip,
        edge,
        changed: false,
        startTime: e.now,
      };
      el.setPointerCapture(ev.pointerId);
      if (!clip) e.seek(pointer(ev.clientX));
    }
    function move(ev: PointerEvent) {
      const el = scroll.value!;
      if (!drag) return;
      const d = drag;
      if (d.pointer !== ev.pointerId) return;
      const bounds = el.getBoundingClientRect();
      if (ev.clientX > bounds.right - 16) el.scrollLeft += 10;
      if (ev.clientX < bounds.left + 10) el.scrollLeft -= 10;
      if (!d.clip) {
        e.seek(pointer(ev.clientX));
        return;
      }
      const dx = ev.clientX - d.x + el.scrollLeft - d.scroll;
      if (Math.abs(dx) < 3 && !d.changed) return;
      const clip = d.clip;
      if ('mode' in clip && clip.mode === 'bind') {
        if (!d.changed) e.notify('时间已绑定，请先切换为自定义');
        d.changed = true;
        return;
      }
      d.changed = true;
      active.value = clip.id;
      const n = (d.edge === 'right' ? end(clip) : clip.start) + dx / d.scale;
      const time = ev.altKey ? n : snap(d.original, clip, d.edge, n, d.startTime, d.scale).result;
      e.showDraft(retime(d.original, clip.id, d.edge, time));
    }
    function finish(ev: PointerEvent) {
      if (!drag || drag.pointer !== ev.pointerId) return;
      const d = drag;
      drag = undefined;
      if (ev.type === 'pointercancel') {
        e.cancelDraft();
        e.seek(d.startTime);
      } else if (d.clip) {
        if (d.changed) {
          if (e.base !== e.page) e.commit(e.page);
          else e.cancelDraft();
        } else if (e.compact) e.select(d.clip.id, 'track');
      }
      active.value = '';
    }
    function adjust(ev: KeyboardEvent, clip: Clip) {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        e.select(clip.id, 'track');
        return;
      }
      if (!['ArrowLeft', 'ArrowRight'].includes(ev.key)) return;
      ev.preventDefault();
      if (clip.id === 'transition') return e.notify('切页动效已锁定');
      if ('mode' in clip && clip.mode === 'bind') return e.notify('时间已绑定，请先切换为自定义');
      e.select(clip.id, 'canvas');
      e.commit(retime(e.page, clip.id, 'move', clip.start + (ev.key === 'ArrowRight' ? 1 : -1) * 0.1));
    }
    const summaryStyles = (spans: Span[]) =>
      summaryGeometry(spans, scale.value, suKeTokens.spacing[2]).map(({ left, width }) => ({
        left: left + 'px',
        width: width + 'px',
      }));
    const pos = (clip: Span) => ({
      left: clip.start * scale.value + 'px',
      width: Math.max(1, clip.duration * scale.value) + 'px',
    });
    function clipBar(
      clip: Clip,
      options: { material?: Material; target?: Material; voiceStyle?: ReturnType<typeof pos> },
    ) {
      const { material, target, voiceStyle } = options;
      const locked = clip.id === 'transition';
      const timing = fmt(clip.start) + '–' + fmt(end(clip)) + ' 秒';
      const title =
        clip.name +
        ' · ' +
        timing +
        (locked ? ' · 已锁定' : target ? ' · 跟随 ' + target.name : material?.mode === 'follow' ? ' · 跟随本页' : '');
      const resizable = material && canTrim(material);
      const label = voiceStyle ? clip.name.replace(/[。！？，]$/, '') : clip.name;
      return (
        <div
          key={clip.id}
          class={[
            'tl-clip',
            {
              'is-locked': locked || target,
              'is-bound': !!target,
              'is-narrow': clip.duration * scale.value < 56,
              'is-moving': active.value === clip.id,
            },
          ]}
          style={voiceStyle ?? pos(clip)}
          role="button"
          tabindex={0}
          aria-label={title}
          aria-pressed={clip.id === e.selected}
          data-clip={clip.id}
          onKeydown={(ev) => adjust(ev, clip)}
          onPointerdown={(ev) => start(ev, clip)}
        >
          {resizable && (
            <span
              class="tl-trim start"
              data-edge="left"
              title="调整开始时间"
              onPointerdown={(ev) => start(ev, clip, 'left')}
            />
          )}
          <SpecTooltip class="tl-clip-text" overflowText={label}>
            {clip.name}
          </SpecTooltip>
          {resizable && (
            <span
              class="tl-trim finish"
              data-edge="right"
              title="调整结束时间"
              onPointerdown={(ev) => start(ev, clip, 'right')}
            />
          )}
        </div>
      );
    }
    function row(clip: Clip, material?: Material) {
      const target = material?.target ? e.page.items.find((o) => o.id === material.target) : undefined;
      return {
        id: clip.id,
        kind: material ? 'tl-media' : 'tl-course',
        group: false,
        label: (
          <div class="tl-label">
            <SpecTooltip overflowText={clip.name} />
            {target && (
              <span class="tl-link" aria-label={'跟随 ' + target.name}>
                <LinkOne size={suKeTokens.icon[14]} strokeWidth={3} />
              </span>
            )}
          </div>
        ),
        lane: (
          <div class="tl-lane" onPointerdown={(ev) => start(ev)}>
            {clipBar(clip, { material, target })}
          </div>
        ),
      };
    }
    function group(id: 'course' | 'materials') {
      const p = e.page,
        course = id === 'course',
        title = course ? '课件' : '素材',
        expanded = e.expanded[id];
      const hasChildren = !course || p.effects.length > 0;
      const content = p.effects.length ? latest(p.effects) : e.tail;
      const segments = course ? [] : occupancy(p.items);
      const styles = summaryStyles(
        course
          ? [
              { start: 0, duration: content },
              ...(content < e.tail ? [{ start: content, duration: e.tail - content }] : []),
            ]
          : segments,
      );
      return {
        id,
        kind: course ? 'tl-course' : 'tl-media',
        group: true,
        label: (
          <button
            type="button"
            class="tl-label"
            disabled={!hasChildren}
            aria-expanded={hasChildren ? expanded : undefined}
            aria-label={hasChildren ? (expanded ? '收起' : '展开') + title : title}
            onClick={() => (e.expanded[id] = !expanded)}
          >
            <b>{title}</b>
            {hasChildren && glyph(expanded ? '下' : '右')}
          </button>
        ),
        lane: (
          <div class="tl-lane" onPointerdown={(ev) => start(ev)}>
            {course ? (
              <>
                <div class="tl-block" style={styles[0]} title={'实际课件内容 · ' + fmt(content) + ' 秒'}>
                  {p.effects.length ? '课件内容' : '静态课件'}
                </div>
                {content < e.tail && (
                  <div class="tl-block tl-hold" style={styles[1]} title="保持末帧，课件声音已结束">
                    保持末帧
                  </div>
                )}
              </>
            ) : (
              segments.map((seg, i) => (
                <div
                  key={seg.start}
                  class={[
                    'tl-block',
                    {
                      'is-overlap': seg.count > 1,
                      'is-dense': seg.count > 2,
                      'is-short': seg.duration * scale.value < 50,
                    },
                  ]}
                  title={fmt(seg.start) + '–' + fmt(end(seg)) + ' 秒 · ' + seg.count + ' 个素材'}
                  style={styles[i]}
                >
                  {seg.duration * scale.value >= 42
                    ? seg.count > 1
                      ? '重叠 ' + seg.count
                      : '素材'
                    : seg.count > 1 && seg.duration * scale.value >= 16
                      ? seg.count
                      : ''}
                </div>
              ))
            )}
          </div>
        ),
      };
    }
    function voice() {
      const segments = e.page.voice;
      const voices = summaryStyles(segments);
      return {
        id: 'voice',
        kind: 'tl-voice',
        group: true,
        label: (
          <div class="tl-label">
            <b>配音</b>
          </div>
        ),
        lane: (
          <div class="tl-lane" onPointerdown={(ev) => start(ev)}>
            {segments.length ? (
              segments.map((v, i) => clipBar(v, { voiceStyle: voices[i] }))
            ) : (
              <span class="tl-empty">暂无配音</span>
            )}
          </div>
        ),
      };
    }
    function tracks() {
      const p = e.page;
      // Build both columns from one ordered list so folding and binding never displace a label.
      const rows = [voice()];
      if (p.courseVisible && p.slide !== null) {
        rows.push(group('course'));
        if (e.expanded.course) rows.push(...p.effects.map((clip) => row(clip)));
      }
      if (p.items.length) {
        rows.push(group('materials'));
        if (e.expanded.materials) rows.push(...trackOrder(p.items).map((clip) => row(clip, clip)));
      }
      const rowClass = (r: (typeof rows)[number]) => ['tl-row', r.kind, r.group ? 'tl-group' : 'tl-child'];
      // Keep the scroll origin stable during a trim, then end at the last occupied pixel.
      const tail = drag ? Math.max(e.tail, duration(drag.original)) : e.tail;
      const extent = Math.max(room.value, Math.round(tail * scale.value));
      const step = scale.value < 50 ? 2 : 1;
      const minor = step / 10;
      const ticks = Array.from(
        { length: Math.min(5000, Math.floor(extent / (minor * scale.value)) + 1) },
        (_, i) => i,
      );
      const trackWidth = { width: extent + inset + 'px' };
      const head = Math.min(e.now * scale.value, extent - 1);
      const relative = head - scrollX.value;
      const playhead = {
        left: inset + head + 'px',
        visibility: relative < -1 || relative > room.value ? 'hidden' : 'visible',
      } as const;
      const atStart = relative < 25;
      const atEnd = relative > room.value - 31;
      return (
        <div
          class="tl-tracks"
          style={{
            '--tl-label': label.value + 'px',
            '--tl-inset': inset + 'px',
            '--tl-gutter': scrollbarWidth.value + 'px',
            '--tl-scrollbar': scrollbarHeight.value + 'px',
          }}
        >
          <div class="tl-ruler" ref={ruler} onScroll={syncScroll}>
            <div class="tl-row tl-ruler-strip" style={trackWidth}>
              <div class="tl-scale" onPointerdown={(ev) => start(ev)} aria-label="时间刻度">
                {ticks.map((i) => {
                  const time = round(minor * i);
                  return (
                    <span
                      key={i}
                      class={['tl-tick', { major: i % 10 === 0 }]}
                      style={{ left: time * scale.value + 'px' }}
                    >
                      {i % 10 === 0 &&
                      Math.abs(time - e.now) * scale.value > (atEnd && time < e.now ? 68 : 34) &&
                      (time === 0 || time * scale.value < extent - 14) ? (
                        <span>{time}</span>
                      ) : null}
                    </span>
                  );
                })}
              </div>
              <div
                class={['tl-playhead', { 'at-start': atStart, 'at-end': atEnd }]}
                style={playhead}
                data-playhead=""
              >
                <div
                  role="slider"
                  aria-label="播放头"
                  aria-valuemin={0}
                  aria-valuemax={e.tail}
                  aria-valuenow={e.now}
                  tabindex={0}
                  class="tl-flag"
                  onPointerdown={(ev) => start(ev)}
                >
                  {fmt(e.now)}s
                </div>
                <div class="tl-line" onPointerdown={(ev) => start(ev)} />
              </div>
            </div>
          </div>
          <div class="tl-list" ref={labels} onScroll={syncScroll}>
            {rows.map((r) => (
              <div key={r.id} class={rowClass(r)}>
                {r.label}
              </div>
            ))}
          </div>
          <div
            ref={scroll}
            class="tl-scroll"
            onScroll={syncScroll}
            onPointermove={move}
            onPointerup={finish}
            onPointercancel={finish}
            onLostpointercapture={finish}
          >
            <div class="tl-content" style={trackWidth}>
              {rows.map((r) => (
                <div
                  key={r.id}
                  class={[
                    ...rowClass(r),
                    {
                      'is-selected': !r.group && r.id === e.selected,
                      'is-related': !r.group && e.related.has(r.id),
                    },
                  ]}
                  data-track={r.group ? undefined : r.id}
                >
                  {r.lane}
                </div>
              ))}
              <div class="tl-line" style={playhead} onPointerdown={(ev) => start(ev)} />
            </div>
          </div>
        </div>
      );
    }
    function toolbar() {
      return (
        <div class="tl-tools">
          <div class="tl-meta">
            <SpecTextButton size="medium" icon={toolbarIcon('试听')} aria-label="单页预览" onClick={e.openPreview}>
              单页预览
            </SpecTextButton>
            {maySetDuration(e.page) ? (
              <NumericField label="单页时长" value={e.tail} onSave={e.setDuration} onError={e.notify} />
            ) : (
              <span aria-label="页面时长" title="当前页面时长" class="tl-duration">
                {fmt(e.tail)} 秒
              </span>
            )}
            {e.status && (
              <span class={['tl-state', { 'is-ready': e.ready }]} role="status">
                <i class="suke-wb__line" aria-hidden="true" />
                {toolbarIcon(e.ready ? '成功' : '错误')}
                <SpecTooltip overflowText={e.status} />
              </span>
            )}
          </div>
          <div class="tl-actions">
            <SpecIconButton
              size={suKeTokens.size[28] as 28}
              ariaLabel="缩小时间轴"
              icon={glyph('减', suKeTokens.icon[20])}
              onClick={() => setZoom(scale.value - 5)}
              state={scale.value <= minZoom ? 'disabled' : 'default'}
            />
            <input
              type="range"
              class="wb-range"
              min={minZoom}
              max={maxZoom}
              value={scale.value}
              style={{ '--progress': `${((scale.value - minZoom) / (maxZoom - minZoom)) * 100}%` }}
              aria-label="时间轴缩放"
              onInput={(ev) => setZoom(Number((ev.target as HTMLInputElement).value))}
            />
            <SpecIconButton
              size={suKeTokens.size[28] as 28}
              ariaLabel="放大时间轴"
              icon={glyph('加', suKeTokens.icon[20])}
              onClick={() => setZoom(scale.value + 5)}
              state={scale.value >= maxZoom ? 'disabled' : 'default'}
            />
          </div>
        </div>
      );
    }
    return () => {
      if (slots.default)
        return (
          <section class="suke-wb__timeline" aria-label="时间轴">
            {slots.default(props.context)}
          </section>
        );
      return (
        <section
          ref={host}
          class="suke-wb__timeline wb-dock"
          aria-label="时间轴"
          style={{ height: size.value + 'px' }}
        >
          <div
            class="tl-grip"
            role="separator"
            aria-label="调整时间轴高度"
            aria-orientation="horizontal"
            tabindex={0}
            aria-valuemin={bounds.value.min}
            aria-valuemax={bounds.value.max}
            aria-valuenow={size.value}
            title="向上拖动拉高时间轴，向下拖动缩小"
            onPointerdown={(ev) => {
              if (ev.button !== 0) return;
              ev.preventDefault();
              sizing = { y: ev.clientY, old: size.value, pointer: ev.pointerId };
              (ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId);
            }}
            onPointermove={(ev) => {
              if (sizing?.pointer === ev.pointerId) changeHeight(sizing.old + sizing.y - ev.clientY);
            }}
            onPointerup={endResize}
            onPointercancel={endResize}
            onLostpointercapture={endResize}
            onKeydown={(ev) => {
              if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(ev.key)) return;
              ev.preventDefault();
              const delta = ev.shiftKey ? 60 : 20;
              if (ev.key === 'Home') changeHeight(bounds.value.min);
              else if (ev.key === 'End') changeHeight(bounds.value.max);
              else changeHeight(size.value + (ev.key === 'ArrowUp' ? delta : -delta));
            }}
          />
          {e.script ? (
            <SpecIconButton
              className="tl-toggle"
              size={suKeTokens.size[24] as 24}
              ariaLabel="展开时间轴"
              icon={glyph('上')}
              onClick={returnToTimeline}
            />
          ) : (
            <button
              type="button"
              class="tl-toggle tl-collapse"
              aria-label="折叠时间轴"
              data-figma-node="14578:1368"
              onPointerdown={(ev) => ev.stopPropagation()}
              onClick={() => e.notify('折叠仅展示入口')}
            >
              <img src={asset('timeline-collapse.svg')} alt="" draggable={false} />
            </button>
          )}
          {e.script ? (
            <div class="tl-script">
              <div>
                <strong>配音文案</strong>
                <SpecTag color="blue">文本驱动</SpecTag>
              </div>
              <textarea
                aria-label="配音文案"
                value={text.value}
                onInput={(ev) => (text.value = (ev.target as HTMLTextAreaElement).value)}
                onBlur={() => e.setVoice(text.value)}
              />
              <p>修改后，单页预览会更新配音及页面效果。</p>
            </div>
          ) : (
            <>
              {toolbar()}
              {tracks()}
            </>
          )}
        </section>
      );
    };
  },
  { name: 'TimelinePanel', props: ['context', 'editor'] },
);
