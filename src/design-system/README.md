# 速课 Design System API

当前技术栈为 Vue 3 + TypeScript + Element Plus，图标兜底使用 `@icon-park/vue-next`。规范组件以原生 Vue TSX 实现，SFC 页面也可以直接使用。`src/legacy-react/` 仅保存迁移前校对基线，不参与编译和运行。

```text
Figma variables / styles / assets
        ↓
src/tokens.ts                         唯一项目 Token 来源
src/design-system/variableCatalog.ts  完整 Figma 变量目录
        ↓
src/styles.css                        原有组件视觉样式
src/vue-migration.css                 Element Plus 变量桥接
        ↓
src/components/                       Vue 组件、结构、状态和交互
src/figmaVariantMatrix.ts             Figma 变体节点映射
        ↓
src/design-system/index.ts            统一公开出口
```

## 页面使用方式

预览站顶部按「设计组件 / 页面模板」分区。页面壳层组件 `SuKeAppShell` 同样从此统一出口导入，具体接口与布局规则见 [页面壳层说明](../layouts/README.md)。

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { SpecButton, SpecInput, SuKeDesignSystemProvider } from './design-system';
import './design-system/styles.css';

const name = ref('');
</script>

<template>
  <SuKeDesignSystemProvider class="app-shell">
    <SpecInput :value="name" placeholder="请输入" @change="name = $event" />
    <SpecButton tone="theme">生成视频</SpecButton>
  </SuKeDesignSystemProvider>
</template>
```

组件以 props / `@change` 回调传递受控状态；`initialValue`、`initialSelected` 用于非受控初始值。文本内容使用默认插槽。`previewState` / `previewStates` 用于固定展示设计稿状态，交互预览不传这两个属性。

## 覆盖范围

44 个公开组件保留迁移前的 API 名称，包括按钮及子类型、Figma 图标目录、菜单、侧边导航、分页、输入与多行输入、数字输入、单复选及组合项、选择器及下拉列表、日期范围与日期菜单、滑块、开关、表格、标签页、提示、弹窗、颜色选择、滚动条等。

文档位于 `src/DocsApp.tsx`。原有 24 个导航入口保留；按钮、输入、日期等子组件合并在主组件页展示，旧子组件 URL 仍可跳转到对应主组件页。Tabs 保留普通、文本、四种胶囊变体和四种胶囊组合；组合支持鼠标与方向键、Home / End 切换。

播放器图标在 [Icon 图标](http://127.0.0.1:5173/#icon) 的线性图标分组内。使用 `<SpecFigmaIcon name="play-one" />` 调用实心播放图标，使用 `<SpecFigmaIcon name="pause" />` 调用双竖线暂停图标。两者复用 IconPark 的 `PlayOne` 与 `Pause`，分别对应组件库节点 `185:10878`、`185:10880`，颜色跟随当前文字色。原有中文名称「播放」「暂停」仍指向原图标。

Figma 图标优先读取 `figmaIconSvgs.json`、`figmaIconWrapperSvgs.json` 和 `public/figma-assets/`，仅无对应资产时使用 IconPark。变量目录读取完整 `figmaVariables.full.json`，按既有规则合并相同值，展示 172 个来源变量对应的 110 个合并条目、18 个分类（2026-11-05 同步）。`figmaTokens.ts` 根据集合默认模式导出 Figma WEB CSS 引用，`tokens.ts` 的颜色、字号、间距、尺寸、圆角与基础投影均从同一份快照读取。字体样式在 CSS 中转换为对应字重数字。最新同步和别名检查记录见 `design-qa/variables-sync-2026-11-05.json`。

## 约束和验证

- 页面从 `src/design-system/index.ts` 使用组件，避免引用内部文件。
- 新视觉值进入 `tokens.ts`，组件消费 `--suke-*`；Element Plus 的浮层从根元素继承相同变量。
- Figma 状态节点从 `figmaVariantMatrix.ts` 解析，静态状态与真实交互分开。
- `npm run build` 检查类型与构建；`npm run audit:restoration` 检查旧版公开组件、演示章节、节点查找和原样式表的保留情况。
- 本次浏览器检查记录在 `design-qa/restoration/`，含页面完整性、真实交互和截图。
- Figma 逐像素验收仍按 [1:1 协议](./figma-1to1-protocol.md) 和 `npm run audit:figma`、`npm run audit:visual:strict` 执行。迁移内容一致、构建通过或浏览器截图均不能替代 PNG 像素门禁；历史像素验收未通过的状态继续保留 `incomplete`。


## 组件设计变量检查

组件的固定颜色、尺寸、间距、圆角、排版、阴影和透明度使用 `--suke-*` / `suKeTokens`，已有通用变量直接复用。没有对应 Figma 变量的准确尺寸保留为本地组件 Token，集中在 `componentTokens.ts`，不冒充 Figma 变量，也不使用近似值替换原样式。

- `tokens.ts` 导出通用变量，并合并 `scopedTokens.ts` 和 `componentTokens.ts`。
- `componentTokens.ts` 的迁移来源与原值记录在 `design-qa/token-migration/token-provenance.json`。
- 运行 `npm run audit:tokens` 检查组件 CSS 的固定视觉值、JSX 尺寸、内联样式及未定义 CSS 变量；发现未豁免值时失败。报告写入 `design-qa/token-migration/audit-after.json`。
- 白名单仅包含三个准确匹配的颜色模型渐变。原始 SVG/PNG 的绘制坐标与笔画、`0` / `100%`、布局比例、层级和交互计算不机械转换成主题变量。图标在屏幕上的显示尺寸仍引用 Token。
- `--suke-shadow-focus` 明确为 `none`，保留现有的输入组件聚焦效果。过去因变量未定义而未显示的边框、背景或阴影保持相同计算效果，避免本次迁移改变外观。

本次回归记录在 `design-qa/token-migration/`：21 页默认及静态状态样式、三种输入聚焦样式、常用交互结果和前后截图。计算样式对比用于保持迁移前效果，不等同于重新完成 Figma 像素级验收。
