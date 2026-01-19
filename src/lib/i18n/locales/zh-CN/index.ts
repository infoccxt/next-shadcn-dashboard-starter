import { common } from './common';
import { ontology } from './ontology';

export const zhCN = {
  app: {
    name: '企业级系统'
  },
  sidebar: {
    business: '业务',
    templates: '模板',
    comingSoon: '敬请期待',
    home: '首页',
    overview: '概览',
    product: 'Product',
    ontology: '本体',
    dataConnection: '数据连接',
    homeShort: '首页',
    ontologyShort: '本体',
    dataConnectionShort: '连接'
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
  userMenu: {
    profile: '个人资料',
    billing: '账务',
    settings: '设置',
    newTeam: '新团队',
    notifications: '通知',
    signOut: '退出登录'
  },
  auth: {
    signIn: '登录',
    signUp: '注册'
  },
  meta: {
    description: '企业级系统模板',
    templateTitle: '模板'
  },
  templates: {
    overview: {
      title: '企业级系统',
      description: '以本体为核心的企业级数据与语义建模平台。',
      heroAlt: '数据连接与语义建模流程示意图',
      features: {
        connect: {
          title: '连接数据源',
          description:
            '将分散数据汇聚至平台，打通数据孤岛，自动解析元数据并 AI 生成语义化描述。'
        },
        space: {
          title: '创建本体空间',
          description:
            '创建组织的数字孪生，容纳对象类型、链接类型、动作类型的语义容器。'
        },
        objectTypes: {
          title: '定义对象类型',
          description:
            '建模现实世界的实体与事件，建立业务概念模型，定义对象属性。'
        },
        linkTypes: {
          title: '定义链接类型',
          description:
            '建立对象之间的语义关系，定义链接的基数与约束，编织业务关联网络。'
        },
        actionTypes: {
          title: '定义动作类型',
          description:
            '封装业务操作与逻辑，定义动作类型与函数，编排自动化工作流，让数据驱动智能决策与行动。'
        }
      },
      ontologyPreview: {
        title: '本体卡片预览',
        description: '统计资源数目，快速了解当前模型规模。',
        metrics: {
          objectTypes: '对象类型',
          linkTypes: '链接类型',
          actionTypes: '动作类型',
          properties: '属性'
        }
      },
      states: {
        empty: '暂无内容',
        emptyDescription: '当前暂无可展示的数据。',
        error: '加载失败',
        errorDescription: '数据加载失败，请稍后再试。'
      }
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
  common,
  ontology
} as const;
