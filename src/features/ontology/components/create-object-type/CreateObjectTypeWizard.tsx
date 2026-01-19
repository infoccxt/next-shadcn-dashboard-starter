'use client';

import { useState } from 'react';
import { useI18n } from '@/components/shared/i18n-provider';
import type { ObjectType } from '@/features/ontology/types';
import {
  StepperDrawer,
  type StepConfig
} from '@/components/shared/StepperDrawer';
import {
  DatasetPickerModal,
  type DatasetPickerResult
} from './DatasetPickerModal';
import { FolderPickerModal } from './FolderPickerModal';
import { DatasourceStep } from './DatasourceStep';
import { MetadataStep } from './MetadataStep';
import { PropertiesStep, type PropertyRow } from './PropertiesStep';
import { generateObjectTypeRID, generateUUID } from '@/mocks/ontology/_shared';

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

export function CreateObjectTypeWizard({ onClose, onCreate }: Props) {
  const { t } = useI18n();
  const [open, setOpen] = useState(true);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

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
  const [selectedIconId, setSelectedIconId] = useState('cube');
  const [selectedIconColor, setSelectedIconColor] = useState('text-primary');
  const [iconPickerOpen, setIconPickerOpen] = useState(false);

  const [properties, setProperties] =
    useState<PropertyRow[]>(DEFAULT_PROPERTIES);
  const [primaryKeyProperty, setPrimaryKeyProperty] = useState('User ID');
  const [titleProperty, setTitleProperty] = useState('Username');

  const canGoNextFromStep1 =
    (datasourceMode === 'existing' && !!selectedDataset) ||
    (datasourceMode === 'none' && !!selectedLocation);
  const canGoNextFromStep2 = !!objectDisplayName && !!objectPluralDisplayName;
  const canGoNextFromStep3 = !!primaryKeyProperty && !!titleProperty;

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
      id: apiName,
      rid: generateObjectTypeRID(apiName),
      uuid: generateUUID(),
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
      groupName: undefined
    };
  };

  const handleFinish = () => {
    onCreate(buildObjectType());
    onClose();
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      onClose();
    }
  };

  const steps: StepConfig[] = [
    {
      id: 1,
      label: t('Datasource', '数据源'),
      canProceed: !!canGoNextFromStep1,
      component: (
        <DatasourceStep
          datasourceMode={datasourceMode}
          setDatasourceMode={setDatasourceMode}
          selectedDataset={selectedDataset}
          setSelectedDataset={setSelectedDataset}
          connectionDisplayName={connectionDisplayName}
          setConnectionDisplayName={setConnectionDisplayName}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          onOpenDatasetModal={() => setDatasetModalOpen(true)}
          onOpenFolderModal={() => setFolderModalOpen(true)}
          availableDatasets={AVAILABLE_DATASOURCES}
        />
      )
    },
    {
      id: 2,
      label: t('Metadata', '元数据'),
      canProceed: !!canGoNextFromStep2,
      component: (
        <MetadataStep
          objectDisplayName={objectDisplayName}
          setObjectDisplayName={setObjectDisplayName}
          objectPluralDisplayName={objectPluralDisplayName}
          setObjectPluralDisplayName={setObjectPluralDisplayName}
          objectDescription={objectDescription}
          setObjectDescription={setObjectDescription}
          selectedIconId={selectedIconId}
          setSelectedIconId={setSelectedIconId}
          selectedIconColor={selectedIconColor}
          setSelectedIconColor={setSelectedIconColor}
          iconPickerOpen={iconPickerOpen}
          setIconPickerOpen={setIconPickerOpen}
        />
      )
    },
    {
      id: 3,
      label: t('Properties', '属性'),
      canProceed: !!canGoNextFromStep3,
      component: (
        <PropertiesStep
          properties={properties}
          setProperties={setProperties}
          primaryKeyProperty={primaryKeyProperty}
          setPrimaryKeyProperty={setPrimaryKeyProperty}
          titleProperty={titleProperty}
          setTitleProperty={setTitleProperty}
          sourceColumns={SOURCE_COLUMNS}
          sourceColumnTypes={SOURCE_COLUMN_TYPES}
        />
      )
    }
  ];

  return (
    <>
      <StepperDrawer
        open={open}
        onOpenChange={handleOpenChange}
        title={t('Create a new object type', '创建新的对象类型')}
        steps={steps}
        currentStepIndex={currentStepIndex}
        onStepChange={setCurrentStepIndex}
        onFinish={handleFinish}
        finishLabel={t('Create', '创建')}
      />

      <DatasetPickerModal
        open={datasetModalOpen}
        onCancel={() => setDatasetModalOpen(false)}
        onSelect={(result) => {
          setSelectedDataset(result);
          setConnectionDisplayName(result.connectionName);
          setDatasetModalOpen(false);
        }}
      />

      <FolderPickerModal
        open={folderModalOpen}
        onCancel={() => setFolderModalOpen(false)}
        onSelect={(path) => {
          setSelectedLocation(path);
          setFolderModalOpen(false);
        }}
      />
    </>
  );
}
