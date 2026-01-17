'use client';

import {
  ArrowPathIcon,
  ArrowsPointingOutIcon,
  CheckCircleIcon,
  ClockIcon,
  CubeIcon,
  MagnifyingGlassMinusIcon,
  MagnifyingGlassPlusIcon,
  Squares2X2Icon
} from '@heroicons/react/24/outline';
import { cn } from '@/lib/utils';
import { useI18n } from '@/components/shared/i18n-provider';

type PipelineVariant = 'live' | 'replacement';
type NodeStatus = 'success' | 'running' | 'warning' | 'pending';
type NodeKind = 'source' | 'changelog' | 'stage' | 'storage';

type PipelineNode = {
  id: string;
  label: string;
  kind: NodeKind;
  status?: NodeStatus;
  x: number;
  y: number;
  width: number;
  height: number;
};

type PipelineEdge = {
  from: string;
  to: string;
  status?: NodeStatus;
};

type PipelineLayout = {
  height: number;
  minWidth: number;
  nodes: PipelineNode[];
  edges: PipelineEdge[];
};

const statusStyles: Record<
  NodeStatus,
  { border: string; dot: string; line: string }
> = {
  success: {
    border: 'border-success/20',
    dot: 'bg-success',
    line: 'hsl(var(--success))'
  },
  running: {
    border: 'border-info/20',
    dot: 'bg-info',
    line: 'hsl(var(--info))'
  },
  warning: {
    border: 'border-warning/20',
    dot: 'bg-warning',
    line: 'hsl(var(--warning))'
  },
  pending: {
    border: 'border-border',
    dot: 'bg-muted-foreground',
    line: 'hsl(var(--muted-foreground))'
  }
};

const controlButtonClass =
  'flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground shadow-sm hover:bg-muted/50 hover:text-foreground transition-colors';

const baseNodeClass =
  'flex items-center gap-1.5 rounded-full border bg-card px-2 py-1 text-2xs font-medium text-foreground shadow-sm transition-colors';

const datasetLabels = {
  primary: 'MDO Animals Secret A',
  secondary: 'MDO Animals Master'
};

const buildPipelineLayout = (
  variant: PipelineVariant,
  t: (key: string, defaultMessage?: string) => string
): PipelineLayout => {
  const common = {
    sourceWidth: 150,
    changelogWidth: 98,
    stageWidth: 112,
    indexingWidth: 120,
    storageWidth: 138,
    nodeHeight: 24
  };
  const labels = {
    changelog: t('Changelog', '变更日志'),
    merge: t('Merge changes', '合并变更'),
    indexing: t('Building Index', '索引构建'),
    storage: t('Index Storage', '索引存储')
  };

  if (variant === 'replacement') {
    const sourceX = 20;
    const changelogX = 320;
    const mergeX = 600;
    const topY = 20;
    const bottomY = 60;

    return {
      height: 110,
      minWidth: 780,
      nodes: [
        {
          id: 'source-primary',
          label: datasetLabels.primary,
          kind: 'source',
          x: sourceX,
          y: topY,
          width: common.sourceWidth,
          height: common.nodeHeight
        },
        {
          id: 'changelog-primary',
          label: labels.changelog,
          kind: 'changelog',
          status: 'success',
          x: changelogX,
          y: topY,
          width: common.changelogWidth,
          height: common.nodeHeight
        },
        {
          id: 'source-secondary',
          label: datasetLabels.secondary,
          kind: 'source',
          x: sourceX,
          y: bottomY,
          width: common.sourceWidth,
          height: common.nodeHeight
        },
        {
          id: 'changelog-secondary',
          label: labels.changelog,
          kind: 'changelog',
          status: 'running',
          x: changelogX,
          y: bottomY,
          width: common.changelogWidth,
          height: common.nodeHeight
        },
        {
          id: 'merge',
          label: labels.merge,
          kind: 'stage',
          status: 'pending',
          x: mergeX,
          y: 40,
          width: common.stageWidth,
          height: common.nodeHeight
        }
      ],
      edges: [
        { from: 'source-primary', to: 'changelog-primary', status: 'success' },
        {
          from: 'source-secondary',
          to: 'changelog-secondary',
          status: 'running'
        },
        { from: 'changelog-primary', to: 'merge', status: 'pending' },
        { from: 'changelog-secondary', to: 'merge', status: 'pending' }
      ]
    };
  }

  const sourceX = 20;
  const changelogX = 320;
  const mergeX = 560;
  const indexingX = 840;
  const storageX = 1140;
  const topY = 18;
  const bottomY = 58;

  return {
    height: 120,
    minWidth: 1320,
    nodes: [
      {
        id: 'source-primary',
        label: datasetLabels.primary,
        kind: 'source',
        x: sourceX,
        y: topY,
        width: common.sourceWidth,
        height: common.nodeHeight
      },
      {
        id: 'changelog-primary',
        label: labels.changelog,
        kind: 'changelog',
        status: 'success',
        x: changelogX,
        y: topY,
        width: common.changelogWidth,
        height: common.nodeHeight
      },
      {
        id: 'source-secondary',
        label: datasetLabels.secondary,
        kind: 'source',
        x: sourceX,
        y: bottomY,
        width: common.sourceWidth,
        height: common.nodeHeight
      },
      {
        id: 'changelog-secondary',
        label: labels.changelog,
        kind: 'changelog',
        status: 'success',
        x: changelogX,
        y: bottomY,
        width: common.changelogWidth,
        height: common.nodeHeight
      },
      {
        id: 'merge',
        label: labels.merge,
        kind: 'stage',
        status: 'success',
        x: mergeX,
        y: 38,
        width: common.stageWidth,
        height: common.nodeHeight
      },
      {
        id: 'indexing',
        label: labels.indexing,
        kind: 'stage',
        status: 'running',
        x: indexingX,
        y: 38,
        width: common.indexingWidth,
        height: common.nodeHeight
      },
      {
        id: 'storage',
        label: labels.storage,
        kind: 'storage',
        status: 'pending',
        x: storageX,
        y: 38,
        width: common.storageWidth,
        height: common.nodeHeight
      }
    ],
    edges: [
      { from: 'source-primary', to: 'changelog-primary', status: 'success' },
      {
        from: 'source-secondary',
        to: 'changelog-secondary',
        status: 'success'
      },
      { from: 'changelog-primary', to: 'merge', status: 'success' },
      { from: 'changelog-secondary', to: 'merge', status: 'success' },
      { from: 'merge', to: 'indexing', status: 'running' },
      { from: 'indexing', to: 'storage', status: 'pending' }
    ]
  };
};

const getMarkerId = (status?: NodeStatus) => {
  switch (status) {
    case 'success':
      return 'arrow-success';
    case 'running':
      return 'arrow-running';
    case 'warning':
      return 'arrow-warning';
    default:
      return 'arrow-pending';
  }
};

export function PipelineVisualization({
  variant
}: {
  variant: PipelineVariant;
}) {
  const { t } = useI18n();
  const layout = buildPipelineLayout(variant, t);

  return (
    <div className='border-border bg-muted/10 rounded-lg border px-3 py-3'>
      <div className='flex gap-3'>
        <div className='flex flex-col gap-2 pt-1'>
          <button
            type='button'
            className={controlButtonClass}
            aria-label={t('Zoom in', '放大')}
          >
            <MagnifyingGlassPlusIcon className='h-4 w-4' />
          </button>
          <button
            type='button'
            className={controlButtonClass}
            aria-label={t('Zoom out', '缩小')}
          >
            <MagnifyingGlassMinusIcon className='h-4 w-4' />
          </button>
          <button
            type='button'
            className={controlButtonClass}
            aria-label={t('Fit to view', '适应视图')}
          >
            <ArrowsPointingOutIcon className='h-4 w-4' />
          </button>
        </div>

        <div className='scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent flex-1 overflow-x-auto'>
          <div
            className='relative'
            style={{
              height: `${layout.height}px`,
              minWidth: `${layout.minWidth}px`
            }}
          >
            <svg className='absolute inset-0 h-full w-full' aria-hidden='true'>
              <defs>
                <marker
                  id='arrow-success'
                  markerWidth='12'
                  markerHeight='12'
                  refX='11'
                  refY='6'
                  orient='auto'
                >
                  <path
                    d='M 2 2 L 11 6 L 2 10 L 3 6 Z'
                    fill={statusStyles.success.line}
                    stroke={statusStyles.success.line}
                    strokeWidth='0.5'
                    strokeLinejoin='round'
                  />
                </marker>
                <marker
                  id='arrow-running'
                  markerWidth='12'
                  markerHeight='12'
                  refX='11'
                  refY='6'
                  orient='auto'
                >
                  <path
                    d='M 2 2 L 11 6 L 2 10 L 3 6 Z'
                    fill={statusStyles.running.line}
                    stroke={statusStyles.running.line}
                    strokeWidth='0.5'
                    strokeLinejoin='round'
                  />
                </marker>
                <marker
                  id='arrow-warning'
                  markerWidth='12'
                  markerHeight='12'
                  refX='11'
                  refY='6'
                  orient='auto'
                >
                  <path
                    d='M 2 2 L 11 6 L 2 10 L 3 6 Z'
                    fill={statusStyles.warning.line}
                    stroke={statusStyles.warning.line}
                    strokeWidth='0.5'
                    strokeLinejoin='round'
                  />
                </marker>
                <marker
                  id='arrow-pending'
                  markerWidth='12'
                  markerHeight='12'
                  refX='11'
                  refY='6'
                  orient='auto'
                >
                  <path
                    d='M 2 2 L 11 6 L 2 10 L 3 6 Z'
                    fill={statusStyles.pending.line}
                    stroke={statusStyles.pending.line}
                    strokeWidth='0.5'
                    strokeLinejoin='round'
                  />
                </marker>
              </defs>

              {layout.edges.map((edge) => {
                const fromNode = layout.nodes.find(
                  (node) => node.id === edge.from
                );
                const toNode = layout.nodes.find((node) => node.id === edge.to);
                if (!fromNode || !toNode) {
                  return null;
                }
                const stroke = edge.status
                  ? statusStyles[edge.status].line
                  : statusStyles.pending.line;
                const x1 = fromNode.x + fromNode.width;
                const y1 = fromNode.y + fromNode.height / 2;
                const x2 = toNode.x;
                const y2 = toNode.y + toNode.height / 2;

                return (
                  <line
                    key={`${edge.from}-${edge.to}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={stroke}
                    strokeWidth='2.5'
                    strokeLinecap='round'
                    markerEnd={`url(#${getMarkerId(edge.status)})`}
                  />
                );
              })}
            </svg>

            {layout.nodes.map((node) => {
              const statusStyle = node.status
                ? statusStyles[node.status]
                : undefined;
              const nodeClasses = cn(
                baseNodeClass,
                statusStyle?.border ?? 'border-border'
              );

              return (
                <div
                  key={node.id}
                  className='absolute'
                  style={{
                    left: `${node.x}px`,
                    top: `${node.y}px`,
                    width: `${node.width}px`,
                    height: `${node.height}px`
                  }}
                >
                  <div className='relative'>
                    <div className={nodeClasses}>
                      {node.kind === 'source' && (
                        <span className='border-info/20 bg-info/10 text-info flex h-4 w-4 items-center justify-center rounded-sm border'>
                          <Squares2X2Icon className='h-3 w-3' />
                        </span>
                      )}
                      {node.kind === 'changelog' && (
                        <span className='border-border flex h-4 w-4 items-center justify-center rounded-full border'>
                          {node.status === 'success' ? (
                            <CheckCircleIcon className='text-success h-3 w-3' />
                          ) : node.status === 'running' ? (
                            <ArrowPathIcon className='text-info h-3 w-3 animate-spin' />
                          ) : (
                            <ArrowPathIcon className='text-muted-foreground h-3 w-3' />
                          )}
                        </span>
                      )}
                      {(node.kind === 'stage' || node.kind === 'storage') &&
                        node.status === 'success' && (
                          <CheckCircleIcon className='text-success h-3.5 w-3.5' />
                        )}
                      {(node.kind === 'stage' || node.kind === 'storage') &&
                        node.status === 'running' && (
                          <ArrowPathIcon className='text-info h-3.5 w-3.5 animate-spin' />
                        )}
                      {(node.kind === 'stage' || node.kind === 'storage') &&
                        node.status === 'pending' && (
                          <ClockIcon className='text-muted-foreground h-3.5 w-3.5' />
                        )}
                      {(node.kind === 'stage' || node.kind === 'storage') &&
                        node.status === 'warning' && (
                          <span
                            className={cn(
                              'h-2 w-2 rounded-full',
                              statusStyle?.dot ?? 'bg-warning'
                            )}
                          />
                        )}
                      {node.kind === 'storage' && (
                        <CubeIcon className='text-muted-foreground h-3.5 w-3.5' />
                      )}
                      <span className='truncate'>{node.label}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
