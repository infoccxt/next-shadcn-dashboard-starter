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
