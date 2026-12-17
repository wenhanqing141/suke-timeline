import { defineComponent, ref } from 'vue';
import { SpecInputNumber, SpecSelect, SpecSwitch } from '../../components';
import { materials } from './workbenchData';
import { canBind, canTrim, end, retime, round, type Mode } from './timelineModel';
import type { Editor } from './editor';

/** Stage a single timeline edit until the user confirms it or leaves the field. */
export const NumericField = defineComponent(
  (props: {
    label: string;
    value: number;
    stepper?: boolean;
    min?: number;
    disabled?: boolean;
    onSave: (n: number) => void;
    onError: (s: string) => void;
  }) => {
    const draft = ref<number | null>();
    function commit() {
      const n = draft.value;
      draft.value = undefined;
      if (n === undefined || props.disabled) return;
      if (n === null || !Number.isFinite(n)) props.onError('请输入有效数值，已保留原值');
      else if (n !== props.value) props.onSave(n);
    }
    return () => (
      <div
        class="wb-number"
        onFocusin={(ev) => {
          if (ev.target instanceof HTMLInputElement) ev.target.select();
        }}
        onFocusout={commit}
        onKeydown={(ev) => {
          if (!(ev.target instanceof HTMLInputElement)) return;
          if (ev.key === 'Escape') draft.value = undefined;
          if (ev.key === 'Enter' || ev.key === 'Escape') {
            ev.preventDefault();
            ev.target.blur();
          }
        }}
      >
        <SpecInputNumber
          inputLabel={props.label}
          suffixText="秒"
          precision={2}
          min={props.min ?? 0}
          controls={props.stepper === true}
          disabled={props.disabled}
          value={draft.value === undefined ? props.value : draft.value}
          onChange={(value, source) => {
            draft.value = value;
            if (source === 'step') commit();
          }}
        />
      </div>
    );
  },
  { name: 'NumericField', props: ['label', 'value', 'stepper', 'min', 'disabled', 'onSave', 'onError'] },
);

const modes: Mode[] = ['follow', 'custom', 'bind'];
const modeLabels = ['跟随本页', '自定义', '绑定元素'];
export const TimingControls = defineComponent(
  (props: { editor: Editor }) => () => {
    const e = props.editor,
      o = e.item!;
    const video = o.material === 'video';
    // Keep the range mounted while dragging through zero. Hide it when the change is committed.
    const muted = video && e.base.items.find((item) => item.id === o.id)?.volume === 0;
    const targets = e.page.items.filter((t) => canBind(e.page, o.id, t.id));
    const targetIndex = targets.findIndex((t) => t.id === o.target);
    const mode = e.pending === o.id ? 'bind' : o.mode;
    const locked = mode !== 'custom';
    const input = (side: 'start' | 'end', label: string) => (
      <div class="wb-timing-row">
        <span>{label}</span>
        <NumericField
          value={side === 'start' ? o.start : end(o)}
          label={label}
          stepper
          min={side === 'end' ? round(o.start + 0.01) : 0}
          disabled={locked || (side === 'end' && !canTrim(o))}
          onError={e.notify}
          onSave={(n) => {
            if (side === 'start' && n < 0) return e.notify('开始时间不能小于 0 秒');
            if (side === 'end' && n <= o.start) return e.notify('结束时间必须晚于开始时间');
            e.commit(retime(e.page, o.id, side === 'start' ? 'move' : 'right', n));
          }}
        />
      </div>
    );
    return (
      <>
        <section class="wb-timing" aria-label="时间设置">
          <div class="wb-timing-title">
            <strong>时间设置</strong>
            {!video && (
              <SpecSelect
                ariaLabel="时间模式"
                className="wb-select"
                selectedIndex={modes.indexOf(mode)}
                options={modeLabels}
                disabledOptions={targets.length ? undefined : { 2: '暂无可绑定元素' }}
                clearable={false}
                showOptionIcon={false}
                onChange={(index) => e.setMode(modes[index])}
              />
            )}
          </div>
          {mode === 'bind' && (
            <div class="wb-timing-row">
              <span>绑定目标</span>
              <SpecSelect
                ariaLabel="绑定目标"
                className="wb-select wb-bind"
                placeholder="请选择元素"
                clearable={false}
                selectedIndex={targetIndex < 0 ? null : targetIndex}
                options={targets.map((t) => t.name)}
                onChange={(index) => e.setMode('bind', targets[index].id)}
                v-slots={{
                  icon: ({ index }: { index: number }) => (
                    <img class="wb-target-thumb" src={materials[targets[index].material].image} alt="" />
                  ),
                }}
              />
            </div>
          )}
          {input('start', '开始时间')}
          {input('end', '结束时间')}
        </section>
        {video && (
          <section class="wb-timing" aria-label="音量设置">
            <div class="wb-timing-title">
              <strong>音量设置</strong>
              <label class="wb-mute">
                静音
                <SpecSwitch
                  {...{ role: 'switch' }}
                  aria-label="静音"
                  aria-checked={muted}
                  aria-pressed={undefined}
                  checked={muted}
                  onChange={(checked) => e.volume(checked ? 0 : o.lastVolume)}
                />
              </label>
            </div>
            {!muted && (
              <div class="wb-volume">
                <span>音量</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  class="wb-range"
                  style={{ '--progress': o.volume + '%' }}
                  aria-label="音量滑块"
                  aria-valuetext={o.volume + '%'}
                  value={o.volume}
                  onInput={(ev) => e.volume(Number((ev.target as HTMLInputElement).value), true)}
                  onChange={(ev) => e.volume(Number((ev.target as HTMLInputElement).value))}
                  onPointercancel={e.cancelDraft}
                />
                <output aria-label="音量值">{o.volume}</output>
              </div>
            )}
          </section>
        )}
      </>
    );
  },
  { name: 'TimingControls', props: ['editor'] },
);
