# 后台页面壳层

`SuKeAppShell` 从设计系统统一出口导入，复用 `SpecMenuItem`。对应 Figma 文件 `siFKnzcTZCANFZz5mgP2Fw` 的 `1530:5071`，参考尺寸为 1920×1080。

组件负责 240px 左侧导航、品牌区、底部额度和账号区。右侧通过默认插槽承载页面模板，组件不替页面增加标题、留白或业务内容。外层容器必须提供可用高度；侧栏导航和右侧内容独立滚动。

```tsx
import { ref } from 'vue';
import { SuKeAppShell, SuKeDesignSystemProvider } from './design-system';

const activeKey = ref('home');

<SuKeDesignSystemProvider class="application">
  <SuKeAppShell
    activeKey={activeKey.value}
    onNavigate={key => { activeKey.value = key; }}
  >
    {/* 页面模板 */}
  </SuKeAppShell>
</SuKeDesignSystemProvider>

// .application { height: 100dvh; }
```

| 接口 | 用途 |
| --- | --- |
| `activeKey` / `onNavigate` | 受控选中状态；由调用方处理真实页面跳转 |
| `defaultActiveKey` | 非受控初始选中项，默认为 `home` |
| `items` | 导航项的 key、文案、原始 SVG 地址和可选来源节点 |
| `accountName` / `avatar` | 账号文案和头像 |
| `videoQuota` / `threeDQuota` | 两行额度展示值 |
| `onAccountClick` | 点击用户按钮时通知调用方，菜单展开和关闭由壳层管理 |
| `onAccountAction` | 选择菜单项时回传 `personal-space` / `switch-organization` / `manual` / `logout`，由业务页面处理跳转或退出 |
| `default` 插槽 | 右侧页面内容 |
| `footer` 插槽 | 替换底部额度和账号组合 |

菜单文本、图标、背景和字重同步切换选中状态。`SpecMenuItem` 新增可选 `icon` 参数，未传时继续使用原有默认图标。图标使用 Figma 导出的原始 SVG 作为 alpha mask，仅跟随文字颜色，不改动路径。

额度卡片使用 12px 正文小号（`--suke-font-size-sm`）、20px 行高、14px 原始图标，两行标签区固定为 66px。用户按钮默认、悬停和选中状态分别对应 `1530:5104`、`1530:4658`、`1536:14174`；展开菜单对应 `1536:14226`，宽高 160px，位于按钮上方，右对齐并保留 4px 间距。

用户按钮各状态共用居中的 `account-arrow.svg`，只切换背景。悬停态导出的箭头虽有相同的 18px 外框，内部路径坐标存在偏移，因此不用于状态切换，避免图标跳动。

用户菜单组合 `SpecDropdownList` 与 `SpecOption`，复用原有尺寸、内边距、圆角和阴影。下拉列表新增可选默认插槽，列表项新增可选 `icon`，不传时保留原演示及默认图标。菜单支持点击切换、点击外部关闭、失焦到其他窗口关闭、Escape 关闭并恢复焦点、方向键和 Home/End 移动、Enter/Space 激活以及 Tab 离开。预览中的菜单项只触发交互和回调，不操作真实账号或生成对应业务页面。

颜色、字号、圆角和间距引用现有全局变量；壳层几何及语义别名集中在 `appShellTokens.ts`，通过 `tokens.ts` 导出到全局 Provider。未建立新的 Figma 变量。资产来源见 `design-qa/page-templates/asset-map.json`。

可供 AI 读取的结构和交互规则保存在 `app-shell.rules.json`。预览站顶部「页面模板」中的「后台页面壳层」使用同一份组件；完整预览为 `#template-shell-preview`，右侧保持空白。当前只实现参考稿中的平铺导航，不加入未提供的折叠变体或首页业务模块。

验证使用 `npm run build`、`npm run audit:tokens` 和浏览器检查。Token 检查已覆盖 `src/layouts/`；浏览器几何、状态切换、响应式及截图记录保存在 `design-qa/page-templates/implementation/`。浏览器截图为 JPEG，不能替代严格的同尺寸 PNG 像素验收。
