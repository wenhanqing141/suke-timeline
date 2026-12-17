# 首页模板

首页由已确认的 `SuKeAppShell` 和内容组件 `SuKeHomeTemplate` 组合。Figma 文件为 `siFKnzcTZCANFZz5mgP2Fw`，首页节点 `1531:9616`，参考窗口 1920×1080。只实现首页；另外三个页面模板待首页确认后再推进。

```tsx
import { SuKeAppShell, SuKeHomeTemplate, SuKeDesignSystemProvider } from './design-system';
import type { HomeCourse } from './design-system';

<SuKeDesignSystemProvider class="application">
  <SuKeAppShell activeKey="home" onNavigate={handleNavigate}>
    <SuKeHomeTemplate courses={courses} onCreate={handleCreate}
      onShowAll={handleShowAll} onOpenCourse={handleOpenCourse}
      onCourseMore={handleCourseMore} />
  </SuKeAppShell>
</SuKeDesignSystemProvider>
// .application { height: 100dvh; }
```

模板仅负责内容区的布局和任务分类，不再创建侧栏、路由或业务弹窗。`SpecCourseCard` 是独立业务组件，复用 `SpecTag` 和 `SpecIconButton`；任务分类复用 `SpecTabs`，全部入口复用 `SpecTextButton`。基础组件新增的接口保持原有默认表现：Tab 可传各项图标、受控索引、切换回调和面板关联 ID；消息组件可通过默认插槽提供文案。

| 接口 | 作用 |
| --- | --- |
| `courses?: HomeCourse[]` | 所有分类的课程集合；模板根据当前类型筛选。未传时展示演示数据 |
| `activeKind` / `onKindChange` | 受控分类，值为 `video`、`three-d`、`interactive` |
| `defaultKind` | 非受控初始分类，默认 `video` |
| `onCreate(kind)` | 创建入口 |
| `onShowAll(kind)` | 当前分类的全部任务入口 |
| `onOpenCourse(course)` | 打开课程 |
| `onCourseMore(course)` | 更多操作入口，由宿主提供菜单或业务动作 |

`HomeCourse` 包含唯一 `id`、展示 `displayId`、`title`、`kind`、`state`、`cover`、`createdAt`、`updatedAt`。可选字段为 `failureReason`、`progress`、`progressBarRatio` 和用于追溯的 `sourceNode`。六种状态与原稿默认/悬停变体的对应关系见 `homeData.ts` 和 `home.rules.json`。卡片只有默认和指针悬停外观，没有选中状态；鼠标移开即恢复默认，点击后的焦点不会保留悬停底色或描边。更多按钮在悬停或键盘导航时可见，出现时不改变卡片尺寸。

演示视频集合按原稿顺序保留 18 张卡片；3D 的 6 个条目和交互的 3 个条目是用于验证分类切换的示例数据。原稿进度显示 60%，但进度条长度为 170/250；演示数据用 `progressBarRatio` 保留这一差异，业务只传 `progress` 时进度条按百分比显示。预览宿主中的创建、全部、课程和更多操作只展示操作反馈，不实现未提供的业务流程、其他页面或后端。

参考尺寸下内容区宽 1680px：创建区顶边距 32px，左右 48px，三列间距 24px，入口 512×172px；任务标题区高 104px；课程区左右 40px、间距 8px，五列卡片，每个卡片 313.6×257.4px，内边距 8px，封面 297.6×167.4px。卡片封面保持 16:9。首页隐藏内容区滚动条的可见轨道，保持可滚动，避免轨道占用设计稿宽度；不影响空白壳层。

响应式规则是实现补充，不是新增 Figma 变量：创建入口和课程卡片最小网格宽度均为 280px，按可用宽度换行。创建卡片内部内容宽度不超过 332px（包含两侧 24px 留白时，卡片外宽不超过 380px）时，插图缩为 128px、顶部偏移为 80px，放在说明下方，避免覆盖文字。内容区宽度不超过 600px 时，左右留白缩为 16px，任务 Tab 换到标题下一行；保留已确认壳层的 240px 侧栏，不额外实现移动端折叠导航。首页尺寸及状态语义变量集中在 `homeTokens.ts`，由全局 Provider 注入；其他颜色、字号、圆角和间距沿用现有 Token。

插图、封面、原始 SVG 和纯背景装饰均下载至 `public/figma-assets/home/`，出处和 SHA-256 见 `design-qa/home-template/asset-map.json`。背景装饰导出包含渐变、玻璃纹理及裁切边缘，不含文字或交互内容；文字、按钮、图标和卡片均由实际组件渲染。`*-warp.png` 仅保留作来源参考，不与背景重复叠加。

预览入口：`#template-home` 为组件库文档页，内嵌 1920×1080 的等比交互预览；`#template-home-preview` 为真实窗口宽度下的独立预览。浏览器记录见 `design-qa/home-template/implementation/`；截图为 JPEG，用于视觉检查，不代表严格像素验收。

2026-11-06 图标修正：更多按钮按最新实例 `1539:14269` 的 16px 包裹层显示自然尺寸为 10×2px 的三点图形，由基础图标包裹层居中，移除旧实例的手动偏移。视频 Tab 使用原始 Union 图形，在 20px 插槽内按设计坐标定位，颜色继续随 Tab 选中状态继承；其他 Tab 与业务状态不变。
