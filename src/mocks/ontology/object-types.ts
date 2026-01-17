import type { ObjectType } from '@/features/ontology/types';
import type { ScenarioKind } from '@/mocks/scenario';
import { isoDays } from './_shared';

export const mockObjectTypes: ObjectType[] = [
  {
    id: 'ot-1',
    name: '众效机构',
    apiName: 'Open/WeatherMap',
    status: 'Active',
    visibility: 'Normal',
    description: '—',
    createdAt: isoDays(21, 12, 13, 22),
    updatedAt: isoDays(21, 12, 13, 22),
    createdBy: 'system',
    attributes: []
  },
  {
    id: 'ot-2',
    name: '账单类',
    apiName: 'Stripe',
    status: 'Active',
    visibility: 'Normal',
    description: '—',
    createdAt: isoDays(20, 21, 1, 45),
    updatedAt: isoDays(20, 21, 1, 45),
    createdBy: 'system',
    attributes: []
  },
  {
    id: 'ot-3',
    name: '办公机构',
    apiName: 'GetUserBasicInfo',
    status: 'Active',
    visibility: 'Normal',
    description: '—',
    createdAt: isoDays(21, 16, 1, 2),
    updatedAt: isoDays(21, 16, 1, 2),
    createdBy: 'system',
    attributes: []
  },
  {
    id: 'ot-4',
    name: '上海机构',
    apiName: 'StripePaymentIntent',
    status: 'Active',
    visibility: 'Normal',
    description: '这是一个演示文案',
    createdAt: isoDays(21, 15, 46, 5),
    updatedAt: isoDays(21, 15, 46, 5),
    createdBy: 'system',
    attributes: []
  },
  {
    id: 'ot-5',
    name: '运维',
    apiName: 'BaiduMap',
    status: 'Experimental',
    visibility: 'Normal',
    description: '—',
    createdAt: isoDays(25, 2, 45, 6),
    updatedAt: isoDays(25, 2, 45, 6),
    createdBy: 'ops',
    attributes: []
  },
  {
    id: 'ot-6',
    name: '腾讯',
    apiName: 'UpdateProduct',
    status: 'Active',
    visibility: 'Normal',
    description: '—',
    createdAt: isoDays(25, 2, 22, 33),
    updatedAt: isoDays(25, 2, 22, 33),
    createdBy: 'system',
    attributes: []
  },
  {
    id: 'ot-7',
    name: '安全管理系统',
    apiName: 'OpenAI',
    status: 'Active',
    visibility: 'Normal',
    description: '—',
    createdAt: isoDays(21, 17, 40, 57),
    updatedAt: isoDays(21, 17, 40, 57),
    createdBy: 'security',
    attributes: []
  },
  {
    id: 'ot-8',
    name: '天津机构',
    apiName: 'SendEmail',
    status: 'Experimental',
    visibility: 'Normal',
    description: '这是一个演示文案',
    createdAt: isoDays(19, 13, 8, 18),
    updatedAt: isoDays(19, 13, 8, 18),
    createdBy: 'system',
    attributes: []
  },
  {
    id: 'ot-9',
    name: '人员管理通知系统',
    apiName: 'SendSmsVerificationCode',
    status: 'Active',
    visibility: 'Normal',
    description: '—',
    createdAt: isoDays(24, 13, 23, 33),
    updatedAt: isoDays(24, 13, 23, 33),
    createdBy: 'system',
    attributes: []
  },
  {
    id: 'ot-10',
    name: '广州机构',
    apiName: 'SendSms',
    status: 'Active',
    visibility: 'Normal',
    description: '—',
    createdAt: isoDays(24, 10, 9, 17),
    updatedAt: isoDays(24, 10, 9, 17),
    createdBy: 'system',
    attributes: []
  },
  {
    id: 'ot-11',
    name: 'IT 维护系统',
    apiName: 'CreateOrder',
    status: 'Experimental',
    visibility: 'Normal',
    description: '这是一个演示文案',
    createdAt: isoDays(26, 7, 39, 58),
    updatedAt: isoDays(26, 7, 39, 58),
    createdBy: 'it',
    attributes: []
  },
  {
    id: 'ot-12',
    name: '短信服务',
    apiName: 'Verification',
    status: 'Active',
    visibility: 'Normal',
    description: '—',
    createdAt: isoDays(19, 3, 34, 28),
    updatedAt: isoDays(19, 3, 34, 28),
    createdBy: 'system',
    attributes: []
  }
];

export function getOntologyObjectTypes(kind: ScenarioKind = 'normal') {
  if (kind === 'error') {
    return { error: { message: 'Failed to load object types.' } };
  }
  if (kind === 'empty') {
    return { items: [] as ObjectType[], total: 0 };
  }
  return { items: mockObjectTypes, total: mockObjectTypes.length };
}
