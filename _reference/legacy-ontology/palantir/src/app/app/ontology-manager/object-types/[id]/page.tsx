'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import {
  BellIcon,
  EyeIcon,
  Squares2X2Icon,
  ShieldCheckIcon,
  ServerIcon,
  BoltIcon,
  CubeIcon,
  Cog6ToothIcon,
  DocumentTextIcon,
  DocumentDuplicateIcon,
  ClockIcon,
  ChevronDownIcon,
  KeyIcon,
  ScaleIcon,
  ArrowPathIcon,
  ArrowTopRightOnSquareIcon,
  InformationCircleIcon,
  CheckCircleIcon,
  PencilSquareIcon,
  ArrowRightIcon,
  LinkIcon,
  TagIcon
} from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';
import type { Property as PropertyType } from '@/components/ontology-manager/PropertyList';
import PropertyFormModal from '@/components/ontology-manager/PropertyFormModal';
import { linkTypeRows } from '@/features/ontology-manager/lib/mock-data';
import type {
  LinkTypeRow,
  WizardObjectType
} from '@/features/ontology-manager/lib/types';
import { CreateActionTypeWizard } from '@/features/ontology-manager/ui/components/CreateActionTypeWizard';
import { CreateLinkTypeWizard } from '@/features/ontology-manager/ui/components/CreateLinkTypeWizard';
import { PipelineVisualization } from '@/components/ontology-manager/PipelineVisualization';
import { OntologyDetailHeader } from '@/components/ontology-manager/DetailHeader';
import { buildOntologyRid } from '@/lib/ontology-rid';
import { toCamelCase, toPascalCase } from '@/lib/ontology-api-name';
import { Badge } from '@/components/ui/Badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/Card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/Table';

const PropertyList = dynamic(
  () => import('@/components/ontology-manager/PropertyList'),
  {
    ssr: false,
    loading: () => (
      <div className='app-card text-muted-foreground h-full p-4 text-sm'>
        Loading properties...
      </div>
    )
  }
);
const PropertyEditor = dynamic(
  () => import('@/components/ontology-manager/PropertyEditor'),
  {
    ssr: false,
    loading: () => (
      <div className='app-card text-muted-foreground h-full p-4 text-sm'>
        Loading editor...
      </div>
    )
  }
);

type Property = {
  id: string;
  name: string;
  type: string;
  isPrimaryKey?: boolean;
  isTitle?: boolean;
  icon?: string;
};

type ActionType = {
  id: string;
  name: string;
  description?: string;
  paramsCount?: number;
  icon?: string;
};

type PreviewData = {
  [key: string]: string | number | null;
};

// Mock data for object types - in real app, this would come from API
const objectTypeData: {
  [key: string]: {
    id: string;
    name: string;
    pluralName: string;
    description: string;
    aliases: string[];
    pointOfContact: string;
    contributors: string[];
    ontology: string;
    apiName: string;
    status: 'Active' | 'Experimental';
    visibility: 'Normal' | 'Hidden';
    edits: 'Enabled' | 'Disabled';
    createdAt?: string;
    lastModifiedAt?: string;
    dataUpdatedAt?: string;
    objectCount: number;
    icon?: string;
    properties: Property[];
    actionTypes: ActionType[];
    previewData: PreviewData[];
  };
} = {
  'gena-flight-alert': {
    id: 'gena-flight-alert',
    name: '[Gena] Flight Alert',
    pluralName: '[Gena] Flight Alerts',
    description: '',
    aliases: [],
    pointOfContact: 'None',
    contributors: [],
    ontology: 'Ontologize Public Ontology',
    apiName: 'GenaFlightAlert',
    status: 'Experimental',
    visibility: 'Normal',
    edits: 'Disabled',
    objectCount: 0,
    icon: 'bell',
    properties: [
      {
        id: 'flight-alert-id',
        name: 'Flight Alert Id',
        type: 'String',
        isPrimaryKey: true,
        icon: 'key'
      },
      { id: 'alert-title', name: 'Alert Title', type: 'String', icon: 'flag' },
      { id: 'root-cause', name: 'Root Cause', type: 'String' },
      { id: 'priority', name: 'Priority', type: 'Double' },
      { id: 'alert-reason', name: 'Alert Reason', type: 'String' },
      { id: 'flight-id', name: 'Flight Id', type: 'String' },
      { id: 'flight-title', name: 'Flight Title', type: 'String' },
      { id: 'flight-date', name: 'Flight Date', type: 'Date', icon: 'calendar' }
    ],
    actionTypes: [],
    previewData: [
      {
        'Flight Alert Id': '2023-01-01-9E-5144-RDU-LGA-0745',
        'Alert Title': 'Late Departure',
        'Root Cause': null,
        Priority: 1.0,
        'Alert Reason': 'Delayed',
        'Flight Id': 'FL001',
        'Flight Title': 'Flight FL001',
        'Flight Date': '2023-01-01'
      },
      {
        'Flight Alert Id': 'ALERT002',
        'Alert Title': 'Late Arrival',
        'Root Cause': null,
        Priority: 2.0,
        'Alert Reason': 'Weather',
        'Flight Id': 'FL002',
        'Flight Title': 'Flight FL002',
        'Flight Date': '2023-01-01'
      },
      {
        'Flight Alert Id': 'ALERT003',
        'Alert Title': 'Diversion',
        'Root Cause': null,
        Priority: 3.0,
        'Alert Reason': 'Emergency',
        'Flight Id': 'FL003',
        'Flight Title': 'Flight FL003',
        'Flight Date': '2023-01-01'
      },
      {
        'Flight Alert Id': 'ALERT004',
        'Alert Title': 'Late Departure',
        'Root Cause': null,
        Priority: 1.5,
        'Alert Reason': 'Delayed',
        'Flight Id': 'FL004',
        'Flight Title': 'Flight FL004',
        'Flight Date': '2023-01-01'
      },
      {
        'Flight Alert Id': 'ALERT005',
        'Alert Title': 'Late Arrival',
        'Root Cause': null,
        Priority: 2.5,
        'Alert Reason': 'Weather',
        'Flight Id': 'FL005',
        'Flight Title': 'Flight FL005',
        'Flight Date': '2023-01-01'
      },
      {
        'Flight Alert Id': 'ALERT006',
        'Alert Title': 'Diversion',
        'Root Cause': null,
        Priority: 3.5,
        'Alert Reason': 'Emergency',
        'Flight Id': 'FL006',
        'Flight Title': 'Flight FL006',
        'Flight Date': '2023-01-01'
      },
      {
        'Flight Alert Id': 'ALERT007',
        'Alert Title': 'Late Departure',
        'Root Cause': null,
        Priority: 1.0,
        'Alert Reason': 'Delayed',
        'Flight Id': 'FL007',
        'Flight Title': 'Flight FL007',
        'Flight Date': '2023-01-01'
      }
    ]
  },
  'aip-chunk': {
    id: 'aip-chunk',
    name: 'Chunk',
    pluralName: 'Chunks',
    description: '',
    aliases: [],
    pointOfContact: 'None',
    contributors: [],
    ontology: 'Ontology Manager',
    apiName: 'UsernameChunk',
    status: 'Experimental',
    visibility: 'Normal',
    edits: 'Disabled',
    objectCount: 0,
    icon: 'cube',
    properties: [
      {
        id: 'chunk-id',
        name: 'Chunk Id',
        type: 'String',
        isPrimaryKey: true,
        icon: 'key'
      },
      {
        id: 'summary',
        name: 'Summary',
        type: 'String',
        isTitle: true,
        icon: 'flag'
      },
      { id: 'embedding', name: 'Embedding', type: 'String' },
      { id: 'chunk-number', name: 'Chunk Number', type: 'Integer' },
      { id: 'content', name: 'Content', type: 'String' },
      { id: 'page-number', name: 'Page Number', type: 'Integer' },
      { id: 'path', name: 'Path', type: 'String' },
      {
        id: 'media-reference',
        name: 'Media Reference',
        type: 'Media reference'
      },
      { id: 'media-item-rid', name: 'Media Item Rid', type: 'String' }
    ],
    actionTypes: [],
    previewData: [
      {
        'Chunk Id': 'ri.mio.main.media-item.4f68e25f-1-2',
        Summary: 'The text discusses the prevalence of drug-resistant TB.',
        'Chunk Number': 2,
        Content: '2020, coinciding with...',
        'Page Number': 1,
        Path: 'Tuberculosis_in_the_United_States_2023.pdf',
        'Media Reference': 'Articles',
        'Media Item Rid': 'ri.mio.main.media-item.4f68e25f'
      }
    ]
  },
  'aip-entity': {
    id: 'aip-entity',
    name: 'Entity',
    pluralName: 'Entities',
    description: '',
    aliases: [],
    pointOfContact: 'None',
    contributors: [],
    ontology: 'Ontology Manager',
    apiName: 'UsernameEntity',
    status: 'Experimental',
    visibility: 'Normal',
    edits: 'Disabled',
    objectCount: 0,
    icon: 'tag',
    properties: [
      {
        id: 'entity-name',
        name: 'Entity Name',
        type: 'String',
        isPrimaryKey: true,
        icon: 'key'
      }
    ],
    actionTypes: [],
    previewData: [
      { 'Entity Name': 'tuberculosis' },
      { 'Entity Name': 'World Health Organization' }
    ]
  },
  customer: {
    id: 'customer',
    name: 'Customer',
    pluralName: 'Customers',
    description: '',
    aliases: [],
    pointOfContact: 'None',
    contributors: [],
    ontology: 'Ontologize Public Ontology',
    apiName: 'Customer',
    status: 'Experimental',
    visibility: 'Normal',
    edits: 'Disabled',
    objectCount: 0,
    icon: 'person',
    properties: [
      {
        id: 'customer-id',
        name: 'Customer Id',
        type: 'String',
        isPrimaryKey: true,
        icon: 'key'
      },
      { id: 'full-name', name: 'Full Name', type: 'String' },
      { id: 'email', name: 'Email', type: 'String' },
      { id: 'phone', name: 'Phone', type: 'String' },
      { id: 'status', name: 'Status', type: 'String', icon: 'flag' },
      { id: 'segment', name: 'Segment', type: 'String' },
      { id: 'lifetime-value', name: 'Lifetime Value', type: 'Double' },
      {
        id: 'created-date',
        name: 'Created Date',
        type: 'Date',
        icon: 'calendar'
      },
      {
        id: 'last-active-date',
        name: 'Last Active Date',
        type: 'Date',
        icon: 'calendar'
      },
      { id: 'country', name: 'Country', type: 'String' },
      { id: 'state', name: 'State', type: 'String' },
      { id: 'city', name: 'City', type: 'String' },
      { id: 'postal-code', name: 'Postal Code', type: 'String' },
      { id: 'address', name: 'Address', type: 'String' },
      { id: 'loyalty-tier', name: 'Loyalty Tier', type: 'String' },
      { id: 'loyalty-points', name: 'Loyalty Points', type: 'Long' },
      { id: 'marketing-opt-in', name: 'Marketing Opt In', type: 'Boolean' },
      { id: 'preferred-channel', name: 'Preferred Channel', type: 'String' },
      { id: 'account-manager', name: 'Account Manager', type: 'String' },
      { id: 'industry', name: 'Industry', type: 'String' },
      { id: 'company', name: 'Company', type: 'String' },
      { id: 'job-title', name: 'Job Title', type: 'String' },
      { id: 'risk-score', name: 'Risk Score', type: 'Double' },
      { id: 'is-vip', name: 'Is VIP', type: 'Boolean' },
      { id: 'notes', name: 'Notes', type: 'String' },
      { id: 'source-system', name: 'Source System', type: 'String' },
      {
        id: 'updated-date',
        name: 'Updated Date',
        type: 'Date',
        icon: 'calendar'
      }
    ],
    actionTypes: [
      {
        id: 'create-customer',
        name: '创建对象',
        description: 'Adds a new customer record.',
        paramsCount: 3,
        icon: 'create'
      },
      {
        id: 'update-credit-limit',
        name: '修改对象',
        description: 'Modifies the credit limit property.',
        paramsCount: 2,
        icon: 'update'
      },
      {
        id: 'update-status',
        name: '编辑对象',
        description: 'Changes the status property (e.g., Active, At Risk).',
        paramsCount: 2,
        icon: 'update'
      },
      {
        id: 'delete-customer',
        name: '删除对象',
        description: 'Soft deletes the customer object.',
        paramsCount: 1,
        icon: 'delete'
      }
    ],
    previewData: [
      {
        'Customer Id': 'CUST-0001',
        'Full Name': 'Alex Johnson',
        Email: 'alex.johnson@example.com',
        Status: 'Active',
        Segment: 'SMB',
        'Lifetime Value': 1540.5,
        'Created Date': '2023-01-15'
      },
      {
        'Customer Id': 'CUST-0002',
        'Full Name': 'Priya Patel',
        Email: 'priya.patel@example.com',
        Status: 'Active',
        Segment: 'Enterprise',
        'Lifetime Value': 9230.0,
        'Created Date': '2022-11-03'
      },
      {
        'Customer Id': 'CUST-0003',
        'Full Name': 'Jordan Lee',
        Email: 'jordan.lee@example.com',
        Status: 'At Risk',
        Segment: 'Mid-market',
        'Lifetime Value': 402.75,
        'Created Date': '2023-04-22'
      }
    ]
  }
};

// Navigation labels will be translated in the component using useI18n
const detailNav = [
  { id: 'overview', label: 'Overview', icon: DocumentTextIcon },
  { id: 'properties', label: 'Properties', icon: Squares2X2Icon },
  { id: 'security', label: 'Security', icon: ShieldCheckIcon },
  { id: 'datasources', label: 'Datasources', icon: ServerIcon },
  { id: 'capabilities', label: 'Capabilities', icon: BoltIcon },
  { id: 'object-views', label: 'Object views', icon: EyeIcon },
  { id: 'interfaces', label: 'Interfaces', icon: CubeIcon },
  { id: 'materializations', label: 'Materializations', icon: Cog6ToothIcon },
  { id: 'automations', label: 'Automations', icon: ArrowPathIcon },
  { id: 'usage', label: 'Usage', icon: DocumentTextIcon },
  { id: 'history', label: 'History', icon: ClockIcon }
];

const ObjectTypeIcon = ({
  icon,
  className = 'h-5 w-5'
}: {
  icon?: string;
  className?: string;
}) => {
  if (!icon) return <CubeIcon className={className} />;

  switch (icon) {
    case 'bell':
      return <BellIcon className={className} />;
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

export default function ObjectTypeDetailPage() {
  const { t } = useI18n();
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const objectTypeId = params.id as string;

  // Get active tab from URL search params, default to "overview"
  const tabFromUrl = searchParams.get('tab') || 'overview';
  const [activeDetailNav, setActiveDetailNav] = useState(tabFromUrl);
  const [showCreateActionType, setShowCreateActionType] = useState(false);
  const [showCreateLinkType, setShowCreateLinkType] = useState(false);

  // Sync state with URL
  useEffect(() => {
    const tab = searchParams.get('tab') || 'overview';
    setActiveDetailNav(tab);
  }, [searchParams]);

  // 这里不用泛型语法，避免某些解析器把 `<` 误当成 JSX
  const [selectedBaseTypes, setSelectedBaseTypes] = useState([] as string[]);
  const [isRidCopied, setIsRidCopied] = useState(false);

  // Properties state management
  const convertPropertyToNewFormat = useCallback(
    (prop: Property): PropertyType => {
      // Map old type to new BaseType
      const typeMap: Record<string, PropertyType['baseType']> = {
        String: 'String',
        Integer: 'Integer',
        Long: 'Integer',
        Double: 'Double',
        Float: 'Double',
        Date: 'Date',
        Timestamp: 'Timestamp',
        Boolean: 'Boolean',
        Geopoint: 'Geopoint',
        'Media reference': 'Media reference'
      };

      return {
        id: prop.id,
        displayName: prop.name,
        apiName: toCamelCase(prop.name),
        baseType: typeMap[prop.type] || 'String',
        status: 'Active',
        isPrimaryKey: prop.isPrimaryKey || false,
        isTitleKey: prop.isTitle || false,
        description: '',
        rid: buildOntologyRid('property', `${objectTypeId}:${prop.id}`)
      };
    },
    [objectTypeId]
  );

  const [properties, setProperties] = useState<PropertyType[]>(() => {
    const objectType = objectTypeData[objectTypeId];
    return objectType
      ? objectType.properties.map(convertPropertyToNewFormat)
      : [];
  });
  const [selectedPropertyId, setSelectedPropertyId] = useState<
    string | undefined
  >();
  const [isPropertyModalOpen, setIsPropertyModalOpen] = useState(false);
  const [copiedApiName, setCopiedApiName] = useState<string | null>(null);

  useEffect(() => {
    const objectType = objectTypeData[objectTypeId];
    const nextProperties = objectType
      ? objectType.properties.map(convertPropertyToNewFormat)
      : [];
    setProperties(nextProperties);
    setSelectedPropertyId(undefined);
  }, [objectTypeId, convertPropertyToNewFormat]);

  const selectedProperty = properties.find((p) => p.id === selectedPropertyId);

  const overviewProperties = useMemo(
    () =>
      properties.map((prop) => ({
        id: prop.id,
        name: prop.displayName || prop.apiName || prop.id,
        apiName: prop.apiName || prop.id,
        type: prop.baseType,
        isPrimaryKey: prop.isPrimaryKey,
        isTitle: prop.isTitleKey
      })),
    [properties]
  );

  // Mock available columns from datasource
  const availableColumns = [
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

  const objectType = useMemo(() => {
    const existing = objectTypeData[objectTypeId];
    if (existing) {
      return {
        ...existing,
        apiName: toPascalCase(existing.apiName || existing.name)
      };
    }
    const displayName = objectTypeId
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
    return {
      id: objectTypeId,
      name: displayName,
      pluralName: `${displayName}s`,
      description: '',
      aliases: [],
      pointOfContact: 'None',
      contributors: [],
      ontology: 'Ontologize Public Ontology',
      apiName: toPascalCase(objectTypeId),
      status: 'Experimental' as const,
      visibility: 'Normal' as const,
      edits: 'Disabled' as const,
      objectCount: 0,
      properties: [],
      actionTypes: [],
      previewData: []
    };
  }, [objectTypeId]);
  const linkTypeIconMap = useMemo(
    () =>
      new Map(Object.values(objectTypeData).map((row) => [row.name, row.icon])),
    []
  );
  type WizardPropertyType = WizardObjectType['properties'][number]['type'];
  const [actionTypes, setActionTypes] = useState<ActionType[]>(
    () => objectType.actionTypes
  );
  const [linkTypes, setLinkTypes] = useState(linkTypeRows);

  useEffect(() => {
    setActionTypes(objectType.actionTypes);
  }, [objectTypeId, objectType.actionTypes]);

  const wizardObjectType = useMemo<WizardObjectType>(() => {
    const mapPropertyType = (value: string): WizardPropertyType => {
      if (value === 'Date' || value === 'Timestamp') return 'Date';
      if (value === 'Boolean') return 'Boolean';
      if (['Integer', 'Long', 'Double', 'Float'].includes(value))
        return 'Number';
      return 'String';
    };

    return {
      id: objectType.id,
      name: objectType.name,
      objectCountLabel: t(
        `${objectType.objectCount} objects`,
        `${objectType.objectCount} 个对象`
      ),
      dependentsLabel: t('No dependents', '无依赖'),
      ontologyLabel: objectType.ontology,
      description: objectType.description || undefined,
      properties: objectType.properties.map((prop) => ({
        id: prop.id,
        name: prop.name,
        type: mapPropertyType(prop.type),
        badge: prop.isPrimaryKey
          ? 'Primary key'
          : prop.isTitle
            ? 'Title'
            : undefined
      }))
    };
  }, [objectType, t]);

  type LifecycleStage = 'development' | 'production';
  const [lifecycleStage, setLifecycleStage] = useState<LifecycleStage>(() =>
    objectType.status === 'Active' ? 'production' : 'development'
  );
  const [isEditingLifecycleStage, setIsEditingLifecycleStage] = useState(false);

  useEffect(() => {
    setLifecycleStage(
      objectType.status === 'Active' ? 'production' : 'development'
    );
  }, [objectType.status]);

  const effectiveEdits: 'Enabled' | 'Disabled' =
    lifecycleStage === 'production' ? 'Disabled' : objectType.edits;

  const rid = useMemo(
    () => buildOntologyRid('object-type', objectType.id),
    [objectType.id]
  );

  const handleCopyRid = async () => {
    try {
      await navigator.clipboard.writeText(rid);
      setIsRidCopied(true);
      window.setTimeout(() => setIsRidCopied(false), 1200);
    } catch {}
  };

  const createdAtDisplay = objectType.createdAt ?? '2025-12-20 09:10';
  const lastModifiedDisplay = objectType.lastModifiedAt ?? '2025-12-28 17:30';
  const dataUpdatedDisplay = objectType.dataUpdatedAt ?? '2025-12-28 17:25';

  const propertyColumns = useMemo(() => {
    return properties.length > 0
      ? Object.keys(objectType.previewData[0] || {})
      : [];
  }, [objectType.previewData, properties.length]);

  const enabledTabs = ['overview', 'properties', 'datasources', 'object-views'];
  const objectTypeTabs = detailNav
    .filter((item) => item.id !== 'capabilities')
    .map((item) => {
      const label = t(
        item.label,
        item.label === 'Overview'
          ? '概览'
          : item.label === 'Properties'
            ? '属性'
            : item.label === 'Security'
              ? '安全'
              : item.label === 'Datasources'
                ? '数据源'
                : item.label === 'Capabilities'
                  ? '能力'
                  : item.label === 'Object views'
                    ? '对象视图'
                    : item.label === 'Interfaces'
                      ? '接口'
                      : item.label === 'Materializations'
                        ? '物化'
                        : item.label === 'Automations'
                          ? '自动化'
                          : item.label === 'Usage'
                            ? '使用情况'
                            : item.label === 'History'
                              ? '历史'
                              : item.label
      );
      const isEnabled = enabledTabs.includes(item.id);
      return {
        id: item.id,
        label,
        icon: item.icon,
        href: isEnabled
          ? `/app/ontology-manager/object-types/${objectTypeId}?tab=${item.id}`
          : undefined,
        active: isEnabled && activeDetailNav === item.id,
        disabled: !isEnabled,
        badge: item.id === 'properties' ? properties.length : undefined
      };
    });

  return (
    <div className='-mx-4 -my-4 min-h-[calc(100vh-7rem)] rounded-xl border border-slate-200 bg-white shadow-sm md:-mx-6 md:-my-6'>
      <OntologyDetailHeader
        breadcrumbs={[
          { label: t('Ontology', '本体'), href: '/app/ontology-manager' },
          {
            label: t('Object types', '对象类型'),
            href: '/app/ontology-manager#object-types'
          },
          { label: objectType.name }
        ]}
        title={objectType.name}
        subtitle={objectType.apiName}
        icon={
          <ObjectTypeIcon
            icon={objectType.icon}
            className='h-5 w-5 text-slate-600'
          />
        }
        statusIcon={
          objectType.status === 'Active' ? (
            <CheckCircleIcon className='h-4 w-4 text-emerald-600' />
          ) : (
            <InformationCircleIcon className='h-4 w-4 text-amber-500' />
          )
        }
        navItems={objectTypeTabs}
      />

      <section className='bg-slate-50'>
        <div className='mx-auto w-full max-w-none px-6 py-6'>
          <main className='space-y-6'>
            {/* Capabilities 视图 - Hidden but code preserved */}
            {activeDetailNav === 'capabilities' ? (
              <section className='app-card p-6' style={{ display: 'none' }}>
                <header className='mb-4 flex items-center justify-between border-b border-slate-200 pb-3'>
                  <div>
                    <p className='text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
                      {t('Base types', '基础类型')}
                    </p>
                    <p className='mt-1 text-xs text-slate-500'>
                      {t(
                        'Select which base capabilities this object type supports in Foundry.',
                        '选择此对象类型在 Foundry 中支持的基础能力。'
                      )}
                    </p>
                  </div>
                </header>
                <div className='space-y-3'>
                  {[
                    {
                      id: 'time-series',
                      name: t('Time Series', '时间序列'),
                      description: t(
                        'each Object represents a series of values over time.',
                        '每个对象代表一段时间内的值序列。'
                      )
                    },
                    {
                      id: 'event',
                      name: t('Event', '事件'),
                      description: t(
                        'each Object represents a single interval of time, optionally with associated information.',
                        '每个对象代表一个时间间隔，可选择性地包含相关信息。'
                      )
                    },
                    {
                      id: 'vertex',
                      name: t('Vertex', '顶点'),
                      description: t(
                        'each Object represents a node or edge in the Vertex Graph view.',
                        '每个对象代表顶点图视图中的节点或边。'
                      )
                    },
                    {
                      id: 'geospatial',
                      name: t('Geospatial', '地理空间'),
                      description: t(
                        'each Object represents a geospatial feature.',
                        '每个对象代表一个地理空间特征。'
                      )
                    }
                  ].map((capability) => {
                    const checked = selectedBaseTypes.includes(capability.id);
                    return (
                      <label
                        key={capability.id}
                        className='flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 hover:border-slate-300'
                      >
                        <input
                          type='checkbox'
                          className='text-brand focus:ring-brand mt-1 h-4 w-4 rounded border-slate-300'
                          checked={checked}
                          onChange={() => {
                            setSelectedBaseTypes((prev) =>
                              checked
                                ? prev.filter((id) => id !== capability.id)
                                : [...prev, capability.id]
                            );
                          }}
                        />
                        <div>
                          <p className='text-sm font-medium text-slate-900'>
                            {capability.name}
                          </p>
                          <p className='mt-1 text-xs text-slate-600'>
                            {capability.description}{' '}
                            <button
                              type='button'
                              className='text-xs font-medium text-blue-600 hover:text-blue-700'
                            >
                              {t('Learn more.', '了解更多。')}
                            </button>
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </section>
            ) : activeDetailNav === 'usage' ? (
              /* Usage 视图 */
              <section className='space-y-6'>
                <div className='rounded-lg border border-gray-200 bg-white p-6 shadow-sm'>
                  <div className='mb-6 flex items-center justify-between'>
                    <div>
                      <h2 className='text-sm font-semibold text-gray-900'>
                        {t('Usage metrics', '使用指标')}
                      </h2>
                      <p className='mt-1 text-xs text-gray-500'>
                        {t(
                          'Usage data for the last 30 days',
                          '过去30天的使用数据'
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Summary Cards */}
                  <div className='mb-6 grid grid-cols-4 gap-4'>
                    <div className='rounded-lg border border-gray-200 p-4'>
                      <div className='mb-1 text-xs font-semibold text-gray-500'>
                        {t('Reads', '读取')}
                      </div>
                      <div className='text-2xl font-bold text-gray-900'>
                        1,234
                      </div>
                      <div className='mt-1 text-xs text-gray-500'>
                        {t('Load requests', '加载请求')}
                      </div>
                    </div>
                    <div className='rounded-lg border border-gray-200 p-4'>
                      <div className='mb-1 text-xs font-semibold text-gray-500'>
                        {t('Writes', '写入')}
                      </div>
                      <div className='text-2xl font-bold text-gray-900'>
                        567
                      </div>
                      <div className='mt-1 text-xs text-gray-500'>
                        {t('Edit requests', '编辑请求')}
                      </div>
                    </div>
                    <div className='rounded-lg border border-gray-200 p-4'>
                      <div className='mb-1 text-xs font-semibold text-gray-500'>
                        {t('Interactions', '交互')}
                      </div>
                      <div className='text-2xl font-bold text-gray-900'>
                        1,801
                      </div>
                      <div className='mt-1 text-xs text-gray-500'>
                        {t('Total reads + writes', '读取+写入总数')}
                      </div>
                    </div>
                    <div className='rounded-lg border border-gray-200 p-4'>
                      <div className='mb-1 text-xs font-semibold text-gray-500'>
                        {t('Active users', '活跃用户')}
                      </div>
                      <div className='text-2xl font-bold text-gray-900'>42</div>
                      <div className='mt-1 text-xs text-gray-500'>
                        {t('Unique users', '唯一用户')}
                      </div>
                    </div>
                  </div>

                  {/* Usage Chart */}
                  <div className='mb-6'>
                    <h3 className='mb-3 text-sm font-semibold text-gray-900'>
                      {t('Usage over time', '使用情况趋势')}
                    </h3>
                    <div className='flex h-64 items-center justify-center rounded border border-gray-200 bg-gray-50 text-sm text-gray-500'>
                      {t('Usage chart visualization', '使用情况图表可视化')}
                    </div>
                  </div>

                  {/* Usage by Application */}
                  <div>
                    <h3 className='mb-3 text-sm font-semibold text-gray-900'>
                      {t('Usage by application', '按应用程序使用情况')}
                    </h3>
                    <div className='overflow-hidden rounded-lg border border-gray-200'>
                      <table className='min-w-full text-xs'>
                        <thead className='border-b border-gray-200 bg-gray-50'>
                          <tr>
                            <th className='px-4 py-3 text-left font-semibold text-gray-600 uppercase'>
                              {t('Application', '应用程序')}
                            </th>
                            <th className='px-4 py-3 text-left font-semibold text-gray-600 uppercase'>
                              {t('Reads', '读取')}
                            </th>
                            <th className='px-4 py-3 text-left font-semibold text-gray-600 uppercase'>
                              {t('Writes', '写入')}
                            </th>
                            <th className='px-4 py-3 text-left font-semibold text-gray-600 uppercase'>
                              {t('Users', '用户')}
                            </th>
                          </tr>
                        </thead>
                        <tbody className='divide-y divide-gray-200'>
                          {[
                            {
                              app: 'Workshop App',
                              reads: 523,
                              writes: 234,
                              users: 18
                            },
                            {
                              app: 'Object Explorer',
                              reads: 456,
                              writes: 0,
                              users: 12
                            },
                            {
                              app: 'Analytics Dashboard',
                              reads: 255,
                              writes: 333,
                              users: 12
                            }
                          ].map((row, idx) => (
                            <tr
                              key={idx}
                              className={
                                idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                              }
                            >
                              <td className='px-4 py-3 font-medium text-gray-900'>
                                {row.app}
                              </td>
                              <td className='px-4 py-3 text-gray-700'>
                                {row.reads.toLocaleString()}
                              </td>
                              <td className='px-4 py-3 text-gray-700'>
                                {row.writes.toLocaleString()}
                              </td>
                              <td className='px-4 py-3 text-gray-700'>
                                {row.users}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </section>
            ) : activeDetailNav === 'datasources' ? (
              /* Datasources 视图 */
              <section className='space-y-6'>
                {/* Backing datasource */}
                <div className='app-card p-6'>
                  <header className='mb-3 flex items-center justify-between border-b border-slate-200 pb-2'>
                    <div className='flex items-center gap-2'>
                      <div className='flex h-5 w-5 items-center justify-center rounded bg-slate-100'>
                        <ServerIcon className='h-3.5 w-3.5 text-slate-600' />
                      </div>
                      <div>
                        <p className='text-xs font-semibold text-slate-900'>
                          {t('Source datasource', '来源数据源')}
                        </p>
                        <p className='text-[11px] text-slate-500'>
                          {t(
                            'Configure the source datasource for this object type. The datasource is required, but can be changed.',
                            '配置此对象类型的来源数据源。数据源是必需的，但可以更改。'
                          )}
                        </p>
                      </div>
                    </div>
                  </header>

                  <div className='space-y-3'>
                    <div className='flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2'>
                      <div className='flex items-center gap-3'>
                        <div className='flex h-8 w-8 items-center justify-center rounded bg-slate-100'>
                          <ServerIcon className='h-4 w-4 text-slate-600' />
                        </div>
                        <div className='min-w-0'>
                          <p className='truncate text-xs font-semibold text-slate-900'>
                            MySQL Connection
                          </p>
                          <p className='truncate text-[11px] text-slate-500'>
                            mysql://production-db.example.com:3306/ontology_db
                          </p>
                        </div>
                      </div>
                      <div className='flex items-center gap-2'>
                        <button className='rounded border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50'>
                          {t('Replace', '替换')}
                        </button>
                      </div>
                    </div>

                    <div className='flex items-center gap-3'>
                      <button
                        onClick={() =>
                          window.open(
                            'https://www.palantir.com/docs/foundry/object-permissioning/multi-datasource-objects',
                            '_blank'
                          )
                        }
                        className='text-brand hover:text-brand/80 flex items-center gap-1 text-xs font-medium'
                      >
                        {t(
                          '+ Add new source datasource',
                          '+ 添加新的来源数据源'
                        )}
                        <ArrowTopRightOnSquareIcon className='h-3 w-3' />
                      </button>
                      <span className='text-xs font-medium text-red-600'>
                        {t('(Not implemented in Phase 1)', '（第一期不实现）')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Index Storage V1 - Simplified */}
                <div className='app-card space-y-4 p-6'>
                  <header className='flex items-start justify-between border-b border-slate-200 pb-2'>
                    <div>
                      <p className='text-xs font-semibold text-slate-900'>
                        {t('Index Storage', '索引存储')}
                      </p>
                      <p className='mt-1 text-[11px] text-slate-500'>
                        {t(
                          'Index Storage is the backend service that indexes and serves searchable object data.',
                          '索引存储是后端服务，用于索引和提供可搜索的对象数据。'
                        )}
                      </p>
                    </div>
                  </header>

                  {/* Simple pipeline visualization */}
                  <div className='flex items-center justify-center py-6'>
                    <div className='flex items-center gap-4'>
                      {/* Source Datasource */}
                      <div className='flex flex-col items-center gap-2'>
                        <div className='flex h-12 w-12 items-center justify-center rounded-lg border-2 border-blue-500 bg-blue-50'>
                          <ServerIcon className='h-6 w-6 text-blue-600' />
                        </div>
                        <span className='text-xs font-medium text-slate-700'>
                          {t('Source', '数据源')}
                        </span>
                      </div>

                      {/* Arrow */}
                      <div className='flex items-center'>
                        <div className='h-0.5 w-32 bg-slate-300'></div>
                        <ArrowRightIcon className='-ml-2 h-5 w-5 text-slate-400' />
                      </div>

                      {/* Index Storage */}
                      <div className='flex flex-col items-center gap-2'>
                        <div className='flex h-12 w-12 items-center justify-center rounded-lg border-2 border-emerald-500 bg-emerald-50'>
                          <CubeIcon className='h-6 w-6 text-emerald-600' />
                        </div>
                        <span className='text-xs font-medium text-slate-700'>
                          {t('Index Storage', '索引存储')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Phase 1 Not Implemented Section */}
                <div className='space-y-4 rounded-lg border-2 border-red-300 bg-red-50/50 p-6'>
                  <div className='flex items-center justify-between'>
                    <h3 className='text-sm font-bold text-red-700'>
                      {t('Phase 1 - Not Implemented', '第一期不实现')}
                    </h3>
                    <span className='rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white'>
                      V2
                    </span>
                  </div>

                  {/* Index Storage V2 + Live pipeline */}
                  <div className='app-card space-y-4 border-red-200 bg-white p-6'>
                    <header className='flex items-start justify-between border-b border-red-200 pb-2'>
                      <div>
                        <p className='text-xs font-semibold text-red-700'>
                          {t('Index Storage (Advanced)', '索引存储（高级版）')}
                        </p>
                        <p className='mt-1 text-[11px] text-red-600'>
                          {t(
                            'Index Storage is the backend service that indexes and serves searchable object data.',
                            '索引存储是后端服务，用于索引和提供可搜索的对象数据。'
                          )}
                        </p>
                      </div>
                      <button className='flex h-7 w-7 items-center justify-center rounded border border-red-200 bg-white text-red-500 hover:bg-red-50'>
                        <ChevronDownIcon className='h-4 w-4' />
                      </button>
                    </header>

                    <div className='space-y-3 text-xs'>
                      <div>
                        <div className='flex items-center gap-2'>
                          <p className='text-[11px] font-semibold tracking-wide text-red-600 uppercase'>
                            {t('Incremental Sync Pipeline', '增量同步管道')}
                          </p>
                          <button
                            className='group relative flex h-4 w-4 items-center justify-center'
                            title={t('View details', '查看详情')}
                          >
                            <InformationCircleIcon className='h-4 w-4 text-red-400 hover:text-red-600' />
                            <div className='invisible absolute top-5 left-0 z-50 w-[480px] rounded-lg border border-slate-200 bg-white p-4 shadow-lg group-hover:visible'>
                              <div className='space-y-3'>
                                <div>
                                  <p className='mb-1 text-xs font-semibold text-slate-900'>
                                    {t('Logic', '逻辑')}
                                  </p>
                                  <p className='text-[11px] leading-relaxed text-slate-600'>
                                    {t(
                                      'The system continuously monitors changes in each source datasource, calculates and outputs changelogs (additions, updates, deletions, etc.); merges changes from multiple datasources with user edits based on object primary keys, applying conflict resolution rules to determine final values; generates indexable data readable by object storage based on merged results; loads the index into object storage service for query and preview, then repeats periodically or on trigger conditions to continuously sync data changes.',
                                      '系统持续监听每个来源数据源的变化，先计算并产出变更日志（新增、更新、删除等）；将多个数据源的变更与用户编辑按对象主键进行合并，并按冲突规则确定最终值；基于合并后的结果生成对象存储可读取的索引数据；将索引加载到对象存储服务并对外提供查询与预览，随后按周期或触发条件重复执行以持续追平数据变化。'
                                    )}
                                  </p>
                                </div>
                                <div className='border-t border-slate-200 pt-3'>
                                  <p className='mb-2 text-xs font-semibold text-slate-900'>
                                    {t('Trigger Conditions', '触发条件')}
                                  </p>
                                  <ul className='space-y-1.5 text-[11px] text-slate-600'>
                                    <li className='flex items-start gap-2'>
                                      <span className='mt-0.5 text-slate-400'>
                                        •
                                      </span>
                                      <span>
                                        {t(
                                          'Data source changes: New data added, updated or deleted in source datasources',
                                          '数据源变更：来源数据源中有新数据添加、更新或删除'
                                        )}
                                      </span>
                                    </li>
                                    <li className='flex items-start gap-2'>
                                      <span className='mt-0.5 text-slate-400'>
                                        •
                                      </span>
                                      <span>
                                        {t(
                                          'User edits: End users make edits to objects through applications',
                                          '用户编辑：终端用户通过应用程序对对象进行编辑'
                                        )}
                                      </span>
                                    </li>
                                    <li className='flex items-start gap-2'>
                                      <span className='mt-0.5 text-slate-400'>
                                        •
                                      </span>
                                      <span>
                                        {t(
                                          'Scheduled sync: Periodic execution based on configured time intervals',
                                          '定时同步：按配置的时间间隔周期性执行'
                                        )}
                                      </span>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </button>
                        </div>
                        <p className='mt-1 text-[11px] text-red-600'>
                          {t(
                            'Continuously captures the latest changes from source datasources and incrementally writes to object storage, keeping object data real-time available.',
                            '持续捕获来源数据源的最新变更并增量写入对象存储，让对象数据保持实时可用。'
                          )}
                        </p>
                      </div>
                      <PipelineVisualization variant='live' />
                    </div>

                    <div className='space-y-3 text-xs'>
                      <div>
                        <div className='flex items-center gap-2'>
                          <p className='text-[11px] font-semibold tracking-wide text-red-600 uppercase'>
                            {t('Full Rebuild Pipeline', '全量重建同步管道')}
                          </p>
                          <button
                            className='group relative flex h-4 w-4 items-center justify-center'
                            title={t('View details', '查看详情')}
                          >
                            <InformationCircleIcon className='h-4 w-4 text-red-400 hover:text-red-600' />
                            <div className='invisible absolute top-5 left-0 z-50 w-[480px] rounded-lg border border-slate-200 bg-white p-4 shadow-lg group-hover:visible'>
                              <div className='space-y-3'>
                                <div>
                                  <p className='mb-1 text-xs font-semibold text-slate-900'>
                                    {t('Logic', '逻辑')}
                                  </p>
                                  <p className='text-[11px] leading-relaxed text-slate-600'>
                                    {t(
                                      "Triggered when object type definition changes (e.g., adding/modifying properties, type mapping adjustments, datasource switches) require 'recalculation based on new definition'; the system starts a rebuild task in the background, reads current full data from all source datasources and calculates corresponding changelogs; merges full rebuild results with user edits based on primary keys, handling edit data retention and migration according to conflict resolution rules; regenerates full index based on latest object type definition and completes loading and validation; after validation passes, switches the new index to the serving version, minimizing user impact during the switch.",
                                      '当检测到对象类型定义变化（例如新增/修改属性、类型映射调整、数据源切换等）需要「按新定义重算」时触发；系统在后台启动重建任务，读取各来源数据源的当前全量数据并计算对应的变更日志；将全量重建结果与用户编辑按主键合并，并按冲突规则处理编辑数据的保留与迁移；基于最新对象类型定义重新生成全量索引并完成加载与校验；校验通过后将新索引切换为对外服务版本，尽量做到切换过程对用户无感知。'
                                    )}
                                  </p>
                                </div>
                                <div className='border-t border-slate-200 pt-3'>
                                  <p className='mb-2 text-xs font-semibold text-slate-900'>
                                    {t('Trigger Conditions', '触发条件')}
                                  </p>
                                  <div className='overflow-x-auto'>
                                    <table className='w-full text-[11px]'>
                                      <thead>
                                        <tr className='border-b border-slate-200'>
                                          <th className='py-1 pr-3 text-left font-semibold whitespace-nowrap text-slate-700'>
                                            {t('Trigger Condition', '触发条件')}
                                          </th>
                                          <th className='py-1 text-left font-semibold text-slate-700'>
                                            {t('Description', '说明')}
                                          </th>
                                        </tr>
                                      </thead>
                                      <tbody className='text-slate-600'>
                                        <tr className='border-b border-slate-100'>
                                          <td className='py-1.5 pr-3 whitespace-nowrap'>
                                            {t(
                                              'Add Property Type',
                                              '添加属性类型'
                                            )}
                                          </td>
                                          <td className='py-1.5'>
                                            {t(
                                              'Add new property to Object Type',
                                              '在Object Type上新增属性'
                                            )}
                                          </td>
                                        </tr>
                                        <tr className='border-b border-slate-100'>
                                          <td className='py-1.5 pr-3 whitespace-nowrap'>
                                            {t(
                                              'Modify Property Type',
                                              '修改属性类型'
                                            )}
                                          </td>
                                          <td className='py-1.5'>
                                            {t(
                                              'Change data type or configuration of existing property',
                                              '改变现有属性的数据类型或配置'
                                            )}
                                          </td>
                                        </tr>
                                        <tr>
                                          <td className='py-1.5 pr-3 whitespace-nowrap'>
                                            {t(
                                              'Replace Datasource',
                                              '替换数据源'
                                            )}
                                          </td>
                                          <td className='py-1.5'>
                                            {t(
                                              "Switch Object Type's source datasource to another datasource",
                                              '将Object Type的来源数据源更换为其他数据源'
                                            )}
                                          </td>
                                        </tr>
                                      </tbody>
                                    </table>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </button>
                        </div>
                        <p className='mt-1 text-[11px] text-red-600'>
                          {t(
                            'When object type definition or datasource structure changes, rebuilds full index in the background based on latest definition and smoothly replaces the online version.',
                            '当对象类型定义或数据源结构发生变化时，按最新定义在后台重建全量索引并平滑替换线上版本。'
                          )}
                        </p>
                      </div>
                      <PipelineVisualization variant='replacement' />
                    </div>
                  </div>

                  {/* Edits - Not in phase 1 */}
                  <div className='app-card border-red-200 bg-white p-6'>
                    <header className='mb-3 flex items-center justify-between border-b border-red-200 pb-2'>
                      <p className='text-xs font-semibold text-red-700'>
                        {t('Edits', '编辑')}
                      </p>
                      <span className='text-[11px] font-semibold text-red-600'>
                        {t('Not in phase 1', '第一期不实现')}
                      </span>
                    </header>
                    <div className='space-y-3 text-xs text-red-700'>
                      <div className='flex items-center justify-between rounded-lg border border-red-200 bg-white/70 px-3 py-2'>
                        <div>
                          <p className='font-medium text-red-700'>
                            {t('Allow edits', '允许编辑')}
                          </p>
                          <p className='text-[11px] text-red-500'>
                            {t(
                              'Allow end users or applications to make edits to objects of this type.',
                              '允许最终用户或应用程序编辑此类型的对象。'
                            )}
                            <span className='ml-2 text-[11px] text-red-500'>
                              {t(
                                'Phase 1 defaults to enabled; cannot be turned off.',
                                '第一期默认允许编辑，不支持关闭'
                              )}
                            </span>
                          </p>
                        </div>
                        <button className='relative inline-flex h-5 w-9 cursor-not-allowed items-center rounded-full bg-red-300'>
                          <span className='inline-block h-4 w-4 translate-x-4 rounded-full bg-white shadow' />
                        </button>
                      </div>
                      <div className='rounded-lg border border-red-200 bg-white/70 px-3 py-2'>
                        <p className='font-medium text-red-700'>
                          {t('Track user edit history', '跟踪用户编辑历史')}
                        </p>
                        <p className='mt-1 text-[11px] text-red-500'>
                          {t(
                            'Logs user edits to objects of this type and displays those logs in Edit History widgets.',
                            '记录用户对此类型对象的编辑，并在编辑历史组件中显示这些日志。'
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Health monitoring - Not in phase 1 */}
                  <div className='app-card border-red-200 bg-white p-6'>
                    <div className='rounded-lg border border-red-200 bg-white px-4 py-3'>
                      <div className='flex items-center justify-between text-xs font-semibold text-red-700'>
                        <span>{t('Health monitoring', '健康监控')}</span>
                        <span className='text-[11px] font-semibold text-red-600'>
                          {t('Not in phase 1', '第一期不实现')}
                        </span>
                      </div>
                      <div className='mt-3 space-y-2 text-xs'>
                        <p className='text-[10px] font-semibold tracking-wide text-red-400 uppercase'>
                          {t('Object type', '对象类型')}
                        </p>
                        <div className='flex items-center gap-2 text-xs font-medium text-red-700'>
                          <span className='flex h-4 w-4 items-center justify-center rounded bg-red-100 text-red-600'>
                            <ObjectTypeIcon
                              icon={objectType.icon}
                              className='h-3 w-3'
                            />
                          </span>
                          <span>{objectType.name}</span>
                        </div>
                        <button className='mt-3 inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-md bg-red-300 px-3 py-2 text-xs font-semibold text-white shadow-sm'>
                          {t(
                            'Monitor the health of this object type',
                            '监控此对象类型的健康状况'
                          )}
                          <ArrowTopRightOnSquareIcon className='h-3.5 w-3.5' />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            ) : activeDetailNav === 'object-views' ? (
              /* Object views 视图 */
              <section className='space-y-4'>
                <Card className='overflow-hidden'>
                  <CardHeader className='pb-4'>
                    <div className='flex items-start justify-between gap-4'>
                      <div className='flex items-start gap-3'>
                        <div className='bg-muted mt-0.5 flex h-8 w-8 items-center justify-center rounded-md'>
                          <EyeIcon className='text-muted-foreground h-4 w-4' />
                        </div>
                        <div>
                          <CardTitle className='text-sm'>
                            {t('Object view', '对象视图')}
                          </CardTitle>
                          <CardDescription className='mt-1 text-xs'>
                            {t(
                              'Object view is generated by Kaiwu AI',
                              '对象视图由开悟 AI 生成'
                            )}
                          </CardDescription>
                        </div>
                      </div>

                      <div className='flex items-center gap-2'>
                        <Badge variant='secondary' className='text-[11px]'>
                          {t('Kaiwu', '开悟')}
                        </Badge>
                        <Badge variant='outline' className='text-[11px]'>
                          {t('Placeholder', '占位')}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className='space-y-4'>
                    <div className='border-border bg-muted/20 overflow-hidden rounded-lg border'>
                      <div className='border-border bg-background text-muted-foreground flex items-center justify-between border-b px-3 py-2 text-[11px]'>
                        <span>
                          {t(
                            'Rendered from generated data provided by Kaiwu.',
                            '基于开物提供的生成数据展示和渲染'
                          )}
                        </span>
                        <span className='font-mono'>
                          {t('kaiwu.objectView', 'kaiwu.objectView')}
                        </span>
                      </div>
                      <Image
                        src='https://ui.shadcn.com/examples/dashboard-light.png'
                        alt={t(
                          'Visualization placeholder image',
                          '可视化占位图'
                        )}
                        width={1600}
                        height={900}
                        className='block h-auto w-full'
                      />
                    </div>

                    <div className='border-border bg-background overflow-hidden rounded-lg border'>
                      <div className='border-border flex items-center justify-between border-b px-3 py-2'>
                        <p className='text-foreground text-xs font-semibold'>
                          {t('Sample data table', '示例数据表')}
                        </p>
                        <p className='text-muted-foreground text-[11px]'>
                          {t('No logic yet (placeholder)', '暂无逻辑（占位）')}
                        </p>
                      </div>

                      {propertyColumns.length === 0 ? (
                        <div className='text-muted-foreground p-4 text-xs'>
                          {t('No sample data available', '暂无示例数据')}
                        </div>
                      ) : (
                        <Table>
                          <TableHeader>
                            <TableRow>
                              {propertyColumns.slice(0, 4).map((col) => (
                                <TableHead
                                  key={col}
                                  className='h-10 px-3 text-[11px]'
                                >
                                  {col}
                                </TableHead>
                              ))}
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {objectType.previewData
                              .slice(0, 6)
                              .map((row, idx) => (
                                <TableRow key={idx}>
                                  {propertyColumns.slice(0, 4).map((col) => {
                                    const value = row[col];

                                    return (
                                      <TableCell
                                        key={col}
                                        className='px-3 py-2 text-xs'
                                      >
                                        {value === null ||
                                        value === undefined ||
                                        value === '' ? (
                                          <span className='text-muted-foreground'>
                                            —
                                          </span>
                                        ) : (
                                          <span className='text-foreground'>
                                            {String(value)}
                                          </span>
                                        )}
                                      </TableCell>
                                    );
                                  })}
                                </TableRow>
                              ))}
                          </TableBody>
                        </Table>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </section>
            ) : (
              <>
                {/* Overview 主卡片 - 3-section dashboard layout */}
                {activeDetailNav !== 'properties' && (
                  <div className='flex flex-col space-y-6'>
                    {/* Basic Information Cards */}
                    <div className='grid grid-cols-1 gap-4 lg:grid-cols-[1fr,280px] lg:items-stretch'>
                      {/* Phase 1 */}
                      <div className='rounded-lg border border-gray-200 bg-white p-4'>
                        <div className='grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 sm:gap-x-10'>
                          <div>
                            <span className='text-gray-500'>
                              {t('Object type name', '对象类型名称')}
                            </span>
                            <span className='mx-2'>:</span>
                            <span className='text-gray-900'>
                              {objectType.name}
                            </span>
                          </div>

                          <div>
                            <span className='text-gray-500'>
                              {t('Object count', '对象数量')}
                            </span>
                            <span className='mx-2'>:</span>
                            <span className='text-gray-900'>
                              {objectType.objectCount.toLocaleString()}
                            </span>
                          </div>

                          <div className='min-w-0'>
                            <span className='text-gray-500'>
                              {t('Ontology', '本体')}
                            </span>
                            <span className='mx-2'>:</span>
                            <span className='truncate text-gray-900'>
                              {objectType.ontology}
                            </span>
                          </div>

                          <div>
                            <span className='text-gray-500'>
                              {t('API name', 'API 名称')}
                            </span>
                            <span className='mx-2'>:</span>
                            <span className='font-mono text-gray-900'>
                              {objectType.apiName}
                            </span>
                          </div>

                          <div className='flex min-w-0 items-center gap-2'>
                            <span className='text-gray-500'>
                              {t('RID', 'RID')}
                            </span>
                            <span className='text-gray-400'>:</span>
                            <div className='flex min-w-0 flex-1 items-center gap-1'>
                              <span
                                className='max-w-[220px] min-w-0 flex-1 truncate font-mono text-gray-900'
                                title={rid}
                              >
                                {rid}
                              </span>
                              <button
                                type='button'
                                onClick={handleCopyRid}
                                className='rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600'
                                title={t('Copy RID', '复制 RID')}
                                aria-label={t('Copy RID', '复制 RID')}
                              >
                                <DocumentDuplicateIcon className='h-4 w-4' />
                              </button>
                              {isRidCopied ? (
                                <span className='text-[11px] text-gray-500'>
                                  {t('Copied', '已复制')}
                                </span>
                              ) : null}
                            </div>
                          </div>

                          <div>
                            <span className='text-gray-500'>
                              {t('Created', '创建时间')}
                            </span>
                            <span className='mx-2'>:</span>
                            <span className='text-gray-900'>
                              {createdAtDisplay}
                            </span>
                          </div>

                          <div>
                            <span className='text-gray-500'>
                              {t('Last modified', '最后修改')}
                            </span>
                            <span className='mx-2'>:</span>
                            <span className='text-gray-900'>
                              {lastModifiedDisplay}
                            </span>
                          </div>

                          <div>
                            <span className='text-gray-500'>
                              {t('Data updated', '数据更新')}
                            </span>
                            <span className='mx-2'>:</span>
                            <span className='text-gray-900'>
                              {dataUpdatedDisplay}
                            </span>
                          </div>

                          <div>
                            <span className='text-gray-500'>
                              {t('Notes', '备注')}
                            </span>
                            <span className='mx-2'>:</span>
                            <button className='text-blue-600 hover:text-blue-700'>
                              {t('Add notes...', '添加备注...')}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Not in phase 1 */}
                      <div className='h-full rounded-lg border border-red-200 bg-red-50 p-4'>
                        <p className='text-xs font-semibold text-red-700'>
                          {t('Not in phase 1', '第一期不实现')}
                        </p>

                        <div className='mt-3 space-y-3 text-sm'>
                          <div>
                            <span className='text-red-700'>
                              {t('Visibility', '可见性')}
                            </span>
                            <span className='mx-2 text-red-300'>:</span>
                            <span className='text-gray-900'>
                              {objectType.visibility === 'Normal'
                                ? t('Normal', '正常')
                                : t('Hidden', '隐藏')}
                            </span>
                          </div>

                          <div className='flex items-center gap-2'>
                            <span className='text-red-700'>
                              {t('Status', '状态')}
                            </span>
                            <span className='text-red-300'>:</span>
                            {isEditingLifecycleStage ? (
                              <div className='relative'>
                                <select
                                  value={lifecycleStage}
                                  onChange={(e) => {
                                    setLifecycleStage(
                                      e.target.value as LifecycleStage
                                    );
                                    setIsEditingLifecycleStage(false);
                                  }}
                                  onBlur={() =>
                                    setIsEditingLifecycleStage(false)
                                  }
                                  className='h-6 w-24 appearance-none rounded border border-red-300 bg-white px-2 pr-6 text-[11px] text-gray-900 outline-none'
                                >
                                  <option value='development'>
                                    {t('Development', '开发')}
                                  </option>
                                  <option value='production'>
                                    {t('Production', '生产')}
                                  </option>
                                </select>
                                <div className='pointer-events-none absolute inset-y-0 right-1.5 flex items-center'>
                                  <ChevronDownIcon className='h-3.5 w-3.5 text-red-300' />
                                </div>
                              </div>
                            ) : (
                              <div className='flex items-center gap-1'>
                                <span className='text-xs font-medium text-gray-900'>
                                  {lifecycleStage === 'production'
                                    ? t('Production', '生产')
                                    : t('Development', '开发')}
                                </span>
                                <button
                                  type='button'
                                  className='rounded p-1 text-red-400 hover:bg-red-100 hover:text-red-600'
                                  onClick={() =>
                                    setIsEditingLifecycleStage(true)
                                  }
                                  aria-label={t('Edit status', '编辑状态')}
                                >
                                  <PencilSquareIcon className='h-4 w-4' />
                                </button>
                              </div>
                            )}
                          </div>

                          <div className='flex items-center gap-2'>
                            <span className='text-red-700'>
                              {t('Edits', '编辑')}
                            </span>
                            <span className='text-red-300'>:</span>
                            <span className='inline-flex items-center rounded bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700'>
                              {effectiveEdits === 'Enabled'
                                ? t('Enabled', '启用')
                                : t('Disabled', '禁用')}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Middle Section: Properties & Action Types Grid */}
                    <div className='mb-6 grid grid-cols-2 gap-6'>
                      {/* Properties Card */}
                      <div className='flex h-[450px] flex-col rounded-lg border border-gray-200 bg-white p-6 shadow-sm'>
                        <div className='mb-4 flex flex-shrink-0 items-center justify-between'>
                          <div className='flex items-center gap-2'>
                            <h2 className='text-sm font-semibold text-gray-900'>
                              {t('Properties', '属性')}
                            </h2>
                            <span className='inline-flex items-center rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600'>
                              {properties.length}
                            </span>
                          </div>
                          <button
                            onClick={() => setIsPropertyModalOpen(true)}
                            className='text-sm font-medium text-blue-600 hover:text-blue-700'
                          >
                            {t('New', '新建')}
                          </button>
                        </div>
                        <div className='scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 flex-1 overflow-x-hidden overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-track]:bg-gray-100'>
                          {(() => {
                            // Separate properties into key/title properties and regular properties
                            const keyProperties = overviewProperties.filter(
                              (prop) => prop.isPrimaryKey || prop.isTitle
                            );
                            const regularProperties = overviewProperties.filter(
                              (prop) => !prop.isPrimaryKey && !prop.isTitle
                            );

                            // Table header
                            const renderTableHeader = () => (
                              <div className='sticky top-0 z-10 -mx-2 flex items-center gap-3 border-b border-gray-200 bg-white px-2 py-2'>
                                <div className='w-5 flex-shrink-0'></div>
                                <div className='grid min-w-0 flex-1 grid-cols-[1fr,auto,auto] items-center gap-3'>
                                  <div className='min-w-0'>
                                    <span className='text-xs font-semibold text-gray-600 uppercase'>
                                      {t('Property', '属性')}
                                    </span>
                                  </div>
                                  <div className='min-w-0'>
                                    <span className='text-xs font-semibold text-gray-600 uppercase'>
                                      {t('API name', 'API 名称')}
                                    </span>
                                  </div>
                                  <div className='w-6 flex-shrink-0'></div>
                                </div>
                              </div>
                            );

                            // Render icon based on property type - light gray square with icon/text inside
                            const renderIcon = (prop: Property) => {
                              // Light gray square background
                              const baseClasses =
                                'h-5 w-5 flex items-center justify-center rounded bg-gray-100 flex-shrink-0';

                              // Special handling for Embedding (bidirectional arrow)
                              if (prop.name.toLowerCase() === 'embedding') {
                                return (
                                  <div className={`${baseClasses}`}>
                                    <svg
                                      className='h-3 w-3 text-gray-500'
                                      fill='none'
                                      stroke='currentColor'
                                      viewBox='0 0 24 24'
                                    >
                                      <path
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                        strokeWidth={2}
                                        d='M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4'
                                      />
                                    </svg>
                                  </div>
                                );
                              }

                              if (
                                prop.type === 'Integer' ||
                                prop.type === 'Long'
                              ) {
                                return (
                                  <div
                                    className={`${baseClasses} text-[10px] font-medium text-gray-600`}
                                  >
                                    123
                                  </div>
                                );
                              }
                              if (prop.type === 'String') {
                                return (
                                  <div
                                    className={`${baseClasses} text-[10px] font-medium text-gray-600`}
                                  >
                                    &quot;&quot;
                                  </div>
                                );
                              }
                              if (
                                prop.type === 'Date' ||
                                prop.type === 'Timestamp'
                              ) {
                                return (
                                  <div className={`${baseClasses}`}>
                                    <ClockIcon className='h-3 w-3 text-gray-500' />
                                  </div>
                                );
                              }
                              if (
                                prop.type === 'Double' ||
                                prop.type === 'Float'
                              ) {
                                return (
                                  <div
                                    className={`${baseClasses} text-[10px] font-medium text-gray-600`}
                                  >
                                    #
                                  </div>
                                );
                              }
                              if (prop.type === 'Media reference') {
                                return (
                                  <div className={`${baseClasses}`}>
                                    <svg
                                      className='h-3 w-3 text-gray-500'
                                      fill='none'
                                      stroke='currentColor'
                                      viewBox='0 0 24 24'
                                    >
                                      <path
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                        strokeWidth={2}
                                        d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'
                                      />
                                    </svg>
                                  </div>
                                );
                              }
                              // Default: text icon with quotes
                              return (
                                <div
                                  className={`${baseClasses} text-[10px] font-medium text-gray-600`}
                                >
                                  &quot;&quot;
                                </div>
                              );
                            };

                            const handleCopyApiName = (
                              e: React.MouseEvent,
                              apiName: string
                            ) => {
                              e.stopPropagation();
                              navigator.clipboard.writeText(apiName);
                              setCopiedApiName(apiName);
                              setTimeout(() => setCopiedApiName(null), 2000);
                            };

                            const renderPropertyItem = (
                              prop: Property & { apiName: string }
                            ) => (
                              <button
                                key={prop.id}
                                type='button'
                                onClick={() => {
                                  setSelectedPropertyId(prop.id);
                                  router.push(
                                    `/app/ontology-manager/object-types/${objectTypeId}?tab=properties`
                                  );
                                }}
                                className='-mx-2 flex w-full items-center gap-3 rounded px-2 py-3 text-left hover:bg-gray-50'
                              >
                                {renderIcon(prop)}
                                <div className='grid min-w-0 flex-1 grid-cols-[1fr,auto,auto] items-center gap-3'>
                                  <div className='min-w-0'>
                                    <div className='flex items-center gap-1'>
                                      <span className='min-w-0 truncate text-sm text-gray-900'>
                                        {prop.name}
                                      </span>
                                      {prop.isPrimaryKey ? (
                                        <KeyIcon className='h-4 w-4 flex-shrink-0 text-purple-600' />
                                      ) : null}
                                      {prop.isTitle ? (
                                        <TagIcon className='h-4 w-4 flex-shrink-0 text-green-600' />
                                      ) : null}
                                    </div>
                                  </div>
                                  <div className='min-w-0'>
                                    <span className='truncate font-mono text-xs text-gray-600'>
                                      {prop.apiName}
                                    </span>
                                  </div>
                                  <button
                                    type='button'
                                    onClick={(e) =>
                                      handleCopyApiName(e, prop.apiName)
                                    }
                                    className='flex-shrink-0 rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600'
                                    title={t('Copy API name', '复制 API 名称')}
                                    aria-label={t(
                                      'Copy API name',
                                      '复制 API 名称'
                                    )}
                                  >
                                    {copiedApiName === prop.apiName ? (
                                      <CheckCircleIcon className='h-4 w-4 text-green-600' />
                                    ) : (
                                      <DocumentDuplicateIcon className='h-4 w-4' />
                                    )}
                                  </button>
                                </div>
                              </button>
                            );

                            return (
                              <div className='space-y-0'>
                                {/* Table Header */}
                                {renderTableHeader()}
                                {/* Key/Title Properties Section */}
                                {keyProperties.length > 0 && (
                                  <>
                                    <div>
                                      {keyProperties.map(renderPropertyItem)}
                                    </div>
                                    {/* Separator */}
                                    {regularProperties.length > 0 && (
                                      <div className='my-2 border-t border-gray-300'></div>
                                    )}
                                  </>
                                )}
                                {/* Regular Properties Section */}
                                {regularProperties.length > 0 && (
                                  <div className='divide-y divide-gray-200'>
                                    {regularProperties.map(renderPropertyItem)}
                                  </div>
                                )}
                              </div>
                            );
                          })()}
                        </div>
                      </div>

                      {/* Action Types Card */}
                      <div className='flex h-[450px] flex-col rounded-lg border border-gray-200 bg-white p-6 shadow-sm'>
                        <div className='mb-4 flex flex-shrink-0 items-center justify-between'>
                          <div className='flex items-center gap-2'>
                            <h2 className='text-sm font-semibold text-gray-900'>
                              {t('Action types', '动作类型')}
                            </h2>
                            <span className='inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600'>
                              {actionTypes.length}
                            </span>
                          </div>
                          <button
                            onClick={() => setShowCreateActionType(true)}
                            className='text-sm font-medium text-blue-600 hover:text-blue-700'
                          >
                            {t('+ New', '+ 新建')}
                          </button>
                        </div>
                        <div className='scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 flex-1 overflow-x-hidden overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-track]:bg-gray-100'>
                          {actionTypes.length === 0 ? (
                            <div className='flex h-full flex-col items-center justify-center text-center'>
                              <div className='mb-4 rounded-full bg-gray-100 p-6'>
                                <ScaleIcon className='h-12 w-12 text-gray-400' />
                              </div>
                              <p className='text-sm text-gray-600'>
                                {t(
                                  'No action types using this object type',
                                  '没有使用此对象类型的动作类型'
                                )}
                              </p>
                            </div>
                          ) : (
                            <div className='space-y-0 divide-y divide-gray-200'>
                              {actionTypes.map((action) => {
                                const renderActionIcon = () => (
                                  <div className='flex h-5 w-5 flex-shrink-0 items-center justify-center rounded bg-gray-100 ring-1 ring-gray-200 ring-inset'>
                                    <Squares2X2Icon className='h-3.5 w-3.5 text-gray-500' />
                                  </div>
                                );

                                const paramsCountLabel = (count: number) => {
                                  const countZh =
                                    count === 1
                                      ? '一个'
                                      : count === 2
                                        ? '两个'
                                        : count === 3
                                          ? '三个'
                                          : `${count} 个`;

                                  return t(
                                    count === 1
                                      ? '1 parameter'
                                      : `${count} parameters`,
                                    `${countZh}参数`
                                  );
                                };

                                return (
                                  <button
                                    key={action.id}
                                    type='button'
                                    onClick={() =>
                                      router.push(
                                        `/app/ontology-manager/action-types/${action.id}`
                                      )
                                    }
                                    className='group -mx-2 flex w-full items-center gap-3 rounded px-2 py-3 text-left transition-colors first:pt-0 last:pb-0 hover:bg-gray-50'
                                  >
                                    {renderActionIcon()}
                                    <div className='min-w-0 flex-1'>
                                      <div className='flex items-center justify-between gap-2'>
                                        <span className='truncate text-sm font-medium text-gray-900'>
                                          {action.name}
                                        </span>
                                        {typeof action.paramsCount ===
                                          'number' && (
                                          <span className='inline-flex flex-shrink-0 items-center rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600'>
                                            {paramsCountLabel(
                                              action.paramsCount
                                            )}
                                          </span>
                                        )}
                                      </div>
                                      {action.description && (
                                        <p className='mt-0.5 truncate text-xs text-gray-500'>
                                          {action.description}
                                        </p>
                                      )}
                                    </div>
                                    <ArrowRightIcon className='h-4 w-4 flex-shrink-0 text-gray-400 opacity-0 transition-opacity group-hover:opacity-100' />
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Link Types Section */}
                      <div className='col-span-2 mb-6'>
                        {/* Link Types Graph Card */}
                        <div className='rounded-lg border border-gray-200 bg-white p-6 shadow-sm'>
                          <div className='mb-4 flex items-center justify-between'>
                            <div className='flex items-center gap-2'>
                              <h2 className='text-sm font-semibold text-gray-900'>
                                {t('Link types', '链接类型')}
                              </h2>
                            </div>
                            <button
                              onClick={() => setShowCreateLinkType(true)}
                              className='text-sm font-medium text-blue-600 hover:text-blue-700'
                            >
                              {t('+ New', '+ 新建')}
                            </button>
                          </div>
                          <div className='space-y-3'>
                            {linkTypes
                              .filter(
                                (link) =>
                                  link.source === objectType.name ||
                                  link.target === objectType.name ||
                                  link.source.replace(
                                    /\(<username>\)\s*/,
                                    ''
                                  ) === objectType.name ||
                                  link.target.replace(
                                    /\(<username>\)\s*/,
                                    ''
                                  ) === objectType.name
                              )
                              .slice(0, 7)
                              .map((link) => {
                                return (
                                  <button
                                    key={link.id}
                                    onClick={() =>
                                      router.push(
                                        `/app/ontology-manager/link-types/${link.id}`
                                      )
                                    }
                                    className='group flex w-full items-start gap-3 rounded-lg border border-gray-200 p-3 text-left transition-colors hover:border-gray-300 hover:bg-gray-50'
                                  >
                                    <LinkIcon className='mt-0.5 h-5 w-5 flex-shrink-0 text-gray-400' />
                                    <div className='min-w-0 flex-1 space-y-2'>
                                      <div className='flex items-center gap-2'>
                                        <span className='truncate text-sm font-medium text-gray-900'>
                                          {link.name}
                                        </span>
                                      </div>
                                      <div className='flex items-center gap-4 text-xs text-slate-700'>
                                        <LinkTypeObjectBadge
                                          name={link.source}
                                          icon={linkTypeIconMap.get(
                                            link.source
                                          )}
                                        />
                                        <div className='flex w-10 items-center justify-center'>
                                          <RelationshipVisualIcon
                                            type={link.type}
                                          />
                                        </div>
                                        <LinkTypeObjectBadge
                                          name={link.target}
                                          icon={linkTypeIconMap.get(
                                            link.target
                                          )}
                                        />
                                        <div className='mr-6 ml-auto flex items-center gap-2 text-xs text-slate-500'>
                                          <RelationshipVisualIcon
                                            type={link.type}
                                          />
                                          <span>
                                            {getRelationshipLabel(link.type, t)}
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <ArrowRightIcon className='h-4 w-4 flex-shrink-0 text-gray-400 opacity-0 transition-opacity group-hover:opacity-100' />
                                  </button>
                                );
                              })}
                            {linkTypes.filter(
                              (link) =>
                                link.source === objectType.name ||
                                link.target === objectType.name ||
                                link.source.replace(/\(<username>\)\s*/, '') ===
                                  objectType.name ||
                                link.target.replace(/\(<username>\)\s*/, '') ===
                                  objectType.name
                            ).length === 0 && (
                              <div className='py-8 text-center text-sm text-gray-500'>
                                {t('No link types', '无链接类型')}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Section: Sticky Data Preview Panel */}
                    <div className='rounded-lg border border-gray-200 bg-white shadow-sm'>
                      {/* Header Bar */}
                      <div className='border-b border-gray-200 bg-white px-4 py-3'>
                        <div className='flex items-center gap-2'>
                          <div className='flex items-center gap-2'>
                            <ObjectTypeIcon
                              icon={objectType.icon}
                              className='h-5 w-5 text-gray-600'
                            />
                            <h2 className='text-sm font-semibold text-gray-900'>
                              {objectType.name}
                            </h2>
                          </div>
                        </div>
                      </div>

                      {/* Data Table - Navicat style query result table */}
                      {objectType.previewData.length > 0 &&
                      propertyColumns.length > 0 ? (
                        <div className='overflow-x-auto border-t border-gray-300'>
                          <table className='min-w-full border-collapse text-xs'>
                            <thead>
                              <tr className='border-b border-gray-300 bg-white'>
                                {propertyColumns.map((col) => (
                                  <th
                                    key={col}
                                    className='border-r border-gray-300 px-3 py-2 text-left font-medium text-gray-700 last:border-r-0'
                                  >
                                    {col}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {objectType.previewData.map((row, idx) => (
                                <tr
                                  key={idx}
                                  className='border-b border-gray-200 hover:bg-blue-50'
                                >
                                  {propertyColumns.map((col) => (
                                    <td
                                      key={col}
                                      className='border-r border-gray-200 px-3 py-2 text-gray-900 last:border-r-0'
                                    >
                                      {row[col] ?? (
                                        <span className='text-gray-400 italic'>
                                          null
                                        </span>
                                      )}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div className='p-8 text-center text-sm text-gray-500'>
                          {t('No preview data available', '无预览数据')}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Properties 详情页 - Split Pane Layout */}
                {activeDetailNav === 'properties' && (
                  <section
                    className='flex flex-col'
                    style={{ height: 'calc(100vh - 200px)' }}
                  >
                    {/* Split Pane Layout */}
                    <div className='flex min-h-0 flex-1 gap-4 overflow-hidden'>
                      {/* Left Pane: Property List */}
                      <div className='w-2/5 min-w-[500px] flex-shrink-0'>
                        <PropertyList
                          properties={properties}
                          selectedPropertyId={selectedPropertyId}
                          onSelectProperty={setSelectedPropertyId}
                          onCreateProperty={() => {
                            setIsPropertyModalOpen(true);
                          }}
                        />
                      </div>

                      {/* Right Pane: Property Editor */}
                      <div className='min-w-0 flex-1 overflow-hidden'>
                        <PropertyEditor
                          property={selectedProperty || null}
                          onSave={(updatedProperty) => {
                            if (
                              properties.find(
                                (p) => p.id === updatedProperty.id
                              )
                            ) {
                              // Update existing
                              setProperties(
                                properties.map((p) =>
                                  p.id === updatedProperty.id
                                    ? updatedProperty
                                    : p
                                )
                              );
                            } else {
                              // Add new
                              setProperties([...properties, updatedProperty]);
                            }
                            setSelectedPropertyId(updatedProperty.id);
                          }}
                          existingProperties={properties}
                          availableColumns={availableColumns}
                          availableActions={actionTypes}
                        />
                      </div>
                    </div>
                  </section>
                )}
              </>
            )}
            <PropertyFormModal
              open={isPropertyModalOpen}
              mode='create'
              storageVersion='OSv2'
              existingProperties={properties}
              availableColumns={availableColumns}
              onClose={() => setIsPropertyModalOpen(false)}
              onSave={(newProperty) => {
                const propertyWithRid = newProperty.rid
                  ? newProperty
                  : {
                      ...newProperty,
                      rid: buildOntologyRid(
                        'property',
                        `${objectTypeId}:${newProperty.id}`
                      )
                    };
                setProperties((prev) => {
                  const exists = prev.some(
                    (prop) => prop.id === propertyWithRid.id
                  );
                  if (exists) {
                    return prev.map((prop) =>
                      prop.id === propertyWithRid.id ? propertyWithRid : prop
                    );
                  }
                  return [propertyWithRid, ...prev];
                });
                setSelectedPropertyId(propertyWithRid.id);
              }}
            />
            <CreateActionTypeWizard
              open={showCreateActionType}
              onClose={() => setShowCreateActionType(false)}
              onCreate={(row) => {
                setActionTypes((prev) => [
                  { id: row.id, name: row.name, description: '' },
                  ...prev
                ]);
              }}
              fixedObjectType={wizardObjectType}
              lockObjectType
              fixedKind='Object'
              lockKind
            />
            <CreateLinkTypeWizard
              open={showCreateLinkType}
              onClose={() => setShowCreateLinkType(false)}
              onCreate={(row) => {
                setLinkTypes((prev) => [row, ...prev]);
              }}
              fixedObjectType={wizardObjectType}
              fixedObjectTypeSide='left'
              lockFixedObjectType
            />
          </main>
        </div>
      </section>
    </div>
  );
}
