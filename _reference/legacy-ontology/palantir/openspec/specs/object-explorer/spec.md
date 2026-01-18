# object-explorer Specification

## Purpose
TBD - created by archiving change add-object-explorer-ui. Update Purpose after archive.
## Requirements
### Requirement: Object Explorer 页面布局
系统 SHALL 提供一个名为 “Object Explorer” 的页面，用于统一浏览和检索各类对象，其布局应包含顶部欢迎标题、搜索区域、与用户相关的卡片区域、标签页和对象类型列表表格。

#### Scenario: 顶部欢迎与搜索区域
- **WHEN** 用户导航到 Object Explorer 页面时
- **THEN** 页面顶部 SHALL 展示欢迎文案（如 “Welcome to Object Explorer”）
- **AND** 在欢迎文案下方 SHALL 展示包含对象范围选择、搜索输入框和搜索按钮的搜索条

#### Scenario: 页面主体分区
- **WHEN** Object Explorer 页面加载完成
- **THEN** 页面主区域 SHALL 在上方左侧展示“与用户相关”的卡片区域，在其下方展示对象类型列表表格
- **AND** 在主区域右上方 SHALL 提供标签页，用于在不同视图（如 Recents、Favorites、Your explorations and lists）之间切换

### Requirement: 对象搜索条
系统 SHALL 在 Object Explorer 页面提供统一的对象搜索条，允许用户选择搜索范围并输入搜索关键词。

#### Scenario: 选择搜索范围
- **WHEN** 用户点击搜索条中的范围选择控件时
- **THEN** 系统 SHALL 展示对象范围选项列表（例如 “All object types”）
- **AND** 用户选择某个范围后，搜索条 SHALL 更新显示当前选中的范围

#### Scenario: 输入关键词并发起搜索
- **WHEN** 用户在搜索输入框中输入搜索关键词，并点击搜索按钮
- **THEN** 系统 SHALL 依据当前选中的范围和关键词更新 Object Explorer 展示的内容（例如过滤下方对象类型或相关对象）
- **AND** 当前搜索条件 SHALL 在页面中保持可见，以便用户理解当前视图上下文

### Requirement: “Relevant to you” 卡片区域
系统 SHALL 在 Object Explorer 页面提供一个“Relevant to you”卡片区域，用于展示与当前用户最相关的对象或列表。

#### Scenario: 显示与用户相关卡片
- **WHEN** 用户访问 Object Explorer 页面时
- **THEN** 系统 SHALL 在页面主区域上方展示一组卡片
- **AND** 每张卡片 SHALL 至少展示标题、对象类型或分组名称，以及一个简要统计信息（例如对象数量）

#### Scenario: 卡片点击行为预留
- **WHEN** 用户点击某个 “Relevant to you” 卡片时
- **THEN** 系统 SHALL 预留后续导航或过滤行为的入口（例如跳转到特定对象类型或预设过滤视图）
- **AND** 在当前阶段可以使用占位行为（如控制台日志或 toast 提示）替代真实跳转

### Requirement: 标签页视图切换
系统 SHALL 在 Object Explorer 页面提供标签页，用于在不同视角（如 Recents、Favorites、Your explorations and lists）之间切换展示内容。

#### Scenario: 切换到最近视图
- **WHEN** 用户点击 “Recents” 标签时
- **THEN** 系统 SHALL 将该标签标记为激活状态
- **AND** 下方展示的内容 SHALL 反映“最近使用或浏览”的对象类型或对象列表

#### Scenario: 切换到收藏视图
- **WHEN** 用户点击 “Favorites” 标签时
- **THEN** 系统 SHALL 将该标签标记为激活状态
- **AND** 下方展示的内容 SHALL 反映用户收藏的对象类型或对象列表

### Requirement: 对象类型列表表格
系统 SHALL 在 Object Explorer 页面提供一个对象类型列表表格，展示各对象类型的关键统计信息，并支持基础排序与扩展。

#### Scenario: 展示对象类型列表
- **WHEN** Object Explorer 页面加载完成并成功获取（或准备好）对象类型数据时
- **THEN** 表格 SHALL 至少包含对象类型名称、应用数、活跃用户数和对象数量等列
- **AND** 每一行 SHALL 对应一个对象类型或对象类型组

#### Scenario: 列排序
- **WHEN** 用户点击表格列头（例如 “Active users” 或 “Objects”）时
- **THEN** 系统 SHALL 基于该列对对象类型列表进行升序或降序排序
- **AND** 当前排序状态 SHALL 在列头上有可视化提示（例如箭头方向）

#### Scenario: 更多结果入口
- **WHEN** 表格中存在超过当前可见数量的对象类型时
- **THEN** 系统 SHALL 提供“Show more”或分页入口
- **AND** 用户交互后 SHALL 能够查看更多对象类型记录

