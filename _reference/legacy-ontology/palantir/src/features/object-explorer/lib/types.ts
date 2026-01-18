export type OntologyGroup = {
  id: string;
  name: string;
  count: number;
};

export type ObjectType = {
  id: string;
  name: string;
  count: number;
};

export type ExplorerScope =
  | { kind: 'all' }
  | { kind: 'group'; groupId: string }
  | { kind: 'objectType'; objectTypeId: string };

export type ObjectSearchResult = {
  id: string;
  name: string;
  type: string;
  subtitle?: string;
};

export type ObjectDetail = {
  id: string;
  name: string;
  type: string;
  star?: boolean;
  summary?: Array<{ label: string; value: string }>;
  properties: Array<{ key: string; value: string }>;
  linkTabs: Array<{
    id: string;
    label: string;
    objectTypeLabel: string;
    count: number;
    view?: 'table' | 'list';
    items: Record<string, string | number>[];
    columns: Array<{ key: string; label: string }>;
  }>;
};
