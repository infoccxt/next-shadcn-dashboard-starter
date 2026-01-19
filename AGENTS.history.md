# AGENTS.history.md

Append-only history for `AGENTS.md`.

---

## 2026-01-08T12:42:06Z — freeze v0.1

- tag: `template-v0.1`
- commit: *(resolved by tag; run `git rev-parse template-v0.1`)*
- note: freeze v0.1

### BEFORE (previous AGENTS.md)

```md
# AGENTS.md — HARD RULES (Enterprise Demo Project)

## Purpose
This project is a demo-oriented enterprise web application.
Agents MUST follow these rules strictly.
Violations are NOT acceptable.

────────────────────────────────────────

## 1. File & Architecture Rules (MANDATORY)

### 1.1 UI Atomic Layer (READ-ONLY)
DO NOT edit anything under:
src/components/ui/**

(shadcn/ui atoms are read-only)

Business pages and components MUST NOT import from:
@/components/ui/*

They MUST import UI ONLY from:
@/components/shared/*

────────────────────────────────────────

### 1.2 Shared Layer Rules (STRICT)

src/components/shared/** is ONLY for:

- AppButton
- AppInput
- AppDialog
- AppTable
- PageHeader
- EmptyState
- ConfirmDialog
- Pure, domain-agnostic UI wrappers

Rules:
- NO business semantics
- NO domain concepts
- NO ontology / config / workflow logic
- NO page-specific behavior
- NO data fetching
- NO state coupled to business logic

Business-specific components MUST NOT be placed in:
src/components/shared/**

Business components MUST live in ONE of:
- src/app/**/_components/**
- src/features/**

────────────────────────────────────────

## 2. Routing Rules (MANDATORY)

All new enterprise pages MUST be created under:
src/app/(main)/dashboard/**

DO NOT:
- Create new route groups
- Create new layouts
- Modify routing structure

Unless explicitly requested by the user.

────────────────────────────────────────

## 3. Navigation Rules (MANDATORY)

- 一级导航结构是固定的，只允许：
  - 开发分类
  - 归档分类

- 禁止新增一级导航

- 开发分类规则：
  - 必须是扁平结构（flat）
  - 禁止折叠（NO collapsible / accordion / arrow）
  - 每一项必须是直接可点击的业务入口

- 如果存在子模块：
  - 在对应模块目录下创建子文件夹
  - 不通过导航折叠体现层级

- 归档分类规则：
  - 仅用于示例 / 历史 / 模板页面
  - 允许折叠（如 Dashboard）
  - 不允许新增真实业务页面

────────────────────────────────────────

## 4. Directory Structure Rules (MANDATORY)

- 一个导航入口 = 一个页面目录
- 页面目录必须存在于：
  src/app/(main)/dashboard/

- 子模块规则：
  - 只有当模块下存在多个页面时，才创建子文件夹
  - 子模块全部放在父模块目录下

Correct example:
src/app/(main)/dashboard/ontology/
- page.tsx
- object-types/page.tsx
- attributes/page.tsx
- link-types/page.tsx
- action-types/page.tsx
- functions/page.tsx

Incorrect example:
src/app/(main)/
- ontology/
- object-types/
- attributes/

────────────────────────────────────────

## 5. Styling Rules (MANDATORY)

Tailwind arbitrary values are FORBIDDEN:
- NO w-[...]
- NO h-[...]
- NO left-[...]
- NO rounded-[...]
- NO bg-[...]

Hardcoded colors are FORBIDDEN:
- NO hex colors (#RRGGBB)
- NO palette classes (bg-blue-*, text-gray-*, etc.)

All colors, radii, spacing tokens MUST be defined in:
src/app/globals.css

Rules:
- CSS variables ONLY
- Pages and business components may ONLY consume:
  - semantic classes
  - CSS variables
- NO pixel-perfect Figma values in JSX

────────────────────────────────────────

## 6. Data Rules (MANDATORY)

ALL mock data MUST live in:
src/mocks/demo.ts

Mock APIs MUST support:
- normal
- empty
- error

DO NOT:
- Scatter mock data across files
- Inline mock data in components

────────────────────────────────────────

## 7. Quality Gate (MANDATORY)

Before finishing ANY task, the agent MUST ensure:

npm run lint passes with 0 errors

If lint fails:
- Fix it yourself
- DO NOT ask the user to debug

Warnings are acceptable unless they block execution.

────────────────────────────────────────

## 8. Absolute Prohibitions

DO NOT:
- Move business logic into shared
- Bypass shared wrappers to use ui directly
- Introduce new conventions without approval
- Modify architecture implicitly
- Ask multiple clarification questions (MAX ONE)

────────────────────────────────────────

## Final Rule

If any rule conflicts with the task:
STOP.
Ask ONE question.
Do NOT proceed blindly.
```

---

## 2026-01-16T00:10:00Z — Sidebar business item: Ontology (clickable)

- Updated by: User request
- Reason: Business section should link to Ontology instead of showing Coming Soon.

### BEFORE (previous AGENTS.md)

```md
# AGENTS.md — TEMPLATE HARD RULES (v0.1.2)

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
- `PageHeader`

Do NOT build custom page headers per-page.

────────────────────────────────────────

## 3) 路由与导航（模板结构固定）

### 3.1 路由结构
Do NOT introduce new route groups / layouts.
Keep using the existing `dashboard` routing structure.

### 3.2 Sidebar 一级分区固定
Sidebar MUST have exactly 2 sections:

1) **业务**
- ONLY one disabled item: **敬请期待**
- NO submenus
- NO collapsible tree

2) **模板**（贴底）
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
  return mockObjectTypes.map(ot => ({
    objectTypeId: ot.id,  // Reference by ID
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
export const baseIds = { /* ... */ };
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
export function getObjectTypes(): {
  items: ObjectType[];
  total: number;
} | { error: string } {
  // ...
}
```

**Consistent naming:**
```typescript
// Pattern: get{EntityName}(s)
getObjectTypes()   // List
getObjectType()    // Single item
createObjectType() // Create
updateObjectType() // Update
deleteObjectType() // Delete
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
```

### AFTER (new AGENTS.md)

```md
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
- `PageHeader`

Do NOT build custom page headers per-page.

────────────────────────────────────────

## 3) 路由与导航（模板结构固定）

### 3.1 路由结构
Do NOT introduce new route groups / layouts.
Keep using the existing `dashboard` routing structure.

### 3.2 Sidebar 一级分区固定
Sidebar MUST have exactly 2 sections:

1) **业务**
- ONLY one item: **本体** (route: `/dashboard/ontology/object-types`)
- NO submenus
- NO collapsible tree

2) **模板**（贴底）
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
  return mockObjectTypes.map(ot => ({
    objectTypeId: ot.id,  // Reference by ID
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
export const baseIds = { /* ... */ };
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
export function getObjectTypes(): {
  items: ObjectType[];
  total: number;
} | { error: string } {
  // ...
}
```

**Consistent naming:**
```typescript
// Pattern: get{EntityName}(s)
getObjectTypes()   // List
getObjectType()    // Single item
createObjectType() // Create
updateObjectType() // Update
deleteObjectType() // Delete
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
```


---

## 2026-01-16T00:00:00Z — Update mock rules to support modular mocks

- Updated by: User request
- Reason: Allow module-based mock organization while keeping consistent API scenarios.

### BEFORE (previous AGENTS.md)

```md
# AGENTS.md — TEMPLATE HARD RULES (v0.1)

This repository is a **v0.1 template**.
Agents MUST follow these rules strictly. Violations are NOT acceptable.

────────────────────────────────────────

## 1) 禁止修改（READ-ONLY）

### 1.1 UI 原子层（绝对禁止改动）
DO NOT edit anything under:
`src/components/ui/**`

────────────────────────────────────────

## 2) 目录与架构（模板约束）

### 2.1 shared 层只允许“无业务语义”的壳/包装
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
- `PageHeader`

Do NOT build custom page headers per-page.

────────────────────────────────────────

## 3) 路由与导航（模板结构固定）

### 3.1 路由结构
Do NOT introduce new route groups / layouts.
Keep using the existing `dashboard` routing structure.

### 3.2 Sidebar 一级分区固定
Sidebar MUST have exactly 2 sections:

1) **业务**
- ONLY one disabled item: **敬请期待**
- NO submenus
- NO collapsible tree

2) **模板**（贴底）
- ONLY: Overview, Product

Do NOT add other template entries without explicit request.

────────────────────────────────────────

## 4) 数据（Mock 统一入口）

ALL mock data MUST live in:
`src/mocks/demo.ts`

Mock APIs MUST support:
- normal
- empty
- error

DO NOT scatter mock data across files.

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
```

### AFTER (new AGENTS.md)

```md
# AGENTS.md — TEMPLATE HARD RULES (v0.1.2)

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
- `PageHeader`

Do NOT build custom page headers per-page.

────────────────────────────────────────

## 3) 路由与导航（模板结构固定）

### 3.1 路由结构
Do NOT introduce new route groups / layouts.
Keep using the existing `dashboard` routing structure.

### 3.2 Sidebar 一级分区固定
Sidebar MUST have exactly 2 sections:

1) **业务**
- ONLY one disabled item: **敬请期待**
- NO submenus
- NO collapsible tree

2) **模板**（贴底）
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
  return mockObjectTypes.map(ot => ({
    objectTypeId: ot.id,  // Reference by ID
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
export const baseIds = { /* ... */ };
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
```
### AFTER (v0.1 AGENTS.md)

```md
# AGENTS.md — TEMPLATE HARD RULES (v0.1)

This repository is a **v0.1 template**.
Agents MUST follow these rules strictly. Violations are NOT acceptable.

────────────────────────────────────────

## 1) 禁止修改（READ-ONLY）

### 1.1 UI 原子层（绝对禁止改动）
DO NOT edit anything under:
`src/components/ui/**`

────────────────────────────────────────

## 2) 目录与架构（模板约束）

### 2.1 shared 层只允许“无业务语义”的壳/包装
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
- `PageHeader`

Do NOT build custom page headers per-page.

────────────────────────────────────────

## 3) 路由与导航（模板结构固定）

### 3.1 路由结构
Do NOT introduce new route groups / layouts.
Keep using the existing `dashboard` routing structure.

### 3.2 Sidebar 一级分区固定
Sidebar MUST have exactly 2 sections:

1) **业务**
- ONLY one disabled item: **敬请期待**
- NO submenus
- NO collapsible tree

2) **模板**（贴底）
- ONLY: Overview, Product

Do NOT add other template entries without explicit request.

────────────────────────────────────────

## 4) 数据（Mock 统一入口）

ALL mock data MUST live in:
`src/mocks/demo.ts`

Mock APIs MUST support:
- normal
- empty
- error

DO NOT scatter mock data across files.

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
```

---

## 2026-01-16T02:45:00Z — Detailed Mock Data Organization Rules

- Updated by: AI Assistant  
- Requested by: User
- Reason: Establish clear rules for one-mock-per-page and data reference patterns

### BEFORE (Section 4 - Previous update)

```md
## 4) 数据（Mock 模块化组织）

Mock data MUST live in:
`src/mocks/**`

Recommended structure:
- Option 1: Flat (demo.ts + demo-ontology.ts)
- Option 2: Directory-based (ontology/, product/)

Rules:
- Group by business module
- Export typed functions
- Support normal/empty/error states
- Avoid circular dependencies
```

### AFTER (Section 4 - Enhanced with detailed rules)

```md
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
  // ...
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
  return mockObjectTypes.map(ot => ({
    objectTypeId: ot.id,  // Reference by ID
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
export const baseIds = { /* ... */ };

// Both demo-a.ts and demo-b.ts import from shared/base-data.ts
```

### 4.4 Mock API 函数规范

**All mock functions MUST:**

1. **Support 3 states:**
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

2. **Return typed data:**
```typescript
// ✅ CORRECT: Explicit return type
export function getObjectTypes(): {
  items: ObjectType[];
  total: number;
} | { error: string } {
  // ...
}
```

3. **Use consistent naming:**
```typescript
// Naming pattern: get{EntityName}(s)
getObjectTypes()   // List
getObjectType()    // Single item
createObjectType() // Create
updateObjectType() // Update
deleteObjectType() // Delete
```

### 4.5 数据一致性规则

**Rule: IDs must be unique and consistent**

```typescript
// ✅ CORRECT: Use consistent ID format
const OBJECT_TYPE_IDS = {
  EMPLOYEE: 'ot-001',
  DEPARTMENT: 'ot-002'
} as const;

// Reference these IDs across mock files
export const mockProperties = [
  { id: 'prop-001', objectTypeId: OBJECT_TYPE_IDS.EMPLOYEE },
  // ...
];
```

### 4.6 禁止事项

❌ DO NOT:
- Inline mock data in components
- Duplicate data across mock files  
- Create circular dependencies
- Use random/dynamic IDs (must be deterministic)
- Mix Chinese and English in data (use i18n keys instead)
```


---

## 2026-01-17T19:52:44Z — Update business navigation items

- Updated by: User request
- Reason: Business section now includes 首页、 本体、 数据连接 in fixed order.

### BEFORE (previous AGENTS.md)

```md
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
- `PageHeader`

Do NOT build custom page headers per-page.

────────────────────────────────────────

## 3) 路由与导航（模板结构固定）

### 3.1 路由结构
Do NOT introduce new route groups / layouts.
Keep using the existing `dashboard` routing structure.

### 3.2 Sidebar 一级分区固定
Sidebar MUST have exactly 2 sections:

1) **业务**
- ONLY one item: **本体** (route: `/dashboard/ontology/object-types`)
- NO submenus
- NO collapsible tree

2) **模板**（贴底）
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
  return mockObjectTypes.map(ot => ({
    objectTypeId: ot.id,  // Reference by ID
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
export const baseIds = { /* ... */ };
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
export function getObjectTypes(): {
  items: ObjectType[];
  total: number;
} | { error: string } {
  // ...
}
```

**Consistent naming:**
```typescript
// Pattern: get{EntityName}(s)
getObjectTypes()   // List
getObjectType()    // Single item
createObjectType() // Create
updateObjectType() // Update
deleteObjectType() // Delete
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

```

### AFTER (new AGENTS.md)

```md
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
- `PageHeader`

Do NOT build custom page headers per-page.

────────────────────────────────────────

## 3) 路由与导航（模板结构固定）

### 3.1 路由结构
Do NOT introduce new route groups / layouts.
Keep using the existing `dashboard` routing structure.

### 3.2 Sidebar 一级分区固定
Sidebar MUST have exactly 2 sections:

1) **业务**
- ONLY three items (order fixed):
  - **首页** (route: `/dashboard/overview`)
  - **本体** (route: `/dashboard/ontology/object-types`)
  - **数据连接** (route: `/dashboard/home`)
- NO submenus
- NO collapsible tree

2) **模板**（贴底）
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
  return mockObjectTypes.map(ot => ({
    objectTypeId: ot.id,  // Reference by ID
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
export const baseIds = { /* ... */ };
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
export function getObjectTypes(): {
  items: ObjectType[];
  total: number;
} | { error: string } {
  // ...
}
```

**Consistent naming:**
```typescript
// Pattern: get{EntityName}(s)
getObjectTypes()   // List
getObjectType()    // Single item
createObjectType() // Create
updateObjectType() // Update
deleteObjectType() // Delete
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

```

---

## 2026-01-19T00:00:00Z — Remove mandatory PageHeader requirement

- Updated by: User request
- Reason: User prefers pages without title/description headers for cleaner UI

### BEFORE (Section 2.2 - Previous requirement)

```md
### 2.2 新页面必须统一壳
All new pages MUST use:
- `PageContainer`
- `PageHeader`

Do NOT build custom page headers per-page.
```

### AFTER (Section 2.2 - Updated requirement)

```md
### 2.2 新页面必须统一壳
All new pages MUST use:
- `PageContainer`
- PageHeader is OPTIONAL (can be omitted for cleaner UI)

Do NOT build custom page headers per-page.
```


## 2026-01-18 - Header Design Refinement
- Removed `border-b` from `src/components/layout/header.tsx` to create a cleaner, more integrated dashboard aesthetic.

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

## 2026-01-18 Update
- Fixed RID overflow in OntologySwitcher by truncating RIDs and adding tooltips.
