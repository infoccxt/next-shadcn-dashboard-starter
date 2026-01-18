'use client';

import { useState } from 'react';
import {
  BuildingOffice2Icon,
  CheckIcon,
  ChevronDownIcon,
  CircleStackIcon,
  LinkIcon,
  MagnifyingGlassIcon,
  PencilSquareIcon,
  PlusIcon,
  ServerIcon,
  Squares2X2Icon,
  TableCellsIcon,
  UserGroupIcon,
  UserIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle
} from '@/components/ui/drawer';

import { useI18n } from '@/components/shared/i18n-provider';
import type { ObjectType } from '@/features/ontology/types';
import {
  DatasetPickerModal,
  type DatasetPickerResult
} from './DatasetPickerModal';
import { FolderPickerModal } from './FolderPickerModal';

type Step = 1 | 2 | 3;

type Props = {
  onClose: () => void;
  onCreate: (row: ObjectType) => void;
};

type PropertyType =
  | 'string'
  | 'integer'
  | 'short'
  | 'date'
  | 'timestamp'
  | 'boolean'
  | 'byte'
  | 'long'
  | 'float'
  | 'double'
  | 'decimal'
  | 'vector'
  | 'array'
  | 'struct'
  | 'media-reference'
  | 'time-series'
  | 'attachment'
  | 'geopoint'
  | 'geoshape'
  | 'marking'
  | 'cipher';

type PropertyRow = {
  id: string;
  source: string;
  type: PropertyType;
  property: string;
};

const SOURCE_COLUMNS = [
  'id',
  'username',
  'email',
  'first_name',
  'last_name',
  'created_at',
  'updated_at',
  'status',
  'role'
];

const SOURCE_COLUMN_TYPES: Record<string, PropertyType> = {
  id: 'integer',
  username: 'string',
  email: 'string',
  first_name: 'string',
  last_name: 'string',
  created_at: 'timestamp',
  updated_at: 'timestamp',
  status: 'string',
  role: 'string'
};

const DEFAULT_PROPERTIES: PropertyRow[] = [
  { id: 'p1', source: 'id', type: 'integer', property: 'User ID' },
  { id: 'p2', source: 'username', type: 'string', property: 'Username' },
  { id: 'p3', source: 'email', type: 'string', property: 'Email' },
  { id: 'p4', source: 'first_name', type: 'string', property: 'First Name' },
  { id: 'p5', source: 'last_name', type: 'string', property: 'Last Name' },
  { id: 'p6', source: 'created_at', type: 'timestamp', property: 'Created At' },
  { id: 'p7', source: 'updated_at', type: 'timestamp', property: 'Updated At' },
  { id: 'p8', source: 'status', type: 'string', property: 'Status' },
  { id: 'p9', source: 'role', type: 'string', property: 'Role' }
];

const ICON_OPTIONS = [
  { id: 'cube', Icon: Squares2X2Icon },
  { id: 'pencil', Icon: PencilSquareIcon },
  { id: 'user', Icon: UserIcon },
  { id: 'group', Icon: UserGroupIcon },
  { id: 'building', Icon: BuildingOffice2Icon }
];

const ICON_COLORS = [
  'text-primary',
  'text-success',
  'text-warning',
  'text-destructive',
  'text-muted-foreground'
];

const PROPERTY_TYPE_GROUPS = [
  {
    title: '常用类型',
    types: [
      { id: 'string', label: '字符串（String）', hint: '适合标题/主键。' },
      { id: 'integer', label: '整数（Integer）', hint: '适合标题/主键。' },
      {
        id: 'short',
        label: '短整型（Short）',
        hint: '更小的整数；可作标题/主键。'
      }
    ]
  },
  {
    title: '时间类型',
    types: [
      {
        id: 'date',
        label: '日期（Date）',
        hint: '可作标题；主键不建议（时间碰撞）。'
      },
      {
        id: 'timestamp',
        label: '时间戳（Timestamp）',
        hint: '可作标题；主键不建议。'
      }
    ]
  },
  {
    title: '数值类型',
    types: [
      {
        id: 'boolean',
        label: '布尔（Boolean）',
        hint: '主键不建议；仅两种值。'
      },
      {
        id: 'byte',
        label: '字节（Byte）',
        hint: 'Actions 参数建议用 Integer；主键不建议。'
      },
      {
        id: 'long',
        label: '长整型（Long）',
        hint: 'JS 精度问题（>1e15）；主键不建议。'
      }
    ]
  },
  {
    title: '浮点类型',
    types: [
      { id: 'float', label: '浮点（Float）', hint: '可作标题；不可作主键。' },
      {
        id: 'double',
        label: '双精度（Double）',
        hint: '可作标题；不可作主键。'
      },
      {
        id: 'decimal',
        label: '高精度（Decimal）',
        hint: '可作标题；不可作主键。'
      }
    ]
  },
  {
    title: '复杂类型',
    types: [
      { id: 'vector', label: '向量（Vector）', hint: '不可作标题/主键。' },
      {
        id: 'array',
        label: '数组（Array）',
        hint: '数组不可含 null；OSv2 不支持嵌套数组。'
      },
      {
        id: 'struct',
        label: '结构体（Struct）',
        hint: '不支持嵌套；字段不可为数组。'
      }
    ]
  },
  {
    title: '专项类型',
    types: [
      {
        id: 'media-reference',
        label: '媒体引用（Media Reference）',
        hint: '不可作标题/主键。'
      },
      {
        id: 'time-series',
        label: '时序（Time Series）',
        hint: '不可作标题/主键。'
      },
      {
        id: 'attachment',
        label: '附件（Attachment）',
        hint: '不可作标题/主键。'
      },
      {
        id: 'geopoint',
        label: '地理点（Geopoint）',
        hint: '可作标题；不可作主键。'
      },
      {
        id: 'geoshape',
        label: '地理形状（Geoshape）',
        hint: '不可作标题/主键。'
      },
      { id: 'marking', label: '标记（Marking）', hint: '不可作标题/主键。' },
      { id: 'cipher', label: '加密（Cipher）', hint: '可作标题；不可作主键。' }
    ]
  }
] as const;

const AVAILABLE_DATASOURCES: DatasetPickerResult[] = [
  {
    connectionName: '用户中心（生产）',
    sourceType: 'MySQL',
    protocol: 'JDBC',
    jdbcUrl: 'jdbc:mysql://localhost:3306/production_db',
    database: 'production_db',
    table: 'users'
  },
  {
    connectionName: '订单库（生产）',
    sourceType: 'MySQL',
    protocol: 'JDBC',
    jdbcUrl: 'jdbc:mysql://localhost:3306/orders_db',
    database: 'orders_db',
    table: 'orders'
  },
  {
    connectionName: '埋点库（测试）',
    sourceType: 'MySQL',
    protocol: 'JDBC',
    jdbcUrl: 'jdbc:mysql://localhost:3306/staging_analytics',
    database: 'staging_analytics',
    table: 'events'
  }
];

function getJdbcUrlUpToPort(jdbcUrl: string): string {
  const match = jdbcUrl.match(/^(jdbc:\w+:\/\/[^\/]+:\d+)/);
  return match ? match[1] : jdbcUrl;
}

function makeId() {
  return Math.random().toString(36).slice(2);
}

export function CreateObjectTypeWizard({ onClose, onCreate }: Props) {
  const { t } = useI18n();
  const [open, setOpen] = useState(true);
  const [step, setStep] = useState<Step>(1);

  const keyHelpText = t(
    "Primary Key uniquely identifies an object for internal deduplication and linking; Title Key is the display name shown in the UI (e.g., a person's name or product name) to help users recognize the object.",
    '主键 (Primary Key) 是对象的唯一标识符，用于系统内部的数据去重与关联定位；标题键 (Title Key) 则是对象在界面上展示的名称（如姓名、产品名），用于帮助用户快速直观地识别该对象。'
  );

  const [datasourceMode, setDatasourceMode] = useState<'none' | 'existing'>(
    'existing'
  );
  const [selectedDataset, setSelectedDataset] =
    useState<DatasetPickerResult | null>({
      connectionName: '用户中心（生产）',
      sourceType: 'MySQL',
      protocol: 'JDBC',
      jdbcUrl: 'jdbc:mysql://localhost:3306/production_db',
      database: 'production_db',
      table: 'users'
    });
  const [connectionDisplayName, setConnectionDisplayName] = useState(
    selectedDataset?.connectionName ?? ''
  );
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [datasetModalOpen, setDatasetModalOpen] = useState(false);
  const [folderModalOpen, setFolderModalOpen] = useState(false);

  const [objectDisplayName, setObjectDisplayName] = useState('User');
  const [objectPluralDisplayName, setObjectPluralDisplayName] =
    useState('Users');
  const [objectDescription, setObjectDescription] = useState('');
  const [objectGroups] = useState<string[]>([]);
  const [iconPickerOpen, setIconPickerOpen] = useState(false);
  const [selectedIconId, setSelectedIconId] = useState('cube');
  const [selectedIconColor, setSelectedIconColor] = useState('text-primary');

  const [properties, setProperties] =
    useState<PropertyRow[]>(DEFAULT_PROPERTIES);
  const [primaryKeyProperty, setPrimaryKeyProperty] = useState('User ID');
  const [titleProperty, setTitleProperty] = useState('Username');

  const canGoNextFromStep1 =
    (datasourceMode === 'existing' && !!selectedDataset) ||
    (datasourceMode === 'none' && !!selectedLocation);
  const canGoNextFromStep2 = !!objectDisplayName && !!objectPluralDisplayName;
  const canGoNextFromStep3 = !!primaryKeyProperty && !!titleProperty;

  const availablePropertyNames = properties
    .map((p) => p.property.trim())
    .filter((p) => p.length > 0);

  const handleNext = () => {
    if (step === 1 && !canGoNextFromStep1) return;
    if (step === 2 && !canGoNextFromStep2) return;
    if (step === 3 && !canGoNextFromStep3) return;
    setStep((prev) => (prev === 3 ? 3 : ((prev + 1) as Step)));
  };

  const handleBack = () =>
    setStep((prev) => (prev === 1 ? 1 : ((prev - 1) as Step)));

  const buildObjectType = (): ObjectType => {
    const displayName = objectDisplayName.trim() || 'Chunk';
    const slug = displayName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
    const resolvedId = slug || `object-${Date.now()}`;
    const apiName = resolvedId
      .split('-')
      .map((part, idx) =>
        idx === 0 ? part : part.charAt(0).toUpperCase() + part.slice(1)
      )
      .join('');
    const iconMap: Record<string, string> = {
      cube: 'cube',
      pencil: 'tag',
      user: 'person',
      group: 'box',
      building: 'building'
    };
    const now = new Date().toISOString();

    return {
      id: resolvedId,
      name: displayName,
      apiName,
      createdAt: now,
      updatedAt: now,
      createdBy: 'You',
      status: 'Experimental',
      visibility: 'Normal',
      icon: iconMap[selectedIconId] || 'cube',
      description: objectDescription || undefined,
      attributes: properties.map((p) => p.property),
      groupName:
        objectGroups.length > 0
          ? `${objectGroups.length} group${objectGroups.length > 1 ? 's' : ''}`
          : undefined
    };
  };

  const handleFinish = () => {
    onCreate(buildObjectType());
    onClose();
  };

  const SelectedIcon =
    ICON_OPTIONS.find((item) => item.id === selectedIconId)?.Icon ??
    Squares2X2Icon;

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      onClose();
    }
  };

  return (
    <Drawer open={open} onOpenChange={handleOpenChange} direction='right'>
      <DrawerContent className='border-border bg-card data-[vaul-drawer-direction=right]:h-full data-[vaul-drawer-direction=right]:w-full data-[vaul-drawer-direction=right]:max-w-5xl data-[vaul-drawer-direction=right]:sm:max-w-6xl flex flex-col overflow-hidden border-l shadow-2xl'>
        <DrawerHeader className='border-border flex items-center justify-between border-b px-4 py-3'>
          <DrawerTitle className='text-sm font-semibold'>
            {t('Create a new object type', '创建新的对象类型')}
          </DrawerTitle>
          <DrawerClose asChild>
            <button
              type='button'
              className='text-muted-foreground hover:bg-accent hover:text-foreground rounded-md p-2'
            >
              <XMarkIcon className='h-5 w-5' />
            </button>
          </DrawerClose>
        </DrawerHeader>

        <div className='flex min-h-0 flex-1'>
          <aside className='border-border bg-muted w-56 border-r'>
            <ol className='text-sm'>
              {[
                { step: 1, label: t('Datasource', '数据源') },
                { step: 2, label: t('Metadata', '元数据') },
                { step: 3, label: t('Properties', '属性') }
              ].map(({ step: s, label }) => {
                const active = step === s;
                const completed = s < step;
                return (
                  <li
                    key={label}
                    className='border-border border-b last:border-b-0'
                  >
                    <div className='flex items-center gap-3 px-5 py-3'>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full border text-[12px] ${
                          active
                            ? 'border-primary bg-primary text-primary-foreground'
                            : completed
                              ? 'border-input bg-card text-foreground'
                              : 'border-border bg-card text-muted-foreground'
                        }`}
                      >
                        {s}
                      </span>
                      <span
                        className={`text-sm ${
                          active
                            ? 'text-primary font-medium'
                            : completed
                              ? 'text-foreground'
                              : 'text-muted-foreground'
                        }`}
                      >
                        {label}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </aside>

          <main className='bg-card flex min-h-0 flex-1 flex-col overflow-y-auto'>
            {step === 1 && (
              <div className='flex min-h-0 flex-1 flex-col px-8 py-6'>
                <div className='min-h-0 flex-1'>
                  <p className='text-muted-foreground text-xs font-semibold'>
                    {t('STEP 1', '步骤 1')}
                  </p>
                  <h2 className='text-foreground mt-1 text-lg font-semibold'>
                    {t('Object type backing', '对象类型数据源')}
                  </h2>

                  <div className='mt-5'>
                    <p className='text-foreground text-sm font-medium'>
                      {t('Datasource', '数据源')}
                    </p>
                    <div className='mt-3 grid gap-4 md:grid-cols-2'>
                      <button
                        type='button'
                        className={`bg-card relative rounded border px-5 py-4 text-left ${
                          datasourceMode === 'existing'
                            ? 'border-primary ring-brand/30 ring-1'
                            : 'border-border hover:border-input'
                        }`}
                        onClick={() => {
                          setDatasourceMode('existing');
                          setSelectedLocation(null);
                        }}
                      >
                        {datasourceMode === 'existing' && (
                          <span className='text-primary bg-card absolute top-4 right-4 flex h-6 w-6 items-center justify-center rounded-full'>
                            <CheckIcon className='h-5 w-5' />
                          </span>
                        )}
                        <div className='flex items-center gap-3'>
                          <div className='border-border bg-card flex h-9 w-9 items-center justify-center rounded border'>
                            <Squares2X2Icon className='text-muted-foreground h-5 w-5' />
                          </div>
                          <div>
                            <p className='text-foreground text-sm font-medium'>
                              {t('Use existing datasource', '使用现有数据源')}
                            </p>
                            <p className='text-muted-foreground mt-0.5 text-[12px]'>
                              {t(
                                'Select a preexisting Foundry datasource',
                                '选择现有的 Foundry 数据源'
                              )}
                            </p>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>

                  {datasourceMode === 'existing' && (
                    <div className='mt-6'>
                      <p className='text-foreground text-sm font-medium'>
                        {t(
                          'Select a datasource to back this object type',
                          '选择数据源以支持此对象类型'
                        )}
                      </p>

                      <div className='border-border bg-card mt-3 rounded-lg border p-4'>
                        <div className='space-y-4'>
                          <div className='flex items-start gap-3'>
                            <div className='border-border bg-muted mt-6 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border'>
                              <LinkIcon className='text-muted-foreground h-4 w-4' />
                            </div>
                            <div className='min-w-0 flex-1'>
                              <label className='text-muted-foreground mb-1.5 block text-xs font-medium'>
                                {t('Connection name', '数据连接名称')}
                              </label>
                              <div className='flex items-center gap-3'>
                                <div className='relative flex-1'>
                                  <select
                                    value={connectionDisplayName}
                                    onChange={(e) => {
                                      const selected =
                                        AVAILABLE_DATASOURCES.find(
                                          (ds) =>
                                            ds.connectionName === e.target.value
                                        );
                                      if (selected) {
                                        setConnectionDisplayName(
                                          selected.connectionName
                                        );
                                        setSelectedDataset(selected);
                                      }
                                    }}
                                    className='focus:border-primary focus:ring-ring/20 border-input bg-card text-foreground w-full appearance-none rounded-md border px-3 py-2 pr-8 text-sm outline-none focus:ring-1'
                                  >
                                    <option value=''>
                                      {t('Select connection', '选择连接')}
                                    </option>
                                    {AVAILABLE_DATASOURCES.map((ds) => (
                                      <option
                                        key={ds.connectionName}
                                        value={ds.connectionName}
                                      >
                                        {ds.connectionName}
                                      </option>
                                    ))}
                                  </select>
                                  <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
                                    <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                                  </div>
                                </div>
                                <button
                                  type='button'
                                  className='border-input bg-card text-foreground hover:bg-muted mt-6 inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium'
                                  onClick={() => setDatasetModalOpen(true)}
                                >
                                  <MagnifyingGlassIcon className='h-4 w-4' />
                                  {t('Select datasource', '选择数据源')}
                                </button>
                              </div>
                            </div>
                          </div>

                          {selectedDataset ? (
                            <>
                              <div className='flex items-start gap-3'>
                                <div className='border-border bg-muted mt-6 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border'>
                                  <ServerIcon className='text-muted-foreground h-4 w-4' />
                                </div>
                                <div className='min-w-0 flex-1'>
                                  <label className='text-muted-foreground mb-1.5 block text-xs font-medium'>
                                    {t('Connection info', '连接信息')}
                                  </label>
                                  <div className='relative'>
                                    <select
                                      value={selectedDataset.jdbcUrl}
                                      onChange={(e) => {
                                        const selected =
                                          AVAILABLE_DATASOURCES.find(
                                            (ds) =>
                                              ds.jdbcUrl === e.target.value
                                          );
                                        if (selected) {
                                          setSelectedDataset(selected);
                                          setConnectionDisplayName(
                                            selected.connectionName
                                          );
                                        }
                                      }}
                                      className='focus:border-primary focus:ring-ring/20 border-input bg-card text-foreground w-full appearance-none rounded-md border px-3 py-2 pr-8 text-sm outline-none focus:ring-1'
                                    >
                                      {AVAILABLE_DATASOURCES.map((ds) => {
                                        const urlUpToPort = getJdbcUrlUpToPort(
                                          ds.jdbcUrl
                                        );
                                        return (
                                          <option
                                            key={ds.jdbcUrl}
                                            value={ds.jdbcUrl}
                                          >
                                            {ds.protocol} · {urlUpToPort}
                                          </option>
                                        );
                                      })}
                                    </select>
                                    <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
                                      <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className='grid grid-cols-2 gap-4'>
                                <div className='flex items-start gap-3'>
                                  <div className='border-border bg-muted mt-6 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border'>
                                    <CircleStackIcon className='text-muted-foreground h-4 w-4' />
                                  </div>
                                  <div className='min-w-0 flex-1'>
                                    <label className='text-muted-foreground mb-1.5 block text-xs font-medium'>
                                      {t('Database', '数据库')}
                                    </label>
                                    <div className='relative'>
                                      <select
                                        value={selectedDataset.database}
                                        onChange={(e) => {
                                          const selected =
                                            AVAILABLE_DATASOURCES.find(
                                              (ds) =>
                                                ds.database === e.target.value
                                            );
                                          if (selected) {
                                            setSelectedDataset(selected);
                                            setConnectionDisplayName(
                                              selected.connectionName
                                            );
                                          }
                                        }}
                                        className='focus:border-primary focus:ring-ring/20 border-input bg-card text-foreground w-full appearance-none rounded-md border px-3 py-2 pr-8 text-sm outline-none focus:ring-1'
                                      >
                                        {AVAILABLE_DATASOURCES.map((ds) => (
                                          <option
                                            key={ds.database}
                                            value={ds.database}
                                          >
                                            {ds.database}
                                          </option>
                                        ))}
                                      </select>
                                      <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
                                        <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                <div className='flex items-start gap-3'>
                                  <div className='border-border bg-muted mt-6 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border'>
                                    <TableCellsIcon className='text-muted-foreground h-4 w-4' />
                                  </div>
                                  <div className='min-w-0 flex-1'>
                                    <label className='text-muted-foreground mb-1.5 block text-xs font-medium'>
                                      {t('Table', '表名')}
                                    </label>
                                    <div className='relative'>
                                      <select
                                        value={selectedDataset.table}
                                        onChange={(e) => {
                                          const selected =
                                            AVAILABLE_DATASOURCES.find(
                                              (ds) =>
                                                ds.table === e.target.value
                                            );
                                          if (selected) {
                                            setSelectedDataset(selected);
                                            setConnectionDisplayName(
                                              selected.connectionName
                                            );
                                          }
                                        }}
                                        className='focus:border-primary focus:ring-ring/20 border-input bg-card text-foreground w-full appearance-none rounded-md border px-3 py-2 pr-8 text-sm outline-none focus:ring-1'
                                      >
                                        {AVAILABLE_DATASOURCES.filter(
                                          (ds) =>
                                            ds.database ===
                                            selectedDataset.database
                                        ).map((ds) => (
                                          <option
                                            key={ds.table}
                                            value={ds.table}
                                          >
                                            {ds.table}
                                          </option>
                                        ))}
                                      </select>
                                      <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
                                        <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </>
                          ) : (
                            <div className='border-border bg-muted rounded-md border px-4 py-6 text-center'>
                              <TableCellsIcon className='text-muted-foreground mx-auto mb-2 h-8 w-8' />
                              <p className='text-muted-foreground text-sm'>
                                {t('No datasource selected', '未选择数据源')}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {datasourceMode === 'none' && (
                    <div className='mt-6'>
                      <p className='text-foreground text-sm font-medium'>
                        {t(
                          'Select a location to generate a dataset for permissions',
                          '选择位置以生成权限数据集'
                        )}
                      </p>
                      <div className='border-border bg-card mt-2 flex items-center justify-between rounded border px-4 py-3'>
                        <div className='text-muted-foreground flex items-center gap-2 text-sm'>
                          <MagnifyingGlassIcon className='text-muted-foreground h-5 w-5' />
                          <span>
                            {selectedLocation ||
                              t('No location selected', '未选择位置')}
                          </span>
                        </div>
                        <button
                          type='button'
                          className='border-input bg-card text-foreground hover:bg-muted rounded border px-4 py-2 text-sm font-medium'
                          onClick={() => setFolderModalOpen(true)}
                        >
                          {t('Select folder', '选择文件夹')}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <footer className='border-border flex items-center justify-end border-t pt-4'>
                  <button
                    type='button'
                    className='bg-primary text-primary-foreground hover:bg-primary/90 rounded px-6 py-2 text-sm font-medium shadow-sm disabled:cursor-not-allowed disabled:opacity-50'
                    disabled={!canGoNextFromStep1}
                    onClick={handleNext}
                  >
                    {t('Next', '下一步')}
                  </button>
                </footer>
              </div>
            )}

            {step === 2 && (
              <div className='flex min-h-0 flex-1 flex-col px-8 py-6'>
                <div className='min-h-0 flex-1'>
                  <p className='text-muted-foreground text-xs font-semibold'>
                    {t('STEP 2', '步骤 2')}
                  </p>
                  <h2 className='text-foreground mt-1 text-lg font-semibold'>
                    {t('Configure object type metadata', '配置对象类型元数据')}
                  </h2>

                  <div className='mt-5 grid gap-4 md:grid-cols-[auto,1fr,1fr]'>
                    <div className='relative'>
                      <p className='text-foreground text-sm font-medium'>
                        {t('Icon', '图标')}
                      </p>
                      <button
                        type='button'
                        className='border-input bg-card mt-2 flex h-10 w-10 items-center justify-center rounded border'
                        onClick={() => setIconPickerOpen((prev) => !prev)}
                      >
                        <SelectedIcon
                          className={`h-5 w-5 ${selectedIconColor}`}
                        />
                      </button>
                      {iconPickerOpen && (
                        <>
                          <div
                            className='fixed inset-0 z-40'
                            onClick={() => setIconPickerOpen(false)}
                          />
                          <div className='border-border bg-card absolute left-0 z-50 mt-2 w-72 rounded-lg border p-3 shadow-xl'>
                            <div className='text-muted-foreground grid grid-cols-6 gap-2'>
                              {ICON_OPTIONS.map((item) => {
                                const IconComponent = item.Icon;
                                return (
                                  <button
                                    key={item.id}
                                    type='button'
                                    className='hover:bg-accent flex h-8 w-8 items-center justify-center rounded'
                                    onClick={() => setSelectedIconId(item.id)}
                                  >
                                    <IconComponent className='h-4 w-4' />
                                  </button>
                                );
                              })}
                            </div>
                            <div className='mt-3 flex items-center gap-2'>
                              {ICON_COLORS.map((color) => (
                                <button
                                  key={color}
                                  type='button'
                                  className={`h-5 w-5 rounded ${color.replace('text-', 'bg-')}`}
                                  onClick={() => setSelectedIconColor(color)}
                                />
                              ))}
                            </div>
                          </div>
                        </>
                      )}
                    </div>

                    <div>
                      <p className='text-foreground text-sm font-medium'>
                        {t('Name', '名称')}
                      </p>
                      <div className='relative mt-2'>
                        <input
                          value={objectDisplayName}
                          onChange={(e) => setObjectDisplayName(e.target.value)}
                          placeholder='Chunk'
                          className='focus:border-primary border-input bg-card text-foreground w-full rounded border px-3 py-2 pr-9 text-sm outline-none'
                        />
                        {objectDisplayName.length > 0 && (
                          <button
                            type='button'
                            className='text-muted-foreground hover:bg-accent hover:text-muted-foreground absolute top-1/2 right-2 -translate-y-1/2 rounded p-1'
                            onClick={() => setObjectDisplayName('')}
                            aria-label={t('Clear name', '清除名称')}
                          >
                            <XMarkIcon className='h-4 w-4' />
                          </button>
                        )}
                      </div>
                    </div>

                    <div>
                      <p className='text-foreground text-sm font-medium'>
                        {t('Plural name', '复数名称')}
                      </p>
                      <div className='relative mt-2'>
                        <input
                          value={objectPluralDisplayName}
                          onChange={(e) =>
                            setObjectPluralDisplayName(e.target.value)
                          }
                          placeholder='Users'
                          className='focus:border-primary border-input bg-card text-foreground w-full rounded border px-3 py-2 pr-9 text-sm outline-none'
                        />
                        {objectPluralDisplayName.length > 0 && (
                          <button
                            type='button'
                            className='text-muted-foreground hover:bg-accent hover:text-muted-foreground absolute top-1/2 right-2 -translate-y-1/2 rounded p-1'
                            onClick={() => setObjectPluralDisplayName('')}
                            aria-label={t('Clear plural name', '清除复数名称')}
                          >
                            <XMarkIcon className='h-4 w-4' />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className='mt-5'>
                    <p className='text-foreground text-sm font-medium'>
                      {t('Description', '描述')}
                    </p>
                    <input
                      value={objectDescription}
                      onChange={(e) => setObjectDescription(e.target.value)}
                      placeholder={t(
                        'Enter optional description…',
                        '输入可选描述…'
                      )}
                      className='focus:border-primary border-input bg-card text-foreground mt-2 w-full rounded border px-3 py-2 text-sm outline-none'
                    />
                  </div>
                </div>

                <footer className='border-border flex items-center justify-end gap-3 border-t pt-4'>
                  <button
                    type='button'
                    className='border-input bg-card text-foreground hover:bg-muted rounded border px-5 py-2 text-sm font-medium'
                    onClick={handleBack}
                  >
                    {t('Back', '上一步')}
                  </button>
                  <button
                    type='button'
                    className='bg-primary text-primary-foreground hover:bg-primary/90 rounded px-6 py-2 text-sm font-medium shadow-sm disabled:cursor-not-allowed disabled:opacity-50'
                    disabled={!canGoNextFromStep2}
                    onClick={handleNext}
                  >
                    {t('Next', '下一步')}
                  </button>
                </footer>
              </div>
            )}

            {step === 3 && (
              <div className='flex min-h-0 flex-1 flex-col px-8 py-6'>
                <div className='min-h-0 flex-1'>
                  <p className='text-muted-foreground text-xs font-semibold'>
                    {t('STEP 3', '步骤 3')}
                  </p>
                  <h2 className='text-foreground mt-1 text-lg font-semibold'>
                    {t('Create properties', '创建属性')}
                  </h2>

                  <div className='mt-5 flex items-center justify-between'>
                    <p className='text-muted-foreground text-sm'>
                      {t(
                        'Map datasource columns to object type properties.',
                        '将数据源列映射到对象类型属性。'
                      )}
                    </p>
                    <button
                      type='button'
                      className='text-primary hover:text-primary inline-flex items-center gap-2 text-sm font-medium'
                      onClick={() =>
                        setProperties((prev) => [
                          ...prev,
                          {
                            id: makeId(),
                            source: '',
                            type: 'string',
                            property: ''
                          }
                        ])
                      }
                    >
                      <span className='border-input flex h-6 w-6 items-center justify-center rounded-full border'>
                        <PlusIcon className='text-foreground h-4 w-4' />
                      </span>
                      {t('Add property', '添加属性')}
                    </button>
                  </div>

                  <div className='border-border bg-card mt-3 overflow-hidden rounded-lg border shadow-sm'>
                    <div className='bg-muted text-muted-foreground grid grid-cols-[1fr,200px,1fr,44px] px-4 py-2 text-sm font-medium'>
                      <div>{t('Source field', '原字段')}</div>
                      <div>{t('Type', '类型')}</div>
                      <div>{t('Property', '属性')}</div>
                      <div />
                    </div>
                    <div className='max-h-[400px] overflow-auto'>
                      {properties.map((row) => (
                        <div
                          key={row.id}
                          className='border-border bg-card border-t px-4 py-3'
                        >
                          <div className='grid grid-cols-[1fr,200px,1fr,44px] items-center gap-3'>
                            <div className='relative'>
                              <div className='pointer-events-none absolute inset-y-0 left-3 flex items-center'>
                                <Squares2X2Icon className='text-muted-foreground h-4 w-4' />
                              </div>
                              <select
                                value={row.source}
                                onChange={(e) => {
                                  const next = e.target.value;
                                  setProperties((prev) =>
                                    prev.map((p) =>
                                      p.id === row.id
                                        ? { ...p, source: next }
                                        : p
                                    )
                                  );
                                }}
                                className='focus:border-primary focus:ring-ring/20 border-border bg-muted/40 text-foreground focus:bg-card w-full appearance-none rounded-md border py-2 pr-8 pl-9 text-sm shadow-sm transition outline-none focus:ring-2'
                              >
                                <option value=''>
                                  {t('Select column', '选择列')}
                                </option>
                                {SOURCE_COLUMNS.map((col) => (
                                  <option key={col} value={col}>
                                    {col}
                                  </option>
                                ))}
                              </select>
                              <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
                                <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                              </div>
                            </div>

                            <div className='relative'>
                              <div className='text-muted-foreground pointer-events-none absolute inset-y-0 left-2 flex items-center text-[11px] font-semibold'>
                                {[
                                  'integer',
                                  'short',
                                  'byte',
                                  'long',
                                  'float',
                                  'double',
                                  'decimal'
                                ].includes(row.type)
                                  ? '1.0'
                                  : row.type === 'boolean'
                                    ? '是/否'
                                    : row.type === 'date' ||
                                        row.type === 'timestamp'
                                      ? '时间'
                                      : row.type === 'vector'
                                        ? '向量'
                                        : row.type === 'array'
                                          ? '[]'
                                          : row.type === 'struct'
                                            ? '{}'
                                            : '""'}
                              </div>
                              <select
                                value={row.type}
                                onChange={(e) => {
                                  const raw = e.target.value;
                                  const next = (
                                    raw.startsWith('source:')
                                      ? raw.slice('source:'.length)
                                      : raw
                                  ) as PropertyType;
                                  setProperties((prev) =>
                                    prev.map((p) =>
                                      p.id === row.id ? { ...p, type: next } : p
                                    )
                                  );
                                }}
                                className='focus:border-primary focus:ring-ring/20 border-border bg-muted/40 text-foreground focus:bg-card w-full appearance-none rounded-md border py-2 pr-8 pl-10 text-sm shadow-sm transition outline-none focus:ring-2'
                              >
                                {row.source &&
                                  SOURCE_COLUMN_TYPES[row.source] && (
                                    <optgroup
                                      label={t('Phase 1', '第一期实现')}
                                    >
                                      <option
                                        value={`source:${SOURCE_COLUMN_TYPES[row.source]}`}
                                      >
                                        {SOURCE_COLUMN_TYPES[row.source]}
                                      </option>
                                    </optgroup>
                                  )}
                                {PROPERTY_TYPE_GROUPS.map((group) => (
                                  <optgroup
                                    key={group.title}
                                    label={group.title}
                                  >
                                    {group.types.map((type) => (
                                      <option key={type.id} value={type.id}>
                                        {type.label} · {type.hint}
                                      </option>
                                    ))}
                                  </optgroup>
                                ))}
                              </select>
                              <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
                                <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                              </div>
                            </div>

                            <input
                              value={row.property}
                              onChange={(e) => {
                                const next = e.target.value;
                                setProperties((prev) =>
                                  prev.map((p) =>
                                    p.id === row.id
                                      ? { ...p, property: next }
                                      : p
                                  )
                                );
                              }}
                              className='focus:border-primary focus:ring-ring/20 border-border bg-muted/40 text-foreground focus:bg-card w-full rounded-md border px-3 py-2 text-sm shadow-sm transition outline-none focus:ring-2'
                            />

                            <button
                              type='button'
                              className='text-muted-foreground hover:border-border hover:bg-muted hover:text-muted-foreground flex h-9 w-9 items-center justify-center rounded border border-transparent'
                              onClick={() =>
                                setProperties((prev) =>
                                  prev.filter((p) => p.id !== row.id)
                                )
                              }
                              aria-label={t('Remove property', '移除属性')}
                            >
                              <XMarkIcon className='h-4 w-4' />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className='mt-6 grid gap-6 md:grid-cols-2'>
                    <div>
                      <div className='flex items-center gap-2'>
                        <p className='text-foreground text-sm font-medium'>
                          {t('Primary key', '主键')}
                        </p>
                        <span className='relative inline-flex'>
                          <span className='group inline-flex'>
                            <span
                              tabIndex={0}
                              className='border-input text-muted-foreground group-hover:border-ring group-hover:text-muted-foreground group-focus:border-ring group-focus:text-muted-foreground flex h-4 w-4 cursor-help items-center justify-center rounded-full border text-[10px] outline-none'
                              aria-label={t('Primary key help', '主键提示')}
                            >
                              ?
                            </span>
                            <span className='border-border bg-card text-foreground pointer-events-none absolute bottom-full left-1/2 z-[200] mb-2 w-80 -translate-x-1/2 rounded-md border px-3 py-2 text-[12px] leading-relaxed opacity-0 shadow-lg transition-opacity group-focus-within:opacity-100 group-hover:opacity-100'>
                              {keyHelpText}
                            </span>
                          </span>
                        </span>
                      </div>
                      <div className='relative mt-2'>
                        <select
                          value={primaryKeyProperty}
                          onChange={(e) =>
                            setPrimaryKeyProperty(e.target.value)
                          }
                          className={`bg-card text-foreground w-full appearance-none rounded border px-3 py-2 pr-8 text-sm outline-none ${
                            primaryKeyProperty
                              ? 'border-input'
                              : 'border-destructive'
                          }`}
                        >
                          <option value=''>
                            {t('Select a property', '选择属性')}
                          </option>
                          {availablePropertyNames.map((name) => (
                            <option key={name} value={name}>
                              {name}
                            </option>
                          ))}
                        </select>
                        <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
                          <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className='flex items-center gap-2'>
                        <p className='text-foreground text-sm font-medium'>
                          {t('Title key', '标题键')}
                        </p>
                        <span className='relative inline-flex'>
                          <span className='group inline-flex'>
                            <span
                              tabIndex={0}
                              className='border-input text-muted-foreground group-hover:border-ring group-hover:text-muted-foreground group-focus:border-ring group-focus:text-muted-foreground flex h-4 w-4 cursor-help items-center justify-center rounded-full border text-[10px] outline-none'
                              aria-label={t('Title key help', '标题键提示')}
                            >
                              ?
                            </span>
                            <span className='border-border bg-card text-foreground pointer-events-none absolute bottom-full left-1/2 z-[200] mb-2 w-80 -translate-x-1/2 rounded-md border px-3 py-2 text-[12px] leading-relaxed opacity-0 shadow-lg transition-opacity group-focus-within:opacity-100 group-hover:opacity-100'>
                              {keyHelpText}
                            </span>
                          </span>
                        </span>
                      </div>
                      <div className='relative mt-2'>
                        <select
                          value={titleProperty}
                          onChange={(e) => setTitleProperty(e.target.value)}
                          className={`bg-card text-foreground w-full appearance-none rounded border px-3 py-2 pr-8 text-sm outline-none ${
                            titleProperty
                              ? 'border-input'
                              : 'border-destructive'
                          }`}
                        >
                          <option value=''>
                            {t('Select a property', '选择属性')}
                          </option>
                          {availablePropertyNames.map((name) => (
                            <option key={name} value={name}>
                              {name}
                            </option>
                          ))}
                        </select>
                        <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
                          <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <footer className='border-border flex items-center justify-end gap-3 border-t pt-4'>
                  <button
                    type='button'
                    className='border-input bg-card text-foreground hover:bg-muted rounded border px-5 py-2 text-sm font-medium'
                    onClick={handleBack}
                  >
                    {t('Back', '上一步')}
                  </button>
                  <button
                    type='button'
                    className='bg-primary text-primary-foreground hover:bg-primary/90 rounded px-6 py-2 text-sm font-medium shadow-sm disabled:cursor-not-allowed disabled:opacity-50'
                    disabled={!canGoNextFromStep3}
                    onClick={handleFinish}
                  >
                    {t('Submit', '提交')}
                  </button>
                </footer>
              </div>
            )}
          </main>
        </div>
      </DrawerContent>

      <DatasetPickerModal
        open={datasetModalOpen}
        initialSearch={'flight_alerts'}
        onCancel={() => setDatasetModalOpen(false)}
        onSelect={(result) => {
          setSelectedDataset(result);
          setConnectionDisplayName(result.connectionName);
          setDatasetModalOpen(false);
        }}
      />

      <FolderPickerModal
        open={folderModalOpen}
        initialValue={selectedLocation}
        onCancel={() => setFolderModalOpen(false)}
        onSelect={(folder) => {
          setSelectedLocation(folder);
          setFolderModalOpen(false);
        }}
      />
    </Drawer>
  );
}
