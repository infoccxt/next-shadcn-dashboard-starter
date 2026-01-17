import type { LinkType } from '@/features/ontology/types';
import type { ScenarioKind } from '@/mocks/scenario';
import { isoDays } from './_shared';
import { mockObjectTypes } from './object-types';

export const mockLinkTypes: LinkType[] = Array.from({ length: 38 }).map(
  (_, idx) => {
    const source = mockObjectTypes[idx % mockObjectTypes.length];
    const target = mockObjectTypes[(idx + 3) % mockObjectTypes.length];
    const cardinality = (
      idx % 3 === 0 ? 'OneToMany' : idx % 3 === 1 ? 'ManyToMany' : 'OneToOne'
    ) as LinkType['cardinality'];

    return {
      id: `link-${idx + 1}`,
      name: `${source.name} -> ${target.name}`,
      apiName: `link_${idx + 1}`,
      sourceObjectType: source.name,
      sourceObjectTypeId: source.id,
      targetObjectType: target.name,
      targetObjectTypeId: target.id,
      cardinality,
      status: idx % 9 === 0 ? 'Experimental' : 'Active',
      createdAt: isoDays(10 + idx)
    };
  }
);

export function getOntologyLinkTypes(kind: ScenarioKind = 'normal') {
  if (kind === 'error') {
    return { error: { message: 'Failed to load link types.' } };
  }
  if (kind === 'empty') {
    return { items: [] as LinkType[], total: 0 };
  }
  return { items: mockLinkTypes, total: mockLinkTypes.length };
}
