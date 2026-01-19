'use client';

import {
  ChevronDownIcon,
  PlusIcon,
  Squares2X2Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { useI18n } from '@/components/shared/i18n-provider';

type PropertyType =
  | 'string'
  | 'integer'
  | 'short'
  | 'date'
  | 'timestamp'
  | 'boolean'
  | 'byte'
  | 'long'
  | 'float'
  | 'double'
  | 'decimal'
  | 'vector'
  | 'array'
  | 'struct'
  | 'media-reference'
  | 'time-series'
  | 'attachment'
  | 'geopoint'
  | 'geoshape'
  | 'marking'
  | 'cipher';

export type PropertyRow = {
  id: string;
  source: string;
  type: PropertyType;
  property: string;
};

type Props = {
  properties: PropertyRow[];
  setProperties: React.Dispatch<React.SetStateAction<PropertyRow[]>>;
  primaryKeyProperty: string;
  setPrimaryKeyProperty: (value: string) => void;
  titleProperty: string;
  setTitleProperty: (value: string) => void;
  sourceColumns: string[];
  sourceColumnTypes: Record<string, PropertyType>;
};

const PROPERTY_TYPE_GROUPS = [
  {
    title: '常用类型',
    types: [
      { id: 'string', label: '字符串（String）', hint: '适合标题/主键。' },
      { id: 'integer', label: '整数（Integer）', hint: '适合标题/主键。' },
      {
        id: 'short',
        label: '短整型（Short）',
        hint: '更小的整数；可作标题/主键。'
      }
    ]
  },
  {
    title: '时间类型',
    types: [
      {
        id: 'date',
        label: '日期（Date）',
        hint: '可作标题；主键不建议（时间碰撞）。'
      },
      {
        id: 'timestamp',
        label: '时间戳（Timestamp）',
        hint: '可作标题；主键不建议。'
      }
    ]
  },
  {
    title: '数值类型',
    types: [
      {
        id: 'boolean',
        label: '布尔（Boolean）',
        hint: '主键不建议；仅两种值。'
      },
      {
        id: 'byte',
        label: '字节（Byte）',
        hint: 'Actions 参数建议用 Integer；主键不建议。'
      },
      {
        id: 'long',
        label: '长整型（Long）',
        hint: 'JS 精度问题（>1e15）；主键不建议。'
      }
    ]
  },
  {
    title: '浮点类型',
    types: [
      { id: 'float', label: '浮点（Float）', hint: '可作标题；不可作主键。' },
      {
        id: 'double',
        label: '双精度（Double）',
        hint: '可作标题；不可作主键。'
      },
      {
        id: 'decimal',
        label: '高精度（Decimal）',
        hint: '可作标题；不可作主键。'
      }
    ]
  },
  {
    title: '复杂类型',
    types: [
      { id: 'vector', label: '向量（Vector）', hint: '不可作标题/主键。' },
      {
        id: 'array',
        label: '数组（Array）',
        hint: '数组不可含 null；OSv2 不支持嵌套数组。'
      },
      {
        id: 'struct',
        label: '结构体（Struct）',
        hint: '不支持嵌套；字段不可为数组。'
      }
    ]
  },
  {
    title: '专项类型',
    types: [
      {
        id: 'media-reference',
        label: '媒体引用（Media Reference）',
        hint: '不可作标题/主键。'
      },
      {
        id: 'time-series',
        label: '时序（Time Series）',
        hint: '不可作标题/主键。'
      },
      {
        id: 'attachment',
        label: '附件（Attachment）',
        hint: '不可作标题/主键。'
      },
      {
        id: 'geopoint',
        label: '地理点（Geopoint）',
        hint: '可作标题；不可作主键。'
      },
      {
        id: 'geoshape',
        label: '地理形状（Geoshape）',
        hint: '不可作标题/主键。'
      },
      { id: 'marking', label: '标记（Marking）', hint: '不可作标题/主键。' },
      { id: 'cipher', label: '加密（Cipher）', hint: '可作标题；不可作主键。' }
    ]
  }
] as const;

function getTypeIcon(type: PropertyType): string {
  if (
    ['integer', 'short', 'byte', 'long', 'float', 'double', 'decimal'].includes(
      type
    )
  ) {
    return '1.0';
  }
  if (type === 'boolean') return '是/否';
  if (type === 'date' || type === 'timestamp') return '时间';
  if (type === 'vector') return '向量';
  if (type === 'array') return '[]';
  if (type === 'struct') return '{}';
  return '""';
}

function makeId() {
  return Math.random().toString(36).slice(2);
}

export function PropertiesStep({
  properties,
  setProperties,
  primaryKeyProperty,
  setPrimaryKeyProperty,
  titleProperty,
  setTitleProperty,
  sourceColumns,
  sourceColumnTypes
}: Props) {
  const { t } = useI18n();
  const availablePropertyNames = properties
    .map((p) => p.property.trim())
    .filter((p) => p.length > 0);

  const keyHelpText = t(
    "Primary Key uniquely identifies an object for internal deduplication and linking; Title Key is the display name shown in the UI (e.g., a person's name or product name) to help users recognize the object.",
    '主键 (Primary Key) 是对象的唯一标识符，用于系统内部的数据去重与关联定位；标题键 (Title Key) 则是对象在界面上展示的名称（如姓名、产品名），用于帮助用户快速直观地识别该对象。'
  );

  return (
    <div className='flex min-h-0 flex-1 flex-col'>
      <p className='text-muted-foreground text-xs font-semibold'>
        {t('STEP 3', '步骤 3')}
      </p>
      <h2 className='text-foreground mt-1 text-lg font-semibold'>
        {t('Create properties', '创建属性')}
      </h2>

      <div className='mt-5 flex items-center justify-between'>
        <p className='text-muted-foreground text-sm'>
          {t(
            'Map datasource columns to object type properties.',
            '将数据源列映射到对象类型属性。'
          )}
        </p>
        <button
          type='button'
          className='text-primary hover:text-primary/80 inline-flex items-center gap-2 text-sm font-medium transition'
          onClick={() =>
            setProperties((prev) => [
              ...prev,
              {
                id: makeId(),
                source: '',
                type: 'string',
                property: ''
              }
            ])
          }
        >
          <span className='border-input flex h-6 w-6 items-center justify-center rounded-full border transition'>
            <PlusIcon className='text-foreground h-4 w-4' />
          </span>
          {t('Add property', '添加属性')}
        </button>
      </div>

      <div className='border-border bg-card mt-3 overflow-hidden rounded-lg border shadow-sm'>
        <div className='bg-muted text-muted-foreground grid grid-cols-[1fr,200px,1fr,44px] px-4 py-2 text-sm font-medium'>
          <div>{t('Source field', '原字段')}</div>
          <div>{t('Type', '类型')}</div>
          <div>{t('Property', '属性')}</div>
          <div />
        </div>
        <div className='max-h-[400px] overflow-auto'>
          {properties.length === 0 ? (
            <div className='text-muted-foreground border-border border-t px-4 py-12 text-center text-sm'>
              {t(
                'No properties yet. Click "Add property" to get started.',
                '暂无属性，点击"添加属性"开始配置。'
              )}
            </div>
          ) : (
            properties.map((row) => (
              <div
                key={row.id}
                className='border-border bg-card border-t px-4 py-3'
              >
                <div className='grid grid-cols-[1fr,200px,1fr,44px] items-center gap-3'>
                  <div className='relative'>
                    <div className='pointer-events-none absolute inset-y-0 left-3 flex items-center'>
                      <Squares2X2Icon className='text-muted-foreground h-4 w-4' />
                    </div>
                    <select
                      value={row.source}
                      onChange={(e) => {
                        const next = e.target.value;
                        setProperties((prev) =>
                          prev.map((p) =>
                            p.id === row.id ? { ...p, source: next } : p
                          )
                        );
                      }}
                      className='focus:border-primary focus:ring-ring/20 border-border bg-muted/40 text-foreground focus:bg-card w-full appearance-none rounded-md border py-2 pr-8 pl-9 text-sm shadow-sm transition outline-none focus:ring-2'
                    >
                      <option value=''>{t('Select column', '选择列')}</option>
                      {sourceColumns.map((col) => (
                        <option key={col} value={col}>
                          {col}
                        </option>
                      ))}
                    </select>
                    <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
                      <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                    </div>
                  </div>

                  <div className='relative'>
                    <div className='text-muted-foreground pointer-events-none absolute inset-y-0 left-2 flex items-center text-[11px] font-semibold'>
                      {getTypeIcon(row.type)}
                    </div>
                    <select
                      value={row.type}
                      onChange={(e) => {
                        const raw = e.target.value;
                        const next = (
                          raw.startsWith('source:')
                            ? raw.slice('source:'.length)
                            : raw
                        ) as PropertyType;
                        setProperties((prev) =>
                          prev.map((p) =>
                            p.id === row.id ? { ...p, type: next } : p
                          )
                        );
                      }}
                      className='focus:border-primary focus:ring-ring/20 border-border bg-muted/40 text-foreground focus:bg-card w-full appearance-none rounded-md border py-2 pr-8 pl-10 text-sm shadow-sm transition outline-none focus:ring-2'
                    >
                      {row.source && sourceColumnTypes[row.source] && (
                        <optgroup
                          label={t('Inferred from source', '从数据源推断')}
                        >
                          <option
                            value={`source:${sourceColumnTypes[row.source]}`}
                          >
                            {sourceColumnTypes[row.source]}
                          </option>
                        </optgroup>
                      )}
                      {PROPERTY_TYPE_GROUPS.map((group) => (
                        <optgroup key={group.title} label={group.title}>
                          {group.types.map((type) => (
                            <option key={type.id} value={type.id}>
                              {type.label} · {type.hint}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
                      <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
                    </div>
                  </div>

                  <input
                    value={row.property}
                    onChange={(e) => {
                      const next = e.target.value;
                      setProperties((prev) =>
                        prev.map((p) =>
                          p.id === row.id ? { ...p, property: next } : p
                        )
                      );
                    }}
                    placeholder={t('Property name', '属性名称')}
                    className='focus:border-primary focus:ring-ring/20 border-border bg-muted/40 text-foreground focus:bg-card w-full rounded-md border px-3 py-2 text-sm shadow-sm transition outline-none focus:ring-2'
                  />

                  <button
                    type='button'
                    className='text-muted-foreground hover:border-border hover:bg-muted hover:text-foreground flex h-9 w-9 items-center justify-center rounded border border-transparent transition'
                    onClick={() =>
                      setProperties((prev) =>
                        prev.filter((p) => p.id !== row.id)
                      )
                    }
                    aria-label={t('Remove property', '移除属性')}
                  >
                    <XMarkIcon className='h-4 w-4' />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className='mt-6 grid gap-6 md:grid-cols-2'>
        <div>
          <div className='flex items-center gap-2'>
            <label className='text-foreground text-sm font-medium'>
              {t('Primary key', '主键')}
              <span className='text-destructive ml-1'>*</span>
            </label>
            <span className='relative inline-flex'>
              <span className='group inline-flex'>
                <span
                  tabIndex={0}
                  className='border-input text-muted-foreground group-hover:border-ring group-hover:text-foreground group-focus:border-ring group-focus:text-foreground flex h-4 w-4 cursor-help items-center justify-center rounded-full border text-[10px] transition outline-none'
                  aria-label={t('Primary key help', '主键提示')}
                >
                  ?
                </span>
                <span className='border-border bg-card text-foreground pointer-events-none absolute bottom-full left-1/2 z-[200] mb-2 w-80 -translate-x-1/2 rounded-md border px-3 py-2 text-xs leading-relaxed opacity-0 shadow-lg transition-opacity group-focus-within:opacity-100 group-hover:opacity-100'>
                  {keyHelpText}
                </span>
              </span>
            </span>
          </div>
          <div className='relative mt-2'>
            <select
              value={primaryKeyProperty}
              onChange={(e) => setPrimaryKeyProperty(e.target.value)}
              className={`focus:border-primary focus:ring-ring/20 bg-card text-foreground w-full appearance-none rounded border px-3 py-2 pr-8 text-sm transition outline-none focus:ring-1 ${
                primaryKeyProperty ? 'border-input' : 'border-destructive'
              }`}
            >
              <option value=''>{t('Select a property', '选择属性')}</option>
              {availablePropertyNames.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
              <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
            </div>
          </div>
          {!primaryKeyProperty && (
            <p className='text-destructive mt-1 text-xs'>
              {t('Primary key is required', '必须选择主键')}
            </p>
          )}
        </div>

        <div>
          <div className='flex items-center gap-2'>
            <label className='text-foreground text-sm font-medium'>
              {t('Title key', '标题键')}
              <span className='text-destructive ml-1'>*</span>
            </label>
            <span className='relative inline-flex'>
              <span className='group inline-flex'>
                <span
                  tabIndex={0}
                  className='border-input text-muted-foreground group-hover:border-ring group-hover:text-foreground group-focus:border-ring group-focus:text-foreground flex h-4 w-4 cursor-help items-center justify-center rounded-full border text-[10px] transition outline-none'
                  aria-label={t('Title key help', '标题键提示')}
                >
                  ?
                </span>
                <span className='border-border bg-card text-foreground pointer-events-none absolute bottom-full left-1/2 z-[200] mb-2 w-80 -translate-x-1/2 rounded-md border px-3 py-2 text-xs leading-relaxed opacity-0 shadow-lg transition-opacity group-focus-within:opacity-100 group-hover:opacity-100'>
                  {keyHelpText}
                </span>
              </span>
            </span>
          </div>
          <div className='relative mt-2'>
            <select
              value={titleProperty}
              onChange={(e) => setTitleProperty(e.target.value)}
              className={`focus:border-primary focus:ring-ring/20 bg-card text-foreground w-full appearance-none rounded border px-3 py-2 pr-8 text-sm transition outline-none focus:ring-1 ${
                titleProperty ? 'border-input' : 'border-destructive'
              }`}
            >
              <option value=''>{t('Select a property', '选择属性')}</option>
              {availablePropertyNames.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            <div className='pointer-events-none absolute inset-y-0 right-2 flex items-center'>
              <ChevronDownIcon className='text-muted-foreground h-4 w-4' />
            </div>
          </div>
          {!titleProperty && (
            <p className='text-destructive mt-1 text-xs'>
              {t('Title key is required', '必须选择标题键')}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
