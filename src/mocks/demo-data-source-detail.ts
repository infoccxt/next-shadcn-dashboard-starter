import type { ScenarioKind } from '@/mocks/scenario';

export type TableStatus = 'pending' | 'processing' | 'completed' | 'error';

export interface DataSourceTable {
  id: string;
  name: string;
  label: string; // The text shown in the tag (e.g., "Catalog_Source...")
  rowCount: number;
  columnCount: number;
  status: TableStatus;
  updatedAt: string;
}

export interface TableColumn {
  id: string;
  originalName: string;
  dataType: string;
  aiSuggestedName: string; // Chinese Name
  aiSuggestedIdentifier: string; // English Identifier
  aiDescription: string;
}

export interface TableDetail {
  id: string;
  name: string;
  label: string; // User editable label 1
  description: string; // User editable description
  columns: TableColumn[];
  aiStatus: TableStatus;
}

const MOCK_TABLES: DataSourceTable[] = [
  {
    id: 'tb-001',
    name: 'users',
    label: 'Catalog_Source SQLite_Local_Application',
    rowCount: 12500,
    columnCount: 15,
    status: 'completed',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'tb-002',
    name: 'orders',
    label: 'PostgreSQL_User_',
    rowCount: 450000,
    columnCount: 24,
    status: 'completed',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'tb-003',
    name: 'products',
    label: 'Dataset Access_Sales_Reporting',
    rowCount: 850,
    columnCount: 12,
    status: 'processing',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'tb-004',
    name: 'transactions',
    label: 'Server_Enterprise_Data_Repo',
    rowCount: 1200000,
    columnCount: 35,
    status: 'pending',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'tb-005',
    name: 'customer_profiles',
    label: 'DB2_Customer_Relationship',
    rowCount: 5600,
    columnCount: 45,
    status: 'completed',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'tb-006',
    name: 'inventory_logs',
    label: 'Source MariaDB_Product_',
    rowCount: 89000,
    columnCount: 8,
    status: 'error',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'tb-007',
    name: 'click_events',
    label: 'Profile_Source Oracle_Financial_SQL',
    rowCount: 5000000,
    columnCount: 18,
    status: 'pending',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'tb-008',
    name: 'marketing_campaigns',
    label: 'MySQL_Production',
    rowCount: 120,
    columnCount: 14,
    status: 'completed',
    updatedAt: '2024-01-15T10:00:00Z'
  }
];

const MOCK_COLUMNS: TableColumn[] = [
  {
    id: 'col-001',
    originalName: 'user_id',
    dataType: 'INT(11)',
    aiSuggestedName: '用户ID',
    aiSuggestedIdentifier: 'userId',
    aiDescription: '系统生成的唯一用户标识符，主键'
  },
  {
    id: 'col-002',
    originalName: 'username',
    dataType: 'VARCHAR(255)',
    aiSuggestedName: '用户名',
    aiSuggestedIdentifier: 'userName',
    aiDescription: '用户登录系统的账号名称'
  },
  {
    id: 'col-003',
    originalName: 'email',
    dataType: 'VARCHAR(255)',
    aiSuggestedName: '电子邮箱',
    aiSuggestedIdentifier: 'emailAddress',
    aiDescription: '用户的联系邮箱，用于找回密码和接收通知'
  },
  {
    id: 'col-004',
    originalName: 'phone_number',
    dataType: 'VARCHAR(20)',
    aiSuggestedName: '手机号码',
    aiSuggestedIdentifier: 'phoneNumber',
    aiDescription: '用户的绑定手机号，需进行格式验证'
  },
  {
    id: 'col-005',
    originalName: 'created_at',
    dataType: 'DATETIME',
    aiSuggestedName: '创建时间',
    aiSuggestedIdentifier: 'creationTime',
    aiDescription: '该记录首次创建的时间戳'
  },
  {
    id: 'col-006',
    originalName: 'last_login',
    dataType: 'DATETIME',
    aiSuggestedName: '最后登录时间',
    aiSuggestedIdentifier: 'lastLoginTime',
    aiDescription: '用户最近一次成功登录系统的时间'
  },
  {
    id: 'col-007',
    originalName: 'status',
    dataType: 'TINYINT(1)',
    aiSuggestedName: '账号状态',
    aiSuggestedIdentifier: 'accountStatus',
    aiDescription: '0: 禁用, 1: 启用, 2: 待审核'
  },
  {
    id: 'col-008',
    originalName: 'role_id',
    dataType: 'INT(11)',
    aiSuggestedName: '角色ID',
    aiSuggestedIdentifier: 'roleId',
    aiDescription: '关联的角色表主键，决定用户权限'
  },
  {
    id: 'col-009',
    originalName: 'department_code',
    dataType: 'VARCHAR(50)',
    aiSuggestedName: '部门编码',
    aiSuggestedIdentifier: 'departmentCode',
    aiDescription: '用户所属部门的唯一编码'
  },
  {
    id: 'col-010',
    originalName: 'employee_number',
    dataType: 'VARCHAR(20)',
    aiSuggestedName: '工号',
    aiSuggestedIdentifier: 'employeeId',
    aiDescription: '企业内部员工编号'
  }
];

export function getDataSourceTables(
  dataSourceId: string,
  scenario: ScenarioKind = 'normal'
): { items: DataSourceTable[]; total: number } | { error: string } {
  if (scenario === 'error') {
    return { error: 'Failed to load tables' };
  }
  if (scenario === 'empty') {
    return { items: [], total: 0 };
  }

  // Simulate slightly different lists for different data sources if needed,
  // but for now just return the mock list
  return {
    items: MOCK_TABLES,
    total: MOCK_TABLES.length
  };
}

export function getTableDetail(
  tableId: string,
  scenario: ScenarioKind = 'normal'
): { item: TableDetail | null } | { error: string } {
  if (scenario === 'error') {
    return { error: 'Failed to load table details' };
  }

  const table = MOCK_TABLES.find((t) => t.id === tableId);
  if (!table) return { item: null };

  return {
    item: {
      id: table.id,
      name: table.name,
      label: table.label,
      description:
        'AI Generated description for ' +
        table.name +
        '. This table contains core business data regarding ' +
        table.name +
        ' entities.',
      columns: MOCK_COLUMNS,
      aiStatus: table.status
    }
  };
}
