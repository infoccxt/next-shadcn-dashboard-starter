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

export type ObjectTypeStatus = 'Active' | 'Experimental' | 'Deprecated';
export type ObjectTypeVisibility = 'Normal' | 'Hidden';

export interface ObjectType {
  id: string;
  name: string;
  apiName: string;
  status: ObjectTypeStatus;
  visibility: ObjectTypeVisibility;
  description?: string;
  icon?: string;
  color?: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  attributes: string[];
  objectCount?: number;
  dependentCount?: number;
  groupId?: string;
  groupName?: string;
  issuesCount?: number;
}

export interface Attribute {
  id: string;
  name: string;
  apiName: string;
  dataType:
    | 'String'
    | 'Integer'
    | 'Double'
    | 'Boolean'
    | 'Date'
    | 'Timestamp'
    | 'Array'
    | 'GeoPoint';
  required: boolean;
  description?: string;
  isPrimaryKey?: boolean;
  isTitle?: boolean;
  status: ObjectTypeStatus;
}

export interface LinkType {
  id: string;
  name: string;
  apiName: string;
  sourceObjectType: string;
  sourceObjectTypeId: string;
  targetObjectType: string;
  targetObjectTypeId: string;
  cardinality: 'OneToOne' | 'OneToMany' | 'ManyToMany';
  description?: string;
  status: ObjectTypeStatus;
  createdAt: string;
}

export type ActionTypeKind = 'Object' | 'Link' | 'Function' | 'Webhook';

export interface ActionParameter {
  id: string;
  apiName: string;
  displayName: string;
  dataType: string;
  required: boolean;
  description?: string;
  constraints?: {
    minLength?: number;
    maxLength?: number;
    regex?: string;
    oneOf?: string[];
  };
}

export interface ActionRule {
  id: string;
  name: string;
  condition: string;
  description?: string;
}

export interface ActionSideEffect {
  id: string;
  type: 'Notification' | 'Webhook' | 'Email';
  config: Record<string, unknown>;
}

export interface ActionType {
  id: string;
  name: string;
  apiName: string;
  kind: ActionTypeKind;
  description?: string;
  status: ObjectTypeStatus;
  objectTypeId?: string;
  objectTypeName?: string;
  createdAt: string;
  createdBy: string;
  parameters?: ActionParameter[];
  rules?: ActionRule[];
  sideEffects?: ActionSideEffect[];
}

export interface FunctionInput {
  name: string;
  type: string;
  description?: string;
}

export interface Function {
  id: string;
  name: string;
  apiName: string;
  description?: string;
  repository: string;
  version: string;
  inputTypes: string[];
  outputType: string;
  inputs: FunctionInput[];
  output?: string;
  status: ObjectTypeStatus;
  updatedAt: string;
  createdAt: string;
}

export interface OntologyGroup {
  id: string;
  name: string;
  description?: string;
  color?: string;
  objectTypeCount: number;
  objectTypes: Array<{
    id: string;
    name: string;
    icon?: string;
  }>;
}

export type NewResourceOption = {
  id: string;
  label: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  disabled?: boolean;
};
