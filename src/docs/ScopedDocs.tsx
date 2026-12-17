import { defineComponent, ref } from 'vue';
import { DemoSection } from './DemoSection';
import { scopedVariants, renderScopedVariant, type ScopedVariant } from '../design-system/scopedVariants';
import { scopedCssVars } from '../design-system/scopedTokens';
import { SpecButton, SpecInputNumber, SpecRadioGroup, SpecSelect, SpecRangeSlider, SpecSwitch, SpecTable, SpecMessage, SpecTooltip, SpecModal, SpecColorPicker, SpecScrollbar, suKeTokens } from '../design-system';

type Group={id:string;title:string;description?:string;component:string;matches:(item:ScopedVariant)=>boolean};
const root=(id:string)=>(item:ScopedVariant)=>item.parent===id;
const groups:Record<string,Group[]>={
  'input-number':[
    {id:'input-number-states',title:'右侧调整数值的数字输入框',description:'展示空值、已输入及默认、悬停、聚焦、选中文字和禁用状态。',component:'SpecInputNumber',matches:root('1:15026')},
    {id:'input-number-stepper',title:'步进按钮',component:'SpecStepperButton',matches:root('1:15132')},
  ],
  radio:[
    {id:'radio-control',title:'单选框',component:'SpecRadio',matches:root('1:13916')},
    {id:'radio-labeled-option',title:'单选项',component:'SpecRadioOption',matches:root('1:13846')},
    {id:'radio-group',title:'单选项组合',component:'SpecRadioGroup',matches:item=>item.id==='1000:6838'},
  ],
  select:[
    {id:'select-control',title:'选择器状态',component:'SpecSelect',matches:root('1:13092')},
    {id:'select-option',title:'下拉列表项',component:'SpecOption',matches:root('1:13192')},
    {id:'select-dropdown',title:'列表数量与滚动',component:'SpecDropdownList',matches:item=>item.parent==='1:13213'&&item.properties['搜索']==='false'&&item.properties['暂无数据']==='false'},
    {id:'select-search',title:'搜索列表',component:'SpecDropdownList',matches:item=>item.parent==='1:13213'&&item.properties['搜索']==='true'&&item.properties['⬑搜索无结果']==='false'},
    {id:'select-empty',title:'搜索无结果与暂无数据',component:'SpecDropdownList',matches:item=>item.parent==='1:13213'&&(item.properties['⬑搜索无结果']==='true'||item.properties['暂无数据']==='true')},
  ],
  slider:[
    {id:'slider-control',title:'滑块状态',component:'SpecSlider',matches:root('1:14441')},
    {id:'range-slider',title:'水平与垂直滑动条',component:'SpecRangeSlider',matches:root('1:15002')},
  ],
  switch:[{id:'switch-control',title:'开关状态',component:'SpecSwitch',matches:root('1:15276')}],
  badge:[{id:'badge-types',title:'卡片角标',component:'SpecBadge',matches:root('5:4091')}],
  table:[
    {id:'table-header',title:'表头单元格',component:'SpecTableHeaderCell',matches:item=>item.id==='1:14418'},
    {id:'table-content',title:'内容单元格',component:'SpecContentCell',matches:root('1:14421')},
    {id:'table-actions',title:'操作按钮',component:'SpecTableActions',matches:root('1:14431')},
  ],
  tag:[
    {id:'tag-colors',title:'颜色标签',component:'SpecTag',matches:root('774:4605')},
    {id:'tag-label',title:'普通文本标签',component:'SpecFormLabel',matches:item=>item.parent==='1:13817'&&item.properties['加粗']==='false'},
    {id:'tag-label-bold',title:'加粗文本标签',component:'SpecFormLabel',matches:item=>item.parent==='1:13817'&&item.properties['加粗']==='true'},
  ],
  message:[{id:'message-variants',title:'消息类型',component:'SpecMessage',matches:root('1:13968')}],
  tooltip:[{id:'tooltip-positions',title:'八种提示位置',component:'SpecTooltipPreview',matches:root('1:14064')}],
  modal:[{id:'modal-types',title:'常规与二次确认',component:'SpecModal',matches:root('1:14448')}],
  'color-picker':[
    {id:'color-picker-control',description:'展示默认、悬停和选中三种状态，适用于常规颜色设置。',title:'基础颜色选择',component:'SpecColorPicker',matches:item=>item.parent==='185:10905'&&item.properties['智能匹配']==='false'&&item.properties['工具栏']==='false'},
    {id:'color-picker-smart',description:'带有智能匹配入口的颜色选择器，适用于需要辅助配色的场景。',title:'智能匹配',component:'SpecColorPicker',matches:item=>item.parent==='185:10905'&&item.properties['智能匹配']==='true'},
    {id:'color-picker-toolbar',description:'紧凑的工具栏形态，适用于编辑器和高密度操作区域。',title:'工具栏颜色选择',component:'SpecColorPicker',matches:item=>item.parent==='185:10905'&&item.properties['工具栏']==='true'},
    {id:'color-picker-panel',description:'完整的颜色面板，包含透明度调节、颜色值输入和常用预设色。',title:'不透明度与预设色板',component:'SpecColorPanel',matches:item=>item.id==='99:4487'},
    {id:'color-picker-compact',description:'隐藏透明度与预设色板，适用于只需设置纯色的场景。',title:'简洁颜色面板',component:'SpecColorPanel',matches:item=>item.id==='99:4514'},
  ],
  scrollbar:[
    {id:'scrollbar-vertical',title:'纵向滚动条',component:'SpecScrollbar',matches:item=>item.parent==='1:13297'&&item.properties['方向']==='纵向'},
    {id:'scrollbar-horizontal',title:'横向滚动条',component:'SpecScrollbar',matches:item=>item.parent==='1:13297'&&item.properties['方向']==='横向'},
  ],
};
export const scopedDocKeys=Object.keys(groups);
const interactiveDocs=['input-number','radio','select','slider','switch','message','tooltip','modal','color-picker','scrollbar'];
export const scopedToc=Object.fromEntries(scopedDocKeys.map(key=>[key,[['usage','基本信息'],...(interactiveDocs.includes(key)?[[`${key}-interaction`,'交互预览']]:[]),...groups[key].map(group=>[group.id,group.title]),...(key==='input-number'? [['input-number-sides','双侧调整的数字输入框']]:[]),...(key==='table'?[['table-composition','表格组合']]:[]),['api','API'],['tokens','设计变量']]])) as Record<string,Array<[string,string]>>;
function label(item:ScopedVariant){return Object.entries(item.properties).map(([key,value])=>key==='状态'?value:value==='true'?key:value==='false'?`无${key}`:`${key} · ${value}`).join(' / ')||item.name;}
function groupVariants(group:Group) {
  const variants=scopedVariants.filter(group.matches);
  if(group.id==='input-number-states') {
    const order=['1:15027','1:15033','1:15039','1:15049','1:15059','1:15079','1:15067','1:15087','1:15099','1:15107','1:15119','1:15125'];
    return variants.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
  }
  return variants;
}
function exampleCode(group:Group){
  const examples=groupVariants(group).map(item=>{
    const vnode=renderScopedVariant(item);
    const attrs=Object.entries(vnode?.props??{}).filter(([key])=>!['key','ref'].includes(key)).map(([key,value])=>typeof value==='string'?`${key}=${JSON.stringify(value)}`:`${key}={${JSON.stringify(value)}}`).join(' ');
    return `// ${label(item)}\n<${group.component}${attrs?' '+attrs:''} />`;
  });
  return `import { ${group.component} } from './design-system';\n\n${examples.join('\n\n')}`;
}
const tokenPrefixes:Record<string,string[]>={
  'input-number':['input-number'],radio:['radio'],select:['dropdown','option','select'],slider:['slider'],switch:[],badge:['badge'],table:['table'],tag:['tag'],message:[],tooltip:[],modal:['modal'],'color-picker':['color'],scrollbar:[],
};
export const ScopedDocs=defineComponent((props:{doc:string;apiRows:Array<[string,string,string,string]>})=>{
  const enabled=ref(false), range=ref(50), modal=ref<'standard'|'confirm'|null>(null),message=ref<'error'|'success'|null>(null);
  const interactive=()=>{
    switch(props.doc){
      case 'input-number':return <SpecInputNumber value={888}/>;
      case 'radio':return <SpecRadioGroup/>;
      case 'select':return <SpecSelect options={['下拉列表项1','下拉列表项2','下拉列表项3']}/>;
      case 'slider':return <div class="docs-demo__row"><SpecRangeSlider value={range.value} onChange={value=>range.value=value}/><span>{range.value}</span></div>;
      case 'switch':return <div class="docs-demo__row"><SpecSwitch checked={enabled.value} onChange={value=>enabled.value=value}/><span>{enabled.value?'已开启':'未开启'}</span></div>;
      case 'message':return <div class="docs-demo__stack"><div class="docs-demo__row"><SpecButton icon={false} tone="plain" onClick={()=>message.value='error'}>错误提醒</SpecButton><SpecButton icon={false} tone="plain" onClick={()=>message.value='success'}>成功提醒</SpecButton></div>{message.value&&<SpecMessage type={message.value}/>}</div>;
      case 'tooltip':return <SpecTooltip><span>上中文字提示展示文本内容<br/>上中文字提示展示文本内容</span></SpecTooltip>;
      case 'modal':return <div class="docs-demo__row"><SpecButton icon={false} tone="plain" onClick={()=>modal.value='standard'}>打开常规弹窗</SpecButton><SpecButton icon={false} tone="plain" onClick={()=>modal.value='confirm'}>打开二次确认</SpecButton><SpecModal open={modal.value!==null} variant={modal.value??'standard'} onClose={()=>modal.value=null} onConfirm={()=>modal.value=null}/></div>;
      case 'color-picker':return <div class="docs-color-examples"><div><SpecColorPicker/><span>完整面板</span></div><div><SpecColorPicker opacity={false} presets={false}/><span>简洁面板</span></div></div>;
      case 'scrollbar':return <div class="docs-demo__row"><SpecScrollbar/><SpecScrollbar horizontal/></div>;
    }
  };
  return ()=> <>
    {interactiveDocs.includes(props.doc)&&<DemoSection id={`${props.doc}-interaction`} title="交互预览" description={props.doc==='color-picker'?'点击色块打开面板，体验颜色选择与透明度调节。':undefined} code={props.doc==='input-number'?"import { SpecInputNumber } from './design-system';\n\n<SpecInputNumber value={888} />":props.doc==='color-picker'?"import { SpecColorPicker } from './design-system';\n\n// 完整面板\n<SpecColorPicker />\n\n// 简洁面板\n<SpecColorPicker opacity={false} presets={false} />":props.doc==='tooltip'?"import { SpecTooltip } from './design-system';\n\n<SpecTooltip triggerLabel=\"悬停查看提示\">\n  提示文本内容\n</SpecTooltip>":`import { ${groups[props.doc][0].component} } from './design-system';`}><div class={['scoped-live-preview', { 'scoped-live-preview--tooltip': props.doc==='tooltip' }]}>{interactive()}</div></DemoSection>}
    {groups[props.doc].map(group=><DemoSection key={group.id} id={group.id} title={group.title} description={group.description} code={exampleCode(group)}><div class={["scoped-state-grid", {"input-number-state-grid":group.id==='input-number-states'}]}>{groupVariants(group).map(item=><div class="scoped-state" key={item.id} style={group.id==='input-number-states'?{gridColumn:item.properties['已输入']==='true'?2:1}:undefined}><div class="scoped-preview" data-qa-node={item.id} inert>{renderScopedVariant(item)}</div><span class="scoped-state__label">{group.id==='input-number-states'?`${item.properties['状态']} · ${item.properties['已输入']==='true'?'已输入':'空值'}`:props.doc==='color-picker'?(item.properties['状态']??group.title):label(item)}</span></div>)}</div></DemoSection>)}
    {props.doc==='input-number'&&<DemoSection id="input-number-sides" title="双侧调整的数字输入框" description="通过两侧按钮增减数值，也可直接输入。" code={"import { SpecInputNumber } from './design-system';\n\n<SpecInputNumber variant=\"sides\" value={100} />"}><SpecInputNumber variant="sides" value={100}/></DemoSection>}
    {props.doc==='table'&&<DemoSection id="table-composition" title="表格组合" code={"import { SpecTable } from './design-system';\n\n<SpecTable />"}><SpecTable/></DemoSection>}
    <section class="docs-section" id="api"><div class="docs-section__heading"><h2>API</h2></div><div class="docs-table"><div class="docs-table__row docs-table__head"><span>属性</span><span>说明</span><span>类型</span><span>默认值</span></div>{props.apiRows.map(row=><div class="docs-table__row" key={row[0]}><code>{row[0]}</code><span>{row[1]}</span><code>{row[2]}</code><span>{row[3]}</span></div>)}</div></section>
    <section class="docs-section" id="tokens"><div class="docs-section__heading"><h2>设计变量</h2></div><div class="docs-token-table">{[['color.textPrimary',suKeTokens.color.textPrimary],['color.border',suKeTokens.color.border],['typography.family',suKeTokens.typography.family],...Object.entries(scopedCssVars).filter(([key])=>tokenPrefixes[props.doc].some(prefix=>key.startsWith(`--suke-${prefix}-`)))].map(([key,value])=><div key={key}><code>{key}</code><span>{value}</span></div>)}</div></section>
  </>;
},{name:'ScopedDocs',props:['doc','apiRows']});
