## Change: 前端结构分层重构 + 浅色企业主题统一

## Why
- 当前 Next.js App Router 页面（尤其 `src/app/app/ontology-manager/page.tsx`）体量过大，耦合 mock 数据、类型、状态与 UI，后续迭代成本高。
- UI 颜色与交互样式存在局部“偏深色”的元素（如 `bg-slate-900`），与“企业级浅色控制台”诉求不一致。

## What Changes
- 代码结构：引入功能域分层（`src/features/<feature>/{lib,ui}`），将页面级逻辑与展示拆分为可复用模块。
- Ontology Manager：把超大页面拆分为 `lib`（types/mock/state helpers）与 `ui`（page component + 子组件）。
- 主题：统一浅色企业风格（浅背景、清晰边界、品牌色用于强调），移除主要交互区域的深色底。

## Impact
- 主要影响代码组织与样式呈现；路由与功能行为保持不变。
- Affected specs:
  - `frontend-app-shell`：补充默认浅色企业主题要求。
