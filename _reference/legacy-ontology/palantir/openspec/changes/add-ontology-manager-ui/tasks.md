## 1. 信息架构与路由
- [x] 1.1 规划 Ontology Manager 主入口路由（如 `/app/ontology-manager`），在前端导航中预留入口。
- [x] 1.2 规划两种模式：Overview（主界面）与 Property Editor（属性映射编辑），确定路由/状态切换方式（同页模式切换或子路由）。

## 2. Overview 页面设计
- [x] 2.1 侧边栏资源导航：Object types、Link types、Shared properties 分组。
- [x] 2.2 选中某个 Object type 后，展示元数据（Display Name、API Name、状态、描述）、Capabilities、Datasources、Properties 列表、Link types、Action types 等信息块。
- [x] 2.3 在 Properties 区域提供 “Edit property mapping” 按钮，作为切换到 Property Editor 的主入口。

## 3. Property Editor 设计
- [x] 3.1 三栏布局：左侧数据源列（Datasource columns）、中间属性列表（Properties）、右侧属性配置（Metadata/格式/键值设置）。
- [x] 3.2 支持选择/映射：列到属性的映射、属性的基础信息（Display Name、API Name、Base Type）、可选格式/渲染/键值设置（Primary/Title）。
- [x] 3.3 提供保存和返回入口：保存后回到 Overview，或通过返回按钮退出编辑模式。

## 4. 交互与状态管理
- [x] 4.1 定义模式切换流：Overview -> Edit property mapping -> Property Editor -> Save/Back -> 回 Overview。
- [x] 4.2 预留数据源/属性的 mock 数据结构，便于前端演示映射关系（后续可接真实 API）。
- [x] 4.3 统一浅色企业风格，保持与现有应用一致的间距、阴影、圆角。

## 5. OpenSpec 对齐与校验
- [x] 5.1 编写 `ontology-manager` 能力的 ADDED Requirements，覆盖 Overview 与 Property Editor 的核心场景及模式切换。
- [x] 5.2 运行 `openspec validate add-ontology-manager-ui --strict`，确保通过。
- [x] 5.3 征求干系人确认界面/流程，再进入实现阶段。


