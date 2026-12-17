import type { ComponentType } from 'react';
import {
  AddUser,
  AudioFile,
  Back,
  Calendar,
  Check,
  Clear,
  Close,
  CloseOne,
  ColorCard,
  Computer,
  Copy,
  Delete,
  DeleteFive,
  DocDetail,
  Export,
  BackgroundColor,
  Download,
  Down,
  DoubleLeft,
  DoubleRight,
  Edit,
  Mail,
  Error,
  GraphicDesign,
  ImportAndExport,
  Info,
  Left,
  Magic,
  Minus,
  More,
  Move,
  Music,
  Pause,
  FilePdf,
  FileTxt,
  Phone,
  Picture,
  Play,
  Plus,
  PreviewOpen,
  Refresh,
  Right,
  Save,
  Search,
  Setting,
  Square,
  Text,
  Time,
  Timer,
  Translate,
  Up,
  Upload,
  User,
  Video,
  VideoFile,
  Word,
  Permissions,
  ZoomIn,
  ZoomOut,
} from '@icon-park/react';
import iconCatalog from '../design-system/figmaIcons.json';
import figmaIconSvgs from '../design-system/figmaIconSvgs.json';
import figmaIconWrapperSvgs from '../design-system/figmaIconWrapperSvgs.json';

type IconCategory = (typeof iconCatalog.categories)[number];
type FigmaIconItem = IconCategory['icons'][number];

const figmaAssets: Record<string, string> = {
  搜索: '/figma-assets/input-search.svg',
  清除: '/figma-assets/select-clear.svg',
  下: '/figma-assets/select-down.svg',
  上: '/figma-assets/select-up.svg',
  对勾: '/figma-assets/dropdown-check.svg',
  关闭1: '/figma-assets/modal-close.svg',
};

const figmaRasterAssets: Record<string, string> = {
  '1:15183': '/figma-assets/smart-clothes.png',
  '1:15185': '/figma-assets/smart-cutout.png',
  '1:15187': '/figma-assets/right-hand.png',
  '1:15189': '/figma-assets/left-hand.png',
  '1:15191': '/figma-assets/both-hands.png',
  '1:15192': '/figma-assets/random.png',
  '1:15194': '/figma-assets/custom.png',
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

type IconComponent = ComponentType<{ size?: number; strokeWidth?: number; theme?: 'outline' | 'filled' | 'two-tone' | 'multi-color' }>;
const iconParkComponents: Record<string, IconComponent> = {
  AddUser, AudioFile, Back, Calendar, Check, Clear, Close, CloseOne, ColorCard, Computer, Copy, Delete, DeleteFive,
  DocDetail, Export, Download, Down, DoubleLeft, DoubleRight, Edit, Mail, Error, GraphicDesign, ImportAndExport, Info,
  Left, Magic, Minus, More, Move, Music, Pause, FilePdf, Phone, Picture, Play, Plus, PreviewOpen, Refresh,
  Right, Save, Search, Setting, Square, Text, Time, Timer, Translate, Up, Upload, User, Video, VideoFile, ZoomIn, ZoomOut,
  BackgroundColor, FileTxt, Word, Permissions,
};

function FigmaIcon({ item, category, size }: { item: FigmaIconItem; category: string; size: number }) {
  const rasterAsset = figmaRasterAssets[item.figmaId];
  if (rasterAsset) {
    return <img className="spec-figma-icon__asset" src={rasterAsset} alt="" width={size} height={size} />;
  }

  const svg = figmaIconSvgs.icons[item.name as keyof typeof figmaIconSvgs.icons]?.svg;
  if (svg) {
    return <span className="spec-figma-icon__svg" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
  }

  const asset = figmaAssets[item.name];
  if (asset) {
    return <img className="spec-figma-icon__asset" src={asset} alt="" width={size} height={size} />;
  }

  const Icon = iconParkComponents[iconParkNames[item.name] ?? 'Setting'] ?? Setting;
  return <Icon size={size} strokeWidth={2} theme={category === '面性图标' ? 'filled' : 'outline'} />;
}

function IconItem({ item, category }: { item: FigmaIconItem; category: string }) {
  const size = item.width > 24 ? item.width : 24;
  return <div className={`spec-figma-icon-item${size > 24 ? ' is-large' : ''}`} data-figma-node={item.figmaId} data-figma-variant={category} title={`Figma ${item.figmaId}`}>
    <span className="spec-figma-icon-item__preview" style={{ width: size, height: size }}>
      <FigmaIcon item={item} category={category} size={size} />
    </span>
    <span className="spec-figma-icon-item__name">{item.name}</span>
  </div>;
}

export function SpecFigmaIcon({ name, size = 24, category = '线性图标' }: { name: string; size?: number; category?: '线性图标' | '面性图标' | '拟物图标' }) {
  const item = iconCatalog.categories.flatMap((entry) => entry.icons).find((entry) => entry.name === name);
  const resolvedItem = item ?? { name, figmaId: `iconpark:${name}`, width: size, height: size };
  return <span className="spec-figma-icon" data-figma-node={resolvedItem.figmaId} data-figma-variant={category} aria-label={name}><FigmaIcon item={resolvedItem} category={category} size={size} /></span>;
}

export type IconCatalogSection = 'all' | 'wrapper' | '线性图标' | '面性图标' | '拟物图标';

export function SpecIconCatalog({ section = 'all', showHeading = true }: { section?: IconCatalogSection; showHeading?: boolean }) {
  const showWrapper = section === 'all' || section === 'wrapper';
  const categories = section === 'all'
    ? iconCatalog.categories
    : iconCatalog.categories.filter((category) => category.name === section);

  return <div className="spec-figma-icon-catalog">
    {showWrapper && <section className="spec-figma-icon-wrapper" data-figma-node={iconCatalog.wrapper.figmaId}>
      {showHeading && <div className="spec-figma-icon-catalog__heading"><h3>{iconCatalog.wrapper.name}</h3><span>14 / 16 / 18 / 20</span></div>}
      <div className="spec-figma-icon-wrapper__variants">
        {iconCatalog.wrapper.variants.map((variant) => <div className="spec-figma-icon-wrapper__item" key={variant.figmaId} data-figma-node={variant.figmaId}>
          <span className="spec-figma-icon-wrapper__preview" style={{ width: variant.size, height: variant.size }} dangerouslySetInnerHTML={{ __html: figmaIconWrapperSvgs.variants[variant.figmaId as keyof typeof figmaIconWrapperSvgs.variants] }} />
          <span>{variant.size}px</span>
        </div>)}
      </div>
    </section>}
    {categories.map((category) => <section className="spec-figma-icon-category" key={category.figmaId} data-figma-node={category.figmaId}>
      {showHeading && <div className="spec-figma-icon-catalog__heading"><h3>{category.name}</h3><span>{category.icons.length}</span></div>}
      <div className="spec-figma-icon-grid">{category.icons.map((item) => <IconItem key={item.figmaId} item={item} category={category.name} />)}</div>
    </section>)}
  </div>;
}
