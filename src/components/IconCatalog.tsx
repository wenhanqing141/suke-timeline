import { suKeTokens } from '../tokens';
import { h, computed, defineComponent, ref, watch, type CSSProperties, type VNodeChild, type Component } from 'vue';
import { AddUser, AudioFile, Back, Calendar, Check, Clear, Close, CloseOne, ColorCard, Computer, Copy, Delete, DeleteFive, DocDetail, Export, BackgroundColor, Download, Down, DoubleLeft, DoubleRight, Edit, Mail, Error, GraphicDesign, ImportAndExport, Info, Left, Magic, Minus, More, Move, Music, Pause, FilePdf, FileTxt, Phone, Picture, Play, PlayOne, Plus, PreviewOpen, Refresh, Right, Save, Search, Setting, Square, Text, Time, Timer, Translate, Up, Upload, User, Video, VideoFile, Word, Permissions, ZoomIn, ZoomOut, } from '@icon-park/vue-next';
import iconCatalog from '../design-system/figmaIcons.json';
import refreshedIconAssets from '../design-system/figmaIconAssets.json';
const nodeAssets: Record<string, {src:string; width:number; height:number}> = refreshedIconAssets.icons;
type IconCategory = (typeof iconCatalog.categories)[number];
type FigmaIconItem = Pick<IconCategory['icons'][number], 'figmaId' | 'name' | 'width' | 'height'>;
// These two library nodes use IconPark's 48-unit viewBox. Stable aliases keep
// existing Chinese name lookups pointing to the original artwork.
const playbackIcons: Record<string, { alias: string; icon: Component; strokeWidth: number }> = {
    '185:10878': { alias: 'play-one', icon: PlayOne, strokeWidth: 4 },
    '185:10880': { alias: 'pause', icon: Pause, strokeWidth: 6 },
};
const iconParkNames: Record<string, string> = {
    下: 'Down', 上: 'Up', 搜索: 'Search', 对勾: 'Check', 清除: 'Clear',
    关闭1: 'Close', 关闭2: 'CloseOne', 下载: 'Download', 返回: 'Back', 删除: 'Delete',
    编辑1: 'Edit', 编辑2: 'Edit', 上传: 'Upload', 复制: 'Copy', 加: 'Plus', 减: 'Minus',
    右: 'Right', 左: 'Left', 右双: 'DoubleRight', 左双: 'DoubleLeft', 播放: 'Play',
    暂停: 'Pause', 中止: 'Square', 中止2: 'Square', 重新: 'Refresh', 更多1: 'More', 更多2: 'More', 更多3: 'More',
    日历: 'Calendar', 放大: 'ZoomIn', 缩小: 'ZoomOut', 预览: 'PreviewOpen', 文档: 'DocDetail',
    邮箱: 'Mail', 账号信息: 'User', 子账号信息: 'AddUser', 创建人: 'User',
    音频: 'AudioFile', 音频文件: 'AudioFile', 音乐文件: 'Music', 视频: 'Video', 视频文件: 'VideoFile',
    图片: 'Picture', PDF文件: 'FilePdf', Word文件: 'Word', TXT: 'FileTxt', 时间: 'Time',
    成功: 'Check', 错误: 'Error', 信息: 'Info', 计时器: 'Timer', 导入: 'ImportAndExport', 导出: 'Export',
    生成: 'Magic', 交互: 'Setting', 背景: 'BackgroundColor', 文字: 'Text', 图标: 'GraphicDesign',
    手机: 'Phone', 电脑: 'Computer', 语言: 'Translate', 权限: 'Permissions', 保存: 'Save',
    移动: 'Move', 清空: 'DeleteFive', 取色器: 'ColorCard', 设置: 'Setting',
};
type IconComponent = Component;
const iconParkComponents: Record<string, IconComponent> = {
    AddUser, AudioFile, Back, Calendar, Check, Clear, Close, CloseOne, ColorCard, Computer, Copy, Delete, DeleteFive,
    DocDetail, Export, Download, Down, DoubleLeft, DoubleRight, Edit, Mail, Error, GraphicDesign, ImportAndExport, Info,
    Left, Magic, Minus, More, Move, Music, Pause, FilePdf, Phone, Picture, Play, Plus, PreviewOpen, Refresh,
    Right, Save, Search, Setting, Square, Text, Time, Timer, Translate, Up, Upload, User, Video, VideoFile, ZoomIn, ZoomOut,
    BackgroundColor, FileTxt, Word, Permissions,
};
const FigmaIcon = defineComponent((props: {
    item: FigmaIconItem;
    category: string;
    size: number;
}, { slots }) => {
    const item = computed(() => props.item);
    const category = computed(() => props.category);
    const size = computed(() => props.size);
    const nodeAsset = computed(() => nodeAssets[item.value.figmaId]);
    const Icon = computed(() => (iconParkComponents[iconParkNames[item.value.name] ?? "Setting"] ?? Setting));
    return () => {
      const playback = playbackIcons[item.value.figmaId];
      if (playback) {
        return h(playback.icon, {
          class: 'spec-iconpark-glyph', size: size.value, theme: 'filled',
          fill: 'currentColor', strokeWidth: playback.strokeWidth,
        });
      }
      if (nodeAsset.value) {
        const asset=nodeAsset.value;
        return <img class="spec-figma-icon__asset" src={asset.src} alt="" width={asset.width} height={asset.height} style={{width:`${asset.width}px`,height:`${asset.height}px`,transform:`scale(${size.value/asset.width})`}}/>;
      }
      return h(Icon.value, { size: size.value, strokeWidth: 2, theme: category.value === "面性图标" ? "filled" : "outline" });
    };
}, { name: "FigmaIcon", props: { "item": null, "category": null, "size": null } });
const IconItem = defineComponent((props: {
    item: FigmaIconItem;
    category: string;
}, { slots }) => {
    const item = computed(() => props.item);
    const category = computed(() => props.category);
    const size = computed(() => (item.value.width > suKeTokens.icon[24] ? item.value.width : suKeTokens.icon[24]));
    return () => { return <div class={`spec-figma-icon-item${size.value > suKeTokens.icon[24] ? " is-large" : ""}`} data-figma-node={item.value.figmaId} data-figma-variant={category.value} title={`Figma ${item.value.figmaId}`}>
    <span class="spec-figma-icon-item__preview" style={{ width: `${size.value}px`, height: `${size.value}px` }}>
      <FigmaIcon item={item.value} category={category.value} size={size.value}/>
    </span>
    <span class="spec-figma-icon-item__name">{item.value.name}</span>
    {playbackIcons[item.value.figmaId] && (
      <span class="spec-figma-icon-item__name">{playbackIcons[item.value.figmaId].alias}</span>
    )}
  </div>; };
}, { name: "IconItem", props: { "item": null, "category": null } });
export const SpecFigmaIcon = defineComponent((props: {
    name: string;
    nodeId?: string;
    size?: number;
    category?: "线性图标" | "面性图标" | "拟物图标";
}, { slots }) => {
    const name = computed(() => props.name);
    const size = computed(() => (props.size) === undefined ? suKeTokens.icon[24] : (props.size));
    const matches = (icon: FigmaIconItem) => props.nodeId
      ? icon.figmaId === props.nodeId
      : (playbackIcons[icon.figmaId]?.alias ?? icon.name) === name.value;
    const group = computed(() => iconCatalog.categories.find(entry =>
      (!props.category || entry.name === props.category) && entry.icons.some(matches)));
    const category = computed(() => group.value?.name ?? props.category ?? '线性图标');
    const item = computed(() => group.value?.icons.find(matches));
    const resolvedItem = computed(() => (item.value ?? { name: name.value, figmaId: `iconpark:${name.value}`, width: size.value, height: size.value }));
    return () => { return <span class="spec-figma-icon" data-figma-node={resolvedItem.value.figmaId} data-figma-variant={category.value} aria-label={name.value} style={{display:"inline-grid",placeItems:"center",width:`${size.value}px`,height:`${size.value}px`}}><FigmaIcon item={resolvedItem.value} category={category.value} size={size.value}/></span>; };
}, { name: "SpecFigmaIcon", props: { "name": null, "nodeId": null, "size": null, "category": null } });
export type IconCatalogSection = 'all' | 'wrapper' | '线性图标' | '面性图标' | '拟物图标';
export const SpecIconCatalog = defineComponent((props: {
    section?: IconCatalogSection;
    showHeading?: boolean;
}, { slots }) => {
    const section = computed(() => (props.section) === undefined ? "all" : (props.section));
    const showHeading = computed(() => (props.showHeading) === undefined ? true : (props.showHeading));
    const showWrapper = computed(() => (section.value === "all" || section.value === "wrapper"));
    const categories = computed(() => (section.value === "all" ? iconCatalog.categories : iconCatalog.categories.filter(category => category.name === section.value)));
    return () => { return <div class="spec-figma-icon-catalog">
    {showWrapper.value && <section class="spec-figma-icon-wrapper" data-figma-node={iconCatalog.wrapper.figmaId}>
      {showHeading.value && <div class="spec-figma-icon-catalog__heading"><h3>{iconCatalog.wrapper.name}</h3><span>14 / 16 / 18 / 20</span></div>}
      <div class="spec-figma-icon-wrapper__variants">
        {iconCatalog.wrapper.variants.map(variant => <div class="spec-figma-icon-wrapper__item" key={variant.figmaId} data-figma-node={variant.figmaId}>
          <span class="spec-figma-icon-wrapper__preview" style={{ width: `${variant.size}px`, height: `${variant.size}px` }}><img src={nodeAssets[variant.figmaId].src} alt="" width={variant.size} height={variant.size}/></span>
          <span>{variant.size}px</span>
        </div>)}
      </div>
    </section>}
    {categories.value.map(category => <section class="spec-figma-icon-category" key={category.figmaId} data-figma-node={category.figmaId}>
      {showHeading.value && <div class="spec-figma-icon-catalog__heading"><h3>{category.name}</h3><span>{category.icons.length}</span></div>}
      <div class="spec-figma-icon-grid">{category.icons.map(item => <IconItem key={item.figmaId} item={item} category={category.name}/>)}</div>
    </section>)}
  </div>; };
}, { name: "SpecIconCatalog", props: { "section": null, "showHeading": { type: Boolean, default: undefined } } });
