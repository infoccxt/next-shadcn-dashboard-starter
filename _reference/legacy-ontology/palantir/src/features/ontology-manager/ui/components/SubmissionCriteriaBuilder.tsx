'use client';

import { useState } from 'react';
import { TrashIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import type { ActionTypeFormField } from '@/features/ontology-manager/lib/action-type-rules';
import { groupRows } from '@/features/ontology-manager/lib/mock-data';
import {
  readActionTypeSubmissionCriteria,
  writeActionTypeSubmissionCriteria,
  type CriteriaCondition,
  type CriteriaConditionOperator,
  type CriteriaExpr,
  type CriteriaGroup,
  type CriteriaLeftValue,
  type CriteriaLogicalOperator,
  type CriteriaRightValue,
  type SubmissionCriteriaConfig
} from '@/features/ontology-manager/lib/action-type-submission-criteria';
import { ConditionEditorModal } from './ConditionEditorModal';

type Props = {
  actionId: string;
  parameters: ActionTypeFormField[];
};

type ActionParameter = ActionTypeFormField;

type ConditionEditorContext = {
  groupId: string;
  condition?: CriteriaCondition; // 如果提供了表示编辑已有条件
} | null;

type LogicalOperatorEditorContext = {
  groupId: string;
} | null;

const newId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto)
    return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
};

// Helper functions
const labelForOperator = (op: CriteriaConditionOperator): string => {
  const labels: Record<CriteriaConditionOperator, string> = {
    is: '等于',
    'is-not': '不等于',
    matches: '匹配',
    lt: '小于',
    lte: '小于或等于',
    gt: '大于',
    gte: '大于或等于',
    includes: '包含',
    'includes-any': '包含任意',
    'each-is': '每个都等于',
    'each-is-not': '每个都不等于',
    'is-included-in': '属于',
    'is-empty': '为空',
    'is-not-empty': '不为空'
  };
  return labels[op] ?? op;
};

const labelForLogicalOperator = (op: CriteriaLogicalOperator): string => {
  if (op === 'all') return '全部';
  if (op === 'any') return '任一';
  if (op === 'none') return '无';
  return op;
};

const formatLeftValue = (
  left: CriteriaLeftValue,
  parameterById: Map<string, ActionParameter>
): string => {
  if (left.kind === 'current-user-id') return '当前用户ID';
  if (left.kind === 'current-user-group-ids') return '当前用户组';
  if (left.kind === 'multipass-attribute')
    return `用户属性：${left.attribute || '未设置'}`;
  if (left.kind === 'parameter') {
    const param = parameterById.get(left.parameterId);
    if (!param) return '未知参数';
    return `${param.objectTypeName} › ${param.label}`;
  }
  return '?';
};

const formatRightValue = (
  right: CriteriaRightValue,
  left: CriteriaLeftValue,
  parameterById: Map<string, ActionParameter>
): string => {
  if (right.mode === 'none') return '';

  if (right.mode === 'parameter') {
    const param = parameterById.get(right.parameterId);
    if (!param) return '未知参数';
    return `${param.objectTypeName} › ${param.label}`;
  }

  // specific
  const val = right.value;
  if (val.kind === 'string') {
    if (left.kind === 'current-user-group-ids') {
      const group = groupRows.find((g) => g.id === val.value);
      return group ? group.name : val.value;
    }
    return val.value;
  }
  if (val.kind === 'number') return String(val.value);
  if (val.kind === 'date') return val.value || '（空日期）';
  if (val.kind === 'boolean') return val.value ? '是' : '否';
  if (val.kind === 'string_list') return val.value.join('、');
  return '?';
};

export function SubmissionCriteriaBuilder({ actionId, parameters }: Props) {
  const [config, setConfig] = useState<SubmissionCriteriaConfig>(() =>
    readActionTypeSubmissionCriteria(actionId)
  );
  const [conditionEditorContext, setConditionEditorContext] =
    useState<ConditionEditorContext>(null);
  const [logicalOperatorEditorContext, setLogicalOperatorEditorContext] =
    useState<LogicalOperatorEditorContext>(null);

  const parameterById = new Map(parameters.map((p) => [p.id, p] as const));

  // 保存配置
  const saveConfig = (newConfig: SubmissionCriteriaConfig) => {
    setConfig(newConfig);
    writeActionTypeSubmissionCriteria(actionId, newConfig);
  };

  // 添加到根级
  const addRootChild = (child: CriteriaExpr) => {
    saveConfig({
      ...config,
      children: [...config.children, child]
    });
  };

  // 更新根级子项
  const updateRootChild = (
    nodeId: string,
    updater: (node: CriteriaExpr) => CriteriaExpr
  ) => {
    const updateExpr = (expr: CriteriaExpr): CriteriaExpr => {
      if (expr.id === nodeId) return updater(expr);
      if (expr.type === 'group') {
        return { ...expr, children: expr.children.map(updateExpr) };
      }
      return expr;
    };

    saveConfig({
      ...config,
      children: config.children.map(updateExpr)
    });
  };

  // 删除子项
  const removeChild = (nodeId: string) => {
    const removeExpr = (expr: CriteriaExpr): CriteriaExpr | null => {
      if (expr.id === nodeId) return null;
      if (expr.type === 'group') {
        const nextChildren = expr.children
          .map(removeExpr)
          .filter((v): v is CriteriaExpr => Boolean(v));
        return { ...expr, children: nextChildren };
      }
      return expr;
    };

    saveConfig({
      ...config,
      children: config.children
        .map(removeExpr)
        .filter((v): v is CriteriaExpr => Boolean(v))
    });
  };

  // 添加到组
  const appendChildToGroup = (groupId: string, child: CriteriaExpr) => {
    updateRootChild(groupId, (node) => {
      if (node.type !== 'group') return node;
      return { ...node, children: [...node.children, child] };
    });
  };

  // 处理条件保存
  const handleConditionSave = (condition: CriteriaCondition) => {
    if (!conditionEditorContext) return;

    if (conditionEditorContext.condition) {
      // 编辑现有条件
      updateRootChild(condition.id, () => condition);
    } else {
      // 添加新条件
      if (conditionEditorContext.groupId === 'root') {
        addRootChild(condition);
      } else {
        appendChildToGroup(conditionEditorContext.groupId, condition);
      }
    }

    setConditionEditorContext(null);
  };

  // 处理逻辑运算符保存
  const handleLogicalOperatorSave = (operator: CriteriaLogicalOperator) => {
    if (!logicalOperatorEditorContext) return;

    const group: CriteriaGroup = {
      id: newId(),
      type: 'group',
      operator,
      children: []
    };

    if (logicalOperatorEditorContext.groupId === 'root') {
      addRootChild(group);
    } else {
      appendChildToGroup(logicalOperatorEditorContext.groupId, group);
    }

    setLogicalOperatorEditorContext(null);
  };

  // 条件显示组件（只读，可点击编辑）
  const ConditionDisplay = ({
    condition,
    allowRemove,
    depth = 0,
    isLast = false
  }: {
    condition: CriteriaCondition;
    allowRemove: boolean;
    depth?: number;
    isLast?: boolean;
  }) => {
    const leftText = formatLeftValue(condition.left, parameterById);
    const operatorText = labelForOperator(condition.operator);
    const rightText = formatRightValue(
      condition.right,
      condition.left,
      parameterById
    );

    return (
      <div
        className='rounded border border-slate-200 bg-white transition-all hover:border-slate-400 hover:shadow-sm'
        style={{ marginLeft: `${depth * 32}px` }}
      >
        <div
          className='group flex cursor-pointer items-center gap-3 px-3 py-2.5'
          onClick={() =>
            setConditionEditorContext({ groupId: 'root', condition })
          }
        >
          <div className='flex items-center gap-2 text-slate-400'>
            <span className='text-sm'>⋮⋮</span>
          </div>
          <div className='flex flex-1 items-center gap-2 text-sm'>
            <span className='font-normal text-slate-700'>{leftText}</span>
            <span className='font-normal text-slate-500 italic'>
              {operatorText}
            </span>
            {rightText && (
              <span className='font-medium text-slate-900'>{rightText}</span>
            )}
          </div>
          {allowRemove && (
            <button
              type='button'
              onClick={(e) => {
                e.stopPropagation();
                removeChild(condition.id);
              }}
              className='rounded p-1.5 text-slate-400 opacity-0 transition-opacity group-hover:opacity-100 hover:text-slate-700'
              aria-label='移除条件'
            >
              <TrashIcon className='h-4 w-4' />
            </button>
          )}
        </div>

        {/* 第二行：添加按钮（仅在最后一个条件卡片显示） */}
        {isLast && (
          <div className='flex items-center gap-2 border-t border-slate-200 px-3 py-2 text-xs text-slate-500'>
            <button
              type='button'
              onClick={() => setConditionEditorContext({ groupId: 'root' })}
              className='transition-colors hover:text-slate-900'
            >
              + 添加<span className='underline'>条件</span>
            </button>
            <span>或</span>
            <button
              type='button'
              onClick={() =>
                setLogicalOperatorEditorContext({ groupId: 'root' })
              }
              className='transition-colors hover:text-slate-900'
            >
              <span className='underline'>逻辑运算符</span>
            </button>
          </div>
        )}
      </div>
    );
  };

  // 组显示组件（只读）
  const GroupDisplay = ({
    group,
    allowRemove,
    depth = 0
  }: {
    group: CriteriaGroup;
    allowRemove: boolean;
    depth?: number;
  }) => {
    return (
      <div
        className='rounded border-l-3 border-slate-300 bg-slate-50/30'
        style={{ marginLeft: `${depth * 32}px` }}
      >
        <div className='flex items-center justify-between border-b border-slate-200 px-3 py-2'>
          <div className='flex items-center gap-2 text-sm font-medium text-slate-700'>
            <span className='text-sm text-slate-400'>⋮⋮</span>
            <span>
              匹配{' '}
              <span className='font-semibold text-slate-900'>
                {labelForLogicalOperator(group.operator)}
              </span>{' '}
              条件：
            </span>
          </div>
          <div className='flex items-center gap-2'>
            <button
              type='button'
              onClick={() => setConditionEditorContext({ groupId: group.id })}
              className='text-xs text-slate-500 transition-colors hover:text-slate-900'
            >
              + 添加<span className='underline'>条件</span>
            </button>
            <span className='text-slate-300'>或</span>
            <button
              type='button'
              onClick={() =>
                setLogicalOperatorEditorContext({ groupId: group.id })
              }
              className='text-xs text-slate-500 transition-colors hover:text-slate-900'
            >
              <span className='underline'>逻辑运算符</span>
            </button>
            {allowRemove && (
              <button
                type='button'
                onClick={() => removeChild(group.id)}
                className='ml-2 rounded p-1.5 text-slate-400 transition-colors hover:text-slate-700'
                aria-label='移除分组'
              >
                <TrashIcon className='h-4 w-4' />
              </button>
            )}
          </div>
        </div>

        <div className='space-y-2 p-3'>
          {group.children.map((child, index) => (
            <ExprDisplay
              key={child.id}
              expr={child}
              allowRemove
              depth={depth + 1}
              isLast={index === group.children.length - 1}
            />
          ))}

          {group.children.length === 0 && (
            <div className='rounded border border-dashed border-slate-300 bg-white px-4 py-6 text-center text-xs text-slate-500'>
              暂无条件
            </div>
          )}
        </div>
      </div>
    );
  };

  // 表达式显示组件
  const ExprDisplay = ({
    expr,
    allowRemove,
    depth = 0,
    isLast = false
  }: {
    expr: CriteriaExpr;
    allowRemove: boolean;
    depth?: number;
    isLast?: boolean;
  }) => {
    if (expr.type === 'condition') {
      return (
        <ConditionDisplay
          condition={expr}
          allowRemove={allowRemove}
          depth={depth}
          isLast={isLast}
        />
      );
    }
    return (
      <GroupDisplay group={expr} allowRemove={allowRemove} depth={depth} />
    );
  };

  return (
    <div className='rounded-lg border border-slate-200 bg-white shadow-sm'>
      <div className='flex items-center justify-between border-b border-slate-200 px-4 py-3'>
        <div className='flex items-center gap-2'>
          <ShieldCheckIcon className='h-4 w-4 text-slate-500' />
          <p className='text-sm font-semibold text-slate-900'>提交条件</p>
        </div>
      </div>

      <div className='space-y-4 p-4'>
        <p className='text-xs text-slate-600'>
          提交条件决定了 Action 是否可以被提交。
        </p>

        {/* 失败提示 - 独立区块 */}
        <div className='space-y-1.5'>
          <label className='block text-xs font-medium text-slate-700'>
            失败提示
          </label>
          <input
            value={config.failureMessage}
            onChange={(e) =>
              saveConfig({ ...config, failureMessage: e.target.value })
            }
            placeholder='当条件不满足时显示的错误信息'
            className='w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:ring-1 focus:ring-slate-400/20 focus:outline-none'
          />
        </div>

        {/* 根级容器 - 唯一的父级 */}
        <div className='rounded border border-slate-300 bg-white'>
          <div className='flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3'>
            <div className='flex items-center gap-2 text-sm font-medium text-slate-900'>
              <span>
                匹配{' '}
                <select
                  value={config.rootOperator}
                  onChange={(e) =>
                    saveConfig({
                      ...config,
                      rootOperator: e.target.value as CriteriaLogicalOperator
                    })
                  }
                  className='inline-block cursor-pointer rounded border border-slate-300 bg-white px-2 py-0.5 font-semibold text-slate-900 hover:border-slate-400 focus:ring-1 focus:ring-slate-400 focus:outline-none'
                >
                  <option value='all'>全部</option>
                  <option value='any'>任一</option>
                  <option value='none'>无</option>
                </select>{' '}
                条件：
              </span>
            </div>
            <div className='flex items-center gap-2 text-xs text-slate-500'>
              <button
                type='button'
                onClick={() => setConditionEditorContext({ groupId: 'root' })}
                className='transition-colors hover:text-slate-900'
              >
                + 添加<span className='underline'>条件</span>
              </button>
              <span>或</span>
              <button
                type='button'
                onClick={() =>
                  setLogicalOperatorEditorContext({ groupId: 'root' })
                }
                className='transition-colors hover:text-slate-900'
              >
                <span className='underline'>逻辑运算符</span>
              </button>
            </div>
          </div>

          <div className='p-4'>
            {config.children.length === 0 ? (
              <div className='rounded border border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center'>
                <p className='text-sm text-slate-600'>暂无条件</p>
                <p className='mt-1 text-xs text-slate-500'>
                  点击上方按钮添加条件或逻辑运算符
                </p>
              </div>
            ) : (
              <div className='space-y-2'>
                {config.children.map((expr, index) => (
                  <ExprDisplay
                    key={expr.id}
                    expr={expr}
                    allowRemove
                    depth={0}
                    isLast={index === config.children.length - 1}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 条件编辑弹窗 */}
      {conditionEditorContext && (
        <ConditionEditorModal
          condition={conditionEditorContext.condition}
          parameters={parameters}
          onSave={handleConditionSave}
          onCancel={() => setConditionEditorContext(null)}
        />
      )}

      {/* 逻辑运算符编辑弹窗 */}
      {logicalOperatorEditorContext && (
        <>
          <div
            className='fixed inset-0 z-50 bg-black/20'
            onClick={() => setLogicalOperatorEditorContext(null)}
          />
          <div className='fixed top-1/2 left-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-slate-200 bg-white shadow-2xl'>
            <div className='flex items-center justify-between border-b border-slate-200 px-4 py-3'>
              <p className='text-sm font-semibold'>配置逻辑运算符</p>
              <button
                type='button'
                onClick={() => setLogicalOperatorEditorContext(null)}
                className='text-slate-400 hover:text-slate-600'
              >
                ×
              </button>
            </div>
            <div className='p-4'>
              <label className='mb-2 block text-xs font-medium text-slate-700'>
                选择运算符类型
              </label>
              <select
                defaultValue='all'
                className='w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-slate-400 focus:ring-1 focus:ring-slate-400 focus:outline-none'
                onChange={(e) =>
                  handleLogicalOperatorSave(
                    e.target.value as CriteriaLogicalOperator
                  )
                }
              >
                <option value='all'>全部 - 所有条件都必须满足</option>
                <option value='any'>任一 - 至少满足一个条件</option>
                <option value='none'>无 - 不能满足任何条件</option>
              </select>
              <p className='mt-2 text-xs text-slate-500'>选择后自动保存</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
