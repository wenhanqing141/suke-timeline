import data from './scopedVariantData.json';
import { SpecInputNumber, SpecStepperButton, SpecRadio, SpecRadioOption, SpecRadioGroup, SpecSelect, SpecOption, SpecDropdownList, SpecSlider, SpecRangeSlider, SpecSwitch, SpecBadge, SpecContentCell, SpecTableHeaderCell, SpecTableActions, SpecFormLabel, SpecTag, SpecMessage, SpecModal, SpecTooltipPreview, SpecColorPicker, SpecColorPanel, SpecScrollbar } from '../components';
import type { InputVariantState, RadioVariantState, SelectVariantState, SliderVariantState, SwitchVariantState } from '../figmaVariantMatrix';
import type { SpecTooltipPosition } from '../components/SpecComponents';
export const scopedVariants=data;
export type ScopedVariant=typeof data[number];
const states:Record<string,string>={'默认':'default','悬停':'hover','聚焦':'focus','聚焦悬停':'focus-hover','选中文字':'selection','选中文字悬停':'selection-hover','悬停选中':'hover-selected','选中':'selected','禁用':'disabled','按住':'pressed'};
const position:Record<string,SpecTooltipPosition>={'上左':'top-left','上中':'top-center','上右':'top-right','下左':'bottom-left','下中':'bottom-center','下右':'bottom-right','左中':'left-center','右中':'right-center'};
const colors:Record<string,'orange'|'red'|'gray'|'blue'|'green'>={'橙':'orange','红':'red','灰':'gray','蓝':'blue','绿':'green'};
export function renderScopedVariant(item:ScopedVariant){
  const p=item.properties as Record<string,string>; const state=states[p['状态']]??'default'; const checked=p['已选']==='true';
  switch(item.parent){
    case '1:15026':return <SpecInputNumber value={p['已输入']==='true'?888:null} previewState={state as Exclude<InputVariantState,'error'>} disabled={state==='disabled'}/>;
    case '1:15132':return <SpecStepperButton direction={p['方向']==='上'?'up':'down'} state={state as 'default'|'hover'|'disabled'}/>;
    case '1:13916':return <SpecRadio checked={checked} state={state as RadioVariantState} disabled={state==='disabled'} interactive={false}/>;
    case '1:13846':return <SpecRadioOption checked={checked} state={state as RadioVariantState} disabled={state==='disabled'} interactive={false}/>;
    case '1:13092':return <SpecSelect options={['已选择']} initialSelected={p['已选择']==='true'?0:null} previewState={state as SelectVariantState}/>;
    case '1:13192':return <SpecOption selected={checked} highlighted={state==='hover'}/>;
    case '1:13213':return <SpecDropdownList count={(p['数量']==='7+'?'7+':Number(p['数量'])) as 1|2|3|4|5|6|7|'7+'} search={p['搜索']==='true'} loading={p['⬑搜索中']==='true'} noResults={p['⬑搜索无结果']==='true'} empty={p['暂无数据']==='true'}/>;
    case '1:14441':return <SpecSlider state={state as SliderVariantState}/>;
    case '1:15002':return <SpecRangeSlider value={50} vertical={p['方向']==='垂直'}/>;
    case '1:15276':return <SpecSwitch checked={p['开启']==='true'} state={state as SwitchVariantState} disabled={state==='disabled'} interactive={false}/>;
    case '5:4091':return <SpecBadge color={p['颜色']==='蓝'?'blue':'orange'}/>;
    case '1:14421':return <SpecContentCell state={state as 'default'|'hover'|'selected'}/>;
    case '1:14431':return <SpecTableActions count={Number(p['数量']??p['操作按钮数量']??Object.values(p)[0]??1) as 1|2|3}/>;
    case '1:13817':return <SpecFormLabel required={p['必填']==='true'} help={p['说明']==='true'} bold={p['加粗']==='true'}/>;
    case '774:4605':return <SpecTag color={colors[p['类型']]}/>;
    case '1:13968':return <SpecMessage type={p['类型']==='成功'?'success':'error'}/>;
    case '1:14448':return <SpecModal preview variant={p['类型']==='二次确认'?'confirm':'standard'}/>;
    case '1:14064':return <SpecTooltipPreview position={position[p['位置']]}/>;
    case '99:4486':return <SpecColorPanel opacity={p['不透明度']==='true'} presets={p['预设色板']==='true'} preview/>;
    case '185:10905':return <SpecColorPicker previewState={state as 'default'|'hover'|'selected'} smartMatch={p['智能匹配']==='true'} toolbar={p['工具栏']==='true'}/>;
    case '1:13297':return <SpecScrollbar state={state as 'default'|'hover'} horizontal={p['方向']==='横向'}/>;
  }
  if(item.id==='1:14418')return <SpecTableHeaderCell/>;
  if(item.id==='1000:6838')return <SpecRadioGroup interactive={false}/>;
  return null;
}
