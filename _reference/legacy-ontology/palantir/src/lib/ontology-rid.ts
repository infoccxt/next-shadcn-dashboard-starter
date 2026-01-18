export type OntologyRidType =
  | 'ontology'
  | 'object-type'
  | 'property'
  | 'action-type'
  | 'link-type';

const hashSeed = (seed: string) => {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return hash || 1;
};

const buildUuid = (seed: string) => {
  let state = hashSeed(seed);
  let hex = '';
  for (let i = 0; i < 4; i += 1) {
    state = (state * 1664525 + 1013904223) >>> 0;
    hex += state.toString(16).padStart(8, '0');
  }
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
};

export const buildOntologyRid = (type: OntologyRidType, seed: string) =>
  `ri.ontology.main.${type}.${buildUuid(seed)}`;
