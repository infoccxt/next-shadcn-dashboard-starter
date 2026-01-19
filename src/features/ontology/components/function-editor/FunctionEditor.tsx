'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import '@vscode/codicons/dist/codicon.css';
import { useI18n } from '@/components/shared/i18n-provider';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import {
  MonacoEditor,
  type MonacoEditorHandle
} from './components/MonacoEditor';
import { FilesPanel } from './panels/FilesPanel';
import { ResourceImportsPanel } from './panels/ResourceImportsPanel';
import { FunctionsPanel } from './panels/FunctionsPanel';
import { ResourceImportDialog } from './components/ResourceImportDialog';
import { UnsavedChangesDialog } from './components/UnsavedChangesDialog';
import { mockObjectTypes } from '@/mocks/ontology/object-types';
import {
  Check,
  Clipboard,
  MessageSquare,
  PencilLine,
  Sparkles,
  X
} from 'lucide-react';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import type {
  LeftRailTab,
  BottomTab,
  FileNode,
  FunctionEditorProps
} from './types';

const initialIndexTs = `import { Client, Osdk } from "@osdk/client";
import { createEditBatch, Edits, Integer, Double } from "@osdk/functions";
import { Employee, Department, Ticket } from "@ontology/sdk";

/**
 * 场景：部门重组 - 更新部门预算、转移员工、关闭旧工单
 * 
 * 此函数演示如何在一个操作中编辑多个对象类型：
 * - Department: 更新预算
 * - Employee: 批量转移部门
 * - Ticket: 批量删除
 * - Link: 建立部门与员工的关联关系
 */

type OntologyEdit =
  | Edits.Object<Employee>
  | Edits.Object<Department>
  | Edits.Object<Ticket>
  | Edits.Link<Department, "employees">;

function reorganizeDepartment(
  client: Client,
  departmentId: Integer,
  employeeIds: Integer[],
  newBudget: Double,
  closedTicketIds: Integer[]
): OntologyEdit[] {
  const batch = createEditBatch<OntologyEdit>(client);
  
  // 1. 更新部门预算
  batch.update(
    { $apiName: "Department", $primaryKey: departmentId },
    { budget: newBudget }
  );
  
  // 2. 批量转移员工到新部门
  employeeIds.forEach(empId => {
    batch.update(
      { $apiName: "Employee", $primaryKey: empId },
      { departmentId }
    );
    
    // 3. 建立部门与员工的 Link 关系
    batch.link(
      { $apiName: "Department", $primaryKey: departmentId },
      "employees",
      { $apiName: "Employee", $primaryKey: empId }
    );
  });
  
  // 4. 批量关闭旧工单
  closedTicketIds.forEach(ticketId => {
    batch.delete({ $apiName: "Ticket", $primaryKey: ticketId });
  });
  
  return batch.getEdits();
}

export default reorganizeDepartment;
`;

const initialReadme = `# Foundry Functions 开发指南

> **说明**：本文档的代码示例来自 Palantir 官方文档与开源项目调研，仅供学习参考。实际开发请以官方最新文档为准，并根据项目本体模型调整代码。

## 快速开始
\`\`\`typescript
import { Integer } from "@osdk/functions";
function myFunction(input: Integer): Integer {
  return input * 2;
}
export default myFunction;
\`\`\`

## 核心规则
1. ✅ **使用 \`export default\`** - 每个文件一个发布函数
2. ✅ **从 \`@ontology/sdk\` 导入** - 导入本体对象类型
3. ✅ **类型安全** - 使用 \`Integer\`、\`Double\`、\`Long\` 等明确类型

## 多文件结构与引用

### 文件组织
\`\`\`
src/
├── functions/          # 发布的函数（必须 export default）
│   ├── updateEmployee.ts
│   └── calculateBonus.ts
└── utils/              # 辅助函数（不 export default）
    ├── validators.ts
    └── formatters.ts
\`\`\`

### 跨文件引用示例
\`\`\`typescript
// utils/validators.ts - 辅助函数
export function isValidEmail(email: string): boolean {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
}
export function isPositive(num: number): boolean {
  return num > 0;
}
\`\`\`

\`\`\`typescript
// functions/createEmployee.ts - 发布函数
import { Client } from "@osdk/client";
import { createEditBatch, Edits } from "@osdk/functions";
import { Employee } from "@ontology/sdk";
import { isValidEmail } from "../utils/validators"; // 引用辅助函数
type OntologyEdit = Edits.Object<Employee>;
function createEmployee(
  client: Client,
  email: string,
  name: string
): OntologyEdit[] {
  if (!isValidEmail(email)) {
    throw new Error("Invalid email format");
  }
  const batch = createEditBatch<OntologyEdit>(client);
  batch.create(Employee, { email, name });
  return batch.getEdits();
}
export default createEmployee;
\`\`\`

**要点**：
- 辅助函数使用 \`export\`（可导出多个）
- 发布函数使用 \`export default\`（每个文件只能一个）
- 相对路径导入：\`import { helper } from "../utils/helper"\`

## ✏️ 编辑函数示例

### 1. 批量操作 - 多对象类型编辑
\`\`\`typescript
// 场景：部门重组 - 更新部门预算、转移员工、关闭旧工单
// 对象类型：Department（部门）、Employee（员工）、Ticket（工单）
// 属性修改：
//   - Department.budget（预算）更新为新值
//   - Employee.departmentId（所属部门）批量更新
//   - Ticket 批量删除（关闭旧工单）
// Link 关系：建立 Department -> Employee 的 "employees" 关联
import { Client } from "@osdk/client";
import { createEditBatch, Edits, Integer, Double } from "@osdk/functions";
import { Employee, Department, Ticket } from "@ontology/sdk";
type OntologyEdit =
  | Edits.Object<Employee>
  | Edits.Object<Department>
  | Edits.Object<Ticket>
  | Edits.Link<Department, "employees">;
function reorganizeDepartment(
  client: Client,
  departmentId: Integer,
  employeeIds: Integer[],
  newBudget: Double,
  closedTicketIds: Integer[]
): OntologyEdit[] {
  const batch = createEditBatch<OntologyEdit>(client);
  // 1. 更新部门预算
  batch.update(
    { $apiName: "Department", $primaryKey: departmentId },
    { budget: newBudget }
  );
  // 2. 批量转移员工到新部门
  employeeIds.forEach(empId => {
    batch.update(
      { $apiName: "Employee", $primaryKey: empId },
      { departmentId }
    );
    // 3. 建立部门与员工的 Link 关系
    batch.link(
      { $apiName: "Department", $primaryKey: departmentId },
      "employees",
      { $apiName: "Employee", $primaryKey: empId }
    );
  });
  // 4. 批量关闭旧工单
  closedTicketIds.forEach(ticketId => {
    batch.delete({ $apiName: "Ticket", $primaryKey: ticketId });
  });
  return batch.getEdits();
}
export default reorganizeDepartment;
\`\`\`

### 2. 创建对象 + 关联链接
\`\`\`typescript
// 场景：为员工创建新工单并建立关联
// 对象类型：Employee, Ticket
// 操作：创建 Ticket，链接到 Employee.assignedTickets
import { Client, Osdk } from "@osdk/client";
import { createEditBatch, Edits, Integer } from "@osdk/functions";
import { Employee, Ticket } from "@ontology/sdk";
import { DateTime } from "luxon";
type OntologyEdit = Edits.Object<Employee> | Edits.Object<Ticket> | Edits.Link<Employee, "assignedTickets">;
function createTicketAndAssign(
  client: Client,
  employee: Osdk.Instance<Employee>,
  ticketId: Integer
): OntologyEdit[] {
  const batch = createEditBatch<OntologyEdit>(client);
  // 创建工单
  batch.create(Ticket, {
    ticketId,
    dueDate: DateTime.now().plus({ days: 7 }).toFormat('yyyy-MM-dd')
  });
  // 建立员工与工单关联（使用引用，因为对象还未创建）
  batch.link(employee, "assignedTickets", {
    $apiName: "Ticket",
    $primaryKey: ticketId
  });
  return batch.getEdits();
}
export default createTicketAndAssign;
\`\`\`

### 3. 更新对象属性
\`\`\`typescript
import { Client } from "@osdk/client";
import { createEditBatch, Edits, Integer } from "@osdk/functions";
import { Employee } from "@ontology/sdk";
type OntologyEdit = Edits.Object<Employee>;
async function updateEmployeeName(
  client: Client,
  employeeId: Integer,
  newName: string
): Promise<OntologyEdit[]> {
  const batch = createEditBatch<OntologyEdit>(client);
  // 方式一：先加载对象再更新
  const employee = await client(Employee).fetchOne(employeeId);
  batch.update(employee, { lastName: newName });
  // 方式二：直接使用引用更新（无需 fetch，性能更好）
  // batch.update({ $apiName: "Employee", $primaryKey: employeeId }, { lastName: newName });
  return batch.getEdits();
}
export default updateEmployeeName;
\`\`\`

### 4. 删除对象
\`\`\`typescript
import { Client } from "@osdk/client";
import { createEditBatch, Edits, Integer } from "@osdk/functions";
import { Ticket } from "@ontology/sdk";
type OntologyEdit = Edits.Object<Ticket>;
function deleteTickets(
  client: Client,
  ticketIds: Integer[]
): OntologyEdit[] {
  const batch = createEditBatch<OntologyEdit>(client);
  ticketIds.forEach(ticketId => {
    batch.delete({ $apiName: "Ticket", $primaryKey: ticketId });
  });
  return batch.getEdits();
}
export default deleteTickets;
\`\`\`

### 5. 媒体上传
\`\`\`typescript
import { Client } from "@osdk/client";
import { createEditBatch, Edits, uploadMedia } from "@osdk/functions";
import { Employee } from "@ontology/sdk";
async function createEmployeeWithDocument(
  client: Client
): Promise<Edits.Object<Employee>[]> {
  const batch = createEditBatch<Edits.Object<Employee>>(client);
  const blob = new Blob(["Hello, world"], { type: "text/plain" });
  const mediaRef = await uploadMedia(client, {
    data: blob,
    fileName: "foundryFile.txt"
  });
  batch.create(Employee, {
    employeeId: 12345,
    myMediaProperty: mediaRef
  });
  return batch.getEdits();
}
export default createEmployeeWithDocument;
\`\`\`

## 📖 只读函数示例

### 1. 简单计算
\`\`\`typescript
import { Integer } from "@osdk/functions";
function isEven(num: Integer): boolean {
  return num % 2 === 0;
}
export default isEven;
\`\`\`

### 2. 数组聚合
\`\`\`typescript
import { Integer } from "@osdk/functions";
function findSumOfArray(numbers: Integer[]): Integer {
  return numbers.reduce((acc, num) => acc + num, 0);
}
export default findSumOfArray;
\`\`\`

### 3. 数据过滤（ObjectSet）
\`\`\`typescript
import { ObjectSet } from "@osdk/client";
import { Airplane } from "@ontology/sdk";
function filterAircraft(aircraft: ObjectSet<Airplane>): ObjectSet<Airplane> {
  return aircraft.where({ capacity: { $gt: 200 } });
}
export default filterAircraft;
\`\`\`

### 4. 复杂业务逻辑 - 聚合查询
\`\`\`typescript
import { Client } from "@osdk/client";
import { Double } from "@osdk/functions";
import { Aircraft } from "@ontology/sdk";
export const config = { apiName: "getReschedulableAircraftCount" };
async function countAircraftTakingOffAfter(
  client: Client,
  minimumTimeInMinutes: Double
): Promise<Double> {
  const { $count } = await client(Aircraft)
    .where({ timeUntilNextFlight: { $gt: minimumTimeInMinutes } })
    .aggregate({ $select: { $count: "unordered" } });
  return $count;
}
export default countAircraftTakingOffAfter;
\`\`\`

### 5. 返回对象
\`\`\`typescript
import { Client } from "@osdk/client";
import { Employee } from "@ontology/sdk";
interface EmployeeSummary {
  name: string;
  department: string;
  employeeCount: number;
}
async function getEmployeeSummary(
  client: Client,
  departmentName: string
): Promise<EmployeeSummary> {
  const employees = await client(Employee)
    .where({ department: { $eq: departmentName } })
    .fetchPage();
  return {
    name: departmentName,
    department: departmentName,
    employeeCount: employees.data.length
  };
}
export default getEmployeeSummary;
\`\`\`

### 6. 返回数组
\`\`\`typescript
import { Client } from "@osdk/client";
import { Double } from "@osdk/functions";
import { Employee } from "@ontology/sdk";
async function getHighPerformers(
  client: Client,
  minScore: Double
): Promise<Employee[]> {
  const result = await client(Employee)
    .where({ performanceScore: { $gte: minScore } })
    .fetchPage();
  return result.data;
}
export default getHighPerformers;
\`\`\`

## ⚠️ 最佳实践

### 参数类型
✅ **使用具体类型**
\`\`\`typescript
import { Integer, Double, Long } from "@osdk/functions";
function calculate(count: Integer, price: Double): Double {
  return count * price;
}
\`\`\`
❌ **避免 \`number\`**（无法发布）
\`\`\`typescript
function calculate(count: number, price: number): number {
  return count * price; // ❌ 类型错误
}
\`\`\`

### 错误处理
\`\`\`typescript
async function safeEmployeeFetch(
  client: Client,
  employeeId: Integer
): Promise<Employee | null> {
  try {
    return await client(Employee).fetchOne(employeeId);
  } catch (error) {
    console.error(\\\`Failed to fetch employee \${employeeId}\\\`, error);
    return null;
  }
}
\`\`\`

### 性能注意 - 编辑后搜索陷阱
⚠️ **同一函数中，编辑后立即搜索可能读不到最新数据**
\`\`\`typescript
async function editAndSearch(client: Client): OntologyEdit[] {
  const batch = createEditBatch<OntologyEdit>(client);
  const employee = await client(Employee).fetchOne(1);
  batch.update(employee, { name: "Bob" });
  // ❌ 此搜索可能不包含刚才的编辑
  const count = await client(Employee)
    .where({ name: { $eq: "Bob" } })
    .aggregate({ $select: { $count: "unordered" } })
    .then(response => response.$count);
  return batch.getEdits();
}
\`\`\`
**解决方案**：避免在同一函数中依赖编辑后的搜索结果。

## 常用模式

### 函数结构模板
\`\`\`typescript
import { Client } from "@osdk/client";
import { createEditBatch, Edits, Integer } from "@osdk/functions";
import { MyObjectType } from "@ontology/sdk";
// 1. 定义编辑类型
type OntologyEdit = Edits.Object<MyObjectType>;
// 2. 可选：导出 API 配置
export const config = { apiName: "myFunctionApiName" };
// 3. 定义函数
export default async function myFunction(
  client: Client,
  param1: Integer,
  param2: string
): Promise<OntologyEdit[]> {
  const batch = createEditBatch<OntologyEdit>(client);
  batch.create(MyObjectType, { id: param1, name: param2 });
  return batch.getEdits();
}
\`\`\`

## FAQ
**Q: 为什么要用 \`export default\`？**
A: 每个发布函数文件必须有且仅有一个默认导出
**Q: 多个函数怎么写？**
A: 每个发布函数一个文件，辅助函数放 \`utils/\` 并用 \`export\`
**Q: 如何暴露给外部 API 调用？**
A: 导出 \`config = { apiName: "yourName" }\`

## 资源链接
- [官方文档](https://www.palantir.com/docs/foundry/functions/overview/)
- [类型参考](https://www.palantir.com/docs/foundry/functions/types-reference/)
- [OSDK GitHub](https://github.com/palantir/osdk-ts)
`;

const initialFileTree: FileNode[] = [
  { id: 'readme', name: 'README.md', type: 'file' },
  {
    id: 'src',
    name: 'src',
    type: 'folder',
    children: [{ id: 'index', name: 'index.ts', type: 'file' }]
  }
];

export function FunctionEditor({}: FunctionEditorProps) {
  const { t } = useI18n();
  const router = useRouter();
  const [leftRail, setLeftRail] = useState<LeftRailTab>('files');
  const [bottomTab, setBottomTab] = useState<BottomTab>('functions');
  const [selectedFile, setSelectedFile] = useState('src/index.ts');
  const [importsOpen, setImportsOpen] = useState(false);

  const initialSelectedImports = mockObjectTypes.slice(0, 3).reduce(
    (acc, ot) => {
      acc[ot.apiName] = true;
      return acc;
    },
    {} as Record<string, boolean>
  );

  const [selectedImports, setSelectedImports] = useState<
    Record<string, boolean>
  >(initialSelectedImports);

  const [functionMeta, setFunctionMeta] = useState({
    chineseName: '部门重组函数',
    apiName: 'reorganizeDepartment',
    description: '批量更新部门预算、转移员工、关闭旧工单',
    rid: 'ri.function.main.function.reorganizeDepartment'
  });

  const [showAiAssistant, setShowAiAssistant] = useState(false);
  const editorRef = useRef<MonacoEditorHandle | null>(null);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiGeneratedCode, setAiGeneratedCode] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [fileTree, setFileTree] = useState<FileNode[]>(initialFileTree);
  const [fileContents, setFileContents] = useState<Map<string, string>>(
    new Map([
      ['README.md', initialReadme],
      ['src/index.ts', initialIndexTs]
    ])
  );
  const [savedContents, setSavedContents] = useState<Map<string, string>>(
    new Map([
      ['README.md', initialReadme],
      ['src/index.ts', initialIndexTs]
    ])
  );
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showUnsavedDialog, setShowUnsavedDialog] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<
    (() => void) | null
  >(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    editorRef.current?.dismissInlineAssistant();
  }, [selectedFile]);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const handleToggleImport = (name: string) => {
    setSelectedImports((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleUpdateFunctionMeta = (meta: {
    chineseName: string;
    apiName: string;
    description: string;
    rid: string;
  }) => {
    setFunctionMeta(meta);
  };

  const currentContent = fileContents.get(selectedFile) || '';
  const currentLanguage = selectedFile.endsWith('.md')
    ? 'markdown'
    : 'typescript';

  const handleContentChange = (value: string) => {
    setFileContents((prev) => {
      const next = new Map(prev);
      next.set(selectedFile, value);
      return next;
    });

    const savedContent = savedContents.get(selectedFile) || '';
    const isDirty = value !== savedContent;
    setHasUnsavedChanges(isDirty);
  };

  const handleSaveFile = useCallback(() => {
    const currentContent = fileContents.get(selectedFile);
    if (currentContent !== undefined) {
      setSavedContents((prev) => {
        const next = new Map(prev);
        next.set(selectedFile, currentContent);
        return next;
      });
      setHasUnsavedChanges(false);
    }
  }, [selectedFile, fileContents]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        handleSaveFile();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSaveFile]);

  const getNodePath = (
    nodes: FileNode[],
    id: string,
    currentPath = ''
  ): string => {
    for (const node of nodes) {
      const path = currentPath ? `${currentPath}/${node.name}` : node.name;
      if (node.id === id) return path;
      if (node.children) {
        const found = getNodePath(node.children, id, path);
        if (found) return found;
      }
    }
    return '';
  };

  const isFileDirty = (filePath: string): boolean => {
    const current = fileContents.get(filePath) || '';
    const saved = savedContents.get(filePath) || '';
    return current !== saved;
  };

  const getFileStatus = (nodeId: string): 'modified' | 'untracked' | null => {
    const filePath = getNodePath(fileTree, nodeId);
    if (!filePath) return null;

    const hasContent = fileContents.has(filePath);
    const hasSaved = savedContents.has(filePath);

    if (!hasSaved && hasContent) {
      return 'untracked';
    }

    if (hasContent && hasSaved) {
      const current = fileContents.get(filePath) || '';
      const saved = savedContents.get(filePath) || '';
      if (current !== saved) {
        return 'modified';
      }
    }

    return null;
  };

  const handleAiGenerate = async () => {
    if (!aiPrompt.trim()) return;

    setIsGenerating(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    const generatedCode = `// AI 生成的代码
// 需求: ${aiPrompt}

@Function()
public async generatedFunction(input: string): Promise<string> {
  // TODO: 根据需求实现功能
  console.log("AI 助手生成的代码");
  return "result";
}
`;

    setAiGeneratedCode(generatedCode);
    setIsGenerating(false);
  };

  const handleApplyCode = () => {
    if (!aiGeneratedCode) return;
    const current = fileContents.get(selectedFile) || '';
    const newContent = current + '\n\n' + aiGeneratedCode;
    setFileContents((prev) => {
      const next = new Map(prev);
      next.set(selectedFile, newContent);
      return next;
    });
    const savedContent = savedContents.get(selectedFile) || '';
    setHasUnsavedChanges(newContent !== savedContent);
    setAiGeneratedCode('');
    setAiPrompt('');
  };

  const handleCopyCode = async () => {
    if (!aiGeneratedCode) return;
    await navigator.clipboard.writeText(aiGeneratedCode);
  };

  const handleInlineAssist = () => {
    setShowAiAssistant(false);
    editorRef.current?.openInlineAssistant();
  };

  const handleChatAssist = () => {
    setShowAiAssistant(true);
  };

  const availableFunctions = [
    'calculateCpuUsage',
    'calculateStorageUsage',
    'validateFirewallRule',
    'checkBackendHealth',
    'calculateRequiredCapacity',
    'convertUnit',
    'detectAnomaly',
    'encryptPassword',
    'aggregateMetrics'
  ];

  const handleNavigateAway = (destination: () => void) => {
    if (hasUnsavedChanges) {
      setPendingNavigation(() => destination);
      setShowUnsavedDialog(true);
    } else {
      destination();
    }
  };

  const handleDialogSave = () => {
    handleSaveFile();
    setShowUnsavedDialog(false);
    if (pendingNavigation) {
      pendingNavigation();
      setPendingNavigation(null);
    }
  };

  const handleDialogDontSave = () => {
    setShowUnsavedDialog(false);
    setHasUnsavedChanges(false);
    if (pendingNavigation) {
      pendingNavigation();
      setPendingNavigation(null);
    }
  };

  const handleDialogCancel = () => {
    setShowUnsavedDialog(false);
    setPendingNavigation(null);
  };

  const handleInitializeFileContent = (path: string, content: string) => {
    setFileContents((prev) => {
      const next = new Map(prev);
      if (!next.has(path)) {
        next.set(path, content);
      }
      return next;
    });
  };

  return (
    <>
      <div className='fixed inset-0 z-50 flex bg-white'>
        <div className='flex w-12 flex-col items-center border-r border-slate-200 bg-slate-50 py-2'>
          <button
            type='button'
            onClick={() =>
              handleNavigateAway(() =>
                router.push('/dashboard/ontology/functions')
              )
            }
            className='mb-3 flex h-10 w-10 items-center justify-center rounded text-slate-600 hover:bg-slate-200'
            title={t('Back', '返回')}
          >
            <i className='codicon codicon-arrow-left text-lg'></i>
          </button>

          <button
            type='button'
            onClick={() => setLeftRail('files')}
            className={`mb-1 flex h-10 w-10 items-center justify-center rounded ${
              leftRail === 'files'
                ? 'border-l-2 border-blue-600 bg-slate-200 text-blue-600'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
            title={t('Explorer', '资源管理器')}
          >
            <i className='codicon codicon-files text-lg'></i>
          </button>

          <button
            type='button'
            onClick={() => setLeftRail('imports')}
            className={`mb-1 flex h-10 w-10 items-center justify-center rounded ${
              leftRail === 'imports'
                ? 'border-l-2 border-blue-600 bg-slate-200 text-blue-600'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
            title={t('Search', '搜索')}
          >
            <i className='codicon codicon-search text-lg'></i>
          </button>

          <button
            type='button'
            className='mb-1 flex h-10 w-10 items-center justify-center rounded text-slate-400'
            title={t('Source Control', '源代码管理')}
          >
            <i className='codicon codicon-source-control text-lg'></i>
          </button>

          <button
            type='button'
            className='mb-1 flex h-10 w-10 items-center justify-center rounded text-slate-400'
            title={t('Run and Debug', '运行和调试')}
          >
            <i className='codicon codicon-debug-alt text-lg'></i>
          </button>

          <button
            type='button'
            className='mb-1 flex h-10 w-10 items-center justify-center rounded text-slate-400'
            title={t('Extensions', '扩展')}
          >
            <i className='codicon codicon-extensions text-lg'></i>
          </button>

          <div className='flex-1'></div>

          <button
            type='button'
            className='mb-1 flex h-10 w-10 items-center justify-center rounded text-slate-600 hover:bg-slate-200'
            title={t('Account', '账户')}
          >
            <i className='codicon codicon-account text-lg'></i>
          </button>

          <button
            type='button'
            className='mb-1 flex h-10 w-10 items-center justify-center rounded text-slate-600 hover:bg-slate-200'
            title={t('Manage', '管理')}
          >
            <i className='codicon codicon-settings-gear text-lg'></i>
          </button>
        </div>

        <PanelGroup direction='horizontal' className='flex-1'>
          <Panel defaultSize={15} minSize={12} maxSize={25} collapsible>
            <div className='h-full border-r border-slate-200 bg-white'>
              {leftRail === 'files' && (
                <FilesPanel
                  branch='main'
                  selectedFile={selectedFile}
                  onSelectFile={setSelectedFile}
                  files={fileTree}
                  onFilesChange={setFileTree}
                  getFileStatus={getFileStatus}
                  onInitializeFileContent={handleInitializeFileContent}
                />
              )}
              {leftRail === 'imports' && (
                <ResourceImportsPanel
                  selectedImports={selectedImports}
                  onOpenDialog={() => setImportsOpen(true)}
                  onToggleImport={handleToggleImport}
                  functionMeta={functionMeta}
                  onUpdateFunctionMeta={handleUpdateFunctionMeta}
                />
              )}
            </div>
          </Panel>

          <PanelResizeHandle className='w-1 bg-slate-200 transition-colors hover:bg-blue-500' />

          <Panel minSize={40}>
            <PanelGroup direction='vertical'>
              <Panel defaultSize={70} minSize={30}>
                <div className='flex h-full flex-col'>
                  <header className='flex h-10 items-center justify-between border-b border-slate-200 bg-white px-4'>
                    <div className='flex items-center gap-2 text-sm text-slate-700'>
                      <span className='font-medium'>{selectedFile}</span>
                      {isFileDirty(selectedFile) && (
                        <div
                          className='h-2 w-2 rounded-full bg-blue-600'
                          title='未保存的更改'
                        />
                      )}
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant='ghost' size='sm' className='gap-2'>
                          <Sparkles className='size-4' />
                          {t('AI', 'AI')}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align='end'>
                        <DropdownMenuItem onClick={handleInlineAssist}>
                          <PencilLine />
                          {t('Inline edit', '内联编辑')}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleChatAssist}>
                          <MessageSquare />
                          {t('Chat panel', '侧边对话')}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </header>

                  <div className='flex min-h-0 flex-1'>
                    <div
                      className={`min-w-0 ${showAiAssistant ? 'flex-1' : 'w-full'}`}
                    >
                      <MonacoEditor
                        ref={editorRef}
                        value={currentContent}
                        onChange={handleContentChange}
                        language={currentLanguage}
                      />
                    </div>

                    {showAiAssistant && (
                      <div className='w-96 border-l border-slate-200 bg-white'>
                        <div className='flex items-center justify-between border-b border-slate-200 px-4 py-3'>
                          <div className='flex items-center gap-2'>
                            <Sparkles className='size-5' />
                            <span className='text-sm font-semibold text-slate-900'>
                              {t('AI Assistant', 'AI 助手')}
                            </span>
                          </div>
                          <button
                            onClick={() => setShowAiAssistant(false)}
                            className='rounded p-1 hover:bg-slate-100'
                          >
                            <X className='h-4 w-4' />
                          </button>
                        </div>

                        <div className='flex h-[calc(100%-57px)] flex-col p-4'>
                          <div className='mb-4'>
                            <label className='mb-2 block text-sm font-medium text-slate-700'>
                              {t('Describe what you need', '描述你的需求')}
                            </label>
                            <textarea
                              value={aiPrompt}
                              onChange={(e) => setAiPrompt(e.target.value)}
                              placeholder={t(
                                'e.g., Create a function to calculate average...',
                                '例如：创建一个计算平均值的函数...'
                              )}
                              className='h-24 w-full rounded-md border border-slate-300 bg-white p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                            />
                            <Button
                              onClick={handleAiGenerate}
                              disabled={!aiPrompt.trim() || isGenerating}
                              className='mt-2 w-full'
                              size='sm'
                            >
                              {isGenerating ? (
                                <>
                                  <div className='mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent' />
                                  {t('Generating...', '生成中...')}
                                </>
                              ) : (
                                <>
                                  <Sparkles className='mr-2 size-4' />
                                  {t('Generate Code', '生成代码')}
                                </>
                              )}
                            </Button>
                          </div>

                          {aiGeneratedCode && (
                            <div className='flex flex-1 flex-col'>
                              <div className='mb-2 flex items-center justify-between'>
                                <span className='text-sm font-medium text-slate-700'>
                                  {t('Generated Code', '生成的代码')}
                                </span>
                                <div className='flex gap-1'>
                                  <button
                                    onClick={handleCopyCode}
                                    className='rounded p-1.5 text-slate-600 hover:bg-slate-100'
                                    title={t('Copy', '复制')}
                                  >
                                    <Clipboard className='h-4 w-4' />
                                  </button>
                                  <button
                                    onClick={handleApplyCode}
                                    className='rounded p-1.5 text-green-600 hover:bg-green-50'
                                    title={t('Apply to editor', '应用到编辑器')}
                                  >
                                    <Check className='h-4 w-4' />
                                  </button>
                                </div>
                              </div>
                              <pre className='flex-1 overflow-auto rounded-md border border-slate-200 bg-slate-50 p-3 text-xs'>
                                <code>{aiGeneratedCode}</code>
                              </pre>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Panel>

              <PanelResizeHandle className='h-1 bg-slate-200 transition-colors hover:bg-blue-500' />

              <Panel defaultSize={15} minSize={8} maxSize={60} collapsible>
                <div className='h-full border-t border-slate-200 bg-white'>
                  <div className='flex items-center justify-between border-b border-slate-200 px-3 py-2'>
                    <div className='flex items-center gap-2'>
                      {(
                        [
                          ['functions', t('Functions', '函数')],
                          ['problems', t('Problems', '问题')],
                          ['output', t('Output', '输出')]
                        ] as const
                      ).map(([id, label]) => (
                        <button
                          key={id}
                          onClick={() => setBottomTab(id as BottomTab)}
                          className={`rounded-md px-3 py-1 text-xs font-semibold ${
                            bottomTab === id
                              ? 'bg-blue-50 text-blue-700'
                              : 'text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {bottomTab === 'functions' && (
                    <FunctionsPanel availableFunctions={availableFunctions} />
                  )}
                  {bottomTab === 'problems' && (
                    <div className='px-4 py-3 text-xs text-slate-500'>
                      {t('No problems detected', '未检测到问题')}
                    </div>
                  )}
                  {bottomTab === 'output' && (
                    <div className='px-4 py-3 text-xs text-slate-500'>
                      {t('No output', '无输出')}
                    </div>
                  )}
                </div>
              </Panel>
            </PanelGroup>
          </Panel>
        </PanelGroup>
      </div>

      <ResourceImportDialog
        open={importsOpen}
        onClose={() => setImportsOpen(false)}
        selectedImports={selectedImports}
        onToggleImport={handleToggleImport}
      />

      <UnsavedChangesDialog
        open={showUnsavedDialog}
        onSave={handleDialogSave}
        onDontSave={handleDialogDontSave}
        onCancel={handleDialogCancel}
      />
    </>
  );
}
