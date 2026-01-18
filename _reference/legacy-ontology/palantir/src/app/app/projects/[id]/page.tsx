'use client';

import { use, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { ComponentType, SVGProps } from 'react';
import {
  FolderIcon,
  ClockIcon,
  DocumentIcon,
  TrashIcon,
  InformationCircleIcon,
  StarIcon,
  CloudArrowUpIcon,
  XMarkIcon,
  ArrowUpTrayIcon,
  CodeBracketIcon,
  ChartBarIcon,
  CubeIcon,
  SparklesIcon,
  WrenchScrewdriverIcon,
  ServerIcon,
  LinkIcon,
  GlobeAltIcon,
  CpuChipIcon,
  BeakerIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import {
  ProjectNewItemMenu,
  type NewItem
} from '@/features/projects/ui/ProjectNewItemMenu';
import { ProjectFilesSection } from '@/features/projects/ui/ProjectFilesSection';

type FileItem = {
  id: string;
  name: string;
  type: 'file' | 'folder' | 'dataset';
  lastUpdated: string;
  tags?: string[];
  size?: string;
  rowCount?: number;
  columnCount?: number;
  /**
   * High-level Foundry resource type, e.g. "Dataset", "Media Set", "Workshop Module".
   * Used for display only.
   */
  resourceType?: string;
  /**
   * Optional icon specific to the resource type. Falls back to folder/file icons when omitted.
   */
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
};

type ProjectTab = 'files' | 'autosaved' | 'catalog' | 'references' | 'trash';

const projectTabs: {
  id: ProjectTab;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  subItems?: { id: string; label: string }[];
}[] = [
  { id: 'files', label: 'Files', icon: FolderIcon },
  { id: 'autosaved', label: 'Autosaved', icon: ClockIcon },
  {
    id: 'catalog',
    label: 'Project Catalog',
    icon: DocumentIcon
  },
  {
    id: 'references',
    label: 'References',
    icon: InformationCircleIcon,
    subItems: [
      { id: 'file-refs', label: 'File references' },
      { id: 'external-refs', label: 'External references' }
    ]
  },
  { id: 'trash', label: 'Trash', icon: TrashIcon }
];

const initialFiles: FileItem[] = [
  // 顶层结构：文件夹 & 数据集
  {
    id: 'data-folder',
    name: 'Data',
    type: 'folder',
    lastUpdated: 'Thu, Nov 14, 2024, 10:30:00 AM',
    tags: ['Folder', 'Data Integration'],
    resourceType: 'Folder',
    icon: FolderIcon
  },
  {
    id: 'speedrun-folder',
    name: 'Speedrun: Your First AIP Workflow',
    type: 'folder',
    lastUpdated: 'Sun, Dec 21, 2025, 9:00:00 AM',
    tags: ['Folder', 'Training'],
    resourceType: 'Folder',
    icon: FolderIcon
  },
  {
    id: 'articles',
    name: 'Articles',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 12:04:00 PM',
    tags: ['Media Set', 'PDF'],
    resourceType: 'Media Set',
    icon: DocumentIcon
  },
  {
    id: 'chunks',
    name: 'Chunks',
    type: 'dataset',
    lastUpdated: 'Thu, Nov 14, 2024, 12:40:00 PM',
    tags: ['Dataset', 'Output'],
    resourceType: 'Dataset',
    icon: DocumentIcon
  },
  {
    id: 'entities',
    name: 'Entities',
    type: 'dataset',
    lastUpdated: 'Thu, Nov 14, 2024, 12:55:00 PM',
    tags: ['Dataset', 'Output'],
    resourceType: 'Dataset',
    icon: DocumentIcon
  },
  {
    id: 'join-table',
    name: 'Join Table',
    type: 'dataset',
    lastUpdated: 'Thu, Nov 14, 2024, 12:57:00 PM',
    tags: ['Dataset'],
    resourceType: 'Dataset',
    icon: DocumentIcon
  },
  {
    id: 'document-processing-transform',
    name: 'Document Processing Transform',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 12:22:00 PM',
    tags: ['Pipeline Builder', 'Batch'],
    resourceType: 'Pipeline Builder',
    icon: CodeBracketIcon
  },
  {
    id: 'knowledge-graph',
    name: 'Knowledge Graph',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 1:10:00 PM',
    tags: ['Vertex Graph'],
    resourceType: 'Vertex Graph',
    icon: GlobeAltIcon
  },
  {
    id: 'knowledge-graph-template',
    name: 'Knowledge Graph Template',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 1:12:00 PM',
    tags: ['Vertex Graph Template'],
    resourceType: 'Vertex Graph',
    icon: GlobeAltIcon
  },
  {
    id: 'ontology-augmented-generation',
    name: 'Ontology Augmented Generation',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 1:20:00 PM',
    tags: ['AIP Logic'],
    resourceType: 'AIP Logic',
    icon: SparklesIcon
  },
  {
    id: 'car-info',
    name: 'Car_info_raw (2)',
    type: 'dataset',
    lastUpdated: 'Thu, Nov 14, 2024, 10:39:33 AM',
    size: '29.3 KB',
    rowCount: 300,
    columnCount: 6,
    tags: ['Dataset', 'Raw', 'Vehicle'],
    resourceType: 'Dataset',
    icon: DocumentIcon
  },
  {
    id: 'maintenance-log',
    name: 'Historical_maintenance_log_raw (2)',
    type: 'dataset',
    lastUpdated: 'Thu, Nov 14, 2024, 10:39:33 AM',
    size: '575.21 KB',
    tags: ['Dataset', 'Historical logs'],
    resourceType: 'Dataset',
    icon: DocumentIcon
  },
  {
    id: 'issues',
    name: 'Issues_raw (2)',
    type: 'dataset',
    lastUpdated: 'Thu, Nov 14, 2024, 10:39:33 AM',
    size: '877.84 KB',
    tags: ['Dataset', 'Issues'],
    resourceType: 'Dataset',
    icon: DocumentIcon
  },
  {
    id: 'model-info',
    name: 'Model_information_raw (2)',
    type: 'dataset',
    lastUpdated: 'Thu, Nov 14, 2024, 10:39:33 AM',
    size: '1.39 KB',
    tags: ['Dataset', 'Models'],
    resourceType: 'Dataset',
    icon: DocumentIcon
  },
  // Data Integration & Management
  {
    id: 'source-vehicle-telematics',
    name: 'Source: vehicle_telematics_pg',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 10:45:00 AM',
    tags: ['Data Connection Source', 'PostgreSQL', 'Batch'],
    resourceType: 'Data Connection Source',
    icon: ServerIcon
  },
  {
    id: 'source-maintenance-s3',
    name: 'Source: maintenance_logs_s3',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 10:46:12 AM',
    tags: ['Data Connection Source', 'S3'],
    resourceType: 'Data Connection Source',
    icon: ServerIcon
  },
  {
    id: 'media-vehicle-manuals',
    name: 'MediaSet: vehicle_manuals_pdf',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 10:50:10 AM',
    tags: ['Media Set', 'PDF', 'AI ready'],
    resourceType: 'Media Set',
    icon: DocumentIcon
  },
  {
    id: 'pipeline-clean-vehicle',
    name: 'Pipeline: vehicle_cleaning_pipeline',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 11:02:00 AM',
    tags: ['Pipeline Builder', 'Batch'],
    resourceType: 'Pipeline Builder',
    icon: CodeBracketIcon
  },
  {
    id: 'repo-transformations',
    name: 'Repo: vehicle_transformations',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 11:10:33 AM',
    tags: ['Code Repository', 'Python', 'Transforms'],
    resourceType: 'Code Repository',
    icon: CodeBracketIcon
  },
  // Analytics & Visualization
  {
    id: 'contour-vehicle-health',
    name: 'Contour: vehicle_health_overview',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 11:30:00 AM',
    tags: ['Contour Analysis', 'Dashboards'],
    resourceType: 'Contour Analysis',
    icon: ChartBarIcon
  },
  {
    id: 'quiver-vehicle-issues',
    name: 'Quiver: vehicle_issue_timeline',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 11:35:18 AM',
    tags: ['Quiver Analysis', 'Time series'],
    resourceType: 'Quiver Analysis',
    icon: ChartBarIcon
  },
  {
    id: 'workbook-maintenance-anomaly',
    name: 'Workbook: maintenance_anomaly_detection',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 11:40:42 AM',
    tags: ['Code Workbook', 'Python'],
    resourceType: 'Code Workbook',
    icon: CodeBracketIcon
  },
  {
    id: 'workspace-data-science',
    name: 'Workspace: vehicle_data_science_lab',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 11:45:05 AM',
    tags: ['Code Workspace', 'JupyterLab'],
    resourceType: 'Code Workspace',
    icon: CodeBracketIcon
  },
  {
    id: 'vertex-vehicle-network',
    name: 'VertexGraph: vehicle_dependency_network',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 11:50:27 AM',
    tags: ['Vertex Graph', 'Network'],
    resourceType: 'Vertex Graph',
    icon: GlobeAltIcon
  },
  {
    id: 'map-vehicle-locations',
    name: 'Map: vehicle_geo_distribution',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 11:52:10 AM',
    tags: ['Map', 'Geospatial'],
    resourceType: 'Map',
    icon: GlobeAltIcon
  },
  // Applications & Reporting
  {
    id: 'workshop-operations-console',
    name: 'Workshop: fleet_operations_console',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 12:05:00 PM',
    tags: ['Workshop Module', 'Application'],
    resourceType: 'Workshop Module',
    icon: CubeIcon
  },
  {
    id: 'notepad-fleet-report',
    name: 'Notepad: monthly_fleet_health_report',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 12:10:12 PM',
    tags: ['Notepad', 'Report'],
    resourceType: 'Notepad Document',
    icon: DocumentIcon
  },
  {
    id: 'slate-fleet-app',
    name: 'Slate: fleet_issue_triage_app',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 12:15:33 PM',
    tags: ['Slate Application', 'Low-code'],
    resourceType: 'Slate Application',
    icon: CubeIcon
  },
  // AI & Logic
  {
    id: 'aip-logic-summary',
    name: 'AIP Logic: maintenance_summary_pipeline',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 12:25:00 PM',
    tags: ['AIP Logic', 'LLM'],
    resourceType: 'AIP Logic',
    icon: SparklesIcon
  },
  {
    id: 'aip-agent-fleet-analyst',
    name: 'AIP Agent: fleet_analyst_copilot',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 12:30:20 PM',
    tags: ['AIP Agent', 'Chat'],
    resourceType: 'AIP Agent',
    icon: CpuChipIcon
  },
  {
    id: 'model-failure-risk',
    name: 'Model: vehicle_failure_risk_v1',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 12:35:44 PM',
    tags: ['Model', 'Prediction'],
    resourceType: 'Model',
    icon: BeakerIcon
  },
  // Security & Governance
  {
    id: 'lineage-vehicle',
    name: 'Lineage: vehicle_data_flow',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 12:45:00 PM',
    tags: ['Data Lineage', 'Governance'],
    resourceType: 'Data Lineage Graph',
    icon: GlobeAltIcon
  },
  {
    id: 'checkpoint-export',
    name: 'Checkpoint: export_sensitive_issues',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 12:50:18 PM',
    tags: ['Checkpoint', 'Export control'],
    resourceType: 'Checkpoint',
    icon: InformationCircleIcon
  },
  {
    id: 'cipher-pii',
    name: 'Cipher: pii_encryption_channel',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 12:55:41 PM',
    tags: ['Cipher Channel', 'PII'],
    resourceType: 'Cipher Channel / License',
    icon: WrenchScrewdriverIcon
  },
  {
    id: 'automation-new-data',
    name: 'Automation: notify_on_new_issues',
    type: 'file',
    lastUpdated: 'Thu, Nov 14, 2024, 1:00:00 PM',
    tags: ['Automation', 'Notification'],
    resourceType: 'Automation',
    icon: BeakerIcon
  }
];

export default function ProjectDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ProjectTab>('files');
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(
    initialFiles[0]
  );
  const [files, setFiles] = useState<FileItem[]>(initialFiles);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showFolderModal, setShowFolderModal] = useState(false);
  const [isStarred, setIsStarred] = useState(true);
  const [uploadFiles, setUploadFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadMode, setUploadMode] = useState<
    'media-set' | 'unstructured' | 'raw'
  >('media-set');
  const [mediaSetName, setMediaSetName] = useState('Media set');
  const [uploadStep, setUploadStep] = useState<1 | 2>(1);
  const [writeMode, setWriteMode] = useState<
    'transactionless' | 'transactional'
  >('transactionless');
  const [newFolderName, setNewFolderName] = useState('');
  const [showNewMenu, setShowNewMenu] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showPipelineModal, setShowPipelineModal] = useState(false);
  const [showAddDataModal, setShowAddDataModal] = useState(false);
  const [pipelineName, setPipelineName] = useState(
    'Document Processing Transform'
  );
  const [pendingPipelineId, setPendingPipelineId] = useState<string | null>(
    null
  );
  const [pipelineType, setPipelineType] = useState<
    'batch' | 'streaming' | 'lightweight'
  >('batch');
  const [selectedDatasets, setSelectedDatasets] = useState<string[]>([]);
  const [previewDataset, setPreviewDataset] = useState<FileItem | null>(null);

  const projectName = 'learning (jsmith)';

  const newItemCategories = [
    { id: 'all', label: 'All' },
    { id: 'analytics-ops', label: 'Analytics & Operations' },
    { id: 'app-dev', label: 'Application development' },
    { id: 'data-integration', label: 'Data integration' },
    { id: 'models', label: 'Models' },
    { id: 'ontology', label: 'Ontology' },
    { id: 'security', label: 'Security & governance' }
  ];

  const newItems: NewItem[] = [
    // Data integration
    {
      id: 'folder',
      label: 'Folder',
      description: 'Create a folder to organize your project structure',
      icon: FolderIcon,
      category: 'data-integration'
    },
    {
      id: 'upload-files',
      label: 'Upload files...',
      description: 'Upload files directly from your computer',
      icon: ArrowUpTrayIcon,
      category: 'data-integration'
    },
    {
      id: 'web-link',
      label: 'Web link',
      description: 'Save a link to an external website',
      icon: LinkIcon,
      category: 'data-integration'
    },
    {
      id: 'pipeline-builder',
      label: 'Pipeline Builder',
      description: 'Create a data transformation pipeline',
      icon: CodeBracketIcon,
      category: 'analytics-ops'
    },
    // Application development
    {
      id: 'workshop',
      label: 'Workshop module',
      description:
        'Build interactive operation interfaces with no-code app builder',
      icon: CubeIcon,
      category: 'app-dev'
    },
    {
      id: 'aip-logic',
      label: 'AIP Logic',
      description:
        'Build composable no-code functions that can parse, modify, and expand your Ontology',
      icon: SparklesIcon,
      category: 'ontology'
    },
    {
      id: 'vertex-graph',
      label: 'Vertex graph',
      description: 'Explore object graphs and system diagrams.',
      icon: GlobeAltIcon,
      category: 'security'
    },
    {
      id: 'automation',
      label: 'Automation',
      description: 'Create automation tasks triggered by time or data changes',
      icon: BeakerIcon,
      category: 'security'
    },
    {
      id: 'artifacts-repository',
      label: 'Artifacts repository',
      description: 'Publish and consume artifacts in Foundry',
      icon: FolderIcon,
      category: 'security'
    }
  ];

  const filteredItems =
    selectedCategory === 'all'
      ? newItems
      : newItems.filter((item) => item.category === selectedCategory);
  const activeTabLabel = projectTabs.find((t) => t.id === activeTab)?.label;

  const handleNewItemSelect = (itemId: string) => {
    if (itemId === 'folder') {
      setShowFolderModal(true);
    } else if (itemId === 'upload-files') {
      setUploadStep(1);
      setShowUploadModal(true);
    } else if (itemId === 'pipeline-builder') {
      setShowPipelineModal(true);
    } else if (itemId === 'vertex-graph') {
      const graphId = `vertex-graph-${Date.now()}`;
      const newGraph: FileItem = {
        id: graphId,
        name: 'VertexGraph: Knowledge Graph',
        type: 'file',
        lastUpdated: formatTimestamp(),
        tags: ['Vertex Graph', 'Knowledge'],
        resourceType: 'Vertex Graph',
        icon: GlobeAltIcon
      };
      setFiles((prev) => [newGraph, ...prev]);
      router.push(`/app/projects/${id}/vertex-graphs/${graphId}`);
    } else if (itemId === 'aip-logic') {
      const logicId = `aip-logic-${Date.now()}`;
      const newLogic: FileItem = {
        id: logicId,
        name: 'AIP Logic: Ontology Augmented Generation',
        type: 'file',
        lastUpdated: formatTimestamp(),
        tags: ['AIP Logic', 'LLM'],
        resourceType: 'AIP Logic',
        icon: SparklesIcon
      };
      setFiles((prev) => [newLogic, ...prev]);
      router.push(`/app/projects/${id}/aip-logic/${logicId}`);
    } else if (itemId === 'workshop') {
      const appId = `workshop-${Date.now()}`;
      const newApp: FileItem = {
        id: appId,
        name: 'Workshop: ontology_augmented_generation_app',
        type: 'file',
        lastUpdated: formatTimestamp(),
        tags: ['Workshop Module', 'Application'],
        resourceType: 'Workshop Module',
        icon: CubeIcon
      };
      setFiles((prev) => [newApp, ...prev]);
      router.push(`/app/projects/${id}/workshop/${appId}`);
    }
    setShowNewMenu(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    setUploadFiles((prev) => [...prev, ...droppedFiles]);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const incomingFiles = Array.from(e.target.files);
      setUploadFiles((prev) => [...prev, ...incomingFiles]);
    }
  };

  const removeFile = (index: number) => {
    setUploadFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const formatTimestamp = () =>
    new Date().toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });

  const handleUploadSubmit = () => {
    if (uploadFiles.length === 0) return;

    const lastUpdated = formatTimestamp();
    const createdItems: FileItem[] = [];

    if (uploadMode === 'media-set') {
      createdItems.push({
        id: `media-set-${Date.now()}`,
        name: mediaSetName.trim() || 'Media set',
        type: 'file',
        lastUpdated,
        tags: ['Media Set', 'PDF'],
        resourceType: 'Media Set',
        icon: DocumentIcon
      });
    } else if (uploadMode === 'unstructured') {
      createdItems.push({
        id: `dataset-unstructured-${Date.now()}`,
        name: `Unstructured dataset (${uploadFiles.length} files)`,
        type: 'dataset',
        lastUpdated,
        size: `${(uploadFiles.reduce((sum, file) => sum + file.size, 0) / 1024).toFixed(2)} KB`,
        rowCount: 0,
        columnCount: 0,
        tags: ['Dataset', 'Unstructured'],
        resourceType: 'Dataset',
        icon: DocumentIcon
      });
    } else {
      uploadFiles.forEach((file) => {
        createdItems.push({
          id: `dataset-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: file.name.replace(/\.[^/.]+$/, ''),
          type: 'file',
          lastUpdated,
          size: `${(file.size / 1024).toFixed(2)} KB`,
          rowCount: undefined,
          columnCount: undefined,
          tags: ['Raw file'],
          resourceType: 'File',
          icon: DocumentIcon
        });
      });
    }

    setFiles((prev) => [...createdItems, ...prev]);
    setUploadFiles([]);
    setUploadMode('media-set');
    setMediaSetName('Media set');
    setUploadStep(1);
    setWriteMode('transactionless');
    setShowUploadModal(false);
  };

  const handleCreateFolder = () => {
    if (!newFolderName.trim()) return;
    const newFolder: FileItem = {
      id: `folder-${Date.now()}`,
      name: newFolderName.trim(),
      type: 'folder',
      lastUpdated: formatTimestamp(),
      tags: ['Folder'],
      resourceType: 'Folder',
      icon: FolderIcon
    };
    setFiles((prev) => [newFolder, ...prev]);
    setNewFolderName('');
    setShowFolderModal(false);
  };

  const getResourceHref = (file: FileItem | null) => {
    if (!file?.resourceType) return null;
    if (file.resourceType === 'Pipeline Builder') {
      return `/app/projects/${id}/pipelines/${file.id}`;
    }
    if (file.resourceType === 'Vertex Graph') {
      return `/app/projects/${id}/vertex-graphs/${file.id}`;
    }
    if (file.resourceType === 'AIP Logic') {
      return `/app/projects/${id}/aip-logic/${file.id}`;
    }
    if (file.resourceType === 'Workshop Module') {
      return `/app/projects/${id}/workshop/${file.id}`;
    }
    return null;
  };

  const resourceHref = getResourceHref(selectedFile);

  const handleRenameFile = (fileId: string, name: string) => {
    setFiles((prev) =>
      prev.map((file) => (file.id === fileId ? { ...file, name } : file))
    );
    setSelectedFile((prev) => (prev?.id === fileId ? { ...prev, name } : prev));
  };

  const handleOpenResource = (file: FileItem) => {
    const href = getResourceHref(file);
    if (href) {
      router.push(href);
      return;
    }
    if (file.type === 'dataset') {
      router.push(`/app/projects/${id}/datasets/${file.id}`);
    }
  };

  return (
    <div className='page-body grid gap-4 lg:grid-cols-[minmax(0,_1fr)_340px]'>
      {/* 主内容区域 */}
      <section className='min-w-0 space-y-4'>
        {/* Tab 导航栏 */}
        <div className='border-b border-slate-200'>
          <nav className='-mb-px flex space-x-1 overflow-x-auto'>
            {projectTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`group inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'border-brand text-brand'
                      : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  <Icon className='h-4 w-4' />
                  <span>{tab.label}</span>
                  {tab.subItems && tab.subItems.length > 0 && (
                    <ChevronDownIcon className='h-3 w-3 opacity-50' />
                  )}
                </button>
              );
            })}
          </nav>
          {/* References 子选项 */}
          {activeTab === 'references' &&
            projectTabs.find((t) => t.id === 'references')?.subItems && (
              <div className='flex gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2'>
                {projectTabs
                  .find((t) => t.id === 'references')
                  ?.subItems?.map((subItem) => (
                    <button
                      key={subItem.id}
                      className='rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:text-slate-900'
                    >
                      {subItem.label}
                    </button>
                  ))}
              </div>
            )}
        </div>
        {/* 项目头部 */}
        <div className='page-header-main'>
          <div className='flex items-center gap-2'>
            <h1 className='page-title'>{projectName}</h1>
            <button
              onClick={() => setIsStarred(!isStarred)}
              className='rounded p-1 hover:bg-slate-100'
            >
              {isStarred ? (
                <StarIconSolid className='h-5 w-5 text-amber-500' />
              ) : (
                <StarIcon className='h-5 w-5 text-slate-400' />
              )}
            </button>
            <span className='text-sm text-slate-500'>1</span>
          </div>
          <div className='flex items-center gap-2'>
            <button className='btn-secondary px-3 py-1.5 text-xs'>
              Actions
            </button>
            <div className='relative'>
              <button
                onClick={() => setShowNewMenu(!showNewMenu)}
                className='btn-primary flex items-center gap-1 px-3 py-1.5 text-xs'
              >
                + New
                <ChevronDownIcon className='h-3 w-3' />
              </button>

              <ProjectNewItemMenu
                open={showNewMenu}
                categories={newItemCategories}
                items={filteredItems}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                onSelectItem={handleNewItemSelect}
                onClose={() => setShowNewMenu(false)}
              />
            </div>
          </div>
        </div>

        {/* 描述输入 */}
        <div>
          <input
            type='text'
            placeholder='Write a short description...'
            className='focus:border-brand focus:ring-brand/30 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2'
          />
        </div>

        <ProjectFilesSection
          activeTab={activeTab}
          activeTabLabel={activeTabLabel}
          files={files}
          projectId={id}
          selectedFileId={selectedFile?.id}
          onSelectFile={setSelectedFile}
          onOpenDataset={(datasetId) =>
            router.push(`/app/projects/${id}/datasets/${datasetId}`)
          }
          onOpenResource={handleOpenResource}
          onRenameFile={handleRenameFile}
          onNewClick={() => setShowNewMenu(true)}
        />
      </section>

      {/* 右侧详情面板 */}
      {selectedFile ? (
        <aside className='app-panel flex flex-col gap-4 p-3 lg:sticky lg:top-6 lg:self-start'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <h2 className='text-sm font-semibold text-slate-900'>Overview</h2>
              <div className='flex gap-1'>
                <button className='rounded p-1 hover:bg-slate-100'>
                  <InformationCircleIcon className='h-4 w-4 text-slate-500' />
                </button>
              </div>
            </div>
            <div className='flex items-center gap-2'>
              {resourceHref && (
                <button
                  onClick={() => router.push(resourceHref)}
                  className='rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50'
                >
                  Open
                </button>
              )}
              <button
                onClick={() => setSelectedFile(null)}
                className='rounded p-1 hover:bg-slate-100'
              >
                <XMarkIcon className='h-4 w-4 text-slate-500' />
              </button>
            </div>
          </div>

          <div>
            <div className='mb-4 flex items-center gap-2'>
              <FolderIcon className='h-5 w-5 text-slate-400' />
              <span className='text-xs font-medium text-slate-500'>Data</span>
            </div>
            <h3 className='mb-2 text-sm font-semibold text-slate-900'>
              {selectedFile.name}
            </h3>
          </div>

          <div>
            <label className='block text-xs font-medium text-slate-700'>
              Description
            </label>
            <input
              type='text'
              placeholder='Enter description...'
              className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:ring-2'
            />
          </div>

          <div>
            <p className='mb-2 text-xs font-semibold text-slate-700'>
              Documentation
            </p>
            <p className='text-xs text-slate-600'>
              No documentation{' '}
              <button className='text-brand hover:underline'>Add &gt;</button>
            </p>
          </div>

          <div>
            <p className='mb-2 text-xs font-semibold text-slate-700'>
              Point of contact
            </p>
            <p className='mb-2 text-xs text-slate-600'>
              Add a user or group to act as the point of contact for issues or
              questions regarding this folder.
            </p>
            <button className='text-brand text-xs hover:underline'>
              + Add
            </button>
          </div>

          <div>
            <p className='mb-2 text-xs font-semibold text-slate-700'>
              Metadata
            </p>
            <div className='space-y-2'>
              <div>
                <p className='text-[10px] font-semibold text-slate-500 uppercase'>
                  RID
                </p>
                <div className='mt-1 flex items-center gap-2'>
                  <code className='rounded bg-slate-100 px-2 py-1 text-[10px] text-slate-700'>
                    j9-b726-46a19b090a28
                  </code>
                  <button className='text-xs text-slate-500 hover:text-slate-700'>
                    Copy
                  </button>
                </div>
              </div>
              <div>
                <p className='text-[10px] font-semibold text-slate-500 uppercase'>
                  Location
                </p>
                <p className='mt-1 text-xs text-slate-600'>
                  /Ontologize Public-33fd9b/[Gena] Applied Notional Project/Data
                  | Copy
                </p>
              </div>
              <div>
                <p className='text-[10px] font-semibold text-slate-500 uppercase'>
                  Space
                </p>
                <p className='mt-1 text-xs text-slate-600'>
                  Ontologize Public-33fd9b
                </p>
              </div>
              <div>
                <p className='text-[10px] font-semibold text-slate-500 uppercase'>
                  Created
                </p>
                <p className='mt-1 text-xs text-slate-600'>
                  Nov 14, 2024, 10:39 AM by Gena Coblentz
                </p>
              </div>
              <div>
                <p className='text-[10px] font-semibold text-slate-500 uppercase'>
                  Last modified
                </p>
                <p className='mt-1 text-xs text-slate-600'>
                  Nov 14, 2024, 10:39 AM by Gena Coblentz
                </p>
              </div>
              <div>
                <p className='text-[10px] font-semibold text-slate-500 uppercase'>
                  Views
                </p>
                <div className='mt-1 flex items-center gap-1'>
                  <span className='text-xs text-slate-600'>0</span>
                  <button className='text-slate-400 hover:text-slate-600'>
                    <InformationCircleIcon className='h-3 w-3' />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </aside>
      ) : (
        <aside className='app-panel flex flex-col gap-4 p-3 lg:sticky lg:top-6 lg:self-start'>
          <div className='flex items-center justify-between'>
            <h2 className='text-sm font-semibold text-slate-900'>Overview</h2>
          </div>

          <div>
            <h3 className='mb-2 text-sm font-semibold text-slate-900'>
              {projectName}
            </h3>
          </div>

          <div>
            <label className='block text-xs font-medium text-slate-700'>
              Description
            </label>
            <input
              type='text'
              placeholder='Enter description...'
              className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:ring-2'
            />
          </div>

          <div>
            <p className='mb-2 text-xs font-semibold text-slate-700'>
              Documentation
            </p>
            <p className='text-xs text-slate-600'>
              No documentation{' '}
              <button className='text-brand hover:underline'>Add &gt;</button>
            </p>
          </div>

          <div>
            <p className='mb-2 text-xs font-semibold text-slate-700'>
              Point of contact
            </p>
            <p className='mb-2 text-xs text-slate-600'>
              Add a user or group to act as the point of contact for issues or
              questions regarding this project.
            </p>
            <button className='text-brand text-xs hover:underline'>
              + Add
            </button>
          </div>

          <div>
            <p className='mb-2 text-xs font-semibold text-slate-700'>
              Metadata
            </p>
            <div className='space-y-2'>
              <div>
                <p className='text-[10px] font-semibold text-slate-500 uppercase'>
                  RID
                </p>
                <div className='mt-1 flex items-center gap-2'>
                  <code className='rounded bg-slate-100 px-2 py-1 text-[10px] text-slate-700'>
                    5c-ac23-170d46b994c8
                  </code>
                  <button className='text-xs text-slate-500 hover:text-slate-700'>
                    Copy
                  </button>
                </div>
              </div>
              <div>
                <p className='text-[10px] font-semibold text-slate-500 uppercase'>
                  Location
                </p>
                <p className='mt-1 text-xs text-slate-600'>
                  /Ontologize Public-33fd9b/[Gena] Applied Notional Project |
                  Copy
                </p>
              </div>
              <div>
                <p className='text-[10px] font-semibold text-slate-500 uppercase'>
                  Space
                </p>
                <p className='mt-1 text-xs text-slate-600'>
                  Ontologize Public-33fd9b
                </p>
              </div>
              <div>
                <p className='text-[10px] font-semibold text-slate-500 uppercase'>
                  Created
                </p>
                <p className='mt-1 text-xs text-slate-600'>
                  Nov 13, 2024, 11:02 AM by Gena Coblentz
                </p>
              </div>
              <div>
                <p className='text-[10px] font-semibold text-slate-500 uppercase'>
                  Last modified
                </p>
                <p className='mt-1 text-xs text-slate-600'>
                  Nov 13, 2024, 11:02 AM by Gena Coblentz
                </p>
              </div>
              <div>
                <p className='text-[10px] font-semibold text-slate-500 uppercase'>
                  Views
                </p>
                <div className='mt-1 flex items-center gap-1'>
                  <span className='text-xs text-slate-600'>9</span>
                  <button className='text-slate-400 hover:text-slate-600'>
                    <InformationCircleIcon className='h-3 w-3' />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Pipeline 创建模态框 */}
      {showPipelineModal && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
          <div className='w-full max-w-xl rounded-xl border border-slate-200 bg-white shadow-xl'>
            <div className='flex items-center justify-between border-b border-slate-200 px-6 py-4'>
              <h2 className='text-lg font-semibold text-slate-900'>
                Create new pipeline
              </h2>
              <button
                onClick={() => setShowPipelineModal(false)}
                className='rounded p-1 hover:bg-slate-100'
              >
                <XMarkIcon className='h-5 w-5 text-slate-500' />
              </button>
            </div>

            <div className='space-y-6 px-6 py-5'>
              <div>
                <p className='mb-2 text-xs font-semibold text-slate-700'>
                  Pipeline name and location
                </p>
                <div className='flex items-center gap-2'>
                  <input
                    type='text'
                    value={pipelineName}
                    onChange={(e) => setPipelineName(e.target.value)}
                    className='focus:border-brand focus:ring-brand/30 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2'
                  />
                  <button className='rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50'>
                    Edit location
                  </button>
                </div>
                <p className='mt-2 text-xs text-slate-500'>
                  /Ontologize Public-33fd9b/[Gena] Applied Notional Project
                </p>
              </div>

              <div>
                <p className='mb-2 text-xs font-semibold text-slate-700'>
                  Pipeline type
                </p>
                <div className='grid grid-cols-3 gap-3'>
                  <button
                    onClick={() => setPipelineType('batch')}
                    className={`rounded-xl border px-4 py-3 text-left text-xs ${
                      pipelineType === 'batch'
                        ? 'border-brand bg-blue-50 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <p className='text-sm font-semibold'>Batch pipeline</p>
                    <p className='mt-1 text-[11px] text-slate-600'>
                      Builds and transforms entire datasets on each deploy. Use
                      for data that is ingested periodically.
                    </p>
                  </button>

                  <button
                    onClick={() => setPipelineType('streaming')}
                    className={`rounded-xl border px-4 py-3 text-left text-xs ${
                      pipelineType === 'streaming'
                        ? 'border-brand bg-blue-50 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <p className='text-sm font-semibold'>Streaming pipeline</p>
                    <p className='mt-1 text-[11px] text-slate-600'>
                      Transforms data continuously as new data is made
                      available. Use for high-frequency data ingestion.
                    </p>
                  </button>

                  <button
                    onClick={() => setPipelineType('lightweight')}
                    className={`rounded-xl border px-4 py-3 text-left text-xs ${
                      pipelineType === 'lightweight'
                        ? 'border-brand bg-blue-50 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <p className='text-sm font-semibold'>
                      Lightweight pipeline
                    </p>
                    <p className='mt-1 text-[11px] text-slate-600'>
                      A lightweight alternative to batch pipelines for faster
                      execution. Only supports a limited amount of expressions.
                    </p>
                  </button>
                </div>
              </div>
            </div>

            <div className='flex items-center justify-end gap-3 border-t border-slate-200 px-6 py-4'>
              <button
                onClick={() => setShowPipelineModal(false)}
                className='rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
              >
                Back
              </button>
              <button
                onClick={() => {
                  const newPipelineId = `pipeline-${Date.now()}`;
                  const newPipeline: FileItem = {
                    id: newPipelineId,
                    name: `Pipeline: ${pipelineName}`,
                    type: 'file',
                    lastUpdated: formatTimestamp(),
                    tags: [
                      'Pipeline Builder',
                      pipelineType === 'batch'
                        ? 'Batch'
                        : pipelineType === 'streaming'
                          ? 'Streaming'
                          : 'Lightweight'
                    ],
                    resourceType: 'Pipeline Builder',
                    icon: CodeBracketIcon
                  };
                  setFiles((prev) => [newPipeline, ...prev]);
                  setPendingPipelineId(newPipelineId);
                  setShowPipelineModal(false);
                  setShowAddDataModal(true);
                }}
                className='rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-green-700'
              >
                Create pipeline
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 新建文件夹模态框 */}
      {showFolderModal && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
          <div className='w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-xl'>
            <div className='flex items-center justify-between border-b border-slate-200 px-6 py-4'>
              <h2 className='text-lg font-semibold text-slate-900'>
                Create folder
              </h2>
              <button
                onClick={() => setShowFolderModal(false)}
                className='rounded p-1 hover:bg-slate-100'
              >
                <XMarkIcon className='h-5 w-5 text-slate-500' />
              </button>
            </div>

            <div className='space-y-4 px-6 py-5'>
              <div>
                <label className='block text-sm font-medium text-slate-700'>
                  Folder name
                </label>
                <input
                  type='text'
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder='Speedrun: Your First AIP Workflow'
                  className='focus:border-brand focus:ring-brand/30 mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2'
                />
              </div>
              <div>
                <p className='text-xs font-semibold text-slate-600'>Location</p>
                <p className='mt-1 text-xs text-slate-500'>
                  /Ontologize Public-33fd9b/[Gena] Applied Notional Project
                </p>
              </div>
            </div>

            <div className='flex items-center justify-end gap-3 border-t border-slate-200 px-6 py-4'>
              <button
                onClick={() => setShowFolderModal(false)}
                className='rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
              >
                Cancel
              </button>
              <button
                onClick={handleCreateFolder}
                disabled={!newFolderName.trim()}
                className='bg-brand rounded-lg px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-slate-300'
              >
                Create folder
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 文件上传模态框 */}
      {showUploadModal && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
          <div className='w-full max-w-2xl rounded-xl border border-slate-200 bg-white shadow-xl'>
            <div className='flex items-center justify-between border-b border-slate-200 px-6 py-4'>
              <div className='flex items-center gap-2'>
                <CloudArrowUpIcon className='h-5 w-5 text-slate-600' />
                <h2 className='text-lg font-semibold text-slate-900'>
                  Upload files
                </h2>
              </div>
              <button
                onClick={() => {
                  setShowUploadModal(false);
                  setUploadStep(1);
                }}
                className='rounded p-1 hover:bg-slate-100'
              >
                <XMarkIcon className='h-5 w-5 text-slate-500' />
              </button>
            </div>

            {uploadStep === 1 ? (
              <>
                <div className='p-6'>
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`rounded-lg border-2 border-dashed p-12 text-center transition-colors ${
                      isDragging
                        ? 'border-brand bg-brand/5'
                        : 'border-slate-300 bg-slate-50'
                    }`}
                  >
                    <CloudArrowUpIcon className='mx-auto h-12 w-12 text-slate-400' />
                    <p className='mt-4 text-sm text-slate-600'>
                      Drop files here or{' '}
                      <label className='text-brand cursor-pointer hover:underline'>
                        choose from your computer
                        <input
                          type='file'
                          multiple
                          className='hidden'
                          onChange={handleFileInput}
                        />
                      </label>
                    </p>
                  </div>

                  {uploadFiles.length > 0 && (
                    <div className='mt-4 space-y-2'>
                      {uploadFiles.map((file, index) => (
                        <div
                          key={index}
                          className='flex items-center justify-between rounded-lg border border-slate-200 bg-white p-3'
                        >
                          <div className='flex items-center gap-3'>
                            <DocumentIcon className='h-5 w-5 text-slate-400' />
                            <div>
                              <p className='text-sm font-medium text-slate-900'>
                                {file.name}
                              </p>
                              <p className='text-xs text-slate-500'>
                                {(file.size / 1024).toFixed(2)} KB
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => removeFile(index)}
                            className='rounded p-1 hover:bg-slate-100'
                          >
                            <XMarkIcon className='h-4 w-4 text-slate-500' />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className='mt-6 space-y-3'>
                    <label className='flex items-start gap-3'>
                      <input
                        type='radio'
                        name='upload-type'
                        checked={uploadMode === 'media-set'}
                        onChange={() => setUploadMode('media-set')}
                        className='mt-1'
                      />
                      <div>
                        <p className='text-sm font-medium text-slate-900'>
                          Upload to a new media set (recommended)
                        </p>
                        <p className='mt-1 text-xs text-slate-600'>
                          Media sets enable media-specific capabilities for
                          media files (e.g., audio, imagery, video, and
                          documents).{' '}
                          <a className='text-brand hover:underline' href='#'>
                            Documentation
                          </a>
                        </p>
                      </div>
                    </label>

                    <label className='flex items-start gap-3'>
                      <input
                        type='radio'
                        name='upload-type'
                        checked={uploadMode === 'unstructured'}
                        onChange={() => setUploadMode('unstructured')}
                        className='mt-1'
                      />
                      <div>
                        <p className='text-sm font-medium text-slate-900'>
                          Upload to a new unstructured dataset
                        </p>
                        <p className='mt-1 text-xs text-slate-600'>
                          Unstructured datasets can store arbitrary files for
                          processing and analysis.
                        </p>
                      </div>
                    </label>

                    <label className='flex items-start gap-3'>
                      <input
                        type='radio'
                        name='upload-type'
                        checked={uploadMode === 'raw'}
                        onChange={() => setUploadMode('raw')}
                        className='mt-1'
                      />
                      <div>
                        <p className='text-sm font-medium text-slate-900'>
                          Upload as individual raw files
                        </p>
                        <p className='mt-1 text-xs text-slate-600'>
                          Raw files cannot be used in pipelines, analyses, or
                          models.
                        </p>
                      </div>
                    </label>
                  </div>
                </div>

                <div className='flex justify-end gap-3 border-t border-slate-200 px-6 py-4'>
                  <button
                    onClick={() => {
                      setShowUploadModal(false);
                      setUploadStep(1);
                    }}
                    className='rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setUploadStep(2)}
                    disabled={uploadFiles.length === 0}
                    className='bg-brand rounded-lg px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-slate-300'
                  >
                    Next
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className='p-6'>
                  <p className='text-sm font-semibold text-slate-900'>
                    Write mode
                  </p>
                  <div className='mt-3 space-y-3'>
                    <label className='block cursor-pointer'>
                      <div
                        className={`rounded-lg border px-4 py-3 text-sm ${
                          writeMode === 'transactionless'
                            ? 'border-brand bg-blue-50'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className='flex items-center justify-between'>
                          <div>
                            <p className='text-sm font-semibold text-slate-900'>
                              Transactionless
                            </p>
                            <p className='mt-1 text-xs text-slate-600'>
                              Updates reflected immediately.
                            </p>
                          </div>
                          <input
                            type='radio'
                            name='write-mode'
                            checked={writeMode === 'transactionless'}
                            onChange={() => setWriteMode('transactionless')}
                          />
                        </div>
                        <ul className='mt-2 list-disc space-y-1 pl-5 text-xs text-slate-600'>
                          <li>Writes are immediately reflected per item</li>
                          <li>Failures are limited to an item</li>
                          <li>
                            No snapshot concept: deletion and overwrite must
                            happen on per-item basis
                          </li>
                        </ul>
                      </div>
                    </label>

                    <label className='block cursor-pointer'>
                      <div
                        className={`rounded-lg border px-4 py-3 text-sm ${
                          writeMode === 'transactional'
                            ? 'border-brand bg-blue-50'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className='flex items-center justify-between'>
                          <div>
                            <p className='text-sm font-semibold text-slate-900'>
                              Transactional
                            </p>
                            <p className='mt-1 text-xs text-slate-600'>
                              Transaction-based guarantees, similar to datasets.
                            </p>
                          </div>
                          <input
                            type='radio'
                            name='write-mode'
                            checked={writeMode === 'transactional'}
                            onChange={() => setWriteMode('transactional')}
                          />
                        </div>
                        <ul className='mt-2 list-disc space-y-1 pl-5 text-xs text-slate-600'>
                          <li>One open transaction at a time per media set</li>
                          <li>
                            Maximum of 10,000 files written per transaction
                          </li>
                          <li>No writes committed upon build failure</li>
                          <li>Supports snapshot and incremental builds</li>
                        </ul>
                      </div>
                    </label>
                  </div>
                </div>

                <div className='flex justify-end gap-3 border-t border-slate-200 px-6 py-4'>
                  <button
                    onClick={() => setUploadStep(1)}
                    className='rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
                  >
                    Back
                  </button>
                  <button
                    onClick={handleUploadSubmit}
                    disabled={uploadFiles.length === 0}
                    className='bg-brand rounded-lg px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-slate-300'
                  >
                    Upload
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Add data 模态框 - 用于 Pipeline Builder */}
      {showAddDataModal && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
          <div className='w-full max-w-6xl rounded-xl border border-slate-200 bg-white shadow-xl'>
            <div className='flex items-center justify-between border-b border-slate-200 px-6 py-4'>
              <h2 className='text-lg font-semibold text-slate-900'>Add data</h2>
              <button
                onClick={() => {
                  setShowAddDataModal(false);
                  setPendingPipelineId(null);
                }}
                className='rounded p-1 hover:bg-slate-100'
              >
                <XMarkIcon className='h-5 w-5 text-slate-500' />
              </button>
            </div>

            <div className='flex h-[600px]'>
              {/* 左侧数据集列表 */}
              <div className='w-80 border-r border-slate-200 p-4'>
                <div className='mb-4'>
                  <div className='relative'>
                    <MagnifyingGlassIcon className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400' />
                    <input
                      type='text'
                      placeholder='Search all files'
                      className='focus:border-brand focus:ring-brand/30 w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 outline-none focus:ring-2'
                    />
                  </div>
                </div>
                <div className='mb-2 flex items-center gap-1 text-xs text-slate-600'>
                  <button className='hover:text-slate-900'>...</button>
                  <ChevronRightIcon className='h-3 w-3' />
                  <span>[Gena] Applied Notional Project</span>
                  <ChevronRightIcon className='h-3 w-3' />
                  <span>D...</span>
                </div>
                <div className='space-y-1'>
                  {files.map((file) => {
                    const isSelected = selectedDatasets.includes(file.id);
                    return (
                      <div
                        key={file.id}
                        className={`group flex items-center justify-between rounded-lg px-3 py-2 transition-colors ${
                          isSelected ? 'bg-blue-50' : 'hover:bg-slate-50'
                        }`}
                      >
                        <button
                          onClick={() => {
                            if (isSelected) {
                              setSelectedDatasets(
                                selectedDatasets.filter((id) => id !== file.id)
                              );
                            } else {
                              setSelectedDatasets([
                                ...selectedDatasets,
                                file.id
                              ]);
                            }
                            setPreviewDataset(file);
                          }}
                          className='flex flex-1 items-center gap-2 text-left'
                        >
                          <DocumentIcon className='h-4 w-4 text-slate-400' />
                          <div className='flex flex-col'>
                            <span className='text-sm text-slate-900'>
                              {file.name}
                            </span>
                            <span className='text-[11px] text-slate-500'>
                              {file.resourceType || 'Dataset'}
                            </span>
                          </div>
                        </button>
                        {isSelected && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedDatasets(
                                selectedDatasets.filter((id) => id !== file.id)
                              );
                            }}
                            className='rounded-full bg-red-100 p-1 text-red-600 opacity-0 transition-opacity group-hover:opacity-100'
                            title='Remove from selection'
                          >
                            <XMarkIcon className='h-3 w-3' />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
                <button
                  onClick={() => {
                    setSelectedDatasets(files.map((f) => f.id));
                  }}
                  className='mt-4 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50'
                >
                  + Add all to selection
                </button>
              </div>

              {/* 中间详情面板 */}
              <div className='flex-1 border-r border-slate-200 p-4'>
                {previewDataset ? (
                  <div className='h-full'>
                    <h3 className='mb-2 text-sm font-semibold text-slate-900'>
                      {previewDataset.name}
                    </h3>
                    <p className='text-xs text-slate-600'>
                      {previewDataset.columnCount || 6} columns •{' '}
                      {previewDataset.size || '29.3KB'}
                    </p>
                    <p className='mt-2 text-[11px] text-slate-500'>
                      {previewDataset.resourceType || 'Dataset'}
                    </p>
                    {/* 可以在这里显示更多详情 */}
                  </div>
                ) : (
                  <div className='flex h-full flex-col items-center justify-center'>
                    <DocumentIcon className='h-12 w-12 text-slate-300' />
                    <p className='mt-4 text-sm text-slate-600'>
                      Select a dataset to view details
                    </p>
                  </div>
                )}
              </div>

              {/* 右侧已选数据集列表 */}
              <div className='w-80 p-4'>
                <h3 className='mb-4 text-sm font-semibold text-slate-900'>
                  Datasets to add ({selectedDatasets.length})
                </h3>
                <div className='space-y-2'>
                  {selectedDatasets.map((datasetId) => {
                    const file = files.find((f) => f.id === datasetId);
                    if (!file) return null;
                    return (
                      <div
                        key={datasetId}
                        className='rounded-lg border border-slate-200 bg-white p-3'
                      >
                        <div className='flex items-start justify-between'>
                          <div className='flex-1'>
                            <p className='text-sm font-medium text-slate-900'>
                              {file.name}
                            </p>
                            <p className='mt-1 truncate text-xs text-slate-600'>
                              /Ontologize Public-33fd9b/[Gena] Applied N...
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              setSelectedDatasets(
                                selectedDatasets.filter(
                                  (id) => id !== datasetId
                                )
                              );
                            }}
                            className='ml-2 rounded-full bg-red-100 p-1 text-red-600'
                          >
                            <XMarkIcon className='h-3 w-3' />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className='mt-auto pt-4'>
                  <button
                    onClick={() => {
                      if (selectedDatasets.length > 0) {
                        // 跳转到 pipeline builder 页面，传递选中的数据集
                        const pipelineId = pendingPipelineId || 'new-pipeline';
                        const selectedFiles = files
                          .filter((file) => selectedDatasets.includes(file.id))
                          .map((file) => ({
                            id: file.id,
                            name: file.name,
                            resourceType: file.resourceType,
                            type: file.type
                          }));
                        const datasetParam = encodeURIComponent(
                          JSON.stringify(selectedFiles)
                        );
                        router.push(
                          `/app/projects/${id}/pipelines/${pipelineId}?datasets=${datasetParam}`
                        );
                        setPendingPipelineId(null);
                      }
                    }}
                    disabled={selectedDatasets.length === 0}
                    className='bg-brand w-full rounded-lg px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-slate-300'
                  >
                    Add data
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
