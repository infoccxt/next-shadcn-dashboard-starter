import type { ActionType } from '@/features/ontology/types';
import type { ScenarioKind } from '@/mocks/scenario';
import { isoDays } from './_shared';
import { mockObjectTypes } from './object-types';

export const mockActionTypes: ActionType[] = Array.from({ length: 54 }).map(
  (_, idx) => {
    const kind = (
      idx % 4 === 0
        ? 'Object'
        : idx % 4 === 1
          ? 'Link'
          : idx % 4 === 2
            ? 'Webhook'
            : 'Function'
    ) as ActionType['kind'];
    const objectType = mockObjectTypes[idx % mockObjectTypes.length];

    return {
      id: `act-${idx + 1}`,
      name: `动作 ${String(idx + 1).padStart(2, '0')}`,
      apiName: `action_${idx + 1}`,
      kind,
      description: idx % 6 === 0 ? '这是一个演示文案' : undefined,
      status: idx % 10 === 0 ? 'Experimental' : 'Active',
      objectTypeId: objectType.id,
      objectTypeName: objectType.name,
      createdAt: isoDays(5 + idx),
      createdBy: idx % 3 === 0 ? 'System' : idx % 3 === 1 ? 'Platform' : 'Ops'
    };
  }
);

export function getOntologyActionTypes(kind: ScenarioKind = 'normal') {
  if (kind === 'error') {
    return { error: { message: 'Failed to load action types.' } };
  }
  if (kind === 'empty') {
    return { items: [] as ActionType[], total: 0 };
  }
  return { items: mockActionTypes, total: mockActionTypes.length };
}
