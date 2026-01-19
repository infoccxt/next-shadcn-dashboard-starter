export const ontology = {
  objectTypes: {
    title: 'Object Types',
    description: 'Manage object type definitions in the system',
    createButton: 'New Object Type',
    editButton: 'Edit',
    disableButton: 'Disable',
    enableButton: 'Enable',
    columns: {
      name: 'Name',
      identifier: 'API Name',
      icon: 'Icon',
      description: 'Description',
      createdAt: 'Created At',
      createdBy: 'Created By',
      status: 'Status',
      actions: 'Actions',
      updatedAt: 'Updated'
    },
    searchPlaceholder: 'Search name',
    form: {
      name: 'Name',
      identifier: 'Identifier',
      description: 'Description',
      status: 'Status'
    },
    status: {
      active: 'Active',
      disabled: 'Disabled',
      experimental: 'Experimental',
      label: 'All Status'
    },
    confirm: {
      disableTitle: 'Disable Object Type',
      disableMessage: 'Are you sure you want to disable this object type?',
      enableTitle: 'Enable Object Type',
      enableMessage: 'Are you sure you want to enable this object type?'
    },
    empty: 'No object types',
    emptyDescription:
      'Click "New Object Type" to create your first object type',
    error: 'Failed to load'
  },
  linkTypes: {
    title: 'Link Types',
    description: 'Define relationship types between objects',
    createButton: 'New Link Type',
    columns: {
      name: 'Name',
      sourceObjectType: 'Source Object Type',
      targetObjectType: 'Target Object Type',
      cardinality: 'Cardinality',
      status: 'Status',
      createdAt: 'Created At'
    },
    searchPlaceholder: 'Search name',
    empty: 'No link types',
    emptyDescription: 'Click "New Link Type" to create your first link type',
    error: 'Failed to load'
  },
  actionTypes: {
    title: 'Action Types',
    description: 'Define actions that can be performed on objects',
    createButton: 'New Action Type',
    newButton: 'New Action Type',
    columns: {
      name: 'Name',
      kind: 'Kind',
      operation: 'Operation',
      objectType: 'Object Type',
      createdBy: 'Created By',
      createdAt: 'Created At',
      status: 'Status',
      description: 'Description',
      created: 'Created'
    },
    searchPlaceholder: 'Search name',
    tabs: {
      overview: 'Overview',
      rules: 'Rules',
      form: 'Form'
    },
    status: {
      active: 'Active',
      experimental: 'Experimental'
    },
    overview: 'Overview',
    empty: 'No action types',
    emptyDescription:
      'Click "New Action Type" to create your first action type',
    error: 'Failed to load'
  },
  properties: {
    title: 'Properties',
    description: 'Manage metadata definitions for object attributes',
    createButton: 'New Property',
    columns: {
      name: 'Name',
      apiName: 'API Name',
      type: 'Type',
      required: 'Required',
      primaryKey: 'Primary Key',
      badges: 'Badges',
      status: 'Status',
      createdAt: 'Created At'
    },
    searchPlaceholder: 'Search name',
    filters: {
      objectType: 'Object Type',
      keyType: 'Key Type',
      all: 'All',
      primaryKey: 'Primary Key',
      title: 'Title Key'
    },
    empty: 'No properties',
    emptyDescription: 'Click "New Property" to create your first property',
    error: 'Failed to load'
  },
  functions: {
    title: 'Functions',
    description: 'Manage custom functions in the system',
    createButton: 'New Function',
    columns: {
      name: 'Name',
      apiName: 'API Name',
      version: 'Version',
      outputType: 'Output Type',
      status: 'Status',
      updatedAt: 'Updated At'
    },
    searchPlaceholder: 'Search name',
    empty: 'No functions',
    emptyDescription: 'Click "New Function" to create your first function',
    error: 'Failed to load'
  },
  error: 'Failed to load',
  comingSoon: 'Coming soon'
} as const;
