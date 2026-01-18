'use client';

import { useEffect, useState, use, useRef } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowLeftIcon,
  FolderIcon,
  DocumentIcon,
  XMarkIcon,
  PlusIcon,
  ArrowUpTrayIcon
} from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';
import { PipelineOutputDrawer } from '@/features/pipelines/ui/PipelineOutputDrawer';

type TransformConfig = {
  column?: string;
  targetType?: string;
  condition?: string;
  [key: string]: unknown;
};

type PipelineNode = {
  id: string;
  name: string;
  type: 'dataset' | 'transform' | 'join' | 'union' | 'output';
  columnCount: number;
  x: number;
  y: number;
  // Transform 特定
  transformType?: string;
  transformConfig?: TransformConfig;
  // Join 特定
  joinConfig?: {
    leftDataset: string;
    rightDataset: string;
    joinCondition: { left: string; right: string };
    prefix?: string;
  };
  // 数据预览
  previewData?: unknown[];
};

type PipelineConnection = {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
  type: 'transform' | 'join' | 'union';
};

type ContextMenuOption = {
  id: string;
  label: string;
  icon: string;
  isHighlighted?: boolean;
};

type OutputKind = 'dataset' | 'object' | 'time-series';

const contextMenuOptions: ContextMenuOption[] = [
  { id: 'transform', label: 'Transform', icon: 'filter', isHighlighted: true },
  { id: 'split', label: 'Split', icon: 'split' },
  { id: 'join', label: 'Join', icon: 'join' },
  { id: 'union', label: 'Union', icon: 'union' },
  { id: 'use-llm', label: 'Use LLM', icon: 'llm' },
  { id: 'generate', label: 'Generate', icon: 'stars' },
  { id: 'explain', label: 'Explain', icon: 'bulb' },
  { id: 'add-output', label: 'Add output', icon: 'output' }
];

const buildSpeedrunNodes = (): PipelineNode[] => [
  {
    id: 'articles',
    name: 'Articles',
    type: 'dataset',
    columnCount: 2,
    x: 120,
    y: 220
  },
  {
    id: 'process-pdfs',
    name: 'Process PDFs',
    type: 'transform',
    columnCount: 5,
    x: 360,
    y: 220
  },
  {
    id: 'extract-chunks',
    name: 'Extract Chunks',
    type: 'transform',
    columnCount: 6,
    x: 600,
    y: 220
  },
  {
    id: 'create-chunk-id',
    name: 'Create Chunk ID',
    type: 'transform',
    columnCount: 7,
    x: 840,
    y: 220
  },
  {
    id: 'use-llm',
    name: 'Use LLM',
    type: 'transform',
    columnCount: 8,
    x: 1080,
    y: 220
  },
  {
    id: 'embed-chunks',
    name: 'Embed Chunks',
    type: 'transform',
    columnCount: 9,
    x: 1320,
    y: 220
  },
  {
    id: 'get-entities',
    name: 'Get Entities',
    type: 'transform',
    columnCount: 10,
    x: 1560,
    y: 220
  },
  {
    id: 'deduplicate-entities',
    name: 'Deduplicate Entities',
    type: 'transform',
    columnCount: 1,
    x: 1800,
    y: 220
  }
];

const buildSpeedrunConnections = (): PipelineConnection[] => [
  {
    id: 'conn-articles-process',
    sourceNodeId: 'articles',
    targetNodeId: 'process-pdfs',
    type: 'transform'
  },
  {
    id: 'conn-process-extract',
    sourceNodeId: 'process-pdfs',
    targetNodeId: 'extract-chunks',
    type: 'transform'
  },
  {
    id: 'conn-extract-create',
    sourceNodeId: 'extract-chunks',
    targetNodeId: 'create-chunk-id',
    type: 'transform'
  },
  {
    id: 'conn-create-llm',
    sourceNodeId: 'create-chunk-id',
    targetNodeId: 'use-llm',
    type: 'transform'
  },
  {
    id: 'conn-llm-embed',
    sourceNodeId: 'use-llm',
    targetNodeId: 'embed-chunks',
    type: 'transform'
  },
  {
    id: 'conn-embed-entities',
    sourceNodeId: 'embed-chunks',
    targetNodeId: 'get-entities',
    type: 'transform'
  },
  {
    id: 'conn-entities-dedupe',
    sourceNodeId: 'get-entities',
    targetNodeId: 'deduplicate-entities',
    type: 'transform'
  }
];

const speedrunOutputs = [
  {
    id: 'output-chunks',
    nodeId: 'embed-chunks',
    name: 'Chunks',
    status: 'pending' as const,
    kind: 'dataset' as const
  },
  {
    id: 'output-entities',
    nodeId: 'deduplicate-entities',
    name: 'Entities',
    status: 'pending' as const,
    kind: 'dataset' as const
  }
];

const transformTemplates = [
  {
    id: 'process-pdfs',
    name: 'Process PDFs',
    description: 'Extract text and normalize PDF content.',
    columnCount: 5
  },
  {
    id: 'extract-chunks',
    name: 'Extract Chunks',
    description: 'Chunk text into token-sized pieces.',
    columnCount: 6
  },
  {
    id: 'create-chunk-id',
    name: 'Create Chunk ID',
    description: 'Build a stable identifier for each chunk.',
    columnCount: 7
  },
  {
    id: 'embed-chunks',
    name: 'Embed Chunks',
    description: 'Generate embeddings from summaries.',
    columnCount: 9
  },
  {
    id: 'get-entities',
    name: 'Get Entities',
    description: 'Extract entities from the LLM response.',
    columnCount: 10
  },
  {
    id: 'deduplicate-entities',
    name: 'Deduplicate Entities',
    description: 'Keep a unique list of entities.',
    columnCount: 1
  }
];

const templateStepsMap: Record<
  string,
  { id: string; name: string; output?: string; details?: string }[]
> = {
  'process-pdfs': [
    {
      id: 'extract-text',
      name: 'Extract text from PDF',
      output: 'content',
      details: 'Raw text • media_reference'
    },
    {
      id: 'explode-position',
      name: 'Explode array with position',
      output: 'content',
      details: 'Array: content'
    },
    {
      id: 'extract-fields',
      name: 'Extract many struct fields',
      output: 'pageNumber, content',
      details: 'Locators: position, element'
    },
    {
      id: 'drop-timestamp',
      name: 'Drop columns',
      output: 'timestamp',
      details: 'Remove timestamp'
    }
  ],
  'extract-chunks': [
    {
      id: 'chunk-string',
      name: 'Chunk string',
      output: 'content',
      details: 'Chunk size 512 • overlap 0'
    },
    {
      id: 'explode-position',
      name: 'Explode array with position',
      output: 'content',
      details: 'Array: content'
    },
    {
      id: 'extract-fields',
      name: 'Extract many struct fields',
      output: 'chunkNumber, content',
      details: 'Locators: position, element'
    }
  ],
  'create-chunk-id': [
    {
      id: 'concat',
      name: 'Concatenate strings',
      output: 'chunkId',
      details: 'media_item_rid • pageNumber • chunkNumber'
    }
  ],
  'embed-chunks': [
    {
      id: 'get-summary',
      name: 'Get struct field',
      output: 'summary',
      details: 'Struct: response • summary'
    },
    {
      id: 'text-embeddings',
      name: 'Text to embeddings',
      output: 'embedding',
      details: 'Model: text-embedding-ada-002'
    },
    {
      id: 'drop-response',
      name: 'Drop columns',
      output: 'response',
      details: 'Remove response'
    }
  ],
  'get-entities': [
    {
      id: 'get-entities',
      name: 'Get struct field',
      output: 'entities',
      details: 'Struct: response • entities'
    },
    {
      id: 'explode-entities',
      name: 'Explode array',
      output: 'entityName',
      details: 'Array: entities'
    }
  ],
  'deduplicate-entities': [
    {
      id: 'select-columns',
      name: 'Select columns',
      output: 'entityName',
      details: 'Column subset'
    },
    {
      id: 'drop-duplicates',
      name: 'Drop duplicates',
      output: 'entityName',
      details: 'Column subset'
    }
  ]
};

export default function PipelineBuilderPage({
  params
}: {
  params: Promise<{ id: string; pipelineId: string }>;
}) {
  const { id, pipelineId } = use(params);
  const { t } = useI18n();
  const searchParams = useSearchParams();
  const canvasRef = useRef<HTMLElement>(null);
  const seededFromParams = useRef(false);
  const isSpeedrunPipeline = pipelineId === 'document-processing-transform';
  const [selectedNode, setSelectedNode] = useState<PipelineNode | null>(null);
  const [activeTopTab, setActiveTopTab] = useState<
    'graph' | 'proposals' | 'history'
  >('graph');
  const [isOutputDrawerOpen, setIsOutputDrawerOpen] = useState(false);
  const [isDeployDrawerOpen, setIsDeployDrawerOpen] = useState(false);
  const [isAddDataModalOpen, setIsAddDataModalOpen] = useState(false);
  const [isTransformDrawerOpen, setIsTransformDrawerOpen] = useState(false);
  const [isLlmDrawerOpen, setIsLlmDrawerOpen] = useState(false);
  const [isJoinDrawerOpen, setIsJoinDrawerOpen] = useState(false);
  const [isUnionDrawerOpen, setIsUnionDrawerOpen] = useState(false);
  const [foundrySelection, setFoundrySelection] = useState('articles');
  const [pendingFoundryItems, setPendingFoundryItems] = useState<string[]>([]);
  const [isRenameModalOpen, setIsRenameModalOpen] = useState(false);
  const [isTimeSeriesModalOpen, setIsTimeSeriesModalOpen] = useState(false);
  const [outputKind, setOutputKind] = useState<OutputKind>('dataset');
  const [unionSelectedDatasets, setUnionSelectedDatasets] = useState<string[]>(
    []
  );
  const [renamingNodeId, setRenamingNodeId] = useState<string | null>(null);
  const [newNodeName, setNewNodeName] = useState('');
  const [timeSeriesName, setTimeSeriesName] = useState('');
  const [timeSeriesId, setTimeSeriesId] = useState('');
  const [timeSeriesTimeColumn, setTimeSeriesTimeColumn] = useState('');
  const [timeSeriesValueColumn, setTimeSeriesValueColumn] = useState('');
  const [selectedTransform, setSelectedTransform] = useState<string | null>(
    null
  );
  const [transformConfig, setTransformConfig] = useState<TransformConfig>({});
  const defaultLlmPrompt = `Your task is to summarize a short text snippet from a scientific article, and extract a list of entities mentioned.

The list of entities could be of any one of the following categories:
- "biological specimens" - For example: neuron, liver, human, etc...
- "harmful agents" - For example: e coli, coronavirus, alcohol, etc...
- "healthcare organizations" - For example: Center for Disease Control, National Institute of Health, or pharma companies...
- "treatments" - For example: paracetamol, penicillin, etc...
- "symptoms" - For example: cough, fever, nausea, etc ...
Please do not include any entities that don't fall in any of the above categories. If the text contains no relevant entities, return an empty list.

Make sure each item in the list of entities refers to only one entity in the singular form without any adjective prefixes or explanation.
So I expect the entity to be "T Cell" instead of "inactive T Cells and B Cells".

It is very important that there are no duplicates in your final list of entities!`;
  const [llmPrompt, setLlmPrompt] = useState(defaultLlmPrompt);
  const [llmInputColumn] = useState('content');
  const [llmOutputName, setLlmOutputName] = useState('response');
  const [llmOutputSchema] = useState('summary: string, entities: string[]');
  const [llmModel, setLlmModel] = useState('gpt-4o');
  const [joinRightDataset, setJoinRightDataset] = useState<string>('');
  const [joinLeftColumn, setJoinLeftColumn] = useState<string>('');
  const [joinRightColumn, setJoinRightColumn] = useState<string>('');
  const [joinPrefix, setJoinPrefix] = useState<string>('');
  const [contextMenu, setContextMenu] = useState<{
    nodeId: string;
    x: number;
    y: number;
  } | null>(null);
  const [draggingNode, setDraggingNode] = useState<{
    nodeId: string;
    offsetX: number;
    offsetY: number;
  } | null>(null);

  const [uploadFiles, setUploadFiles] = useState<File[]>([]);
  const [uploadType, setUploadType] = useState<'structured' | 'unstructured'>(
    'structured'
  );

  const foundryDataOptions = [
    {
      id: 'articles',
      name: 'Articles',
      resourceType: 'Media set',
      columnCount: 2,
      location: 'Speedrun: Your First E2E AIP Workflow'
    }
  ];

  const [nodes, setNodes] = useState<PipelineNode[]>(() =>
    isSpeedrunPipeline ? buildSpeedrunNodes() : []
  );
  const [connections, setConnections] = useState<PipelineConnection[]>(() =>
    isSpeedrunPipeline ? buildSpeedrunConnections() : []
  );
  const [outputs, setOutputs] = useState<
    {
      id: string;
      nodeId: string;
      name: string;
      status: 'pending' | 'deployed';
      kind: OutputKind;
      config?: {
        seriesId?: string;
        timeColumn?: string;
        valueColumn?: string;
      };
    }[]
  >(() => (isSpeedrunPipeline ? speedrunOutputs : []));

  useEffect(() => {
    if (seededFromParams.current) return;
    if (isSpeedrunPipeline) return;
    const datasetParam = searchParams.get('datasets');
    if (!datasetParam) return;

    let parsed: Array<{
      id?: string;
      name?: string;
      resourceType?: string;
      type?: string;
    }> = [];
    try {
      parsed = JSON.parse(decodeURIComponent(datasetParam));
    } catch {
      try {
        parsed = JSON.parse(datasetParam);
      } catch {
        parsed = [];
      }
    }

    if (!Array.isArray(parsed) || parsed.length === 0) return;

    const seededNodes: PipelineNode[] = parsed.map((item, index) => ({
      id: item.id || `dataset-${index}-${Date.now()}`,
      name: item.name || `Dataset ${index + 1}`,
      type: 'dataset',
      columnCount: item.resourceType === 'Media Set' ? 2 : 6,
      x: 120 + (index % 3) * 240,
      y: 120 + Math.floor(index / 3) * 180
    }));

    setNodes(seededNodes);
    seededFromParams.current = true;
  }, [isSpeedrunPipeline, searchParams]);

  // 计算连接点坐标
  const getConnectionPoint = (node: PipelineNode) => {
    return {
      x: node.x + 200, // 节点宽度约200px，连接点在右侧
      y: node.y + 40 // 节点高度约80px，连接点在中间
    };
  };

  // 渲染连接线
  const renderConnections = () => {
    return connections.map((conn) => {
      const sourceNode = nodes.find((n) => n.id === conn.sourceNodeId);
      const targetNode = nodes.find((n) => n.id === conn.targetNodeId);

      if (!sourceNode || !targetNode) return null;

      const sourcePoint = getConnectionPoint(sourceNode);
      const targetPoint = getConnectionPoint(targetNode);

      // 计算控制点，使连接线更平滑
      const dx = targetPoint.x - sourcePoint.x;
      const controlX1 = sourcePoint.x + Math.max(50, dx * 0.5);
      const controlX2 = targetPoint.x - Math.max(50, dx * 0.5);

      const path = `M ${sourcePoint.x} ${sourcePoint.y} C ${controlX1} ${sourcePoint.y}, ${controlX2} ${targetPoint.y}, ${targetPoint.x} ${targetPoint.y}`;

      // 根据连接类型选择样式
      const strokeDasharray =
        conn.type === 'join' ? '5,5' : conn.type === 'union' ? '2,2' : '0';

      return (
        <path
          key={conn.id}
          d={path}
          fill='none'
          stroke='#64748b'
          strokeWidth='2'
          strokeDasharray={strokeDasharray}
          className='pointer-events-none'
        />
      );
    });
  };

  const handleNodeMouseDown = (node: PipelineNode, e: React.MouseEvent) => {
    // 如果点击的是连接点，不启动拖拽，让它处理点击事件
    if ((e.target as HTMLElement).closest('[data-connection-point]')) {
      return;
    }

    e.stopPropagation();
    const nodeElement = e.currentTarget as HTMLElement;
    const rect = nodeElement.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;

    setDraggingNode({
      nodeId: node.id,
      offsetX,
      offsetY
    });
    setSelectedNode(node);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!draggingNode) return;

    const canvas = e.currentTarget as HTMLElement;
    const canvasRect = canvas.getBoundingClientRect();
    const newX = e.clientX - canvasRect.left - draggingNode.offsetX;
    const newY = e.clientY - canvasRect.top - draggingNode.offsetY;

    setNodes((prevNodes) =>
      prevNodes.map((node) =>
        node.id === draggingNode.nodeId
          ? { ...node, x: Math.max(0, newX), y: Math.max(0, newY) }
          : node
      )
    );
  };

  const handleMouseUp = () => {
    setDraggingNode(null);
  };

  const handleNodeClick = (node: PipelineNode, e: React.MouseEvent) => {
    // 如果刚刚拖拽过，不显示上下文菜单
    if (draggingNode && draggingNode.nodeId === node.id) {
      return;
    }

    e.stopPropagation();
    const canvas = e.currentTarget.closest('main');
    if (canvas) {
      const canvasRect = canvas.getBoundingClientRect();
      const nodeElement = e.currentTarget as HTMLElement;
      const nodeRect = nodeElement.getBoundingClientRect();

      // 检查是否点击的是连接点
      const connectionPoint = (e.target as HTMLElement).closest(
        '[data-connection-point]'
      );
      if (connectionPoint) {
        setContextMenu({
          nodeId: node.id,
          x: nodeRect.right - canvasRect.left + 10,
          y: nodeRect.top - canvasRect.top
        });
      } else {
        setSelectedNode(node);
      }
    }
  };

  const handleContextMenuAction = (optionId: string, nodeId: string) => {
    const node = nodes.find((n) => n.id === nodeId);
    if (!node) return;

    setContextMenu(null);

    switch (optionId) {
      case 'transform':
      case 'split':
        setIsTransformDrawerOpen(true);
        setSelectedNode(node);
        break;
      case 'use-llm':
        setSelectedNode(node);
        setIsLlmDrawerOpen(true);
        break;
      case 'join':
        setIsJoinDrawerOpen(true);
        setSelectedNode(node);
        break;
      case 'union':
        setIsUnionDrawerOpen(true);
        setSelectedNode(node);
        setUnionSelectedDatasets([nodeId]);
        break;
      case 'add-output':
        setSelectedNode(node);
        setOutputKind('dataset');
        setIsOutputDrawerOpen(true);
        break;
      default:
        break;
    }
  };

  const handleRenameSubmit = () => {
    if (renamingNodeId && newNodeName.trim()) {
      setNodes((prev) =>
        prev.map((node) =>
          node.id === renamingNodeId
            ? { ...node, name: newNodeName.trim() }
            : node
        )
      );
      setIsRenameModalOpen(false);
      setRenamingNodeId(null);
      setNewNodeName('');
    }
  };

  const closeTimeSeriesModal = () => {
    setIsTimeSeriesModalOpen(false);
    setTimeSeriesName('');
    setTimeSeriesId('');
    setTimeSeriesTimeColumn('');
    setTimeSeriesValueColumn('');
  };

  const handleTimeSeriesSubmit = () => {
    if (!selectedNode) return;
    if (
      !timeSeriesName.trim() ||
      !timeSeriesId.trim() ||
      !timeSeriesTimeColumn.trim() ||
      !timeSeriesValueColumn.trim()
    ) {
      return;
    }

    const newOutput = {
      id: `output-${Date.now()}`,
      nodeId: selectedNode.id,
      name: timeSeriesName.trim(),
      status: 'pending' as const,
      kind: 'time-series' as const,
      config: {
        seriesId: timeSeriesId.trim(),
        timeColumn: timeSeriesTimeColumn.trim(),
        valueColumn: timeSeriesValueColumn.trim()
      }
    };

    setOutputs((prev) => [...prev, newOutput]);
    setNodes((prev) =>
      prev.map((node) =>
        node.id === selectedNode.id
          ? { ...node, type: 'output' as const }
          : node
      )
    );
    closeTimeSeriesModal();
  };

  const handleCreateOutput = (name: string) => {
    if (!selectedNode) return;
    const outputName = name.trim() || selectedNode.name;
    const newOutput = {
      id: `output-${Date.now()}`,
      nodeId: selectedNode.id,
      name: outputName,
      status: 'pending' as const,
      kind: outputKind
    };
    setOutputs((prev) => [...prev, newOutput]);
    setNodes((prev) =>
      prev.map((node) =>
        node.id === selectedNode.id
          ? { ...node, type: 'output' as const }
          : node
      )
    );
    setIsOutputDrawerOpen(false);
  };

  const handleAddData = () => {
    setIsAddDataModalOpen(true);
  };

  const openFilePicker = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.accept = '.parquet,.csv,.json,.pdf';
    input.onchange = (e) =>
      handleFileUpload((e.target as HTMLInputElement).files);
    input.click();
    setUploadType('unstructured');
  };

  const handleAddDataSubmit = () => {
    if (uploadFiles.length > 0) {
      handleUploadSubmit();
      return;
    }
    handleAddFoundryData();
  };

  const handleAddFoundryData = () => {
    const selectionId = pendingFoundryItems[0] || foundrySelection;
    const selected = foundryDataOptions.find((item) => item.id === selectionId);
    if (!selected) return;
    const newNode: PipelineNode = {
      id: `foundry-${selected.id}-${Date.now()}`,
      name: selected.name,
      type: 'dataset',
      columnCount: selected.columnCount,
      x: 160,
      y: 140
    };
    setNodes((prev) => [...prev, newNode]);
    setPendingFoundryItems([]);
    setIsAddDataModalOpen(false);
  };

  const handleFileUpload = (files: FileList | null) => {
    if (!files) return;
    const fileArray = Array.from(files);
    setUploadFiles(fileArray);
  };

  const handleUploadSubmit = () => {
    if (uploadFiles.length === 0) return;

    if (uploadType === 'unstructured') {
      const newNode: PipelineNode = {
        id: `media-set-${Date.now()}`,
        name: 'Articles',
        type: 'dataset',
        columnCount: 2,
        x: 120,
        y: 120
      };
      setNodes((prev) => [...prev, newNode]);
    } else {
      // 为每个上传的文件创建节点
      uploadFiles.forEach((file, index) => {
        const newNode: PipelineNode = {
          id: `node-${Date.now()}-${index}`,
          name: file.name.replace(/\.[^/.]+$/, ''), // 移除扩展名
          type: 'dataset',
          columnCount: 0, // 实际应该从文件推断
          x: 100 + index * 250,
          y: 100 + (index % 2) * 200
        };
        setNodes((prev) => [...prev, newNode]);
      });
    }
    setUploadFiles([]);
    setUploadType('structured');
    setPendingFoundryItems([]);
    setIsAddDataModalOpen(false);
  };

  const handleCanvasClick = () => {
    if (!draggingNode) {
      setSelectedNode(null);
      setContextMenu(null);
    }
  };

  const pipelineName =
    pipelineId === 'document-processing-transform' ||
    pipelineId === 'new-pipeline'
      ? 'Document Processing Transform'
      : 'Pipeline Builder';
  const selectedTemplate = selectedTransform
    ? transformTemplates.find((template) => template.id === selectedTransform)
    : null;
  const selectedTemplateSteps = selectedTransform
    ? (templateStepsMap[selectedTransform] ?? [])
    : [];
  const showEmptyState = nodes.length === 0;
  const previewColumns = [
    { key: 'response', type: 'Struct' },
    { key: 'chunkId', type: 'String' },
    { key: 'chunkNumber', type: 'Integer' },
    { key: 'content', type: 'String' },
    { key: 'pageNumber', type: 'Integer' },
    { key: 'path', type: 'String' },
    { key: 'media_reference', type: 'Media reference' },
    { key: 'media_item_rid', type: 'String' }
  ];
  const previewRows = Array.from({ length: 10 }, (_, index) => {
    const samples = [
      '2020, coinciding with...',
      'Morbidity and Mortality...',
      'Self-reported race...',
      'Surveillance System...',
      'TB case counts and reporting...'
    ];
    const sampleIndex = index % samples.length;
    const itemId = `ri.mio.main.media-item.${(1000 + index).toString(16)}`;
    return {
      response:
        '{"summary":"The text discusses...","entities":["tuberculosis"]}',
      chunkId: itemId,
      chunkNumber: index,
      content: samples[sampleIndex],
      pageNumber: 1,
      path: 'Tuberculosis_in_the_United_States_2023.pdf',
      media_reference: '{"mimeType":"application/pdf"}',
      media_item_rid: itemId
    };
  });

  return (
    <div className='flex h-screen flex-col bg-slate-50'>
      {/* 顶部导航栏 */}
      <header className='border-b border-slate-200 bg-white px-4 py-2 shadow-sm'>
        <div className='flex items-center justify-between gap-4'>
          <div className='flex items-center gap-4'>
            <Link
              href={`/app/projects/${id}`}
              className='rounded p-1 hover:bg-slate-100'
            >
              <ArrowLeftIcon className='h-5 w-5 text-slate-600' />
            </Link>
            <h1 className='text-lg font-semibold text-slate-900'>
              {pipelineName}{' '}
              <span className='text-sm font-normal text-slate-500'>
                ({pipelineId})
              </span>
            </h1>
          </div>
          <div className='flex items-center gap-2 text-xs'>
            <span className='rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-slate-700'>
              {t('Main', '主分支')}
            </span>
            <button
              onClick={handleAddData}
              className='flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50'
            >
              <PlusIcon className='h-4 w-4' />
              {t('Add Data', '添加数据')}
            </button>
            <button className='rounded-md border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50'>
              {t('Save', '保存')}
            </button>
            <button className='rounded-md border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50'>
              {t('Propose', '提议')}
            </button>
            <button
              className='bg-brand rounded-md px-3 py-1.5 font-medium text-white shadow-sm hover:bg-blue-600'
              onClick={() => setIsDeployDrawerOpen(true)}
            >
              {t('Deploy', '部署')}
            </button>
            <button className='rounded-md border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50'>
              {t('Share', '分享')}
            </button>
          </div>
        </div>
        <div className='mt-2 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-2'>
          <div className='flex gap-1 rounded-md border border-slate-200 bg-slate-50 p-1'>
            <button
              onClick={() => setActiveTopTab('graph')}
              className={`rounded px-3 py-1 text-xs font-medium transition ${
                activeTopTab === 'graph'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:bg-white'
              }`}
            >
              {t('Graph', '图表')}
            </button>
            <button
              onClick={() => setActiveTopTab('proposals')}
              className={`rounded px-3 py-1 text-xs font-medium transition ${
                activeTopTab === 'proposals'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:bg-white'
              }`}
            >
              {t('Proposals', '提议')}
            </button>
            <button
              onClick={() => setActiveTopTab('history')}
              className={`rounded px-3 py-1 text-xs font-medium transition ${
                activeTopTab === 'history'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:bg-white'
              }`}
            >
              {t('History', '历史')}
            </button>
          </div>
          <div className='flex items-center gap-2 text-xs text-slate-600'>
            <span className='rounded px-2 py-1 hover:bg-slate-100'>File</span>
            <span className='rounded px-2 py-1 hover:bg-slate-100'>
              Settings
            </span>
            <span className='rounded px-2 py-1 hover:bg-slate-100'>Help</span>
            <span className='rounded bg-slate-100 px-2 py-1 font-medium text-slate-800'>
              Batch
            </span>
          </div>
        </div>
      </header>

      <div className='flex flex-1 overflow-hidden'>
        {/* 左侧工具栏 */}
        <aside className='w-12 border-r border-slate-200 bg-white p-2'>
          <div className='space-y-2'>
            <button className='flex h-10 w-10 items-center justify-center rounded hover:bg-slate-100'>
              <svg
                className='h-5 w-5 text-slate-600'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z'
                />
              </svg>
            </button>
            <button className='flex h-10 w-10 items-center justify-center rounded hover:bg-slate-100'>
              <svg
                className='h-5 w-5 text-slate-600'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122'
                />
              </svg>
            </button>
            <button className='flex h-10 w-10 items-center justify-center rounded hover:bg-slate-100'>
              <FolderIcon className='h-5 w-5 text-slate-600' />
            </button>
            <button className='flex h-10 w-10 items-center justify-center rounded hover:bg-slate-100'>
              <DocumentIcon className='h-5 w-5 text-slate-600' />
            </button>
          </div>
        </aside>

        {/* 主画布区域 */}
        <main
          ref={canvasRef}
          className='relative flex-1 overflow-auto bg-slate-100'
          onClick={handleCanvasClick}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {showEmptyState ? (
            <div className='flex h-full items-center justify-center p-8'>
              <div className='w-full max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm'>
                <div className='flex items-center justify-between'>
                  <div>
                    <h3 className='text-lg font-semibold text-slate-900'>
                      {t(
                        'Welcome to Pipeline Builder',
                        '欢迎使用 Pipeline Builder'
                      )}
                    </h3>
                    <p className='mt-1 text-xs text-slate-500'>
                      {t(
                        'Get started by adding datasets, then define transform logic to derive target outputs.',
                        '从添加数据集开始，然后定义转换逻辑以生成目标输出。'
                      )}
                    </p>
                  </div>
                  <button className='rounded-md border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600'>
                    {t('Take a tour', '新手引导')}
                  </button>
                </div>
                <div className='mt-5 space-y-2'>
                  <button
                    onClick={() => {
                      setIsAddDataModalOpen(true);
                    }}
                    className='flex w-full items-center gap-3 rounded-md border border-blue-200 bg-blue-50 px-4 py-3 text-left'
                  >
                    <span className='rounded bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-700'>
                      DF
                    </span>
                    <div>
                      <p className='text-sm font-medium text-slate-900'>
                        {t('Add Foundry data', '添加 Foundry 数据')}
                      </p>
                      <p className='text-xs text-slate-500'>
                        {t(
                          'Recommended if you have already ingested data into Foundry.',
                          '推荐：已在 Foundry 中导入数据'
                        )}
                      </p>
                    </div>
                  </button>
                  <button className='flex w-full items-center gap-3 rounded-md border border-slate-200 bg-white px-4 py-3 text-left'>
                    <span className='rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600'>
                      AD
                    </span>
                    <div>
                      <p className='text-sm font-medium text-slate-900'>
                        {t('Add data to Foundry', '将数据添加到 Foundry')}
                      </p>
                      <p className='text-xs text-slate-500'>
                        {t(
                          'Import data from outside Foundry and start using it now.',
                          '从外部导入数据并立即使用'
                        )}
                      </p>
                    </div>
                  </button>
                  <button
                    onClick={openFilePicker}
                    className='flex w-full items-center gap-3 rounded-md border border-slate-200 bg-white px-4 py-3 text-left'
                  >
                    <span className='rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600'>
                      UP
                    </span>
                    <div>
                      <p className='text-sm font-medium text-slate-900'>
                        {t('Upload from your computer', '从你的电脑上传')}
                      </p>
                      <p className='text-xs text-slate-500'>
                        {t(
                          'Recommended if you have sample data available locally.',
                          '推荐：本地已有样本数据'
                        )}
                      </p>
                    </div>
                  </button>
                  <button className='flex w-full items-center gap-3 rounded-md border border-slate-200 bg-white px-4 py-3 text-left'>
                    <span className='rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600'>
                      TXT
                    </span>
                    <div>
                      <p className='text-sm font-medium text-slate-900'>
                        {t('Manually enter data', '手动输入数据')}
                      </p>
                      <p className='text-xs text-slate-500'>
                        {t(
                          'Recommended if you do not have data available to import.',
                          '推荐：暂无可导入数据'
                        )}
                      </p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <svg
                className='pointer-events-none absolute inset-0'
                style={{ width: '100%', height: '100%' }}
              >
                {renderConnections()}
              </svg>

              {nodes.map((node) => (
                <div
                  key={node.id}
                  className='absolute'
                  style={{ left: `${node.x}px`, top: `${node.y}px` }}
                >
                  <div
                    onMouseDown={(e) => handleNodeMouseDown(node, e)}
                    onClick={(e) => handleNodeClick(node, e)}
                    className={`group relative rounded-lg border-2 bg-white p-3 text-left shadow-sm transition-all hover:shadow-md ${
                      draggingNode?.nodeId === node.id
                        ? 'cursor-grabbing shadow-lg'
                        : 'cursor-grab'
                    } ${
                      node.type === 'transform'
                        ? 'border-blue-500'
                        : node.type === 'join'
                          ? 'border-green-500'
                          : node.type === 'union'
                            ? 'border-orange-500'
                            : node.type === 'output'
                              ? 'border-purple-500'
                              : 'border-slate-300'
                    }`}
                    style={{ minWidth: '200px' }}
                  >
                    <div className='flex items-start gap-3 text-left'>
                      <div
                        className={`mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded ${
                          node.type === 'transform'
                            ? 'bg-blue-100'
                            : node.type === 'join'
                              ? 'bg-green-100'
                              : node.type === 'union'
                                ? 'bg-orange-100'
                                : node.type === 'output'
                                  ? 'bg-purple-100'
                                  : 'bg-blue-100'
                        }`}
                      >
                        {node.type === 'transform' ? (
                          <svg
                            className='h-5 w-5 text-blue-600'
                            fill='none'
                            stroke='currentColor'
                            viewBox='0 0 24 24'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth={2}
                              d='M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z'
                            />
                          </svg>
                        ) : node.type === 'join' ? (
                          <div className='relative h-5 w-5'>
                            <div className='absolute h-4 w-4 rounded border-2 border-green-600'></div>
                            <div className='absolute top-1 left-1 h-4 w-4 rounded border-2 border-green-600'></div>
                          </div>
                        ) : (
                          <svg
                            className='h-5 w-5 text-blue-600'
                            fill='currentColor'
                            viewBox='0 0 20 20'
                          >
                            <path d='M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z' />
                          </svg>
                        )}
                      </div>
                      <div className='min-w-0 flex-1 text-left'>
                        <p className='truncate text-left text-sm font-medium text-slate-900'>
                          {node.name}
                        </p>
                        <p className='mt-0.5 text-left text-xs text-slate-600'>
                          {node.columnCount} {t('columns', '列')}
                        </p>
                      </div>
                    </div>

                    <div className='absolute top-1/2 right-0 flex translate-x-1/2 -translate-y-1/2 items-center'>
                      <div className='absolute top-0 right-8 flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full bg-slate-200'>
                        <svg
                          className='h-2.5 w-2.5 text-slate-600'
                          fill='currentColor'
                          viewBox='0 0 20 20'
                        >
                          <path d='M9 2a1 1 0 000 2h2a1 1 0 100-2H9z' />
                          <path
                            fillRule='evenodd'
                            d='M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z'
                            clipRule='evenodd'
                          />
                        </svg>
                      </div>
                      <div className='absolute top-0 right-5 h-6 w-px -translate-y-1/2 bg-slate-300'></div>
                      <div
                        data-connection-point
                        className='h-3.5 w-3.5 cursor-pointer rounded-full border-2 border-white bg-slate-500 shadow-md transition-colors hover:bg-slate-600'
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNodeClick(node, e);
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}

              <div className='absolute bottom-4 left-1/2 -translate-x-1/2 rounded-lg bg-blue-100 px-4 py-2 text-sm text-blue-900 shadow-md'>
                {t(
                  'Click a dataset node and select an action (Transform, Join, or Union) to transform your data.',
                  '点击数据集节点并选择操作（转换、连接或联合）以转换数据。'
                )}
              </div>
            </>
          )}

          {/* 上下文菜单 */}
          {contextMenu && (
            <>
              <div
                className='absolute inset-0 z-40'
                onClick={() => setContextMenu(null)}
              />
              <div
                className='absolute z-50 rounded-lg border border-slate-200 bg-white shadow-xl'
                style={{
                  left: `${contextMenu.x}px`,
                  top: `${contextMenu.y}px`
                }}
              >
                <div className='py-1'>
                  {contextMenuOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() =>
                        handleContextMenuAction(option.id, contextMenu.nodeId)
                      }
                      onMouseEnter={(e) => {
                        if (!option.isHighlighted) {
                          e.currentTarget.classList.add('bg-slate-100');
                        }
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.classList.remove('bg-slate-100');
                      }}
                      className={`group relative flex w-full items-center gap-3 px-4 py-2 text-left text-sm transition-colors ${
                        option.isHighlighted
                          ? 'bg-slate-100 text-slate-900'
                          : 'text-slate-700'
                      }`}
                    >
                      {/* 图标 */}
                      <div className='flex-shrink-0'>
                        {option.icon === 'filter' && (
                          <svg
                            className='h-4 w-4 text-slate-600'
                            fill='none'
                            stroke='currentColor'
                            viewBox='0 0 24 24'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth={2}
                              d='M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z'
                            />
                          </svg>
                        )}
                        {option.icon === 'split' && (
                          <svg
                            className='h-4 w-4 text-emerald-600'
                            fill='none'
                            stroke='currentColor'
                            viewBox='0 0 24 24'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth={2}
                              d='M7 7h4m-4 10h4m0-10l4 5-4 5'
                            />
                          </svg>
                        )}
                        {option.icon === 'llm' && (
                          <svg
                            className='h-4 w-4 text-slate-600'
                            fill='currentColor'
                            viewBox='0 0 20 20'
                          >
                            <path d='M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z' />
                          </svg>
                        )}
                        {option.icon === 'join' && (
                          <div className='relative h-4 w-4'>
                            <div className='absolute h-3 w-3 rounded border-2 border-blue-500'></div>
                            <div className='absolute top-1 left-1 h-3 w-3 rounded border-2 border-blue-500'></div>
                          </div>
                        )}
                        {option.icon === 'union' && (
                          <div className='flex h-4 w-4 items-center justify-center'>
                            <div className='h-3 w-3 rounded border-2 border-red-500 bg-red-500'>
                              <svg
                                className='h-full w-full text-white'
                                fill='none'
                                stroke='currentColor'
                                viewBox='0 0 24 24'
                              >
                                <path
                                  strokeLinecap='round'
                                  strokeLinejoin='round'
                                  strokeWidth={3}
                                  d='M12 6v6m0 0v6m0-6h6m-6 0H6'
                                />
                              </svg>
                            </div>
                          </div>
                        )}
                        {option.icon === 'stars' && (
                          <div className='flex h-4 w-4 items-center justify-center'>
                            <svg
                              className='h-3 w-3 text-blue-500'
                              fill='currentColor'
                              viewBox='0 0 20 20'
                            >
                              <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
                            </svg>
                          </div>
                        )}
                        {option.icon === 'bulb' && (
                          <svg
                            className='h-4 w-4 text-blue-400'
                            fill='currentColor'
                            viewBox='0 0 20 20'
                          >
                            <path d='M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z' />
                            <path d='M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z' />
                          </svg>
                        )}
                        {option.icon === 'output' && (
                          <div className='flex h-4 w-4 items-center justify-center'>
                            <div className='flex h-4 w-4 items-center justify-center rounded-full border border-amber-400 text-amber-500'>
                              <span className='text-[10px] font-bold'>+</span>
                            </div>
                          </div>
                        )}
                      </div>
                      <span>{t(option.label, option.label)}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </main>

        {/* 右侧输出面板 */}
        <aside className='border-border bg-card w-64 border-l p-4'>
          <h2 className='text-foreground mb-2 text-sm font-semibold'>
            {t('Pipeline outputs', '数据管道输出')}
          </h2>
          <p className='text-muted-foreground mb-4 text-xs'>
            {t(
              'Pipeline outputs are the artifacts your pipeline builds. Pipeline Builder ensures all outputs are defined, healthy, and ready to deploy.',
              '数据管道输出是您的管道构建的产物。Pipeline Builder 确保所有输出都已定义、健康并准备好部署。'
            )}
          </p>
          <button
            className='bg-primary text-primary-foreground hover:bg-primary/90 w-full rounded-md px-3 py-2 text-xs font-medium shadow-sm'
            onClick={() => {
              if (selectedNode) {
                setOutputKind('object');
                setIsOutputDrawerOpen(true);
              } else {
                // 如果没有选中节点，显示选择节点的提示
                alert(t('Please select a node first', '请先选择一个节点'));
              }
            }}
          >
            {t('Add pipeline output', '添加数据管道输出')}
          </button>

          {outputs.length > 0 && (
            <div className='mt-4 space-y-2'>
              <p className='text-muted-foreground text-xs font-medium'>
                {t('Outputs', '输出')} ({outputs.length}):
              </p>
              {outputs.map((output) => {
                nodes.find((n) => n.id === output.nodeId);
                return (
                  <div
                    key={output.id}
                    className='border-border bg-card flex items-center justify-between rounded-md border px-2 py-1.5'
                  >
                    <div className='min-w-0 flex-1'>
                      <p className='text-foreground truncate text-xs font-medium'>
                        {output.name}
                      </p>
                      <p className='text-muted-foreground text-[10px]'>
                        {output.status === 'deployed'
                          ? t('Deployed', '已部署')
                          : t('Pending', '待处理')}
                        {' • '}
                        {output.kind === 'time-series'
                          ? t('Time series', '时间序列')
                          : output.kind === 'dataset'
                            ? t('Dataset', '数据集')
                            : t('Object type', '对象类型')}
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        setOutputs((prev) =>
                          prev.filter((o) => o.id !== output.id)
                        )
                      }
                      className='text-muted-foreground hover:text-foreground ml-2'
                    >
                      <XMarkIcon className='h-3.5 w-3.5' />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </aside>
      </div>

      {/* 底部预览面板 */}
      {selectedNode && !showEmptyState && (
        <div className='border-t border-slate-200 bg-white'>
          <div className='flex h-72'>
            <div className='w-72 border-r border-slate-200 p-4'>
              <div className='flex gap-2 border-b border-slate-200 pb-2 text-xs'>
                <button className='rounded bg-blue-50 px-2 py-1 font-medium text-blue-700'>
                  {t('Selection preview', '选择预览')}
                </button>
                <button className='rounded px-2 py-1 text-slate-500 hover:bg-slate-100'>
                  {t('Preview', '预览')}
                </button>
                <button className='rounded px-2 py-1 text-slate-500 hover:bg-slate-100'>
                  {t('Suggestions', '建议')}
                </button>
              </div>
              <div className='mt-3 flex items-center justify-between text-xs text-slate-500'>
                <span>{t('Display media', '显示媒体')}</span>
                <div className='h-4 w-7 rounded-full bg-slate-200'></div>
              </div>
              <div className='mt-3 flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-xs text-slate-500'>
                <span className='text-slate-400'>Q</span>
                {t('Search columns...', '搜索列...')}
              </div>
              <div className='mt-3 space-y-2 text-xs text-slate-700'>
                {previewColumns.map((column) => (
                  <div
                    key={column.key}
                    className='flex items-center justify-between'
                  >
                    <span>{column.key}</span>
                    <span className='text-[11px] text-slate-400'>
                      {column.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className='flex-1 overflow-auto p-4'>
              <div className='mb-3 flex items-center justify-between text-xs text-slate-500'>
                <div className='flex items-center gap-2'>
                  <span>{t('Previewing 10 rows', '预览 10 行')}</span>
                  <span>•</span>
                  <span>
                    {previewColumns.length} {t('columns', '列')}
                  </span>
                </div>
                <div className='flex items-center gap-2'>
                  <button className='rounded-md border border-slate-200 bg-white px-2 py-1 text-xs'>
                    {t('Selection preview', '选择预览')}
                  </button>
                </div>
              </div>
              <div className='overflow-x-auto rounded-lg border border-slate-200'>
                <table className='min-w-full text-left text-xs text-slate-700'>
                  <thead className='bg-slate-50'>
                    <tr>
                      {previewColumns.map((column) => (
                        <th
                          key={column.key}
                          className='px-3 py-2 font-semibold text-slate-500'
                        >
                          {column.key}{' '}
                          <span className='text-[10px] text-slate-400'>
                            {column.type}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {previewRows.map((row, idx) => (
                      <tr key={idx} className='border-t border-slate-200'>
                        {previewColumns.map((column) => (
                          <td
                            key={column.key}
                            className='max-w-[180px] truncate px-3 py-2'
                          >
                            {row[column.key as keyof typeof row]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      <PipelineOutputDrawer
        open={isOutputDrawerOpen}
        selectedNode={selectedNode}
        onClose={() => setIsOutputDrawerOpen(false)}
        onCreateOutput={handleCreateOutput}
        t={t}
      />

      {/* 部署抽屉 */}
      {isDeployDrawerOpen && (
        <>
          <div
            className='fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[1px]'
            onClick={() => setIsDeployDrawerOpen(false)}
          />
          <div className='fixed top-0 right-0 z-50 flex h-full w-[420px] flex-col border-l border-slate-200 bg-white shadow-2xl'>
            <div className='flex items-start justify-between border-b border-slate-200 px-5 py-4'>
              <div>
                <h3 className='text-lg font-semibold text-slate-900'>
                  {t('Deploy this pipeline', '部署此数据管道')}
                </h3>
                <p className='text-xs text-slate-500'>
                  {t(
                    'Update pipeline logic and build target outputs.',
                    '更新数据管道逻辑并构建目标输出。'
                  )}
                </p>
                <p className='mt-2 text-xs text-slate-600'>
                  {t('Last deployment:', '最后部署：')}{' '}
                  <span className='font-semibold text-slate-900'>
                    {t('None', '无')}
                  </span>
                </p>
              </div>
              <button
                className='rounded p-1 text-slate-500 hover:bg-slate-100'
                onClick={() => setIsDeployDrawerOpen(false)}
                aria-label='Close deploy drawer'
              >
                <XMarkIcon className='h-5 w-5' />
              </button>
            </div>

            <div className='flex items-center border-b border-slate-200 px-5'>
              {[t('Deploy settings', '部署设置'), t('Errors', '错误')].map(
                (tab, idx) => (
                  <button
                    key={idx}
                    className={`mr-4 border-b-2 px-3 py-3 text-sm font-medium ${
                      idx === 0
                        ? 'border-blue-600 text-slate-900'
                        : 'border-transparent text-slate-500'
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>

            <div className='flex-1 overflow-y-auto px-5 py-4'>
              <p className='text-xs font-semibold text-slate-700'>
                {t('Select outputs to build', '选择要构建的输出')}
              </p>
              <p className='mb-3 text-xs text-slate-600'>
                {t(
                  'Deploying the pipeline will update logic for all outputs, but only the selected outputs will be built.',
                  '部署数据管道将更新所有输出的逻辑，但只会构建选定的输出。'
                )}
              </p>

              <div className='rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800'>
                <div className='flex items-center gap-2'>
                  <input
                    type='checkbox'
                    defaultChecked
                    className='h-3.5 w-3.5 rounded border-slate-300 text-blue-600'
                  />
                  <span className='font-medium text-slate-900'>All</span>
                </div>
                <div className='mt-2 ml-5 space-y-2'>
                  <div className='flex items-center gap-2'>
                    <input
                      type='checkbox'
                      defaultChecked
                      className='h-3.5 w-3.5 rounded border-slate-300 text-blue-600'
                    />
                    <span className='font-medium text-slate-900'>
                      Single jobs
                    </span>
                  </div>
                  <div className='ml-5 space-y-2'>
                    {outputs.length === 0 ? (
                      <p className='text-xs text-slate-500'>
                        {t('No outputs yet', '暂无输出')}
                      </p>
                    ) : (
                      outputs.map((output, index) => (
                        <div
                          key={output.id}
                          className='flex items-center gap-2'
                        >
                          <input
                            type='checkbox'
                            defaultChecked
                            className='h-3.5 w-3.5 rounded border-slate-300 text-blue-600'
                          />
                          <span
                            className={`inline-flex h-4 w-4 items-center justify-center rounded-full border border-slate-300 ${
                              index % 2 === 0
                                ? 'text-slate-500'
                                : 'text-blue-500'
                            }`}
                          >
                            ●
                          </span>
                          <span>{output.name}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className='flex items-center justify-between border-t border-slate-200 px-5 py-4'>
              <button className='rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'>
                {t('View changes', '查看更改')}
              </button>
              <button className='rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800'>
                {t('Deploy pipeline', '部署数据管道')}
              </button>
            </div>
          </div>
        </>
      )}

      {/* Add Data 模态框 */}
      {isAddDataModalOpen && (
        <>
          <div
            className='fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[1px]'
            onClick={() => {
              setIsAddDataModalOpen(false);
              setPendingFoundryItems([]);
            }}
          />
          <div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
            <div className='w-full max-w-5xl rounded-lg border border-slate-200 bg-white shadow-xl'>
              <div className='flex items-center justify-between border-b border-slate-200 px-6 py-4'>
                <h3 className='text-lg font-semibold text-slate-900'>
                  {t('Add data', '添加数据')}
                </h3>
                <button
                  className='rounded p-1 text-slate-500 hover:bg-slate-100'
                  onClick={() => {
                    setIsAddDataModalOpen(false);
                    setPendingFoundryItems([]);
                  }}
                >
                  <XMarkIcon className='h-5 w-5' />
                </button>
              </div>

              <div className='flex h-[420px]'>
                <div className='w-72 border-r border-slate-200 p-4'>
                  <div className='flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-500'>
                    <span className='text-slate-400'>Q</span>
                    {t('Search all files', '搜索所有文件')}
                  </div>
                  <div className='mt-4 space-y-2'>
                    <div className='text-xs font-semibold text-slate-500'>
                      {t(
                        'Speedrun: Your First E2E AIP Workflow',
                        'Speedrun: Your First E2E AIP Workflow'
                      )}
                    </div>
                    {foundryDataOptions.map((item) => (
                      <div
                        key={item.id}
                        className={`flex items-center justify-between rounded-md px-2 py-2 text-sm ${
                          foundrySelection === item.id
                            ? 'bg-slate-100'
                            : 'hover:bg-slate-50'
                        }`}
                        onClick={() => setFoundrySelection(item.id)}
                      >
                        <div>
                          <p className='font-medium text-slate-900'>
                            {item.name}
                          </p>
                          <p className='text-[11px] text-slate-500'>
                            {item.resourceType}
                          </p>
                        </div>
                        <button
                          className='flex h-6 w-6 items-center justify-center rounded-full border border-blue-500 text-blue-600'
                          onClick={(e) => {
                            e.stopPropagation();
                            setPendingFoundryItems([item.id]);
                          }}
                        >
                          +
                        </button>
                      </div>
                    ))}
                  </div>
                  <button className='mt-4 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600'>
                    {t('Add all to selection', '全部加入选择')}
                  </button>
                </div>
                <div className='flex-1 p-6'>
                  <div className='mb-4 text-sm font-medium text-slate-700'>
                    {t('Datasets to add', '待添加的数据集')} (
                    {pendingFoundryItems.length})
                  </div>
                  {pendingFoundryItems.length === 0 ? (
                    <div className='flex h-64 items-center justify-center rounded-md border border-dashed border-slate-200 text-sm text-slate-400'>
                      {t('No datasets selected', '未选择数据集')}
                    </div>
                  ) : (
                    <div className='space-y-2'>
                      {pendingFoundryItems.map((itemId) => {
                        const item = foundryDataOptions.find(
                          (option) => option.id === itemId
                        );
                        if (!item) return null;
                        return (
                          <div
                            key={itemId}
                            className='flex items-center justify-between rounded-md border border-slate-200 px-3 py-2 text-sm'
                          >
                            <div>
                              <p className='font-medium text-slate-900'>
                                {item.name}
                              </p>
                              <p className='text-[11px] text-slate-500'>
                                {item.resourceType}
                              </p>
                            </div>
                            <button
                              className='text-slate-400 hover:text-slate-600'
                              onClick={() => setPendingFoundryItems([])}
                            >
                              <XMarkIcon className='h-4 w-4' />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <div className='flex items-center justify-between border-t border-slate-200 px-6 py-4'>
                <button
                  onClick={openFilePicker}
                  className='flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700'
                >
                  <ArrowUpTrayIcon className='h-4 w-4' />
                  {t('Upload from your computer', '从你的电脑上传')}
                </button>
                <div className='flex items-center gap-3'>
                  <button
                    onClick={() => {
                      setIsAddDataModalOpen(false);
                      setPendingFoundryItems([]);
                    }}
                    className='rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
                  >
                    {t('Cancel', '取消')}
                  </button>
                  <button
                    onClick={handleAddDataSubmit}
                    disabled={
                      pendingFoundryItems.length === 0 &&
                      !foundrySelection &&
                      uploadFiles.length === 0
                    }
                    className='bg-brand rounded-md px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50'
                  >
                    {t('Add data', '添加数据')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Transform 编辑抽屉 */}
      {isTransformDrawerOpen && selectedNode && (
        <>
          <div
            className='fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[1px]'
            onClick={() => setIsTransformDrawerOpen(false)}
          />
          <div className='fixed top-0 right-0 z-50 flex h-full w-[600px] flex-col border-l border-slate-200 bg-white shadow-2xl'>
            <div className='flex items-center justify-between border-b border-slate-200 px-5 py-4'>
              <div>
                <h3 className='text-lg font-semibold text-slate-900'>
                  {t('Transform', '转换')}: {selectedNode.name}
                </h3>
                <p className='mt-1 text-xs text-slate-500'>
                  {t(
                    'Apply transformations to clean and process your data',
                    '应用转换以清理和处理数据'
                  )}
                </p>
              </div>
              <div className='flex items-center gap-2'>
                <button className='rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500'>
                  {t('Applied', '已应用')}
                </button>
                <button
                  className='rounded p-1 text-slate-500 hover:bg-slate-100'
                  onClick={() => setIsTransformDrawerOpen(false)}
                >
                  <XMarkIcon className='h-5 w-5' />
                </button>
              </div>
            </div>

            <div className='flex-1 overflow-y-auto px-5 py-4'>
              <div className='space-y-4'>
                <div className='flex items-center gap-2'>
                  <div className='flex h-9 flex-1 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-500'>
                    <span className='text-slate-400'>/</span>
                    <span>
                      {t('Search transforms and columns...', '搜索转换和列...')}
                    </span>
                  </div>
                  <button className='rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700'>
                    {t('Generate', '生成')}
                  </button>
                </div>

                <div className='rounded-md border border-slate-200 bg-slate-50 p-3'>
                  <p className='mb-2 text-sm font-medium text-slate-700'>
                    {t('Transform templates', '转换模板')}
                  </p>
                  <div className='space-y-2'>
                    {transformTemplates.map((template) => (
                      <button
                        key={template.id}
                        className={`flex w-full items-start gap-3 rounded-md border px-3 py-2 text-left text-sm transition-colors ${
                          selectedTransform === template.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                        onClick={() => {
                          setSelectedTransform(template.id);
                          setTransformConfig({ type: template.id });
                        }}
                      >
                        <span className='mt-0.5 text-blue-600'>fx</span>
                        <div>
                          <p className='font-medium text-slate-900'>
                            {template.name}
                          </p>
                          <p className='text-xs text-slate-500'>
                            {template.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {selectedTemplate && (
                  <div className='rounded-md border border-slate-200 bg-white p-4'>
                    <div className='flex items-start justify-between'>
                      <div>
                        <p className='text-sm font-semibold text-slate-900'>
                          {selectedTemplate.name}
                        </p>
                        <p className='text-xs text-slate-500'>
                          {selectedTemplate.description}
                        </p>
                      </div>
                      <span className='rounded bg-slate-100 px-2 py-1 text-[11px] text-slate-600'>
                        {selectedTemplate.columnCount} {t('columns', '列')}
                      </span>
                    </div>
                    <div className='mt-3 space-y-2'>
                      {selectedTemplateSteps.map((step) => (
                        <div
                          key={step.id}
                          className='flex items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm'
                        >
                          <div>
                            <p className='font-medium text-slate-700'>
                              {step.name}
                            </p>
                            {step.details && (
                              <p className='text-xs text-slate-500'>
                                {step.details}
                              </p>
                            )}
                          </div>
                          <div className='flex items-center gap-2 text-xs text-slate-500'>
                            {step.output && (
                              <span className='rounded bg-white px-2 py-0.5 text-slate-600'>
                                {step.output}
                              </span>
                            )}
                            <span className='text-blue-600'>
                              {t('Edit', '编辑')}
                            </span>
                            <span className='text-slate-400'>
                              {t('Preview', '预览')}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className='rounded-md border border-slate-200 p-3'>
                  <p className='mb-2 text-sm font-medium text-slate-700'>
                    {t('Preview', '预览')}
                  </p>
                  <p className='text-xs text-slate-500'>
                    {selectedTransform
                      ? t(
                          'Configure the transform above to see preview',
                          '配置上方的转换以查看预览'
                        )
                      : t(
                          'Select a transform to see preview',
                          '选择转换以查看预览'
                        )}
                  </p>
                </div>
              </div>
            </div>

            <div className='flex items-center justify-end gap-3 border-t border-slate-200 px-5 py-4'>
              <button
                onClick={() => setIsTransformDrawerOpen(false)}
                className='rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
              >
                {t('Cancel', '取消')}
              </button>
              <button
                onClick={() => {
                  if (selectedTemplate && selectedNode) {
                    const transformNode: PipelineNode = {
                      id: `${selectedTemplate.id}-${Date.now()}`,
                      name: selectedTemplate.name,
                      type: 'transform',
                      columnCount: selectedTemplate.columnCount,
                      x: selectedNode.x + 260,
                      y: selectedNode.y,
                      transformType: selectedTemplate.id,
                      transformConfig: transformConfig
                    };
                    setNodes((prev) => [...prev, transformNode]);

                    const newConnection: PipelineConnection = {
                      id: `conn-${Date.now()}`,
                      sourceNodeId: selectedNode.id,
                      targetNodeId: transformNode.id,
                      type: 'transform'
                    };
                    setConnections((prev) => [...prev, newConnection]);

                    setIsTransformDrawerOpen(false);
                    setSelectedTransform(null);
                    setTransformConfig({});
                  }
                }}
                disabled={!selectedTransform}
                className='bg-brand rounded-md px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50'
              >
                {t('Apply', '应用')}
              </button>
            </div>
          </div>
        </>
      )}

      {/* Use LLM 抽屉 */}
      {isLlmDrawerOpen && selectedNode && (
        <>
          <div
            className='fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[1px]'
            onClick={() => setIsLlmDrawerOpen(false)}
          />
          <div className='fixed top-0 right-0 z-50 flex h-full w-[640px] flex-col border-l border-slate-200 bg-white shadow-2xl'>
            <div className='flex items-center justify-between border-b border-slate-200 px-5 py-4'>
              <div>
                <h3 className='text-lg font-semibold text-slate-900'>
                  {t('Use LLM', '使用 LLM')}: {selectedNode.name}
                </h3>
                <p className='mt-1 text-xs text-slate-500'>
                  {t(
                    'Configure a batch LLM call for each row',
                    '为每一行配置批量 LLM 调用'
                  )}
                </p>
              </div>
              <button
                className='rounded p-1 text-slate-500 hover:bg-slate-100'
                onClick={() => setIsLlmDrawerOpen(false)}
              >
                <XMarkIcon className='h-5 w-5' />
              </button>
            </div>

            <div className='flex-1 overflow-y-auto px-5 py-4'>
              <div className='flex items-center gap-4 border-b border-slate-200 pb-3 text-xs'>
                <button className='rounded bg-slate-100 px-3 py-1 font-medium text-slate-900'>
                  {t('Description', '描述')}
                </button>
                <button className='rounded px-3 py-1 text-slate-500 hover:bg-slate-100'>
                  {t('Examples', '示例')}
                </button>
              </div>
              <div className='mt-4 space-y-5'>
                <div>
                  <h4 className='text-sm font-semibold text-slate-900'>
                    {t('Create a prompt', '创建提示')}
                  </h4>
                  <p className='mt-1 text-xs text-slate-500'>
                    {t(
                      'Select a template for guided prompting or create one from scratch.',
                      '选择模板或从头开始创建提示。'
                    )}
                  </p>
                  <div className='mt-3 grid grid-cols-2 gap-3'>
                    {[
                      {
                        id: 'classification',
                        name: 'Classification',
                        desc: 'Classify data into given categories'
                      },
                      {
                        id: 'sentiment',
                        name: 'Sentiment analysis',
                        desc: 'Rate data on a scale based on sentiment'
                      },
                      {
                        id: 'summarization',
                        name: 'Summarization',
                        desc: 'Summarize data to a given brevity'
                      },
                      {
                        id: 'entity',
                        name: 'Entity extraction',
                        desc: 'Extract relevant entities given a set of categories'
                      },
                      {
                        id: 'translation',
                        name: 'Translation',
                        desc: 'Translate data to another language'
                      },
                      {
                        id: 'empty',
                        name: 'Empty prompt',
                        desc: 'Create prompt from scratch'
                      }
                    ].map((item) => (
                      <button
                        key={item.id}
                        className={`rounded-md border px-3 py-3 text-left text-xs ${
                          item.id === 'empty'
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <p className='text-sm font-medium text-slate-900'>
                          {item.name}
                        </p>
                        <p className='mt-1 text-xs text-slate-500'>
                          {item.desc}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className='block text-xs font-semibold text-slate-700'>
                    {t('Instructions', '指令')}
                  </label>
                  <textarea
                    value={llmPrompt}
                    onChange={(e) => setLlmPrompt(e.target.value)}
                    rows={8}
                    className='mt-2 w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-xs'
                  />
                </div>

                <div>
                  <label className='block text-xs font-semibold text-slate-700'>
                    {t('Provide input data', '提供输入数据')}
                  </label>
                  <div className='mt-2 flex flex-wrap gap-2'>
                    <span className='rounded bg-slate-100 px-2 py-1 text-xs text-slate-700'>
                      {llmInputColumn}
                    </span>
                  </div>
                </div>

                <div className='grid grid-cols-2 gap-4'>
                  <div>
                    <label className='block text-xs font-semibold text-slate-700'>
                      {t('Model', '模型')}
                    </label>
                    <div className='mt-2 flex items-center gap-2'>
                      <select
                        value={llmModel}
                        onChange={(e) => setLlmModel(e.target.value)}
                        className='w-full rounded-md border border-slate-300 px-3 py-2 text-xs'
                      >
                        <option value='gpt-4o'>GPT-4o</option>
                        <option value='gpt-4'>GPT-4</option>
                        <option value='mixtral-7b'>Mixtral 7B</option>
                      </select>
                      <button className='rounded-md border border-slate-200 px-2 py-1 text-[11px] text-blue-600'>
                        {t('Show configurations', '显示配置')}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className='block text-xs font-semibold text-slate-700'>
                      {t('Output type', '输出类型')}
                    </label>
                    <div className='mt-2 rounded-md border border-slate-200 p-3 text-xs text-slate-600'>
                      <div className='flex items-center justify-between'>
                        <span>{t('Struct', '结构体')}</span>
                        <label className='flex items-center gap-2 text-[11px] text-slate-500'>
                          <input
                            type='checkbox'
                            className='h-3 w-3 rounded border-slate-300'
                          />
                          {t('Include errors', '包含错误')}
                        </label>
                      </div>
                      <div className='mt-2 space-y-1'>
                        <div className='flex items-center justify-between rounded border border-slate-100 bg-slate-50 px-2 py-1'>
                          <span>summary</span>
                          <span className='text-[11px] text-slate-400'>
                            String
                          </span>
                        </div>
                        <div className='flex items-center justify-between rounded border border-slate-100 bg-slate-50 px-2 py-1'>
                          <span>entities</span>
                          <span className='text-[11px] text-slate-400'>
                            Array
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <label className='block text-xs font-semibold text-slate-700'>
                    {t('Output column', '输出列')}
                  </label>
                  <input
                    value={llmOutputName}
                    onChange={(e) => setLlmOutputName(e.target.value)}
                    className='mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-xs'
                    placeholder='response'
                  />
                </div>

                <div className='rounded-md border border-slate-200 bg-white p-4'>
                  <div className='flex items-center gap-3 text-xs text-slate-600'>
                    <span className='rounded bg-slate-100 px-2 py-1 text-slate-900'>
                      {t('Input table', '输入表')}
                    </span>
                    <span>{t('Output table', '输出表')}</span>
                    <span>{t('Trial run', '试运行')}</span>
                    <span>{t('Errors', '错误')}</span>
                  </div>
                  <div className='mt-4 flex items-center justify-between text-xs text-slate-500'>
                    <button className='rounded-md border border-slate-200 px-3 py-1 text-slate-700'>
                      {t('Use rows for trial run', '使用这些行进行试运行')}
                    </button>
                    <button className='rounded-md border border-slate-200 px-3 py-1 text-slate-700'>
                      {t('Run', '运行')}
                    </button>
                  </div>
                  <div className='mt-4 space-y-3'>
                    {[
                      'diseases (NTDs) and highlights shared characteristics.',
                      'of NTDs include underlying burden of disease, influen'
                    ].map((row, index) => (
                      <div
                        key={index}
                        className='rounded-md border border-slate-200 p-3 text-xs text-slate-600'
                      >
                        <div className='mb-2 text-[11px] font-semibold text-slate-500'>
                          content
                        </div>
                        <div className='rounded-md border border-slate-100 bg-slate-50 p-2 text-slate-700'>
                          {row}
                        </div>
                        <div className='mt-2 rounded-md border border-slate-100 bg-slate-50 p-2 text-slate-600'>
                          {`{"summary":"The text discusses...","entities":["tuberculosis","World Health Organization"]}`}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className='flex items-center justify-end gap-3 border-t border-slate-200 px-5 py-4'>
              <button
                onClick={() => setIsLlmDrawerOpen(false)}
                className='rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
              >
                {t('Cancel', '取消')}
              </button>
              <button
                onClick={() => {
                  if (!selectedNode) return;
                  const llmNode: PipelineNode = {
                    id: `transform-${Date.now()}`,
                    name: 'Use LLM',
                    type: 'transform',
                    columnCount: selectedNode.columnCount + 1,
                    x: selectedNode.x + 300,
                    y: selectedNode.y + 40,
                    transformType: 'use-llm',
                    transformConfig: {
                      prompt: llmPrompt,
                      inputColumn: llmInputColumn,
                      outputName: llmOutputName,
                      outputSchema: llmOutputSchema,
                      model: llmModel
                    }
                  };
                  setNodes((prev) => [...prev, llmNode]);
                  setConnections((prev) => [
                    ...prev,
                    {
                      id: `conn-${Date.now()}`,
                      sourceNodeId: selectedNode.id,
                      targetNodeId: llmNode.id,
                      type: 'transform'
                    }
                  ]);
                  setIsLlmDrawerOpen(false);
                }}
                className='bg-brand rounded-md px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-600'
              >
                {t('Apply', '应用')}
              </button>
            </div>
          </div>
        </>
      )}

      {/* Join 编辑抽屉 */}
      {isJoinDrawerOpen && selectedNode && (
        <>
          <div
            className='fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[1px]'
            onClick={() => setIsJoinDrawerOpen(false)}
          />
          <div className='fixed top-0 right-0 z-50 flex h-full w-[600px] flex-col border-l border-slate-200 bg-white shadow-2xl'>
            <div className='flex items-center justify-between border-b border-slate-200 px-5 py-4'>
              <div>
                <h3 className='text-lg font-semibold text-slate-900'>
                  {t('Join', '连接')}: {selectedNode.name}
                </h3>
                <p className='mt-1 text-xs text-slate-500'>
                  {t('Join datasets to combine data', '连接数据集以合并数据')}
                </p>
              </div>
              <button
                className='rounded p-1 text-slate-500 hover:bg-slate-100'
                onClick={() => setIsJoinDrawerOpen(false)}
              >
                <XMarkIcon className='h-5 w-5' />
              </button>
            </div>

            <div className='flex-1 overflow-y-auto px-5 py-4'>
              <div className='space-y-4'>
                <div>
                  <label className='mb-2 block text-sm font-medium text-slate-700'>
                    {t('Select dataset to join', '选择要连接的数据集')}:
                  </label>
                  <select
                    value={joinRightDataset}
                    onChange={(e) => setJoinRightDataset(e.target.value)}
                    className='w-full rounded-md border border-slate-300 px-3 py-2 text-sm'
                  >
                    <option value=''>
                      {t('Choose a dataset...', '选择数据集...')}
                    </option>
                    {nodes
                      .filter(
                        (n) =>
                          n.id !== selectedNode.id &&
                          (n.type === 'dataset' || n.type === 'transform')
                      )
                      .map((node) => (
                        <option key={node.id} value={node.id}>
                          {node.name}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className='mb-2 block text-sm font-medium text-slate-700'>
                    {t('Join condition', '连接条件')}:
                  </label>
                  <div className='flex items-center gap-2'>
                    <select
                      value={joinLeftColumn}
                      onChange={(e) => setJoinLeftColumn(e.target.value)}
                      className='flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm'
                    >
                      <option value=''>
                        {t('Select column...', '选择列...')}
                      </option>
                      <option value='product_id'>
                        {t('product_id', 'product_id')}
                      </option>
                      <option value='customer_id'>
                        {t('customer_id', 'customer_id')}
                      </option>
                    </select>
                    <span className='text-slate-500'>
                      {t('is equal to', '等于')}
                    </span>
                    <select
                      value={joinRightColumn}
                      onChange={(e) => setJoinRightColumn(e.target.value)}
                      className='flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm'
                    >
                      <option value=''>
                        {t('Select column...', '选择列...')}
                      </option>
                      <option value='product_id'>
                        {t('product_id', 'product_id')}
                      </option>
                      <option value='customer_id'>
                        {t('customer_id', 'customer_id')}
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className='mb-2 block text-sm font-medium text-slate-700'>
                    {t('Column prefix', '列前缀')} ({t('optional', '可选')}):
                  </label>
                  <input
                    type='text'
                    value={joinPrefix}
                    onChange={(e) => setJoinPrefix(e.target.value)}
                    placeholder={t('e.g., products_', '例如：products_')}
                    className='w-full rounded-md border border-slate-300 px-3 py-2 text-sm'
                  />
                </div>
              </div>
            </div>

            <div className='flex items-center justify-end gap-3 border-t border-slate-200 px-5 py-4'>
              <button
                onClick={() => setIsJoinDrawerOpen(false)}
                className='rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
              >
                {t('Cancel', '取消')}
              </button>
              <button
                onClick={() => {
                  if (
                    joinRightDataset &&
                    joinLeftColumn &&
                    joinRightColumn &&
                    selectedNode
                  ) {
                    const rightNode = nodes.find(
                      (n) => n.id === joinRightDataset
                    );
                    if (rightNode) {
                      // 创建 Join 节点
                      const joinNode: PipelineNode = {
                        id: `join-${Date.now()}`,
                        name: `${selectedNode.name} x ${rightNode.name}`,
                        type: 'join',
                        columnCount:
                          selectedNode.columnCount + rightNode.columnCount,
                        x: Math.max(selectedNode.x, rightNode.x) + 300,
                        y: Math.min(selectedNode.y, rightNode.y),
                        joinConfig: {
                          leftDataset: selectedNode.id,
                          rightDataset: joinRightDataset,
                          joinCondition: {
                            left: joinLeftColumn,
                            right: joinRightColumn
                          },
                          prefix: joinPrefix || undefined
                        }
                      };
                      setNodes((prev) => [...prev, joinNode]);

                      // 创建连接
                      const leftConnection: PipelineConnection = {
                        id: `conn-join-left-${Date.now()}`,
                        sourceNodeId: selectedNode.id,
                        targetNodeId: joinNode.id,
                        type: 'join'
                      };
                      const rightConnection: PipelineConnection = {
                        id: `conn-join-right-${Date.now()}`,
                        sourceNodeId: joinRightDataset,
                        targetNodeId: joinNode.id,
                        type: 'join'
                      };
                      setConnections((prev) => [
                        ...prev,
                        leftConnection,
                        rightConnection
                      ]);

                      setIsJoinDrawerOpen(false);
                      setJoinRightDataset('');
                      setJoinLeftColumn('');
                      setJoinRightColumn('');
                      setJoinPrefix('');
                    }
                  }
                }}
                disabled={
                  !joinRightDataset || !joinLeftColumn || !joinRightColumn
                }
                className='bg-brand rounded-md px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50'
              >
                {t('Apply', '应用')}
              </button>
            </div>
          </div>
        </>
      )}

      {/* 重命名模态框 */}
      {isRenameModalOpen && (
        <>
          <div
            className='fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[1px]'
            onClick={() => setIsRenameModalOpen(false)}
          />
          <div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
            <div className='w-full max-w-md rounded-lg border border-slate-200 bg-white shadow-xl'>
              <div className='flex items-center justify-between border-b border-slate-200 px-6 py-4'>
                <h3 className='text-lg font-semibold text-slate-900'>
                  {t('Rename', '重命名')}
                </h3>
                <button
                  className='rounded p-1 text-slate-500 hover:bg-slate-100'
                  onClick={() => setIsRenameModalOpen(false)}
                >
                  <XMarkIcon className='h-5 w-5' />
                </button>
              </div>

              <div className='px-6 py-4'>
                <label className='mb-2 block text-sm font-medium text-slate-700'>
                  {t('Name', '名称')}:
                </label>
                <input
                  type='text'
                  value={newNodeName}
                  onChange={(e) => setNewNodeName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleRenameSubmit();
                    }
                  }}
                  className='w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none'
                  autoFocus
                />
              </div>

              <div className='flex items-center justify-end gap-3 border-t border-slate-200 px-6 py-4'>
                <button
                  onClick={() => setIsRenameModalOpen(false)}
                  className='rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
                >
                  {t('Cancel', '取消')}
                </button>
                <button
                  onClick={handleRenameSubmit}
                  disabled={!newNodeName.trim()}
                  className='bg-brand rounded-md px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50'
                >
                  {t('Save', '保存')}
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Time series 模态框 */}
      {isTimeSeriesModalOpen && selectedNode && (
        <>
          <div
            className='bg-foreground/20 fixed inset-0 z-40 backdrop-blur-[1px]'
            onClick={closeTimeSeriesModal}
          />
          <div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
            <div className='border-border bg-card w-full max-w-md rounded-lg border shadow-xl'>
              <div className='border-border flex items-center justify-between border-b px-6 py-4'>
                <div>
                  <h3 className='text-foreground text-lg font-semibold'>
                    {t('Create time series', '创建时间序列')}
                  </h3>
                  <p className='text-muted-foreground mt-1 text-xs'>
                    {selectedNode.name}
                  </p>
                </div>
                <button
                  className='text-muted-foreground hover:bg-muted rounded p-1'
                  onClick={closeTimeSeriesModal}
                >
                  <XMarkIcon className='h-5 w-5' />
                </button>
              </div>

              <div className='space-y-4 px-6 py-4'>
                <label className='block'>
                  <span className='text-muted-foreground mb-1 block text-sm font-medium'>
                    {t('Name', '名称')}
                  </span>
                  <input
                    type='text'
                    value={timeSeriesName}
                    onChange={(e) => setTimeSeriesName(e.target.value)}
                    className='border-input focus:border-primary w-full rounded-md border px-3 py-2 text-sm focus:outline-none'
                  />
                </label>
                <label className='block'>
                  <span className='text-muted-foreground mb-1 block text-sm font-medium'>
                    {t('Series ID', '序列 ID')}
                  </span>
                  <input
                    type='text'
                    value={timeSeriesId}
                    onChange={(e) => setTimeSeriesId(e.target.value)}
                    className='border-input focus:border-primary w-full rounded-md border px-3 py-2 text-sm focus:outline-none'
                  />
                </label>
                <label className='block'>
                  <span className='text-muted-foreground mb-1 block text-sm font-medium'>
                    {t('Time column', '时间列')}
                  </span>
                  <input
                    type='text'
                    value={timeSeriesTimeColumn}
                    onChange={(e) => setTimeSeriesTimeColumn(e.target.value)}
                    placeholder='timestamp'
                    className='border-input focus:border-primary w-full rounded-md border px-3 py-2 text-sm focus:outline-none'
                  />
                </label>
                <label className='block'>
                  <span className='text-muted-foreground mb-1 block text-sm font-medium'>
                    {t('Value column', '数值列')}
                  </span>
                  <input
                    type='text'
                    value={timeSeriesValueColumn}
                    onChange={(e) => setTimeSeriesValueColumn(e.target.value)}
                    placeholder='value'
                    className='border-input focus:border-primary w-full rounded-md border px-3 py-2 text-sm focus:outline-none'
                  />
                </label>
              </div>

              <div className='border-border flex items-center justify-end gap-3 border-t px-6 py-4'>
                <button
                  onClick={closeTimeSeriesModal}
                  className='border-border bg-card text-foreground hover:bg-muted rounded-md border px-4 py-2 text-sm font-medium'
                >
                  {t('Cancel', '取消')}
                </button>
                <button
                  onClick={handleTimeSeriesSubmit}
                  disabled={
                    !timeSeriesName.trim() ||
                    !timeSeriesId.trim() ||
                    !timeSeriesTimeColumn.trim() ||
                    !timeSeriesValueColumn.trim()
                  }
                  className='bg-primary text-primary-foreground hover:bg-primary/90 rounded-md px-4 py-2 text-sm font-medium shadow-sm disabled:cursor-not-allowed disabled:opacity-50'
                >
                  {t('Create', '创建')}
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Union 编辑抽屉 */}
      {isUnionDrawerOpen && selectedNode && (
        <>
          <div
            className='fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[1px]'
            onClick={() => setIsUnionDrawerOpen(false)}
          />
          <div className='fixed top-0 right-0 z-50 flex h-full w-[600px] flex-col border-l border-slate-200 bg-white shadow-2xl'>
            <div className='flex items-center justify-between border-b border-slate-200 px-5 py-4'>
              <div>
                <h3 className='text-lg font-semibold text-slate-900'>
                  {t('Union', '联合')}: {selectedNode.name}
                </h3>
                <p className='mt-1 text-xs text-slate-500'>
                  {t(
                    'Combine datasets with the same structure',
                    '合并具有相同结构的数据集'
                  )}
                </p>
              </div>
              <button
                className='rounded p-1 text-slate-500 hover:bg-slate-100'
                onClick={() => setIsUnionDrawerOpen(false)}
              >
                <XMarkIcon className='h-5 w-5' />
              </button>
            </div>

            <div className='flex-1 overflow-y-auto px-5 py-4'>
              <div className='space-y-4'>
                <div>
                  <label className='mb-2 block text-sm font-medium text-slate-700'>
                    {t('Select datasets to union', '选择要联合的数据集')}:
                  </label>
                  <div className='max-h-60 space-y-2 overflow-y-auto rounded-md border border-slate-200 p-2'>
                    {nodes
                      .filter(
                        (n) => n.type === 'dataset' || n.type === 'transform'
                      )
                      .map((node) => (
                        <label
                          key={node.id}
                          className='flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 hover:bg-slate-50'
                        >
                          <input
                            type='checkbox'
                            checked={unionSelectedDatasets.includes(node.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setUnionSelectedDatasets((prev) => [
                                  ...prev,
                                  node.id
                                ]);
                              } else {
                                setUnionSelectedDatasets((prev) =>
                                  prev.filter((id) => id !== node.id)
                                );
                              }
                            }}
                            className='h-4 w-4 rounded border-slate-300'
                          />
                          <span className='text-sm text-slate-700'>
                            {node.name}
                          </span>
                          <span className='ml-auto text-xs text-slate-500'>
                            {node.columnCount} {t('columns', '列')}
                          </span>
                        </label>
                      ))}
                  </div>
                </div>

                <div className='rounded-md border border-blue-200 bg-blue-50 p-3'>
                  <p className='text-xs text-blue-800'>
                    {t(
                      'Note: All selected datasets must have the same column structure.',
                      '注意：所有选定的数据集必须具有相同的列结构。'
                    )}
                  </p>
                </div>
              </div>
            </div>

            <div className='flex items-center justify-end gap-3 border-t border-slate-200 px-5 py-4'>
              <button
                onClick={() => setIsUnionDrawerOpen(false)}
                className='rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
              >
                {t('Cancel', '取消')}
              </button>
              <button
                onClick={() => {
                  if (unionSelectedDatasets.length >= 2 && selectedNode) {
                    // 创建 Union 节点
                    const unionNode: PipelineNode = {
                      id: `union-${Date.now()}`,
                      name: `${unionSelectedDatasets.length} datasets union`,
                      type: 'union',
                      columnCount: selectedNode.columnCount,
                      x: selectedNode.x + 300,
                      y: selectedNode.y
                    };
                    setNodes((prev) => [...prev, unionNode]);

                    // 为每个选中的数据集创建连接
                    unionSelectedDatasets.forEach((datasetId) => {
                      const newConnection: PipelineConnection = {
                        id: `conn-union-${Date.now()}-${datasetId}`,
                        sourceNodeId: datasetId,
                        targetNodeId: unionNode.id,
                        type: 'union'
                      };
                      setConnections((prev) => [...prev, newConnection]);
                    });

                    setIsUnionDrawerOpen(false);
                    setUnionSelectedDatasets([]);
                  }
                }}
                disabled={unionSelectedDatasets.length < 2}
                className='bg-brand rounded-md px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50'
              >
                {t('Apply', '应用')}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
