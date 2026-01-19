import {
  IconBrandMysql,
  IconDatabase,
  IconBrandSnowflake,
  IconBrandAws,
  IconApi,
  IconFileDatabase,
  IconBrandDatabricks,
  IconServer,
  IconCloud
} from '@tabler/icons-react';
import { siApachekafka, siApachehive, siClickhouse } from 'simple-icons';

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

interface DataSourceLogoConfig {
  icon:
    | React.ComponentType<{ className?: string; style?: React.CSSProperties }>
    | string;
  color: string;
  type: 'tabler' | 'simple-icon';
  backgroundColor?: string;
}

const SimpleIconWrapper = ({
  path,
  color,
  className,
  backgroundColor
}: {
  path: string;
  color: string;
  className?: string;
  backgroundColor?: string;
}) => {
  if (backgroundColor) {
    return (
      <div
        className={className}
        style={{
          backgroundColor: backgroundColor,
          borderRadius: '6px',
          padding: '6px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <svg
          role='img'
          viewBox='0 0 24 24'
          xmlns='http://www.w3.org/2000/svg'
          style={{ width: '100%', height: '100%' }}
          fill={color}
        >
          <path d={path} />
        </svg>
      </div>
    );
  }

  return (
    <svg
      role='img'
      viewBox='0 0 24 24'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
      fill={color}
    >
      <path d={path} />
    </svg>
  );
};

export const DATA_SOURCE_LOGOS: Record<
  DataSourceIconType,
  DataSourceLogoConfig
> = {
  MYSQL: {
    icon: IconBrandMysql,
    color: '#4479A1',
    type: 'tabler'
  },
  Kafka: {
    icon: siApachekafka.path,
    color: '#231F20',
    type: 'simple-icon'
  },
  Hive: {
    icon: siApachehive.path,
    color: '#F8991D',
    type: 'simple-icon'
  },
  Milvus: {
    icon: IconCloud,
    color: '#00A1EA',
    type: 'tabler'
  },
  StarRocks: {
    icon: IconDatabase,
    color: '#7C3AED',
    type: 'tabler'
  },
  S3: {
    icon: IconBrandAws,
    color: '#FF9900',
    type: 'tabler'
  },
  HDFS: {
    icon: IconServer,
    color: '#FF6B00',
    type: 'tabler'
  },
  'Amazon Redshift': {
    icon: IconBrandAws,
    color: '#8C4FFF',
    type: 'tabler'
  },
  OceanBase: {
    icon: IconDatabase,
    color: '#0078D7',
    type: 'tabler'
  },
  DB2: {
    icon: IconDatabase,
    color: '#054ADA',
    type: 'tabler'
  },
  ClickHouse: {
    icon: siClickhouse.path,
    color: '#FFCC01',
    type: 'simple-icon'
  },
  Snowflake: {
    icon: IconBrandSnowflake,
    color: '#29B5E8',
    type: 'tabler'
  },
  TIDB: {
    icon: IconDatabase,
    color: '#E83C3C',
    type: 'tabler'
  },
  Databricks: {
    icon: IconBrandDatabricks,
    color: '#FF3621',
    type: 'tabler'
  },
  HttpFile: {
    icon: IconFileDatabase,
    color: '#6B7280',
    type: 'tabler'
  },
  RestAPI: {
    icon: IconApi,
    color: '#10B981',
    type: 'tabler'
  }
};

export function DataSourceLogo({
  type,
  className = 'size-6'
}: {
  type: DataSourceIconType;
  className?: string;
}) {
  const config = DATA_SOURCE_LOGOS[type] || DATA_SOURCE_LOGOS.MYSQL;

  if (config.type === 'simple-icon' && typeof config.icon === 'string') {
    return (
      <SimpleIconWrapper
        path={config.icon}
        color={config.color}
        className={className}
        backgroundColor={config.backgroundColor}
      />
    );
  }

  const IconComponent = config.icon as React.ComponentType<{
    className?: string;
    style?: React.CSSProperties;
  }>;
  return (
    <IconComponent className={className} style={{ color: config.color }} />
  );
}

export function getDataSourceIcon(type: DataSourceIconType) {
  const config = DATA_SOURCE_LOGOS[type];
  if (!config) {
    const FallbackIcon = (props: { className?: string }) => (
      <IconDatabase
        className={props.className ?? 'size-6'}
        style={{ color: '#6B7280' }}
      />
    );
    FallbackIcon.displayName = 'DataSourceIconFallback';
    return FallbackIcon;
  }

  const DataSourceIcon = (props: { className?: string }) => (
    <DataSourceLogo type={type} className={props.className} />
  );
  DataSourceIcon.displayName = `DataSourceIcon(${type})`;
  return DataSourceIcon;
}
