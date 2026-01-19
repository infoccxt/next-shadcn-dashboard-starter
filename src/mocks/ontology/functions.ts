import type { Function as OntologyFunction } from '@/features/ontology/types';
import type { ScenarioKind } from '@/mocks/scenario';
import { isoDays, generateFunctionRID } from './_shared';

export interface FunctionExecutionResult {
  status: 'success' | 'error' | 'warning' | 'timeout';
  output: string | number | boolean | null;
  error?: {
    type:
      | 'ValidationError'
      | 'TypeError'
      | 'PermissionError'
      | 'NetworkError'
      | 'NotFoundError'
      | 'TimeoutError';
    message: string;
  };
  metadata?: {
    executionTime: number;
    warnings?: string[];
    additionalInfo?: string;
  };
}

const functionUuids: Record<string, string> = {
  calculateCpuUsage: 'f1a2b3c4-d5e6-4f7a-8b9c-0d1e2f3a4b5c',
  calculateStorageUsage: 'f2b3c4d5-e6f7-5a8b-9c0d-1e2f3a4b5c6d',
  validateFirewallRule: 'f3c4d5e6-f7a8-6b9c-0d1e-2f3a4b5c6d7e',
  checkBackendHealth: 'f4d5e6f7-a8b9-7c0d-1e2f-3a4b5c6d7e8f',
  calculateRequiredCapacity: 'f5e6f7a8-b9c0-8d1e-2f3a-4b5c6d7e8f9a',
  formatIpAddress: 'f6f7a8b9-c0d1-9e2f-3a4b-5c6d7e8f9a0b',
  calculateBandwidth: 'f7a8b9c0-d1e2-0f3a-4b5c-6d7e8f9a0b1c',
  generateAssetId: 'f8b9c0d1-e2f3-1a4b-5c6d-7e8f9a0b1c2d',
  validateMacAddress: 'f9c0d1e2-f3a4-2b5c-6d7e-8f9a0b1c2d3e',
  calculatePowerUsage: 'f0d1e2f3-a4b5-3c6d-7e8f-9a0b1c2d3e4f',
  estimateTemperature: 'f1e2f3a4-b5c6-4d7e-8f9a-0b1c2d3e4f5a',
  aggregateMetrics: 'f2f3a4b5-c6d7-5e8f-9a0b-1c2d3e4f5a6b',
  encryptPassword: 'f3a4b5c6-d7e8-6f9a-0b1c-2d3e4f5a6b7c',
  parseLogEntry: 'f4b5c6d7-e8f9-7a0b-1c2d-3e4f5a6b7c8d',
  calculateUptime: 'f5c6d7e8-f9a0-8b1c-2d3e-4f5a6b7c8d9e',
  validateCidr: 'f6d7e8f9-a0b1-9c2d-3e4f-5a6b7c8d9e0f',
  convertUnit: 'f7e8f9a0-b1c2-0d3e-4f5a-6b7c8d9e0f1a',
  generateConfigHash: 'f8f9a0b1-c2d3-1e4f-5a6b-7c8d9e0f1a2b',
  calculateCostEstimate: 'f9a0b1c2-d3e4-2f5a-6b7c-8d9e0f1a2b3c',
  detectAnomaly: 'f0b1c2d3-e4f5-3a6b-7c8d-9e0f1a2b3c4d'
};

export const mockFunctions: OntologyFunction[] = [
  {
    id: 'calculateCpuUsage',
    rid: generateFunctionRID('calculateCpuUsage'),
    uuid: functionUuids.calculateCpuUsage,
    name: 'calculateCpuUsage',
    apiName: 'calculateCpuUsage',
    description: '计算服务器CPU使用率',
    repository: 'IDC/Analytics',
    version: '1.2.0',
    status: 'Active',
    createdAt: isoDays(10, 9, 15, 30),
    updatedAt: isoDays(15, 14, 22, 45),
    inputTypes: ['String'],
    outputType: 'Double',
    inputs: [{ name: 'serverId', type: 'String', description: '服务器ID' }]
  },
  {
    id: 'calculateStorageUsage',
    rid: generateFunctionRID('calculateStorageUsage'),
    uuid: functionUuids.calculateStorageUsage,
    name: 'calculateStorageUsage',
    apiName: 'calculateStorageUsage',
    description: '计算存储阵列使用率',
    repository: 'IDC/Analytics',
    version: '1.1.3',
    status: 'Active',
    createdAt: isoDays(12, 10, 20, 15),
    updatedAt: isoDays(18, 16, 35, 50),
    inputTypes: ['String'],
    outputType: 'Double',
    inputs: [{ name: 'arrayId', type: 'String', description: '存储阵列ID' }]
  },
  {
    id: 'validateFirewallRule',
    rid: generateFunctionRID('validateFirewallRule'),
    uuid: functionUuids.validateFirewallRule,
    name: 'validateFirewallRule',
    apiName: 'validateFirewallRule',
    description: '验证防火墙规则合法性',
    repository: 'IDC/Security',
    version: '2.0.1',
    status: 'Active',
    createdAt: isoDays(8, 11, 25, 40),
    updatedAt: isoDays(20, 9, 18, 22),
    inputTypes: ['String'],
    outputType: 'Boolean',
    inputs: [
      { name: 'ruleConfig', type: 'String', description: '规则配置JSON' }
    ]
  },
  {
    id: 'checkBackendHealth',
    rid: generateFunctionRID('checkBackendHealth'),
    uuid: functionUuids.checkBackendHealth,
    name: 'checkBackendHealth',
    apiName: 'checkBackendHealth',
    description: '检查负载均衡器后端服务健康状态',
    repository: 'IDC/Network',
    version: '1.5.2',
    status: 'Active',
    createdAt: isoDays(14, 8, 30, 25),
    updatedAt: isoDays(22, 15, 42, 18),
    inputTypes: ['String'],
    outputType: 'Boolean',
    inputs: [
      { name: 'backendUrl', type: 'String', description: '后端服务地址' }
    ]
  },
  {
    id: 'calculateRequiredCapacity',
    rid: generateFunctionRID('calculateRequiredCapacity'),
    uuid: functionUuids.calculateRequiredCapacity,
    name: 'calculateRequiredCapacity',
    apiName: 'calculateRequiredCapacity',
    description: '计算存储扩容所需容量',
    repository: 'IDC/Storage',
    version: '1.0.5',
    status: 'Active',
    createdAt: isoDays(16, 12, 15, 35),
    updatedAt: isoDays(24, 10, 28, 55),
    inputTypes: ['Number'],
    outputType: 'Number',
    inputs: [
      { name: 'currentUsage', type: 'Number', description: '当前使用率(%)' }
    ]
  },
  {
    id: 'formatIpAddress',
    rid: generateFunctionRID('formatIpAddress'),
    uuid: functionUuids.formatIpAddress,
    name: 'formatIpAddress',
    apiName: 'formatIpAddress',
    description: '格式化并验证IP地址',
    repository: 'IDC/Network',
    version: '2.1.0',
    status: 'Active',
    createdAt: isoDays(5, 14, 40, 10),
    updatedAt: isoDays(19, 11, 22, 33),
    inputTypes: ['String'],
    outputType: 'String',
    inputs: [{ name: 'ipAddress', type: 'String', description: '原始IP地址' }]
  },
  {
    id: 'calculateBandwidth',
    rid: generateFunctionRID('calculateBandwidth'),
    uuid: functionUuids.calculateBandwidth,
    name: 'calculateBandwidth',
    apiName: 'calculateBandwidth',
    description: '计算网络接口带宽使用',
    repository: 'IDC/Network',
    version: '1.3.4',
    status: 'Active',
    createdAt: isoDays(7, 9, 18, 45),
    updatedAt: isoDays(21, 13, 35, 28),
    inputTypes: ['String'],
    outputType: 'Double',
    inputs: [{ name: 'interfaceId', type: 'String', description: '网络接口ID' }]
  },
  {
    id: 'generateAssetId',
    rid: generateFunctionRID('generateAssetId'),
    uuid: functionUuids.generateAssetId,
    name: 'generateAssetId',
    apiName: 'generateAssetId',
    description: '生成唯一资产编号',
    repository: 'IDC/Core',
    version: '1.0.2',
    status: 'Active',
    createdAt: isoDays(9, 15, 22, 50),
    updatedAt: isoDays(17, 10, 45, 15),
    inputTypes: ['String'],
    outputType: 'String',
    inputs: [{ name: 'assetType', type: 'String', description: '资产类型' }]
  },
  {
    id: 'validateMacAddress',
    rid: generateFunctionRID('validateMacAddress'),
    uuid: functionUuids.validateMacAddress,
    name: 'validateMacAddress',
    apiName: 'validateMacAddress',
    description: '验证MAC地址格式',
    repository: 'IDC/Network',
    version: '1.2.1',
    status: 'Active',
    createdAt: isoDays(11, 13, 28, 20),
    updatedAt: isoDays(25, 8, 52, 40),
    inputTypes: ['String'],
    outputType: 'Boolean',
    inputs: [
      { name: 'macAddress', type: 'String', description: 'MAC地址字符串' }
    ]
  },
  {
    id: 'calculatePowerUsage',
    rid: generateFunctionRID('calculatePowerUsage'),
    uuid: functionUuids.calculatePowerUsage,
    name: 'calculatePowerUsage',
    apiName: 'calculatePowerUsage',
    description: '计算机房电力使用量',
    repository: 'IDC/Analytics',
    version: '2.0.0',
    status: 'Active',
    createdAt: isoDays(13, 10, 35, 30),
    updatedAt: isoDays(26, 14, 18, 25),
    inputTypes: ['Number'],
    outputType: 'Double',
    inputs: [{ name: 'deviceCount', type: 'Number', description: '设备数量' }]
  },
  {
    id: 'estimateTemperature',
    rid: generateFunctionRID('estimateTemperature'),
    uuid: functionUuids.estimateTemperature,
    name: 'estimateTemperature',
    apiName: 'estimateTemperature',
    description: '预估机房温度变化趋势',
    repository: 'IDC/Analytics',
    version: '1.4.0',
    status: 'Experimental',
    createdAt: isoDays(15, 11, 42, 15),
    updatedAt: isoDays(28, 9, 25, 50),
    inputTypes: ['Number'],
    outputType: 'Double',
    inputs: [
      { name: 'currentTemp', type: 'Number', description: '当前温度(℃)' }
    ]
  },
  {
    id: 'aggregateMetrics',
    rid: generateFunctionRID('aggregateMetrics'),
    uuid: functionUuids.aggregateMetrics,
    name: 'aggregateMetrics',
    apiName: 'aggregateMetrics',
    description: '聚合多个监控指标',
    repository: 'IDC/Analytics',
    version: '1.6.2',
    status: 'Active',
    createdAt: isoDays(6, 12, 50, 40),
    updatedAt: isoDays(23, 15, 32, 12),
    inputTypes: ['String'],
    outputType: 'String',
    inputs: [
      { name: 'metricsJson', type: 'String', description: '指标数据JSON数组' }
    ]
  },
  {
    id: 'encryptPassword',
    rid: generateFunctionRID('encryptPassword'),
    uuid: functionUuids.encryptPassword,
    name: 'encryptPassword',
    apiName: 'encryptPassword',
    description: '加密密码字符串',
    repository: 'IDC/Security',
    version: '3.0.0',
    status: 'Active',
    createdAt: isoDays(4, 16, 12, 25),
    updatedAt: isoDays(27, 11, 48, 35),
    inputTypes: ['String'],
    outputType: 'String',
    inputs: [{ name: 'plaintext', type: 'String', description: '明文密码' }]
  },
  {
    id: 'parseLogEntry',
    rid: generateFunctionRID('parseLogEntry'),
    uuid: functionUuids.parseLogEntry,
    name: 'parseLogEntry',
    apiName: 'parseLogEntry',
    description: '解析日志条目',
    repository: 'IDC/Data',
    version: '1.8.1',
    status: 'Active',
    createdAt: isoDays(17, 14, 28, 50),
    updatedAt: isoDays(29, 12, 16, 42),
    inputTypes: ['String'],
    outputType: 'String',
    inputs: [{ name: 'logLine', type: 'String', description: '日志行文本' }]
  },
  {
    id: 'calculateUptime',
    rid: generateFunctionRID('calculateUptime'),
    uuid: functionUuids.calculateUptime,
    name: 'calculateUptime',
    apiName: 'calculateUptime',
    description: '计算系统在线时长',
    repository: 'IDC/Analytics',
    version: '1.1.0',
    status: 'Active',
    createdAt: isoDays(19, 8, 33, 15),
    updatedAt: isoDays(30, 10, 29, 58),
    inputTypes: ['String'],
    outputType: 'Number',
    inputs: [
      { name: 'startTimestamp', type: 'String', description: '启动时间戳' }
    ]
  },
  {
    id: 'validateCidr',
    rid: generateFunctionRID('validateCidr'),
    uuid: functionUuids.validateCidr,
    name: 'validateCidr',
    apiName: 'validateCidr',
    description: '验证CIDR格式',
    repository: 'IDC/Network',
    version: '1.0.3',
    status: 'Active',
    createdAt: isoDays(21, 9, 45, 30),
    updatedAt: isoDays(31, 14, 55, 20),
    inputTypes: ['String'],
    outputType: 'Boolean',
    inputs: [
      { name: 'cidrNotation', type: 'String', description: 'CIDR表示法' }
    ]
  },
  {
    id: 'convertUnit',
    rid: generateFunctionRID('convertUnit'),
    uuid: functionUuids.convertUnit,
    name: 'convertUnit',
    apiName: 'convertUnit',
    description: '单位转换(GB/TB/PB等)',
    repository: 'IDC/Core',
    version: '2.2.0',
    status: 'Active',
    createdAt: isoDays(3, 13, 20, 45),
    updatedAt: isoDays(16, 11, 38, 28),
    inputTypes: ['Number', 'String'],
    outputType: 'Number',
    inputs: [
      { name: 'value', type: 'Number', description: '数值' },
      { name: 'targetUnit', type: 'String', description: '目标单位' }
    ]
  },
  {
    id: 'generateConfigHash',
    rid: generateFunctionRID('generateConfigHash'),
    uuid: functionUuids.generateConfigHash,
    name: 'generateConfigHash',
    apiName: 'generateConfigHash',
    description: '生成配置文件哈希值',
    repository: 'IDC/Core',
    version: '1.3.0',
    status: 'Active',
    createdAt: isoDays(22, 15, 12, 55),
    updatedAt: isoDays(32, 9, 44, 18),
    inputTypes: ['String'],
    outputType: 'String',
    inputs: [{ name: 'configContent', type: 'String', description: '配置内容' }]
  },
  {
    id: 'calculateCostEstimate',
    rid: generateFunctionRID('calculateCostEstimate'),
    uuid: functionUuids.calculateCostEstimate,
    name: 'calculateCostEstimate',
    apiName: 'calculateCostEstimate',
    description: '估算资源成本',
    repository: 'IDC/Finance',
    version: '1.5.0',
    status: 'Active',
    createdAt: isoDays(24, 10, 25, 35),
    updatedAt: isoDays(33, 13, 52, 45),
    inputTypes: ['String'],
    outputType: 'Double',
    inputs: [
      { name: 'resourceConfig', type: 'String', description: '资源配置JSON' }
    ]
  },
  {
    id: 'detectAnomaly',
    rid: generateFunctionRID('detectAnomaly'),
    uuid: functionUuids.detectAnomaly,
    name: 'detectAnomaly',
    apiName: 'detectAnomaly',
    description: '检测监控数据异常',
    repository: 'IDC/Analytics',
    version: '2.1.0',
    status: 'Experimental',
    createdAt: isoDays(26, 11, 38, 20),
    updatedAt: isoDays(34, 15, 27, 33),
    inputTypes: ['String'],
    outputType: 'Boolean',
    inputs: [
      { name: 'metricsData', type: 'String', description: '监控数据JSON' }
    ]
  }
];

export const mockFunctionExecutions: Record<
  string,
  Record<string, FunctionExecutionResult>
> = {
  calculateCpuUsage: {
    'srv-001': {
      status: 'success',
      output: 85.3,
      metadata: {
        executionTime: 142,
        additionalInfo: '峰值: 92%, 最近1小时平均: 78.6%'
      }
    },
    '': {
      status: 'error',
      output: null,
      error: { type: 'ValidationError', message: 'serverId 不能为空' }
    },
    'srv-999': {
      status: 'error',
      output: null,
      error: { type: 'NotFoundError', message: '服务器 srv-999 不存在' }
    },
    'srv-002': {
      status: 'success',
      output: 23.7,
      metadata: { executionTime: 128, additionalInfo: '峰值: 45%, 负载正常' }
    }
  },
  calculateStorageUsage: {
    'array-01': {
      status: 'success',
      output: 67.2,
      metadata: {
        executionTime: 235,
        additionalInfo: '剩余容量: 1.2TB, 预计3个月满'
      }
    },
    'array-03': {
      status: 'warning',
      output: 92.5,
      metadata: {
        executionTime: 198,
        warnings: ['存储使用率超过90%', '建议尽快扩容'],
        additionalInfo: '剩余容量: 0.3TB'
      }
    },
    '': {
      status: 'error',
      output: null,
      error: { type: 'ValidationError', message: 'arrayId 不能为空' }
    }
  },
  validateFirewallRule: {
    '{"allow": "0.0.0.0/0", "port": 80}': {
      status: 'success',
      output: true,
      metadata: { executionTime: 68 }
    },
    '{"allow": "192.168.1.0/24"}': {
      status: 'warning',
      output: true,
      metadata: {
        executionTime: 72,
        warnings: ['未指定端口，将使用默认端口']
      }
    },
    'invalid-json': {
      status: 'error',
      output: null,
      error: { type: 'TypeError', message: '无效的 JSON 格式' }
    },
    '{"deny": "all"}': {
      status: 'success',
      output: false,
      metadata: { executionTime: 55, additionalInfo: '规则格式错误' }
    }
  },
  checkBackendHealth: {
    'http://backend-01.local:8080': {
      status: 'success',
      output: true,
      metadata: { executionTime: 456, additionalInfo: '响应时间: 123ms, 健康' }
    },
    'http://backend-02.local:8080': {
      status: 'error',
      output: null,
      error: {
        type: 'NetworkError',
        message: '无法连接到后端服务 (连接超时)'
      },
      metadata: { executionTime: 5000 }
    },
    'http://unreachable.local': {
      status: 'timeout',
      output: null,
      error: { type: 'TimeoutError', message: '函数执行超时 (5000ms)' },
      metadata: { executionTime: 5000 }
    }
  },
  calculateRequiredCapacity: {
    '75': {
      status: 'success',
      output: 2048,
      metadata: {
        executionTime: 89,
        additionalInfo: '建议扩容至 2TB 以保持30%缓冲'
      }
    },
    '150': {
      status: 'error',
      output: null,
      error: {
        type: 'ValidationError',
        message: '使用率不能超过100%'
      }
    },
    '-10': {
      status: 'error',
      output: null,
      error: { type: 'ValidationError', message: '使用率不能为负数' }
    }
  },
  convertUnit: {
    '1024,GB': {
      status: 'success',
      output: '1.0 GB',
      metadata: { executionTime: 12 }
    },
    '2048,TB': {
      status: 'success',
      output: '2.0 TB',
      metadata: { executionTime: 15 }
    },
    'abc,GB': {
      status: 'error',
      output: null,
      error: { type: 'TypeError', message: '期望 Number, 实际为 String' }
    },
    '1024,XB': {
      status: 'error',
      output: null,
      error: { type: 'ValidationError', message: '不支持的单位: XB' }
    }
  },
  detectAnomaly: {
    '{"cpu": [45, 48, 52, 49], "mem": [60, 62, 65, 63]}': {
      status: 'success',
      output: false,
      metadata: { executionTime: 342, additionalInfo: '无异常，置信度: 94%' }
    },
    '{"cpu": [45, 48, 98, 49], "mem": [60, 62, 65, 63]}': {
      status: 'warning',
      output: true,
      metadata: {
        executionTime: 378,
        warnings: ['CPU 出现异常峰值 (98%)'],
        additionalInfo: '异常置信度: 87%'
      }
    },
    invalid: {
      status: 'error',
      output: null,
      error: { type: 'TypeError', message: '无效的 JSON 格式' }
    }
  },
  encryptPassword: {
    'MyP@ssw0rd': {
      status: 'success',
      output: '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
      metadata: { executionTime: 856, additionalInfo: 'BCrypt 加密' }
    },
    '': {
      status: 'error',
      output: null,
      error: { type: 'ValidationError', message: '密码不能为空' }
    },
    '123': {
      status: 'warning',
      output: '$2a$10$abc123def456...',
      metadata: {
        executionTime: 823,
        warnings: ['密码强度过弱，建议至少8位且包含大小写字母及数字']
      }
    }
  },
  aggregateMetrics: {
    '[{"name":"cpu","value":75},{"name":"mem","value":60}]': {
      status: 'success',
      output: '{"avg":67.5,"max":75,"min":60}',
      metadata: { executionTime: 156 }
    },
    '[{"name":"cpu"},{"name":"mem","value":60}]': {
      status: 'warning',
      output: '{"avg":60,"max":60,"min":60}',
      metadata: {
        executionTime: 189,
        warnings: ['3个指标数据缺失', '已使用默认值0填充']
      }
    }
  }
};

export function executeMockFunction(
  functionId: string,
  params: Record<string, string>
): FunctionExecutionResult {
  const functionExecutions = mockFunctionExecutions[functionId];
  if (!functionExecutions) {
    return {
      status: 'error',
      output: null,
      error: {
        type: 'NotFoundError',
        message: `函数 ${functionId} 未找到`
      }
    };
  }

  const paramsKey = Object.values(params).join(',');

  const result = functionExecutions[paramsKey];
  if (result) {
    return result;
  }

  return {
    status: 'success',
    output: Math.random() * 100,
    metadata: {
      executionTime: Math.floor(Math.random() * 500) + 50,
      additionalInfo: '使用随机模拟数据'
    }
  };
}

export function getOntologyFunctions(kind: ScenarioKind = 'normal') {
  if (kind === 'error') {
    return { error: { message: 'Failed to load functions.' } };
  }
  if (kind === 'empty') {
    return { items: [] as OntologyFunction[], total: 0 };
  }
  return { items: mockFunctions, total: mockFunctions.length };
}
