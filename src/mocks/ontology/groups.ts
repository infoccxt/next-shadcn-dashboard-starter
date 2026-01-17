import type { OntologyGroup } from '@/features/ontology/types';
import type { ScenarioKind } from '@/mocks/scenario';
import { mockObjectTypes } from './object-types';

export const mockGroups: OntologyGroup[] = [
  {
    id: 'group-1',
    name: 'IDC 数据中心',
    description: '演示分组',
    objectTypeCount: mockObjectTypes.length,
    objectTypes: mockObjectTypes.map((ot) => ({ id: ot.id, name: ot.name }))
  }
];

export function getOntologyGroups(kind: ScenarioKind = 'normal') {
  if (kind === 'error') {
    return { error: { message: 'Failed to load groups.' } };
  }
  if (kind === 'empty') {
    return { items: [] as OntologyGroup[], total: 0 };
  }
  return { items: mockGroups, total: mockGroups.length };
}
