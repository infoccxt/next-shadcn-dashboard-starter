## Change: 新增 Ontology Manager 界面（Overview + Property Editor 串联）

## Why
需要在前端提供一个本体管理器（Ontology Manager），便于管理对象类型、链接类型和属性映射。界面包含概览模式和属性编辑模式，两者通过 “Edit property mapping” 入口联动，以支持对象元数据查看与属性映射的工作流。

## What Changes
- 新增 Ontology Manager 的主界面（Overview）：侧边资源导航、对象类型详情、元数据、数据源、属性列表、动作/链接入口。
- 新增属性编辑器（Property Editor）：三栏布局（数据源列、属性列表、属性配置），用于将数据列映射为属性并配置显示/格式化。
- 在 Overview 中提供 “Edit property mapping” 按钮，点击后切换到 Property Editor；在 Editor 中提供保存/返回动作回到 Overview。
- 采用浅色企业后台风格，与现有前端框架一致。

## Impact
- Affected specs:
  - 新增能力：`ontology-manager`（本体管理器界面及交互）。
- Affected code:
  - 新增路由/页面：Ontology Manager（包含 Overview 页面与 Property Editor 页面/模式）。
  - 组件：侧边资源树、对象元数据卡片、属性列表、数据源列视图、属性配置表单、模式切换（编辑/返回）。


