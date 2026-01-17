import type { ScenarioKind } from '@/mocks/scenario';

import { mockActionTypes } from './action-types';
import { mockAttributes } from './attributes';
import { mockFunctions } from './functions';
import { mockLinkTypes } from './link-types';
import { mockObjectTypes } from './object-types';

export function getOntologyNavCounts(kind: ScenarioKind = 'normal') {
  if (kind !== 'normal') {
    return {
      'object-types': 0,
      properties: 0,
      'link-types': 0,
      'action-types': 0,
      functions: 0
    };
  }

  return {
    'object-types': mockObjectTypes.length,
    properties: mockAttributes.length,
    'link-types': mockLinkTypes.length,
    'action-types': mockActionTypes.length,
    functions: mockFunctions.length
  };
}
