'use client';

import { useState, useEffect } from 'react';
import {
  ExclamationTriangleIcon,
  ChevronDownIcon,
  KeyIcon,
  FlagIcon,
  InformationCircleIcon,
  PlusIcon,
  TrashIcon,
  PencilIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import type {
  Property,
  BaseType,
  ConditionalFormattingRule,
  Visibility,
  RenderHint
} from './PropertyList';
import { ConditionalFormattingRuleModal } from './ConditionalFormattingRuleModal';

interface PropertyEditorProps {
  property: Property | null;
  onSave: (property: Property) => void;
  onCancel?: () => void;
  existingProperties: Property[];
  availableColumns?: Array<{ id: string; name: string; type: string }>;
  availableActions?: Array<{ id: string; name: string; description?: string }>;
}

type TabId = 'general' | 'display' | 'interaction' | 'details' | 'advanced';

export default function PropertyEditor({
  property,
  onSave,
  onCancel,
  existingProperties,
  availableColumns = [],
  availableActions = []
}: PropertyEditorProps) {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<TabId>('general');
  const [formData, setFormData] = useState<Partial<Property>>({
    displayName: '',
    apiName: '',
    baseType: 'String',
    status: 'Active',
    description: '',
    backingColumn: undefined,
    isPrimaryKey: false,
    isTitleKey: false,
    isRequired: false,
    isArray: false,
    valueFormatting: undefined,
    conditionalFormatting: [],
    visibility: 'normal',
    inlineEditAction: undefined,
    typeClasses: [],
    renderHints: []
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [hasChanges, setHasChanges] = useState(false);
  const [isEditingBasics, setIsEditingBasics] = useState(false);
  const [isEditingSource, setIsEditingSource] = useState(false);
  const [showMediaSourceModal, setShowMediaSourceModal] = useState(false);
  const [mediaSourceType, setMediaSourceType] = useState<
    'Media set' | 'Dataset'
  >('Media set');
  const [mediaSourceName, setMediaSourceName] = useState('Articles');
  const [showFormattingModal, setShowFormattingModal] = useState(false);
  const [editingRule, setEditingRule] =
    useState<ConditionalFormattingRule | null>(null);
  const [editingRuleIndex, setEditingRuleIndex] = useState<number | null>(null);
  const [dataConnection, setDataConnection] =
    useState<string>('用户中心（生产）');

  // Mock available data connections
  const availableDataConnections = [
    '用户中心（生产）',
    '订单库（生产）',
    '埋点库（测试）'
  ];

  type ValueFormattingType = NonNullable<
    NonNullable<Property['valueFormatting']>['type']
  >;

  useEffect(() => {
    if (property) {
      setFormData({
        id: property.id,
        displayName: property.displayName,
        apiName: property.apiName,
        baseType: property.baseType || 'String',
        status: property.status,
        description: property.description || '',
        backingColumn:
          property.backingColumn ||
          property.apiName ||
          property.displayName ||
          undefined,
        backingColumnType: property.backingColumnType,
        isPrimaryKey: property.isPrimaryKey || false,
        isTitleKey: property.isTitleKey || false,
        isRequired: property.isRequired || false,
        isArray: property.isArray || false,
        valueFormatting: property.valueFormatting,
        conditionalFormatting: property.conditionalFormatting || [],
        visibility: property.visibility || 'normal',
        inlineEditAction: property.inlineEditAction,
        typeClasses: property.typeClasses || [],
        renderHints: property.renderHints || [],
        rid: property.rid,
        createdAt: property.createdAt,
        updatedAt: property.updatedAt,
        hasEdits: property.hasEdits
      });
      setDataConnection('用户中心（生产）');
      setHasChanges(false);
      setErrors({});
      setActiveTab('general');
      setIsEditingBasics(false);
      setIsEditingSource(false);
    } else {
      setFormData({
        displayName: '',
        apiName: '',
        baseType: 'String',
        status: 'Active',
        description: '',
        backingColumn: undefined,
        isPrimaryKey: false,
        isTitleKey: false,
        isRequired: false,
        isArray: false,
        valueFormatting: undefined,
        conditionalFormatting: [],
        visibility: 'normal',
        inlineEditAction: undefined,
        typeClasses: [],
        renderHints: []
      });
      setDataConnection('用户中心（生产）');
      setHasChanges(false);
      setErrors({});
      setIsEditingBasics(false);
      setIsEditingSource(false);
    }
  }, [property]);

  const updateField = <K extends keyof Property>(
    field: K,
    value: Property[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setHasChanges(true);
    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Display Name validation
    if (!formData.displayName?.trim()) {
      newErrors.displayName = t('Display Name is required', '显示名称是必需的');
    }

    // API Name validation
    if (!formData.apiName?.trim()) {
      newErrors.apiName = t('API Name is required', 'API 名称是必需的');
    } else if (!/^[a-z][a-zA-Z0-9]*$/.test(formData.apiName)) {
      newErrors.apiName = t(
        'API Name must be camelCase (start with lowercase letter)',
        'API 名称必须是驼峰命名（以小写字母开头）'
      );
    } else if (
      existingProperties.some(
        (p) => p.id !== property?.id && p.apiName === formData.apiName
      )
    ) {
      newErrors.apiName = t('API Name must be unique', 'API 名称必须唯一');
    }

    // Primary Key validation
    if (formData.isPrimaryKey) {
      const otherPrimaryKey = existingProperties.find(
        (p) => p.id !== property?.id && p.isPrimaryKey
      );
      if (otherPrimaryKey) {
        newErrors.isPrimaryKey = t(
          'Only one property can be the Primary Key',
          '只能有一个属性作为主键'
        );
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;

    if (!property || !formData.id) {
      // Creating new property - generate ID
      const newProperty: Property = {
        id: `prop-${Date.now()}`,
        displayName: formData.displayName!,
        apiName: formData.apiName!,
        baseType: formData.baseType!,
        status: formData.status!,
        description: formData.description,
        backingColumn: formData.backingColumn,
        backingColumnType: availableColumns.find(
          (c) => c.id === formData.backingColumn
        )?.type,
        isPrimaryKey: formData.isPrimaryKey,
        isTitleKey: formData.isTitleKey,
        valueFormatting: formData.valueFormatting,
        conditionalFormatting: formData.conditionalFormatting
      };
      onSave(newProperty);
    } else {
      // Updating existing property
      const updatedProperty: Property = {
        ...property,
        ...formData,
        backingColumnType: availableColumns.find(
          (c) => c.id === formData.backingColumn
        )?.type
      } as Property;
      onSave(updatedProperty);
    }
    setIsEditingBasics(false);
    setIsEditingSource(false);
  };

  // Empty state
  if (!property) {
    return (
      <div className='flex h-full items-center justify-center bg-slate-50'>
        <div className='text-center'>
          <InformationCircleIcon className='mx-auto h-12 w-12 text-slate-400' />
          <p className='mt-4 text-sm font-medium text-slate-900'>
            {t('Select a property to edit', '选择一个属性进行编辑')}
          </p>
          <p className='mt-2 text-xs text-slate-500'>
            {t(
              'Click on a property from the list to view and edit its details',
              '从列表中选择一个属性以查看和编辑其详细信息'
            )}
          </p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'general' as TabId, label: t('General', '常规') },
    { id: 'display' as TabId, label: t('Display', '显示') },
    {
      id: 'interaction' as TabId,
      label: t('Interaction', '交互'),
      disabled: true
    },
    { id: 'details' as TabId, label: t('Details', '详情'), disabled: true },
    { id: 'advanced' as TabId, label: t('Advanced', '高级'), disabled: true }
  ];
  const enabledTabs = tabs.filter((tab) => !tab.disabled);
  const disabledTabs = tabs.filter((tab) => tab.disabled);

  return (
    <div className='flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white'>
      {/* Header */}
      <div className='flex items-center justify-between border-b border-slate-200 bg-slate-50/60 px-4 py-3'>
        <div className='flex items-center gap-3'>
          <div className='flex h-7 w-7 items-center justify-center rounded bg-slate-100'>
            <span className='text-[11px] font-semibold text-slate-700'>
              {formData.baseType === 'String'
                ? '""'
                : formData.baseType === 'Integer' ||
                    formData.baseType === 'Double'
                  ? '123'
                  : formData.baseType === 'Date' ||
                      formData.baseType === 'Timestamp'
                    ? 'T'
                    : formData.baseType === 'Boolean'
                      ? 'B'
                      : formData.baseType === 'Geopoint'
                        ? 'GEO'
                        : formData.baseType === 'Media reference'
                          ? 'MR'
                          : '?'}
            </span>
          </div>
          <div>
            <div className='flex items-center gap-2'>
              <span className='text-sm font-semibold text-slate-900'>
                {formData.displayName || t('Days Til Due', 'Days Til Due')}
              </span>
              <span
                className={`flex h-1.5 w-1.5 rounded-full ${
                  formData.status === 'Experimental'
                    ? 'bg-amber-500'
                    : formData.status === 'Deprecated'
                      ? 'bg-rose-500'
                      : 'bg-emerald-500'
                }`}
              />
            </div>
            <div className='mt-0.5 text-xs text-slate-500'>
              <span className='font-mono'>{formData.apiName || '—'}</span>
            </div>
          </div>
        </div>
        <div className='flex items-center gap-2'>
          <button
            onClick={handleSave}
            disabled={!hasChanges}
            className={`rounded-md px-4 py-2 text-sm font-semibold shadow-sm transition-colors ${
              hasChanges
                ? 'bg-brand text-white hover:bg-blue-600'
                : 'bg-brand/60 cursor-not-allowed text-white'
            }`}
          >
            {t('Save', '保存')}
          </button>
          {onCancel && (
            <button
              onClick={onCancel}
              className='rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
            >
              <TrashIcon className='h-4 w-4' />
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className='bg-white px-2 py-2'>
        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as TabId)}
          className='flex items-center justify-between gap-2'
        >
          <TabsList className='h-9 bg-slate-100'>
            {enabledTabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className='text-xs font-semibold'
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsList className='h-9 bg-slate-50'>
            {disabledTabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                disabled
                className='text-xs font-semibold text-slate-300'
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Tab Content */}
      <div className='flex-1 overflow-y-auto p-4'>
        {activeTab === 'general' && renderGeneralTab()}
        {activeTab === 'display' && renderDisplayTab()}
        {activeTab === 'interaction' && renderInteractionTab()}
        {activeTab === 'details' && renderDetailsTab()}
        {activeTab === 'advanced' && renderAdvancedTab()}
      </div>

      {/* Modals */}
      {showMediaSourceModal && renderMediaSourceModal()}
      {property && showFormattingModal && (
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
            id: property.id,
            displayName: formData.displayName || '',
            apiName: formData.apiName || '',
            baseType: formData.baseType || 'String',
            status: formData.status || 'Active'
          }}
        />
      )}
    </div>
  );

  // ========== TAB RENDERERS ==========

  function renderGeneralTab() {
    const isBasicLocked = !isEditingBasics;
    const isSourceLocked = !isEditingSource;
    const disabledSectionClass = 'pointer-events-none opacity-60';
    const editLinkClass =
      'text-xs font-medium text-brand hover:underline whitespace-nowrap';
    const selectedColumnType = availableColumns.find(
      (c) => c.id === formData.backingColumn
    )?.type;
    const hasTypeMismatch =
      formData.backingColumn &&
      selectedColumnType &&
      !isTypeCompatible(formData.baseType!, selectedColumnType);

    return (
      <div className='space-y-4'>
        {/* Overview Section */}
        <section className='space-y-4 rounded-lg border border-slate-200 bg-white p-3'>
          <h3 className='text-sm font-semibold text-slate-900'>
            {t('Overview', '概览')}
          </h3>

          {/* Data Connection */}
          <div className='flex items-start'>
            <label className='w-32 flex-shrink-0 pt-1 text-[13px] font-medium text-slate-700'>
              {t('Data connection', '数据连接')}
            </label>
            <div className='flex-1'>
              <div className='flex items-center gap-2'>
                <div className='relative flex-1'>
                  <select
                    value={dataConnection}
                    onChange={(e) => setDataConnection(e.target.value)}
                    disabled={isSourceLocked}
                    className={`w-full appearance-none rounded-md border px-3 py-1.5 pr-10 text-[13px] transition-colors outline-none ${
                      isSourceLocked
                        ? 'cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400'
                        : 'focus:border-brand focus:ring-brand/30 border-slate-300 bg-white text-slate-900 focus:ring-2'
                    }`}
                  >
                    {availableDataConnections.map((conn) => (
                      <option key={conn} value={conn}>
                        {conn}
                      </option>
                    ))}
                  </select>
                  <div className='pointer-events-none absolute top-1/2 right-3 -translate-y-1/2'>
                    <ChevronDownIcon className='h-4 w-4 text-slate-400' />
                  </div>
                </div>
                {isSourceLocked && (
                  <button
                    type='button'
                    onClick={() => setIsEditingSource(true)}
                    className={editLinkClass}
                  >
                    {t('Edit', '编辑')}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Source Field */}
          <div className='flex items-start'>
            <label className='w-32 flex-shrink-0 pt-1 text-[13px] font-medium text-slate-700'>
              {t('Source field', '来源字段')}
            </label>
            <div className='flex-1'>
              <div className='flex items-center gap-2'>
                <div className='relative flex-1'>
                  <select
                    value={
                      formData.backingColumn ||
                      formData.apiName ||
                      formData.displayName ||
                      ''
                    }
                    onChange={(e) =>
                      updateField('backingColumn', e.target.value || undefined)
                    }
                    disabled={isSourceLocked}
                    className={`w-full appearance-none rounded-md border px-3 py-1.5 pr-10 text-[13px] transition-colors outline-none ${
                      isSourceLocked
                        ? 'cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400'
                        : 'focus:border-brand focus:ring-brand/30 border-slate-300 bg-white text-slate-900 focus:ring-2'
                    }`}
                  >
                    {!formData.backingColumn &&
                      (formData.apiName || formData.displayName) && (
                        <option
                          value={formData.apiName || formData.displayName || ''}
                        >
                          {formData.apiName || formData.displayName}
                        </option>
                      )}
                    {availableColumns.map((col) => (
                      <option key={col.id} value={col.id}>
                        {col.name} ({col.type})
                      </option>
                    ))}
                  </select>
                  <div className='pointer-events-none absolute top-1/2 right-3 -translate-y-1/2'>
                    <ChevronDownIcon className='h-4 w-4 text-slate-400' />
                  </div>
                </div>
                {isSourceLocked && (
                  <button
                    type='button'
                    onClick={() => setIsEditingSource(true)}
                    className={editLinkClass}
                  >
                    {t('Edit', '编辑')}
                  </button>
                )}
              </div>
              {hasTypeMismatch && (
                <div className='mt-3 flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2.5'>
                  <ExclamationTriangleIcon className='mt-0.5 h-4 w-4 flex-shrink-0 text-amber-600' />
                  <div className='flex-1'>
                    <p className='text-sm font-medium text-amber-900'>
                      {t('Type Mismatch Warning', '类型不匹配警告')}
                    </p>
                    <p className='mt-1 text-xs text-amber-700'>
                      {t(
                        'Column type ({colType}) may not be compatible with property base type ({propType})',
                        '列类型（{colType}）可能与属性基础类型（{propType}）不兼容'
                      )
                        .replace('{colType}', selectedColumnType || '')
                        .replace('{propType}', formData.baseType || '')}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Display Name */}
          <div className='flex items-start'>
            <label className='w-32 flex-shrink-0 pt-1 text-[13px] font-medium text-slate-700'>
              {t('Display name', '显示名称')}
            </label>
            <div className='flex-1'>
              <div className='flex items-center gap-2'>
                <input
                  type='text'
                  value={formData.displayName || ''}
                  onChange={(e) => updateField('displayName', e.target.value)}
                  readOnly={isBasicLocked}
                  className={`w-full rounded-md border px-3 py-1.5 text-[13px] transition-colors outline-none ${
                    errors.displayName
                      ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                      : isBasicLocked
                        ? 'border-slate-200 bg-slate-50 text-slate-500'
                        : 'focus:border-brand focus:ring-brand/30 border-slate-300 bg-white text-slate-900 focus:ring-2'
                  } ${isBasicLocked ? 'cursor-not-allowed' : ''}`}
                  placeholder={t('Days Til Due', 'Days Til Due')}
                />
                {isBasicLocked && (
                  <button
                    type='button'
                    onClick={() => setIsEditingBasics(true)}
                    className={editLinkClass}
                  >
                    {t('Edit', '编辑')}
                  </button>
                )}
              </div>
              {errors.displayName && (
                <p className='mt-1 text-xs text-red-600'>
                  {errors.displayName}
                </p>
              )}
            </div>
          </div>

          {/* Base Type */}
          <div className='flex items-start'>
            <label className='w-32 flex-shrink-0 pt-1 text-[13px] font-medium text-slate-700'>
              {t('Type', '类型')}
            </label>
            <div className='flex-1'>
              <div className='flex items-center gap-2'>
                <div className='relative flex-1'>
                  <select
                    value={formData.baseType || 'String'}
                    onChange={(e) =>
                      updateField('baseType', e.target.value as BaseType)
                    }
                    disabled={isBasicLocked}
                    className={`w-full appearance-none rounded-md border px-3 py-1.5 pr-10 text-[13px] transition-colors outline-none ${
                      isBasicLocked
                        ? 'cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400'
                        : 'focus:border-brand focus:ring-brand/30 border-slate-300 bg-white text-slate-900 focus:ring-2'
                    }`}
                  >
                    <option value='String'>{t('String', '字符串')}</option>
                    <option value='Integer'>{t('Integer', '整数')}</option>
                    <option value='Double'>
                      {t('Double', '双精度浮点数')}
                    </option>
                    <option value='Date'>{t('Date', '日期')}</option>
                    <option value='Timestamp'>
                      {t('Timestamp', '时间戳')}
                    </option>
                    <option value='Boolean'>{t('Boolean', '布尔值')}</option>
                    <option value='Geopoint'>
                      {t('Geopoint', '地理位置点')}
                    </option>
                    <option value='Media reference'>
                      {t('Media reference', '媒体引用')}
                    </option>
                  </select>
                  <div className='pointer-events-none absolute top-1/2 right-3 -translate-y-1/2'>
                    <ChevronDownIcon className='h-4 w-4 text-slate-400' />
                  </div>
                </div>
                {isBasicLocked && (
                  <button
                    type='button'
                    onClick={() => setIsEditingBasics(true)}
                    className={editLinkClass}
                  >
                    {t('Edit', '编辑')}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* API Name */}
          <div className='flex items-start'>
            <label className='w-32 flex-shrink-0 pt-1 text-[13px] font-medium text-slate-700'>
              {t('API name', 'API 名称')}
            </label>
            <div className='flex-1'>
              <div className='flex items-center gap-2'>
                <input
                  type='text'
                  value={formData.apiName || ''}
                  onChange={(e) => {
                    const value = e.target.value;
                    const camelCase = value
                      .split(/\s+/)
                      .map((word, idx) =>
                        idx === 0
                          ? word.toLowerCase()
                          : word.charAt(0).toUpperCase() +
                            word.slice(1).toLowerCase()
                      )
                      .join('')
                      .replace(/[^a-zA-Z0-9]/g, '');
                    updateField('apiName', camelCase);
                  }}
                  readOnly={isBasicLocked}
                  className={`w-full rounded-md border px-3 py-1.5 font-mono text-[13px] transition-colors outline-none ${
                    errors.apiName
                      ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                      : isBasicLocked
                        ? 'border-slate-200 bg-slate-50 text-slate-500'
                        : 'focus:border-brand focus:ring-brand/30 border-slate-300 bg-white text-slate-900 focus:ring-2'
                  } ${isBasicLocked ? 'cursor-not-allowed' : ''}`}
                  placeholder='daysTilDue'
                />
                {isBasicLocked && (
                  <button
                    type='button'
                    onClick={() => setIsEditingBasics(true)}
                    className={editLinkClass}
                  >
                    {t('Edit', '编辑')}
                  </button>
                )}
              </div>
              {errors.apiName && (
                <p className='mt-1 text-xs text-red-600'>{errors.apiName}</p>
              )}
            </div>
          </div>

          {/* Description */}
          <div className='flex items-start'>
            <label className='w-32 flex-shrink-0 pt-1 text-[13px] font-medium text-slate-700'>
              {t('Description', '描述')}
            </label>
            <div className='flex-1'>
              <textarea
                value={formData.description || ''}
                onChange={(e) => updateField('description', e.target.value)}
                rows={2}
                className='focus:border-brand focus:ring-brand/30 w-full resize-none rounded-md border border-slate-300 bg-white px-3 py-1.5 text-[13px] text-slate-900 transition-colors outline-none focus:ring-2'
                placeholder=''
              />
            </div>
          </div>
        </section>

        <section className='space-y-3 rounded-lg border border-rose-200 bg-rose-50/60 p-3'>
          <h3 className='text-sm font-semibold text-rose-700'>
            {t('Not in phase 1', '第一期不实现')}
          </h3>
          <div
            className={`divide-y divide-rose-200/70 ${disabledSectionClass}`}
          >
            {/* Value Type */}
            <div className='flex items-start py-2.5'>
              <label className='w-32 flex-shrink-0 pt-1 text-[13px] font-medium text-rose-700'>
                {t('Value type', '值类型')}
              </label>
              <div className='flex-1'>
                <div className='relative'>
                  <select
                    disabled
                    className='w-full appearance-none rounded-md border border-rose-200 bg-rose-50 px-3 py-1.5 pr-10 text-[13px] text-rose-400 outline-none'
                  >
                    <option value=''>{t('None', '无')}</option>
                    <option value='email'>{t('Email', '电子邮件')}</option>
                    <option value='url'>{t('URL', '网址')}</option>
                    <option value='uuid'>{t('UUID', '唯一标识符')}</option>
                    <option value='currency'>{t('Currency', '货币')}</option>
                    <option value='percentage'>
                      {t('Percentage', '百分比')}
                    </option>
                  </select>
                  <div className='pointer-events-none absolute top-1/2 right-3 -translate-y-1/2'>
                    <ChevronDownIcon className='h-4 w-4 text-rose-300' />
                  </div>
                </div>
              </div>
            </div>

            {/* Is Array */}
            <div className='flex items-start py-2.5'>
              <label className='w-32 flex-shrink-0 pt-1 text-[13px] font-medium text-rose-700'>
                {t('Allow multiple', '允许多值')}
              </label>
              <div className='flex-1'>
                <div className='flex items-center gap-3 pt-0.5'>
                  <label className='relative inline-flex cursor-not-allowed'>
                    <input
                      type='checkbox'
                      checked={formData.isArray || false}
                      onChange={(e) => updateField('isArray', e.target.checked)}
                      className='peer sr-only'
                      disabled
                    />
                    <div className='h-5 w-9 rounded-full bg-rose-100'>
                      <div className='h-4 w-4 translate-x-0.5 translate-y-0.5 rounded-full bg-white shadow-sm'></div>
                    </div>
                  </label>
                  <span className='text-xs text-rose-400'>
                    {t('Store multiple values', '存储多个值')}
                  </span>
                </div>
                <p className='mt-1 text-xs text-rose-400'>
                  {t(
                    'Enable this to store an array of values for this property',
                    '启用此选项可为此属性存储多个值'
                  )}
                </p>
              </div>
            </div>

            {/* Status */}
            <div className='flex items-start py-2.5'>
              <label className='w-32 flex-shrink-0 pt-1 text-[13px] font-medium text-rose-700'>
                <span>{t('Status', '状态')}</span>
              </label>
              <div className='flex-1 pt-1'>
                <span className='text-[13px] font-medium text-rose-400'>
                  {formData.status === 'Active'
                    ? t('Active', '运行中')
                    : formData.status === 'Experimental'
                      ? t('Experimental', '测试状态')
                      : t('Deprecated', '已弃用')}
                </span>
              </div>
            </div>

            {/* Title Key */}
            <div className='flex items-center justify-between py-2.5'>
              <div className='flex items-center gap-3'>
                <div className='flex h-7 w-7 items-center justify-center rounded-md bg-rose-100'>
                  <FlagIcon className='h-4 w-4 text-rose-400' />
                </div>
                <div>
                  <p className='text-[13px] font-medium text-rose-700'>
                    {t('Title key', '标题键')}
                  </p>
                  <p className='mt-0.5 text-xs text-rose-400'>
                    {t('Current:', '当前：')}{' '}
                    <span className='font-mono text-rose-500'>item</span>
                  </p>
                </div>
              </div>
              <label className='relative inline-flex cursor-not-allowed'>
                <input
                  type='checkbox'
                  checked={formData.isTitleKey || false}
                  onChange={(e) => updateField('isTitleKey', e.target.checked)}
                  className='peer sr-only'
                  disabled
                />
                <div className='h-5 w-9 rounded-full bg-rose-100'>
                  <div className='h-4 w-4 translate-x-0.5 translate-y-0.5 rounded-full bg-white shadow-sm'></div>
                </div>
              </label>
            </div>

            {/* Primary Key */}
            <div className='flex items-center justify-between py-2.5'>
              <div className='flex items-center gap-3'>
                <div className='flex h-7 w-7 items-center justify-center rounded-md bg-rose-100'>
                  <KeyIcon className='h-4 w-4 text-rose-400' />
                </div>
                <div>
                  <p className='text-[13px] font-medium text-rose-700'>
                    {t('Primary key', '主键')}
                  </p>
                  <p className='mt-0.5 text-xs text-rose-400'>
                    {t('Current:', '当前：')}{' '}
                    <span className='font-mono text-rose-500'>Order Id</span>
                  </p>
                </div>
              </div>
              <label className='relative inline-flex cursor-not-allowed'>
                <input
                  type='checkbox'
                  checked={formData.isPrimaryKey || false}
                  onChange={(e) =>
                    updateField('isPrimaryKey', e.target.checked)
                  }
                  className='peer sr-only'
                  disabled
                />
                <div className='h-5 w-9 rounded-full bg-rose-100'>
                  <div className='h-4 w-4 translate-x-0.5 translate-y-0.5 rounded-full bg-white shadow-sm'></div>
                </div>
              </label>
              {errors.isPrimaryKey && (
                <p className='mt-2 text-xs text-red-600'>
                  {errors.isPrimaryKey}
                </p>
              )}
            </div>

            {/* Required */}
            <div className='flex items-center justify-between py-2.5'>
              <div className='flex items-center gap-3'>
                <div className='flex h-7 w-7 items-center justify-center rounded-md bg-rose-100'>
                  <InformationCircleIcon className='h-4 w-4 text-rose-400' />
                </div>
                <div>
                  <p className='text-[13px] font-medium text-rose-700'>
                    {t('Required', '必需')}
                  </p>
                  <p className='mt-0.5 text-xs text-rose-400'>
                    {t('This property must have a value', '此属性必须有值')}
                  </p>
                </div>
              </div>
              <label className='relative inline-flex cursor-not-allowed'>
                <input
                  type='checkbox'
                  checked={formData.isRequired || false}
                  onChange={(e) => updateField('isRequired', e.target.checked)}
                  className='peer sr-only'
                  disabled
                />
                <div className='h-5 w-9 rounded-full bg-rose-100'>
                  <div className='h-4 w-4 translate-x-0.5 translate-y-0.5 rounded-full bg-white shadow-sm'></div>
                </div>
              </label>
            </div>
          </div>
        </section>
      </div>
    );
  }

  function renderDisplayTab() {
    const disabledSectionClass = 'pointer-events-none opacity-60';

    return (
      <div className='space-y-4'>
        {/* Conditional Formatting Section */}
        <section className='space-y-4 rounded-lg border border-slate-200 bg-white p-4'>
          <h3 className='text-sm font-semibold text-slate-900'>
            {t('Conditional Formatting', '条件格式化')}
          </h3>
          <div className='space-y-3'>{renderConditionalFormatting()}</div>
        </section>

        <section className='space-y-3 rounded-lg border border-rose-200 bg-rose-50/60 p-3'>
          <h3 className='text-sm font-semibold text-rose-700'>
            {t('Not in phase 1', '第一期不实现')}
          </h3>
          <div className={`space-y-3 ${disabledSectionClass}`}>
            {/* Visibility Section */}
            <div className='flex items-start'>
              <label className='w-32 flex-shrink-0 pt-1 text-[13px] font-medium text-rose-700'>
                {t('Visibility', '可见性')}
              </label>
              <div className='flex-1'>
                <div className='relative'>
                  <select
                    value={formData.visibility || 'normal'}
                    onChange={(e) =>
                      updateField('visibility', e.target.value as Visibility)
                    }
                    disabled
                    className='w-full appearance-none rounded-md border border-rose-200 bg-rose-50 px-3 py-1.5 pr-10 text-[13px] text-rose-400 outline-none'
                  >
                    <option value='prominent'>
                      {t('Prominent - Always visible', '突出 - 始终可见')}
                    </option>
                    <option value='normal'>
                      {t('Normal - Default visibility', '正常 - 默认可见性')}
                    </option>
                    <option value='hidden'>
                      {t('Hidden - Hidden by default', '隐藏 - 默认隐藏')}
                    </option>
                  </select>
                  <div className='pointer-events-none absolute top-1/2 right-3 -translate-y-1/2'>
                    <ChevronDownIcon className='h-4 w-4 text-rose-300' />
                  </div>
                </div>
                <p className='mt-1 text-xs text-rose-400'>
                  {formData.visibility === 'prominent' &&
                    t(
                      'This property will always be visible in UI components',
                      '此属性将始终在UI组件中可见'
                    )}
                  {formData.visibility === 'normal' &&
                    t(
                      'This property will be visible with default settings',
                      '此属性将以默认设置可见'
                    )}
                  {formData.visibility === 'hidden' &&
                    t(
                      'This property will be hidden by default but can be shown',
                      '此属性默认隐藏但可以显示'
                    )}
                </p>
              </div>
            </div>

            {/* Value Formatting Section */}
            <div className='flex items-start'>
              <label className='w-32 flex-shrink-0 pt-1 text-[13px] font-medium text-rose-700'>
                {t('Value Formatting', '值格式化')}
              </label>
              <div className='flex-1'>{renderValueFormatting(true)}</div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  function renderInteractionTab() {
    return (
      <div className='space-y-6'>
        {/* Inline Edit Section */}
        <section className='space-y-4 rounded-lg border border-slate-200 bg-white p-4'>
          <div>
            <h3 className='text-sm font-semibold text-slate-900'>
              {t('Inline Edit', '内联编辑')}
            </h3>
            <p className='mt-1.5 text-xs text-slate-500'>
              {t(
                'Configure an action to enable quick editing of this property from Object Explorer or other views.',
                '配置一个操作以便从对象浏览器或其他视图快速编辑此属性。'
              )}
            </p>
          </div>

          {/* Action Selection */}
          <div className='flex items-start'>
            <label className='w-32 flex-shrink-0 pt-2 text-sm font-medium text-slate-700'>
              {t('Edit action', '编辑操作')}
            </label>
            <div className='flex-1'>
              <div className='relative'>
                <select
                  value={formData.inlineEditAction || ''}
                  onChange={(e) =>
                    updateField('inlineEditAction', e.target.value || undefined)
                  }
                  className='focus:border-brand focus:ring-brand/30 w-full appearance-none rounded-md border border-slate-300 bg-white px-3 py-2 pr-10 text-sm text-slate-900 transition-colors outline-none focus:ring-2'
                >
                  <option value=''>
                    {t('None - Inline edit disabled', '无 - 禁用内联编辑')}
                  </option>
                  {availableActions.map((action) => (
                    <option key={action.id} value={action.id}>
                      {action.name}
                    </option>
                  ))}
                </select>
                <div className='pointer-events-none absolute top-1/2 right-3 -translate-y-1/2'>
                  <ChevronDownIcon className='h-4 w-4 text-slate-400' />
                </div>
              </div>
              {formData.inlineEditAction ? (
                <div className='mt-3 rounded-md border border-blue-200 bg-blue-50 px-3 py-2.5'>
                  <div className='flex items-start gap-2'>
                    <InformationCircleIcon className='mt-0.5 h-4 w-4 flex-shrink-0 text-blue-600' />
                    <div className='flex-1'>
                      <p className='text-sm font-medium text-blue-900'>
                        {t('Inline edit enabled', '已启用内联编辑')}
                      </p>
                      <p className='mt-1 text-xs text-blue-700'>
                        {(() => {
                          const selectedAction = availableActions.find(
                            (a) => a.id === formData.inlineEditAction
                          );
                          return (
                            selectedAction?.description ||
                            t(
                              'Users can edit this property directly from views',
                              '用户可以直接从视图编辑此属性'
                            )
                          );
                        })()}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <p className='mt-2 text-xs text-slate-500'>
                  {t(
                    'Select an action to enable inline editing for this property',
                    '选择一个操作以启用此属性的内联编辑'
                  )}
                </p>
              )}
            </div>
          </div>

          {/* Help Text */}
          {availableActions.length === 0 && (
            <div className='rounded-md border border-amber-200 bg-amber-50 px-3 py-2.5'>
              <div className='flex items-start gap-2'>
                <ExclamationTriangleIcon className='mt-0.5 h-4 w-4 flex-shrink-0 text-amber-600' />
                <div className='flex-1'>
                  <p className='text-sm font-medium text-amber-900'>
                    {t('No actions available', '无可用操作')}
                  </p>
                  <p className='mt-1 text-xs text-amber-700'>
                    {t(
                      'Create an action type for this object type to enable inline editing.',
                      '为此对象类型创建操作类型以启用内联编辑。'
                    )}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Additional Interaction Settings */}
        <section className='space-y-4 rounded-lg border border-slate-200 bg-white p-4'>
          <h3 className='text-sm font-semibold text-slate-900'>
            {t('Edit Permissions', '编辑权限')}
          </h3>
          <div className='rounded-md border border-slate-200 bg-slate-50 px-4 py-3'>
            <p className='text-xs text-slate-600'>
              {t(
                'Edit permissions are controlled at the object type level. Configure edits in the Datasources tab.',
                '编辑权限在对象类型级别控制。在数据源选项卡中配置编辑。'
              )}
            </p>
          </div>
        </section>
      </div>
    );
  }

  function renderDetailsTab() {
    return (
      <div className='space-y-6'>
        {/* Edit History Warning */}
        {formData.hasEdits && (
          <div className='rounded-md border border-amber-200 bg-amber-50 px-4 py-3'>
            <div className='flex items-start gap-2'>
              <ExclamationTriangleIcon className='mt-0.5 h-4 w-4 flex-shrink-0 text-amber-600' />
              <div className='flex-1'>
                <p className='text-sm font-medium text-amber-900'>
                  {t('This property has received edits', '此属性已收到编辑')}
                </p>
                <p className='mt-1 text-xs text-amber-700'>
                  {t(
                    'Changing the schema of this property may affect existing edit history and data integrity.',
                    '更改此属性的架构可能会影响现有的编辑历史和数据完整性。'
                  )}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Identity Section */}
        <section className='space-y-4 rounded-lg border border-slate-200 bg-white p-4'>
          <h3 className='text-sm font-semibold text-slate-900'>
            {t('Identity', '标识')}
          </h3>

          <div className='divide-y divide-slate-200 rounded-md border border-slate-200'>
            {/* Property ID */}
            <div className='flex items-center px-4 py-3'>
              <span className='w-32 text-xs text-slate-500'>
                {t('Property ID', '属性 ID')}
              </span>
              <span className='flex-1 font-mono text-sm text-slate-700'>
                {property?.id || '—'}
              </span>
            </div>

            {/* API Name */}
            <div className='flex items-center px-4 py-3'>
              <span className='w-32 text-xs text-slate-500'>
                {t('API name', 'API 名称')}
              </span>
              <span className='flex-1 font-mono text-sm text-slate-700'>
                {formData.apiName || '—'}
              </span>
            </div>

            {/* RID */}
            <div className='flex items-center px-4 py-3'>
              <span className='w-32 text-xs text-slate-500'>
                {t('RID', 'RID')}
              </span>
              <span className='flex-1 font-mono text-sm text-slate-700'>
                {formData.rid || (
                  <span className='text-slate-400 italic'>
                    {t('Generated on save', '保存时生成')}
                  </span>
                )}
              </span>
            </div>
          </div>
        </section>

        {/* Keys Section */}
        <section className='space-y-4 rounded-lg border border-slate-200 bg-white p-4'>
          <h3 className='text-sm font-semibold text-slate-900'>
            {t('Keys', '键')}
          </h3>

          <div className='space-y-3'>
            {/* Primary Key */}
            <div className='flex items-center gap-3 rounded-md border border-slate-200 bg-white px-4 py-3'>
              <div className='flex h-8 w-8 items-center justify-center rounded-md bg-slate-100'>
                <KeyIcon className='h-4 w-4 text-slate-600' />
              </div>
              <div className='flex-1'>
                <p className='text-sm font-medium text-slate-900'>
                  {t('Primary key', '主键')}
                </p>
                <p className='mt-0.5 text-xs text-slate-500'>
                  {t('Uniquely identifies objects', '唯一标识对象')}
                </p>
              </div>
              {formData.isPrimaryKey ? (
                <span className='inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700'>
                  {t('This property', '此属性')}
                </span>
              ) : (
                <span className='text-xs text-slate-400'>
                  {existingProperties.find((p) => p.isPrimaryKey)
                    ?.displayName || t('None', '无')}
                </span>
              )}
            </div>

            {/* Title Key */}
            <div className='flex items-center gap-3 rounded-md border border-slate-200 bg-white px-4 py-3'>
              <div className='flex h-8 w-8 items-center justify-center rounded-md bg-slate-100'>
                <FlagIcon className='h-4 w-4 text-slate-600' />
              </div>
              <div className='flex-1'>
                <p className='text-sm font-medium text-slate-900'>
                  {t('Title key', '标题键')}
                </p>
                <p className='mt-0.5 text-xs text-slate-500'>
                  {t('Displayed as object title', '显示为对象标题')}
                </p>
              </div>
              {formData.isTitleKey ? (
                <span className='inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700'>
                  {t('This property', '此属性')}
                </span>
              ) : (
                <span className='text-xs text-slate-400'>
                  {existingProperties.find((p) => p.isTitleKey)?.displayName ||
                    t('None', '无')}
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Timestamps Section */}
        <section className='space-y-4 rounded-lg border border-slate-200 bg-white p-4'>
          <h3 className='text-sm font-semibold text-slate-900'>
            {t('Timestamps', '时间戳')}
          </h3>

          <div className='divide-y divide-slate-200 rounded-md border border-slate-200'>
            {/* Created Date */}
            <div className='flex items-center px-4 py-3'>
              <span className='w-32 text-xs text-slate-500'>
                {t('Created', '创建时间')}
              </span>
              <span className='flex-1 text-sm text-slate-700'>
                {formData.createdAt ? (
                  new Date(formData.createdAt).toLocaleString()
                ) : (
                  <span className='text-slate-400 italic'>
                    {t('Not available', '不可用')}
                  </span>
                )}
              </span>
            </div>

            {/* Last Modified */}
            <div className='flex items-center px-4 py-3'>
              <span className='w-32 text-xs text-slate-500'>
                {t('Last modified', '最后修改')}
              </span>
              <span className='flex-1 text-sm text-slate-700'>
                {formData.updatedAt ? (
                  new Date(formData.updatedAt).toLocaleString()
                ) : (
                  <span className='text-slate-400 italic'>
                    {t('Not available', '不可用')}
                  </span>
                )}
              </span>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // ========== MEDIA SOURCE MODAL ==========

  function renderMediaSourceModal() {
    return (
      <>
        <div
          className='fixed inset-0 z-50 bg-slate-900/40'
          onClick={() => setShowMediaSourceModal(false)}
        />
        <div className='fixed inset-0 z-[60] flex items-center justify-center p-4'>
          <div className='w-full max-w-2xl rounded-lg border border-slate-200 bg-white shadow-2xl'>
            <div className='flex items-center justify-between border-b border-slate-200 px-6 py-4'>
              <h3 className='text-lg font-semibold text-slate-900'>
                {t('Select media source', '选择媒体源')}
              </h3>
              <button
                className='rounded p-1 text-slate-500 hover:bg-slate-100'
                onClick={() => setShowMediaSourceModal(false)}
              >
                <XMarkIcon className='h-5 w-5' />
              </button>
            </div>
            <div className='space-y-4 px-6 py-4 text-sm text-slate-700'>
              <p className='text-xs text-slate-500'>
                {t(
                  'A media reference property value is a reference to a media item contained in a media set.',
                  '媒体引用属性值指向媒体集中的媒体项。'
                )}
              </p>
              <div className='grid grid-cols-2 gap-3'>
                {[
                  { id: 'Media set', label: 'Media Set', note: 'Recommended' },
                  { id: 'Dataset', label: 'Dataset', note: 'Deprecated' }
                ].map((option) => (
                  <button
                    key={option.id}
                    className={`rounded-md border px-4 py-3 text-left ${
                      mediaSourceType === option.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-slate-200 bg-white'
                    }`}
                    onClick={() =>
                      setMediaSourceType(option.id as 'Media set' | 'Dataset')
                    }
                  >
                    <p className='text-sm font-medium text-slate-900'>
                      {option.label}
                    </p>
                    <p className='text-[11px] text-slate-500'>{option.note}</p>
                  </button>
                ))}
              </div>
              <div className='rounded-md border border-slate-200 bg-white px-4 py-3'>
                <div className='flex items-center justify-between text-sm'>
                  <span>{mediaSourceName}</span>
                  <button
                    className='rounded-md border border-slate-300 px-3 py-1 text-xs text-slate-600'
                    onClick={() => setMediaSourceName('Articles')}
                  >
                    {t('Select existing', '选择现有')}
                  </button>
                </div>
              </div>
            </div>
            <div className='flex items-center justify-end gap-3 border-t border-slate-200 px-6 py-4'>
              <button
                className='rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
                onClick={() => setShowMediaSourceModal(false)}
              >
                {t('Cancel', '取消')}
              </button>
              <button
                className='rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
                onClick={() => setShowMediaSourceModal(false)}
              >
                {t('Set as media reference property', '设为媒体引用属性')}
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  function renderAdvancedTab() {
    return (
      <div className='space-y-6'>
        {/* Type Classes Section */}
        <section className='space-y-4 rounded-lg border border-slate-200 bg-white p-4'>
          <div>
            <h3 className='text-sm font-semibold text-slate-900'>
              {t('Type Classes', '类型类别')}
            </h3>
            <p className='mt-1.5 text-xs text-slate-500'>
              {t(
                "Type classes are semantic tags that help applications interpret this property's meaning and enable specific features.",
                '类型类别是帮助应用程序解释此属性含义并启用特定功能的语义标签。'
              )}
            </p>
          </div>

          <div className='flex items-start'>
            <label className='w-32 flex-shrink-0 pt-2 text-sm font-medium text-slate-700'>
              {t('Type classes', '类型类别')}
            </label>
            <div className='flex-1'>
              <div className='space-y-2'>
                {[
                  'timeline-event',
                  'geospatial',
                  'time-series',
                  'media-item',
                  'user-id',
                  'organization'
                ].map((typeClass) => (
                  <label
                    key={typeClass}
                    className='flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 hover:bg-slate-50'
                  >
                    <input
                      type='checkbox'
                      checked={
                        formData.typeClasses?.includes(typeClass) || false
                      }
                      onChange={(e) => {
                        const current = formData.typeClasses || [];
                        const updated = e.target.checked
                          ? [...current, typeClass]
                          : current.filter((tc) => tc !== typeClass);
                        updateField('typeClasses', updated);
                      }}
                      className='text-brand focus:ring-brand/30 h-4 w-4 rounded border-slate-300 focus:ring-2'
                    />
                    <span className='text-sm text-slate-900 capitalize'>
                      {typeClass.replace(/-/g, ' ')}
                    </span>
                  </label>
                ))}
              </div>
              <p className='mt-2 text-xs text-slate-500'>
                {t(
                  'Selected type classes may enable additional capabilities in specific applications.',
                  '选定的类型类别可能会在特定应用程序中启用其他功能。'
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Render Hints Section */}
        <section className='space-y-4 rounded-lg border border-slate-200 bg-white p-4'>
          <div>
            <h3 className='text-sm font-semibold text-slate-900'>
              {t('Render Hints', '渲染提示')}
            </h3>
            <p className='mt-1.5 text-xs text-slate-500'>
              {t(
                'Render hints control how this property is indexed and which operations are optimized. Some changes may require reindexing.',
                '渲染提示控制此属性的索引方式以及优化哪些操作。某些更改可能需要重新索引。'
              )}
            </p>
          </div>

          <div className='space-y-4'>
            {/* Searchable */}
            <div className='flex items-start gap-3'>
              <label className='relative mt-1 inline-flex cursor-pointer'>
                <input
                  type='checkbox'
                  checked={
                    formData.renderHints?.includes('searchable') || false
                  }
                  onChange={(e) => {
                    const current: RenderHint[] = formData.renderHints ?? [];
                    const updated: RenderHint[] = e.target.checked
                      ? [...current, 'searchable']
                      : current.filter((rh) => rh !== 'searchable');
                    updateField('renderHints', updated);
                  }}
                  className='peer sr-only'
                />
                <div className='peer-checked:bg-brand peer-focus:ring-brand/30 h-5 w-9 rounded-full bg-slate-200 transition-colors peer-focus:ring-2 peer-focus:ring-offset-2'>
                  <div className='h-4 w-4 translate-x-0.5 translate-y-0.5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-[18px]'></div>
                </div>
              </label>
              <div className='flex-1'>
                <p className='text-sm font-medium text-slate-900'>
                  {t('Searchable', '可搜索')}
                </p>
                <p className='mt-0.5 text-xs text-slate-500'>
                  {t(
                    'Enable full-text search on this property. Requires reindex.',
                    '在此属性上启用全文搜索。需要重新索引。'
                  )}
                </p>
              </div>
            </div>

            {/* Sortable */}
            <div className='flex items-start gap-3'>
              <label className='relative mt-1 inline-flex cursor-pointer'>
                <input
                  type='checkbox'
                  checked={formData.renderHints?.includes('sortable') || false}
                  onChange={(e) => {
                    const current: RenderHint[] = formData.renderHints ?? [];
                    const updated: RenderHint[] = e.target.checked
                      ? [...current, 'sortable']
                      : current.filter((rh) => rh !== 'sortable');
                    updateField('renderHints', updated);
                  }}
                  className='peer sr-only'
                />
                <div className='peer-checked:bg-brand peer-focus:ring-brand/30 h-5 w-9 rounded-full bg-slate-200 transition-colors peer-focus:ring-2 peer-focus:ring-offset-2'>
                  <div className='h-4 w-4 translate-x-0.5 translate-y-0.5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-[18px]'></div>
                </div>
              </label>
              <div className='flex-1'>
                <p className='text-sm font-medium text-slate-900'>
                  {t('Sortable', '可排序')}
                </p>
                <p className='mt-0.5 text-xs text-slate-500'>
                  {t(
                    'Enable sorting by this property in queries and views.',
                    '在查询和视图中按此属性排序。'
                  )}
                </p>
              </div>
            </div>

            {/* Selectable (Aggregatable) */}
            <div className='flex items-start gap-3'>
              <label className='relative mt-1 inline-flex cursor-pointer'>
                <input
                  type='checkbox'
                  checked={
                    formData.renderHints?.includes('selectable') || false
                  }
                  onChange={(e) => {
                    const current: RenderHint[] = formData.renderHints ?? [];
                    const updated: RenderHint[] = e.target.checked
                      ? [...current, 'selectable']
                      : current.filter((rh) => rh !== 'selectable');
                    updateField('renderHints', updated);
                  }}
                  className='peer sr-only'
                />
                <div className='peer-checked:bg-brand peer-focus:ring-brand/30 h-5 w-9 rounded-full bg-slate-200 transition-colors peer-focus:ring-2 peer-focus:ring-offset-2'>
                  <div className='h-4 w-4 translate-x-0.5 translate-y-0.5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-[18px]'></div>
                </div>
              </label>
              <div className='flex-1'>
                <p className='text-sm font-medium text-slate-900'>
                  {t('Selectable / Aggregatable', '可选择 / 可聚合')}
                </p>
                <p className='mt-0.5 text-xs text-slate-500'>
                  {t(
                    'Enable aggregations and group-by operations on this property.',
                    '在此属性上启用聚合和分组操作。'
                  )}
                </p>
              </div>
            </div>

            {/* Cardinality Hints */}
            <div className='flex items-start'>
              <label className='w-32 flex-shrink-0 pt-2 text-sm font-medium text-slate-700'>
                {t('Cardinality', '基数')}
              </label>
              <div className='flex-1'>
                <div className='relative'>
                  <select
                    value={
                      formData.renderHints?.includes('low-cardinality')
                        ? 'low-cardinality'
                        : formData.renderHints?.includes('high-cardinality')
                          ? 'high-cardinality'
                          : 'none'
                    }
                    onChange={(e) => {
                      const value = e.target.value as
                        | 'none'
                        | 'low-cardinality'
                        | 'high-cardinality';
                      const base: RenderHint[] = (
                        formData.renderHints ?? []
                      ).filter(
                        (rh) =>
                          rh !== 'low-cardinality' && rh !== 'high-cardinality'
                      );
                      const updated: RenderHint[] =
                        value === 'low-cardinality' ||
                        value === 'high-cardinality'
                          ? [...base, value]
                          : base;
                      updateField('renderHints', updated);
                    }}
                    className='focus:border-brand focus:ring-brand/30 w-full appearance-none rounded-md border border-slate-300 bg-white px-3 py-2 pr-10 text-sm text-slate-900 transition-colors outline-none focus:ring-2'
                  >
                    <option value='none'>
                      {t('None specified', '未指定')}
                    </option>
                    <option value='low-cardinality'>
                      {t('Low cardinality', '低基数')}
                    </option>
                    <option value='high-cardinality'>
                      {t('High cardinality', '高基数')}
                    </option>
                  </select>
                  <div className='pointer-events-none absolute top-1/2 right-3 -translate-y-1/2'>
                    <ChevronDownIcon className='h-4 w-4 text-slate-400' />
                  </div>
                </div>
                <p className='mt-2 text-xs text-slate-500'>
                  {t(
                    'Low cardinality optimizes for properties with few unique values (e.g., status, category). High cardinality is for properties with many unique values (e.g., IDs, names).',
                    '低基数优化具有少量唯一值的属性（例如状态、类别）。高基数用于具有许多唯一值的属性（例如ID、名称）。'
                  )}
                </p>
              </div>
            </div>

            {/* Long Text */}
            <div className='flex items-start gap-3'>
              <label className='relative mt-1 inline-flex cursor-pointer'>
                <input
                  type='checkbox'
                  checked={formData.renderHints?.includes('long-text') || false}
                  onChange={(e) => {
                    const current: RenderHint[] = formData.renderHints ?? [];
                    const updated: RenderHint[] = e.target.checked
                      ? [...current, 'long-text']
                      : current.filter((rh) => rh !== 'long-text');
                    updateField('renderHints', updated);
                  }}
                  className='peer sr-only'
                  disabled={formData.baseType !== 'String'}
                />
                <div
                  className={`h-5 w-9 rounded-full transition-colors ${
                    formData.baseType !== 'String'
                      ? 'cursor-not-allowed bg-slate-100'
                      : 'peer-checked:bg-brand peer-focus:ring-brand/30 bg-slate-200 peer-focus:ring-2 peer-focus:ring-offset-2'
                  }`}
                >
                  <div className='h-4 w-4 translate-x-0.5 translate-y-0.5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-[18px]'></div>
                </div>
              </label>
              <div className='flex-1'>
                <p className='text-sm font-medium text-slate-900'>
                  {t('Long text', '长文本')}
                </p>
                <p className='mt-0.5 text-xs text-slate-500'>
                  {formData.baseType === 'String'
                    ? t(
                        'Optimize for storing and displaying long text content (e.g., descriptions, notes).',
                        '优化存储和显示长文本内容（例如描述、注释）。'
                      )
                    : t(
                        'Only available for String properties',
                        '仅适用于字符串属性'
                      )}
                </p>
              </div>
            </div>
          </div>

          {/* Warning about reindexing */}
          {formData.renderHints && formData.renderHints.length > 0 && (
            <div className='rounded-md border border-blue-200 bg-blue-50 px-3 py-2.5'>
              <div className='flex items-start gap-2'>
                <InformationCircleIcon className='mt-0.5 h-4 w-4 flex-shrink-0 text-blue-600' />
                <div className='flex-1'>
                  <p className='text-sm font-medium text-blue-900'>
                    {t('Reindexing may be required', '可能需要重新索引')}
                  </p>
                  <p className='mt-1 text-xs text-blue-700'>
                    {t(
                      "Changes to render hints may require reindexing the object type's source datasource for the changes to take effect.",
                      '对渲染提示的更改可能需要重新索引对象类型的来源数据源才能使更改生效。'
                    )}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    );
  }

  // ========== HELPER RENDER FUNCTIONS ==========

  function renderValueFormatting(disabled = false) {
    const baseType = formData.baseType;

    if (baseType === 'Integer' || baseType === 'Double') {
      return (
        <select
          value={formData.valueFormatting?.type || ''}
          onChange={(e) => {
            const value = e.target.value as ValueFormattingType | '';
            if (!value) {
              updateField('valueFormatting', undefined);
            } else {
              updateField('valueFormatting', {
                type: value,
                options: {}
              });
            }
          }}
          disabled={disabled}
          className={`w-full rounded-md border px-3 py-1.5 text-[13px] outline-none ${
            disabled
              ? 'border-rose-200 bg-rose-50 text-rose-400'
              : 'focus:border-brand focus:ring-brand/30 border-slate-300 bg-white text-slate-900 focus:ring-2'
          }`}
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
            const value = e.target.value as ValueFormattingType | '';
            if (!value) {
              updateField('valueFormatting', undefined);
            } else {
              updateField('valueFormatting', {
                type: value,
                options: {}
              });
            }
          }}
          disabled={disabled}
          className={`w-full rounded-md border px-3 py-1.5 text-[13px] outline-none ${
            disabled
              ? 'border-rose-200 bg-rose-50 text-rose-400'
              : 'focus:border-brand focus:ring-brand/30 border-slate-300 bg-white text-slate-900 focus:ring-2'
          }`}
        >
          <option value=''>{t('None', '无')}</option>
          <option value='date-format'>{t('YYYY-MM-DD', 'YYYY-MM-DD')}</option>
          <option value='relative-time'>
            {t(
              'Relative time (e.g., 2 hours ago)',
              '相对时间（例如：2 小时前）'
            )}
          </option>
        </select>
      );
    }

    return (
      <p className={`text-xs ${disabled ? 'text-rose-400' : 'text-slate-500'}`}>
        {t(
          'Value formatting is not available for this base type',
          '此基础类型不支持值格式化'
        )}
      </p>
    );
  }

  function handleAddRule() {
    setEditingRule(null);
    setEditingRuleIndex(null);
    setShowFormattingModal(true);
  }

  function handleEditRule(rule: ConditionalFormattingRule, index: number) {
    setEditingRule(rule);
    setEditingRuleIndex(index);
    setShowFormattingModal(true);
  }

  function handleSaveRule(rule: ConditionalFormattingRule) {
    const rules = formData.conditionalFormatting || [];
    let newRules: ConditionalFormattingRule[];

    if (editingRuleIndex !== null) {
      // Update existing rule
      newRules = [...rules];
      newRules[editingRuleIndex] = rule;
    } else {
      // Add new rule
      newRules = [...rules, rule];
    }

    updateField('conditionalFormatting', newRules);
    setShowFormattingModal(false);
    setEditingRule(null);
    setEditingRuleIndex(null);
  }

  function handleDeleteRule(index: number) {
    const rules = formData.conditionalFormatting || [];
    const newRules = rules.filter((_, i) => i !== index);
    updateField('conditionalFormatting', newRules);
  }

  function getRuleDescription(rule: ConditionalFormattingRule): string {
    if (rule.ruleType === 'Always true') {
      return t('Always true', '始终为真');
    }

    if (rule.ruleType === 'Math') {
      return `${rule.mathValue1 || ''} ${rule.mathOperator || ''} ${rule.mathValue2 || ''}`;
    }

    // Standard rule
    const propName =
      existingProperties.find((p) => p.id === rule.property)?.displayName || '';
    if (rule.conditionType === 'Numeric range') {
      return `${propName}: ${rule.value} - ${rule.value2}`;
    }
    return `${propName}: ${rule.conditionType || ''} ${rule.value || ''}`;
  }

  function getRuleColorStyle(rule: ConditionalFormattingRule) {
    if (rule.formatType === 'Intent') {
      const colorMap: Record<string, string> = {
        Success: 'bg-emerald-600',
        Warning: 'bg-amber-600',
        Danger: 'bg-red-600',
        Intent: 'bg-slate-100',
        None: 'bg-white'
      };
      return colorMap[rule.intentColor || 'Intent'] || 'bg-slate-100';
    } else if (rule.formatType === 'Hex color' && rule.hexColor) {
      return '';
    }
    return 'bg-slate-100';
  }

  function renderConditionalFormatting() {
    const rules = (formData.conditionalFormatting ||
      []) as ConditionalFormattingRule[];

    return (
      <div className='space-y-2'>
        {rules.map((rule, index) => {
          const bgColor = getRuleColorStyle(rule);
          const customStyle =
            rule.formatType === 'Hex color' && rule.hexColor
              ? { backgroundColor: rule.hexColor }
              : undefined;

          return (
            <div
              key={rule.id || index}
              className='flex items-center gap-2 rounded border border-slate-200 bg-white p-2 hover:bg-slate-50'
            >
              <div
                className={`h-6 w-6 shrink-0 rounded ${bgColor}`}
                style={customStyle}
              />
              <div className='min-w-0 flex-1'>
                <p className='truncate text-xs text-slate-700'>
                  {getRuleDescription(rule)}
                </p>
              </div>
              <button
                onClick={() => handleEditRule(rule, index)}
                className='rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                title={t('Edit rule', '编辑规则')}
              >
                <PencilIcon className='h-4 w-4' />
              </button>
              <button
                onClick={() => handleDeleteRule(index)}
                className='rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-red-600'
                title={t('Delete rule', '删除规则')}
              >
                <TrashIcon className='h-4 w-4' />
              </button>
            </div>
          );
        })}
        <button
          onClick={handleAddRule}
          className='inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50'
        >
          <PlusIcon className='h-3.5 w-3.5' />
          {t('Add Rule', '添加规则')}
        </button>

        {property && showFormattingModal && (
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
              id: property.id,
              displayName: formData.displayName || '',
              apiName: formData.apiName || '',
              baseType: formData.baseType || 'String',
              status: formData.status || 'Active'
            }}
          />
        )}
      </div>
    );
  }
}

// Helper function to check type compatibility (duplicated from PropertyList)
function isTypeCompatible(propertyType: BaseType, columnType: string): boolean {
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
}
