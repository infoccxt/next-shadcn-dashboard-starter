export const ontology = {
  objectTypes: {
    title: '对象类型',
    description: '管理系统中的对象类型定义',
    createButton: '新建对象类型',
    editButton: '编辑',
    disableButton: '禁用',
    enableButton: '启用',
    columns: {
      name: '名称',
      identifier: 'API 名称',
      icon: '图标',
      description: '描述',
      createdAt: '创建时间',
      createdBy: '创建人',
      status: '状态',
      actions: '操作',
      updatedAt: '更新时间'
    },
    searchPlaceholder: '搜索名称',
    form: {
      name: '名称',
      identifier: '英文标识',
      description: '描述',
      status: '状态'
    },
    status: {
      active: '启用中',
      disabled: '已禁用',
      experimental: '实验性',
      label: '全部状态'
    },
    confirm: {
      disableTitle: '禁用对象类型',
      disableMessage: '确认禁用该对象类型吗？',
      enableTitle: '启用对象类型',
      enableMessage: '确认启用该对象类型吗？'
    },
    empty: '暂无对象类型',
    emptyDescription: '点击"新建对象类型"按钮创建第一个对象类型',
    error: '加载失败'
  },
  linkTypes: {
    title: '链接类型',
    description: '定义对象之间的关系类型',
    createButton: '新建链接类型',
    columns: {
      name: '名称',
      sourceObjectType: '起始对象类型',
      targetObjectType: '目标对象类型',
      cardinality: '基数',
      status: '状态',
      createdAt: '创建时间'
    },
    searchPlaceholder: '搜索名称',
    empty: '暂无链接类型',
    emptyDescription: '点击"新建链接类型"按钮创建第一个链接类型',
    error: '加载失败'
  },
  actionTypes: {
    title: '动作类型',
    description: '定义可在对象上执行的动作',
    createButton: '新建动作类型',
    newButton: '新建动作类型',
    columns: {
      name: '名称',
      kind: '类型',
      operation: '操作类型',
      objectType: '对象类型',
      createdBy: '创建人',
      createdAt: '创建时间',
      status: '状态',
      description: '描述',
      created: '创建时间'
    },
    searchPlaceholder: '搜索名称',
    tabs: {
      overview: '概览',
      rules: '规则',
      form: '表单'
    },
    status: {
      active: '启用',
      experimental: '实验性'
    },
    overview: '概览',
    empty: '暂无动作类型',
    emptyDescription: '点击"新建动作类型"按钮创建第一个动作类型',
    error: '加载失败'
  },
  properties: {
    title: '属性',
    description: '管理对象属性的元数据定义',
    createButton: '新建属性',
    columns: {
      name: '名称',
      apiName: 'API 名称',
      type: '类型',
      required: '必填',
      primaryKey: '主键',
      badges: '标记',
      status: '状态',
      createdAt: '创建时间'
    },
    searchPlaceholder: '搜索名称',
    filters: {
      objectType: '对象类型',
      keyType: '键与标识',
      all: '全部',
      primaryKey: '主键',
      title: '标题键'
    },
    empty: '暂无属性',
    emptyDescription: '点击"新建属性"按钮创建第一个属性',
    error: '加载失败'
  },
  functions: {
    title: '函数',
    description: '管理系统中的自定义函数',
    createButton: '新建函数',
    columns: {
      name: '名称',
      apiName: 'API 名称',
      version: '版本',
      outputType: '输出类型',
      status: '状态',
      updatedAt: '更新时间'
    },
    searchPlaceholder: '搜索名称',
    empty: '暂无函数',
    emptyDescription: '点击"新建函数"按钮创建第一个函数',
    error: '加载失败'
  },
  error: '加载失败',
  comingSoon: '敬请期待'
} as const;
