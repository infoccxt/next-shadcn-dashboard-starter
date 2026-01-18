'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  ExclamationTriangleIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';
import type {
  BaseType,
  ConditionalFormattingRule,
  Property,
  PropertyStatus,
  RenderHint,
  Visibility
} from './PropertyList';
import { ConditionalFormattingRuleModal } from './ConditionalFormattingRuleModal';

type StorageVersion = 'OSv1' | 'OSv2';
type PropertyFormMode = 'create' | 'edit';

type DatasetOption = { id: string; name: string };
type ColumnOption = { id: string; name: string; type: string };

type FormState = {
  displayName: string;
  description: string;
  status: PropertyStatus;
  apiName: string;
  id: string;
  rid?: string;
  baseType: BaseType;
  visibility: Visibility;
  typeClasses: string[];
  renderHints: RenderHint[];
  editOnlyEnabled: boolean;
  permissionedDataset?: string;
  backingDataset?: string;
  backingColumn?: string;
  requiredEnabled: boolean;
  allowEmptyArrays: boolean;
  keyRole: 'none' | 'titleKey' | 'primaryKey';
  valueFormatting?: Property['valueFormatting'];
  conditionalFormatting: ConditionalFormattingRule[];
};

type PropertyFormModalProps = {
  open: boolean;
  mode: PropertyFormMode;
  storageVersion: StorageVersion;
  property?: Property | null;
  existingProperties: Property[];
  availableColumns?: ColumnOption[];
  availableDatasets?: DatasetOption[];
  onClose: () => void;
  onSave: (property: Property) => void;
};

const DEFAULT_DATASETS: DatasetOption[] = [
  { id: 'primary', name: 'Primary dataset' },
  { id: 'analytics', name: 'Analytics dataset' },
  { id: 'restricted', name: 'Restricted dataset' }
];

const statusOptions: PropertyStatus[] = [
  'Experimental',
  'Active',
  'Deprecated'
];

const toSlug = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

const toApiName = (value: string) =>
  value
    .trim()
    .split(/\s+/)
    .map((word, idx) =>
      idx === 0
        ? word.toLowerCase()
        : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join('')
    .replace(/[^A-Za-z0-9_]/g, '');

const inferBaseType = (columnType?: string): BaseType | undefined => {
  if (!columnType) return undefined;
  const normalized = columnType.toLowerCase();
  if (normalized.includes('int') || normalized.includes('long'))
    return 'Integer';
  if (
    normalized.includes('double') ||
    normalized.includes('float') ||
    normalized.includes('decimal')
  ) {
    return 'Double';
  }
  if (normalized.includes('date') && !normalized.includes('time'))
    return 'Date';
  if (normalized.includes('timestamp') || normalized.includes('datetime'))
    return 'Timestamp';
  if (normalized.includes('bool') || normalized.includes('bit'))
    return 'Boolean';
  if (normalized.includes('geo') || normalized.includes('point'))
    return 'Geopoint';
  if (normalized.includes('media')) return 'Media reference';
  return 'String';
};

const isArrayBaseType = (baseType?: string) => baseType?.includes('[]');

const isTypeCompatible = (propertyType: BaseType, columnType?: string) => {
  if (!columnType) return true;
  const columnTypeLower = columnType.toLowerCase();

  switch (propertyType) {
    case 'String':
      return true;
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
};

export default function PropertyFormModal({
  open,
  mode,
  storageVersion,
  property,
  existingProperties,
  availableColumns = [],
  availableDatasets = DEFAULT_DATASETS,
  onClose,
  onSave
}: PropertyFormModalProps) {
  const { t } = useI18n();
  const fixedDatasetId = availableDatasets[0]?.id ?? 'primary';
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [hasManualId, setHasManualId] = useState(false);
  const [hasManualApiName, setHasManualApiName] = useState(false);
  const [hasManualBaseType, setHasManualBaseType] = useState(false);
  const [showFormattingModal, setShowFormattingModal] = useState(false);
  const [editingRule, setEditingRule] =
    useState<ConditionalFormattingRule | null>(null);
  const [editingRuleIndex, setEditingRuleIndex] = useState<number | null>(null);
  const [formData, setFormData] = useState<FormState>(() => ({
    displayName: '',
    description: '',
    status: 'Experimental',
    apiName: '',
    id: '',
    rid: undefined,
    baseType: 'String',
    visibility: 'normal',
    typeClasses: [],
    renderHints: [],
    editOnlyEnabled: false,
    permissionedDataset: undefined,
    backingDataset: undefined,
    backingColumn: undefined,
    requiredEnabled: false,
    allowEmptyArrays: false,
    keyRole: 'none',
    valueFormatting: undefined,
    conditionalFormatting: []
  }));

  useEffect(() => {
    if (!open) return;

    if (property && mode === 'edit') {
      setFormData({
        displayName: property.displayName || '',
        description: property.description || '',
        status: property.status || 'Experimental',
        apiName: property.apiName || '',
        id: property.id || '',
        rid: property.rid,
        baseType: property.baseType || 'String',
        visibility: property.visibility || 'normal',
        typeClasses: property.typeClasses || [],
        renderHints: property.renderHints || [],
        editOnlyEnabled: property.editOnly?.enabled ?? false,
        permissionedDataset: property.editOnly?.permissionedDataset,
        backingDataset: property.mapping?.backingDataset ?? fixedDatasetId,
        backingColumn: property.backingColumn,
        requiredEnabled:
          property.requiredConfig?.enabled ?? property.isRequired ?? false,
        allowEmptyArrays: property.requiredConfig?.allowEmptyArrays ?? false,
        keyRole: property.isPrimaryKey
          ? 'primaryKey'
          : property.isTitleKey
            ? 'titleKey'
            : 'none',
        valueFormatting: property.valueFormatting,
        conditionalFormatting: property.conditionalFormatting || []
      });
      setHasManualId(true);
      setHasManualApiName(true);
      setHasManualBaseType(true);
      setErrors({});
      return;
    }

    setFormData({
      displayName: '',
      description: '',
      status: 'Experimental',
      apiName: '',
      id: '',
      rid: undefined,
      baseType: 'String',
      visibility: 'normal',
      typeClasses: [],
      renderHints: [],
      editOnlyEnabled: false,
      permissionedDataset: undefined,
      backingDataset: fixedDatasetId,
      backingColumn: undefined,
      requiredEnabled: false,
      allowEmptyArrays: false,
      keyRole: 'none',
      valueFormatting: undefined,
      conditionalFormatting: []
    });
    setHasManualId(false);
    setHasManualApiName(false);
    setHasManualBaseType(false);
    setErrors({});
  }, [open, property, mode, fixedDatasetId]);

  useEffect(() => {
    if (!open) return;
    if (mode === 'edit') return;
    if (formData.backingDataset) return;
    setFormData((prev) => ({ ...prev, backingDataset: fixedDatasetId }));
  }, [open, mode, formData.backingDataset, fixedDatasetId]);

  useEffect(() => {
    if (mode !== 'create') return;
    if (!formData.displayName.trim()) return;
    if (!hasManualId) {
      setFormData((prev) => ({
        ...prev,
        id: toSlug(prev.displayName) || prev.id
      }));
    }
    if (!hasManualApiName) {
      setFormData((prev) => ({
        ...prev,
        apiName: toApiName(prev.displayName) || prev.apiName
      }));
    }
  }, [formData.displayName, hasManualId, hasManualApiName, mode]);

  useEffect(() => {
    if (!formData.backingColumn || hasManualBaseType) return;
    const column = availableColumns.find(
      (col) => col.id === formData.backingColumn
    );
    const suggested = inferBaseType(column?.type);
    if (suggested && suggested !== formData.baseType) {
      setFormData((prev) => ({
        ...prev,
        baseType: suggested
      }));
    }
  }, [
    formData.backingColumn,
    formData.baseType,
    availableColumns,
    hasManualBaseType
  ]);

  const selectedColumnType = useMemo(() => {
    return availableColumns.find((col) => col.id === formData.backingColumn)
      ?.type;
  }, [availableColumns, formData.backingColumn]);

  const baseTypeMismatch = useMemo(() => {
    if (!formData.backingColumn) return false;
    return !isTypeCompatible(formData.baseType, selectedColumnType);
  }, [formData.baseType, formData.backingColumn, selectedColumnType]);

  if (!open) return null;

  const updateField = <K extends keyof FormState>(
    field: K,
    value: FormState[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field as string]) return prev;
      const next = { ...prev };
      delete next[field as string];
      return next;
    });
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};

    if (!formData.displayName.trim()) {
      nextErrors.displayName = t(
        'Display name is required',
        '显示名称是必填项'
      );
    }

    if (!formData.apiName.trim()) {
      nextErrors.apiName = t('API name is required', 'API 名称是必填项');
    } else if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(formData.apiName)) {
      nextErrors.apiName = t(
        'API name must start with a letter and contain only letters, numbers, or underscores',
        'API 名称需以字母开头，且仅包含字母、数字或下划线'
      );
    } else if (
      existingProperties.some(
        (prop) => prop.id !== property?.id && prop.apiName === formData.apiName
      )
    ) {
      nextErrors.apiName = t('API name must be unique', 'API 名称必须唯一');
    }

    if (!formData.id.trim()) {
      nextErrors.id = t('ID is required', 'ID 为必填项');
    }

    if (storageVersion === 'OSv2') {
      if (formData.editOnlyEnabled) {
        if (!formData.permissionedDataset) {
          nextErrors.permissionedDataset = t(
            'Permissioned dataset is required',
            '必须选择权限数据集'
          );
        }
      } else {
        if (!formData.backingDataset) {
          nextErrors.backingDataset = t(
            'Backing dataset is required',
            '必须选择来源数据集'
          );
        }
        if (!formData.backingColumn) {
          nextErrors.backingColumn = t(
            'Backing column is required',
            '必须选择来源字段'
          );
        }
      }
    }

    if (baseTypeMismatch) {
      nextErrors.baseType = t(
        'Base type is incompatible with the selected column',
        '属性类型与来源字段不兼容'
      );
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;

    const resolvedId =
      formData.id.trim() || property?.id || `prop-${Date.now()}`;

    const updated: Property = {
      ...(property || {}),
      id: resolvedId,
      displayName: formData.displayName.trim(),
      description: formData.description.trim(),
      status: formData.status,
      apiName: formData.apiName.trim(),
      baseType: formData.baseType,
      visibility: formData.visibility,
      typeClasses: formData.typeClasses,
      renderHints: formData.renderHints,
      backingColumn: formData.backingColumn,
      isRequired: formData.requiredEnabled,
      isPrimaryKey: formData.keyRole === 'primaryKey',
      isTitleKey: formData.keyRole === 'titleKey',
      valueFormatting: formData.valueFormatting,
      conditionalFormatting: formData.conditionalFormatting,
      rid: property?.rid ?? formData.rid,
      editOnly:
        storageVersion === 'OSv2'
          ? {
              enabled: formData.editOnlyEnabled,
              permissionedDataset: formData.permissionedDataset
            }
          : undefined,
      mapping: {
        backingDataset: formData.backingDataset,
        backingColumn: formData.backingColumn
      },
      requiredConfig:
        storageVersion === 'OSv2'
          ? {
              enabled: formData.requiredEnabled,
              allowEmptyArrays: formData.allowEmptyArrays
            }
          : undefined
    };

    onSave(updated);
    onClose();
  };

  const handleAddRule = () => {
    setEditingRule(null);
    setEditingRuleIndex(null);
    setShowFormattingModal(true);
  };

  const handleEditRule = (rule: ConditionalFormattingRule, index: number) => {
    setEditingRule(rule);
    setEditingRuleIndex(index);
    setShowFormattingModal(true);
  };

  const handleSaveRule = (rule: ConditionalFormattingRule) => {
    const rules = formData.conditionalFormatting || [];
    const nextRules = [...rules];

    if (editingRuleIndex !== null) {
      nextRules[editingRuleIndex] = rule;
    } else {
      nextRules.push(rule);
    }

    updateField('conditionalFormatting', nextRules);
    setShowFormattingModal(false);
    setEditingRule(null);
    setEditingRuleIndex(null);
  };

  const handleDeleteRule = (index: number) => {
    const rules = formData.conditionalFormatting || [];
    updateField(
      'conditionalFormatting',
      rules.filter((_, idx) => idx !== index)
    );
  };

  const renderValueFormatting = (disabled?: boolean) => {
    const baseType = formData.baseType;
    const selectClass = `w-full rounded-md border px-3 py-1.5 text-[13px] outline-none ${
      disabled
        ? 'border-slate-200 bg-slate-50 text-slate-400'
        : 'border-slate-300 bg-white text-slate-900 focus:border-brand focus:ring-2 focus:ring-brand/30'
    }`;

    if (baseType === 'Integer' || baseType === 'Double') {
      return (
        <select
          value={formData.valueFormatting?.type || ''}
          onChange={(e) => {
            const value = e.target.value as
              | NonNullable<Property['valueFormatting']>['type']
              | '';
            if (!value) {
              updateField('valueFormatting', undefined);
            } else {
              updateField('valueFormatting', { type: value, options: {} });
            }
          }}
          disabled={disabled}
          className={selectClass}
        >
          <option value=''>{t('None', '无')}</option>
          <option value='currency'>{t('Currency', '货币')}</option>
          <option value='percentage'>{t('Percentage', '百分比')}</option>
          <option value='unit'>{t('Unit', '单位')}</option>
        </select>
      );
    }

    if (baseType === 'Date' || baseType === 'Timestamp') {
      return (
        <select
          value={formData.valueFormatting?.type || ''}
          onChange={(e) => {
            const value = e.target.value as
              | NonNullable<Property['valueFormatting']>['type']
              | '';
            if (!value) {
              updateField('valueFormatting', undefined);
            } else {
              updateField('valueFormatting', { type: value, options: {} });
            }
          }}
          disabled={disabled}
          className={selectClass}
        >
          <option value=''>{t('None', '无')}</option>
          <option value='date-format'>{t('YYYY-MM-DD', 'YYYY-MM-DD')}</option>
          <option value='relative-time'>
            {t('Relative time', '相对时间')}
          </option>
        </select>
      );
    }

    return (
      <p
        className={`text-xs ${disabled ? 'text-slate-400' : 'text-slate-500'}`}
      >
        {t(
          'Value formatting is not available for this base type',
          '此基础类型不支持值格式化'
        )}
      </p>
    );
  };

  const renderConditionalFormatting = () => (
    <div className='space-y-2'>
      {(formData.conditionalFormatting || []).map((rule, index) => (
        <div
          key={rule.id || index}
          className='flex items-center justify-between rounded-md border border-slate-200 px-3 py-2 text-xs text-slate-600'
        >
          <span className='truncate'>
            {rule.ruleType === 'Always true'
              ? t('Always true', '始终为真')
              : rule.ruleType === 'Math'
                ? t('Math rule', '数值规则')
                : t('Standard rule', '标准规则')}
          </span>
          <div className='flex items-center gap-2'>
            <button
              type='button'
              onClick={() => handleEditRule(rule, index)}
              className='text-brand text-xs hover:underline'
            >
              {t('Edit', '编辑')}
            </button>
            <button
              type='button'
              onClick={() => handleDeleteRule(index)}
              className='text-xs text-slate-400 hover:text-red-500'
            >
              {t('Delete', '删除')}
            </button>
          </div>
        </div>
      ))}
      <button
        type='button'
        onClick={handleAddRule}
        className='text-brand text-xs font-medium hover:underline'
      >
        {t('Add rule', '添加规则')}
      </button>
    </div>
  );

  return (
    <>
      <div className='fixed inset-0 z-[80] bg-slate-900/40' onClick={onClose} />
      <div className='fixed inset-0 z-[90] flex items-center justify-center p-4'>
        <div className='w-full max-w-5xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl'>
          <div className='flex items-center justify-between border-b border-slate-200 px-6 py-4'>
            <div>
              <h2 className='text-base font-semibold text-slate-900'>
                {mode === 'edit'
                  ? t('Edit property', '编辑属性')
                  : t('Create property', '新建属性')}
              </h2>
              <p className='mt-1 text-xs text-slate-500'>
                {t('Property Editor', 'Property Editor')}
              </p>
            </div>
            <button
              type='button'
              onClick={onClose}
              className='rounded p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700'
            >
              <XMarkIcon className='h-5 w-5' />
            </button>
          </div>

          <div className='max-h-[75vh] overflow-y-auto px-6 py-4'>
            <div className='grid gap-6 lg:grid-cols-2'>
              <section className='space-y-4'>
                <h3 className='text-sm font-semibold text-slate-900'>
                  {t('Data source', '数据来源')}
                </h3>

                <div>
                  <label className='text-xs font-medium text-slate-700'>
                    {t('Source', '数据来源')}
                  </label>
                  <input
                    type='text'
                    value={t('Data connection', '数据连接')}
                    disabled
                    className='mt-1 w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-600'
                  />
                </div>

                <div>
                  <label className='text-xs font-medium text-slate-700'>
                    {t('Backing dataset', '来源数据集')}
                  </label>
                  <input
                    type='text'
                    value='users'
                    disabled
                    className='mt-1 w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-600'
                  />
                </div>

                <div>
                  <label className='text-xs font-medium text-slate-700'>
                    {t('Backing column', '来源字段')}
                  </label>
                  <select
                    value={formData.backingColumn || ''}
                    onChange={(e) =>
                      updateField('backingColumn', e.target.value)
                    }
                    className={`mt-1 w-full rounded-md border px-3 py-2 text-sm outline-none ${
                      errors.backingColumn
                        ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                        : 'focus:border-brand focus:ring-brand/30 border-slate-300 focus:ring-2'
                    }`}
                  >
                    <option value=''>{t('Select column', '选择字段')}</option>
                    {availableColumns.map((column) => (
                      <option key={column.id} value={column.id}>
                        {column.name} ({column.type})
                      </option>
                    ))}
                  </select>
                  {errors.backingColumn && (
                    <p className='mt-1 text-xs text-red-600'>
                      {errors.backingColumn}
                    </p>
                  )}
                </div>
              </section>

              <section className='space-y-4'>
                <h3 className='text-sm font-semibold text-slate-900'>
                  {t('Property definition', '属性定义')}
                </h3>

                <div>
                  <label className='text-xs font-medium text-slate-700'>
                    {t('Display name', '显示名称')}
                  </label>
                  <input
                    type='text'
                    value={formData.displayName}
                    onChange={(e) => updateField('displayName', e.target.value)}
                    className={`mt-1 w-full rounded-md border px-3 py-2 text-sm outline-none ${
                      errors.displayName
                        ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                        : 'focus:border-brand focus:ring-brand/30 border-slate-300 focus:ring-2'
                    }`}
                  />
                  {errors.displayName && (
                    <p className='mt-1 text-xs text-red-600'>
                      {errors.displayName}
                    </p>
                  )}
                </div>

                <div>
                  <label className='text-xs font-medium text-slate-700'>
                    {t('Field name', '字段名称')}
                  </label>
                  <input
                    type='text'
                    value={formData.id}
                    onChange={(e) => {
                      updateField('id', e.target.value);
                      setHasManualId(true);
                    }}
                    disabled={mode === 'edit'}
                    className={`mt-1 w-full rounded-md border px-3 py-2 font-mono text-sm outline-none ${
                      errors.id
                        ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                        : 'focus:border-brand focus:ring-brand/30 border-slate-300 focus:ring-2'
                    } ${mode === 'edit' ? 'bg-slate-50 text-slate-500' : ''}`}
                  />
                  {errors.id && (
                    <p className='mt-1 text-xs text-red-600'>{errors.id}</p>
                  )}
                </div>

                <div>
                  <label className='text-xs font-medium text-slate-700'>
                    {t('Property type', '属性类型')}
                  </label>
                  <input
                    type='text'
                    value={formData.baseType}
                    disabled
                    className='mt-1 w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-600'
                  />
                  {baseTypeMismatch && (
                    <div className='mt-2 flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-700'>
                      <ExclamationTriangleIcon className='mt-0.5 h-4 w-4 text-amber-600' />
                      {t(
                        'Selected base type may not be compatible with backing column',
                        '所选类型可能与来源字段不兼容'
                      )}
                    </div>
                  )}
                </div>

                <div className='grid gap-3 sm:grid-cols-2'>
                  <div>
                    <label className='text-xs font-medium text-slate-700'>
                      {t('API name', 'API 名称')}
                    </label>
                    <input
                      type='text'
                      value={formData.apiName}
                      onChange={(e) => {
                        updateField('apiName', e.target.value);
                        setHasManualApiName(true);
                      }}
                      disabled={mode === 'edit' && formData.status === 'Active'}
                      className={`mt-1 w-full rounded-md border px-3 py-2 font-mono text-sm outline-none ${
                        errors.apiName
                          ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                          : 'focus:border-brand focus:ring-brand/30 border-slate-300 focus:ring-2'
                      } ${
                        mode === 'edit' && formData.status === 'Active'
                          ? 'bg-slate-50 text-slate-500'
                          : ''
                      }`}
                    />
                    {errors.apiName && (
                      <p className='mt-1 text-xs text-red-600'>
                        {errors.apiName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className='text-xs font-medium text-slate-700'>
                      {t('Description', '描述')}
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) =>
                        updateField('description', e.target.value)
                      }
                      rows={1}
                      className='focus:border-brand focus:ring-brand/30 mt-1 w-full resize-y rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                    />
                  </div>
                </div>

                {mode === 'edit' && (
                  <div>
                    <label className='text-xs font-medium text-slate-700'>
                      {t('RID', 'RID')}
                    </label>
                    <div className='mt-1 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-600'>
                      {formData.rid || '—'}
                    </div>
                  </div>
                )}
              </section>
            </div>

            <section className='mt-6 rounded-lg border border-red-200 bg-red-50 p-4'>
              <p className='text-xs font-semibold text-red-700'>
                {t('Not implemented in Phase 1', '第一期不实现')}
              </p>
              <div className='mt-4 grid gap-6 lg:grid-cols-2'>
                <div>
                  <label className='text-xs font-medium text-red-700'>
                    {t('Status', '状态')}
                  </label>
                  <select
                    value={formData.status}
                    disabled
                    className='mt-1 w-full rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-500 outline-none'
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className='text-xs font-medium text-red-700'>
                    {t('Configuration', '业务规则')}
                  </label>
                  <div className='pointer-events-none mt-2 space-y-3 text-xs text-red-600'>
                    {storageVersion === 'OSv2' ? (
                      <>
                        <label className='flex items-center justify-between rounded-md border border-red-200 px-3 py-2 text-sm text-red-600'>
                          <span>{t('Required', '必填')}</span>
                          <input
                            type='checkbox'
                            checked={formData.requiredEnabled}
                            disabled
                            className='h-4 w-4 rounded border-red-200 text-red-500 focus:ring-0'
                          />
                        </label>
                        {formData.requiredEnabled &&
                          isArrayBaseType(formData.baseType) && (
                            <label className='flex items-center justify-between rounded-md border border-red-200 px-3 py-2 text-sm text-red-600'>
                              <span>
                                {t('Allow empty arrays', '允许空数组')}
                              </span>
                              <input
                                type='checkbox'
                                checked={formData.allowEmptyArrays}
                                disabled
                                className='h-4 w-4 rounded border-red-200 text-red-500 focus:ring-0'
                              />
                            </label>
                          )}
                        {formData.requiredEnabled && (
                          <div className='rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600'>
                            {t(
                              'Required properties may introduce constraints on existing data.',
                              '开启必填可能影响历史数据的可用性'
                            )}
                          </div>
                        )}
                      </>
                    ) : (
                      <p className='text-xs text-red-600'>
                        {t('Not available for OSv1', 'OSv1 暂不支持')}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className='text-xs font-medium text-red-700'>
                    {t('Keys', '键')}
                  </label>
                  <div className='pointer-events-none mt-2 space-y-2 text-sm text-red-600'>
                    {[
                      { value: 'none', label: t('None', '无') },
                      { value: 'titleKey', label: t('Title key', '标题键') },
                      { value: 'primaryKey', label: t('Primary key', '主键') }
                    ].map((option) => (
                      <label
                        key={option.value}
                        className='flex items-center gap-2'
                      >
                        <input
                          type='radio'
                          checked={formData.keyRole === option.value}
                          disabled
                          className='h-4 w-4 border-red-200 text-red-500 focus:ring-0'
                        />
                        <span>{option.label}</span>
                      </label>
                    ))}
                  </div>
                  {formData.keyRole === 'primaryKey' && (
                    <div className='mt-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600'>
                      {t(
                        'Primary key changes may impact existing data and indexing.',
                        '主键变更可能影响现有数据与索引'
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <label className='text-xs font-medium text-red-700'>
                    {t('Formatting', '格式化')}
                  </label>
                  <div className='pointer-events-none mt-2 space-y-3 text-xs text-red-600'>
                    <div>
                      <p className='text-[11px] font-semibold'>
                        {t('Value formatting', '值格式化')}
                      </p>
                      <div className='mt-1'>{renderValueFormatting(true)}</div>
                    </div>
                    <div>
                      <p className='text-[11px] font-semibold'>
                        {t('Conditional formatting', '条件格式化')}
                      </p>
                      <div className='mt-1 opacity-70'>
                        {renderConditionalFormatting()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className='flex items-center justify-end gap-2 border-t border-slate-200 px-6 py-4'>
            <button
              type='button'
              onClick={onClose}
              className='rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900'
            >
              {t('Cancel', '取消')}
            </button>
            <button
              type='button'
              onClick={handleSave}
              className='bg-brand rounded-md px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-600'
            >
              {t('Save property', '保存属性')}
            </button>
          </div>
        </div>
      </div>

      {showFormattingModal && (
        <ConditionalFormattingRuleModal
          open={showFormattingModal}
          onClose={() => {
            setShowFormattingModal(false);
            setEditingRule(null);
            setEditingRuleIndex(null);
          }}
          onSave={handleSaveRule}
          rule={editingRule}
          properties={existingProperties}
          currentProperty={{
            id: formData.id || 'property',
            displayName: formData.displayName || '',
            apiName: formData.apiName || '',
            baseType: formData.baseType || 'String',
            status: formData.status || 'Experimental'
          }}
        />
      )}
    </>
  );
}
