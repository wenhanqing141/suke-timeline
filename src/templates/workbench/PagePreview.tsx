import { defineComponent, onBeforeUnmount, onMounted, ref } from 'vue';
import { OffScreen } from '@icon-park/vue-next';
import { SpecFigmaIcon, SpecIconButton, SpecTag } from '../../components';
import { suKeTokens } from '../../tokens';
import type { Editor } from './editor';
import { SlideStage } from './SlideStage';
import { clock } from './timelineModel';
import { asset } from './workbenchData';
import './pagePreview.css';

export const PagePreview = defineComponent(
  (props: { editor: Editor; density: number }) => {
    const e = props.editor;
    const dialog = ref<HTMLDialogElement>();
    const media = ref<HTMLDivElement>();
    const expanded = ref(false);
    const syncFullscreen = () => {
      expanded.value = document.fullscreenElement === media.value;
    };

    onMounted(() => {
      dialog.value!.showModal();
      dialog.value!.querySelector('h3')?.focus({ preventScroll: true });
      document.addEventListener('fullscreenchange', syncFullscreen);
    });
    onBeforeUnmount(() => {
      document.removeEventListener('fullscreenchange', syncFullscreen);
      dialog.value?.close();
    });

    async function toggleFullscreen() {
      if (document.fullscreenElement === media.value) {
        await document.exitFullscreen();
      } else if (expanded.value) {
        expanded.value = false;
      } else if (document.fullscreenEnabled && media.value?.requestFullscreen) {
        try {
          await media.value.requestFullscreen();
        } catch {
          // Some embedded review windows allow only viewport-sized playback.
          expanded.value = true;
        }
      } else {
        expanded.value = true;
      }
    }

    function controls() {
      return (
        <div class="wb-player__controls" data-figma-node="14576:100308">
          <div class="wb-player__seek" style={{ '--played': (e.tail ? (e.now / e.tail) * 100 : 0) + '%' }}>
            <img
              class="wb-player__thumb"
              data-figma-node="I14577:979;2294:9797;14578:2638"
              src={asset('preview-seek-thumb.svg')}
              alt=""
              draggable={false}
            />
            <input
              type="range"
              aria-label="预览进度"
              aria-valuetext={clock(e.now)}
              min={0}
              max={e.tail}
              step={0.01}
              value={e.now}
              onInput={(ev) => {
                e.pause();
                e.seek(Number((ev.target as HTMLInputElement).value));
              }}
            />
          </div>
          <div class="wb-player__bar">
            <SpecIconButton
              ariaLabel={e.playing ? '暂停预览' : '播放预览'}
              onClick={e.play}
              icon={<SpecFigmaIcon name={e.playing ? 'pause' : 'play-one'} size={suKeTokens.icon[20]} />}
            />
            <span class="wb-player__time">
              {clock(e.now)}
              <span>/ {clock(e.tail)}</span>
            </span>
            <SpecIconButton
              ariaLabel={expanded.value ? '退出全屏' : '全屏'}
              onClick={toggleFullscreen}
              icon={expanded.value
                ? <OffScreen size={suKeTokens.icon[20]} />
                : <img src={asset('preview-expand.svg')} alt="" />}
            />
          </div>
        </div>
      );
    }

    return () => (
      <dialog
        ref={dialog}
        class={['spec-modal', 'wb-player', { 'is-expanded': expanded.value }]}
        data-figma-node={e.preparing ? '14576:100876' : '14576:100334'}
        aria-label="单页预览"
        onCancel={(ev) => {
          ev.preventDefault();
          if (expanded.value) void toggleFullscreen();
          else e.closePreview();
        }}
        onClick={(ev) => {
          if (ev.target === dialog.value) e.closePreview();
        }}
      >
        <header class="spec-modal__header">
          <h3 tabindex={-1}>
            单页预览
            <SpecTag color="green">{`第 ${e.index + 1} 页`}</SpecTag>
          </h3>
          <SpecIconButton
            size={28}
            ariaLabel="关闭预览"
            onClick={e.closePreview}
            icon={<img src={asset('preview-close.svg')} alt="" />}
          />
        </header>
        <div class="spec-modal__body">
          {e.preparing ? (
            <div class="wb-player__loading" role="status">
              <img src={asset('preview-loading.gif')} alt="" />
              预览加载中...
            </div>
          ) : (
            <div class="wb-player__media" ref={media}>
              <div class="wb-player__frame">
                <SlideStage editor={e} density={props.density} preview />
              </div>
              {controls()}
            </div>
          )}
        </div>
      </dialog>
    );
  },
  { name: 'PagePreview', props: ['editor', 'density'] },
);
