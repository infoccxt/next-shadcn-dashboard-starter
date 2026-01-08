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
