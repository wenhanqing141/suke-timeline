import { defineComponent, onMounted, onUnmounted, ref } from 'vue';
import { homeReferenceViewport } from '../templates/home/homeData';
import './page-templates.css';

export type PageTemplateKey = 'shell' | 'home' | 'workbench';
const entries = [
  { key: 'shell', group: '页面壳层', title: '后台页面壳层', search: '页面壳层 后台 AppShell' },
  { key: 'home', group: '一级页面', title: '首页模板', search: '一级页面 首页 Home 创建速课 近期任务' },
  { key: 'workbench', group: '编辑器', title: '速课工作台', search: '速课 工作台 编辑器 时间轴 素材编辑 素材库 课件 PPT Workbench' },
] as const;

export const PageTemplateSidebar = defineComponent((props: { query: string; page: PageTemplateKey }) => () => {
  const visible = entries.filter(entry => !props.query.trim() || entry.search.toLowerCase().includes(props.query.trim().toLowerCase()));
  return <aside class="docs-sidebar" aria-label="页面模板导航">
    <div class="docs-sidebar__intro"><span class="docs-eyebrow">SUKE DESIGN SYSTEM</span><strong>页面模板 <span>v0.2</span></strong></div>
    <div class="docs-nav">
      {visible.map(entry => <section key={entry.key} class="docs-nav__group"><h2>{entry.group}</h2><a class={['docs-nav__item', { 'is-active': props.page === entry.key }]} href={`#template-${entry.key}`} aria-current={props.page === entry.key ? 'page' : undefined}><span>{entry.title}</span></a></section>)}
      {!visible.length && <div class="docs-nav__empty" role="status">没有匹配的模板</div>}
    </div>
  </aside>;
}, { name: 'PageTemplateSidebar', props: ['query', 'page'] });

/** Only the home page uses a fixed-size desktop thumbnail. */
const HomePreview = defineComponent(() => {
  const container = ref<HTMLElement>();
  const scale = ref(0);
  let observer: ResizeObserver | undefined;
  onMounted(() => {
    observer = new ResizeObserver(([entry]) => scale.value = entry.contentRect.width / homeReferenceViewport.width);
    if (container.value) observer.observe(container.value);
  });
  onUnmounted(() => observer?.disconnect());
  return () => <div ref={container} class="docs-template-desktop-preview">
    <iframe class="docs-template-desktop-preview__frame" src="#template-home-preview" title="首页模板交互预览" style={{ transform: `scale(${scale.value})`, visibility: scale.value ? 'visible' : 'hidden' }} />
  </div>;
}, { name: 'HomePreview' });

export const PageTemplateDocs = defineComponent((props: { page: PageTemplateKey }) => () => {
  const home = props.page === 'home';
  const workbench = props.page === 'workbench';
  return <>
    <section class="docs-hero docs-template-hero">
      <div class="docs-breadcrumb"><span>页面模板</span><span>/</span><span>{workbench ? '编辑器' : home ? '一级页面' : '页面壳层'}</span></div>
      <div class="docs-hero__title"><h1><span>{workbench ? 'Workbench' : home ? 'Home' : 'AppShell'}</span> {workbench ? '速课工作台' : home ? '首页模板' : '页面壳层'}</h1></div>
      <p>{workbench ? '在同一页编排课件动效与素材，拖动播放头核对画面，选中素材调整时间与音量。' : home ? '复用页面壳层，组合创建入口、任务分类与课程卡片，展示不同任务状态。' : '统一左侧导航、额度和账号区域，右侧内容区承载后续页面模板。'}</p>
    </section>
    <section class="docs-template-preview" aria-labelledby="template-preview-title">
      <div class="docs-template-preview__toolbar">
        <h2 id="template-preview-title">交互预览{home && <span class="docs-template-preview__size">1920 × 1080</span>}</h2>
        <a href={`#template-${props.page}-preview`} target="_blank" rel="noopener noreferrer">打开完整预览 <span aria-hidden="true">↗</span></a>
      </div>
      {home ? <HomePreview /> : <iframe class="docs-template-preview__frame" src={`#template-${props.page}-preview`} title={workbench ? '工作台交互预览' : '后台页面壳层交互预览'} />}
    </section>
    <section class="docs-section docs-template-rules" aria-labelledby="template-rules-title">
      <div class="docs-section__heading"><h2 id="template-rules-title">结构与使用规则</h2></div>
      <div class="docs-template-rules__grid">
        {workbench ? <>
          <div><h3>课件</h3><p>点击缩略图切换课件。工作台铺满窗口，课件按原比例适应可用空间。调整窗口大小会保留每页的素材参数。</p></div>
          <div><h3>素材编辑</h3><p>图片与 GIF 支持跟随本页、自定义或绑定元素。视频可设置开始时间和音量。右栏「返回」进入素材库，画布保持选中。</p></div>
          <div><h3>时间轴</h3><p>拖动顶部边界调整高度，点击刻度定位。左侧子项仅显示名称和状态，点击右侧片段可选中，拖动可调整出现时间。</p></div>
        </> : home ? <>
          <div><h3>创建入口</h3><p>视频、3D 与交互速课三个入口。使用原稿插图和背景装饰，点击行为由业务回调接入。</p></div>
          <div><h3>近期任务</h3><p>复用胶囊分段 Tab 切换课程类型，网格随可用宽度排列。完整预览支持实际窗口下的滚动与布局检查。</p></div>
          <div><h3>课程卡片</h3><p>支持已完成、解析失败、生成中、编辑中、转存成功、转存失败六种状态，以及悬停和更多操作入口。</p></div>
        </> : <>
          <div><h3>左侧导航</h3><p>固定宽度 240px。菜单复用设计组件，文字与图标同步切换选中状态。</p></div>
          <div><h3>底部区域</h3><p>额度与账号保持在侧栏底部，点击用户按钮打开账号菜单；导航超出可用高度时独立滚动。</p></div>
          <div><h3>右侧内容</h3><p>填满剩余宽度，内容区域独立滚动。当前保留设计稿中的空白内容区。</p></div>
        </>}
      </div>
      {home && <p class="docs-template-note">预览使用示例数据，视频分类按设计稿展示 18 个条目，3D 和交互分类用于验证切换。创建、查看全部、打开课程及更多操作目前展示反馈，业务流程通过回调接入。</p>}
      {workbench && <p class="docs-template-note">第 1 页可体验三类素材，第 5 页可检查绑定关系。单页预览使用本地示例，保存仅在当前标签页有效。</p>}
      <details class="docs-template-usage"><summary>查看复用方式</summary><pre><code>{workbench ? `import { SuKeWorkbench, SuKeDesignSystemProvider } from './design-system';

<SuKeDesignSystemProvider class="application">
  <SuKeWorkbench onSave={saveProject} onNotice={showMessage} />
</SuKeDesignSystemProvider>

.application { height: 100dvh; }` : home ? `import { SuKeAppShell, SuKeHomeTemplate, SuKeDesignSystemProvider } from './design-system';

<SuKeDesignSystemProvider class="application">
  <SuKeAppShell activeKey="home" onNavigate={handleNavigate}>
    <SuKeHomeTemplate
      courses={courses}
      onCreate={handleCreate}
      onShowAll={handleShowAll}
      onOpenCourse={handleOpenCourse}
      onCourseMore={handleCourseMore}
    />
  </SuKeAppShell>
</SuKeDesignSystemProvider>

/* 外层容器提供可用高度 */
.application { height: 100dvh; }` : `import { SuKeAppShell, SuKeDesignSystemProvider } from './design-system';

<SuKeDesignSystemProvider class="application">
  <SuKeAppShell activeKey="home" onNavigate={handleNavigate}>
    {/* 在这里放入页面模板 */}
  </SuKeAppShell>
</SuKeDesignSystemProvider>

/* 外层容器提供可用高度 */
.application { height: 100dvh; }`}</code></pre></details>
    </section>
  </>;
}, { name: 'PageTemplateDocs', props: ['page'] });
