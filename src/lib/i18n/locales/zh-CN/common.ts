export const common = {
  actions: {
    create: '新建',
    edit: '编辑',
    delete: '删除',
    view: '查看',
    cancel: '取消',
    confirm: '确认',
    save: '保存',
    close: '关闭',
    search: '搜索',
    filter: '筛选',
    export: '导出',
    import: '导入',
    refresh: '刷新'
  },
  status: {
    active: '启用',
    inactive: '停用',
    experimental: '实验性',
    deprecated: '已弃用',
    draft: '草稿'
  },
  loading: '加载中...',
  noData: '暂无数据',
  error: '加载失败',
  success: '操作成功',
  confirmDelete: '确认删除？',
  confirmDisable: '确认停用？',
  cannotUndo: '此操作无法撤销',
  table: {
    selectAll: '全选',
    selected: '已选择 {count} 项',
    rowsPerPage: '每页显示',
    of: '共',
    items: '条'
  }
} as const;
