import type { ScenarioKind } from '@/mocks/scenario';
import {
  getExtendedDataSourceTables,
  getExtendedTableDetail
} from './demo-data-connection-extended';

export const DATA_SOURCE_TYPES = [
  'MYSQL',
  'ClickHouse',
  'Snowflake',
  'TIDB',
  'Amazon Redshift',
  'Kafka',
  'Hive',
  'Milvus',
  'StarRocks',
  'S3',
  'HDFS',
  'OceanBase',
  'DB2',
  'Databricks',
  'HttpFile',
  'RestAPI'
] as const;

export type DataSourceType = (typeof DATA_SOURCE_TYPES)[number];

export type DataSource = {
  id: string;
  name: string;
  type: DataSourceType;
  connectionString: string;
  aiProgress: {
    current: number;
    total: number;
    status: 'processing' | 'completed' | 'pending';
  };
  syncStatus: 'synced' | 'syncing' | 'pending' | 'failed';
  createdAt: string;
  updatedAt: string;
};

export type TableSyncStatus = 'pending' | 'processing' | 'completed' | 'error';

export type DataTableType = 'TABLE' | 'VIEW' | 'table' | 'view';

export type AIGenerationStatus =
  | 'none'
  | 'generating'
  | 'generated'
  | 'applied'
  | 'failed'
  | 'skipped';

export type AIGeneratedField = {
  fieldName: string;
  type: string;
  chineseName: string;
  englishId: string;
  description: string;
  isPrimaryKey?: boolean;
  dataType?: string;
  attributeType?: string;
};

export type AIGeneratedData = {
  basic: {
    tableName: string;
    englishName: string;
    description: string;
  };
  fields: AIGeneratedField[];
  generatedAt: string;
  prompt?: string;
};

export type DataTable = {
  id: string;
  name: string;
  dataSourceId: string;
  status: TableSyncStatus;
  type: DataTableType;
  rowCount: number;
  updatedAt: string;
  schema?: string;
  storageSize?: string;
  createdAt?: string;
  aiStatus?: AIGenerationStatus;
  aiGeneratedData?: AIGeneratedData;
  aiFailReason?: string;
  objectTypeId?: string;
};

export type DataField = {
  id: string;
  name: string;
  type: string;
  nullable?: boolean;
  aiChineseName?: string;
  aiEnglishId?: string;
  aiDescription?: string;
  attributeType?: string;
  isPrimaryKey?: boolean;
  isForeignKey?: boolean;
};

export type TableDetail = DataTable & {
  description?: string;
  fields: DataField[];
};

const mockDataSources: DataSource[] = [
  {
    id: 'ds-001',
    name: 'MySQL 生产环境主库',
    type: 'MYSQL',
    connectionString:
      'jdbc:mysql://prod-mysql-01.idc.local:3306/idc_infrastructure',
    aiProgress: {
      current: 1237,
      total: 1237,
      status: 'completed'
    },
    syncStatus: 'synced',
    createdAt: '2024-01-15T08:00:00Z',
    updatedAt: '2024-12-20T10:30:00Z'
  },
  {
    id: 'ds-002',
    name: 'MySQL 生产环境从库',
    type: 'MYSQL',
    connectionString: 'jdbc:mysql://prod-mysql-02.idc.local:3306/idc_facility',
    aiProgress: {
      current: 891,
      total: 891,
      status: 'completed'
    },
    syncStatus: 'synced',
    createdAt: '2024-01-16T09:00:00Z',
    updatedAt: '2024-12-19T15:20:00Z'
  },
  {
    id: 'ds-003',
    name: 'MySQL 安全管理库',
    type: 'MYSQL',
    connectionString: 'jdbc:mysql://prod-mysql-03.idc.local:3306/security',
    aiProgress: {
      current: 856,
      total: 1123,
      status: 'processing'
    },
    syncStatus: 'syncing',
    createdAt: '2024-02-05T10:00:00Z',
    updatedAt: '2024-12-18T14:10:00Z'
  },
  {
    id: 'ds-004',
    name: 'Kafka 实时数据流',
    type: 'Kafka',
    connectionString: 'kafka://prod-kafka-01.idc.local:9092',
    aiProgress: {
      current: 447,
      total: 612,
      status: 'processing'
    },
    syncStatus: 'syncing',
    createdAt: '2024-03-10T11:00:00Z',
    updatedAt: '2024-12-20T09:15:00Z'
  },
  {
    id: 'ds-005',
    name: 'Hive 数据仓库',
    type: 'Hive',
    connectionString: 'jdbc:hive2://prod-hive-01.idc.local:10000/warehouse',
    aiProgress: {
      current: 2789,
      total: 3456,
      status: 'processing'
    },
    syncStatus: 'syncing',
    createdAt: '2024-02-20T14:00:00Z',
    updatedAt: '2024-12-19T18:30:00Z'
  },
  {
    id: 'ds-006',
    name: 'StarRocks OLAP 分析库',
    type: 'StarRocks',
    connectionString: 'jdbc:mysql://prod-starrocks-01.idc.local:9030/analytics',
    aiProgress: {
      current: 1203,
      total: 1567,
      status: 'processing'
    },
    syncStatus: 'syncing',
    createdAt: '2024-04-05T10:00:00Z',
    updatedAt: '2024-12-20T08:45:00Z'
  },
  {
    id: 'ds-007',
    name: 'HDFS 分布式存储',
    type: 'HDFS',
    connectionString: 'hdfs://prod-hdfs-01.idc.local:9000/data',
    aiProgress: {
      current: 4923,
      total: 7891,
      status: 'processing'
    },
    syncStatus: 'syncing',
    createdAt: '2024-03-15T09:00:00Z',
    updatedAt: '2024-12-19T16:20:00Z'
  },
  {
    id: 'ds-008',
    name: 'MySQL 边缘节点库',
    type: 'MYSQL',
    connectionString:
      'jdbc:mysql://prod-mysql-05.idc.local:3306/edge_computing',
    aiProgress: {
      current: 723,
      total: 1054,
      status: 'processing'
    },
    syncStatus: 'syncing',
    createdAt: '2024-03-01T12:00:00Z',
    updatedAt: '2024-12-16T16:25:00Z'
  },
  {
    id: 'ds-009',
    name: 'MySQL 数据库实例库',
    type: 'MYSQL',
    connectionString: 'jdbc:mysql://prod-mysql-06.idc.local:3306/database_meta',
    aiProgress: {
      current: 942,
      total: 1188,
      status: 'processing'
    },
    syncStatus: 'syncing',
    createdAt: '2024-02-10T11:00:00Z',
    updatedAt: '2024-12-17T09:40:00Z'
  },
  {
    id: 'ds-010',
    name: 'MySQL 网络设备主库',
    type: 'MYSQL',
    connectionString: 'jdbc:mysql://prod-mysql-07.idc.local:3306/network',
    aiProgress: {
      current: 1456,
      total: 1456,
      status: 'completed'
    },
    syncStatus: 'synced',
    createdAt: '2024-04-01T14:00:00Z',
    updatedAt: '2024-12-14T13:50:00Z'
  },
  {
    id: 'ds-011',
    name: 'MySQL 网络安全库',
    type: 'MYSQL',
    connectionString:
      'jdbc:mysql://prod-mysql-08.idc.local:3306/network_security',
    aiProgress: {
      current: 2341,
      total: 2341,
      status: 'completed'
    },
    syncStatus: 'synced',
    createdAt: '2024-04-15T15:00:00Z',
    updatedAt: '2024-12-13T12:15:00Z'
  },
  {
    id: 'ds-012',
    name: 'MySQL 应用服务库',
    type: 'MYSQL',
    connectionString: 'jdbc:mysql://prod-mysql-09.idc.local:3306/app_services',
    aiProgress: {
      current: 567,
      total: 567,
      status: 'completed'
    },
    syncStatus: 'synced',
    createdAt: '2024-05-01T10:00:00Z',
    updatedAt: '2024-12-12T18:30:00Z'
  },
  {
    id: 'ds-013',
    name: 'MySQL 监控数据库',
    type: 'MYSQL',
    connectionString: 'jdbc:mysql://prod-mysql-10.idc.local:3306/monitoring',
    aiProgress: {
      current: 334,
      total: 892,
      status: 'processing'
    },
    syncStatus: 'syncing',
    createdAt: '2024-05-15T11:00:00Z',
    updatedAt: '2024-12-11T14:20:00Z'
  },
  {
    id: 'ds-014',
    name: 'MySQL 日志分析库',
    type: 'MYSQL',
    connectionString: 'jdbc:mysql://prod-mysql-11.idc.local:3306/log_analysis',
    aiProgress: {
      current: 1789,
      total: 2134,
      status: 'processing'
    },
    syncStatus: 'syncing',
    createdAt: '2024-06-01T09:00:00Z',
    updatedAt: '2024-12-10T16:45:00Z'
  },
  {
    id: 'ds-015',
    name: 'MySQL 用户画像库',
    type: 'MYSQL',
    connectionString: 'jdbc:mysql://prod-mysql-12.idc.local:3306/user_profile',
    aiProgress: {
      current: 3421,
      total: 3421,
      status: 'completed'
    },
    syncStatus: 'synced',
    createdAt: '2024-06-15T13:00:00Z',
    updatedAt: '2024-12-09T11:30:00Z'
  },
  {
    id: 'ds-016',
    name: 'Kafka 消息队列集群',
    type: 'Kafka',
    connectionString: 'kafka://prod-kafka-02.idc.local:9092',
    aiProgress: {
      current: 123,
      total: 456,
      status: 'processing'
    },
    syncStatus: 'syncing',
    createdAt: '2024-07-01T10:00:00Z',
    updatedAt: '2024-12-08T15:20:00Z'
  },
  {
    id: 'ds-017',
    name: 'Kafka 日志流处理',
    type: 'Kafka',
    connectionString: 'kafka://prod-kafka-03.idc.local:9092',
    aiProgress: {
      current: 678,
      total: 891,
      status: 'processing'
    },
    syncStatus: 'syncing',
    createdAt: '2024-07-15T14:00:00Z',
    updatedAt: '2024-12-07T10:15:00Z'
  },
  {
    id: 'ds-018',
    name: 'Kafka 事件总线',
    type: 'Kafka',
    connectionString: 'kafka://prod-kafka-04.idc.local:9092',
    aiProgress: {
      current: 234,
      total: 567,
      status: 'processing'
    },
    syncStatus: 'syncing',
    createdAt: '2024-08-01T11:00:00Z',
    updatedAt: '2024-12-06T13:40:00Z'
  },
  {
    id: 'ds-019',
    name: 'ClickHouse 分析引擎',
    type: 'ClickHouse',
    connectionString: 'jdbc:clickhouse://prod-ch-01.idc.local:8123/analytics',
    aiProgress: {
      current: 1567,
      total: 2234,
      status: 'processing'
    },
    syncStatus: 'syncing',
    createdAt: '2024-08-15T15:00:00Z',
    updatedAt: '2024-12-05T17:25:00Z'
  },
  {
    id: 'ds-020',
    name: 'S3 对象存储',
    type: 'S3',
    connectionString: 's3://prod-bucket-01.s3.amazonaws.com',
    aiProgress: {
      current: 5678,
      total: 5678,
      status: 'completed'
    },
    syncStatus: 'synced',
    createdAt: '2024-09-01T09:00:00Z',
    updatedAt: '2024-12-04T12:10:00Z'
  },
  {
    id: 'ds-021',
    name: 'Hive 离线数仓',
    type: 'Hive',
    connectionString: 'jdbc:hive2://prod-hive-02.idc.local:10000/offline',
    aiProgress: {
      current: 0,
      total: 1234,
      status: 'pending'
    },
    syncStatus: 'pending',
    createdAt: '2024-09-15T16:00:00Z',
    updatedAt: '2024-12-03T08:30:00Z'
  },
  {
    id: 'ds-022',
    name: 'Milvus 向量数据库',
    type: 'Milvus',
    connectionString: 'milvus://prod-milvus-01.idc.local:19530',
    aiProgress: {
      current: 0,
      total: 789,
      status: 'pending'
    },
    syncStatus: 'pending',
    createdAt: '2024-10-01T12:00:00Z',
    updatedAt: '2024-12-02T14:50:00Z'
  },
  {
    id: 'ds-023',
    name: 'StarRocks 实时分析',
    type: 'StarRocks',
    connectionString: 'jdbc:mysql://prod-starrocks-02.idc.local:9030/realtime',
    aiProgress: {
      current: 0,
      total: 456,
      status: 'pending'
    },
    syncStatus: 'pending',
    createdAt: '2024-10-15T13:00:00Z',
    updatedAt: '2024-12-01T16:20:00Z'
  }
];

export function getDataSources(
  scenario: ScenarioKind = 'normal',
  filterType: DataSourceType | 'all' = 'all'
): { items: DataSource[]; total: number } | { error: string } {
  if (scenario === 'error') {
    return { error: 'Failed to load data sources' };
  }

  const items = scenario === 'empty' ? [] : mockDataSources;
  const filtered =
    filterType === 'all'
      ? items
      : items.filter((source) => source.type === filterType);

  return {
    items: filtered,
    total: filtered.length
  };
}

export function getDataSourceTables(
  dataSourceId: string,
  scenario: ScenarioKind = 'normal'
): { items: DataTable[]; total: number } | { error: string } {
  const result = getExtendedDataSourceTables(dataSourceId, scenario);
  if ('error' in result) {
    return result;
  }

  return {
    items: result.items.map((table) => ({
      ...table,
      aiStatus: table.aiStatus ?? 'none'
    })),
    total: result.total
  };
}

export function getDataSourceById(
  id: string,
  scenario: ScenarioKind = 'normal'
): { item: DataSource | null } | { error: string } {
  if (scenario === 'error') {
    return { error: 'Failed to load data source' };
  }

  if (scenario === 'empty') {
    return { item: null };
  }

  const item = mockDataSources.find((source) => source.id === id) ?? null;

  return { item };
}

export function getTableDetail(
  tableId: string,
  scenario: ScenarioKind = 'normal'
): { item: TableDetail | null } | { error: string } {
  if (scenario === 'empty') {
    return { item: null };
  }

  return getExtendedTableDetail(tableId, scenario);
}
