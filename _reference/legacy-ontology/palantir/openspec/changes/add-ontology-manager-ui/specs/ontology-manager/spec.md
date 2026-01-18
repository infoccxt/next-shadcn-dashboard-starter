## ADDED Requirements

### Requirement: Ontology Manager 主界面（Overview）
系统 SHALL 提供 Ontology Manager 主界面，用于浏览和管理对象类型、链接类型、共享属性等资源，并展示选中对象类型的元数据、数据源、属性、链接和动作信息。

#### Scenario: 资源导航与对象详情
- **WHEN** 用户在侧边栏选择一个 Object type 时
- **THEN** 主区域 SHALL 展示该对象类型的元数据（如 Display Name、API Name、状态、描述）
- **AND** SHALL 展示与之相关的 Capabilities、Datasources 信息块
- **AND** SHALL 展示 Properties 列表、Link types 和 Action types 的入口

#### Scenario: 属性列表与映射入口
- **WHEN** 用户查看某对象类型的 Properties 列表
- **THEN** 页面 SHALL 在属性区提供 “Edit property mapping” 按钮
- **AND** 点击该按钮 SHALL 切换到属性编辑模式（Property Editor）

### Requirement: Property Editor（三栏编辑模式）
系统 SHALL 提供 Property Editor 编辑模式，以三栏布局支持数据列与属性的映射和配置。

#### Scenario: 三栏布局
- **WHEN** 用户进入 Property Editor
- **THEN** 左栏 SHALL 展示 Datasource columns 列表
- **AND** 中栏 SHALL 展示 Properties 列表并标记映射状态
- **AND** 右栏 SHALL 展示所选属性的配置（Display Name、API Name、Base Type、格式/渲染设置、键值设置等）

#### Scenario: 映射与配置
- **WHEN** 用户在 Property Editor 中选中某属性并选择数据列进行映射
- **THEN** 系统 SHALL 记录映射关系
- **AND** 用户 SHALL 能编辑该属性的显示名、基础类型和键值设置（如 Primary/Title）

### Requirement: 模式切换与保存
系统 SHALL 提供从 Overview 到 Property Editor 的切换入口，并在 Property Editor 提供保存与返回能力。

#### Scenario: 进入编辑模式
- **WHEN** 用户在 Overview 中点击 “Edit property mapping”
- **THEN** 系统 SHALL 切换到 Property Editor 模式显示三栏编辑界面

#### Scenario: 保存并返回
- **WHEN** 用户在 Property Editor 中完成映射并点击保存
- **THEN** 系统 SHALL 保留映射更改（当前可为前端状态或 mock 持久化）
- **AND** SHALL 返回 Overview，以便继续查看或管理对象类型




























































