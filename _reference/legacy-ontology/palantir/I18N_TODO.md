# i18n 翻译待办清单

## 📋 翻译状态说明
- ⏳ 待翻译
- 🔄 进行中
- ✅ 已完成

---

## 🎯 优先级 1：核心页面（用户最常访问）

### 数据连接模块
- ⏳ `src/app/app/projects/data-connection/page.tsx` - 数据源列表页
- ⏳ `src/app/app/projects/data-connection/sources/[sourceId]/page.tsx` - 数据源详情页
- ⏳ `src/app/app/projects/data-connection/sources/[sourceId]/explore/page.tsx` - 数据浏览页
- ⏳ `src/app/app/projects/data-connection/sources/[sourceId]/connection-settings/page.tsx` - 连接设置页
- ⏳ `src/app/app/projects/data-connection/sources/[sourceId]/virtual-tables/page.tsx` - 虚拟表页
- ⏳ `src/app/app/projects/data-connection/sources/[sourceId]/edit-syncs/page.tsx` - 编辑同步任务页
- ⏳ `src/app/app/projects/data-connection/syncs/page.tsx` - 同步任务列表页
- ⏳ `src/app/app/projects/data-connection/agents/page.tsx` - 代理列表页

### 项目模块
- ⏳ `src/app/app/projects/page.tsx` - 项目列表页
- ⏳ `src/app/app/projects/[id]/page.tsx` - 项目详情页
- ⏳ `src/app/app/projects/[id]/datasets/[datasetId]/page.tsx` - 数据集详情页
- ⏳ `src/app/app/projects/[id]/datasets/[datasetId]/schema/page.tsx` - 数据集模型页

### 本体管理模块
- ⏳ `src/features/ontology-manager/ui/OntologyManagerPage.tsx` - 本体管理主页
- ✅ `src/app/app/ontology-manager/object-types/[id]/page.tsx` - 对象类型详情页
- ⏳ `src/app/app/ontology-manager/link-types/[id]/page.tsx` - 链接类型详情页
- ⏳ `src/app/app/ontology-manager/link-types/new/page.tsx` - 新建链接类型页
- ⏳ `src/app/app/ontology-manager/action-types/[id]/ActionTypeFrame.tsx` - 动作类型框架
- ⏳ `src/app/app/ontology-manager/action-types/[id]/overview/page.tsx` - 动作类型概览
- ⏳ `src/app/app/ontology-manager/functions/[id]/page.tsx` - 函数详情页
- ⏳ `src/app/app/ontology-manager/functions/new/page.tsx` - 新建函数页

### 对象探索模块
- ⏳ `src/app/app/object-explorer/page.tsx` - 对象探索主页
- ⏳ `src/app/app/object-explorer/results/page.tsx` - 搜索结果页
- ⏳ `src/app/app/object-explorer/objects/[id]/page.tsx` - 对象详情页

---

## 🎯 优先级 2：新建/配置向导

- ⏳ `src/app/app/projects/data-connection/new-source/_wizard.tsx` - 新建数据源向导
- ⏳ `src/app/app/projects/data-connection/new-source/page.tsx` - 新建数据源入口
- ⏳ `src/app/app/projects/data-connection/new-source/connection-type/page.tsx` - 选择连接类型
- ⏳ `src/app/app/projects/data-connection/new-source/connection-details/page.tsx` - 连接详情配置
- ⏳ `src/app/app/projects/data-connection/new-source/name-and-location/page.tsx` - 名称和位置
- ⏳ `src/app/app/projects/data-connection/new-source/output-folder/page.tsx` - 输出文件夹
- ⏳ `src/app/app/projects/data-connection/new-source/overview/page.tsx` - 概览页
- ⏳ `src/app/app/projects/data-connection/new-source/summary/page.tsx` - 总结页
- ⏳ `src/components/ontology-manager/CreateObjectTypeWizard.tsx` - 创建对象类型向导
- ⏳ `src/features/ontology-manager/ui/components/CreateActionTypeWizard.tsx` - 创建动作类型向导
- ⏳ `src/features/ontology-manager/ui/components/CreateLinkTypeWizard.tsx` - 创建链接类型向导

---

## 🎯 优先级 3：组件和工具

### 数据连接组件
- ⏳ `src/components/data-connection/LineageGraph.tsx` - 血缘图
- ⏳ `src/components/data-connection/LineageInspectorPanel.tsx` - 血缘检查面板
- ⏳ `src/components/data-connection/CustomLineageNode.tsx` - 自定义血缘节点
- ⏳ `src/components/data-connection/CreateVirtualTableModal.tsx` - 创建虚拟表弹窗

### 本体管理组件
- ⏳ `src/components/ontology-manager/DatasetPickerModal.tsx` - 数据集选择器
- ⏳ `src/components/ontology-manager/FolderPickerModal.tsx` - 文件夹选择器
- ⏳ `src/features/ontology-manager/ui/components/FunctionsView.tsx` - 函数视图
- ⏳ `src/features/ontology-manager/ui/components/FunctionNotebookEditor.tsx` - 函数笔记本编辑器
- ⏳ `src/features/ontology-manager/ui/components/OntologyManagerSidebar.tsx` - 本体管理侧边栏
- ⏳ `src/features/ontology-manager/ui/components/Pills.tsx` - 标签组件

### 通用组件
- ⏳ `src/components/RuleEditor.tsx` - 规则编辑器
- ⏳ `src/features/object-explorer/ui/components/ExplorerSearchBar.tsx` - 搜索栏

---

## 🎯 优先级 4：其他页面

- ⏳ `src/app/app/projects/[id]/pipelines/[pipelineId]/page.tsx` - 数据管道构建器
- ⏳ `src/app/app/projects/data-connection/external-stacks/page.tsx` - 外部技术栈
- ⏳ `src/app/app/projects/data-connection/sources/[sourceId]/logs/page.tsx` - 日志页
- ⏳ `src/app/app/ontology-manager/action-types/[id]/form/page.tsx` - 动作类型表单
- ⏳ `src/app/app/ontology-manager/action-types/[id]/rules/page.tsx` - 动作类型规则
- ⏳ `src/app/app/ontology-manager/action-types/[id]/security/page.tsx` - 动作类型安全
- ⏳ `src/app/app/ontology-manager/action-types/[id]/capabilities/page.tsx` - 动作类型能力
- ⏳ `src/app/app/ontology-manager/action-types/[id]/automations/page.tsx` - 动作类型自动化
- ⏳ `src/app/app/ontology-manager/editor/page.tsx` - 本体编辑器
- ⏳ `src/app/app/action-types/page.tsx` - 动作类型列表
- ⏳ `src/app/app/action-types/[id]/page.tsx` - 动作类型详情

---

## ✅ 已完成翻译

- ✅ `src/components/layout/AppShell.tsx` - 应用外壳（导航栏）
- ✅ `src/components/layout/LanguageSwitcher.tsx` - 语言切换器
- ✅ `src/app/app/page.tsx` - 首页
- ✅ `src/app/app/org/page.tsx` - 组织列表
- ✅ `src/app/app/org/members/page.tsx` - 成员列表

---

## 📝 翻译工作流

1. **选择文件**：从清单中选择一个文件
2. **应用规则**：根据 `.cursorrules` 中的规则进行翻译
3. **更新状态**：翻译完成后，将状态改为 ✅
4. **继续下一个**：重复步骤 1-3

---

## 🚀 快速开始

**方式一：批量翻译**
告诉我你想翻译哪个模块，我会按顺序处理该模块下的所有文件。

**方式二：单个翻译**
告诉我具体文件路径，我会立即翻译。

**方式三：示例翻译**
我可以先翻译一个文件作为示例，展示完整的翻译流程。

