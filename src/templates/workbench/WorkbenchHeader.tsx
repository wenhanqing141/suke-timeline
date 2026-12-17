import { defineComponent, ref, watch } from 'vue';
import { SpecButton, SpecFigmaIcon, SpecIconButton, SpecIconWrapper, SpecSwitch, SpecTextButton } from '../../components';
import { suKeTokens } from '../../tokens';
import { asset, type WorkbenchProject } from './workbenchData';

const icon = (name: string) => <img src={asset(`${name}.svg`)} alt="" />;
export const textIcon = (name: string) => <SpecIconWrapper size={suKeTokens.icon[18]}>{icon(name)}</SpecIconWrapper>;

export const WorkbenchHeader = defineComponent((props: {
  project: WorkbenchProject;
  compact: boolean;
  canUndo: boolean;
  canRedo: boolean;
  onEdit: (patch: Partial<WorkbenchProject>) => void;
  onHistory: (redo: boolean) => void;
  onAction: (action: string) => void;
  onSave: () => void;
  onBack: () => void;
}) => {
  const options = ref<HTMLElement>();
  const expanded = ref(false);
  watch(() => props.compact, () => expanded.value = false);
  watch(expanded, (visible, _, onCleanup) => {
    if (!visible) return;
    const dismiss = (e: Event) => { if (!options.value?.contains(e.target as Node)) expanded.value = false; };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    onCleanup(() => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    });
  });
  function action(name: string) {
    expanded.value = false;
    props.onAction(name);
  }
  const small = suKeTokens.size[24] as 24;
  return () => <header class="suke-wb__header" data-figma-node="14551:100968">
    <div class="suke-wb__row">
      <SpecTextButton aria-label="返回" icon={textIcon('back')} onClick={props.onBack}><span class="suke-wb__caption">返回</span></SpecTextButton>
      {icon('divider-left')}
      <div class="suke-wb__name">
        <span title={props.project.title}>{props.project.title}</span>
        <SpecIconButton icon={icon('rename')} size={small} ariaLabel="修改名称" onClick={() => action('修改名称')} />
      </div>
      {icon('divider-center')}
      <div class="suke-wb__actions">
        <SpecIconButton ariaLabel="撤销" state={props.canUndo ? 'default' : 'disabled'} icon={icon('undo')} onClick={() => props.onHistory(false)} />
        <SpecIconButton ariaLabel="重做" state={props.canRedo ? 'default' : 'disabled'} icon={icon('redo')} onClick={() => props.onHistory(true)} />
      </div>
    </div>
    <div class="suke-wb__header-end">
      <div class="suke-wb__actions" data-figma-node="14551:100989">
        <div class="suke-wb__options" ref={options} onKeydown={e => {
          if (e.key === 'Escape' && expanded.value) {
            e.stopPropagation();
            expanded.value = false;
            options.value?.querySelector('button')?.focus();
          }
        }}>
          {props.compact && <SpecIconButton ariaLabel="更多设置" aria-expanded={expanded.value}
            icon={<span title="更多设置"><SpecFigmaIcon name="更多1" size={suKeTokens.icon[20]} /></span>} onClick={() => expanded.value = !expanded.value} />}
          {(!props.compact || expanded.value) && <div class="suke-wb__preferences">
            <div class="suke-wb__watermark">
              <span>AI水印</span>
              <SpecSwitch checked={props.project.watermark} aria-label="AI水印" onChange={watermark => props.onEdit({ watermark })}
                v-slots={{ off: () => icon('switch-off') }} />
              <SpecIconButton ariaLabel="水印设置" size={small} icon={icon('settings')} onClick={() => action('水印设置')} />
            </div>
            <SpecTextButton class="suke-wb__ratio" icon={textIcon('expand')} onClick={() => action('视频比例')}>视频比例：16:9</SpecTextButton>
            <i class="suke-wb__header-divider">{icon('divider-right')}</i>
            <SpecTextButton class="suke-wb__settings" icon={textIcon('music')} onClick={() => action('背景音设置')}>背景音设置</SpecTextButton>
            <SpecTextButton class="suke-wb__settings suke-wb__bookends" icon={textIcon('film')} onClick={() => action('片头/片尾设置')}>片头/片尾设置</SpecTextButton>
          </div>}
        </div>
        <SpecTextButton aria-label="保存" icon={textIcon('save')} onClick={props.onSave}><span class="suke-wb__caption">保存</span></SpecTextButton>
      </div>
      <SpecButton class="suke-wb__generate" icon={false} onClick={() => props.onAction('生成视频')}>{icon('generate')}生成视频</SpecButton>
    </div>
  </header>;
}, { name: 'WorkbenchHeader', props: ['project', 'compact', 'canUndo', 'canRedo', 'onEdit', 'onHistory', 'onAction', 'onSave', 'onBack'] });
