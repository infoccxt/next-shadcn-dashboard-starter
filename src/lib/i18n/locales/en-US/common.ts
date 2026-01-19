export const common = {
  actions: {
    create: 'Create',
    edit: 'Edit',
    delete: 'Delete',
    view: 'View',
    cancel: 'Cancel',
    confirm: 'Confirm',
    save: 'Save',
    close: 'Close',
    search: 'Search',
    filter: 'Filter',
    export: 'Export',
    import: 'Import',
    refresh: 'Refresh'
  },
  status: {
    active: 'Active',
    inactive: 'Inactive',
    experimental: 'Experimental',
    deprecated: 'Deprecated',
    draft: 'Draft'
  },
  loading: 'Loading...',
  noData: 'No data',
  error: 'Failed to load',
  success: 'Success',
  confirmDelete: 'Confirm delete?',
  confirmDisable: 'Confirm disable?',
  cannotUndo: 'This action cannot be undone',
  table: {
    selectAll: 'Select all',
    selected: '{count} selected',
    rowsPerPage: 'Rows per page',
    of: 'of',
    items: 'items'
  }
} as const;
