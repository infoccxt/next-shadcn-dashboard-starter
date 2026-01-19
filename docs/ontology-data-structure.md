# 本体数据结构规范

本文档定义了本体(Ontology)模块中对象类型(ObjectType)和属性(Property)之间的数据关系和规范。

## 核心概念

### 对象类型 (ObjectType)

对象类型是本体模型的核心实体,代表一类业务对象。类似于数据库中的"表"或面向对象编程中的"类"。

**文件位置**: `src/mocks/ontology/object-types.ts`

**核心字段**:

```typescript
interface ObjectType {
  id: string; // 唯一标识,格式: 'ot-{number}'
  name: string; // 显示名称,如: '交换机', '服务器'
  apiName: string; // API 名称,驼峰命名,如: 'NetworkSwitch'
  status: ObjectTypeStatus;
  visibility: ObjectTypeVisibility;
  description?: string;
  icon?: string;
  color?: string; // Tailwind class,如: 'bg-success'
  createdAt: string; // ISO 8601 格式
  updatedAt: string;
  createdBy: string;
  attributes: string[]; // 属性 ID 列表
}
```

### 属性 (Property)

属性是对象类型的字段定义,代表对象类型的数据结构 schema。类似于数据库表中的"列"或类中的"属性"。

**文件位置**: `src/mocks/ontology/properties.ts`

**核心字段**:

```typescript
interface OntologyProperty {
  id: string; // 唯一标识,格式: 'prop-{objectTypeId}-{sequence}'
  name: string; // 显示名称,如: 'Switch ID', 'IP Address'
  apiName: string; // API 名称,驼峰命名,如: 'switchId', 'ipAddress'
  objectType: string; // 所属对象类型名称(冗余字段,用于显示)
  objectTypeId: string; // 所属对象类型 ID,外键引用
  dataType: PropertyDataType;
  isPrimaryKey?: boolean; // 是否主键
  isTitle?: boolean; // 是否标题字段
  required?: boolean; // 是否必填
  description?: string;
  status: 'Active' | 'Experimental';
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}
```

## 数据关系

### 一对多关系

- **一个对象类型** → **多个属性**
- 对象类型通过 `id` 字段与属性的 `objectTypeId` 字段建立关联
- 这是标准的父子关系,类似于数据库外键

### 关系图示

```
ObjectType (ot-1: 交换机)
  ├── Property (prop-ot1-001: Switch ID)
  ├── Property (prop-ot1-002: Switch Name)
  ├── Property (prop-ot1-003: IP Address)
  ├── Property (prop-ot1-004: Port Count)
  └── Property (prop-ot1-005: Firmware Version)

ObjectType (ot-2: 服务器)
  ├── Property (prop-ot2-001: Server ID)
  ├── Property (prop-ot2-002: Server Name)
  ├── Property (prop-ot2-003: CPU Cores)
  └── Property (prop-ot2-004: Memory GB)
```

## 数据约束规则

### 1. ID 命名规范

**对象类型 ID**:

- 格式: `ot-{number}`
- 示例: `ot-1`, `ot-2`, `ot-42`

**属性 ID**:

- 格式: `prop-{objectTypeId}-{sequence}`
- 示例:
  - `prop-ot1-001` (交换机的第1个属性)
  - `prop-ot1-002` (交换机的第2个属性)
  - `prop-ot2-001` (服务器的第1个属性)

### 2. 外键一致性

**关键规则**: 属性的 `objectTypeId` 必须引用存在的对象类型 `id`

✅ **正确示例**:

```typescript
// object-types.ts
{ id: 'ot-1', name: '交换机', ... }

// properties.ts
{
  id: 'prop-ot1-001',
  objectType: '交换机',      // 显示名称,与对象类型的 name 一致
  objectTypeId: 'ot-1',      // 外键,必须存在
  ...
}
```

❌ **错误示例**:

```typescript
// properties.ts
{
  objectTypeId: 'ot-999',    // ❌ 不存在的对象类型
  ...
}
```

### 3. 冗余字段规范

为了优化查询性能,属性包含冗余字段 `objectType` (对象类型名称):

```typescript
{
  objectType: '交换机',        // 冗余字段,直接显示用
  objectTypeId: 'ot-1',       // 规范外键,关联查询用
}
```

**注意**: 当对象类型的 `name` 更新时,需要同步更新所有关联属性的 `objectType` 字段。

### 4. 数据类型映射

属性的 `dataType` 支持以下类型:

```typescript
type PropertyDataType =
  | 'String' // 字符串
  | 'Number' // 数字(通用)
  | 'Integer' // 整数
  | 'Double' // 浮点数
  | 'Date' // 日期
  | 'Timestamp' // 时间戳
  | 'Boolean'; // 布尔值
```

### 5. 特殊标记字段

每个对象类型应该有:

- **恰好一个** `isPrimaryKey: true` 的属性(主键)
- **恰好一个** `isTitle: true` 的属性(标题字段,用于显示)

示例:

```typescript
// 对象类型: 交换机 (ot-1)
[
  {
    id: 'prop-ot1-001',
    name: 'Switch ID',
    isPrimaryKey: true,    // 主键
    ...
  },
  {
    id: 'prop-ot1-002',
    name: 'Switch Name',
    isTitle: true,         // 标题字段
    ...
  },
  // 其他属性...
]
```

## 查询函数规范

### 获取对象类型的所有属性

```typescript
import { getPropertiesByObjectTypeId } from '@/mocks/ontology';

const result = getPropertiesByObjectTypeId('ot-1', 'normal');
if ('items' in result) {
  console.log(result.items); // 该对象类型的所有属性
}
```

### 检查对象类型是否有属性

```typescript
import { getObjectTypeHasProperties } from '@/mocks/ontology';

const hasProperties = getObjectTypeHasProperties('ot-1');
console.log(hasProperties); // true/false
```

### 获取所有属性(支持过滤)

```typescript
import { getOntologyProperties } from '@/mocks/ontology';

const result = getOntologyProperties('normal');
if ('items' in result) {
  // 客户端过滤特定对象类型
  const filtered = result.items.filter((p) => p.objectTypeId === 'ot-1');
}
```

## Mock 数据文件组织

```
src/mocks/ontology/
├── _shared.ts           # 共享工具函数(如 isoDays)
├── index.ts             # 统一导出
├── object-types.ts      # 对象类型数据
├── properties.ts        # 属性数据
├── link-types.ts        # 链接类型数据
├── action-types.ts      # 动作类型数据
└── ...
```

### 跨文件引用规范

**规则**: 属性数据需要引用对象类型数据

```typescript
// properties.ts
import { mockObjectTypes } from './object-types';
import { isoDays } from './_shared';

// 可以使用 mockObjectTypes 来验证外键一致性
const properties: OntologyProperty[] = [
  {
    id: 'prop-ot1-001',
    objectType: mockObjectTypes[0].name,     // 引用真实名称
    objectTypeId: mockObjectTypes[0].id,     // 引用真实 ID
    ...
  }
];
```

**禁止**: 循环依赖

- ❌ `object-types.ts` 不应 import `properties.ts`
- ✅ `properties.ts` 可以 import `object-types.ts`

## 数据完整性检查

在添加新属性时,务必检查:

1. ✅ `objectTypeId` 引用的对象类型存在
2. ✅ `objectType` 名称与对象类型的 `name` 一致
3. ✅ 属性 ID 遵循命名规范
4. ✅ 每个对象类型有且仅有一个主键
5. ✅ 每个对象类型有且仅有一个标题字段
6. ✅ `createdAt` 与对象类型的创建时间逻辑一致

## 最佳实践

### 1. 集中定义常量

```typescript
// properties.ts
const OBJECT_TYPE_IDS = {
  NETWORK_SWITCH: 'ot-1',
  SERVER: 'ot-2',
  DATACENTER: 'ot-3',
} as const;

// 使用常量引用,避免硬编码
{
  objectTypeId: OBJECT_TYPE_IDS.NETWORK_SWITCH,
  ...
}
```

### 2. 类型安全

```typescript
// 确保返回类型明确
export function getOntologyProperties(
  kind: ScenarioKind = 'normal'
):
  | { items: OntologyProperty[]; total: number }
  | { error: { message: string } } {
  // ...
}
```

### 3. 支持三种场景

所有 Mock 函数必须支持:

- `'normal'`: 正常数据
- `'empty'`: 空数据
- `'error'`: 错误状态

```typescript
export function getPropertiesByObjectTypeId(
  objectTypeId: string,
  kind: ScenarioKind = 'normal'
) {
  if (kind === 'error') {
    return { error: { message: 'Failed to load properties.' } };
  }
  if (kind === 'empty') {
    return { items: [] as OntologyProperty[], total: 0 };
  }
  // 正常逻辑
}
```

## 扩展指南

### 添加新对象类型

1. 在 `object-types.ts` 中添加新对象类型
2. 在 `properties.ts` 中为新对象类型添加属性
3. 确保至少包含主键和标题字段

### 添加新属性到现有对象类型

1. 找到对象类型的最后一个属性序号
2. 新属性 ID 使用下一个序号
3. 设置正确的 `objectTypeId` 和 `objectType`

示例:

```typescript
// 现有: prop-ot1-001 到 prop-ot1-007
// 新增:
{
  id: 'prop-ot1-008',      // 下一个序号
  name: 'MAC Address',
  apiName: 'macAddress',
  objectType: '交换机',
  objectTypeId: 'ot-1',
  dataType: 'String',
  required: false,
  status: 'Active',
  createdAt: isoDays(21, 12, 14, 0),
  updatedAt: isoDays(21, 12, 14, 0),
  createdBy: 'system'
}
```

## 总结

- **对象类型** = 业务实体(表/类)
- **属性** = 实体字段(列/属性)
- **关系** = 一对多(一个对象类型有多个属性)
- **外键** = `objectTypeId` 必须引用存在的对象类型
- **约束** = 每个对象类型必须有主键和标题字段

遵循这些规范,确保数据一致性和系统稳定性。
