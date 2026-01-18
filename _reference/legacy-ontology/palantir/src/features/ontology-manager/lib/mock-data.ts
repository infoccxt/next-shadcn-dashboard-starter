import {
  BoltIcon,
  ClockIcon,
  Cog6ToothIcon,
  CpuChipIcon,
  CubeIcon,
  DocumentTextIcon,
  EyeDropperIcon,
  EyeIcon,
  HeartIcon,
  LinkIcon,
  Squares2X2Icon,
  TrashIcon,
  UserGroupIcon,
  WrenchScrewdriverIcon
} from '@heroicons/react/24/outline';

import type {
  ActionTypeRow,
  FunctionRow,
  NewResourceOption,
  ObjectTypeRow,
  PropertyRow,
  RecentObjectType,
  LinkTypeRow,
  WizardObjectType,
  GroupRow,
  FunctionDetail
} from './types';
import { toCamelCase, toPascalCase } from '@/lib/ontology-api-name';

export const primaryNav = [
  {
    id: 'proposals',
    label: 'Proposals',
    active: false,
    icon: DocumentTextIcon
  },
  { id: 'history', label: 'History', active: false, icon: ClockIcon }
];

export const newResourceOptions: NewResourceOption[] = [
  {
    id: 'ontology',
    label: 'Ontology',
    description:
      'Create a new ontology to organize object types, link types, and action types',
    icon: CubeIcon
  },
  {
    id: 'object-type',
    label: 'Object type',
    description: 'Map datasets and models to object types',
    icon: CubeIcon
  },
  {
    id: 'link-type',
    label: 'Link type',
    description: 'Create relationships between object types',
    icon: LinkIcon
  },
  {
    id: 'action-type',
    label: 'Action type',
    description: 'Allow users to writeback to their ontology',
    icon: BoltIcon
  },
  {
    id: 'function',
    label: 'Function',
    description: 'Define object modifications in code',
    icon: WrenchScrewdriverIcon
  },
  {
    id: 'group',
    label: 'Group',
    description: 'Use groups to create ontology taxonomies',
    icon: UserGroupIcon,
    disabled: true
  },
  {
    id: 'shared-property',
    label: 'Shared property',
    description: 'Create properties that can be shared across object types',
    icon: EyeDropperIcon,
    disabled: true
  },
  {
    id: 'interface',
    label: 'Interface',
    description: 'Use interfaces to build against abstract types',
    icon: CpuChipIcon,
    disabled: true
  },
  {
    id: 'value-type',
    label: 'Value type',
    description: 'Define constraints that can be applied to property values',
    icon: EyeIcon,
    disabled: true
  }
];

export const resourceNav = [
  // 主资源按指定顺序
  { id: 'object-types', label: 'Object types', count: 44, icon: CubeIcon },
  { id: 'properties', label: 'Properties', count: 27, icon: Squares2X2Icon },
  { id: 'link-types', label: 'Link types', count: 50, icon: LinkIcon },
  { id: 'action-types', label: 'Action types', count: 26, icon: BoltIcon },
  {
    id: 'functions',
    label: 'Functions',
    count: 65,
    icon: WrenchScrewdriverIcon
  },
  // 其他补充资源排在后面
  { id: 'groups', label: 'Groups', count: 52, icon: UserGroupIcon },
  {
    id: 'shared-properties',
    label: 'Shared properties',
    count: 0,
    icon: EyeDropperIcon
  },
  { id: 'interfaces', label: 'Interfaces', count: 0, icon: CpuChipIcon },
  { id: 'value-types', label: 'Value types', count: 0, icon: EyeIcon }
];

export const healthNav = [
  { id: 'health-issues', label: 'Health issues', icon: HeartIcon },
  { id: 'cleanup', label: 'Cleanup', icon: TrashIcon },
  {
    id: 'ontology-config',
    label: 'Ontology configuration',
    icon: Cog6ToothIcon
  }
];

const baseObjectTypeRows: Omit<
  ObjectTypeRow,
  'apiName' | 'createdAt' | 'createdBy'
>[] = [
  {
    id: 'aip-chunk',
    name: 'Chunk',
    status: 'Experimental',
    visibility: 'Normal',
    groups: '',
    icon: 'box'
  },
  {
    id: 'aip-entity',
    name: 'Entity',
    status: 'Experimental',
    visibility: 'Normal',
    groups: '',
    icon: 'tag'
  },
  {
    id: 'customer',
    name: 'Customer',
    status: 'Experimental',
    visibility: 'Normal',
    groups: '',
    icon: 'person'
  },
  {
    id: 'dining-establishment',
    name: 'Dining Establishment',
    status: 'Active',
    visibility: 'Normal',
    groups: '',
    icon: 'building'
  },
  {
    id: 'dining-transaction',
    name: 'Dining Transaction',
    status: 'Active',
    visibility: 'Normal',
    groups: '1 group',
    icon: 'dollar'
  },
  {
    id: 'dining-transactions-clean',
    name: 'Dining Transactions Clean Polars',
    status: 'Experimental',
    visibility: 'Normal',
    icon: 'purple-square'
  },
  {
    id: 'entrance',
    name: 'Entrance',
    status: 'Active',
    visibility: 'Normal',
    icon: 'door'
  },
  {
    id: 'guest',
    name: 'Guest',
    status: 'Active',
    visibility: 'Normal',
    icon: 'person'
  },
  {
    id: 'inventory-item',
    name: 'Inventory Item',
    status: 'Experimental',
    visibility: 'Normal',
    icon: 'box'
  },
  {
    id: 'location',
    name: 'Location',
    status: 'Experimental',
    visibility: 'Normal',
    icon: 'ampersand'
  },
  {
    id: 'location-material',
    name: 'Location Material Inventory',
    status: 'Experimental',
    visibility: 'Normal',
    icon: 'building-box'
  },
  {
    id: 'material',
    name: 'Material',
    status: 'Experimental',
    visibility: 'Normal',
    icon: 'bag'
  },
  {
    id: 'menu-item',
    name: 'Menu Item',
    status: 'Active',
    visibility: 'Normal',
    groups: '1 group',
    icon: 'star'
  },
  {
    id: 'purchase-order-movement',
    name: 'Purchase Order Movement',
    status: 'Experimental',
    visibility: 'Normal',
    icon: 'arrow-right'
  },
  {
    id: 'retail-establishment',
    name: 'Retail Establishment',
    status: 'Active',
    visibility: 'Normal',
    icon: 'store'
  },
  {
    id: 'retail-transaction',
    name: 'Retail Transaction',
    status: 'Active',
    visibility: 'Normal',
    icon: 'dollar'
  },
  {
    id: 'ride',
    name: 'Ride',
    status: 'Active',
    visibility: 'Normal',
    icon: 'car'
  },
  {
    id: 'sales-order-movement',
    name: 'Sales Order Movement',
    status: 'Experimental',
    visibility: 'Normal',
    icon: 'arrow-right'
  },
  {
    id: 'sales-requirement',
    name: 'Sales Requirement',
    status: 'Experimental',
    visibility: 'Normal',
    icon: 'dollar'
  },
  {
    id: 'order',
    name: 'Order',
    status: 'Active',
    visibility: 'Normal',
    groups: '1 group',
    icon: 'tag'
  },
  {
    id: 'invoice',
    name: 'Invoice',
    status: 'Active',
    visibility: 'Normal',
    icon: 'dollar'
  },
  {
    id: 'shipment',
    name: 'Shipment',
    status: 'Active',
    visibility: 'Normal',
    icon: 'box'
  },
  {
    id: 'warehouse',
    name: 'Warehouse',
    status: 'Experimental',
    visibility: 'Normal',
    icon: 'building'
  },
  {
    id: 'supplier',
    name: 'Supplier',
    status: 'Experimental',
    visibility: 'Normal',
    icon: 'building'
  }
];

export const objectTypeRows: ObjectTypeRow[] = baseObjectTypeRows.map(
  (row) => ({
    ...row,
    apiName: toPascalCase(row.name),
    createdAt: '2024-09-12',
    createdBy: 'System'
  })
);

export const propertyRows: PropertyRow[] = [
  {
    id: 'customer-id',
    name: 'Customer Id',
    objectType: 'Customer',
    objectTypeId: 'customer',
    type: 'String',
    isPrimaryKey: true,
    status: 'Active'
  },
  {
    id: 'customer-full-name',
    name: 'Full Name',
    objectType: 'Customer',
    objectTypeId: 'customer',
    type: 'String',
    isTitle: true,
    status: 'Active'
  },
  {
    id: 'customer-email',
    name: 'Email',
    objectType: 'Customer',
    objectTypeId: 'customer',
    type: 'String',
    status: 'Active'
  },
  {
    id: 'customer-status',
    name: 'Status',
    objectType: 'Customer',
    objectTypeId: 'customer',
    type: 'String',
    status: 'Active'
  },
  {
    id: 'customer-segment',
    name: 'Segment',
    objectType: 'Customer',
    objectTypeId: 'customer',
    type: 'String',
    status: 'Experimental'
  },
  {
    id: 'customer-ltv',
    name: 'Lifetime Value',
    objectType: 'Customer',
    objectTypeId: 'customer',
    type: 'Number',
    status: 'Active'
  },
  {
    id: 'customer-created-date',
    name: 'Created Date',
    objectType: 'Customer',
    objectTypeId: 'customer',
    type: 'Date',
    status: 'Active'
  },
  {
    id: 'entrance-id',
    name: 'Entrance Id',
    objectType: 'Entrance',
    objectTypeId: 'entrance',
    type: 'String',
    isPrimaryKey: true,
    status: 'Active'
  },
  {
    id: 'entrance-name',
    name: 'Entrance Name',
    objectType: 'Entrance',
    objectTypeId: 'entrance',
    type: 'String',
    isTitle: true,
    status: 'Active'
  },
  {
    id: 'location-id',
    name: 'Location Id',
    objectType: 'Location',
    objectTypeId: 'location',
    type: 'String',
    isPrimaryKey: true,
    status: 'Experimental'
  },
  {
    id: 'location-name',
    name: 'Location Name',
    objectType: 'Location',
    objectTypeId: 'location',
    type: 'String',
    isTitle: true,
    status: 'Experimental'
  }
];

export const recentObjectTypes: RecentObjectType[] = [
  {
    id: 'entrance',
    name: 'Entrance',
    icon: 'door-arrow',
    objectCount: '55K objects',
    dependents: 0,
    description: 'Theme park entry points and access flow'
  },
  {
    id: 'ticket-discount',
    name: 'Ticket Discount',
    icon: 'tag',
    objectCount: '0 objects',
    dependents: 0,
    description: 'Ticket promotions and discount programs'
  },
  {
    id: 'menu-item',
    name: 'Menu Item',
    icon: 'star',
    objectCount: '48 objects',
    dependents: 2,
    group: 'Theme Park Dining',
    description: 'Menu catalog and pricing'
  },
  {
    id: 'dining-transaction',
    name: 'Dining Transaction',
    icon: 'dollar',
    objectCount: '43K objects',
    dependents: 2,
    group: 'Theme Park Dining',
    description: 'Dining purchase transactions and receipts'
  },
  {
    id: 'dining-establishment',
    name: 'Dining Establishment',
    icon: 'building-fork',
    objectCount: '11 objects',
    dependents: 0,
    group: 'Theme Park Dining',
    description: 'Restaurants and concession locations'
  },
  {
    id: 'chunk',
    name: '[Gena] Chunk',
    icon: 'cube',
    objectCount: '578 objects',
    dependents: 1,
    description: 'Derived document fragments for retrieval'
  },
  {
    id: 'entity',
    name: '[Gena] Entity',
    icon: 'tag',
    objectCount: '132 objects',
    dependents: 1,
    description: 'Detected named entities from ingest'
  },
  {
    id: 'order',
    name: 'Order',
    icon: 'tag',
    objectCount: '18.9K objects',
    dependents: 3,
    group: 'Commerce Core',
    description: 'Customer purchase orders and fulfillment state'
  }
];

export const favoritedObjectTypes: RecentObjectType[] = [
  {
    id: 'customer',
    name: 'Customer',
    icon: 'person',
    objectCount: '12.5K objects',
    dependents: 3,
    description: 'Customer entity with lifetime value tracking'
  },
  {
    id: 'dining-transaction',
    name: 'Dining Transaction',
    icon: 'dollar',
    objectCount: '43K objects',
    dependents: 2,
    group: 'Theme Park Dining',
    description: 'Transaction records for dining purchases'
  },
  {
    id: 'menu-item',
    name: 'Menu Item',
    icon: 'star',
    objectCount: '48 objects',
    dependents: 2,
    group: 'Theme Park Dining',
    description: 'Menu items available at dining establishments'
  },
  {
    id: 'invoice',
    name: 'Invoice',
    icon: 'dollar',
    objectCount: '6.2K objects',
    dependents: 2,
    description: 'Accounts receivable invoices and status'
  }
];

export const recentlyModifiedObjectTypes: RecentObjectType[] = [
  {
    id: 'customer',
    name: 'Customer',
    icon: 'person',
    objectCount: '12.5K objects',
    dependents: 3,
    description: 'Customer entity with lifetime value tracking'
  },
  {
    id: 'location',
    name: 'Location',
    icon: 'ampersand',
    objectCount: '8.2K objects',
    dependents: 1,
    description: 'Physical locations in the theme park'
  },
  {
    id: 'entrance',
    name: 'Entrance',
    icon: 'door-arrow',
    objectCount: '55K objects',
    dependents: 0,
    description: 'Theme park entrance points'
  },
  {
    id: 'shipment',
    name: 'Shipment',
    icon: 'box',
    objectCount: '3.4K objects',
    dependents: 2,
    description: 'Outbound shipments and tracking milestones'
  }
];

export const importantObjectTypes: RecentObjectType[] = [
  {
    id: 'customer',
    name: 'Customer',
    icon: 'person',
    objectCount: '12.5K objects',
    dependents: 3,
    description: 'Customer entity with lifetime value tracking'
  },
  {
    id: 'dining-transaction',
    name: 'Dining Transaction',
    icon: 'dollar',
    objectCount: '43K objects',
    dependents: 2,
    group: 'Theme Park Dining',
    description: 'Transaction records for dining purchases'
  },
  {
    id: 'retail-transaction',
    name: 'Retail Transaction',
    icon: 'dollar',
    objectCount: '28.3K objects',
    dependents: 1,
    description: 'Transaction records for retail purchases'
  },
  {
    id: 'warehouse',
    name: 'Warehouse',
    icon: 'building',
    objectCount: '24 objects',
    dependents: 1,
    description: 'Distribution hubs and capacity planning'
  }
];

export const favoritedGroups: GroupRow[] = [
  {
    id: 'theme-park-dining',
    name: 'Theme Park Dining',
    objectTypeCount: 3,
    objectTypes: [
      { id: 'menu-item', name: 'Menu Item', icon: 'star' },
      { id: 'dining-transaction', name: 'Dining Transaction', icon: 'dollar' },
      {
        id: 'dining-establishment',
        name: 'Dining Establishment',
        icon: 'building'
      }
    ]
  }
];

export const linkTypeRows: LinkTypeRow[] = [
  {
    id: 'entity-chunk',
    name: 'Entity -> Chunk',
    type: 'Many to many',
    source: 'Entity',
    target: 'Chunk',
    direction: 'Many to many',
    status: 'Active',
    createdAt: '2024-09-12'
  },
  {
    id: 'ticket-discount-link',
    name: 'Ticket Discount -> Transaction',
    type: 'Many to many',
    source: 'Ticket Discount',
    target: 'Dining Transaction',
    direction: 'Many to many',
    status: 'Active',
    createdAt: '2024-09-12'
  },
  {
    id: 'menu-item-transaction',
    name: 'Menu Item -> Transaction',
    type: 'One to many',
    source: 'Menu Item',
    target: 'Dining Transaction',
    direction: 'One to many',
    status: 'Active',
    createdAt: '2024-09-12'
  },
  {
    id: 'guest-transaction',
    name: 'Guest -> Transaction',
    type: 'One to many',
    source: 'Guest',
    target: 'Dining Transaction',
    direction: 'One to many',
    status: 'Active',
    createdAt: '2024-09-12'
  },
  {
    id: 'entrance-ride',
    name: 'Entrance -> Ride',
    type: 'One to many',
    source: 'Entrance',
    target: 'Ride',
    direction: 'One to many',
    status: 'Experimental',
    createdAt: '2024-09-12'
  },
  {
    id: 'customer-location',
    name: 'Location -> Customer',
    type: 'One to many',
    source: 'Location',
    target: 'Customer',
    direction: 'One to many',
    status: 'Active',
    createdAt: '2024-09-12'
  },
  {
    id: 'location-inventory-item',
    name: 'Location -> Inventory Item',
    type: 'One to many',
    source: 'Location',
    target: 'Inventory Item',
    direction: 'One to many',
    status: 'Experimental',
    createdAt: '2024-09-12'
  },
  {
    id: 'ride-retail-establishment',
    name: 'Retail Establishment -> Ride',
    type: 'One to many',
    source: 'Retail Establishment',
    target: 'Ride',
    direction: 'One to many',
    status: 'Active',
    createdAt: '2024-09-12'
  },
  {
    id: 'dining-transaction-retail-transaction',
    name: 'Dining Transaction -> Retail Transaction',
    type: 'One to one',
    source: 'Dining Transaction',
    target: 'Retail Transaction',
    direction: 'One to one',
    status: 'Experimental',
    createdAt: '2024-09-12'
  },
  {
    id: 'order-customer',
    name: 'Customer -> Order',
    type: 'One to many',
    source: 'Customer',
    target: 'Order',
    direction: 'One to many',
    status: 'Active',
    createdAt: '2024-09-12'
  },
  {
    id: 'order-shipment',
    name: 'Order -> Shipment',
    type: 'One to many',
    source: 'Order',
    target: 'Shipment',
    direction: 'One to many',
    status: 'Active',
    createdAt: '2024-09-12'
  },
  {
    id: 'supplier-material',
    name: 'Supplier -> Material',
    type: 'One to many',
    source: 'Supplier',
    target: 'Material',
    direction: 'One to many',
    status: 'Experimental',
    createdAt: '2024-09-12'
  },
  {
    id: 'warehouse-inventory-item',
    name: 'Warehouse -> Inventory Item',
    type: 'One to many',
    source: 'Warehouse',
    target: 'Inventory Item',
    direction: 'One to many',
    status: 'Active',
    createdAt: '2024-09-12'
  }
];

export const linkWizardObjectTypes: WizardObjectType[] = [
  {
    id: 'gena-flight-alert',
    name: '[Gena] Flight Alert',
    objectCountLabel: '—',
    dependentsLabel: '—',
    ontologyLabel: 'Ontologize Public Ontology',
    description: 'No description',
    properties: [
      {
        id: 'flight-id',
        name: 'Flight Id',
        type: 'String',
        badge: 'Primary key'
      },
      { id: 'alert-id', name: 'Alert Id', type: 'String' }
    ]
  },
  {
    id: 'gena-oft-flight',
    name: '[Gena] [OFT] Flight',
    objectCountLabel: '—',
    dependentsLabel: '—',
    ontologyLabel: 'Ontologize Public Ontology',
    description: 'No description',
    properties: [
      {
        id: 'flight-id',
        name: 'Flight Id',
        type: 'String',
        badge: 'Primary key'
      },
      { id: 'flight-number', name: 'Flight Number', type: 'String' }
    ]
  }
];

export const wizardObjectTypes: WizardObjectType[] = [
  {
    id: 'subway-station-entrance-issues',
    name: 'Subway Station Entrance Issues',
    objectCountLabel: '2.8K objects',
    dependentsLabel: '1 dependent',
    ontologyLabel: 'Ontologize Public Ontology',
    description: 'Track and manage subway station entrance issues',
    properties: [
      { id: 'id', name: 'Id', type: 'String', badge: 'Primary key' },
      { id: 'stationEntranceId', name: 'Station Entrance Id', type: 'String' },
      { id: 'description', name: 'Description', type: 'String' },
      { id: 'priority', name: 'Priority', type: 'String' },
      { id: 'comments', name: 'Comments', type: 'String' },
      { id: 'submittedAt', name: 'Submitted At', type: 'Date' },
      { id: 'submittedBy', name: 'Submitted By', type: 'String' },
      { id: 'stationName', name: 'Station Name', type: 'String' },
      { id: 'entranceNumber', name: 'Entrance Number', type: 'String' },
      { id: 'location', name: 'Location', type: 'String' },
      { id: 'severity', name: 'Severity', type: 'String' },
      { id: 'assignedTo', name: 'Assigned To', type: 'String' },
      { id: 'status', name: 'Status', type: 'String' },
      { id: 'resolvedAt', name: 'Resolved At', type: 'Date' },
      { id: 'category', name: 'Category', type: 'String' }
    ]
  },
  {
    id: 'gena-issue',
    name: '[Gena] Issue',
    objectCountLabel: '4.2K objects',
    dependentsLabel: '2 dependents',
    ontologyLabel: 'Ontologize Public Ontology',
    description: 'No description',
    properties: [
      {
        id: 'issue-id',
        name: 'Issue Id',
        type: 'String',
        badge: 'Primary key'
      },
      {
        id: 'issue-title',
        name: 'Issue Title',
        type: 'String',
        badge: 'Title'
      },
      { id: 'car-component', name: 'Car Component', type: 'String' },
      { id: 'car-id', name: 'Car Id', type: 'String' },
      { id: 'issue-description', name: 'Issue Description', type: 'String' },
      { id: 'manufacturer', name: 'Manufacturer', type: 'String' },
      { id: 'model', name: 'Model', type: 'String' },
      { id: 'priority', name: 'Priority', type: 'String' },
      { id: 'reported-date', name: 'Reported Date', type: 'Date' },
      { id: 'status', name: 'Status', type: 'String' },
      { id: 'assignee', name: 'Assignee', type: 'String' },
      { id: 'created-at', name: 'Created At', type: 'Date' },
      { id: 'updated-at', name: 'Updated At', type: 'Date' },
      { id: 'tags', name: 'Tags', type: 'String' },
      { id: 'severity', name: 'Severity', type: 'String' }
    ]
  },
  {
    id: 'notional-issue',
    name: '[Notional] Issue',
    objectCountLabel: '1.1K objects',
    dependentsLabel: '0 dependents',
    ontologyLabel: 'Ontologize Public Ontology',
    description: 'No description',
    properties: [
      {
        id: 'issue-id',
        name: 'Issue Id',
        type: 'String',
        badge: 'Primary key'
      },
      {
        id: 'issue-title',
        name: 'Issue Title',
        type: 'String',
        badge: 'Title'
      },
      { id: 'priority', name: 'Priority', type: 'String' },
      { id: 'status', name: 'Status', type: 'String' },
      { id: 'description', name: 'Description', type: 'String' },
      { id: 'assignee', name: 'Assignee', type: 'String' },
      { id: 'created-at', name: 'Created At', type: 'Date' },
      { id: 'updated-at', name: 'Updated At', type: 'Date' }
    ]
  },
  {
    id: 'test-issue',
    name: '[test] Issue',
    objectCountLabel: '0 objects',
    dependentsLabel: '0 dependents',
    ontologyLabel: 'Ontologize Public Ontology',
    description: 'No description',
    properties: [
      {
        id: 'issue-id',
        name: 'Issue Id',
        type: 'String',
        badge: 'Primary key'
      },
      {
        id: 'issue-title',
        name: 'Issue Title',
        type: 'String',
        badge: 'Title'
      },
      { id: 'status', name: 'Status', type: 'String' },
      { id: 'created-at', name: 'Created At', type: 'Date' }
    ]
  },
  {
    id: 'customer',
    name: 'Customer',
    objectCountLabel: '15.2K objects',
    dependentsLabel: '5 dependents',
    ontologyLabel: 'Ontologize Public Ontology',
    description: 'Customer information and details',
    properties: [
      {
        id: 'customer-id',
        name: 'Customer Id',
        type: 'String',
        badge: 'Primary key'
      },
      { id: 'name', name: 'Name', type: 'String', badge: 'Title' },
      { id: 'email', name: 'Email', type: 'String' },
      { id: 'phone', name: 'Phone', type: 'String' },
      { id: 'address', name: 'Address', type: 'String' },
      { id: 'city', name: 'City', type: 'String' },
      { id: 'state', name: 'State', type: 'String' },
      { id: 'zip-code', name: 'Zip Code', type: 'String' },
      { id: 'country', name: 'Country', type: 'String' },
      { id: 'registration-date', name: 'Registration Date', type: 'Date' },
      { id: 'last-login', name: 'Last Login', type: 'Date' },
      { id: 'status', name: 'Status', type: 'String' },
      { id: 'tier', name: 'Tier', type: 'String' },
      { id: 'total-orders', name: 'Total Orders', type: 'Number' },
      { id: 'lifetime-value', name: 'Lifetime Value', type: 'Number' }
    ]
  },
  {
    id: 'order',
    name: 'Order',
    objectCountLabel: '45.8K objects',
    dependentsLabel: '3 dependents',
    ontologyLabel: 'Ontologize Public Ontology',
    description: 'Order information and tracking',
    properties: [
      {
        id: 'order-id',
        name: 'Order Id',
        type: 'String',
        badge: 'Primary key'
      },
      { id: 'customer-id', name: 'Customer Id', type: 'String' },
      { id: 'order-date', name: 'Order Date', type: 'Date' },
      { id: 'total-amount', name: 'Total Amount', type: 'Number' },
      { id: 'status', name: 'Status', type: 'String' },
      { id: 'payment-method', name: 'Payment Method', type: 'String' },
      { id: 'shipping-address', name: 'Shipping Address', type: 'String' },
      { id: 'shipping-city', name: 'Shipping City', type: 'String' },
      { id: 'shipping-state', name: 'Shipping State', type: 'String' },
      { id: 'shipping-zip', name: 'Shipping Zip', type: 'String' },
      { id: 'tracking-number', name: 'Tracking Number', type: 'String' },
      { id: 'estimated-delivery', name: 'Estimated Delivery', type: 'Date' },
      { id: 'actual-delivery', name: 'Actual Delivery', type: 'Date' },
      { id: 'priority', name: 'Priority', type: 'String' },
      { id: 'notes', name: 'Notes', type: 'String' }
    ]
  },
  {
    id: 'product',
    name: 'Product',
    objectCountLabel: '8.5K objects',
    dependentsLabel: '4 dependents',
    ontologyLabel: 'Ontologize Public Ontology',
    description: 'Product catalog and inventory',
    properties: [
      {
        id: 'product-id',
        name: 'Product Id',
        type: 'String',
        badge: 'Primary key'
      },
      { id: 'name', name: 'Name', type: 'String', badge: 'Title' },
      { id: 'sku', name: 'SKU', type: 'String' },
      { id: 'category', name: 'Category', type: 'String' },
      { id: 'price', name: 'Price', type: 'Number' },
      { id: 'cost', name: 'Cost', type: 'Number' },
      { id: 'stock-quantity', name: 'Stock Quantity', type: 'Number' },
      { id: 'reorder-level', name: 'Reorder Level', type: 'Number' },
      { id: 'supplier', name: 'Supplier', type: 'String' },
      { id: 'description', name: 'Description', type: 'String' },
      { id: 'weight', name: 'Weight', type: 'Number' },
      { id: 'dimensions', name: 'Dimensions', type: 'String' },
      { id: 'status', name: 'Status', type: 'String' },
      { id: 'created-at', name: 'Created At', type: 'Date' },
      { id: 'updated-at', name: 'Updated At', type: 'Date' }
    ]
  },
  {
    id: 'employee',
    name: 'Employee',
    objectCountLabel: '1.2K objects',
    dependentsLabel: '2 dependents',
    ontologyLabel: 'Ontologize Public Ontology',
    description: 'Employee information and records',
    properties: [
      {
        id: 'employee-id',
        name: 'Employee Id',
        type: 'String',
        badge: 'Primary key'
      },
      { id: 'name', name: 'Name', type: 'String', badge: 'Title' },
      { id: 'email', name: 'Email', type: 'String' },
      { id: 'phone', name: 'Phone', type: 'String' },
      { id: 'department', name: 'Department', type: 'String' },
      { id: 'position', name: 'Position', type: 'String' },
      { id: 'manager-id', name: 'Manager Id', type: 'String' },
      { id: 'hire-date', name: 'Hire Date', type: 'Date' },
      { id: 'salary', name: 'Salary', type: 'Number' },
      { id: 'status', name: 'Status', type: 'String' },
      { id: 'location', name: 'Location', type: 'String' },
      { id: 'skills', name: 'Skills', type: 'String' },
      { id: 'last-review', name: 'Last Review', type: 'Date' },
      { id: 'next-review', name: 'Next Review', type: 'Date' }
    ]
  },
  {
    id: 'invoice',
    name: 'Invoice',
    objectCountLabel: '32.4K objects',
    dependentsLabel: '3 dependents',
    ontologyLabel: 'Ontologize Public Ontology',
    description: 'Invoice and billing information',
    properties: [
      {
        id: 'invoice-id',
        name: 'Invoice Id',
        type: 'String',
        badge: 'Primary key'
      },
      { id: 'customer-id', name: 'Customer Id', type: 'String' },
      { id: 'order-id', name: 'Order Id', type: 'String' },
      { id: 'invoice-date', name: 'Invoice Date', type: 'Date' },
      { id: 'due-date', name: 'Due Date', type: 'Date' },
      { id: 'amount', name: 'Amount', type: 'Number' },
      { id: 'tax', name: 'Tax', type: 'Number' },
      { id: 'total', name: 'Total', type: 'Number' },
      { id: 'status', name: 'Status', type: 'String' },
      { id: 'payment-date', name: 'Payment Date', type: 'Date' },
      { id: 'payment-method', name: 'Payment Method', type: 'String' },
      { id: 'billing-address', name: 'Billing Address', type: 'String' },
      { id: 'notes', name: 'Notes', type: 'String' },
      { id: 'created-by', name: 'Created By', type: 'String' },
      { id: 'approved-by', name: 'Approved By', type: 'String' }
    ]
  }
];

export const initialActionTypeRows: ActionTypeRow[] = [
  {
    id: 'gena-modify-issue-priority',
    name: '[Gena] Modify Issue Priority',
    kind: 'Object',
    objectType: '[Gena] Issue',
    operation: 'Modify object(s)',
    status: 'Experimental',
    createdAt: '2025-04-18',
    createdBy: 'System'
  },
  {
    id: 'gena-create-issue',
    name: '[Gena] Create Issue',
    kind: 'Object',
    objectType: '[Gena] Issue',
    operation: 'Create object; Modify object(s)',
    status: 'Active',
    createdAt: '2025-03-02',
    createdBy: 'System'
  },
  {
    id: 'gena-delete-issue',
    name: '[Gena] Delete Issue',
    kind: 'Object',
    objectType: '[Gena] Issue',
    operation: 'Delete object(s)',
    status: 'Experimental',
    createdAt: '2025-04-21',
    createdBy: 'System'
  },
  {
    id: 'gena-link-issue-to-ride',
    name: '[Gena] Link Issue to Ride',
    kind: 'Link',
    objectType: 'Ride',
    operation: 'Create link',
    status: 'Experimental',
    createdAt: '2025-02-11',
    createdBy: 'System'
  },
  {
    id: 'gena-close-issue',
    name: '[Gena] Close Issue',
    kind: 'Object',
    objectType: '[Gena] Issue',
    operation: 'Modify object(s)',
    status: 'Active',
    createdAt: '2025-01-09',
    createdBy: 'System'
  },
  {
    id: 'gena-bulk-update-location',
    name: '[Gena] Bulk Update Locations',
    kind: 'Object',
    objectType: 'Location',
    operation: 'Create object; Modify object(s); Delete object(s)',
    status: 'Experimental',
    createdAt: '2025-05-05',
    createdBy: 'System'
  },
  {
    id: 'invoice-approve',
    name: 'Approve Invoice',
    kind: 'Object',
    objectType: 'Invoice',
    operation: 'Modify object(s); Run function',
    status: 'Active',
    createdAt: '2025-02-26',
    createdBy: 'Finance'
  },
  {
    id: 'create-shipment',
    name: 'Create Shipment',
    kind: 'Object',
    objectType: 'Shipment',
    operation: 'Create object; Modify object(s)',
    status: 'Active',
    createdAt: '2025-03-14',
    createdBy: 'Supply Chain'
  },
  {
    id: 'order-to-shipment-link',
    name: 'Link Order to Shipment',
    kind: 'Link',
    objectType: 'Order',
    operation: 'Create link',
    status: 'Experimental',
    createdAt: '2025-03-28',
    createdBy: 'Supply Chain'
  },
  {
    id: 'webhook-sync-customer',
    name: 'Webhook: Sync Customer Profile',
    kind: 'Webhook',
    objectType: 'Customer',
    operation:
      'Create object; Modify object(s); Delete object(s); External webhook',
    status: 'Active',
    createdAt: '2025-01-22',
    createdBy: 'Platform'
  },
  {
    id: 'function-recalculate-ltv',
    name: 'Function: Recalculate LTV',
    kind: 'Function',
    objectType: 'Customer',
    operation: 'Run function',
    status: 'Experimental',
    createdAt: '2025-04-03',
    createdBy: 'Data Science'
  }
];

export const functionRows: FunctionRow[] = [
  {
    id: 'calculate-dso',
    name: 'calculateDaysSalesOutstanding',
    repository: 'My First Function',
    version: '1.0.0',
    status: 'Active',
    updatedAt: '2025-03-05'
  },
  {
    id: 'group-financials',
    name: 'groupFinancialData',
    repository: 'My First Function',
    version: '1.0.0',
    status: 'Experimental',
    updatedAt: '2025-03-05'
  },
  {
    id: 'recalculate-ltv',
    name: 'recalculateCustomerLifetimeValue',
    repository: 'Ontology Functions',
    version: '0.9.1',
    status: 'Experimental',
    updatedAt: '2025-04-12'
  },
  {
    id: 'compute-on-time-delivery',
    name: 'computeOnTimeDeliveryRate',
    repository: 'Supply Chain Functions',
    version: '1.1.0',
    status: 'Active',
    updatedAt: '2025-03-28'
  },
  {
    id: 'refresh-inventory-coverage',
    name: 'refreshInventoryCoverage',
    repository: 'Inventory Ops',
    version: '0.6.2',
    status: 'Experimental',
    updatedAt: '2025-02-02'
  },
  {
    id: 'sync-customer-segments',
    name: 'syncCustomerSegments',
    repository: 'Ontology Functions',
    version: '1.2.0',
    status: 'Active',
    updatedAt: '2025-05-01'
  },
  {
    id: 'generate-location-score',
    name: 'generateLocationRiskScore',
    repository: 'Risk Models',
    version: '2.0.0',
    status: 'Active',
    updatedAt: '2025-02-18'
  },
  {
    id: 'allocate-warehouse-capacity',
    name: 'allocateWarehouseCapacity',
    repository: 'Inventory Ops',
    version: '0.5.0',
    status: 'Experimental',
    updatedAt: '2025-01-14'
  },
  {
    id: 'material-forecast',
    name: 'forecastMaterialDemand',
    repository: 'Supply Chain Functions',
    version: '0.8.3',
    status: 'Experimental',
    updatedAt: '2025-01-27'
  }
];

export const functionDetails: FunctionDetail[] = [
  {
    id: 'msl0727-mark-shipments',
    name: 'msl0727MarkShipmentsForConsolidation',
    repository: 'Shipment Functions',
    source: {
      path: '/MSL0727-a75268/Learning (msl0727)/Deep Dive: Building your first Application/Rep... functions-typescript/src/index.ts',
      line: 10
    },
    inputs: [
      {
        name: 'shipments',
        type: 'Object Set of Msl0727Shipment',
        description: 'Shipments to mark for consolidation'
      }
    ],
    output: 'Unknown',
    versions: ['0.1.0'],
    createdAt: 'Thu, Sep 12, 2024, 1:26:26 PM',
    latestVersion: '0.1.0',
    objectType: 'Shipment Operations'
  },
  {
    id: 'gena-flight-incident-reporter',
    name: toCamelCase('Gena Flight Training Incident Reporter'),
    repository: 'Flight Functions',
    source: {
      path: '/Gena/Learning/Flight Training/functions-typescript/src/index.ts',
      line: 15
    },
    inputs: [
      {
        name: 'reportText',
        type: 'String',
        description: 'Text description of the flight training incident'
      }
    ],
    output: 'Object Set of FlightIncident',
    versions: ['1.0.0', '0.9.0'],
    createdAt: 'Mon, Oct 15, 2024, 10:30:00 AM',
    latestVersion: '1.0.0',
    objectType: 'Flight Training'
  },
  {
    id: 'calculate-dso-detail',
    name: 'calculateDaysSalesOutstanding',
    repository: 'My First Function',
    source: {
      path: '/Learning/Speedrun: Your First E2E AIP Workflow/functions-typescript/src/index.ts',
      line: 25
    },
    inputs: [
      {
        name: 'clinic',
        type: 'String',
        description: 'Clinic identifier (optional)'
      }
    ],
    output: 'Number',
    versions: ['1.0.0'],
    createdAt: 'Wed, Mar 5, 2025, 9:15:00 AM',
    latestVersion: '1.0.0'
  }
];

export const groupRows: GroupRow[] = [
  {
    id: 'grocery-management',
    name: 'Grocery Management',
    objectTypeCount: 4,
    objectTypes: [
      {
        id: 'grocery-purchases',
        name: '[Grocery] Purchases',
        icon: 'document'
      },
      { id: 'grocery-customer', name: '[Grocery] Customer', icon: 'person' },
      { id: 'grocery-returns', name: '[Grocery] Returns', icon: 'arrow-right' },
      { id: 'grocery-product', name: '[Grocery] Product', icon: 'box' }
    ]
  },
  {
    id: 'theme-park-dining',
    name: 'Theme Park Dining',
    objectTypeCount: 3,
    objectTypes: [
      { id: 'menu-item', name: 'Menu Item', icon: 'star' },
      { id: 'dining-transaction', name: 'Dining Transaction', icon: 'dollar' },
      {
        id: 'dining-establishment',
        name: 'Dining Establishment',
        icon: 'building'
      }
    ]
  },
  {
    id: 'supply-chain',
    name: '[Reference] Supply Chain',
    objectTypeCount: 7,
    objectTypes: [
      { id: 'location', name: 'Location', icon: 'ampersand' },
      { id: 'material', name: 'Material', icon: 'bag' },
      {
        id: 'location-material',
        name: 'Location Material Inventory',
        icon: 'building-box'
      },
      { id: 'inventory-item', name: 'Inventory Item', icon: 'box' },
      {
        id: 'purchase-order-movement',
        name: 'Purchase Order Movement',
        icon: 'arrow-right'
      },
      {
        id: 'sales-order-movement',
        name: 'Sales Order Movement',
        icon: 'arrow-right'
      },
      { id: 'sales-requirement', name: 'Sales Requirement', icon: 'dollar' }
    ]
  },
  {
    id: 'retail',
    name: 'Retail',
    objectTypeCount: 2,
    objectTypes: [
      {
        id: 'retail-establishment',
        name: 'Retail Establishment',
        icon: 'store'
      },
      { id: 'retail-transaction', name: 'Retail Transaction', icon: 'dollar' }
    ]
  },
  {
    id: 'customer-management',
    name: 'Customer Management',
    objectTypeCount: 1,
    objectTypes: [{ id: 'customer', name: 'Customer', icon: 'person' }]
  }
];
