import { useState } from 'react';
import { Button, Checkbox, Divider, Input, Modal, Select, Space, Tag } from 'antd';
import { Magic, Setting } from '@icon-park/react';
import {
  SpecButton,
  SpecCheckbox,
  SpecInput,
  SpecMessage,
  SpecModal,
  SpecSelect,
  SpecTooltip,
  SuKeDesignSystemProvider,
  suKeTokens,
} from './design-system';
import { suKeFigmaManifest } from './figmaManifest';
function TokenStrip() {
  return (
    <section className="token-strip" aria-label="设计变量概览">
      <div className="token-strip__heading"><span className="eyebrow">FIGMA TOKENS</span><span className="token-strip__title">速课主题层</span></div>
      <div className="token-group"><span className="token-label">Brand</span><span className="swatch" style={{ background: suKeTokens.color.brand }} /><code>{suKeTokens.color.brand}</code></div>
      <div className="token-group"><span className="token-label">Type</span><strong>14 / 16 / 18 / 24</strong></div>
      <div className="token-group"><span className="token-label">Radius</span><strong>6 / 10 / full</strong></div>
      <div className="token-group"><span className="token-label">Control</span><strong>28 / 36 / 44</strong></div>
      <div className="token-group"><span className="token-label">Spacing</span><strong>4 / 8 / 12 / 16</strong></div>
      <div className="token-group"><span className="token-label">Shadow</span><strong>1 / 4 · 6 / 24</strong></div>
    </section>
  );
}

function FigmaFileScope() {
  return (
    <section className="file-scope" aria-label="Figma 文件读取范围">
      <div className="file-scope__intro"><span className="eyebrow">SOURCE INVENTORY</span><h2>整份 Figma 文件已纳入主题检索范围</h2><p>{suKeFigmaManifest.file.name} · {suKeFigmaManifest.localCatalog.directoryEntryCount} 个文件目录条目 · {suKeFigmaManifest.localCatalog.componentCount} 个组件索引</p></div>
      <div className="file-scope__stats">
        <div><strong>{suKeFigmaManifest.localCatalog.directoryEntryCount}</strong><span>目录条目</span></div>
        <div><strong>{suKeFigmaManifest.localCatalog.componentPageCount}</strong><span>组件页面</span></div>
        <div><strong>{suKeFigmaManifest.localCatalog.componentCount}</strong><span>组件变体</span></div>
        <div><strong>{suKeFigmaManifest.verifiedStyles.verifiedNodeIds.length}</strong><span>首批精确节点</span></div>
      </div>
      <div className="file-scope__pages">{suKeFigmaManifest.pages.map((page) => <span key={page.name} className={`file-page-chip file-page-chip--${page.group}`}>{page.name}</span>)}</div>
    </section>
  );
}

function PanelHeader({ spec }: { spec: boolean }) {
  return <header className="panel-header"><div><div className="panel-kicker">{spec ? 'FIGMA-MAPPED COMPONENTS' : 'ANT DESIGN 5'}</div><h2>{spec ? '速课规范主题' : 'Ant 原生主题'}</h2></div><Tag variant="filled" color={spec ? 'processing' : 'default'}>{spec ? 'Figma exact geometry' : 'Default'}</Tag></header>;
}

function NativePanel({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <article className="preview-panel">
      <PanelHeader spec={false} />
      <div className="component-section"><div className="component-section__title"><span>Buttons</span><span className="section-caption">Ant defaults</span></div><Space wrap size={[8, 8]}><Button type="primary">生成视频</Button><Button icon={<Setting size="16" strokeWidth={4} />}>次要操作</Button><Button type="text">文字按钮</Button><Button icon={<Magic size="16" strokeWidth={4} />} aria-label="AI 生成" /></Space></div>
      <Divider />
      <div className="component-section"><div className="component-section__title"><span>Form controls</span><span className="section-caption">Ant defaults</span></div><div className="control-stack"><Input placeholder="请输入课程名称" /><Select defaultValue="数字人视频" options={[{ value: '数字人视频', label: '数字人视频' }, { value: '速课课程', label: '速课课程' }, { value: '音色配置', label: '音色配置' }]} /><Checkbox defaultChecked>我已阅读并同意服务协议</Checkbox></div></div>
      <Divider />
      <div className="component-section component-section--last"><div className="component-section__title"><span>Feedback</span><span className="section-caption">Ant defaults</span></div><div className="feedback-row"><Button>提示信息</Button><Button onClick={onOpenModal}>打开弹窗</Button></div></div>
    </article>
  );
}

const figmaDefaultButtons = [
  ['theme', '主题色'], ['dark', '深色'], ['gray', '灰色'],
  ['light', '浅色'], ['plain', '无背景'], ['red', '红色'],
] as const;

function SpecPanel({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <article className="preview-panel preview-panel--spec">
      <PanelHeader spec />
      <div className="component-section"><div className="component-section__title"><span>Button / 典型默认样式</span><span className="section-caption">按 Figma 默认变体映射</span></div>
        <div className="spec-button-grid">
          {figmaDefaultButtons.map(([tone]) => <SpecButton tone={tone} key={tone}>按钮名称</SpecButton>)}
        </div>
        <div className="spec-live-row"><span>交互预览</span><SpecButton tone="theme">默认按钮</SpecButton></div>
      </div>
      <Divider />
      <div className="component-section"><div className="component-section__title"><span>Input / Select / Checkbox</span><span className="section-caption">按 Figma 变体映射，交互状态由真实操作触发</span></div><div className="spec-control-stack"><SpecInput placeholder="请输入" /><SpecSelect /><div className="spec-checkbox-row"><SpecCheckbox /><span>我已阅读并同意服务协议</span></div><div className="spec-checkbox-variants" aria-label="Figma 复选框变体"><div><span>默认</span><SpecCheckbox interactive={false} /></div><div><span>悬停</span><SpecCheckbox state="hover" interactive={false} /></div><div><span>禁用</span><SpecCheckbox disabled interactive={false} /></div><div><span>已选</span><SpecCheckbox checked interactive={false} /></div><div><span>半选</span><SpecCheckbox checked indeterminate interactive={false} /></div></div></div></div>
      <Divider />
      <div className="component-section component-section--last"><div className="component-section__title"><span>Message / Tooltip / Modal</span><span className="section-caption">Figma component structure</span></div><div className="spec-message-stack"><SpecMessage type="error" /><SpecMessage type="success" /></div><div className="feedback-row spec-feedback-row"><SpecTooltip>上中文提示展示文本内容<br />上中文提示展示文本内容</SpecTooltip><SpecButton tone="plain" icon={false} onClick={onOpenModal}>打开弹窗</SpecButton></div></div>
    </article>
  );
}

function App() {
  const [nativeModalOpen, setNativeModalOpen] = useState(false);
  const [specModalOpen, setSpecModalOpen] = useState(false);
  return (
    <SuKeDesignSystemProvider className="app-shell">
      <header className="topbar"><div className="brand-lockup"><div className="brand-mark">速</div><div><div className="brand-name">速课组件库</div><div className="brand-meta">Ant Design theme layer / v0.2</div></div></div><div className="topbar-actions"><span className="status-dot" /><span>主题对比预览</span></div></header>
      <main className="page-content">
        <section className="hero-copy"><div><span className="eyebrow">COMPONENT FOUNDATION</span><h1>从 Ant 原生，到速课规范</h1><p>左侧保留 Ant Design 默认表现，右侧按 Figma 组件结构和变量独立映射，图标优先使用设计稿原始资源。</p></div><div className="hero-control" aria-label="双栏对比状态"><span>Ant 原生</span><span className="is-active">规范主题</span></div></section>
        <TokenStrip /><FigmaFileScope />
        <section className="comparison-grid" aria-label="主题对比"><NativePanel onOpenModal={() => setNativeModalOpen(true)} /><SpecPanel onOpenModal={() => setSpecModalOpen(true)} /></section>
        <section className="mapping-section"><div><span className="eyebrow">IMPLEMENTATION NOTES</span><h2>主题层只负责共性，组件封装负责语义</h2></div><div className="mapping-list"><div><span>Figma variables</span><strong>179 个变量 / 5 个集合</strong></div><div><span>Alias integrity</span><strong>84 / 84 可解析</strong></div><div><span>Component geometry</span><strong>首批 9 个节点按独立 DOM 映射</strong></div><div><span>Icons</span><strong>Figma 原始资源优先 / IconPark 兜底</strong></div><div><span>Button preview</span><strong>6 色典型默认样式</strong></div><div><span>Dropdown</span><strong>240 × 36 / 240 菜单 / 38 行高</strong></div></div></section>
      </main>
      <Modal title="生成视频" open={nativeModalOpen} onCancel={() => setNativeModalOpen(false)} onOk={() => setNativeModalOpen(false)}><p>这是 Ant Design 默认主题下的弹窗内容。</p></Modal>
      <SpecModal open={specModalOpen} onClose={() => setSpecModalOpen(false)} />
    </SuKeDesignSystemProvider>
  );
}

export default App;
