export const APP_LANG_STORAGE_KEY = 'APP_LANG';

export type AppLang = 'zh-CN' | 'en-US';

export const dictionaries = {
  'zh-CN': {
    app: {
      name: '企业级系统'
    },
    sidebar: {
      business: '业务',
      templates: '模板',
      comingSoon: '敬请期待',
      overview: 'Overview',
      product: 'Product'
    },
    header: {
      search: '搜索…',
      theme: '主题',
      selectTheme: '选择主题',
      themeGroups: {
        default: '默认',
        scaled: '缩放',
        mono: '等宽'
      },
      language: {
        zh: '中文',
        en: 'English'
      }
    },
    breadcrumbs: {
      home: '企业级系统',
      template: '模板'
    },
    templates: {
      overview: {
        title: '企业级系统',
        description: '综合模板：卡片、图表与区块排布示例。'
      },
      list: {
        title: '列表模板',
        description: '搜索 + 表格 + 操作列',
        createAction: '新建记录',
        filterPlaceholder: '搜索…',
        filterCategory: '分类',
        columns: {
          image: '图',
          name: '名称',
          category: '分类',
          status: '状态',
          price: '价格',
          description: '描述',
          actions: '操作'
        },
        empty: '暂无结果',
        loadError: '加载失败（Mock 场景）。'
      },
      detail: {
        tabs: {
          overview: '概览',
          activity: '动态',
          related: '关联'
        },
        actions: {
          edit: '编辑',
          disable: '停用',
          create: '新建',
          moreInfo: '更多信息',
          retry: '重试',
          cancel: '取消',
          save: '保存',
          close: '关闭'
        },
        emptyActivity: '暂无动态。',
        emptyRelated: '暂无关联项。',
        overviewCardTitle: '详情概览',
        fields: {
          id: 'ID',
          created: '创建日期'
        }
      },
      form: {
        createTitle: '新建记录',
        editTitle: '编辑记录'
      }
    },
    userMenu: {
      profile: '个人资料',
      billing: '账务',
      settings: '设置',
      newTeam: '新团队',
      notifications: '通知',
      signOut: '退出登录'
    },
    org: {
      myOrganization: 'My organization'
    },
    infobar: {
      title: '帮助',
      empty: '暂无内容',
      learnMore: '了解更多',
      sections: {
        gettingStarted: {
          title: '快速开始',
          description: '了解如何开始使用本系统模板。',
          links: {
            installation: '安装指南'
          }
        }
      }
    },
    auth: {
      signIn: '登录',
      signUp: '注册'
    },
    common: {
      view: 'View',
      edit: 'Edit'
    },
    meta: {
      description: '企业级系统模板',
      templateTitle: '模板'
    }
  },
  'en-US': {
    app: {
      name: 'Enterprise System'
    },
    sidebar: {
      business: 'Business',
      templates: 'Templates',
      comingSoon: 'Coming soon',
      overview: 'Overview',
      product: 'Product'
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
    templates: {
      overview: {
        title: 'Enterprise System',
        description: 'Composite template: cards, charts and sections.'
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
    userMenu: {
      profile: 'Profile',
      billing: 'Billing',
      settings: 'Settings',
      newTeam: 'New team',
      notifications: 'Notifications',
      signOut: 'Sign out'
    },
    org: {
      myOrganization: 'My organization'
    },
    infobar: {
      title: 'Help',
      empty: 'No content',
      learnMore: 'Learn more',
      sections: {
        gettingStarted: {
          title: 'Getting started',
          description: 'Learn how to get started with this template.',
          links: {
            installation: 'Installation guide'
          }
        }
      }
    },
    auth: {
      signIn: 'Sign in',
      signUp: 'Sign up'
    },
    common: {
      view: 'View',
      edit: 'Edit'
    },
    meta: {
      description: 'Enterprise system template',
      templateTitle: 'Template'
    }
  }
} as const;

export type Dictionary = (typeof dictionaries)['zh-CN'];

export function getDictionary(lang: AppLang): Dictionary {
  return dictionaries[lang] as unknown as Dictionary;
}

export function translate(dict: Dictionary, key: string): string {
  const value = key.split('.').reduce<unknown>((acc, part) => {
    if (
      acc &&
      typeof acc === 'object' &&
      part in (acc as Record<string, unknown>)
    ) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, dict);

  return typeof value === 'string' ? value : key;
}
