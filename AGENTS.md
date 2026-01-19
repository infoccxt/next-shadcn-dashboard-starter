# AGENTS.md — TEMPLATE HARD RULES (v0.1.3)

This repository is a **v0.1 template**.
Agents MUST follow these rules strictly. Violations are NOT acceptable.

────────────────────────────────────────

## 1) 禁止修改（READ-ONLY）

### 1.1 UI 原子层（绝对禁止改动）

DO NOT edit anything under:
`src/components/ui/**`

────────────────────────────────────────

## 2) 目录与架构（模板约束）

### 2.1 shared 层只允许"无业务语义"的壳/包装

`src/components/shared/**` ONLY for:

- PageContainer / PageHeader
- AppButton / AppInput / AppTable / AppDialog（如项目存在）
- EmptyState / ConfirmDialog
- Pure, domain-agnostic UI wrappers

Hard rules:

- NO business semantics
- NO domain-specific naming
- NO workflow/ontology/config logic
- NO data fetching
- NO page-specific behavior

Business components MUST live in:

- `src/app/**/_components/**` or `src/features/**`

### 2.2 新页面必须统一壳

All new pages MUST use:

- `PageContainer`
- PageHeader is OPTIONAL (can be omitted for cleaner UI)

Do NOT build custom page headers per-page.

────────────────────────────────────────

## 3) 路由与导航（模板结构固定）

### 3.1 路由结构

Do NOT introduce new route groups / layouts.
Keep using the existing `dashboard` routing structure.

### 3.2 Sidebar 一级分区固定

Sidebar MUST have exactly 2 sections:

1. **业务**

- ONLY three items (order fixed):
  - **首页** (route: `/dashboard/overview`)
  - **本体** (route: `/dashboard/ontology/object-types`)
  - **数据连接** (route: `/dashboard/home`)
- NO submenus
- NO collapsible tree

2. **模板**（贴底）

- ONLY: Overview, Product

Do NOT add other template entries without explicit request.

────────────────────────────────────────

## 4) 数据（Mock 组织规范）

### 4.1 文件组织原则

**一个主页面 = 一个 Mock 文件**

Mock data MUST live in:
`src/mocks/**`

Naming convention:

- `demo-{module}.ts` - Main module data (e.g., `demo-ontology.ts`, `demo-billing.ts`)
- `demo.ts` - Template data (Product, Overview)

### 4.2 文件结构

**Flat structure (recommended for most projects):**

```
src/mocks/
├── demo.ts                  # Template: Product, Overview
├── demo-ontology.ts         # Ontology module
├── demo-billing.ts          # Billing module
└── demo-analytics.ts        # Analytics module
```

**Directory structure (for complex modules with many entities):**

```
src/mocks/
├── demo.ts
├── ontology/
│   ├── index.ts            # Re-export all
│   ├── object-types.ts
│   ├── properties.ts
│   └── link-types.ts
└── billing/
    ├── index.ts
    └── invoices.ts
```

### 4.3 数据引用规范

**Rule 1: 共享类型定义**

```typescript
// ✅ CORRECT: Define shared types once
// src/types/ontology.ts
export interface ObjectType {
  id: string;
  name: string;
}

// src/mocks/demo-ontology.ts
import type { ObjectType } from '@/types/ontology';
```

**Rule 2: 跨文件数据引用**

```typescript
// ✅ CORRECT: Import related data, avoid duplication
// src/mocks/demo-properties.ts
import { mockObjectTypes } from './demo-ontology';

export function getProperties() {
  return mockObjectTypes.map((ot) => ({
    objectTypeId: ot.id, // Reference by ID
    objectTypeName: ot.name
  }));
}
```

**Rule 3: 避免循环依赖**

```typescript
// ❌ WRONG: Circular dependency
// demo-a.ts imports from demo-b.ts
// demo-b.ts imports from demo-a.ts

// ✅ CORRECT: Extract shared data to separate file
// src/mocks/shared/base-data.ts
export const baseIds = {
  /* ... */
};
```

### 4.4 Mock API 函数规范

**All mock functions MUST support 3 states:**

```typescript
export function getObjectTypes(
  scenario: 'normal' | 'empty' | 'error' = 'normal'
) {
  if (scenario === 'error') {
    return { error: 'Failed to load' };
  }
  if (scenario === 'empty') {
    return { items: [], total: 0 };
  }
  return { items: mockData, total: mockData.length };
}
```

**Use typed returns:**

```typescript
export function getObjectTypes():
  | {
      items: ObjectType[];
      total: number;
    }
  | { error: string } {
  // ...
}
```

**Consistent naming:**

```typescript
// Pattern: get{EntityName}(s)
getObjectTypes(); // List
getObjectType(); // Single item
createObjectType(); // Create
updateObjectType(); // Update
deleteObjectType(); // Delete
```

### 4.5 数据一致性

**IDs must be unique and deterministic:**

```typescript
// ✅ CORRECT: Consistent ID format
const OBJECT_TYPE_IDS = {
  EMPLOYEE: 'ot-001',
  DEPARTMENT: 'ot-002'
} as const;

// Reference across files
export const mockProperties = [
  { id: 'prop-001', objectTypeId: OBJECT_TYPE_IDS.EMPLOYEE }
];
```

### 4.6 禁止事项

❌ DO NOT:

- Inline mock data in components
- Duplicate data across mock files
- Create circular dependencies
- Use random/dynamic IDs (must be deterministic)
- Mix Chinese and English in data (use i18n keys)

────────────────────────────────────────

## 5) 样式（强约束）

### 5.1 Tailwind arbitrary values FORBIDDEN

NO:

- `w-[...]`, `h-[...]`, `top-[...]`, `left-[...]`, `right-[...]`
- `rounded-[...]`
- `bg-[...]`

### 5.2 Hardcoded colors FORBIDDEN

NO:

- Hex colors (`#RRGGBB`)
- Palette classes (`bg-blue-*`, `text-gray-*`, ...)

All colors/radius/spacing tokens MUST be defined via CSS variables in:
`src/app/globals.css`

────────────────────────────────────────

## 6) 质量门禁（必须执行）

Before finishing ANY task, the agent MUST run and ensure both pass:

- `npm run lint`
- `npm run build`

If any fails: fix it in the same task. Do NOT ask the user to debug.

────────────────────────────────────────

## 7) AGENTS.md 留痕（强制）

Any future change to `AGENTS.md` MUST append **both**:

- the previous content
- the new content

into `AGENTS.history.md` (append-only). NEVER overwrite history.
