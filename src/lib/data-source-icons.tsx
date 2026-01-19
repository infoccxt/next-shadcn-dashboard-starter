import {
  IconBrandMysql,
  IconDatabase,
  IconCloudDataConnection,
  IconBrandSnowflake,
  IconServer,
  IconBrandAws,
  IconCloud,
  IconApi,
  IconFileDatabase,
  IconBrandDatabricks
} from '@tabler/icons-react';

export type DataSourceIconType =
  | 'MYSQL'
  | 'Kafka'
  | 'Hive'
  | 'Milvus'
  | 'StarRocks'
  | 'S3'
  | 'HDFS'
  | 'Amazon Redshift'
  | 'OceanBase'
  | 'DB2'
  | 'ClickHouse'
  | 'Snowflake'
  | 'TIDB'
  | 'Databricks'
  | 'HttpFile'
  | 'RestAPI';

export const DATA_SOURCE_ICON_MAP: Record<
  DataSourceIconType,
  React.ComponentType<{ className?: string }>
> = {
  MYSQL: IconBrandMysql,
  Kafka: IconServer,
  Hive: IconDatabase,
  Milvus: IconCloudDataConnection,
  StarRocks: IconDatabase,
  S3: IconBrandAws,
  HDFS: IconServer,
  'Amazon Redshift': IconBrandAws,
  OceanBase: IconDatabase,
  DB2: IconDatabase,
  ClickHouse: IconDatabase,
  Snowflake: IconBrandSnowflake,
  TIDB: IconDatabase,
  Databricks: IconBrandDatabricks,
  HttpFile: IconFileDatabase,
  RestAPI: IconApi
};

export function getDataSourceIcon(
  type: DataSourceIconType
): React.ComponentType<{ className?: string }> {
  return DATA_SOURCE_ICON_MAP[type] || IconDatabase;
}
