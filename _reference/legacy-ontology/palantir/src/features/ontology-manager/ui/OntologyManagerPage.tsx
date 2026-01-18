'use client';

import { useEffect, useMemo, useRef, useState, startTransition } from 'react';
import { useRouter } from 'next/navigation';
import {
  BoltIcon,
  CheckIcon,
  ChevronDownIcon,
  BookmarkIcon,
  CubeIcon,
  KeyIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  UserGroupIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';

import { useI18n } from '@/components/layout/LanguageProvider';
import { CreateObjectTypeWizard } from '@/components/ontology-manager/CreateObjectTypeWizard';
import PropertyFormModal from '@/components/ontology-manager/PropertyFormModal';
import type {
  BaseType,
  Property as PropertyDefinition
} from '@/components/ontology-manager/PropertyList';
import {
  functionRows,
  initialActionTypeRows,
  objectTypeRows as initialObjectTypeRows,
  linkTypeRows,
  newResourceOptions,
  propertyRows,
  recentObjectTypes,
  favoritedObjectTypes,
  favoritedGroups,
  recentlyModifiedObjectTypes,
  importantObjectTypes,
  groupRows as initialGroupRows,
  resourceNav,
  healthNav
} from '@/features/ontology-manager/lib/mock-data';
import type {
  ActiveView,
  ActionTypeRow,
  LinkTypeRow,
  PropertyRow,
  GroupRow,
  ObjectTypeRow
} from '@/features/ontology-manager/lib/types';
import { CreateActionTypeWizard } from '@/features/ontology-manager/ui/components/CreateActionTypeWizard';
import { CreateLinkTypeWizard } from '@/features/ontology-manager/ui/components/CreateLinkTypeWizard';
import { FunctionsView } from '@/features/ontology-manager/ui/components/FunctionsView';
import { GroupsView } from '@/features/ontology-manager/ui/components/GroupsView';
import { CreateGroupWizard } from '@/features/ontology-manager/ui/components/CreateGroupWizard';
import { LinkTypesGraphView } from '@/features/ontology-manager/ui/components/LinkTypesGraphView';
import { buildOntologyRid } from '@/lib/ontology-rid';
import { toPascalCase } from '@/lib/ontology-api-name';

const PROPERTY_MODAL_COLUMNS = [
  { id: 'embedding', name: 'embedding', type: 'vector' },
  { id: 'summary', name: 'summary', type: 'string' },
  { id: 'chunkId', name: 'chunkId', type: 'string' },
  { id: 'chunkNumber', name: 'chunkNumber', type: 'integer' },
  { id: 'content', name: 'content', type: 'string' },
  { id: 'pageNumber', name: 'pageNumber', type: 'integer' },
  { id: 'path', name: 'path', type: 'string' },
  { id: 'mediaReference', name: 'mediaReference', type: 'media reference' },
  { id: 'mediaItemRid', name: 'mediaItemRid', type: 'string' }
];

const toApiName = (value: string) =>
  value
    .trim()
    .split(/\s+/)
    .map((word, idx) =>
      idx === 0
        ? word.toLowerCase()
        : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join('')
    .replace(/[^A-Za-z0-9_]/g, '');

const mapRowTypeToBaseType = (type: PropertyRow['type']): BaseType => {
  if (type === 'Number') return 'Double';
  if (type === 'Date') return 'Date';
  if (type === 'Boolean') return 'Boolean';
  return 'String';
};

const mapBaseTypeToRowType = (baseType: BaseType): PropertyRow['type'] => {
  if (baseType === 'Date' || baseType === 'Timestamp') return 'Date';
  if (baseType === 'Boolean') return 'Boolean';
  if (baseType === 'Integer' || baseType === 'Double') return 'Number';
  return 'String';
};

// 图标组件
const ObjectTypeIcon = ({
  icon,
  className = 'h-5 w-5'
}: {
  icon?: string;
  className?: string;
}) => {
  if (!icon) return <CubeIcon className={className} />;

  // 根据图标类型返回不同的 SVG
  switch (icon) {
    case 'person':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path
            fillRule='evenodd'
            d='M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z'
            clipRule='evenodd'
          />
        </svg>
      );
    case 'building':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path
            fillRule='evenodd'
            d='M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z'
            clipRule='evenodd'
          />
        </svg>
      );
    case 'dollar':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path d='M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z' />
          <path
            fillRule='evenodd'
            d='M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z'
            clipRule='evenodd'
          />
        </svg>
      );
    case 'door':
    case 'door-arrow':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path d='M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z' />
        </svg>
      );
    case 'star':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
        </svg>
      );
    case 'box':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path d='M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z' />
        </svg>
      );
    case 'car':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path d='M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z' />
          <path d='M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a2.5 2.5 0 014.9 0H17a1 1 0 001-1V5a1 1 0 00-1-1H3zM3 5h14v10h-1.05a2.5 2.5 0 00-4.9 0H8.95a2.5 2.5 0 00-4.9 0H3V5z' />
        </svg>
      );
    case 'tag':
      return (
        <svg className={className} fill='currentColor' viewBox='0 0 20 20'>
          <path
            fillRule='evenodd'
            d='M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A.997.997 0 012 10V5a3 3 0 013-3h5c.256 0 .512.098.707.293l7 7zM5 6a1 1 0 100-2 1 1 0 000 2z'
            clipRule='evenodd'
          />
        </svg>
      );
    case 'cube':
    default:
      return <CubeIcon className={className} />;
  }
};

const OBJECT_TYPE_SWATCHES = [
  { bg: 'bg-slate-50', text: 'text-slate-600', border: 'border-slate-200' },
  { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
  { bg: 'bg-teal-50', text: 'text-teal-600', border: 'border-teal-200' }
] as const;

const hashLabel = (value: string) => {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
};

const getObjectTypeSwatch = (name: string) =>
  OBJECT_TYPE_SWATCHES[hashLabel(name) % OBJECT_TYPE_SWATCHES.length];

const LinkTypeObjectBadge = ({
  name,
  icon
}: {
  name: string;
  icon?: string;
}) => {
  const swatch = getObjectTypeSwatch(name);
  return (
    <div className='flex items-center gap-2'>
      <div
        className={`flex h-5 w-5 items-center justify-center rounded-[4px] border ${swatch.bg} ${swatch.border}`}
      >
        <ObjectTypeIcon icon={icon} className={`h-3.5 w-3.5 ${swatch.text}`} />
      </div>
      <span className='text-xs font-medium text-slate-900'>{name}</span>
    </div>
  );
};

const getRelationshipLabel = (
  type: LinkTypeRow['type'],
  t: (en: string, zh: string) => string
) => {
  if (type === 'One to one') return t('One to one', '一对一');
  if (type === 'One to many') return t('One to many', '一对多');
  if (type === 'Many to one') return t('Many to one', '多对一');
  return t('Many to many', '多对多');
};

const RelationshipVisualIcon = ({ type }: { type: LinkTypeRow['type'] }) => {
  if (type === 'Many to many') {
    return (
      <svg
        className='h-5 w-5 text-slate-500'
        viewBox='0 0 20 20'
        fill='none'
        aria-hidden
      >
        <circle cx='4' cy='6' r='2' fill='currentColor' />
        <circle cx='4' cy='14' r='2' fill='currentColor' />
        <circle cx='16' cy='6' r='2' fill='currentColor' />
        <circle cx='16' cy='14' r='2' fill='currentColor' />
        <line
          x1='6.5'
          y1='6'
          x2='13.5'
          y2='14'
          stroke='currentColor'
          strokeWidth='1.4'
        />
        <line
          x1='6.5'
          y1='14'
          x2='13.5'
          y2='6'
          stroke='currentColor'
          strokeWidth='1.4'
        />
      </svg>
    );
  }
  if (type === 'Many to one') {
    return (
      <svg
        className='h-5 w-5 text-slate-500'
        viewBox='0 0 20 20'
        fill='none'
        aria-hidden
      >
        <circle cx='4' cy='6' r='2' fill='currentColor' />
        <circle cx='4' cy='14' r='2' fill='currentColor' />
        <circle cx='16' cy='10' r='2' fill='currentColor' />
        <line
          x1='6.5'
          y1='6'
          x2='13.5'
          y2='10'
          stroke='currentColor'
          strokeWidth='1.4'
        />
        <line
          x1='6.5'
          y1='14'
          x2='13.5'
          y2='10'
          stroke='currentColor'
          strokeWidth='1.4'
        />
      </svg>
    );
  }
  if (type === 'One to many') {
    return (
      <svg
        className='h-5 w-5 text-slate-500'
        viewBox='0 0 20 20'
        fill='none'
        aria-hidden
      >
        <circle cx='4' cy='10' r='2' fill='currentColor' />
        <circle cx='16' cy='6' r='2' fill='currentColor' />
        <circle cx='16' cy='14' r='2' fill='currentColor' />
        <line
          x1='6.5'
          y1='10'
          x2='13.5'
          y2='6'
          stroke='currentColor'
          strokeWidth='1.4'
        />
        <line
          x1='6.5'
          y1='10'
          x2='13.5'
          y2='14'
          stroke='currentColor'
          strokeWidth='1.4'
        />
      </svg>
    );
  }
  return (
    <svg
      className='h-5 w-5 text-slate-500'
      viewBox='0 0 20 20'
      fill='none'
      aria-hidden
    >
      <circle cx='4' cy='10' r='2' fill='currentColor' />
      <circle cx='16' cy='10' r='2' fill='currentColor' />
      <line
        x1='6.5'
        y1='10'
        x2='13.5'
        y2='10'
        stroke='currentColor'
        strokeWidth='1.4'
        strokeLinecap='round'
      />
    </svg>
  );
};

type EditEntry = {
  id: string;
  title: string;
  detail?: string;
  resourceType: string;
  createdAt: string;
};

export default function OntologyManagerPage() {
  const { t } = useI18n();
  const router = useRouter();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeView, setActiveView] = useState<ActiveView>('object-types');
  const [showNewMenu, setShowNewMenu] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [branchMenuOpen, setBranchMenuOpen] = useState(false);
  const [branchSearch, setBranchSearch] = useState('');
  const [activeBranch, setActiveBranch] = useState('Main');
  const [showCreateBranchModal, setShowCreateBranchModal] = useState(false);
  const [branchName, setBranchName] = useState('your_username/e2eaipspeedrun');
  const [enableIndexing, setEnableIndexing] = useState(false);
  const [showReviewEdits, setShowReviewEdits] = useState(false);
  const [editsByBranch, setEditsByBranch] = useState<
    Record<string, EditEntry[]>
  >({});
  const [objectTypes, setObjectTypes] = useState<ObjectTypeRow[]>(() => [
    ...initialObjectTypeRows
  ]);
  const [propertyRowsState, setPropertyRowsState] = useState<PropertyRow[]>(
    () => [...propertyRows]
  );
  const [showCreateActionType, setShowCreateActionType] = useState(false);
  const [showCreateLinkType, setShowCreateLinkType] = useState(false);
  const [actionTypeRows, setActionTypeRows] = useState<ActionTypeRow[]>(
    initialActionTypeRows
  );
  const [linkTypes, setLinkTypes] = useState<LinkTypeRow[]>(() => [
    ...linkTypeRows
  ]);
  const [showCreateObjectType, setShowCreateObjectType] = useState(false);
  const [showCreateProperty, setShowCreateProperty] = useState(false);
  const [propertyObjectTypeFilter, setPropertyObjectTypeFilter] =
    useState<string>('');
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [editingGroup, setEditingGroup] = useState<GroupRow | null>(null);
  const [groups, setGroups] = useState<GroupRow[]>(() => [...initialGroupRows]);
  const [linkTypesViewMode, setLinkTypesViewMode] = useState<'table' | 'graph'>(
    'table'
  );
  const [selectedOntology, setSelectedOntology] = useState(
    'Ontologize Public Ontology'
  );
  const [ontologyMenuOpen, setOntologyMenuOpen] = useState(false);
  const [showCreateOntologyModal, setShowCreateOntologyModal] = useState(false);
  const [newOntologyName, setNewOntologyName] = useState('');

  // 本体列表
  const [ontologies, setOntologies] = useState([
    {
      id: 'ontologize-public',
      name: 'Ontologize Public Ontology',
      rid: buildOntologyRid('ontology', 'ontologize-public'),
      apiName: toPascalCase('Ontologize Public Ontology'),
      description:
        'The default public ontology for Ontologize platform. Contains commonly used object types, link types, and actions for general business operations.'
    },
    {
      id: 'enterprise-ontology',
      name: 'Enterprise Ontology',
      rid: buildOntologyRid('ontology', 'enterprise-ontology'),
      apiName: toPascalCase('Enterprise Ontology'),
      description:
        'Enterprise-level ontology for internal business processes and data management.'
    },
    {
      id: 'custom-ontology',
      name: 'Custom Ontology',
      rid: buildOntologyRid('ontology', 'custom-ontology'),
      apiName: toPascalCase('Custom Ontology'),
      description:
        'Custom ontology for specific project requirements and domain modeling.'
    }
  ]);

  const handleCreateOntology = () => {
    if (!newOntologyName.trim()) return;

    const name = newOntologyName.trim();
    const newId = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const newOntology = {
      id: newId,
      name: name,
      rid: buildOntologyRid('ontology', newId),
      apiName: toPascalCase(name),
      description: ''
    };

    setOntologies((prev) => [...prev, newOntology]);
    setSelectedOntology(newOntology.name);
    setNewOntologyName('');
    setShowCreateOntologyModal(false);
  };

  const translateResourceLabel = (label: string): string => {
    const translations: Record<string, string> = {
      Ontology: t('Ontology', '本体'),
      'Object type': t('Object type', '对象类型'),
      'Link type': t('Link type', '链接类型'),
      'Action type': t('Action type', '动作类型'),
      Function: t('Function', '函数'),
      'Shared property': t('Shared property', '共享属性'),
      Group: t('Group', '分组'),
      Interface: t('Interface', '接口'),
      'Value type': t('Value type', '值类型')
    };
    return translations[label] || label;
  };

  const translateLabel = (label: string): string => {
    const translations: Record<string, string> = {
      Discover: t('Discover', '发现'),
      Proposals: t('Proposals', '提案'),
      History: t('History', '历史'),
      'Object types': t('Object types', '对象类型'),
      Properties: t('Properties', '属性'),
      'Link types': t('Link types', '链接类型'),
      'Action types': t('Action types', '动作类型'),
      Functions: t('Functions', '函数'),
      'Shared properties': t('Shared properties', '共享属性'),
      Groups: t('Groups', '分组'),
      Interfaces: t('Interfaces', '接口'),
      'Value types': t('Value types', '值类型'),
      'Health issues': t('Health issues', '健康问题'),
      Cleanup: t('Cleanup', '清理'),
      'Ontology configuration': t('Ontology configuration', '本体配置')
    };
    return translations[label] || label;
  };

  const translateResourceDescription = (description: string): string => {
    const translations: Record<string, string> = {
      'Create a new ontology to organize object types, link types, and action types':
        t(
          'Create a new ontology to organize object types, link types, and action types',
          '创建新本体以组织对象类型、链接类型和动作类型'
        ),
      'Map datasets and models to object types': t(
        'Map datasets and models to object types',
        '将数据集和模型映射到对象类型'
      ),
      'Create relationships between object types': t(
        'Create relationships between object types',
        '创建对象类型之间的关系'
      ),
      'Allow users to writeback to their ontology': t(
        'Allow users to writeback to their ontology',
        '允许用户回写到其本体'
      ),
      'Define object modifications in code': t(
        'Define object modifications in code',
        '在代码中定义对象修改'
      ),
      'Create properties that can be shared across object types': t(
        'Create properties that can be shared across object types',
        '创建可在对象类型之间共享的属性'
      ),
      'Use groups to create ontology taxonomies': t(
        'Use groups to create ontology taxonomies',
        '使用分组创建本体分类'
      ),
      'Use interfaces to build against abstract types': t(
        'Use interfaces to build against abstract types',
        '使用接口构建抽象类型'
      ),
      'Define constraints that can be applied to property values': t(
        'Define constraints that can be applied to property values',
        '定义可应用于属性值的约束'
      )
    };
    return translations[description] || description;
  };

  const editsForBranch = editsByBranch[activeBranch] ?? [];
  const edits = editsForBranch.length;

  const logEdit = (entry: Omit<EditEntry, 'id' | 'createdAt'>) => {
    const createdAt = new Date().toLocaleString();
    setEditsByBranch((prev) => ({
      ...prev,
      [activeBranch]: [
        ...(prev[activeBranch] ?? []),
        {
          id: `edit-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          createdAt,
          ...entry
        }
      ]
    }));
  };

  const clearEdits = () => {
    setEditsByBranch((prev) => ({
      ...prev,
      [activeBranch]: []
    }));
  };

  const highlightMatch = (label: string, query: string) => {
    const normalized = label.toLowerCase();
    const index = normalized.indexOf(query);
    if (index === -1) return label;
    const before = label.slice(0, index);
    const match = label.slice(index, index + query.length);
    const after = label.slice(index + query.length);
    return (
      <>
        {before}
        <span className='font-semibold text-slate-900'>{match}</span>
        {after}
      </>
    );
  };

  type ActionTypeTag = 'create' | 'edit' | 'delete' | 'function';

  const ACTION_TYPE_TAG_ORDER: ActionTypeTag[] = [
    'create',
    'edit',
    'delete',
    'function'
  ];

  const getActionTypeTagLabel = (tag: ActionTypeTag) => {
    switch (tag) {
      case 'create':
        return t('Create object', '创建对象');
      case 'edit':
        return t('Edit object', '编辑对象');
      case 'delete':
        return t('Delete object', '删除对象');
      case 'function':
        return t('Function', '函数');
    }
  };

  const splitChipValues = (value?: string) =>
    (value ?? '')
      .split(/[;,]/g)
      .map((item) => item.trim())
      .filter(Boolean);

  const getActionTypeTags = (row: ActionTypeRow): ActionTypeTag[] => {
    const operation = (row.operation ?? '').toLowerCase();
    const tags = new Set<ActionTypeTag>();

    if (
      row.kind === 'Function' ||
      row.kind === 'Webhook' ||
      operation.includes('function') ||
      operation.includes('webhook')
    ) {
      tags.add('function');
    }

    if (operation.includes('create') && operation.includes('object'))
      tags.add('create');
    if (
      operation.includes('modify') ||
      operation.includes('edit') ||
      operation.includes('update')
    ) {
      tags.add('edit');
    }
    if (operation.includes('delete')) tags.add('delete');

    // Link actions change object relationships; map them to "edit" for this first iteration.
    if (row.kind === 'Link') tags.add('edit');

    return ACTION_TYPE_TAG_ORDER.filter((tag) => tags.has(tag));
  };

  const searchQuery = search.trim().toLowerCase();
  const searchResults = useMemo(() => {
    if (!searchQuery) {
      return {
        objectTypes: [],
        linkTypes: [],
        actionTypes: [],
        functions: [],
        properties: [],
        groups: []
      };
    }

    const matches = (value?: string) =>
      !!value && value.toLowerCase().includes(searchQuery);

    return {
      objectTypes: objectTypes.filter(
        (row) => matches(row.name) || matches(row.id)
      ),
      linkTypes: linkTypes.filter(
        (row) => matches(row.name) || matches(row.source) || matches(row.target)
      ),
      actionTypes: actionTypeRows.filter(
        (row) =>
          matches(row.name) || matches(row.objectType) || matches(row.operation)
      ),
      functions: functionRows.filter(
        (row) => matches(row.name) || matches(row.repository)
      ),
      properties: propertyRowsState.filter(
        (row) => matches(row.name) || matches(row.objectType)
      ),
      groups: groups.filter((row) => matches(row.name))
    };
  }, [
    actionTypeRows,
    groups,
    linkTypes,
    objectTypes,
    propertyRowsState,
    searchQuery
  ]);

  const hasSearchResults =
    searchResults.objectTypes.length > 0 ||
    searchResults.linkTypes.length > 0 ||
    searchResults.actionTypes.length > 0 ||
    searchResults.functions.length > 0 ||
    searchResults.properties.length > 0 ||
    searchResults.groups.length > 0;

  const updateHash = (view: ActiveView) => {
    if (typeof window === 'undefined') return;
    const scrollTop = window.scrollY;
    router.push(`/app/ontology-manager#${view}`, { scroll: false });
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: scrollTop });
    });
  };

  const handleSearchSelect = (href: string, view?: ActiveView) => {
    setIsSearchOpen(false);
    setSearch('');
    if (view) {
      startTransition(() => setActiveView(view));
    }
    if (href.startsWith('/app/ontology-manager#') && view) {
      updateHash(view);
      return;
    }
    router.push(href);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsSearchOpen(true);
        searchInputRef.current?.focus();
      }
      if (event.key === 'Escape') {
        setIsSearchOpen(false);
        setSearch('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash) {
        setActiveView('object-types');
        return;
      }
      if (hash === 'action-types') setActiveView('action-types');
      if (hash === 'object-types') setActiveView('object-types');
      if (hash === 'link-types') setActiveView('link-types');
      if (hash === 'functions') setActiveView('functions');
      if (hash === 'properties') setActiveView('properties');
      if (hash === 'groups') setActiveView('groups');
      if (hash === 'proposals') setActiveView('proposals');
      if (hash === 'history') setActiveView('history');
    };

    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  useEffect(() => {
    if (propertyObjectTypeFilter) return;
    if (objectTypes.length === 0) return;
    const availableIds = new Set(objectTypes.map((row) => row.id));
    const propertyMatch = propertyRowsState.find((row) =>
      availableIds.has(row.objectTypeId)
    )?.objectTypeId;
    setPropertyObjectTypeFilter(propertyMatch ?? objectTypes[0].id);
  }, [objectTypes, propertyObjectTypeFilter, propertyRowsState]);

  const filteredRows = objectTypes
    .filter((row) =>
      row.name.toLowerCase().includes(search.toLowerCase().trim())
    )
    .sort((a, b) => {
      if (a.name === 'Customer') return -1;
      if (b.name === 'Customer') return 1;
      return 0;
    });

  const filteredActionTypes = actionTypeRows.filter((row) =>
    row.name.toLowerCase().includes(search.toLowerCase().trim())
  );

  const filteredLinkTypes = linkTypes.filter((row) =>
    row.name.toLowerCase().includes(search.toLowerCase().trim())
  );
  const linkTypeIconMap = useMemo(
    () => new Map(objectTypes.map((row) => [row.name, row.icon])),
    [objectTypes]
  );

  const filteredProperties: PropertyRow[] = useMemo(() => {
    const q = search.toLowerCase().trim();
    return propertyRowsState.filter((row) => {
      const matchesSearch =
        !q ||
        row.name.toLowerCase().includes(q) ||
        row.objectType.toLowerCase().includes(q);
      const matchesObjectType =
        !propertyObjectTypeFilter ||
        row.objectTypeId === propertyObjectTypeFilter;
      return matchesSearch && matchesObjectType;
    });
  }, [propertyObjectTypeFilter, propertyRowsState, search]);
  const canAddProperty = !!propertyObjectTypeFilter;
  const selectedPropertyObjectType = useMemo(
    () =>
      objectTypes.find((row) => row.id === propertyObjectTypeFilter) ?? null,
    [objectTypes, propertyObjectTypeFilter]
  );
  const existingPropertyDefinitions = useMemo<PropertyDefinition[]>(() => {
    if (!propertyObjectTypeFilter) return [];
    return propertyRowsState
      .filter((row) => row.objectTypeId === propertyObjectTypeFilter)
      .map((row) => ({
        id: row.id,
        displayName: row.name,
        apiName: toApiName(row.name),
        baseType: mapRowTypeToBaseType(row.type),
        status: row.status,
        isPrimaryKey: row.isPrimaryKey,
        isTitleKey: row.isTitle,
        description: ''
      }));
  }, [propertyObjectTypeFilter, propertyRowsState]);

  return (
    <div className='space-y-4'>
      {/* 顶部头部栏 */}
      <header className='app-card px-4 py-3'>
        <div className='flex items-center justify-between gap-4'>
          <div className='min-w-0 flex-1'>
            <div className='flex items-center gap-2'>
              <CubeIcon className='text-brand h-5 w-5' />
              <h1 className='text-lg font-semibold text-slate-900'>
                Ontology Manager
              </h1>
            </div>
            {activeView === 'discover' && (
              <p className='mt-1.5 text-xs leading-relaxed text-slate-600'>
                {t(
                  'In Ontology Manager, you take control through Discover, defining Object types (people, things, events) in your business and their Properties (characteristics), connecting them with Link types (relationships) into a network, and finally bringing this digital world to life through Actions (behaviors) and Functions (computations), making it interactive and decision-capable.',
                  '在 Ontology Manager 里，通过 Discover 掌控全局，定义了业务中的 Object types (人事物) 和它们的 Properties (特征)，用 Link types (关系) 把它们连成网，最后通过 Actions (行动) 和 Functions (计算) 让这个数字世界"活"起来，变得可交互、可决策。'
                )}
              </p>
            )}
          </div>
          <div className='flex flex-shrink-0 items-center gap-3'>
            {/* 本体切换下拉菜单 */}
            <div className='relative'>
              <button
                onClick={() => setOntologyMenuOpen(!ontologyMenuOpen)}
                className='btn-secondary flex items-center gap-1.5 px-3 py-2 text-sm whitespace-nowrap'
              >
                <CubeIcon className='h-4 w-4' />
                <span className='max-w-[200px] truncate'>
                  {selectedOntology}
                </span>
                <ChevronDownIcon className='h-4 w-4' />
              </button>
              {ontologyMenuOpen && (
                <>
                  <div
                    className='fixed inset-0 z-40'
                    onClick={() => setOntologyMenuOpen(false)}
                  />
                  <div className='absolute top-full left-0 z-50 mt-2 w-64 rounded-lg border border-slate-200 bg-white shadow-xl'>
                    <div className='p-2'>
                      {ontologies.map((ontology) => (
                        <div key={ontology.id} className='group relative'>
                          <button
                            onClick={() => {
                              setSelectedOntology(ontology.name);
                              setOntologyMenuOpen(false);
                            }}
                            className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm ${
                              selectedOntology === ontology.name
                                ? 'bg-brand/10 text-brand font-medium'
                                : 'text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <CubeIcon className='h-4 w-4 flex-shrink-0' />
                            <span className='truncate'>{ontology.name}</span>
                            {selectedOntology === ontology.name && (
                              <CheckIcon className='text-brand ml-auto h-4 w-4' />
                            )}
                          </button>
                          {/* Hover详情卡片 */}
                          <div className='invisible absolute top-0 left-full z-[100] ml-2 w-[380px] rounded-lg border border-slate-200 bg-white shadow-xl group-hover:visible'>
                            <div className='space-y-3 p-4'>
                              <div>
                                <label className='mb-1 block text-xs font-semibold text-slate-500'>
                                  {t('Name', '名称')}
                                </label>
                                <p className='text-sm text-slate-900'>
                                  {ontology.name}
                                </p>
                              </div>
                              <div>
                                <label className='mb-1 block text-xs font-semibold text-slate-500'>
                                  RID
                                </label>
                                <p className='rounded bg-slate-50 px-2 py-1 font-mono text-xs break-all text-slate-700'>
                                  {ontology.rid}
                                </p>
                              </div>
                              <div>
                                <label className='mb-1 block text-xs font-semibold text-slate-500'>
                                  API Name
                                </label>
                                <p className='font-mono text-sm text-slate-900'>
                                  {ontology.apiName}
                                </p>
                              </div>
                              <div>
                                <label className='mb-1 block text-xs font-semibold text-slate-500'>
                                  {t('Description', '备注')}
                                </label>
                                <p className='text-xs leading-relaxed text-slate-600'>
                                  {ontology.description ||
                                    t('No description', '暂无描述')}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                      <div className='my-1 border-t border-slate-200' />
                      <button
                        onClick={() => {
                          setOntologyMenuOpen(false);
                          setShowCreateOntologyModal(true);
                        }}
                        className='flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50'
                      >
                        <PlusIcon className='text-brand h-4 w-4 flex-shrink-0' />
                        <span>{t('Create Ontology', '创建本体')}</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
            <div className='relative w-80'>
              {isSearchOpen && (
                <div
                  className='fixed inset-0 z-30'
                  onMouseDown={() => setIsSearchOpen(false)}
                />
              )}
              <div className='relative z-40'>
                <MagnifyingGlassIcon className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400' />
                <input
                  ref={searchInputRef}
                  type='text'
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    if (!isSearchOpen) setIsSearchOpen(true);
                  }}
                  onFocus={() => setIsSearchOpen(true)}
                  placeholder='Search resources...'
                  className='focus:border-brand focus:ring-brand/30 w-full rounded-lg border border-slate-300 bg-white py-2 pr-16 pl-9 text-sm text-slate-900 outline-none focus:ring-2'
                />
                <kbd className='absolute top-1/2 right-3 -translate-y-1/2 rounded border border-slate-300 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-500'>
                  ⌘K
                </kbd>
              </div>
              {isSearchOpen && (
                <div
                  className='absolute z-40 mt-2 w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl'
                  onMouseDown={(e) => e.stopPropagation()}
                >
                  <div className='border-b border-slate-200 px-3 py-2 text-[11px] font-semibold text-slate-500 uppercase'>
                    {searchQuery ? 'Search results' : 'Search'}
                  </div>
                  <div className='max-h-[360px] overflow-y-auto'>
                    {!searchQuery && (
                      <div className='px-4 py-6 text-xs text-slate-500'>
                        Type to search object types, links, actions, functions,
                        properties, or groups.
                      </div>
                    )}
                    {searchQuery && !hasSearchResults && (
                      <div className='px-4 py-6 text-xs text-slate-500'>
                        {`No results for "${searchQuery}".`}
                      </div>
                    )}
                    {searchQuery && hasSearchResults && (
                      <div className='divide-y divide-slate-100'>
                        {searchResults.objectTypes.length > 0 && (
                          <div className='py-2'>
                            <div className='px-4 pb-2 text-[11px] font-semibold text-slate-500'>
                              Object types
                            </div>
                            {searchResults.objectTypes.map((row) => (
                              <button
                                key={row.id}
                                onClick={() =>
                                  handleSearchSelect(
                                    `/app/ontology-manager/object-types/${row.id}`
                                  )
                                }
                                className='flex w-full items-center justify-between px-4 py-2 text-left text-xs text-slate-700 hover:bg-slate-50'
                              >
                                <span className='truncate'>
                                  {highlightMatch(row.name, searchQuery)}
                                </span>
                                <span className='text-[11px] text-slate-400'>
                                  {row.status}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                        {searchResults.linkTypes.length > 0 && (
                          <div className='py-2'>
                            <div className='px-4 pb-2 text-[11px] font-semibold text-slate-500'>
                              Link types
                            </div>
                            {searchResults.linkTypes.map((row) => (
                              <button
                                key={row.id}
                                onClick={() =>
                                  handleSearchSelect(
                                    `/app/ontology-manager/link-types/${row.id}`
                                  )
                                }
                                className='flex w-full items-center justify-between px-4 py-2 text-left text-xs text-slate-700 hover:bg-slate-50'
                              >
                                <span className='truncate'>
                                  {highlightMatch(row.name, searchQuery)}
                                </span>
                                <span className='text-[11px] text-slate-400'>
                                  {row.source} → {row.target}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                        {searchResults.actionTypes.length > 0 && (
                          <div className='py-2'>
                            <div className='px-4 pb-2 text-[11px] font-semibold text-slate-500'>
                              Action types
                            </div>
                            {searchResults.actionTypes.map((row) => (
                              <button
                                key={row.id}
                                onClick={() =>
                                  handleSearchSelect(
                                    `/app/ontology-manager/action-types/${row.id}`
                                  )
                                }
                                className='flex w-full items-center justify-between px-4 py-2 text-left text-xs text-slate-700 hover:bg-slate-50'
                              >
                                <span className='truncate'>
                                  {highlightMatch(row.name, searchQuery)}
                                </span>
                                <span className='text-[11px] text-slate-400'>
                                  {row.objectType ?? row.kind}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                        {searchResults.functions.length > 0 && (
                          <div className='py-2'>
                            <div className='px-4 pb-2 text-[11px] font-semibold text-slate-500'>
                              Functions
                            </div>
                            {searchResults.functions.map((row) => (
                              <button
                                key={row.id}
                                onClick={() =>
                                  handleSearchSelect(
                                    `/app/ontology-manager/functions/${row.id}`
                                  )
                                }
                                className='flex w-full items-center justify-between px-4 py-2 text-left text-xs text-slate-700 hover:bg-slate-50'
                              >
                                <span className='truncate'>
                                  {highlightMatch(row.name, searchQuery)}
                                </span>
                                <span className='text-[11px] text-slate-400'>
                                  {row.repository}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                        {searchResults.properties.length > 0 && (
                          <div className='py-2'>
                            <div className='px-4 pb-2 text-[11px] font-semibold text-slate-500'>
                              Properties
                            </div>
                            {searchResults.properties.map((row) => (
                              <button
                                key={row.id}
                                onClick={() =>
                                  handleSearchSelect(
                                    `/app/ontology-manager/object-types/${row.objectTypeId}?tab=properties`
                                  )
                                }
                                className='flex w-full items-center justify-between px-4 py-2 text-left text-xs text-slate-700 hover:bg-slate-50'
                              >
                                <span className='truncate'>
                                  {highlightMatch(row.name, searchQuery)}
                                </span>
                                <span className='text-[11px] text-slate-400'>
                                  {row.objectType}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                        {searchResults.groups.length > 0 && (
                          <div className='py-2'>
                            <div className='px-4 pb-2 text-[11px] font-semibold text-slate-500'>
                              Groups
                            </div>
                            {searchResults.groups.map((row) => (
                              <button
                                key={row.id}
                                onClick={() =>
                                  handleSearchSelect(
                                    '/app/ontology-manager#groups',
                                    'groups'
                                  )
                                }
                                className='flex w-full items-center justify-between px-4 py-2 text-left text-xs text-slate-700 hover:bg-slate-50'
                              >
                                <span className='truncate'>
                                  {highlightMatch(row.name, searchQuery)}
                                </span>
                                <span className='text-[11px] text-slate-400'>
                                  {row.objectTypeCount} types
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            {edits > 0 && (
              <span className='text-sm text-slate-600'>{edits} edits</span>
            )}
            <button
              className='btn-primary hidden px-4 py-2 text-sm'
              onClick={() => setShowReviewEdits(true)}
            >
              {t('Save', '保存')}
            </button>
            <div className='relative hidden'>
              <button
                onClick={() => setBranchMenuOpen((prev) => !prev)}
                className='btn-secondary flex items-center gap-1 px-3 py-2 text-sm'
              >
                {activeBranch === 'Main' ? t('Main', '主分支') : activeBranch}
                <ChevronDownIcon className='h-4 w-4' />
              </button>
              {branchMenuOpen && (
                <>
                  <div
                    className='fixed inset-0 z-40'
                    onClick={() => setBranchMenuOpen(false)}
                  />
                  <div className='absolute top-full right-0 z-50 mt-2 w-80 rounded-lg border border-slate-200 bg-white shadow-xl'>
                    <div className='p-3'>
                      <div className='flex items-center gap-2 rounded-md border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-600'>
                        <MagnifyingGlassIcon className='h-4 w-4 text-slate-400' />
                        <input
                          value={branchSearch}
                          onChange={(e) => setBranchSearch(e.target.value)}
                          placeholder='your_username/e2eaipspeedrun'
                          className='w-full border-0 bg-transparent text-xs text-slate-700 outline-none'
                        />
                        <button
                          type='button'
                          className='rounded px-1 text-slate-400 hover:text-slate-600'
                          onClick={() => setBranchSearch('')}
                        >
                          ×
                        </button>
                      </div>
                      <div className='mt-3'>
                        <button
                          className='flex w-full items-center justify-between rounded-md border border-slate-200 px-3 py-2 text-xs text-slate-700 hover:bg-slate-50'
                          onClick={() => {
                            if (branchSearch.trim()) {
                              setBranchName(branchSearch.trim());
                            }
                            setShowCreateBranchModal(true);
                            setBranchMenuOpen(false);
                          }}
                        >
                          <span>
                            {branchSearch.trim() ||
                              'your_username/e2eaipspeedrun'}
                          </span>
                          <span className='rounded bg-slate-100 px-2 py-0.5 text-[10px] text-slate-500'>
                            {t('Create a new branch', '创建新分支')}
                          </span>
                        </button>
                      </div>
                      <button
                        className='mt-4 w-full rounded-md bg-emerald-700 px-3 py-2 text-xs font-semibold text-white'
                        onClick={() => {
                          setShowCreateBranchModal(true);
                          setBranchMenuOpen(false);
                        }}
                      >
                        {t('Create branch', '创建分支')}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
            <div className='relative'>
              <button
                onClick={() => setShowNewMenu(!showNewMenu)}
                className='btn-primary flex items-center gap-1 px-3 py-2 text-sm'
              >
                {t('New', '新建')}
                <ChevronDownIcon className='h-4 w-4' />
              </button>
              {showNewMenu && (
                <>
                  <div
                    className='fixed inset-0 z-40'
                    onClick={() => setShowNewMenu(false)}
                  />
                  <div className='absolute top-full right-0 z-50 mt-2 w-80 rounded-lg border border-slate-200 bg-white shadow-xl'>
                    <div className='p-2'>
                      {newResourceOptions.map((option) => {
                        const Icon = option.icon;
                        const isDisabled = option.disabled;
                        return (
                          <button
                            key={option.id}
                            disabled={isDisabled}
                            onClick={() => {
                              if (isDisabled) return;
                              if (option.id === 'action-type') {
                                setShowCreateActionType(true);
                              }
                              if (option.id === 'link-type') {
                                setShowCreateLinkType(true);
                              }
                              if (option.id === 'object-type') {
                                setShowCreateObjectType(true);
                              }
                              if (option.id === 'ontology') {
                                setShowCreateOntologyModal(true);
                              }
                              if (option.id === 'function') {
                                router.push(
                                  '/app/ontology-manager/functions/new'
                                );
                              }
                              if (option.id === 'group') {
                                setEditingGroup(null);
                                setShowCreateGroup(true);
                              }
                              setShowNewMenu(false);
                            }}
                            className={`flex w-full items-start gap-3 rounded-lg p-3 text-left ${
                              isDisabled
                                ? 'cursor-not-allowed opacity-50'
                                : 'hover:bg-slate-50'
                            }`}
                          >
                            <Icon
                              className={`mt-0.5 h-5 w-5 flex-shrink-0 ${
                                isDisabled ? 'text-slate-400' : 'text-slate-600'
                              }`}
                            />
                            <div className='flex-1'>
                              <p
                                className={`text-sm font-medium ${
                                  isDisabled
                                    ? 'text-slate-400'
                                    : 'text-slate-900'
                                }`}
                              >
                                {translateResourceLabel(option.label)}
                              </p>
                              <p
                                className={`mt-0.5 text-xs ${
                                  isDisabled
                                    ? 'text-slate-400'
                                    : 'text-slate-600'
                                }`}
                              >
                                {translateResourceDescription(
                                  option.description
                                )}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className='rounded-xl border border-slate-200 bg-white'>
        <div className='flex items-center justify-between border-b border-slate-200 px-4 py-2'>
          <div className='flex items-center gap-6 text-sm'>
            {/* Resource tabs - 只显示可用的 */}
            {resourceNav
              .filter((item) => {
                // 只显示可点击的资源
                return ![
                  'shared-properties',
                  'interfaces',
                  'value-types',
                  'groups'
                ].includes(item.id);
              })
              .map((item) => {
                const isActive =
                  (item.id === 'object-types' &&
                    activeView === 'object-types') ||
                  (item.id === 'properties' && activeView === 'properties') ||
                  (item.id === 'link-types' && activeView === 'link-types') ||
                  (item.id === 'action-types' &&
                    activeView === 'action-types') ||
                  (item.id === 'functions' && activeView === 'functions') ||
                  (item.id === 'groups' && activeView === 'groups');

                const handleClick = () => {
                  const hashMap: Record<string, string> = {
                    'object-types': 'object-types',
                    properties: 'properties',
                    'link-types': 'link-types',
                    'action-types': 'action-types',
                    functions: 'functions',
                    groups: 'groups'
                  };

                  const hash = hashMap[item.id];
                  if (hash) {
                    // 清除快捷方式标记，表示这是从tab点击的
                    if (typeof window !== 'undefined') {
                      sessionStorage.removeItem(
                        'ontology-manager:fromShortcut'
                      );
                    }
                    // 导航到对应的tab
                    startTransition(() => {
                      setActiveView(hash as ActiveView);
                    });
                    updateHash(hash as ActiveView);
                  }
                };

                return (
                  <button
                    key={item.id}
                    onClick={handleClick}
                    className={`border-b-2 py-2 ${
                      isActive
                        ? 'border-brand font-semibold text-slate-900'
                        : 'border-transparent text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {translateLabel(item.label)}
                  </button>
                );
              })}
            {/* 更多按钮 - 收纳禁用功能 */}
            <div className='relative'>
              <button
                onClick={() => setShowMoreMenu(!showMoreMenu)}
                className={`border-b-2 py-2 ${
                  showMoreMenu
                    ? 'border-brand font-semibold text-slate-900'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {t('More', '更多')}
                <ChevronDownIcon className='ml-1 inline h-4 w-4' />
              </button>
              {showMoreMenu && (
                <>
                  <div
                    className='fixed inset-0 z-40'
                    onClick={() => setShowMoreMenu(false)}
                  />
                  <div className='absolute top-full left-0 z-50 mt-2 w-64 rounded-lg border border-slate-200 bg-white shadow-xl'>
                    <div className='p-2'>
                      {/* 禁用的资源项 */}
                      {resourceNav
                        .filter((item) =>
                          [
                            'shared-properties',
                            'interfaces',
                            'value-types'
                          ].includes(item.id)
                        )
                        .map((item) => {
                          const Icon = item.icon;
                          return (
                            <button
                              key={item.id}
                              disabled
                              className='flex hidden w-full cursor-not-allowed items-start gap-3 rounded-lg p-3 text-left opacity-50'
                            >
                              <Icon className='mt-0.5 h-5 w-5 flex-shrink-0 text-slate-400' />
                              <div className='flex-1'>
                                <p className='text-sm font-medium text-slate-400'>
                                  {translateLabel(item.label)}
                                </p>
                                {item.count !== undefined &&
                                  item.count !== null && (
                                    <p className='mt-0.5 text-xs text-slate-400'>
                                      {item.count} {t('items', '项')}
                                    </p>
                                  )}
                              </div>
                            </button>
                          );
                        })}
                      {/* 分隔线 */}
                      {resourceNav.filter((item) =>
                        [
                          'shared-properties',
                          'interfaces',
                          'value-types'
                        ].includes(item.id)
                      ).length > 0 &&
                        healthNav.length > 0 && (
                          <div className='my-1 h-px bg-slate-200' />
                        )}
                      {/* 健康与配置项 */}
                      {healthNav.map((item) => {
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            disabled
                            className='flex w-full cursor-not-allowed items-start gap-3 rounded-lg p-3 text-left opacity-50'
                          >
                            <Icon className='mt-0.5 h-5 w-5 flex-shrink-0 text-slate-400' />
                            <div className='flex-1'>
                              <p className='text-sm font-medium text-slate-400'>
                                {translateLabel(item.label)}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
          {/* 统计信息显示在右侧 */}
          <div className='flex items-center gap-3 text-xs text-slate-500'>
            {resourceNav
              .filter(
                (item) =>
                  item.count !== undefined &&
                  item.count !== null &&
                  ![
                    'groups',
                    'shared-properties',
                    'interfaces',
                    'value-types'
                  ].includes(item.id)
              )
              .map((item) => (
                <span key={item.id} className='flex items-center gap-1.5'>
                  <span className='text-slate-600'>
                    {translateLabel(item.label)}
                  </span>
                  <span className='font-semibold text-slate-900'>
                    {item.count}
                  </span>
                </span>
              ))}
          </div>
        </div>
        {/* 主区域 */}
        <div className='p-4'>
          <section className='min-w-0 space-y-4'>
            {activeView === 'discover' ? (
              <div className='space-y-6'>
                {/* Favorited object types */}
                {favoritedObjectTypes.length > 0 && (
                  <div className='space-y-3'>
                    <div className='flex items-center justify-between'>
                      <div className='flex items-center gap-2'>
                        <StarIconSolid className='h-4 w-4 text-amber-500' />
                        <p className='text-sm font-semibold text-slate-800'>
                          {t('Favorited object types', '收藏的对象类型')}{' '}
                          <span className='text-xs font-normal text-slate-500'>
                            {favoritedObjectTypes.length}
                          </span>
                        </p>
                      </div>
                      <div className='flex items-center gap-2'>
                        <button className='text-xs text-slate-600 hover:text-slate-900'>
                          {t('Configure', '配置')}
                        </button>
                      </div>
                    </div>
                    <div className='grid gap-3 md:grid-cols-2 xl:grid-cols-3'>
                      {favoritedObjectTypes.map((item) => (
                        <div
                          key={item.id}
                          className='flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-700 shadow-sm hover:border-slate-300 hover:shadow-md'
                          onClick={() =>
                            router.push(
                              `/app/ontology-manager/object-types/${item.id}`
                            )
                          }
                        >
                          <div className='mb-2'>
                            <div className='mb-2 flex items-center gap-2'>
                              <div className='flex h-8 w-8 items-center justify-center rounded bg-slate-100'>
                                <ObjectTypeIcon
                                  icon={item.icon}
                                  className='h-5 w-5 text-slate-600'
                                />
                              </div>
                              <p className='text-sm font-semibold text-slate-900'>
                                {item.name}
                              </p>
                            </div>
                            <p className='text-[11px] text-slate-500'>
                              {item.objectCount}
                            </p>
                            <p className='text-[11px] text-slate-500'>
                              {item.dependents} {t('dependent', '依赖项')}
                              {item.dependents !== 1 ? 's' : ''}
                            </p>
                            {item.group && (
                              <div className='mt-1 flex items-center gap-1'>
                                <div className='h-2 w-2 rounded bg-green-500'></div>
                                <p className='text-[11px] text-slate-500'>
                                  {item.group}
                                </p>
                              </div>
                            )}
                          </div>
                          <p className='mt-2 text-[11px] text-slate-400'>
                            {item.description || t('No description', '无描述')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recently viewed object types */}
                {recentObjectTypes.length > 0 && (
                  <div className='space-y-3'>
                    <div className='flex items-center justify-between'>
                      <p className='text-sm font-semibold text-slate-800'>
                        {t(
                          'Recently viewed object types',
                          '最近查看的对象类型'
                        )}{' '}
                        <span className='text-xs font-normal text-slate-500'>
                          {recentObjectTypes.length}
                        </span>
                      </p>
                      <div className='flex items-center gap-2'>
                        <button className='text-xs text-slate-600 hover:text-slate-900'>
                          {t('Configure', '配置')}
                        </button>
                        <button className='text-xs text-slate-600 hover:text-slate-900'>
                          {t('See all', '查看全部')} →
                        </button>
                      </div>
                    </div>
                    <div className='grid gap-3 md:grid-cols-2 xl:grid-cols-3'>
                      {recentObjectTypes.map((item) => (
                        <div
                          key={item.id}
                          className='flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-700 shadow-sm hover:border-slate-300 hover:shadow-md'
                          onClick={() =>
                            router.push(
                              `/app/ontology-manager/object-types/${item.id}`
                            )
                          }
                        >
                          <div className='mb-2'>
                            <div className='mb-2 flex items-center gap-2'>
                              <div className='flex h-8 w-8 items-center justify-center rounded bg-slate-100'>
                                <ObjectTypeIcon
                                  icon={item.icon}
                                  className='h-5 w-5 text-slate-600'
                                />
                              </div>
                              <p className='text-sm font-semibold text-slate-900'>
                                {item.name}
                              </p>
                            </div>
                            <p className='text-[11px] text-slate-500'>
                              {item.objectCount}
                            </p>
                            <p className='text-[11px] text-slate-500'>
                              {item.dependents} {t('dependent', '依赖项')}
                              {item.dependents !== 1 ? 's' : ''}
                            </p>
                            {item.group && (
                              <div className='mt-1 flex items-center gap-1'>
                                <div className='h-2 w-2 rounded bg-green-500'></div>
                                <p className='text-[11px] text-slate-500'>
                                  {item.group}
                                </p>
                              </div>
                            )}
                          </div>
                          <p className='mt-2 text-[11px] text-slate-400'>
                            {item.description || t('No description', '无描述')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Favorited groups */}
                {favoritedGroups.length > 0 && (
                  <div className='space-y-3'>
                    <div className='flex items-center justify-between'>
                      <div className='flex items-center gap-2'>
                        <StarIconSolid className='h-4 w-4 text-amber-500' />
                        <p className='text-sm font-semibold text-slate-800'>
                          {t('Favorited groups', '收藏的群组')}{' '}
                          <span className='text-xs font-normal text-slate-500'>
                            {favoritedGroups.length}
                          </span>
                        </p>
                      </div>
                      <div className='flex items-center gap-2'>
                        <button className='text-xs text-slate-600 hover:text-slate-900'>
                          {t('Configure', '配置')}
                        </button>
                      </div>
                    </div>
                    <div className='grid gap-3 md:grid-cols-2 xl:grid-cols-3'>
                      {favoritedGroups.map((group) => (
                        <div
                          key={group.id}
                          className='flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-700 shadow-sm hover:border-slate-300 hover:shadow-md'
                          onClick={() => {
                            setActiveView('groups');
                            updateHash('groups');
                          }}
                        >
                          <div className='mb-2'>
                            <div className='mb-2 flex items-center gap-2'>
                              <div className='flex h-8 w-8 items-center justify-center rounded bg-slate-100'>
                                <UserGroupIcon className='h-5 w-5 text-slate-600' />
                              </div>
                              <p className='text-sm font-semibold text-slate-900'>
                                {group.name}
                              </p>
                            </div>
                            <p className='text-[11px] text-slate-500'>
                              {group.objectTypeCount}{' '}
                              {t('object types', '对象类型')}
                            </p>
                          </div>
                          {group.objectTypes &&
                            group.objectTypes.length > 0 && (
                              <div className='mt-2 flex flex-wrap gap-1'>
                                {group.objectTypes.slice(0, 3).map((ot) => (
                                  <span
                                    key={ot.id}
                                    className='inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600'
                                  >
                                    <ObjectTypeIcon
                                      icon={ot.icon}
                                      className='h-3 w-3'
                                    />
                                    {ot.name}
                                  </span>
                                ))}
                                {group.objectTypes.length > 3 && (
                                  <span className='text-[10px] text-slate-400'>
                                    +{group.objectTypes.length - 3}
                                  </span>
                                )}
                              </div>
                            )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recently modified object types (for new users) */}
                {recentlyModifiedObjectTypes.length > 0 && (
                  <div className='space-y-3'>
                    <div className='flex items-center justify-between'>
                      <p className='text-sm font-semibold text-slate-800'>
                        {t(
                          'Recently modified object types',
                          '最近修改的对象类型'
                        )}{' '}
                        <span className='text-xs font-normal text-slate-500'>
                          {recentlyModifiedObjectTypes.length}
                        </span>
                      </p>
                      <div className='flex items-center gap-2'>
                        <button className='text-xs text-slate-600 hover:text-slate-900'>
                          {t('Configure', '配置')}
                        </button>
                      </div>
                    </div>
                    <div className='grid gap-3 md:grid-cols-2 xl:grid-cols-3'>
                      {recentlyModifiedObjectTypes.map((item) => (
                        <div
                          key={item.id}
                          className='flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-700 shadow-sm hover:border-slate-300 hover:shadow-md'
                          onClick={() =>
                            router.push(
                              `/app/ontology-manager/object-types/${item.id}`
                            )
                          }
                        >
                          <div className='mb-2'>
                            <div className='mb-2 flex items-center gap-2'>
                              <div className='flex h-8 w-8 items-center justify-center rounded bg-slate-100'>
                                <ObjectTypeIcon
                                  icon={item.icon}
                                  className='h-5 w-5 text-slate-600'
                                />
                              </div>
                              <p className='text-sm font-semibold text-slate-900'>
                                {item.name}
                              </p>
                            </div>
                            <p className='text-[11px] text-slate-500'>
                              {item.objectCount}
                            </p>
                            <p className='text-[11px] text-slate-500'>
                              {item.dependents} {t('dependent', '依赖项')}
                              {item.dependents !== 1 ? 's' : ''}
                            </p>
                          </div>
                          <p className='mt-2 text-[11px] text-slate-400'>
                            {item.description || t('No description', '无描述')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Important object types (for new users) */}
                {importantObjectTypes.length > 0 && (
                  <div className='space-y-3'>
                    <div className='flex items-center justify-between'>
                      <p className='text-sm font-semibold text-slate-800'>
                        {t('Important object types', '重要的对象类型')}{' '}
                        <span className='text-xs font-normal text-slate-500'>
                          {importantObjectTypes.length}
                        </span>
                      </p>
                      <div className='flex items-center gap-2'>
                        <button className='text-xs text-slate-600 hover:text-slate-900'>
                          {t('Configure', '配置')}
                        </button>
                      </div>
                    </div>
                    <div className='grid gap-3 md:grid-cols-2 xl:grid-cols-3'>
                      {importantObjectTypes.map((item) => (
                        <div
                          key={item.id}
                          className='flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-700 shadow-sm hover:border-slate-300 hover:shadow-md'
                          onClick={() =>
                            router.push(
                              `/app/ontology-manager/object-types/${item.id}`
                            )
                          }
                        >
                          <div className='mb-2'>
                            <div className='mb-2 flex items-center gap-2'>
                              <div className='flex h-8 w-8 items-center justify-center rounded bg-slate-100'>
                                <ObjectTypeIcon
                                  icon={item.icon}
                                  className='h-5 w-5 text-slate-600'
                                />
                              </div>
                              <p className='text-sm font-semibold text-slate-900'>
                                {item.name}
                              </p>
                            </div>
                            <p className='text-[11px] text-slate-500'>
                              {item.objectCount}
                            </p>
                            <p className='text-[11px] text-slate-500'>
                              {item.dependents} {t('dependent', '依赖项')}
                              {item.dependents !== 1 ? 's' : ''}
                            </p>
                            {item.group && (
                              <div className='mt-1 flex items-center gap-1'>
                                <div className='h-2 w-2 rounded bg-green-500'></div>
                                <p className='text-[11px] text-slate-500'>
                                  {item.group}
                                </p>
                              </div>
                            )}
                          </div>
                          <p className='mt-2 text-[11px] text-slate-400'>
                            {item.description || t('No description', '无描述')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : activeView === 'object-types' ? (
              <div className='app-card overflow-hidden'>
                <div className='flex items-center justify-between border-b border-slate-200 bg-slate-50/60 px-4 py-3'>
                  <div className='flex min-w-0 flex-1 items-center gap-3'>
                    <div className='flex flex-shrink-0 items-center gap-2'>
                      <h2 className='text-sm font-semibold text-slate-900'>
                        {t('Object types', '对象类型')}
                      </h2>
                      <span className='app-chip'>{filteredRows.length}</span>
                    </div>
                    <div className='truncate text-xs text-slate-500'>
                      {t(
                        'Object types are definitions of real-world people, things, or events, composed of multiple objects.',
                        '对象类型是真实世界人、事、物的定义，由多个对象组成。'
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => setShowCreateObjectType(true)}
                    className='bg-brand flex-shrink-0 rounded-lg px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-600'
                  >
                    {t('New object type', '新建对象类型')}
                  </button>
                </div>
                <div className='overflow-x-auto'>
                  <table className='min-w-full text-left text-xs text-slate-700'>
                    <thead className='border-b border-slate-200 bg-white text-[11px] text-slate-500 uppercase'>
                      <tr>
                        <th className='px-4 py-3 font-semibold'>
                          {t('Name', '名称')}
                        </th>
                        <th className='px-4 py-3 font-semibold'>
                          {t('API name', 'API 名称')}
                        </th>
                        <th className='px-4 py-3 font-semibold'>
                          {t('Created time', '创建时间')}
                        </th>
                        <th className='px-4 py-3 font-semibold'>
                          {t('Created by', '创建人')}
                        </th>
                      </tr>
                    </thead>
                    <tbody className='divide-y divide-slate-100'>
                      {filteredRows.map((row) => (
                        <tr
                          key={row.id}
                          onClick={() =>
                            router.push(
                              `/app/ontology-manager/object-types/${row.id}`
                            )
                          }
                          className='cursor-pointer hover:bg-slate-50'
                        >
                          <td className='px-4 py-3'>
                            <div className='flex items-center gap-2'>
                              <div className='flex h-6 w-6 items-center justify-center rounded bg-slate-100'>
                                <ObjectTypeIcon
                                  icon={row.icon}
                                  className='h-4 w-4 text-slate-600'
                                />
                              </div>
                              <span className='text-xs font-medium text-slate-900'>
                                {row.name}
                              </span>
                            </div>
                          </td>
                          <td className='px-4 py-3'>
                            <span className='font-mono text-xs text-slate-700'>
                              {row.apiName}
                            </span>
                          </td>
                          <td className='px-4 py-3'>
                            <span className='text-xs text-slate-600'>
                              {row.createdAt}
                            </span>
                          </td>
                          <td className='px-4 py-3 text-xs text-slate-700'>
                            {row.createdBy}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : activeView === 'action-types' ? (
              <div className='app-card overflow-hidden'>
                <div className='flex items-center justify-between border-b border-slate-200 bg-slate-50/60 px-4 py-3'>
                  <div className='flex min-w-0 flex-1 items-center gap-3'>
                    <div className='flex flex-shrink-0 items-center gap-2'>
                      <h2 className='text-sm font-semibold text-slate-900'>
                        {t('Action types', '动作类型')}
                      </h2>
                      <span className='app-chip'>
                        {filteredActionTypes.length}
                      </span>
                    </div>
                    <div className='truncate text-xs text-slate-500'>
                      {t(
                        'Actions are single transactions based on user-defined logic that can modify properties of one or more objects.',
                        '操作是基于用户定义逻辑的单次事务，可以改变一个或多个对象的属性。'
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => setShowCreateActionType(true)}
                    className='bg-brand flex-shrink-0 rounded-lg px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-600'
                  >
                    {t('New action type', '新建动作类型')}
                  </button>
                </div>

                <div className='overflow-x-auto'>
                  <table className='min-w-full text-left text-xs text-slate-700'>
                    <thead className='border-b border-slate-200 bg-white text-[11px] text-slate-500 uppercase'>
                      <tr>
                        <th className='w-10 px-4 py-3'>
                          <input
                            type='checkbox'
                            className='h-3 w-3'
                            onClick={(e) => e.stopPropagation()}
                          />
                        </th>
                        <th className='px-4 py-3 font-semibold'>
                          {t('Name', '名称')}
                        </th>
                        <th className='px-4 py-3 font-semibold'>
                          {t('Action', '操作类型')}
                        </th>
                        <th className='px-4 py-3 font-semibold'>
                          {t('Object type', '对象类型')}
                        </th>
                        <th className='px-4 py-3 font-semibold'>
                          {t('Created by', '创建人')}
                        </th>
                        <th className='px-4 py-3 font-semibold'>
                          {t('Created time', '创建时间')}
                        </th>
                      </tr>
                    </thead>
                    <tbody className='divide-y divide-slate-100'>
                      {filteredActionTypes.map((row) => {
                        const actionTags = getActionTypeTags(row);
                        const objectTypeTags = splitChipValues(row.objectType);

                        return (
                          <tr
                            key={row.id}
                            onClick={() =>
                              router.push(
                                `/app/ontology-manager/action-types/${row.id}`
                              )
                            }
                            className='cursor-pointer hover:bg-slate-50'
                          >
                            <td className='px-4 py-3 align-middle'>
                              <input
                                type='checkbox'
                                className='h-3 w-3'
                                onClick={(e) => e.stopPropagation()}
                              />
                            </td>
                            <td className='px-4 py-3'>
                              <div className='flex items-center gap-2'>
                                <div className='flex h-6 w-6 items-center justify-center rounded bg-slate-100'>
                                  <BoltIcon className='h-4 w-4 text-slate-600' />
                                </div>
                                <span className='text-xs font-medium text-slate-900'>
                                  {row.name}
                                </span>
                              </div>
                            </td>
                            <td className='px-4 py-3'>
                              {actionTags.length > 0 ? (
                                <div className='flex flex-wrap gap-1'>
                                  {actionTags.map((tag) => (
                                    <span
                                      key={tag}
                                      className='app-chip px-2 py-0.5 text-[11px]'
                                    >
                                      {getActionTypeTagLabel(tag)}
                                    </span>
                                  ))}
                                </div>
                              ) : (
                                <span className='text-xs text-slate-400'>
                                  —
                                </span>
                              )}
                            </td>
                            <td className='px-4 py-3'>
                              {objectTypeTags.length > 0 ? (
                                <div className='flex flex-wrap gap-1'>
                                  {objectTypeTags.map((label, index) => (
                                    <span
                                      key={`${label}-${index}`}
                                      className='app-chip px-2 py-0.5 text-[11px]'
                                    >
                                      {label}
                                    </span>
                                  ))}
                                </div>
                              ) : (
                                <span className='text-xs text-slate-400'>
                                  —
                                </span>
                              )}
                            </td>
                            <td className='px-4 py-3 text-xs text-slate-700'>
                              {row.createdBy}
                            </td>
                            <td className='px-4 py-3 text-xs text-slate-600'>
                              {row.createdAt}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : activeView === 'functions' ? (
              <FunctionsView search={search} />
            ) : activeView === 'groups' ? (
              <GroupsView
                search={search}
                groups={groups}
                onCreateGroup={() => {
                  setEditingGroup(null);
                  setShowCreateGroup(true);
                }}
                onEditGroup={(group) => {
                  setEditingGroup(group);
                  setShowCreateGroup(true);
                }}
                onDeleteGroup={(group) => {
                  if (
                    confirm(`Are you sure you want to delete "${group.name}"?`)
                  ) {
                    setGroups((prev) => prev.filter((g) => g.id !== group.id));
                    logEdit({
                      title: group.name,
                      detail: 'Deleted group',
                      resourceType: 'Group'
                    });
                  }
                }}
              />
            ) : activeView === 'properties' ? (
              <section className='space-y-4'>
                <div className='app-card overflow-hidden'>
                  <div className='flex items-center justify-between border-b border-slate-200 bg-slate-50/60 px-4 py-3'>
                    <div className='flex min-w-0 flex-1 items-center gap-3'>
                      <div className='flex flex-shrink-0 items-center gap-2'>
                        <h2 className='text-sm font-semibold text-slate-900'>
                          {t('Properties', '属性')}
                        </h2>
                        <span className='app-chip'>
                          {filteredProperties.length}
                        </span>
                      </div>
                      <div className='truncate text-xs text-slate-500'>
                        {t(
                          'Properties are attributes that describe characteristics of object types, such as name, age, or status.',
                          '属性是描述对象类型特征的属性，如名称、年龄或状态。'
                        )}
                      </div>
                    </div>
                    <div className='flex flex-shrink-0 items-center gap-3'>
                      <div className='flex items-center gap-2'>
                        <label className='text-[11px] font-medium text-slate-600'>
                          {t('Object type', '对象类型')}
                        </label>
                        <select
                          className='focus:border-brand focus:ring-brand/40 rounded-md border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-700 focus:ring-1 focus:outline-none'
                          value={propertyObjectTypeFilter}
                          onChange={(e) =>
                            setPropertyObjectTypeFilter(e.target.value)
                          }
                        >
                          {objectTypes.map((ot) => (
                            <option key={ot.id} value={ot.id}>
                              {ot.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <button
                        disabled={!canAddProperty}
                        onClick={() => {
                          if (!canAddProperty) return;
                          setShowCreateProperty(true);
                        }}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold shadow-sm ${
                          canAddProperty
                            ? 'bg-brand text-white hover:bg-blue-600'
                            : 'cursor-not-allowed bg-slate-100 text-slate-400'
                        }`}
                      >
                        {t('Add a property', '添加属性')}
                      </button>
                    </div>
                  </div>

                  <div className='overflow-x-auto'>
                    <table className='min-w-full text-left text-xs text-slate-700'>
                      <thead className='border-b border-slate-200 bg-white text-[11px] text-slate-500 uppercase'>
                        <tr>
                          <th className='px-4 py-3 font-semibold'>
                            {t('Property name', '属性名称')}
                          </th>
                          <th className='px-4 py-3 font-semibold'>
                            {t('Object type', '对象类型')}
                          </th>
                          <th className='px-4 py-3 font-semibold'>
                            {t('Badges', '标签')}
                          </th>
                        </tr>
                      </thead>
                      <tbody className='divide-y divide-slate-100'>
                        {filteredProperties.map((row) => (
                          <tr
                            key={row.id}
                            onClick={() =>
                              router.push(
                                `/app/ontology-manager/object-types/${row.objectTypeId}?tab=properties`
                              )
                            }
                            className='cursor-pointer hover:bg-slate-50'
                          >
                            <td className='px-4 py-3'>
                              <div className='flex items-center gap-2'>
                                <div className='flex h-5 w-5 items-center justify-center rounded border border-slate-300 bg-slate-50 text-[9px] font-medium text-slate-600'>
                                  {row.objectType[0] ?? '?'}
                                </div>
                                <div className='flex flex-col'>
                                  <span className='text-xs font-medium text-slate-900'>
                                    {row.name}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td className='px-4 py-3 text-xs text-slate-700'>
                              {row.objectType}
                            </td>
                            <td className='px-4 py-3'>
                              <div className='flex flex-wrap gap-1'>
                                {row.isPrimaryKey && (
                                  <span className='inline-flex items-center gap-1 rounded-full bg-violet-50 px-2 py-0.5 text-xs font-medium text-violet-700'>
                                    <KeyIcon className='h-3 w-3' />
                                    {t('Primary key', '主键')}
                                  </span>
                                )}
                                {row.isTitle && (
                                  <span className='inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700'>
                                    <BookmarkIcon className='h-3 w-3' />
                                    {t('Title', '标题')}
                                  </span>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            ) : (
              <div className='app-card overflow-hidden'>
                <div className='flex items-center justify-between border-b border-slate-200 bg-slate-50/60 px-4 py-3'>
                  <div className='flex min-w-0 flex-1 items-center gap-3'>
                    <div className='flex flex-shrink-0 items-center gap-2'>
                      <h2 className='text-sm font-semibold text-slate-900'>
                        {t('Link types', '链接类型')}
                      </h2>
                      <span className='app-chip'>
                        {filteredLinkTypes.length}
                      </span>
                    </div>
                    <div className='truncate text-xs text-slate-500'>
                      {t(
                        'Link types are definitions of relationships between two object types. They refer to relationships between object types within the same ontology.',
                        '链接类型是两个对象类型之间关系的定义。指同一本体中两个对象类型之间的关系。'
                      )}
                    </div>
                  </div>
                  <div className='flex flex-shrink-0 items-center gap-2'>
                    {/* View mode toggle */}
                    <div className='flex rounded-lg border border-slate-200 bg-white p-0.5'>
                      <button
                        onClick={() => setLinkTypesViewMode('table')}
                        className={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                          linkTypesViewMode === 'table'
                            ? 'bg-slate-100 text-slate-900'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {t('Table', '表格')}
                      </button>
                      <button
                        onClick={() => setLinkTypesViewMode('graph')}
                        className={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                          linkTypesViewMode === 'graph'
                            ? 'bg-slate-100 text-slate-900'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {t('Graph', '图形')}
                      </button>
                    </div>
                    <button
                      onClick={() => setShowCreateLinkType(true)}
                      className='bg-brand rounded-lg px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-600'
                    >
                      {t('New', '新建')}
                    </button>
                  </div>
                </div>

                {linkTypesViewMode === 'graph' ? (
                  <div className='p-6'>
                    <LinkTypesGraphView
                      linkTypes={filteredLinkTypes}
                      onCreateNew={() => setShowCreateLinkType(true)}
                    />
                  </div>
                ) : (
                  <div className='overflow-x-auto'>
                    <table className='min-w-full text-left text-xs text-slate-700'>
                      <thead className='border-b border-slate-200 bg-white text-[11px] text-slate-500 uppercase'>
                        <tr>
                          <th className='px-4 py-3 font-semibold'>
                            {t('Link type', '链接类型')}
                          </th>
                          <th className='px-4 py-3 font-semibold'>
                            {t('Relationship', '关系')}
                          </th>
                          <th className='px-4 py-3 font-semibold'>
                            {t('Visual relationship', '可视化关系')}
                          </th>
                          <th className='px-4 py-3 font-semibold'>
                            {t('Created', '创建时间')}
                          </th>
                        </tr>
                      </thead>
                      <tbody className='divide-y divide-slate-100'>
                        {filteredLinkTypes.map((row) => (
                          <tr
                            key={row.id}
                            onClick={() =>
                              router.push(
                                `/app/ontology-manager/link-types/${row.id}`
                              )
                            }
                            className='cursor-pointer hover:bg-slate-50'
                            title={row.name}
                          >
                            <td className='px-4 py-3'>
                              <div className='flex items-center gap-5'>
                                <LinkTypeObjectBadge
                                  name={row.source}
                                  icon={linkTypeIconMap.get(row.source)}
                                />
                                <div className='flex w-12 items-center justify-center'>
                                  <RelationshipVisualIcon type={row.type} />
                                </div>
                                <LinkTypeObjectBadge
                                  name={row.target}
                                  icon={linkTypeIconMap.get(row.target)}
                                />
                              </div>
                              <span className='sr-only'>{row.name}</span>
                            </td>
                            <td className='px-4 py-3 text-xs text-slate-600'>
                              {getRelationshipLabel(row.type, t)}
                            </td>
                            <td className='px-4 py-3 text-xs text-slate-600'>
                              <div className='flex items-center'>
                                <RelationshipVisualIcon type={row.type} />
                                <span className='sr-only'>
                                  {getRelationshipLabel(row.type, t)}
                                </span>
                              </div>
                            </td>
                            <td className='px-4 py-3 text-xs text-slate-600'>
                              {row.createdAt}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </div>

      <CreateActionTypeWizard
        open={showCreateActionType}
        onClose={() => setShowCreateActionType(false)}
        onCreate={(row) => {
          setActionTypeRows((prev) => [row, ...prev]);
          logEdit({
            title: row.name,
            detail: 'Created action type',
            resourceType: 'Action type'
          });
        }}
      />
      <CreateLinkTypeWizard
        open={showCreateLinkType}
        onClose={() => setShowCreateLinkType(false)}
        onCreate={(row) => {
          setLinkTypes((prev) => [row, ...prev]);
          logEdit({
            title: row.name,
            detail: 'Created link type',
            resourceType: 'Link type'
          });
        }}
      />
      <PropertyFormModal
        open={showCreateProperty}
        mode='create'
        storageVersion='OSv2'
        existingProperties={existingPropertyDefinitions}
        availableColumns={PROPERTY_MODAL_COLUMNS}
        onClose={() => setShowCreateProperty(false)}
        onSave={(property) => {
          if (!selectedPropertyObjectType) return;
          const name = property.displayName || property.apiName || property.id;
          setPropertyRowsState((prev) => [
            {
              id: property.id,
              name,
              objectType: selectedPropertyObjectType.name,
              objectTypeId: selectedPropertyObjectType.id,
              type: mapBaseTypeToRowType(property.baseType),
              isPrimaryKey: property.isPrimaryKey,
              isTitle: property.isTitleKey,
              status: property.status === 'Active' ? 'Active' : 'Experimental'
            },
            ...prev
          ]);
          logEdit({
            title: name,
            detail: 'Created property',
            resourceType: 'Property'
          });
        }}
      />
      {showCreateObjectType && (
        <CreateObjectTypeWizard
          onClose={() => setShowCreateObjectType(false)}
          onCreate={(row) => {
            setObjectTypes((prev) => [row, ...prev]);
            logEdit({
              title: row.name,
              detail: 'Created object type',
              resourceType: 'Object type'
            });
            setShowCreateObjectType(false);
            setActiveView('object-types');
            if (typeof window !== 'undefined') {
              window.location.hash = 'object-types';
            }
            router.push(`/app/ontology-manager/object-types/${row.id}`);
          }}
        />
      )}
      <CreateGroupWizard
        open={showCreateGroup}
        onClose={() => {
          setShowCreateGroup(false);
          setEditingGroup(null);
        }}
        objectTypes={objectTypes}
        editingGroup={editingGroup}
        onCreate={(group) => {
          if (editingGroup) {
            setGroups((prev) =>
              prev.map((g) => (g.id === group.id ? group : g))
            );
            logEdit({
              title: group.name,
              detail: 'Updated group',
              resourceType: 'Group'
            });
          } else {
            setGroups((prev) => [group, ...prev]);
            logEdit({
              title: group.name,
              detail: 'Created group',
              resourceType: 'Group'
            });
          }
        }}
      />
      {showCreateBranchModal && (
        <>
          <div
            className='fixed inset-0 z-50 bg-slate-900/40'
            onClick={() => setShowCreateBranchModal(false)}
          />
          <div className='fixed inset-0 z-[60] flex items-center justify-center p-4'>
            <div className='w-full max-w-2xl rounded-lg border border-slate-200 bg-white shadow-2xl'>
              <div className='flex items-center justify-between border-b border-slate-200 px-6 py-4'>
                <div>
                  <h3 className='text-lg font-semibold text-slate-900'>
                    Create branch
                  </h3>
                  <p className='mt-1 text-xs text-slate-500'>
                    This will create a Branch with your Ontology changes and a
                    draft Proposal to review those changes.
                  </p>
                </div>
                <button
                  className='rounded p-1 text-slate-500 hover:bg-slate-100'
                  onClick={() => setShowCreateBranchModal(false)}
                  aria-label='Close'
                >
                  X
                </button>
              </div>
              <div className='space-y-4 px-6 py-4 text-sm'>
                <label className='block'>
                  <span className='mb-1 block text-xs font-medium text-slate-600'>
                    Branch name
                  </span>
                  <input
                    value={branchName}
                    onChange={(e) => setBranchName(e.target.value)}
                    className='w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900'
                  />
                </label>
                <label className='flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-600'>
                  <input
                    type='checkbox'
                    checked={enableIndexing}
                    onChange={(e) => setEnableIndexing(e.target.checked)}
                    className='text-brand h-4 w-4 rounded border-slate-300'
                  />
                  <div>
                    <p className='text-xs font-medium text-slate-800'>
                      Enable indexing on this branch
                    </p>
                    <p className='text-[11px] text-slate-500'>
                      Enable indexing if you need to preview schema changes for
                      modified entities.
                    </p>
                  </div>
                </label>
              </div>
              <div className='flex items-center justify-end gap-3 border-t border-slate-200 px-6 py-4'>
                <button
                  className='rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
                  onClick={() => setShowCreateBranchModal(false)}
                >
                  Cancel
                </button>
                <button
                  className='rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800'
                  onClick={() => {
                    const nextBranch = branchName.trim() || 'Main';
                    setEditsByBranch((prev) => {
                      const currentEdits = prev[activeBranch] ?? [];
                      const nextEdits = prev[nextBranch] ?? currentEdits;
                      return {
                        ...prev,
                        [nextBranch]: nextEdits,
                        ...(nextBranch !== activeBranch
                          ? { [activeBranch]: [] }
                          : {})
                      };
                    });
                    setActiveBranch(nextBranch);
                    setShowCreateBranchModal(false);
                    setBranchSearch('');
                  }}
                >
                  Create branch
                </button>
              </div>
            </div>
          </div>
        </>
      )}
      {showReviewEdits && (
        <>
          <div
            className='fixed inset-0 z-50 bg-slate-900/40'
            onClick={() => setShowReviewEdits(false)}
          />
          <div className='fixed inset-0 z-[60] flex items-center justify-center p-4'>
            <div className='w-full max-w-3xl rounded-lg border border-slate-200 bg-white shadow-2xl'>
              <div className='flex items-center justify-between border-b border-slate-200 px-6 py-4'>
                <h3 className='text-lg font-semibold text-slate-900'>
                  Review edits
                </h3>
                <button
                  className='rounded p-1 text-slate-500 hover:bg-slate-100'
                  onClick={() => setShowReviewEdits(false)}
                  aria-label='Close'
                >
                  X
                </button>
              </div>
              <div className='flex items-center gap-4 border-b border-slate-200 px-6 py-2 text-xs text-slate-600'>
                <button className='rounded bg-blue-50 px-2 py-1 text-blue-700'>
                  All edits ({edits})
                </button>
                <button className='rounded px-2 py-1 hover:bg-slate-100'>
                  Warnings
                </button>
                <button className='rounded px-2 py-1 hover:bg-slate-100'>
                  Errors
                </button>
                <button className='rounded px-2 py-1 hover:bg-slate-100'>
                  Migrations
                </button>
                <button className='rounded px-2 py-1 hover:bg-slate-100'>
                  Conflicts
                </button>
              </div>
              <div className='px-6 py-4 text-xs text-slate-600'>
                {editsForBranch.length === 0 ? (
                  <div className='rounded-lg border border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500'>
                    No pending edits on this branch.
                  </div>
                ) : (
                  <div className='space-y-3'>
                    {editsForBranch.map((entry) => (
                      <div
                        key={entry.id}
                        className='rounded-lg border border-slate-200 bg-white'
                      >
                        <div className='flex items-center justify-between border-b border-slate-100 px-4 py-3'>
                          <div className='flex items-center gap-2'>
                            <CubeIcon className='h-4 w-4 text-slate-500' />
                            <span className='text-sm font-medium text-slate-900'>
                              {entry.title}
                            </span>
                          </div>
                          <span className='rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600'>
                            {entry.resourceType}
                          </span>
                        </div>
                        <div className='space-y-1 px-4 py-3 text-[11px] text-slate-600'>
                          {entry.detail && <div>{entry.detail}</div>}
                          <div className='text-slate-400'>
                            {entry.createdAt}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className='flex items-center justify-between border-t border-slate-200 px-6 py-4'>
                <button
                  className='rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
                  onClick={() => {
                    clearEdits();
                    setShowReviewEdits(false);
                  }}
                >
                  Discard
                </button>
                <button
                  className='rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800'
                  onClick={() => {
                    clearEdits();
                    setShowReviewEdits(false);
                  }}
                >
                  Save to ontology
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* 创建本体模态框 */}
      {showCreateOntologyModal && (
        <div className='fixed inset-0 z-[100] flex items-center justify-center'>
          <div
            className='absolute inset-0 bg-slate-900/40'
            onClick={() => {
              setShowCreateOntologyModal(false);
              setNewOntologyName('');
            }}
          />
          <div className='relative z-[101] w-[480px] max-w-[calc(100vw-2rem)] rounded-lg border border-slate-200 bg-white shadow-2xl'>
            <div className='flex items-center justify-between border-b border-slate-200 px-6 py-4'>
              <h2 className='text-lg font-semibold text-slate-900'>
                {t('Create Ontology', '创建本体')}
              </h2>
              <button
                onClick={() => {
                  setShowCreateOntologyModal(false);
                  setNewOntologyName('');
                }}
                className='rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
              >
                <XMarkIcon className='h-5 w-5' />
              </button>
            </div>
            <div className='px-6 py-4'>
              <div className='space-y-4'>
                <div>
                  <label className='mb-1.5 block text-sm font-medium text-slate-700'>
                    {t('Ontology Name', '本体名称')}
                  </label>
                  <input
                    type='text'
                    value={newOntologyName}
                    onChange={(e) => setNewOntologyName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && newOntologyName.trim()) {
                        handleCreateOntology();
                      }
                    }}
                    placeholder={t('Enter ontology name...', '输入本体名称...')}
                    className='focus:border-brand focus:ring-brand/30 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2'
                    autoFocus
                  />
                  <p className='mt-1.5 text-xs text-slate-500'>
                    {t(
                      'Create a new ontology to organize your object types, link types, and action types.',
                      '创建新本体以组织您的对象类型、链接类型和动作类型。'
                    )}
                  </p>
                </div>
              </div>
            </div>
            <div className='flex items-center justify-end gap-3 border-t border-slate-200 px-6 py-4'>
              <button
                onClick={() => {
                  setShowCreateOntologyModal(false);
                  setNewOntologyName('');
                }}
                className='rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
              >
                {t('Cancel', '取消')}
              </button>
              <button
                onClick={handleCreateOntology}
                disabled={!newOntologyName.trim()}
                className='bg-brand hover:bg-brand/90 rounded-md px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50'
              >
                {t('Create', '创建')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
