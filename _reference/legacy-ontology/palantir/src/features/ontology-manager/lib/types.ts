import type { ComponentType, SVGProps } from 'react';

export type ActiveView =
  | 'discover'
  | 'object-types'
  | 'link-types'
  | 'action-types'
  | 'functions'
  | 'properties'
  | 'groups'
  | 'proposals'
  | 'history';

export type ObjectTypeRow = {
  id: string;
  name: string;
  status: 'Active' | 'Experimental';
  visibility: 'Normal';
  apiName: string;
  createdAt: string;
  createdBy: string;
  issues?: string;
  groups?: string;
  icon?: string;
};

export type RecentObjectType = {
  id: string;
  name: string;
  icon?: string;
  objectCount: string;
  dependents: number;
  group?: string;
  description?: string;
};

export type NewResourceOption = {
  id: string;
  label: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  disabled?: boolean;
};

export type ActionTypeKind = 'Object' | 'Link' | 'Function' | 'Webhook';

export type ActionTypeRow = {
  id: string;
  name: string;
  kind: ActionTypeKind;
  objectType?: string;
  operation?: string;
  status: 'Active' | 'Experimental';
  createdAt: string;
  createdBy: string;
};

export type FunctionRow = {
  id: string;
  name: string;
  repository: string;
  version: string;
  status: 'Active' | 'Experimental';
  updatedAt: string;
};

export type LinkTypeRow = {
  id: string;
  name: string;
  type: 'One to one' | 'One to many' | 'Many to many' | 'Many to one';
  source: string;
  target: string;
  direction: 'One to one' | 'One to many' | 'Many to many' | 'Many to one';
  status: 'Active' | 'Experimental';
  createdAt: string;
};

export type ActionWizardStep = 1 | 2 | 3 | 4;

export type WizardProperty = {
  id: string;
  name: string;
  type: 'String' | 'Number' | 'Date' | 'Boolean';
  badge?: 'Primary key' | 'Title';
};

export type WizardObjectType = {
  id: string;
  name: string;
  objectCountLabel: string;
  dependentsLabel: string;
  ontologyLabel: string;
  description?: string;
  properties: WizardProperty[];
};

export type LinkWizardStep = 1 | 2 | 3;

export type LinkRelationshipType =
  | 'object-type-foreign-keys'
  | 'join-table-dataset'
  | 'backing-object-type';

export type PropertyRow = {
  id: string;
  name: string;
  objectType: string;
  objectTypeId: string;
  type: 'String' | 'Number' | 'Date' | 'Boolean';
  isPrimaryKey?: boolean;
  isTitle?: boolean;
  status: 'Active' | 'Experimental';
};

export type GroupRow = {
  id: string;
  name: string;
  objectTypeCount: number;
  objectTypes?: Array<{
    id: string;
    name: string;
    icon?: string;
  }>;
};

export type FunctionInput = {
  name: string;
  type: string;
  description?: string;
};

export type FunctionDetail = {
  id: string;
  name: string;
  repository: string;
  source: {
    path: string;
    line: number;
  };
  inputs: FunctionInput[];
  output?: string;
  versions: string[];
  createdAt: string;
  latestVersion: string;
  description?: string;
  objectType?: string;
};
