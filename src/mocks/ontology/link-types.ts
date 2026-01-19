import type { LinkType } from '@/features/ontology/types';
import type { ScenarioKind } from '@/mocks/scenario';
import { isoDays, generateLinkTypeRID } from './_shared';
import { mockObjectTypes } from './object-types';

const findObjectType = (apiName: string) =>
  mockObjectTypes.find((ot) => ot.apiName === apiName);

const linkTypeUuids: Record<string, string> = {
  locatedIn: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
  deployedIn: 'b2c3d4e5-f6a7-5b8c-9d0e-1f2a3b4c5d6e',
  hostedOn: 'c3d4e5f6-a7b8-6c9d-0e1f-2a3b4c5d6e7f',
  runsOn: 'd4e5f6a7-b8c9-7d0e-1f2a-3b4c5d6e7f8a',
  belongsTo: 'e5f6a7b8-c9d0-8e1f-2a3b-4c5d6e7f8a9b',
  powersTo: 'f6a7b8c9-d0e1-9f2a-3b4c-5d6e7f8a9b0c',
  cools: 'a7b8c9d0-e1f2-0a3b-4c5d-6e7f8a9b0c1d',
  connectsTo: 'b8c9d0e1-f2a3-1b4c-5d6e-7f8a9b0c1d2e',
  routesTo: 'c9d0e1f2-a3b4-2c5d-6e7f-8a9b0c1d2e3f',
  protects: 'd0e1f2a3-b4c5-3d6e-7f8a-9b0c1d2e3f4a',
  loadBalances: 'e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b',
  mounts: 'f2a3b4c5-d6e7-5f8a-9b0c-1d2e3f4a5b6c',
  contains: 'a3b4c5d6-e7f8-6a9b-0c1d-2e3f4a5b6c7d',
  backupTo: 'b4c5d6e7-f8a9-7b0c-1d2e-3f4a5b6c7d8e',
  runsOnServer: 'c5d6e7f8-a9b0-8c1d-2e3f-4a5b6c7d8e9f',
  providesInterface: 'd6e7f8a9-b0c1-9d2e-3f4a-5b6c7d8e9f0a',
  connectedBy: 'e7f8a9b0-c1d2-0e3f-4a5b-6c7d8e9f0a1b',
  usesModule: 'f8a9b0c1-d2e3-1f4a-5b6c-7d8e9f0a1b2c',
  monitors: 'a9b0c1d2-e3f4-2a5b-6c7d-8e9f0a1b2c3d',
  triggers: 'b0c1d2e3-f4a5-3b6c-7d8e-9f0a1b2c3d4e',
  collectsLogs: 'c1d2e3f4-a5b6-4c7d-8e9f-0a1b2c3d4e5f',
  deploysApp: 'd2e3f4a5-b6c7-5d8e-9f0a-1b2c3d4e5f6a',
  registersTo: 'e3f4a5b6-c7d8-6e9f-0a1b-2c3d4e5f6a7b',
  managesConfig: 'f4a5b6c7-d8e9-7f0a-1b2c-3d4e5f6a7b8c',
  associatesAsset: 'a5b6c7d8-e9f0-8a1b-2c3d-4e5f6a7b8c9d',
  edgeAccess: 'b6c7d8e9-f0a1-9b2c-3d4e-5f6a7b8c9d0e',
  managesSecurity: 'c7d8e9f0-a1b2-0c3d-4e5f-6a7b8c9d0e1f',
  notifiesPersonnel: 'd8e9f0a1-b2c3-1d4e-5f6a-7b8c9d0e1f2a'
};

const createLinkType = (
  apiName: string,
  name: string,
  sourceApiName: string,
  targetApiName: string,
  cardinality: LinkType['cardinality'],
  status: LinkType['status'],
  daysAgo: [number, number, number, number]
): LinkType => {
  const source = findObjectType(sourceApiName);
  const target = findObjectType(targetApiName);

  if (!source || !target) {
    throw new Error(
      `Object types not found: ${sourceApiName}, ${targetApiName}`
    );
  }

  return {
    id: apiName,
    rid: generateLinkTypeRID(apiName),
    uuid: linkTypeUuids[apiName],
    name,
    apiName,
    sourceObjectType: source.name,
    sourceObjectTypeId: source.id,
    sourceObjectTypeIcon: source.icon,
    sourceObjectTypeColor: source.color,
    targetObjectType: target.name,
    targetObjectTypeId: target.id,
    targetObjectTypeIcon: target.icon,
    targetObjectTypeColor: target.color,
    cardinality,
    status,
    createdAt: isoDays(...daysAgo)
  };
};

export const mockLinkTypes: LinkType[] = [
  createLinkType(
    'locatedIn',
    '位于',
    'PhysicalServer',
    'BeijingDataCenter',
    'ManyToOne',
    'Active',
    [15, 10, 30, 15]
  ),
  createLinkType(
    'deployedIn',
    '部署在',
    'PhysicalServer',
    'Rack',
    'ManyToOne',
    'Active',
    [14, 9, 22, 40]
  ),
  createLinkType(
    'hostedOn',
    '托管于',
    'VirtualMachine',
    'PhysicalServer',
    'ManyToOne',
    'Active',
    [13, 14, 18, 22]
  ),
  createLinkType(
    'runsOn',
    '运行在',
    'Container',
    'VirtualMachine',
    'ManyToOne',
    'Active',
    [12, 11, 45, 33]
  ),
  createLinkType(
    'belongsTo',
    '属于',
    'Rack',
    'BeijingDataCenter',
    'ManyToOne',
    'Active',
    [11, 8, 12, 55]
  ),
  createLinkType(
    'powersTo',
    '供电于',
    'UPS',
    'Rack',
    'OneToMany',
    'Active',
    [10, 15, 28, 17]
  ),
  createLinkType(
    'cools',
    '制冷',
    'HVAC',
    'BeijingDataCenter',
    'ManyToOne',
    'Active',
    [9, 13, 42, 8]
  ),
  createLinkType(
    'connectsTo',
    '连接到',
    'AccessSwitch',
    'CoreSwitch',
    'ManyToOne',
    'Active',
    [8, 9, 17, 29]
  ),
  createLinkType(
    'routesTo',
    '路由至',
    'CoreSwitch',
    'CoreRouter',
    'ManyToOne',
    'Active',
    [7, 16, 33, 44]
  ),
  createLinkType(
    'protects',
    '防护',
    'Firewall',
    'CoreRouter',
    'OneToOne',
    'Active',
    [6, 11, 20, 52]
  ),
  createLinkType(
    'loadBalances',
    '负载均衡',
    'LoadBalancer',
    'PhysicalServer',
    'OneToMany',
    'Active',
    [5, 14, 55, 11]
  ),
  createLinkType(
    'mounts',
    '挂载',
    'PhysicalServer',
    'StorageArray',
    'ManyToOne',
    'Active',
    [4, 10, 28, 37]
  ),
  createLinkType(
    'contains',
    '包含',
    'StorageArray',
    'Disk',
    'OneToMany',
    'Active',
    [3, 8, 41, 19]
  ),
  createLinkType(
    'backupTo',
    '备份至',
    'DatabaseInstance',
    'BackupSystem',
    'ManyToOne',
    'Active',
    [2, 15, 12, 48]
  ),
  createLinkType(
    'runsOnServer',
    '运行于',
    'DatabaseInstance',
    'PhysicalServer',
    'ManyToOne',
    'Active',
    [1, 12, 35, 27]
  ),
  createLinkType(
    'providesInterface',
    '提供接口',
    'CoreSwitch',
    'NetworkInterface',
    'OneToMany',
    'Active',
    [16, 9, 48, 33]
  ),
  createLinkType(
    'connectedBy',
    '通过连线',
    'NetworkInterface',
    'NetworkCable',
    'ManyToMany',
    'Active',
    [17, 7, 22, 15]
  ),
  createLinkType(
    'usesModule',
    '使用光模块',
    'NetworkInterface',
    'OpticalModule',
    'OneToOne',
    'Active',
    [18, 14, 31, 42]
  ),
  createLinkType(
    'monitors',
    '监控',
    'MonitoringSystem',
    'PhysicalServer',
    'OneToMany',
    'Active',
    [19, 11, 17, 28]
  ),
  createLinkType(
    'triggers',
    '触发',
    'AlertRule',
    'MonitoringSystem',
    'ManyToOne',
    'Active',
    [20, 13, 44, 51]
  ),
  createLinkType(
    'collectsLogs',
    '收集日志',
    'LogSystem',
    'ApplicationService',
    'OneToMany',
    'Active',
    [21, 8, 29, 36]
  ),
  createLinkType(
    'deploysApp',
    '部署应用',
    'PhysicalServer',
    'ApplicationService',
    'OneToMany',
    'Active',
    [22, 15, 52, 19]
  ),
  createLinkType(
    'registersTo',
    '注册到',
    'Microservice',
    'ApplicationService',
    'ManyToOne',
    'Active',
    [23, 10, 38, 44]
  ),
  createLinkType(
    'managesConfig',
    '管理配置',
    'ConfigManagement',
    'ApplicationService',
    'OneToMany',
    'Active',
    [24, 12, 21, 57]
  ),
  createLinkType(
    'associatesAsset',
    '资产关联',
    'AssetManagement',
    'PhysicalServer',
    'OneToOne',
    'Active',
    [25, 9, 47, 12]
  ),
  createLinkType(
    'edgeAccess',
    '边缘接入',
    'EdgeNode',
    'CoreRouter',
    'ManyToOne',
    'Active',
    [26, 16, 33, 28]
  ),
  createLinkType(
    'managesSecurity',
    '安全管理',
    'SecurityManagementSystem',
    'Firewall',
    'OneToMany',
    'Active',
    [27, 11, 24, 45]
  ),
  createLinkType(
    'notifiesPersonnel',
    '通知人员',
    'AlertRule',
    'PersonnelNotificationSystem',
    'ManyToOne',
    'Active',
    [28, 14, 58, 33]
  )
];

export function getOntologyLinkTypes(kind: ScenarioKind = 'normal') {
  if (kind === 'error') {
    return { error: { message: 'Failed to load link types.' } };
  }
  if (kind === 'empty') {
    return { items: [] as LinkType[], total: 0 };
  }
  return { items: mockLinkTypes, total: mockLinkTypes.length };
}
