'use client';

import React, { useState } from 'react';
import { PlusIcon, TrashIcon, XMarkIcon } from '@heroicons/react/24/outline';

export type RuleLogic = 'AND' | 'OR';

export type RuleCondition = {
  id: string;
  field: string;
  operator: string;
  value: string;
  type: 'condition';
};

export type RuleGroup = {
  id: string;
  logic: RuleLogic;
  children: (RuleGroup | RuleCondition)[];
  type: 'group';
};

type RuleEditorProps = {
  initialData?: RuleGroup;
  onChange?: (data: RuleGroup) => void;
};

const defaultRuleGroup: RuleGroup = {
  id: 'root',
  logic: 'AND',
  type: 'group',
  children: [
    {
      id: 'c1',
      type: 'condition',
      field: 'status',
      operator: 'equals',
      value: 'open'
    }
  ]
};

const operators = [
  { value: 'equals', label: 'Equals' },
  { value: 'not_equals', label: 'Does not equal' },
  { value: 'contains', label: 'Contains' },
  { value: 'starts_with', label: 'Starts with' },
  { value: 'ends_with', label: 'Ends with' },
  { value: 'is_empty', label: 'Is empty' },
  { value: 'is_not_empty', label: 'Is not empty' },
  { value: 'greater_than', label: 'Greater than' },
  { value: 'less_than', label: 'Less than' }
];

const fields = [
  { value: 'status', label: 'Status' },
  { value: 'priority', label: 'Priority' },
  { value: 'assignee', label: 'Assignee' },
  { value: 'created_at', label: 'Created Date' },
  { value: 'updated_at', label: 'Updated Date' },
  { value: 'title', label: 'Title' },
  { value: 'description', label: 'Description' }
];

export function RuleEditor({
  initialData = defaultRuleGroup,
  onChange
}: RuleEditorProps) {
  const [root, setRoot] = useState<RuleGroup>(initialData);

  const updateGroup = (groupId: string, updates: Partial<RuleGroup>) => {
    const newRoot = JSON.parse(JSON.stringify(root)); // Deep clone

    const findAndUpdate = (group: RuleGroup) => {
      if (group.id === groupId) {
        Object.assign(group, updates);
        return true;
      }

      for (const child of group.children) {
        if (child.type === 'group') {
          if (findAndUpdate(child as RuleGroup)) return true;
        }
      }
      return false;
    };

    findAndUpdate(newRoot);
    setRoot(newRoot);
    onChange?.(newRoot);
  };

  const updateCondition = (
    conditionId: string,
    updates: Partial<RuleCondition>
  ) => {
    const newRoot = JSON.parse(JSON.stringify(root)); // Deep clone

    const findAndUpdate = (group: RuleGroup) => {
      for (let i = 0; i < group.children.length; i++) {
        const child = group.children[i];
        if (child.type === 'condition' && child.id === conditionId) {
          Object.assign(child, updates);
          return true;
        }
        if (child.type === 'group') {
          if (findAndUpdate(child as RuleGroup)) return true;
        }
      }
      return false;
    };

    findAndUpdate(newRoot);
    setRoot(newRoot);
    onChange?.(newRoot);
  };

  const addCondition = (groupId: string) => {
    const newRoot = JSON.parse(JSON.stringify(root));

    const findAndAdd = (group: RuleGroup) => {
      if (group.id === groupId) {
        group.children.push({
          id: Math.random().toString(36).substr(2, 9),
          type: 'condition',
          field: 'status',
          operator: 'equals',
          value: ''
        });
        return true;
      }

      for (const child of group.children) {
        if (child.type === 'group') {
          if (findAndAdd(child as RuleGroup)) return true;
        }
      }
      return false;
    };

    findAndAdd(newRoot);
    setRoot(newRoot);
    onChange?.(newRoot);
  };

  const addGroup = (parentId: string) => {
    const newRoot = JSON.parse(JSON.stringify(root));

    const findAndAdd = (group: RuleGroup) => {
      if (group.id === parentId) {
        group.children.push({
          id: Math.random().toString(36).substr(2, 9),
          type: 'group',
          logic: 'AND',
          children: [
            {
              id: Math.random().toString(36).substr(2, 9),
              type: 'condition',
              field: 'status',
              operator: 'equals',
              value: ''
            }
          ]
        });
        return true;
      }

      for (const child of group.children) {
        if (child.type === 'group') {
          if (findAndAdd(child as RuleGroup)) return true;
        }
      }
      return false;
    };

    findAndAdd(newRoot);
    setRoot(newRoot);
    onChange?.(newRoot);
  };

  const removeNode = (nodeId: string) => {
    const newRoot = JSON.parse(JSON.stringify(root));

    const findAndRemove = (group: RuleGroup) => {
      const index = group.children.findIndex((c) => c.id === nodeId);
      if (index !== -1) {
        group.children.splice(index, 1);
        return true;
      }

      for (const child of group.children) {
        if (child.type === 'group') {
          if (findAndRemove(child as RuleGroup)) return true;
        }
      }
      return false;
    };

    findAndRemove(newRoot);
    setRoot(newRoot);
    onChange?.(newRoot);
  };

  const renderNode = (
    node: RuleGroup | RuleCondition,
    parentId: string | null = null
  ) => {
    if (node.type === 'group') {
      return (
        <div key={node.id} className='relative pl-6'>
          {/* Connecting lines for tree structure */}
          {parentId && (
            <>
              <div
                className='absolute top-0 left-0 h-full w-px bg-slate-200'
                style={{ top: '-12px', height: 'calc(100% + 24px)' }}
              ></div>
              <div className='absolute top-6 left-0 h-px w-6 bg-slate-200'></div>
            </>
          )}

          <div className='mb-4 rounded-lg border border-slate-200 bg-slate-50 p-4'>
            <div className='mb-4 flex items-center gap-3'>
              <div className='flex rounded-md bg-white shadow-sm ring-1 ring-slate-300 ring-inset'>
                <button
                  onClick={() => updateGroup(node.id, { logic: 'AND' })}
                  className={`rounded-l-md px-3 py-1.5 text-xs font-semibold ${
                    node.logic === 'AND'
                      ? 'bg-brand ring-brand text-white ring-1 ring-inset'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  AND
                </button>
                <div className='w-px bg-slate-200'></div>
                <button
                  onClick={() => updateGroup(node.id, { logic: 'OR' })}
                  className={`rounded-r-md px-3 py-1.5 text-xs font-semibold ${
                    node.logic === 'OR'
                      ? 'bg-brand ring-brand text-white ring-1 ring-inset'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  OR
                </button>
              </div>

              <div className='h-px flex-1 bg-slate-200'></div>

              <div className='flex items-center gap-2'>
                <button
                  onClick={() => addCondition(node.id)}
                  className='flex items-center gap-1 rounded-md bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm ring-1 ring-slate-300 ring-inset hover:bg-slate-50'
                >
                  <PlusIcon className='h-3 w-3' />
                  Condition
                </button>
                <button
                  onClick={() => addGroup(node.id)}
                  className='flex items-center gap-1 rounded-md bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm ring-1 ring-slate-300 ring-inset hover:bg-slate-50'
                >
                  <PlusIcon className='h-3 w-3' />
                  Group
                </button>
                {parentId && (
                  <button
                    onClick={() => removeNode(node.id)}
                    className='flex h-7 w-7 items-center justify-center rounded-md bg-white text-slate-400 shadow-sm ring-1 ring-slate-300 ring-inset hover:bg-red-50 hover:text-red-500'
                  >
                    <TrashIcon className='h-4 w-4' />
                  </button>
                )}
              </div>
            </div>

            <div className='space-y-0'>
              {node.children.map((child) => renderNode(child, node.id))}
              {node.children.length === 0 && (
                <div className='py-4 text-center text-xs text-slate-500 italic'>
                  No conditions in this group
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div key={node.id} className='relative mb-3 pl-6 last:mb-0'>
        {/* Connecting lines */}
        <div
          className='absolute top-0 left-0 h-full w-px bg-slate-200'
          style={{ top: '-16px', height: 'calc(100% + 20px)' }}
        ></div>
        <div className='absolute top-1/2 left-0 h-px w-6 -translate-y-1/2 bg-slate-200'></div>

        <div className='hover:border-brand/50 group flex items-center gap-2 rounded-md border border-slate-200 bg-white p-3 shadow-sm transition-colors'>
          <div className='grid flex-1 grid-cols-12 items-center gap-3'>
            <div className='col-span-4'>
              <select
                value={node.field}
                onChange={(e) =>
                  updateCondition(node.id, { field: e.target.value })
                }
                className='focus:ring-brand w-full rounded-md border-0 py-1.5 pr-8 pl-3 text-sm text-slate-900 ring-1 ring-slate-300 ring-inset focus:ring-2 sm:text-sm sm:leading-6'
              >
                {fields.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>

            <div className='col-span-3'>
              <select
                value={node.operator}
                onChange={(e) =>
                  updateCondition(node.id, { operator: e.target.value })
                }
                className='focus:ring-brand w-full rounded-md border-0 py-1.5 pr-8 pl-3 text-sm text-slate-900 ring-1 ring-slate-300 ring-inset focus:ring-2 sm:text-sm sm:leading-6'
              >
                {operators.map((op) => (
                  <option key={op.value} value={op.value}>
                    {op.label}
                  </option>
                ))}
              </select>
            </div>

            <div className='col-span-5'>
              <input
                type='text'
                value={node.value}
                onChange={(e) =>
                  updateCondition(node.id, { value: e.target.value })
                }
                placeholder='Value'
                className='focus:ring-brand w-full rounded-md border-0 py-1.5 text-sm text-slate-900 ring-1 ring-slate-300 ring-inset placeholder:text-slate-400 focus:ring-2 sm:text-sm sm:leading-6'
              />
            </div>
          </div>

          <button
            onClick={() => removeNode(node.id)}
            className='flex h-8 w-8 items-center justify-center rounded-md text-slate-400 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-slate-100 hover:text-red-500'
          >
            <XMarkIcon className='h-4 w-4' />
          </button>
        </div>
      </div>
    );
  };

  return <div className='rule-editor'>{renderNode(root)}</div>;
}
