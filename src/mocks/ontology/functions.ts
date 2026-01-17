import type { Function as OntologyFunction } from '@/features/ontology/types';
import type { ScenarioKind } from '@/mocks/scenario';
import { isoDays } from './_shared';

export const mockFunctions: OntologyFunction[] = [
  {
    id: 'fn-1',
    name: 'calculateDaysSalesOutstanding',
    apiName: 'calculateDaysSalesOutstanding',
    description: '这是一个演示文案',
    repository: 'IDC / Finance',
    version: '1.0.0',
    status: 'Active',
    createdAt: isoDays(0),
    updatedAt: isoDays(10),
    inputTypes: ['String'],
    outputType: 'Number',
    inputs: [
      { name: 'clinic', type: 'String', description: 'Clinic identifier' }
    ]
  },
  {
    id: 'fn-2',
    name: 'recalculateCustomerLifetimeValue',
    apiName: 'recalculateCustomerLifetimeValue',
    repository: 'IDC / Data',
    version: '0.9.1',
    status: 'Experimental',
    createdAt: isoDays(2),
    updatedAt: isoDays(12),
    inputTypes: ['String'],
    outputType: 'Double',
    inputs: [
      { name: 'customerId', type: 'String', description: 'Target customer ID' }
    ]
  }
];

export function getOntologyFunctions(kind: ScenarioKind = 'normal') {
  if (kind === 'error') {
    return { error: { message: 'Failed to load functions.' } };
  }
  if (kind === 'empty') {
    return { items: [] as OntologyFunction[], total: 0 };
  }
  return { items: mockFunctions, total: mockFunctions.length };
}
