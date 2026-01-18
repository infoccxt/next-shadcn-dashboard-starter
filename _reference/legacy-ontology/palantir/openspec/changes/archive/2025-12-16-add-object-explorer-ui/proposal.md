## Change: 添加 Object Explorer 前端模块（参考现有截图布局）

## Why
需要在现有企业级 SaaS 前端壳应用中，引入一个名为 **Object Explorer** 的核心业务模块，用于浏览和检索各类对象（如工单、保单、文档等）。该模块应提供统一的搜索入口、与用户相关的快捷卡片以及对象类型列表视图，方便业务用户快速发现与自己相关的对象。

## What Changes
- 在应用中新增 `Object Explorer` 页面（作为一级模块入口），整体布局参考截图：顶部欢迎文案 + 搜索区，主体为卡片区 + 标签切换 + 数据表格。
- 设计并实现顶部搜索区域，包括：
  - 对象范围选择（如 “All object types” 下拉）
  - 搜索关键词输入框
  - 明显的搜索按钮。
- 在主区域左上方增加 “Relevant to you” 区域，使用卡片形式展示与当前用户相关的对象或列表，每张卡片包含标题、对象类型、对象数量（或其他关键信息）。
- 在主区域右上区域增加标签切换（如：Recents / Favorites / Your explorations and lists），用于切换不同视角下的内容展示。
- 下方提供对象类型列表的数据表格视图（与截图类似）：行列布局，包含对象类型名称、应用数、活跃用户数、对象数量等信息，支持基本的排序和分页能力（至少保留前端交互占位与样式）。
- 将该模块的需求抽象为独立能力 `object-explorer`，与现有 `frontend-app-shell` 能力进行衔接（例如在导航中预留入口）。

## Impact
- Affected specs:
  - 新增能力：`object-explorer`（对象浏览与搜索 UI）。
  - 关联能力：`frontend-app-shell`（可能需要在导航中添加 Object Explorer 入口，但本次主要在新能力中定义要求）。
- Affected code:
  - 前端应用中的新路由和页面组件，例如 `/app/object-explorer`。
  - 与对象搜索和列表展示相关的 UI 组件（搜索条、卡片列表、数据表格）。
  - 未来与后端 Object/Ontology 服务集成的接口边界层（当前阶段可以只定义前端占位与 mock 数据）。


