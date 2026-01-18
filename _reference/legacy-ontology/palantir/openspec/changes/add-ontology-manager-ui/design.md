## Context
基于提供的文档与 ASCII 示意，需要实现一个 Ontology Manager，包含 Overview 主界面和 Property Editor 编辑模式，两者通过 “Edit property mapping” 按钮联动。功能焦点：管理对象类型、链接类型、共享属性，查看元数据与数据源，并支持属性与数据列的映射与配置。

假设与前端栈保持一致（Next.js + React + Tailwind 浅色主题），数据源暂以 mock 形式。

## Goals / Non-Goals
- Goals:
  - 提供完整的 Ontology Manager 前端界面：左侧资源导航，右侧对象类型详情与属性列表。
  - 提供属性编辑器（Property Editor）：三栏布局，支持列到属性的映射、属性配置、保存/返回。
  - 明确模式切换流（Overview ↔ Property Editor）和入口（Edit property mapping 按钮）。
- Non-Goals:
  - 不接入真实后端本体/数据源 API，仅预留接口与 mock 数据结构。
  - 不实现高级权限/审计，仅做 UI/交互流。

## Layout / Components
- Overview（主界面）
  - 左侧：资源导航（Object types / Link types / Shared properties）。
  - 右侧：对象类型详情（元数据：Display Name、API Name、状态、描述），Capabilities，Datasources（含索引状态面板占位），Properties 列表（带 Edit property mapping 按钮），Link types，Action types。
  - 顶部操作：搜索、保存（可选占位）。
- Property Editor（三栏）
  - 左：Datasource columns（可选择/拖拽映射）。
  - 中：Properties 列表（标记已映射/未映射）。
  - 右：属性配置（Display Name、Base Type、API Name、格式化/渲染提示、键值设置 Primary/Title）。
  - 顶部：Back 返回 Overview；Save 提交映射并返回。

## Data & State (mock-first)
- Mock 数据结构：ObjectType 元数据、Properties、Datasource columns、Mappings。
- 模式状态：overview / property-editor。
- 事件流：Edit property mapping → 切换 editor 模式 → Save/Back → 返回 overview。

## Visual Style
- 浅色企业后台风格，圆角、细边、轻阴影。
- 明确分区标题与面板分隔，三栏布局在桌面端正常展示，窄屏下可考虑纵向折叠（留待后续）。

## Risks / Trade-offs
- 真正的数据模型与后端契约未定义：使用 mock 抽象接口，集中在数据适配层。
- 模式切换路由 vs. 内部状态：建议优先内部状态或子路由，避免复杂导航。

## Open Questions
- 是否需要权限控制（谁可以编辑映射）？
- Datasource/Indexing 面板要展示哪些状态字段？
- 属性配置中是否需要条件格式化/渲染提示的具体字段？




























































