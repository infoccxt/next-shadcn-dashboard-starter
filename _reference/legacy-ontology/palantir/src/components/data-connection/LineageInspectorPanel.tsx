'use client';

import React from 'react';
import {
  X,
  ExternalLink,
  Calendar,
  Database,
  FileCode,
  RefreshCw,
  Cloud
} from 'lucide-react';
import type { NodeData } from './CustomLineageNode';

interface LineageInspectorPanelProps {
  node: NodeData | null;
  onClose: () => void;
}

const typeIcons = {
  source: Cloud,
  sync: RefreshCw,
  dataset: Database,
  code: FileCode
};

export function LineageInspectorPanel({
  node,
  onClose
}: LineageInspectorPanelProps) {
  if (!node) return null;

  const Icon = typeIcons[node.type];
  const statusLabels = {
    success: 'Success',
    failed: 'Failed',
    building: 'Building',
    idle: 'Idle'
  };

  return (
    <div className='fixed top-0 right-0 z-50 flex h-full w-96 flex-col border-l border-slate-200 bg-white shadow-xl'>
      {/* Header */}
      <div className='flex items-center justify-between border-b border-slate-200 px-4 py-3'>
        <h2 className='text-lg font-semibold text-slate-900'>Node Details</h2>
        <button
          onClick={onClose}
          className='rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
        >
          <X className='h-5 w-5' />
        </button>
      </div>

      {/* Content */}
      <div className='flex-1 overflow-y-auto p-4'>
        {/* Icon + Title */}
        <div className='mb-4 flex items-center gap-3'>
          <div className='rounded-lg bg-slate-100 p-2'>
            <Icon className='h-6 w-6 text-slate-600' />
          </div>
          <div className='min-w-0 flex-1'>
            <h3 className='truncate text-base font-semibold text-slate-900'>
              {node.label}
            </h3>
            <p className='text-xs text-slate-500'>{node.type.toUpperCase()}</p>
          </div>
        </div>

        {/* Status Badge */}
        <div className='mb-4'>
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
              node.status === 'success'
                ? 'bg-green-100 text-green-700'
                : node.status === 'failed'
                  ? 'bg-red-100 text-red-700'
                  : node.status === 'building'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-700'
            }`}
          >
            {statusLabels[node.status]}
          </span>
        </div>

        {/* RID */}
        {node.rid && (
          <div className='mb-4'>
            <label className='mb-1 block text-xs font-medium text-slate-500'>
              Resource ID
            </label>
            <div className='rounded border border-slate-200 bg-slate-50 px-3 py-2'>
              <code className='text-xs break-all text-slate-700'>
                {node.rid}
              </code>
            </div>
          </div>
        )}

        {/* Last Updated */}
        {node.lastUpdated && (
          <div className='mb-4'>
            <label className='mb-1 flex items-center gap-1 text-xs font-medium text-slate-500'>
              <Calendar className='h-3.5 w-3.5' />
              Last Updated
            </label>
            <p className='text-sm text-slate-900'>{node.lastUpdated}</p>
          </div>
        )}

        {/* Description */}
        {node.description && (
          <div className='mb-4'>
            <label className='mb-1 block text-xs font-medium text-slate-500'>
              Description
            </label>
            <p className='text-sm text-slate-700'>{node.description}</p>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className='border-t border-slate-200 p-4'>
        <button className='bg-brand flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white hover:bg-blue-600'>
          <ExternalLink className='h-4 w-4' />
          {node.type === 'dataset'
            ? 'View Dataset'
            : node.type === 'code'
              ? 'View Code'
              : node.type === 'sync'
                ? 'View Sync Details'
                : 'View Source'}
        </button>
      </div>
    </div>
  );
}
