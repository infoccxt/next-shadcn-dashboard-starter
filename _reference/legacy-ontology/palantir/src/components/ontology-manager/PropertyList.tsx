'use client';

import { useState, useMemo } from 'react';
import {
  MagnifyingGlassIcon,
  PlusIcon,
  KeyIcon,
  FlagIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';

export type BaseType =
  | 'String'
  | 'Integer'
  | 'Double'
  | 'Date'
  | 'Timestamp'
  | 'Boolean'
  | 'Geopoint'
  | 'Media reference';

export type PropertyStatus = 'Active' | 'Experimental' | 'Deprecated';

export interface ConditionalFormattingRule {
  id: string;
  ruleType: 'Standard' | 'Always true' | 'Math';
  property?: string;
  conditionType?:
    | 'Exact numeric match'
    | 'Numeric range'
    | 'Is null'
    | 'Is not null'
    | 'Text equals'
    | 'Text contains'
    | 'Boolean equals';
  value?: string | number;
  value2?: string | number;
  mathOperator?:
    | 'equals'
    | 'greater than'
    | 'greater than or equal'
    | 'less than'
    | 'less than or equal'
    | 'not equal';
  mathValue1?: number;
  mathValue2?: number;
  formatType:
    | 'Intent'
    | 'Blueprint'
    | 'Hex color'
    | 'Red, green, blue'
    | 'None';
  intentColor?: 'Intent' | 'Success' | 'Warning' | 'Danger' | 'None';
  hexColor?: string;
  rgbColor?: { r: number; g: number; b: number };
}

export type Visibility = 'prominent' | 'normal' | 'hidden';

export type RenderHint =
  | 'searchable'
  | 'sortable'
  | 'selectable'
  | 'low-cardinality'
  | 'long-text'
  | 'high-cardinality';

export interface Property {
  id: string;
  displayName: string;
  apiName: string;
  baseType: BaseType;
  status: PropertyStatus;
  isPrimaryKey?: boolean;
  isTitleKey?: boolean;
  isRequired?: boolean;
  isArray?: boolean;
  description?: string;
  backingColumn?: string;
  backingColumnType?: string;
  valueFormatting?: {
    type?: 'currency' | 'percentage' | 'unit' | 'date-format' | 'relative-time';
    options?: Record<string, unknown>;
  };
  conditionalFormatting?: ConditionalFormattingRule[];
  visibility?: Visibility;
  inlineEditAction?: string;
  typeClasses?: string[];
  renderHints?: RenderHint[];
  editOnly?: {
    enabled: boolean;
    permissionedDataset?: string;
  };
  mapping?: {
    backingDataset?: string;
    backingColumn?: string;
  };
  requiredConfig?: {
    enabled: boolean;
    allowEmptyArrays?: boolean;
  };
  rid?: string;
  createdAt?: string;
  updatedAt?: string;
  hasEdits?: boolean;
}

interface PropertyListProps {
  properties: Property[];
  selectedPropertyId?: string;
  onSelectProperty: (propertyId: string) => void;
  onCreateProperty: () => void;
}

const getBaseTypeIcon = (baseType: BaseType): string => {
  switch (baseType) {
    case 'String':
      return '""';
    case 'Integer':
    case 'Double':
      return '123';
    case 'Date':
    case 'Timestamp':
      return '📅';
    case 'Boolean':
      return '✓';
    case 'Geopoint':
      return '📍';
    case 'Media reference':
      return 'MR';
    default:
      return '?';
  }
};

export default function PropertyList({
  properties,
  selectedPropertyId,
  onSelectProperty,
  onCreateProperty
}: PropertyListProps) {
  const { t } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProperties = useMemo(() => {
    if (!searchQuery.trim()) return properties;
    const query = searchQuery.toLowerCase();
    return properties.filter(
      (prop) =>
        prop.displayName.toLowerCase().includes(query) ||
        prop.apiName.toLowerCase().includes(query)
    );
  }, [properties, searchQuery]);

  return (
    <div className='flex h-full flex-col rounded-lg border border-slate-200 bg-white'>
      {/* Header */}
      <div className='flex items-center justify-between border-b border-slate-200 px-4 py-3'>
        <div>
          <h2 className='text-sm font-semibold text-slate-900'>
            {t('Properties', '属性')} ({properties.length})
          </h2>
        </div>
        <div className='flex items-center gap-3'>
          <div className='relative w-56'>
            <MagnifyingGlassIcon className='pointer-events-none absolute top-1/2 left-2.5 h-4 w-4 -translate-y-1/2 text-slate-400' />
            <input
              type='text'
              placeholder={t('Search...', '搜索...')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className='focus:border-brand focus:ring-brand/30 w-full rounded-md border border-slate-300 bg-white py-1.5 pr-3 pl-8 text-xs text-slate-900 outline-none focus:ring-2'
            />
          </div>
          <button
            onClick={onCreateProperty}
            className='inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50'
          >
            <PlusIcon className='h-3 w-3' />
            {t('Add Property', '添加属性')}
          </button>
        </div>
      </div>

      {/* Table */}
      <div className='flex-1 overflow-y-auto'>
        <table className='min-w-full text-xs'>
          <thead className='sticky top-0 z-10 border-b border-slate-200 bg-slate-50'>
            <tr>
              <th className='px-4 py-2 text-left font-semibold tracking-wide text-slate-500 uppercase'>
                {t('Display Name', '显示名称')}
              </th>
              <th className='px-4 py-2 text-left font-semibold tracking-wide text-slate-500 uppercase'>
                {t('API Name', 'API 名称')}
              </th>
              <th className='px-4 py-2 text-left font-semibold tracking-wide text-slate-500 uppercase'>
                {t('Type', '类型')}
              </th>
            </tr>
          </thead>
          <tbody className='divide-y divide-slate-200'>
            {filteredProperties.length === 0 ? (
              <tr>
                <td
                  colSpan={3}
                  className='px-4 py-8 text-center text-sm text-slate-500'
                >
                  {searchQuery
                    ? t('No properties found', '未找到属性')
                    : t('No properties yet', '暂无属性')}
                </td>
              </tr>
            ) : (
              filteredProperties.map((prop, index) => {
                const isSelected = prop.id === selectedPropertyId;
                const hasTypeMismatch =
                  prop.backingColumn &&
                  prop.backingColumnType &&
                  !isTypeCompatible(prop.baseType, prop.backingColumnType);

                return (
                  <tr
                    key={prop.id}
                    onClick={() => onSelectProperty(prop.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-brand/5 border-l-brand border-l-2'
                        : index % 2 === 0
                          ? 'bg-white hover:bg-slate-50'
                          : 'bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <td className='px-4 py-3'>
                      <div className='flex items-center gap-2'>
                        <div className='flex h-5 w-5 items-center justify-center rounded border border-slate-300 bg-slate-50 text-[9px] font-medium text-slate-600'>
                          {getBaseTypeIcon(prop.baseType)}
                        </div>
                        <div className='flex flex-col gap-1'>
                          <div className='flex flex-wrap items-center gap-2'>
                            <span className='text-xs font-medium text-slate-900'>
                              {prop.displayName}
                            </span>
                            {prop.isPrimaryKey && (
                              <span className='inline-flex items-center gap-1 rounded-full bg-violet-50 px-2 py-0.5 text-xs font-medium text-violet-700'>
                                <KeyIcon className='h-3 w-3' />
                                {t('Primary Key', '主键')}
                              </span>
                            )}
                            {prop.isTitleKey && (
                              <span className='inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700'>
                                <FlagIcon className='h-3 w-3' />
                                {t('Title Key', '标题')}
                              </span>
                            )}
                          </div>
                          {hasTypeMismatch && (
                            <div className='flex flex-wrap gap-1'>
                              <span className='inline-flex items-center gap-0.5 rounded-full bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-700'>
                                <ExclamationTriangleIcon className='h-2.5 w-2.5' />
                                {t('Type Mismatch', '类型不匹配')}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className='px-4 py-3'>
                      <span className='font-mono text-xs text-slate-600'>
                        {prop.apiName}
                      </span>
                    </td>
                    <td className='px-4 py-3'>
                      <span className='text-xs text-slate-700'>
                        {prop.baseType}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Helper function to check type compatibility
function isTypeCompatible(propertyType: BaseType, columnType: string): boolean {
  const columnTypeLower = columnType.toLowerCase();

  switch (propertyType) {
    case 'String':
      return true; // String can accept most types
    case 'Integer':
      return (
        columnTypeLower.includes('int') || columnTypeLower.includes('long')
      );
    case 'Double':
      return (
        columnTypeLower.includes('double') ||
        columnTypeLower.includes('float') ||
        columnTypeLower.includes('decimal') ||
        columnTypeLower.includes('numeric')
      );
    case 'Date':
      return columnTypeLower.includes('date');
    case 'Timestamp':
      return (
        columnTypeLower.includes('timestamp') ||
        columnTypeLower.includes('datetime')
      );
    case 'Boolean':
      return (
        columnTypeLower.includes('bool') || columnTypeLower.includes('bit')
      );
    case 'Geopoint':
      return (
        columnTypeLower.includes('geo') || columnTypeLower.includes('point')
      );
    case 'Media reference':
      return (
        columnTypeLower.includes('media') ||
        columnTypeLower.includes('reference')
      );
    default:
      return false;
  }
}
