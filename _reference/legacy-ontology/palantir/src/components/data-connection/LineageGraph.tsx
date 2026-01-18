'use client';

import React, { useCallback, useMemo, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  type Node,
  type Edge,
  useNodesState,
  useEdgesState,
  type Connection,
  addEdge,
  Panel,
  ReactFlowProvider,
  useReactFlow
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import dagre from 'dagre';
import { Maximize2, Filter } from 'lucide-react';
import { CustomLineageNode, type NodeData } from './CustomLineageNode';
import { LineageInspectorPanel } from './LineageInspectorPanel';

const nodeTypes = {
  custom: CustomLineageNode
};

// Mock lineage data
const createMockLineageData = (sourceId: string) => {
  const sourceName =
    sourceId === 'aws-s3'
      ? '[Taylor] Data Connection Lesson AWS S3'
      : sourceId === 'postgres'
        ? 'Data Connection Training - Postgres'
        : sourceId === 'theme-park-snowflake'
          ? 'theme-park-snowflake'
          : sourceId;

  const initialNodes: Node<NodeData>[] = [
    {
      id: 'source',
      type: 'custom',
      position: { x: 0, y: 0 },
      data: {
        label: sourceName,
        type: 'source',
        status: 'success',
        rid: `rid.source.${sourceId}`,
        lastUpdated: '2 hours ago',
        description: 'External data source'
      }
    },
    {
      id: 'sync-plant',
      type: 'custom',
      position: { x: 300, y: -100 },
      data: {
        label: 'Sync plant_downtime',
        type: 'sync',
        status: 'success',
        rid: 'rid.sync.plant_downtime',
        lastUpdated: '1 hour ago',
        description: 'Scheduled sync task'
      }
    },
    {
      id: 'sync-visitor',
      type: 'custom',
      position: { x: 300, y: 100 },
      data: {
        label: 'Sync visitor_logs',
        type: 'sync',
        status: 'failed',
        rid: 'rid.sync.visitor_logs',
        lastUpdated: '3 hours ago',
        description: 'Scheduled sync task'
      }
    },
    {
      id: 'dataset-raw-plant',
      type: 'custom',
      position: { x: 600, y: -150 },
      data: {
        label: 'raw_plant_downtime',
        type: 'dataset',
        status: 'success',
        rid: 'rid.dataset.raw_plant_downtime',
        lastUpdated: '1 hour ago',
        description: 'Raw dataset'
      }
    },
    {
      id: 'code-clean',
      type: 'custom',
      position: { x: 900, y: -150 },
      data: {
        label: 'clean_downtime.py',
        type: 'code',
        status: 'success',
        rid: 'rid.code.clean_downtime',
        lastUpdated: '2 hours ago',
        description: 'Python transform'
      }
    },
    {
      id: 'dataset-clean-plant',
      type: 'custom',
      position: { x: 1200, y: -150 },
      data: {
        label: 'clean_plant_downtime',
        type: 'dataset',
        status: 'success',
        rid: 'rid.dataset.clean_plant_downtime',
        lastUpdated: '1 hour ago',
        description: 'Cleaned dataset'
      }
    },
    {
      id: 'dataset-raw-visitor',
      type: 'custom',
      position: { x: 600, y: 50 },
      data: {
        label: 'raw_visitor_logs',
        type: 'dataset',
        status: 'failed',
        rid: 'rid.dataset.raw_visitor_logs',
        lastUpdated: '3 hours ago',
        description: 'Raw dataset (stale)'
      }
    }
  ];

  const initialEdges: Edge[] = [
    { id: 'e1', source: 'source', target: 'sync-plant' },
    { id: 'e2', source: 'source', target: 'sync-visitor' },
    { id: 'e3', source: 'sync-plant', target: 'dataset-raw-plant' },
    { id: 'e4', source: 'sync-visitor', target: 'dataset-raw-visitor' },
    { id: 'e5', source: 'dataset-raw-plant', target: 'code-clean' },
    { id: 'e6', source: 'code-clean', target: 'dataset-clean-plant' }
  ];

  return { initialNodes, initialEdges };
};

const getLayoutedElements = (
  nodes: Node<NodeData>[],
  edges: Edge[],
  direction = 'LR'
) => {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));
  dagreGraph.setGraph({ rankdir: direction, nodesep: 100, ranksep: 150 });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: 200, height: 100 });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  nodes.forEach((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    node.position = {
      x: nodeWithPosition.x - 100,
      y: nodeWithPosition.y - 50
    };
  });

  return { nodes, edges };
};

interface LineageGraphInnerProps {
  sourceId: string;
  onClose?: () => void;
}

function LineageGraphInner({ sourceId, onClose }: LineageGraphInnerProps) {
  const { fitView } = useReactFlow();
  const { initialNodes, initialEdges } = useMemo(
    () => createMockLineageData(sourceId),
    [sourceId]
  );

  const { nodes: layoutedNodes, edges: layoutedEdges } = useMemo(
    () => getLayoutedElements(initialNodes, initialEdges),
    [initialNodes, initialEdges]
  );

  const [nodes, , onNodesChange] = useNodesState(layoutedNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(layoutedEdges);
  const [selectedNode, setSelectedNode] = useState<NodeData | null>(null);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node<NodeData>) => {
      setSelectedNode(node.data);
    },
    []
  );

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const onFitViewClick = useCallback(() => {
    fitView({ padding: 0.2, maxZoom: 1, duration: 300 });
  }, [fitView]);

  return (
    <div className='relative h-full w-full'>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2, maxZoom: 1 }}
        defaultEdgeOptions={{
          style: { strokeWidth: 2, stroke: '#94a3b8' },
          type: 'smoothstep'
        }}
        className='bg-slate-50'
      >
        <Background color='#cbd5e1' gap={16} size={1} />
        <Controls
          showInteractive={false}
          className='rounded-lg border border-slate-200 bg-white shadow-sm'
        />
        <MiniMap
          nodeColor={(node) => {
            const data = node.data as NodeData;
            return data.status === 'success'
              ? '#22c55e'
              : data.status === 'failed'
                ? '#ef4444'
                : data.status === 'building'
                  ? '#3b82f6'
                  : '#94a3b8';
          }}
          className='rounded-lg border border-slate-200 bg-white shadow-sm'
          maskColor='rgba(0, 0, 0, 0.1)'
        />

        {/* Toolbar */}
        <Panel position='top-left' className='m-2'>
          <div className='flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2 py-1.5 shadow-sm'>
            <button
              onClick={onFitViewClick}
              className='rounded p-1.5 text-slate-600 hover:bg-slate-100'
              title='Fit view'
            >
              <Maximize2 className='h-4 w-4' />
            </button>
            <div className='h-4 w-px bg-slate-200' />
            <button
              className='rounded p-1.5 text-slate-600 hover:bg-slate-100'
              title='Filters'
            >
              <Filter className='h-4 w-4' />
            </button>
          </div>
        </Panel>

        {/* Legend */}
        <Panel position='bottom-left' className='m-2'>
          <div className='rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-sm'>
            <div className='mb-1.5 text-xs font-semibold text-slate-700'>
              Status
            </div>
            <div className='flex flex-col gap-1.5 text-xs'>
              <div className='flex items-center gap-2'>
                <div className='h-2 w-2 rounded-full bg-green-500' />
                <span className='text-slate-600'>Success</span>
              </div>
              <div className='flex items-center gap-2'>
                <div className='h-2 w-2 rounded-full bg-red-500' />
                <span className='text-slate-600'>Failed</span>
              </div>
              <div className='flex items-center gap-2'>
                <div className='bg-brand h-2 w-2 rounded-full' />
                <span className='text-slate-600'>Building</span>
              </div>
            </div>
          </div>
        </Panel>

        {/* Close Button */}
        {onClose && (
          <Panel position='top-right' className='m-2'>
            <button
              onClick={onClose}
              className='rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50'
            >
              Close
            </button>
          </Panel>
        )}
      </ReactFlow>

      {/* Inspector Panel */}
      {selectedNode && (
        <LineageInspectorPanel
          node={selectedNode}
          onClose={() => setSelectedNode(null)}
        />
      )}

      {/* Close Button - Move inside ReactFlow */}
    </div>
  );
}

interface LineageGraphProps {
  sourceId: string;
  onClose?: () => void;
}

export function LineageGraph({ sourceId, onClose }: LineageGraphProps) {
  return (
    <ReactFlowProvider>
      <LineageGraphInner sourceId={sourceId} onClose={onClose} />
    </ReactFlowProvider>
  );
}
