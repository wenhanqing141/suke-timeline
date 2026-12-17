# 速课 2.0 · 时间轴与素材编辑

[打开工作台预览](https://wenhanqing141.github.io/suke-timeline/) · [时间轴交互说明](src/templates/workbench/README.md)

工作台用于评审课件、配音和素材的时间安排。可以拖动播放头、移动片段、调整素材起止时间，并通过「单页预览」检查当前页效果。预览使用示例数据，草稿只保存在当前浏览器标签页。

## 分支与部署

- `main` 保存项目源码、工作台组件和设计资产。
- `preview` 包含可发布的静态页面，GitHub Pages 从该分支的 `/docs` 目录发布。更新预览时，在该分支运行 `npm run build:pages`，将生成的 `docs/` 与变更一同提交并推送。

## 本地运行

使用 Node.js 24 和 npm。在项目根目录安装依赖并启动服务。

```sh
npm ci
npm run dev
```

打开[本地工作台](http://127.0.0.1:5173/#template-workbench-preview) 或[设计资产库](http://127.0.0.1:5173/)。

| 命令 | 用途 |
| --- | --- |
| `npm run test:timeline` | 检查时间轴的区间、吸附、绑定和时长规则 |
| `npm run build` | 检查类型并构建设计资产库 |
| `npm run build:timeline` | 生成可直接打开的单文件 `交付/速课2.0-时间轴设计.html` |
| `npm run build:pages` | 生成可从项目子目录打开的工作台页面及配套素材 |

本地设计评审截图、原型参考文件和调试记录不随公开仓库发布。
