'use client';

import React from 'react';
import { Handle, Position, type NodeProps, type Node } from '@xyflow/react';
import {
  Database,
  FileCode,
  RefreshCw,
  Cloud,
  CheckCircle2,
  XCircle,
  Clock
} from 'lucide-react';

export type NodeData = {
  label: string;
  type: 'source' | 'sync' | 'dataset' | 'code';
  status: 'success' | 'failed' | 'building' | 'idle';
  rid?: string;
  lastUpdated?: string;
  description?: string;
};

const statusColors = {
  success: 'bg-green-500',
  failed: 'bg-red-500',
  building: 'bg-brand',
  idle: 'bg-gray-400'
};

const typeIcons = {
  source: Cloud,
  sync: RefreshCw,
  dataset: Database,
  code: FileCode
};

const typeLabels = {
  source: 'SOURCE',
  sync: 'SYNC',
  dataset: 'DATASET',
  code: 'CODE'
};

type LineageNode = Node<NodeData>;

export function CustomLineageNode({ data, selected }: NodeProps<LineageNode>) {
  const Icon = typeIcons[data.type];
  const statusColor = statusColors[data.status];
  const typeLabel = typeLabels[data.type];
  const StatusIcon =
    data.status === 'success'
      ? CheckCircle2
      : data.status === 'failed'
        ? XCircle
        : data.status === 'building'
          ? Clock
          : Clock;

  return (
    <div
      className={`relative min-w-[200px] rounded-lg border-2 bg-white shadow-lg transition-all ${
        selected
          ? 'border-blue-500 shadow-blue-200'
          : 'border-slate-200 hover:border-slate-300 hover:shadow-xl'
      }`}
    >
      {/* Status Strip */}
      <div
        className={`absolute top-0 left-0 h-full w-1 rounded-l-lg ${statusColor}`}
      />

      {/* Content */}
      <div className='px-4 py-3 pl-5'>
        {/* Top Row: Icon + Title */}
        <div className='flex items-start gap-2'>
          <div className='mt-0.5 flex-shrink-0'>
            <Icon className='h-4 w-4 text-slate-600' />
          </div>
          <div className='min-w-0 flex-1'>
            <div className='flex items-center gap-1.5'>
              <h3 className='truncate text-sm font-semibold text-slate-900'>
                {data.label}
              </h3>
              <StatusIcon
                className={`h-3.5 w-3.5 flex-shrink-0 ${
                  data.status === 'success'
                    ? 'text-green-500'
                    : data.status === 'failed'
                      ? 'text-red-500'
                      : data.status === 'building'
                        ? 'text-blue-500'
                        : 'text-gray-400'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Bottom Row: Type Badge */}
        <div className='mt-2 flex items-center justify-between'>
          <span className='rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600'>
            {typeLabel}
          </span>
          {data.description && (
            <span className='ml-2 truncate text-xs text-slate-500'>
              {data.description}
            </span>
          )}
        </div>
      </div>

      {/* Connection Handles */}
      <Handle
        type='target'
        position={Position.Left}
        className='!h-3 !w-3 !border-2 !border-white !bg-slate-400'
      />
      <Handle
        type='source'
        position={Position.Right}
        className='!h-3 !w-3 !border-2 !border-white !bg-slate-400'
      />
    </div>
  );
}
