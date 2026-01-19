export const ISO_BASE = Date.UTC(2025, 11, 1, 0, 0, 0);

export function isoDays(
  daysFromBase: number,
  hour = 0,
  minute = 0,
  second = 0
) {
  const ms = ISO_BASE + daysFromBase * 86_400_000;
  const d = new Date(ms);
  d.setUTCHours(hour, minute, second, 0);
  return d.toISOString();
}

export function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function generateRID(resourceType: string, apiName: string): string {
  return `ri.ontology.${resourceType}.${apiName}`;
}

export function generateObjectTypeRID(apiName: string): string {
  return generateRID('object-type', apiName);
}

export function generateLinkTypeRID(apiName: string): string {
  return generateRID('link-type', apiName);
}

export function generatePropertyRID(apiName: string): string {
  return generateRID('property', apiName);
}

export function generateActionTypeRID(apiName: string): string {
  return generateRID('action-type', apiName);
}

export function generateFunctionRID(apiName: string): string {
  return generateRID('function', apiName);
}

export const DATA_SOURCE_IDS = {
  MYSQL_PROD_MAIN: 'ds-001',
  MYSQL_PROD_SLAVE: 'ds-002',
  MYSQL_SECURITY: 'ds-003',
  MYSQL_COMPUTE: 'ds-004',
  MYSQL_EDGE: 'ds-005',
  MYSQL_DATABASE: 'ds-006',
  MYSQL_NETWORK_MAIN: 'ds-007',
  MYSQL_NETWORK_SECURITY: 'ds-008',
  MYSQL_STORAGE: 'ds-009',
  MYSQL_MONITORING: 'ds-010',
  MYSQL_MANAGEMENT: 'ds-011',
  MYSQL_BUSINESS: 'ds-012',
  KAFKA_REALTIME: 'ds-013',
  KAFKA_APPLICATION: 'ds-014',
  KAFKA_NOTIFICATION: 'ds-015',
  ELASTICSEARCH_LOG: 'ds-016',
  S3_OBJECT_STORAGE: 'ds-017',
  HIVE_WAREHOUSE: 'ds-018',
  MILVUS_VECTOR: 'ds-019',
  STARROCKS_ANALYTICS: 'ds-020'
} as const;

export const OBJECT_TYPE_IDS = {
  BEIJING_DC: 'BeijingDataCenter',
  SHANGHAI_DC: 'ShanghaiDataCenter',
  SHENYANG_DC: 'ShenyangDataCenter',
  GUANGZHOU_DC: 'GuangzhouDataCenter',
  SHENZHEN_DC: 'ShenzhenDataCenter',
  HANGZHOU_DC: 'HangzhouDataCenter',
  NANJING_DC: 'NanjingDataCenter',
  RACK: 'Rack',
  UPS: 'UPS',
  HVAC: 'HVAC',
  ACCESS_CONTROL: 'AccessControl',
  FIRE_PROTECTION: 'FireProtection',
  PHYSICAL_SERVER: 'PhysicalServer',
  VIRTUAL_MACHINE: 'VirtualMachine',
  CONTAINER: 'Container',
  GPU_SERVER: 'GpuServer',
  EDGE_NODE: 'EdgeNode',
  DATABASE_INSTANCE: 'DatabaseInstance',
  APPLICATION_SERVICE: 'ApplicationService',
  MICROSERVICE: 'Microservice',
  CORE_SWITCH: 'CoreSwitch',
  ACCESS_SWITCH: 'AccessSwitch',
  CORE_ROUTER: 'CoreRouter',
  FIREWALL: 'Firewall',
  LOAD_BALANCER: 'LoadBalancer',
  NETWORK_INTERFACE: 'NetworkInterface',
  NETWORK_CABLE: 'NetworkCable',
  OPTICAL_MODULE: 'OpticalModule',
  STORAGE_ARRAY: 'StorageArray',
  DISK: 'Disk',
  BACKUP_SYSTEM: 'BackupSystem',
  OBJECT_STORAGE: 'ObjectStorage',
  MONITORING_SYSTEM: 'MonitoringSystem',
  ALERT_RULE: 'AlertRule',
  LOG_SYSTEM: 'LogSystem',
  CONFIG_MANAGEMENT: 'ConfigManagement',
  ASSET_MANAGEMENT: 'AssetManagement',
  SECURITY_MGMT: 'SecurityManagementSystem',
  PERSONNEL_NOTIF: 'PersonnelNotificationSystem',
  IT_MAINTENANCE: 'ITMaintenanceSystem'
} as const;

export const FUNCTION_IDS = {
  CALCULATE_CPU_USAGE: 'fn-001',
  CALCULATE_STORAGE_USAGE: 'fn-002',
  VALIDATE_FIREWALL_RULE: 'fn-003',
  CHECK_BACKEND_HEALTH: 'fn-004',
  CALCULATE_REQUIRED_CAPACITY: 'fn-005',
  FORMAT_IP_ADDRESS: 'fn-006',
  CALCULATE_BANDWIDTH: 'fn-007',
  GENERATE_ASSET_ID: 'fn-008',
  VALIDATE_MAC_ADDRESS: 'fn-009',
  CALCULATE_POWER_USAGE: 'fn-010',
  ESTIMATE_TEMPERATURE: 'fn-011',
  AGGREGATE_METRICS: 'fn-012',
  ENCRYPT_PASSWORD: 'fn-013',
  PARSE_LOG_ENTRY: 'fn-014',
  CALCULATE_UPTIME: 'fn-015',
  VALIDATE_CIDR: 'fn-016',
  CONVERT_UNIT: 'fn-017',
  GENERATE_CONFIG_HASH: 'fn-018',
  CALCULATE_COST_ESTIMATE: 'fn-019',
  DETECT_ANOMALY: 'fn-020'
} as const;
