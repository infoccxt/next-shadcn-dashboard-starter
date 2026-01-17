import type { ScenarioKind } from '@/mocks/scenario';

export type OntologyProperty = {
  id: string;
  name: string;
  objectType: string;
  objectTypeId: string;
  type: 'String' | 'Number' | 'Date' | 'Boolean';
  isPrimaryKey?: boolean;
  isTitle?: boolean;
  status: 'Active' | 'Experimental';
};

const baseProperties: OntologyProperty[] = [
  {
    id: 'customer-id',
    name: 'Customer Id',
    objectType: '众效机构',
    objectTypeId: 'ot-1',
    type: 'String',
    isPrimaryKey: true,
    status: 'Active'
  },
  {
    id: 'customer-full-name',
    name: 'Full Name',
    objectType: '众效机构',
    objectTypeId: 'ot-1',
    type: 'String',
    isTitle: true,
    status: 'Active'
  },
  {
    id: 'customer-email',
    name: 'Email',
    objectType: '众效机构',
    objectTypeId: 'ot-1',
    type: 'String',
    status: 'Active'
  },
  {
    id: 'customer-status',
    name: 'Status',
    objectType: '众效机构',
    objectTypeId: 'ot-1',
    type: 'String',
    status: 'Active'
  },
  {
    id: 'customer-segment',
    name: 'Segment',
    objectType: '众效机构',
    objectTypeId: 'ot-1',
    type: 'String',
    status: 'Experimental'
  },
  {
    id: 'customer-ltv',
    name: 'Lifetime Value',
    objectType: '众效机构',
    objectTypeId: 'ot-1',
    type: 'Number',
    status: 'Active'
  },
  {
    id: 'customer-created-date',
    name: 'Created Date',
    objectType: '众效机构',
    objectTypeId: 'ot-1',
    type: 'Date',
    status: 'Active'
  },
  {
    id: 'product-id',
    name: 'Product Id',
    objectType: '账单类',
    objectTypeId: 'ot-2',
    type: 'String',
    isPrimaryKey: true,
    status: 'Active'
  },
  {
    id: 'product-name',
    name: 'Product Name',
    objectType: '账单类',
    objectTypeId: 'ot-2',
    type: 'String',
    isTitle: true,
    status: 'Active'
  },
  {
    id: 'product-price',
    name: 'Price',
    objectType: '账单类',
    objectTypeId: 'ot-2',
    type: 'Number',
    status: 'Active'
  },
  {
    id: 'order-id',
    name: 'Order Id',
    objectType: '办公机构',
    objectTypeId: 'ot-3',
    type: 'String',
    isPrimaryKey: true,
    status: 'Active'
  },
  {
    id: 'order-date',
    name: 'Order Date',
    objectType: '办公机构',
    objectTypeId: 'ot-3',
    type: 'Date',
    status: 'Active'
  },
  {
    id: 'order-total',
    name: 'Total Amount',
    objectType: '办公机构',
    objectTypeId: 'ot-3',
    type: 'Number',
    status: 'Active'
  }
];

export function getOntologyProperties(kind: ScenarioKind = 'normal') {
  if (kind === 'error') {
    return { error: { message: 'Failed to load properties.' } };
  }
  if (kind === 'empty') {
    return { items: [] as OntologyProperty[], total: 0 };
  }
  return { items: baseProperties, total: baseProperties.length };
}

export function getOntologyPropertyById(
  id: string,
  kind: ScenarioKind = 'normal'
) {
  if (kind === 'error') {
    return { error: { message: 'Failed to load property.' } };
  }
  if (kind === 'empty') {
    return { property: null };
  }
  const property = baseProperties.find((p) => p.id === id) ?? null;
  return { property };
}
