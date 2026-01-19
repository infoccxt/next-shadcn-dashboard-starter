export { getOntologyNavCounts } from './nav-counts';

export { mockObjectTypes, getOntologyObjectTypes } from './object-types';
export { mockLinkTypes, getOntologyLinkTypes } from './link-types';
export { mockActionTypes, getOntologyActionTypes } from './action-types';
export { mockFunctions, getOntologyFunctions } from './functions';
export { mockAttributes } from './attributes';
export { mockGroups, getOntologyGroups } from './groups';
export { mockObjects, getOntologyObjects } from './objects';
export { getObjectInstancesByType } from './object-instances';

export type { OntologyProperty } from './properties';
export {
  getOntologyProperties,
  getOntologyPropertyById,
  getPropertiesByObjectTypeId,
  getObjectTypeHasProperties
} from './properties';
