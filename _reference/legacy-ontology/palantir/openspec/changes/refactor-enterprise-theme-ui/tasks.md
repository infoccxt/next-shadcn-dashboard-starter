## 1. 结构分层
- [ ] 1.1 新增 `src/features` 并按 `lib/ui` 分层落地一个 feature
- [ ] 1.2 将 `src/app/app/ontology-manager/page.tsx` 拆分到 `src/features/ontology-manager/**`
- [ ] 1.3 `src/app/app/ontology-manager/page.tsx` 收敛为薄壳（render feature page）

## 2. 主题统一（浅色企业风格）
- [ ] 2.1 清理主要交互组件中的深色底（如 `bg-slate-900`），改为品牌色/浅底高对比
- [ ] 2.2 确保导航、tabs、badge 的状态色一致（默认/hover/active/disabled）

## 3. 校验
- [ ] 3.1 `npm run lint`
- [ ] 3.2 `npm run build`
