import { common } from './common';
import { ontology } from './ontology';

export const enUS = {
  app: {
    name: 'Enterprise System'
  },
  sidebar: {
    business: 'Business',
    templates: 'Templates',
    comingSoon: 'Coming soon',
    home: 'Home',
    overview: 'Overview',
    product: 'Product',
    ontology: 'Ontology',
    dataConnection: 'Data connection',
    homeShort: 'Home',
    ontologyShort: 'Onto',
    dataConnectionShort: 'Link'
  },
  header: {
    search: 'Search…',
    theme: 'Theme',
    selectTheme: 'Select theme',
    themeGroups: {
      default: 'Default',
      scaled: 'Scaled',
      mono: 'Monospaced'
    },
    language: {
      zh: '中文',
      en: 'English'
    }
  },
  breadcrumbs: {
    home: 'Enterprise System',
    template: 'Templates'
  },
  userMenu: {
    profile: 'Profile',
    billing: 'Billing',
    settings: 'Settings',
    newTeam: 'New team',
    notifications: 'Notifications',
    signOut: 'Sign out'
  },
  auth: {
    signIn: 'Sign in',
    signUp: 'Sign up'
  },
  meta: {
    description: 'Enterprise system template',
    templateTitle: 'Template'
  },
  templates: {
    overview: {
      title: 'Enterprise System',
      description: 'An ontology-first platform for enterprise data modeling.',
      heroAlt: 'Data integration and semantic modeling flow illustration',
      features: {
        connect: {
          title: 'Connect data sources',
          description:
            'Unify distributed data, break silos, parse metadata automatically, and generate semantic descriptions with AI.'
        },
        space: {
          title: 'Create ontology space',
          description:
            'Build a digital twin for your organization to host object, link, and action semantics.'
        },
        objectTypes: {
          title: 'Define object types',
          description:
            'Model real-world entities and events, establish concepts, and define object properties.'
        },
        linkTypes: {
          title: 'Define link types',
          description:
            'Create semantic relationships between objects with cardinality and constraints.'
        },
        actionTypes: {
          title: 'Define action types',
          description:
            'Package business logic into actions and functions to orchestrate automated workflows.'
        }
      },
      ontologyPreview: {
        title: 'Ontology card preview',
        description: 'Resource totals to summarize the current model scale.',
        metrics: {
          objectTypes: 'Object types',
          linkTypes: 'Link types',
          actionTypes: 'Action types',
          properties: 'Properties'
        }
      },
      states: {
        empty: 'No content yet',
        emptyDescription: 'There is no data to display at the moment.',
        error: 'Failed to load',
        errorDescription: 'Unable to load data. Please try again later.'
      }
    },
    list: {
      title: 'List template',
      description: 'Search + table + actions',
      createAction: 'Create',
      filterPlaceholder: 'Search…',
      filterCategory: 'Category',
      columns: {
        image: 'Image',
        name: 'Name',
        category: 'Category',
        status: 'Status',
        price: 'Price',
        description: 'Description',
        actions: 'Actions'
      },
      empty: 'No results',
      loadError: 'Failed to load (mock scenario).'
    },
    detail: {
      tabs: {
        overview: 'Overview',
        activity: 'Activity',
        related: 'Related'
      },
      actions: {
        edit: 'Edit',
        disable: 'Disable',
        create: 'Create',
        moreInfo: 'More info',
        retry: 'Retry',
        cancel: 'Cancel',
        save: 'Save',
        close: 'Close'
      },
      emptyActivity: 'No activity yet.',
      emptyRelated: 'No related items.',
      overviewCardTitle: 'Detail overview',
      fields: {
        id: 'ID',
        created: 'Created'
      }
    },
    form: {
      createTitle: 'Create',
      editTitle: 'Edit'
    }
  },
  common,
  ontology
} as const;
