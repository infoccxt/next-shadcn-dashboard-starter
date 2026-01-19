import type { ScenarioKind } from '@/mocks/scenario';
import type {
  DataTable,
  DataField,
  AIGeneratedData,
  TableDetail
} from './demo-data-connection';
import {
  toSmallCamelCase,
  mapSQLTypeToAttributeType
} from '@/lib/type-mapping';

export type { DataTable };

// Extended mock tables - 30 tables total
export const extendedMockTables: DataTable[] = [
  // E-commerce domain (12 tables)
  {
    id: 'tbl-001',
    name: 'users',
    dataSourceId: 'ds-001',
    status: 'completed',
    type: 'TABLE',
    rowCount: 15420,
    updatedAt: '2024-12-20T10:00:00Z',
    aiStatus: 'applied',
    aiGeneratedData: {
      basic: {
        tableName: '用户表',
        englishName: 'users',
        description:
          '存储系统用户的核心信息，包括账户认证、个人资料和权限管理相关数据'
      },
      fields: [
        {
          fieldName: 'id',
          type: 'BIGINT',
          chineseName: '用户ID',
          englishId: 'userId',
          description: '系统生成的唯一用户标识符',
          isPrimaryKey: true,
          dataType: 'Integer',
          attributeType: 'Integer'
        },
        {
          fieldName: 'uuid',
          type: 'VARCHAR(36)',
          chineseName: '全局唯一标识',
          englishId: 'uuid',
          description: 'UUID格式的全局唯一标识符',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'username',
          type: 'VARCHAR(50)',
          chineseName: '用户名',
          englishId: 'username',
          description: '用户登录使用的唯一用户名',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'email',
          type: 'VARCHAR(100)',
          chineseName: '邮箱地址',
          englishId: 'email',
          description: '用户注册和通知使用的电子邮箱',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'phone',
          type: 'VARCHAR(20)',
          chineseName: '手机号码',
          englishId: 'phoneNumber',
          description: '用户绑定的手机号码',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'password_hash',
          type: 'VARCHAR(255)',
          chineseName: '密码哈希',
          englishId: 'passwordHash',
          description: '经过加密的用户密码哈希值',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'salt',
          type: 'VARCHAR(64)',
          chineseName: '密码盐值',
          englishId: 'salt',
          description: '密码加密使用的随机盐值',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'full_name',
          type: 'VARCHAR(100)',
          chineseName: '真实姓名',
          englishId: 'fullName',
          description: '用户的真实姓名',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'nickname',
          type: 'VARCHAR(50)',
          chineseName: '昵称',
          englishId: 'nickname',
          description: '用户的显示昵称',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'avatar_url',
          type: 'TEXT',
          chineseName: '头像URL',
          englishId: 'avatarUrl',
          description: '用户头像图片的存储地址',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'gender',
          type: 'ENUM',
          chineseName: '性别',
          englishId: 'gender',
          description: '用户性别：male/female/other',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'birth_date',
          type: 'DATE',
          chineseName: '出生日期',
          englishId: 'birthDate',
          description: '用户的出生日期',
          isPrimaryKey: false,
          dataType: 'Date',
          attributeType: 'Date'
        },
        {
          fieldName: 'department_id',
          type: 'BIGINT',
          chineseName: '部门ID',
          englishId: 'departmentId',
          description: '用户所属部门的ID',
          isPrimaryKey: false,
          dataType: 'Integer',
          attributeType: 'Integer'
        },
        {
          fieldName: 'role',
          type: 'VARCHAR(20)',
          chineseName: '用户角色',
          englishId: 'role',
          description: '用户在系统中的角色：admin/user/guest',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'is_active',
          type: 'BOOLEAN',
          chineseName: '是否激活',
          englishId: 'isActive',
          description: '账户是否处于激活状态',
          isPrimaryKey: false,
          dataType: 'Boolean',
          attributeType: 'Boolean'
        },
        {
          fieldName: 'is_verified',
          type: 'BOOLEAN',
          chineseName: '是否已验证',
          englishId: 'isVerified',
          description: '邮箱/手机是否已验证',
          isPrimaryKey: false,
          dataType: 'Boolean',
          attributeType: 'Boolean'
        },
        {
          fieldName: 'last_login_at',
          type: 'TIMESTAMP',
          chineseName: '最后登录时间',
          englishId: 'lastLoginAt',
          description: '用户最后一次登录的时间',
          isPrimaryKey: false,
          dataType: 'Timestamp',
          attributeType: 'Timestamp'
        },
        {
          fieldName: 'login_count',
          type: 'INT',
          chineseName: '登录次数',
          englishId: 'loginCount',
          description: '用户累计登录次数',
          isPrimaryKey: false,
          dataType: 'Integer',
          attributeType: 'Integer'
        },
        {
          fieldName: 'created_at',
          type: 'TIMESTAMP',
          chineseName: '创建时间',
          englishId: 'createdAt',
          description: '账户创建时间',
          isPrimaryKey: false,
          dataType: 'Timestamp',
          attributeType: 'Timestamp'
        },
        {
          fieldName: 'updated_at',
          type: 'TIMESTAMP',
          chineseName: '更新时间',
          englishId: 'updatedAt',
          description: '最后更新时间',
          isPrimaryKey: false,
          dataType: 'Timestamp',
          attributeType: 'Timestamp'
        },
        {
          fieldName: 'created_by',
          type: 'BIGINT',
          chineseName: '创建人ID',
          englishId: 'createdBy',
          description: '创建该记录的用户ID',
          isPrimaryKey: false,
          dataType: 'Integer',
          attributeType: 'Integer'
        },
        {
          fieldName: 'deleted_at',
          type: 'TIMESTAMP',
          chineseName: '删除时间',
          englishId: 'deletedAt',
          description: '软删除时间戳，NULL表示未删除',
          isPrimaryKey: false,
          dataType: 'Timestamp',
          attributeType: 'Timestamp'
        }
      ],
      generatedAt: '2024-12-20T09:00:00Z'
    }
  },
  {
    id: 'tbl-002',
    name: 'orders',
    dataSourceId: 'ds-001',
    status: 'processing',
    type: 'TABLE',
    rowCount: 350120,
    updatedAt: '2024-12-20T10:05:00Z',
    aiStatus: 'applied',
    aiGeneratedData: {
      basic: {
        tableName: '订单表',
        englishName: 'orders',
        description:
          '存储用户订单信息，包括订单状态、金额、支付方式等交易核心数据'
      },
      fields: [
        {
          fieldName: 'id',
          type: 'BIGINT',
          chineseName: '订单ID',
          englishId: 'orderId',
          description: '系统生成的唯一订单标识符',
          isPrimaryKey: true,
          dataType: 'Integer',
          attributeType: 'Integer'
        },
        {
          fieldName: 'order_number',
          type: 'VARCHAR(50)',
          chineseName: '订单编号',
          englishId: 'orderNumber',
          description: '用户可见的订单编号',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'user_id',
          type: 'BIGINT',
          chineseName: '用户ID',
          englishId: 'userId',
          description: '下单用户的ID，关联用户表',
          isPrimaryKey: false,
          dataType: 'Integer',
          attributeType: 'Integer'
        },
        {
          fieldName: 'status',
          type: 'VARCHAR(20)',
          chineseName: '订单状态',
          englishId: 'status',
          description: '订单当前状态：pending/paid/shipped/completed/cancelled',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'total_amount',
          type: 'DECIMAL(10,2)',
          chineseName: '订单总额',
          englishId: 'totalAmount',
          description: '订单商品总金额',
          isPrimaryKey: false,
          dataType: 'Double',
          attributeType: 'Double'
        },
        {
          fieldName: 'discount_amount',
          type: 'DECIMAL(10,2)',
          chineseName: '优惠金额',
          englishId: 'discountAmount',
          description: '订单优惠折扣金额',
          isPrimaryKey: false,
          dataType: 'Double',
          attributeType: 'Double'
        },
        {
          fieldName: 'shipping_fee',
          type: 'DECIMAL(10,2)',
          chineseName: '运费',
          englishId: 'shippingFee',
          description: '订单配送运费',
          isPrimaryKey: false,
          dataType: 'Double',
          attributeType: 'Double'
        },
        {
          fieldName: 'final_amount',
          type: 'DECIMAL(10,2)',
          chineseName: '实付金额',
          englishId: 'finalAmount',
          description: '用户实际支付金额',
          isPrimaryKey: false,
          dataType: 'Double',
          attributeType: 'Double'
        },
        {
          fieldName: 'payment_method',
          type: 'VARCHAR(20)',
          chineseName: '支付方式',
          englishId: 'paymentMethod',
          description: '订单支付方式：alipay/wechat/card',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'payment_status',
          type: 'VARCHAR(20)',
          chineseName: '支付状态',
          englishId: 'paymentStatus',
          description: '支付状态：unpaid/paid/refunded',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'paid_at',
          type: 'TIMESTAMP',
          chineseName: '支付时间',
          englishId: 'paidAt',
          description: '订单支付完成时间',
          isPrimaryKey: false,
          dataType: 'Timestamp',
          attributeType: 'Timestamp'
        },
        {
          fieldName: 'shipping_address',
          type: 'TEXT',
          chineseName: '收货地址',
          englishId: 'shippingAddress',
          description: '订单收货详细地址',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'shipping_phone',
          type: 'VARCHAR(20)',
          chineseName: '收货电话',
          englishId: 'shippingPhone',
          description: '收货人联系电话',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'receiver_name',
          type: 'VARCHAR(50)',
          chineseName: '收货人姓名',
          englishId: 'receiverName',
          description: '订单收货人姓名',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'shipped_at',
          type: 'TIMESTAMP',
          chineseName: '发货时间',
          englishId: 'shippedAt',
          description: '订单发货时间',
          isPrimaryKey: false,
          dataType: 'Timestamp',
          attributeType: 'Timestamp'
        },
        {
          fieldName: 'completed_at',
          type: 'TIMESTAMP',
          chineseName: '完成时间',
          englishId: 'completedAt',
          description: '订单完成时间',
          isPrimaryKey: false,
          dataType: 'Timestamp',
          attributeType: 'Timestamp'
        },
        {
          fieldName: 'cancelled_at',
          type: 'TIMESTAMP',
          chineseName: '取消时间',
          englishId: 'cancelledAt',
          description: '订单取消时间',
          isPrimaryKey: false,
          dataType: 'Timestamp',
          attributeType: 'Timestamp'
        },
        {
          fieldName: 'notes',
          type: 'TEXT',
          chineseName: '订单备注',
          englishId: 'notes',
          description: '用户备注信息',
          isPrimaryKey: false,
          dataType: 'String',
          attributeType: 'String'
        },
        {
          fieldName: 'created_at',
          type: 'TIMESTAMP',
          chineseName: '创建时间',
          englishId: 'createdAt',
          description: '订单创建时间',
          isPrimaryKey: false,
          dataType: 'Timestamp',
          attributeType: 'Timestamp'
        },
        {
          fieldName: 'updated_at',
          type: 'TIMESTAMP',
          chineseName: '更新时间',
          englishId: 'updatedAt',
          description: '订单最后更新时间',
          isPrimaryKey: false,
          dataType: 'Timestamp',
          attributeType: 'Timestamp'
        }
      ],
      generatedAt: '2024-12-20T09:10:00Z'
    }
  },
  {
    id: 'tbl-003',
    name: 'products',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 4500,
    updatedAt: '2024-12-20T10:10:00Z'
  },
  {
    id: 'tbl-004',
    name: 'categories',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 120,
    updatedAt: '2024-12-20T10:15:00Z'
  },
  {
    id: 'tbl-005',
    name: 'cart_items',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 89000,
    updatedAt: '2024-12-20T10:20:00Z'
  },
  {
    id: 'tbl-007',
    name: 'suppliers',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 85,
    updatedAt: '2024-12-20T10:30:00Z'
  },
  {
    id: 'tbl-008',
    name: 'inventory',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 4500,
    updatedAt: '2024-12-20T10:35:00Z'
  },
  {
    id: 'tbl-009',
    name: 'shipments',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 78000,
    updatedAt: '2024-12-20T10:40:00Z'
  },
  {
    id: 'tbl-010',
    name: 'payments',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 340000,
    updatedAt: '2024-12-20T10:45:00Z'
  },
  {
    id: 'tbl-011',
    name: 'coupons',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 500,
    updatedAt: '2024-12-20T10:50:00Z'
  },
  {
    id: 'tbl-012',
    name: 'addresses',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 28000,
    updatedAt: '2024-12-20T10:55:00Z'
  },

  // Content Management (8 tables)
  {
    id: 'tbl-013',
    name: 'articles',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 12000,
    updatedAt: '2024-12-20T11:00:00Z'
  },
  {
    id: 'tbl-014',
    name: 'comments',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 150000,
    updatedAt: '2024-12-20T11:05:00Z'
  },
  {
    id: 'tbl-015',
    name: 'tags',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 800,
    updatedAt: '2024-12-20T11:10:00Z'
  },
  {
    id: 'tbl-016',
    name: 'media_files',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 35000,
    updatedAt: '2024-12-20T11:15:00Z'
  },
  {
    id: 'tbl-017',
    name: 'authors',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 450,
    updatedAt: '2024-12-20T11:20:00Z'
  },
  {
    id: 'tbl-018',
    name: 'content_categories',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 65,
    updatedAt: '2024-12-20T11:25:00Z'
  },
  {
    id: 'tbl-019',
    name: 'permissions',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 120,
    updatedAt: '2024-12-20T11:30:00Z'
  },
  {
    id: 'tbl-020',
    name: 'audit_logs',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 2500000,
    updatedAt: '2024-12-20T11:35:00Z'
  },

  // Analytics/Reporting (6 tables)
  {
    id: 'tbl-021',
    name: 'user_analytics',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'VIEW',
    rowCount: 15000,
    updatedAt: '2024-12-20T11:40:00Z'
  },
  {
    id: 'tbl-022',
    name: 'sales_report',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'VIEW',
    rowCount: 8500,
    updatedAt: '2024-12-20T11:45:00Z'
  },
  {
    id: 'tbl-023',
    name: 'product_performance',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'VIEW',
    rowCount: 4500,
    updatedAt: '2024-12-20T11:50:00Z'
  },
  {
    id: 'tbl-024',
    name: 'traffic_stats',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 850000,
    updatedAt: '2024-12-20T11:55:00Z'
  },
  {
    id: 'tbl-025',
    name: 'conversion_funnel',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'VIEW',
    rowCount: 125000,
    updatedAt: '2024-12-20T12:00:00Z'
  },
  {
    id: 'tbl-026',
    name: 'revenue_summary',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'VIEW',
    rowCount: 3600,
    updatedAt: '2024-12-20T12:05:00Z'
  },

  // System/Infrastructure (4 tables)
  {
    id: 'tbl-027',
    name: 'system_config',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 85,
    updatedAt: '2024-12-20T12:10:00Z'
  },
  {
    id: 'tbl-028',
    name: 'error_logs',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 450000,
    updatedAt: '2024-12-20T12:15:00Z'
  },
  {
    id: 'tbl-029',
    name: 'notifications',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 680000,
    updatedAt: '2024-12-20T12:20:00Z'
  },
  {
    id: 'tbl-030',
    name: 'scheduled_jobs',
    dataSourceId: 'ds-001',
    status: 'pending',
    type: 'TABLE',
    rowCount: 250,
    updatedAt: '2024-12-20T12:25:00Z'
  }
];

// Extended column definitions with 18-22 fields per table
export const extendedMockColumns: Record<string, DataField[]> = {
  'tbl-001': [
    // users table - 22 fields
    {
      id: 'col-001-01',
      name: 'id',
      type: 'BIGINT',
      aiChineseName: '用户ID',
      aiEnglishId: 'userId',
      aiDescription: '系统生成的唯一用户标识符',
      isPrimaryKey: true
    },
    {
      id: 'col-001-02',
      name: 'uuid',
      type: 'VARCHAR(36)',
      aiChineseName: '全局唯一标识',
      aiEnglishId: 'uuid',
      aiDescription: 'UUID格式的全局唯一标识符'
    },
    {
      id: 'col-001-03',
      name: 'username',
      type: 'VARCHAR(50)',
      aiChineseName: '用户名',
      aiEnglishId: 'username',
      aiDescription: '用户登录使用的唯一用户名'
    },
    {
      id: 'col-001-04',
      name: 'email',
      type: 'VARCHAR(100)',
      aiChineseName: '邮箱地址',
      aiEnglishId: 'email',
      aiDescription: '用户注册和通知使用的电子邮箱'
    },
    {
      id: 'col-001-05',
      name: 'phone',
      type: 'VARCHAR(20)',
      aiChineseName: '手机号码',
      aiEnglishId: 'phoneNumber',
      aiDescription: '用户绑定的手机号码'
    },
    {
      id: 'col-001-06',
      name: 'password_hash',
      type: 'VARCHAR(255)',
      aiChineseName: '密码哈希',
      aiEnglishId: 'passwordHash',
      aiDescription: '经过加密的用户密码哈希值'
    },
    {
      id: 'col-001-07',
      name: 'salt',
      type: 'VARCHAR(64)',
      aiChineseName: '密码盐值',
      aiEnglishId: 'salt',
      aiDescription: '密码加密使用的随机盐值'
    },
    {
      id: 'col-001-08',
      name: 'full_name',
      type: 'VARCHAR(100)',
      aiChineseName: '真实姓名',
      aiEnglishId: 'fullName',
      aiDescription: '用户的真实姓名'
    },
    {
      id: 'col-001-09',
      name: 'nickname',
      type: 'VARCHAR(50)',
      aiChineseName: '昵称',
      aiEnglishId: 'nickname',
      aiDescription: '用户的显示昵称'
    },
    {
      id: 'col-001-10',
      name: 'avatar_url',
      type: 'TEXT',
      aiChineseName: '头像URL',
      aiEnglishId: 'avatarUrl',
      aiDescription: '用户头像图片的存储地址'
    },
    {
      id: 'col-001-11',
      name: 'gender',
      type: 'ENUM',
      aiChineseName: '性别',
      aiEnglishId: 'gender',
      aiDescription: '用户性别：male/female/other'
    },
    {
      id: 'col-001-12',
      name: 'birth_date',
      type: 'DATE',
      aiChineseName: '出生日期',
      aiEnglishId: 'birthDate',
      aiDescription: '用户的出生日期'
    },
    {
      id: 'col-001-13',
      name: 'department_id',
      type: 'BIGINT',
      aiChineseName: '部门ID',
      aiEnglishId: 'departmentId',
      aiDescription: '用户所属部门的ID'
    },
    {
      id: 'col-001-14',
      name: 'role',
      type: 'VARCHAR(20)',
      aiChineseName: '用户角色',
      aiEnglishId: 'role',
      aiDescription: '用户在系统中的角色：admin/user/guest'
    },
    {
      id: 'col-001-15',
      name: 'is_active',
      type: 'BOOLEAN',
      aiChineseName: '是否激活',
      aiEnglishId: 'isActive',
      aiDescription: '账户是否处于激活状态'
    },
    {
      id: 'col-001-16',
      name: 'is_verified',
      type: 'BOOLEAN',
      aiChineseName: '是否已验证',
      aiEnglishId: 'isVerified',
      aiDescription: '邮箱/手机是否已验证'
    },
    {
      id: 'col-001-17',
      name: 'last_login_at',
      type: 'TIMESTAMP',
      aiChineseName: '最后登录时间',
      aiEnglishId: 'lastLoginAt',
      aiDescription: '用户最后一次登录的时间'
    },
    {
      id: 'col-001-18',
      name: 'login_count',
      type: 'INT',
      aiChineseName: '登录次数',
      aiEnglishId: 'loginCount',
      aiDescription: '用户累计登录次数'
    },
    {
      id: 'col-001-19',
      name: 'created_at',
      type: 'TIMESTAMP',
      aiChineseName: '创建时间',
      aiEnglishId: 'createdAt',
      aiDescription: '账户创建时间'
    },
    {
      id: 'col-001-20',
      name: 'updated_at',
      type: 'TIMESTAMP',
      aiChineseName: '更新时间',
      aiEnglishId: 'updatedAt',
      aiDescription: '最后更新时间'
    },
    {
      id: 'col-001-21',
      name: 'created_by',
      type: 'BIGINT',
      aiChineseName: '创建人ID',
      aiEnglishId: 'createdBy',
      aiDescription: '创建该记录的用户ID'
    },
    {
      id: 'col-001-22',
      name: 'deleted_at',
      type: 'TIMESTAMP',
      aiChineseName: '删除时间',
      aiEnglishId: 'deletedAt',
      aiDescription: '软删除时间戳，NULL表示未删除'
    }
  ]

  // More table column definitions... (continuing in next edit)
};

export function getExtendedDataSourceTables(
  dataSourceId: string,
  scenario: ScenarioKind = 'normal'
): { items: DataTable[]; total: number } | { error: string } {
  if (scenario === 'error') {
    return { error: 'Failed to load tables' };
  }

  if (scenario === 'empty') {
    return { items: [], total: 0 };
  }

  const tables = extendedMockTables.filter(
    (t) => t.dataSourceId === dataSourceId
  );

  return {
    items: tables,
    total: tables.length
  };
}

export function getExtendedTableDetail(
  tableId: string,
  scenario: ScenarioKind = 'normal'
): { item: TableDetail | null } | { error: string } {
  if (scenario === 'error') return { error: 'Failed to load table detail' };

  const table = extendedMockTables.find((t) => t.id === tableId);
  if (!table) return { item: null };

  let fields =
    extendedMockColumns[tableId] || generateDefaultFields(table.name, tableId);

  if (table.aiStatus !== 'applied') {
    fields = fields.map((field) => ({
      ...field,
      aiChineseName: undefined,
      aiEnglishId: undefined,
      aiDescription: undefined,
      attributeType: undefined
    }));
  }

  return {
    item: {
      ...table,
      description: `Data table for ${table.name} containing operational records.`,
      fields: fields
    }
  };
}

// Helper function to generate default fields if not defined
function generateDefaultFields(
  tableName: string,
  tableId: string
): DataField[] {
  const { mapSQLTypeToAttributeType } = require('@/lib/type-mapping');
  return [
    {
      id: `${tableId}-01`,
      name: 'id',
      type: 'BIGINT',
      aiChineseName: '主键ID',
      aiEnglishId: 'id',
      aiDescription: '自动生成的主键标识符',
      isPrimaryKey: true,
      attributeType: mapSQLTypeToAttributeType('BIGINT')
    },
    {
      id: `${tableId}-02`,
      name: 'name',
      type: 'VARCHAR(100)',
      aiChineseName: '名称',
      aiEnglishId: 'name',
      aiDescription: `${tableName}的名称字段`,
      attributeType: mapSQLTypeToAttributeType('VARCHAR(100)')
    },
    {
      id: `${tableId}-03`,
      name: 'description',
      type: 'TEXT',
      aiChineseName: '描述',
      aiEnglishId: 'description',
      aiDescription: '详细描述信息',
      attributeType: mapSQLTypeToAttributeType('TEXT')
    },
    {
      id: `${tableId}-04`,
      name: 'status',
      type: 'TINYINT',
      aiChineseName: '状态',
      aiEnglishId: 'status',
      aiDescription: '状态标识：0-禁用，1-启用',
      attributeType: mapSQLTypeToAttributeType('TINYINT')
    },
    {
      id: `${tableId}-05`,
      name: 'created_at',
      type: 'TIMESTAMP',
      aiChineseName: '创建时间',
      aiEnglishId: 'createdAt',
      aiDescription: '记录创建时间',
      attributeType: mapSQLTypeToAttributeType('TIMESTAMP')
    },
    {
      id: `${tableId}-06`,
      name: 'updated_at',
      type: 'TIMESTAMP',
      aiChineseName: '更新时间',
      aiEnglishId: 'updatedAt',
      aiDescription: '最后更新时间',
      attributeType: mapSQLTypeToAttributeType('TIMESTAMP')
    }
  ];
}
