'use client';

import { PlusCircleIcon } from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';
import type { LinkTypeRow } from '@/features/ontology-manager/lib/types';

interface ObjectNode {
  id: string;
  name: string;
  icon: string;
  color: string;
  x: number;
  y: number;
}

interface LinkTypesGraphViewProps {
  linkTypes: LinkTypeRow[];
  onCreateNew: () => void;
}

export function LinkTypesGraphView({
  linkTypes,
  onCreateNew
}: LinkTypesGraphViewProps) {
  const { t } = useI18n();

  // 从 link types 中提取所有涉及的对象类型
  const objectNodes: ObjectNode[] = [
    {
      id: 'flight',
      name: '[Example Data] Flight',
      icon: '✈️',
      color: 'bg-blue-100 text-blue-700 border-blue-200',
      x: 20,
      y: 15
    },
    {
      id: 'airline',
      name: '[Example Data] Airline',
      icon: '🏢',
      color: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      x: 70,
      y: 15
    },
    {
      id: 'user-config',
      name: 'User Config',
      icon: '⚙️',
      color: 'bg-slate-100 text-slate-700 border-slate-200',
      x: 20,
      y: 45
    },
    {
      id: 'aircraft',
      name: '[Example Data] Aircraft',
      icon: '🛩️',
      color: 'bg-purple-100 text-purple-700 border-purple-200',
      x: 45,
      y: 45
    },
    {
      id: 'flight-delay-event',
      name: '[Example Data] Flight Delay Event',
      icon: '📅',
      color: 'bg-rose-100 text-rose-700 border-rose-200',
      x: 70,
      y: 45
    },
    {
      id: 'airport',
      name: '[Example Data] Airport',
      icon: '📍',
      color: 'bg-amber-100 text-amber-700 border-amber-200',
      x: 20,
      y: 75
    }
  ];

  // 根据 link types 生成连线
  const connections = linkTypes
    .map((link) => {
      const sourceNode = objectNodes.find((n) =>
        n.name.includes(link.source.split('[')[0].trim())
      );
      const targetNode = objectNodes.find((n) =>
        n.name.includes(link.target.split('[')[0].trim())
      );

      if (!sourceNode || !targetNode) return null;

      return {
        id: link.id,
        name: link.name,
        from: sourceNode,
        to: targetNode
      };
    })
    .filter(Boolean);

  return (
    <div className='relative h-[600px] w-full rounded-lg border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-8'>
      {/* SVG for connections */}
      <svg className='pointer-events-none absolute inset-0 h-full w-full'>
        <defs>
          <marker
            id='arrowhead'
            markerWidth='10'
            markerHeight='10'
            refX='9'
            refY='3'
            orient='auto'
          >
            <polygon points='0 0, 10 3, 0 6' fill='#94a3b8' />
          </marker>
        </defs>
        {connections.map((conn) => {
          if (!conn) return null;
          const x1 = conn.from.x;
          const y1 = conn.from.y;
          const x2 = conn.to.x;
          const y2 = conn.to.y;

          // 计算百分比位置转换为像素
          const svgX1 = `${x1}%`;
          const svgY1 = `${y1}%`;
          const svgX2 = `${x2}%`;
          const svgY2 = `${y2}%`;

          return (
            <line
              key={conn.id}
              x1={svgX1}
              y1={svgY1}
              x2={svgX2}
              y2={svgY2}
              stroke='#cbd5e1'
              strokeWidth='2'
              markerEnd='url(#arrowhead)'
              className='hover:stroke-brand transition-colors'
            />
          );
        })}
      </svg>

      {/* Object nodes */}
      {objectNodes.map((node) => (
        <div
          key={node.id}
          className='absolute'
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
            transform: 'translate(-50%, -50%)'
          }}
        >
          <button
            onClick={() => {
              // Navigate to object type detail if needed
            }}
            className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium shadow-sm transition-all hover:shadow-md ${node.color}`}
          >
            <span className='text-base'>{node.icon}</span>
            <span>{node.name}</span>
          </button>
        </div>
      ))}

      {/* Create new link type button */}
      <div
        className='absolute'
        style={{
          left: '70%',
          top: '75%',
          transform: 'translate(-50%, -50%)'
        }}
      >
        <button
          onClick={onCreateNew}
          className='text-brand hover:border-brand hover:bg-brand/5 flex items-center gap-2 rounded-lg border-2 border-dashed border-slate-300 bg-white px-4 py-2.5 text-sm font-medium shadow-sm transition-all hover:shadow-md'
        >
          <PlusCircleIcon className='h-5 w-5' />
          <span>{t('Create new link type', '创建新链接类型')}</span>
        </button>
      </div>

      {/* Zoom controls */}
      <div className='absolute top-4 left-4 flex flex-col gap-2'>
        <button className='flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm hover:bg-slate-50'>
          <svg
            className='h-4 w-4'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7'
            />
          </svg>
        </button>
        <button className='flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm hover:bg-slate-50'>
          <svg
            className='h-4 w-4'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7'
            />
          </svg>
        </button>
        <button className='flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm hover:bg-slate-50'>
          <svg
            className='h-4 w-4'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4'
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
