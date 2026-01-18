'use client';

import { useState } from 'react';
import type {
  CriteriaCondition,
  CriteriaConditionOperator,
  CriteriaConditionTemplate,
  CriteriaLeftValue,
  CriteriaRightValue
} from '@/features/ontology-manager/lib/action-type-submission-criteria';
import type { ActionTypeFormField } from '@/features/ontology-manager/lib/action-type-rules';
import { groupRows } from '@/features/ontology-manager/lib/mock-data';

type Props = {
  condition?: CriteriaCondition;
  parameters: ActionTypeFormField[];
  onSave: (condition: CriteriaCondition) => void;
  onCancel: () => void;
};

const newId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto)
    return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
};

// 获取可用的运算符（根据左值类型）
const getAvailableOperators = (
  leftKind: string
): CriteriaConditionOperator[] => {
  // 单值运算符
  if (leftKind === 'current-user-id' || leftKind === 'parameter') {
    return [
      'is',
      'is-not',
      'matches',
      'lt',
      'lte',
      'gt',
      'gte',
      'is-empty',
      'is-not-empty'
    ];
  }
  // 多值运算符（组、列表）
  if (leftKind === 'current-user-group-ids') {
    return [
      'includes',
      'includes-any',
      'is-included-in',
      'each-is',
      'each-is-not',
      'is-empty',
      'is-not-empty'
    ];
  }
  return ['is', 'is-not', 'is-empty', 'is-not-empty'];
};

const getOperatorLabel = (op: CriteriaConditionOperator): string => {
  const labels: Record<CriteriaConditionOperator, string> = {
    is: '等于',
    'is-not': '不等于',
    matches: '匹配（正则）',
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
  return labels[op];
};

export function ConditionEditorModal({
  condition,
  parameters,
  onSave,
  onCancel
}: Props) {
  // 1. 模板（暂时固定为 current-user）
  const template: CriteriaConditionTemplate = 'current-user';
  // const [template, setTemplate] = useState<CriteriaConditionTemplate>(
  //   condition?.template || "current-user"
  // );

  // 2. 左值
  const [leftValue, setLeftValue] = useState<CriteriaLeftValue>(
    condition?.left || { kind: 'current-user-id' }
  );

  // 3. 运算符
  const availableOps = getAvailableOperators(leftValue.kind);
  const [operator, setOperator] = useState<CriteriaConditionOperator>(
    condition?.operator || availableOps[0]
  );

  // 4. 右值模式
  const [rightMode, setRightMode] = useState<'specific' | 'parameter' | 'none'>(
    condition?.right.mode || 'specific'
  );

  // 5. 右值具体内容
  const [rightSpecificValue, setRightSpecificValue] = useState<string>(
    condition?.right.mode === 'specific' &&
      condition.right.value.kind === 'string'
      ? condition.right.value.value
      : groupRows[0]?.id || ''
  );

  const [rightParameterId, setRightParameterId] = useState<string>(
    condition?.right.mode === 'parameter'
      ? condition.right.parameterId
      : parameters[0]?.id || ''
  );

  // 当模板改变时，重置左值（暂时屏蔽，只支持 current-user）
  // const handleTemplateChange = (newTemplate: CriteriaConditionTemplate) => {
  //   setTemplate(newTemplate);
  //   if (newTemplate === "current-user") {
  //     setLeftValue({ kind: "current-user-group-ids" });
  //   } else {
  //     const firstParam = parameters[0];
  //     if (firstParam) {
  //       setLeftValue({ kind: "parameter", parameterId: firstParam.id });
  //     }
  //   }
  // };

  // 当左值改变时，更新可用运算符
  const handleLeftValueChange = (newLeft: CriteriaLeftValue) => {
    setLeftValue(newLeft);
    const ops = getAvailableOperators(newLeft.kind);
    if (!ops.includes(operator)) {
      setOperator(ops[0]);
    }
  };

  const handleSave = () => {
    // 构建右值
    let right: CriteriaRightValue;
    if (rightMode === 'none') {
      right = { mode: 'none' };
    } else if (rightMode === 'parameter') {
      right = { mode: 'parameter', parameterId: rightParameterId };
    } else {
      // specific
      right = {
        mode: 'specific',
        value: { kind: 'string', value: rightSpecificValue }
      };
    }

    const newCondition: CriteriaCondition = {
      id: condition?.id || newId(),
      type: 'condition',
      template,
      left: leftValue,
      operator,
      right
    };

    onSave(newCondition);
  };

  return (
    <>
      <div className='fixed inset-0 z-50 bg-black/20' onClick={onCancel} />
      <div className='fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-2xl'>
        <div className='sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3'>
          <p className='text-sm font-semibold'>配置条件</p>
          <button
            type='button'
            onClick={onCancel}
            className='text-slate-400 hover:text-slate-600'
          >
            ×
          </button>
        </div>

        <div className='space-y-4 p-4'>
          {/* 1. 选择模板 */}
          <div className='space-y-2'>
            <label className='block text-xs font-medium text-slate-700'>
              条件模板
            </label>
            <div className='rounded border border-slate-900 bg-slate-50 p-3'>
              <div className='text-sm font-medium'>基于当前用户</div>
              <div className='mt-1 text-xs text-slate-500'>
                根据提交用户的属性
              </div>
            </div>
            {/* 暂时屏蔽"基于参数"选项 */}
          </div>

          {/* 2. 左值配置 */}
          <div className='space-y-2'>
            <label className='block text-xs font-medium text-slate-700'>
              左值（比较的内容）
            </label>

            {template === 'current-user' ? (
              <select
                value={leftValue.kind}
                onChange={(e) => {
                  const kind = e.target.value;
                  if (kind === 'current-user-id') {
                    handleLeftValueChange({ kind: 'current-user-id' });
                  } else if (kind === 'current-user-group-ids') {
                    handleLeftValueChange({ kind: 'current-user-group-ids' });
                  } else {
                    handleLeftValueChange({
                      kind: 'multipass-attribute',
                      attribute: ''
                    });
                  }
                }}
                className='w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-400 focus:ring-1 focus:ring-slate-400 focus:outline-none'
              >
                <option value='current-user-id'>用户 ID</option>
                <option value='current-user-group-ids'>用户组</option>
                <option value='multipass-attribute'>其他用户属性</option>
              </select>
            ) : (
              <select
                value={
                  leftValue.kind === 'parameter' ? leftValue.parameterId : ''
                }
                onChange={(e) => {
                  handleLeftValueChange({
                    kind: 'parameter',
                    parameterId: e.target.value
                  });
                }}
                className='w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-400 focus:ring-1 focus:ring-slate-400 focus:outline-none'
              >
                {parameters.map((param) => (
                  <option key={param.id} value={param.id}>
                    {param.objectTypeName} › {param.label}
                  </option>
                ))}
              </select>
            )}

            {leftValue.kind === 'multipass-attribute' && (
              <input
                type='text'
                placeholder='输入属性名称，如：organization'
                value={leftValue.attribute}
                onChange={(e) =>
                  handleLeftValueChange({
                    kind: 'multipass-attribute',
                    attribute: e.target.value
                  })
                }
                className='w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-400 focus:ring-1 focus:ring-slate-400 focus:outline-none'
              />
            )}
          </div>

          {/* 3. 运算符 */}
          <div className='space-y-2'>
            <label className='block text-xs font-medium text-slate-700'>
              运算符
            </label>
            <select
              value={operator}
              onChange={(e) =>
                setOperator(e.target.value as CriteriaConditionOperator)
              }
              className='w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-400 focus:ring-1 focus:ring-slate-400 focus:outline-none'
            >
              {availableOps.map((op) => (
                <option key={op} value={op}>
                  {getOperatorLabel(op)}
                </option>
              ))}
            </select>
          </div>

          {/* 4. 右值模式 */}
          {operator !== 'is-empty' && operator !== 'is-not-empty' && (
            <>
              <div className='space-y-2'>
                <label className='block text-xs font-medium text-slate-700'>
                  右值（比较对象）
                </label>
                <div className='flex gap-2'>
                  <button
                    type='button'
                    onClick={() => setRightMode('specific')}
                    className={`flex-1 rounded border px-3 py-2 text-xs ${
                      rightMode === 'specific'
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-300 hover:border-slate-400'
                    }`}
                  >
                    固定值
                  </button>
                  <button
                    type='button'
                    onClick={() => setRightMode('parameter')}
                    className={`flex-1 rounded border px-3 py-2 text-xs ${
                      rightMode === 'parameter'
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-300 hover:border-slate-400'
                    }`}
                  >
                    参数值
                  </button>
                  <button
                    type='button'
                    onClick={() => setRightMode('none')}
                    className={`flex-1 rounded border px-3 py-2 text-xs ${
                      rightMode === 'none'
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-300 hover:border-slate-400'
                    }`}
                  >
                    无值
                  </button>
                </div>
              </div>

              {/* 5. 右值具体值 */}
              {rightMode === 'specific' && (
                <div className='space-y-2'>
                  {leftValue.kind === 'current-user-group-ids' ? (
                    <select
                      value={rightSpecificValue}
                      onChange={(e) => setRightSpecificValue(e.target.value)}
                      className='w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-400 focus:ring-1 focus:ring-slate-400 focus:outline-none'
                    >
                      {groupRows.map((group) => (
                        <option key={group.id} value={group.id}>
                          {group.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type='text'
                      placeholder='输入固定值'
                      value={rightSpecificValue}
                      onChange={(e) => setRightSpecificValue(e.target.value)}
                      className='w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-400 focus:ring-1 focus:ring-slate-400 focus:outline-none'
                    />
                  )}
                </div>
              )}

              {rightMode === 'parameter' && (
                <div className='space-y-2'>
                  <select
                    value={rightParameterId}
                    onChange={(e) => setRightParameterId(e.target.value)}
                    className='w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-400 focus:ring-1 focus:ring-slate-400 focus:outline-none'
                  >
                    {parameters.map((param) => (
                      <option key={param.id} value={param.id}>
                        {param.objectTypeName} › {param.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </>
          )}
        </div>

        <div className='sticky bottom-0 flex justify-end gap-2 border-t border-slate-200 bg-white px-4 py-3'>
          <button
            type='button'
            onClick={onCancel}
            className='rounded border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50'
          >
            取消
          </button>
          <button
            type='button'
            onClick={handleSave}
            className='rounded bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-800'
          >
            保存
          </button>
        </div>
      </div>
    </>
  );
}
