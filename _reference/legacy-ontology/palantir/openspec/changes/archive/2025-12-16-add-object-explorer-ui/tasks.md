## 1. 信息架构与路由规划
- [x] 1.1 确定 Object Explorer 在应用中的入口位置（侧边导航 / 顶部入口等），并在导航 IA 中标注。
- [x] 1.2 规划 Object Explorer 页面路由（例如 `/app/object-explorer`），与现有 `app` 区域路由保持一致。

## 2. 页面布局与组件拆分设计
- [x] 2.1 梳理截图中的主要区域：顶部欢迎标题 + 搜索区、与我相关卡片区、标签页区域、对象类型列表表格。
- [x] 2.2 定义前端组件边界（例如 `ObjectExplorerLayout`、`ObjectSearchBar`、`RelevantCardsSection`、`ObjectExplorerTabs`、`ObjectTypeTable` 等），记录在 design.md 中。
- [x] 2.3 明确哪些区域需要未来对接真实数据，哪些区域当前可以使用 mock 数据（标注在 design.md）。

## 3. 搜索区 UI 与交互
- [x] 3.1 实现对象范围下拉选择控件（默认 “All object types”），样式和布局参考截图。
- [x] 3.2 实现搜索输入框与搜索按钮（放大镜图标），支持基础的输入与点击事件。
- [x] 3.3 在前端实现一次搜索触发的状态流（例如在本地过滤 mock 列表），未来可替换为真实 API 调用。

## 4. “Relevant to you” 卡片区
- [x] 4.1 设计卡片组件，包含：标题、对象类型、副标题/对象数量，以及用于暗示点击操作的图标或按钮。
- [x] 4.2 基于静态 mock 数据渲染若干卡片（与截图类似的 3~4 项），支持 hover 状态。
- [x] 4.3 预留点击卡片后跳转或过滤的行为接口（例如导航到特定对象类型或预设过滤视图）。

## 5. 标签页与对象类型列表表格
- [x] 5.1 在搜索区下方右上方实现标签页组件（如 Recents / Favorites / Your explorations and lists），当前可使用静态标签与简单状态切换。
- [x] 5.2 实现对象类型列表表格，包括至少以下列：名称、应用数、活跃用户数、对象数（可根据截图适当命名）。
- [x] 5.3 为表格列添加基础排序交互（前端基于 mock 数据排序即可），并为长列表预留分页或“Show more”行为位置。

## 6. 视觉与交互细节对齐
- [x] 6.1 在浅色主题下，通过 Tailwind 和现有 brand 色调实现与截图风格接近的间距、阴影、圆角和层级感。
- [x] 6.2 确保页面在常见桌面分辨率下布局合理，并在较窄宽度（如 1024px）下退化为合理的布局（可横向滚动表格）。

## 7. OpenSpec 对齐与校验
- [x] 7.1 在 `object-explorer` 能力的 spec delta 中补充本次 UI 行为的 ADDED Requirements 与 Scenarios。
- [x] 7.2 运行 `openspec validate add-object-explorer-ui --strict`，确保变更通过校验。
- [x] 7.3 与产品/设计干系人评审页面布局截图与实现草稿（前端 Demo），再根据反馈调整 spec 或 design。


