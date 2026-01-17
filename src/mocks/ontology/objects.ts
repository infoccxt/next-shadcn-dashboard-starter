import type { ScenarioKind } from '@/mocks/scenario';
import { isoDays } from './_shared';

export const mockObjects = [
  {
    id: 'obj-1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    status: 'Gold',
    updatedAt: isoDays(25)
  },
  {
    id: 'obj-2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    status: 'Silver',
    updatedAt: isoDays(26)
  }
];

export function getOntologyObjects(kind: ScenarioKind = 'normal') {
  if (kind === 'error') {
    return { error: { message: 'Failed to load objects.' } };
  }
  if (kind === 'empty') {
    return { items: [], total: 0 };
  }
  return { items: mockObjects, total: mockObjects.length };
}
