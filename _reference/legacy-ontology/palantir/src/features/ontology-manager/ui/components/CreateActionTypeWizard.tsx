'use client';

import { useEffect, useState } from 'react';
import {
  ChevronDownIcon,
  CubeIcon,
  MagnifyingGlassIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

import { useI18n } from '@/components/layout/LanguageProvider';
import {
  wizardObjectTypes,
  functionDetails
} from '@/features/ontology-manager/lib/mock-data';
import type {
  ActionTypeKind,
  ActionTypeRow,
  ActionWizardStep,
  WizardObjectType,
  WizardProperty
} from '@/features/ontology-manager/lib/types';
import {
  PropertyMappingRow,
  type PropertyMapping,
  type MappingType,
  type ParameterType
} from './PropertyMappingRow';
import { ObjectTypePickerModal } from './ObjectTypePickerModal';

function slugifyId(value: string) {
  return value
    .toLowerCase()
    .replace(/\[[^\]]+\]/g, '')
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function FieldPill({ label }: { label: string }) {
  return (
    <span className='rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600'>
      {label}
    </span>
  );
}

function WizardPropertyIcon({ type }: { type: WizardProperty['type'] }) {
  if (type === 'Date') {
    return (
      <div className='flex h-5 w-5 items-center justify-center rounded bg-slate-100 text-slate-700'>
        <svg viewBox='0 0 20 20' className='h-3.5 w-3.5' fill='currentColor'>
          <path
            fillRule='evenodd'
            d='M6 2a1 1 0 000 2h8a1 1 0 100-2H6zM5 5a3 3 0 00-3 3v7a3 3 0 003 3h10a3 3 0 003-3V8a3 3 0 00-3-3H5zm1 5a1 1 0 100 2h8a1 1 0 100-2H6z'
            clipRule='evenodd'
          />
        </svg>
      </div>
    );
  }

  return (
    <div className='flex h-5 w-5 items-center justify-center rounded bg-slate-100 text-slate-700'>
      <span className='text-[10px] font-semibold'>”</span>
    </div>
  );
}

function StepIndicator({
  step,
  label,
  active,
  completed,
  onClick
}: {
  step: number;
  label: string;
  active: boolean;
  completed?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type='button'
      onClick={onClick}
      className={`group relative flex w-full items-center gap-3 px-4 py-4 text-left transition-all ${
        active
          ? 'bg-white shadow-[inset_3px_0_0_0_#106ba3]'
          : 'bg-transparent hover:bg-slate-100/50'
      }`}
    >
      <div
        className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold transition-colors ${
          active
            ? 'bg-brand text-white'
            : completed
              ? 'border border-emerald-200 bg-emerald-100 text-emerald-600'
              : 'bg-slate-200 text-slate-500 group-hover:bg-slate-300 group-hover:text-slate-600'
        }`}
      >
        {completed ? (
          <svg className='h-3.5 w-3.5' viewBox='0 0 20 20' fill='currentColor'>
            <path
              fillRule='evenodd'
              d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z'
              clipRule='evenodd'
            />
          </svg>
        ) : (
          step
        )}
      </div>
      <span
        className={`text-[11px] font-bold tracking-widest uppercase transition-colors ${
          active
            ? 'text-slate-900'
            : 'text-slate-400 group-hover:text-slate-600'
        }`}
      >
        {label}
      </span>
    </button>
  );
}

export function CreateActionTypeWizard({
  open,
  onClose,
  onCreate,
  fixedObjectType,
  lockObjectType,
  fixedKind,
  lockKind
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (row: ActionTypeRow) => void;
  fixedObjectType?: WizardObjectType;
  lockObjectType?: boolean;
  fixedKind?: ActionTypeKind;
  lockKind?: boolean;
}) {
  const { t } = useI18n();
  const [step, setStep] = useState<ActionWizardStep>(1);
  const [kind, setKind] = useState<ActionTypeKind>(fixedKind ?? 'Object');
  const [objectTypeOpen, setObjectTypeOpen] = useState(false);
  const [selectedObjectTypeId, setSelectedObjectTypeId] = useState<
    string | null
  >(fixedObjectType?.id ?? null);
  const [selectedObjectOperation, setSelectedObjectOperation] = useState<
    'Create object' | 'Modify object(s)' | 'Delete object(s)'
  >('Modify object(s)');
  const [mappingOpen, setMappingOpen] = useState(false);
  const [mappingSearch, setMappingSearch] = useState('');
  const [mappings, setMappings] = useState<PropertyMapping[]>([]);
  const [activeMappingMenu, setActiveMappingMenu] = useState<{
    propertyId: string;
    level: 'type' | 'parameter' | 'property' | 'current-user';
  } | null>(null);
  const [actionName, setActionName] = useState('New action');
  const [actionDescription, setActionDescription] = useState('');
  const [executorTab, setExecutorTab] = useState<'User' | 'Group'>('User');
  const [executorPickerOpen, setExecutorPickerOpen] = useState(false);
  const [executorSelection, setExecutorSelection] =
    useState<'Everyone in Ontologize Public'>('Everyone in Ontologize Public');

  // Function selection states
  const [functionOpen, setFunctionOpen] = useState(false);
  const [selectedFunctionId, setSelectedFunctionId] = useState<string | null>(
    null
  );
  const [selectedVersion, setSelectedVersion] = useState<string>('');
  const [autoUpgrade, setAutoUpgrade] = useState(false);
  const [functionInputMappings, setFunctionInputMappings] = useState<
    Record<string, string>
  >({});
  const [functionSearch, setFunctionSearch] = useState('');
  const [functionPreviewId, setFunctionPreviewId] = useState<string | null>(
    null
  );

  const availableObjectTypes =
    fixedObjectType &&
    !wizardObjectTypes.some((o) => o.id === fixedObjectType.id)
      ? [fixedObjectType, ...wizardObjectTypes]
      : wizardObjectTypes;
  const selectedObjectType =
    availableObjectTypes.find((o) => o.id === selectedObjectTypeId) ?? null;

  const propertyOptions = selectedObjectType?.properties ?? [];
  const filteredPropertyOptions = propertyOptions.filter((p) =>
    p.name.toLowerCase().includes(mappingSearch.toLowerCase().trim())
  );

  const selectedFunction =
    functionDetails.find((f) => f.id === selectedFunctionId) ?? null;
  const filteredFunctions = functionDetails.filter((f) =>
    f.name.toLowerCase().includes(functionSearch.toLowerCase().trim())
  );
  const visibleFunctions = functionSearch.trim()
    ? filteredFunctions
    : functionDetails;
  const previewFunction =
    functionDetails.find(
      (f) => f.id === (functionPreviewId ?? selectedFunctionId)
    ) ??
    visibleFunctions[0] ??
    null;
  const isFunctionPickerOpen =
    functionOpen && step === 1 && kind === 'Function';

  const resetAndClose = () => {
    setStep(1);
    setKind(fixedKind ?? 'Object');
    setObjectTypeOpen(false);
    setSelectedObjectTypeId(fixedObjectType?.id ?? null);
    setSelectedObjectOperation('Create object');
    setMappingOpen(false);
    setMappingSearch('');
    setMappings([]);
    setActiveMappingMenu(null);
    setActionName('New action');
    setActionDescription('');
    setExecutorTab('User');
    setExecutorPickerOpen(false);
    setExecutorSelection('Everyone in Ontologize Public');
    setFunctionOpen(false);
    setSelectedFunctionId(null);
    setSelectedVersion('');
    setAutoUpgrade(false);
    setFunctionInputMappings({});
    setFunctionSearch('');
    setFunctionPreviewId(null);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    if (fixedKind) setKind(fixedKind);
    if (fixedObjectType) setSelectedObjectTypeId(fixedObjectType.id);
  }, [open, fixedKind, fixedObjectType]);

  const canNextFromStep1 =
    (kind === 'Object' && Boolean(selectedObjectTypeId)) ||
    (kind === 'Function' && Boolean(selectedFunctionId));
  const canCreate = Boolean(actionName.trim());
  const objectOperationOptions = [
    {
      value: 'Create object',
      label: t('Create object', '创建对象'),
      description: t(
        'Configure an action type that adds a new object instance',
        '配置添加新对象实例的动作类型'
      )
    },
    {
      value: 'Modify object(s)',
      label: t('Modify object(s)', '修改对象'),
      description: t(
        'Configure an action type that edits existing object instances.',
        '配置编辑现有对象实例的动作类型。'
      )
    },
    {
      value: 'Delete object(s)',
      label: t('Delete object(s)', '删除对象'),
      description: t(
        'Configure an action type that deletes object instances.',
        '配置删除对象实例的动作类型。'
      )
    }
  ] as const;

  if (!open) return null;

  return (
    <div className='fixed inset-0 z-[100] flex items-center justify-center p-4'>
      <div
        className='absolute inset-0 bg-slate-900/40'
        onClick={resetAndClose}
      />
      <div className='relative z-[101] flex h-[85vh] max-h-[800px] w-full max-w-[1200px] flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl'>
        {/* Header */}
        <div className='flex flex-shrink-0 items-center justify-between border-b border-slate-200 px-6 py-4'>
          <h2 className='text-base font-semibold text-slate-900'>
            {t('Create a new action type', '创建新的动作类型')}
          </h2>
          <button
            type='button'
            onClick={resetAndClose}
            className='rounded p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600'
            aria-label='Close'
          >
            <XMarkIcon className='h-5 w-5' />
          </button>
        </div>

        {/* Body */}
        <div className='flex min-h-0 flex-1 overflow-hidden'>
          {/* Sidebar */}
          <div className='w-64 flex-shrink-0 border-r border-slate-200 bg-slate-50'>
            <div className='py-2'>
              <StepIndicator
                step={1}
                label={t('Action type', '动作类型')}
                active={step === 1}
                completed={step > 1}
                onClick={() => setStep(1)}
              />
              <StepIndicator
                step={2}
                label={t('Mapping', '映射')}
                active={step === 2}
                completed={step > 2}
                onClick={() => step > 1 && setStep(2)}
              />
              <StepIndicator
                step={3}
                label={t('Metadata', '元数据')}
                active={step === 3}
                completed={step > 3}
                onClick={() => step > 2 && setStep(3)}
              />
              <StepIndicator
                step={4}
                label={t('Submission criteria', '约束条件')}
                active={step === 4}
                completed={step > 4}
                onClick={() => step > 3 && setStep(4)}
              />
            </div>
          </div>

          {/* Content */}
          <div className='flex min-h-0 flex-1 flex-col'>
            <div
              className={`flex-1 px-6 py-5 ${isFunctionPickerOpen ? 'overflow-visible' : 'overflow-y-auto'}`}
            >
              {step === 1 && (
                <div className='space-y-4'>
                  <div>
                    <p className='text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
                      {t('Step 1', '步骤 1')}
                    </p>
                    <h3 className='mt-1 text-xl font-semibold text-slate-900'>
                      {t(
                        'Select an action type you want to configure',
                        '选择要配置的动作类型'
                      )}
                    </h3>
                    <p className='mt-1 text-sm text-slate-600'>
                      {t(
                        'Enable users to make changes to the ontology by configuring actions they can execute.',
                        '通过配置用户可以执行的动作，使他们能够对本体进行更改。'
                      )}
                    </p>
                  </div>

                  <div className='flex items-center justify-between border-b border-slate-200'>
                    <div className='flex'>
                      {[
                        {
                          value: 'Object' as const,
                          label: t('Object', '对象')
                        },
                        {
                          value: 'Function' as const,
                          label: t('Function', '函数')
                        }
                      ].map(({ value, label }) => {
                        const isLocked = Boolean(
                          lockKind && fixedKind && fixedKind !== value
                        );
                        return (
                          <button
                            key={value}
                            type='button'
                            disabled={isLocked}
                            onClick={
                              isLocked ? undefined : () => setKind(value)
                            }
                            className={`mr-6 border-b-2 pb-2 text-sm ${
                              kind === value
                                ? 'border-brand font-medium text-slate-900'
                                : 'border-transparent text-slate-600 hover:text-slate-900'
                            } ${isLocked ? 'cursor-not-allowed text-slate-300 hover:text-slate-300' : ''}`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                    <div className='flex'>
                      {[
                        { value: 'Link' as const, label: t('Link', '链接') },
                        {
                          value: 'Webhook' as const,
                          label: t('Webhook', 'Webhook')
                        }
                      ].map(({ value, label }) => (
                        <button
                          key={value}
                          type='button'
                          disabled
                          className='ml-6 cursor-not-allowed border-b-2 border-transparent pb-2 text-sm text-slate-400'
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {kind === 'Object' && (
                    <div className='space-y-4'>
                      <div className='space-y-2'>
                        <p className='text-xs font-medium text-slate-700'>
                          {t('Object type', '对象类型')}
                        </p>
                        <button
                          type='button'
                          disabled={lockObjectType}
                          onClick={
                            lockObjectType
                              ? undefined
                              : () => setObjectTypeOpen(true)
                          }
                          className={`flex w-full items-center justify-between rounded border px-3 py-2 text-left text-sm transition-all ${
                            selectedObjectType
                              ? 'border-brand bg-brand/5 text-slate-900 shadow-sm'
                              : 'border-slate-300 bg-white text-slate-500 hover:bg-slate-50'
                          } ${lockObjectType ? 'cursor-not-allowed opacity-70' : ''}`}
                        >
                          <div className='flex items-center gap-2'>
                            {selectedObjectType ? (
                              <CubeIcon className='text-brand h-4 w-4' />
                            ) : (
                              <MagnifyingGlassIcon className='h-4 w-4 text-slate-400' />
                            )}
                            <span
                              className={
                                selectedObjectType ? 'font-medium' : ''
                              }
                            >
                              {selectedObjectType?.name ??
                                t(
                                  'Choose an object type...',
                                  '选择对象类型...'
                                )}
                            </span>
                          </div>
                          <ChevronDownIcon
                            className={`h-4 w-4 ${lockObjectType ? 'text-slate-300' : 'text-slate-500'}`}
                          />
                        </button>

                        <ObjectTypePickerModal
                          open={objectTypeOpen}
                          onClose={() => setObjectTypeOpen(false)}
                          selectedId={selectedObjectTypeId}
                          objectTypes={availableObjectTypes}
                          onSelect={(o) => setSelectedObjectTypeId(o.id)}
                        />
                      </div>

                      <div className='space-y-2'>
                        <p className='text-xs font-medium text-slate-700'>
                          {t('Object actions', '对象动作')}
                        </p>
                        <div className='space-y-2 overflow-hidden rounded border border-slate-200 bg-white'>
                          {objectOperationOptions.map((item) => (
                            <label
                              key={item.value}
                              className={`flex cursor-pointer items-start gap-3 border-b border-slate-200 px-4 py-3 transition-colors last:border-b-0 ${
                                selectedObjectOperation === item.value
                                  ? 'bg-blue-50/50'
                                  : 'hover:bg-slate-50'
                              }`}
                            >
                              <input
                                type='radio'
                                name='object-action'
                                checked={selectedObjectOperation === item.value}
                                onChange={() =>
                                  setSelectedObjectOperation(item.value)
                                }
                                className='text-brand focus:ring-brand mt-1 h-4 w-4'
                              />
                              <div>
                                <p
                                  className={`text-sm font-medium ${selectedObjectOperation === item.value ? 'text-slate-900' : 'text-slate-700'}`}
                                >
                                  {item.label}
                                </p>
                                <p className='mt-0.5 text-xs leading-normal text-slate-500'>
                                  {item.description}
                                </p>
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {kind === 'Function' && (
                    <div className='space-y-4'>
                      <div className='space-y-2'>
                        <p className='text-xs font-medium text-slate-700'>
                          {t('Function', '函数')}
                        </p>
                        <div className='relative'>
                          <button
                            type='button'
                            onClick={() => {
                              setFunctionOpen((prev) => !prev);
                              setFunctionSearch('');
                              setFunctionPreviewId(selectedFunctionId);
                            }}
                            className={`flex w-full items-center justify-between rounded border px-3 py-2 text-left text-sm transition-all ${
                              selectedFunction
                                ? 'border-brand bg-brand/5 text-slate-900 shadow-sm'
                                : 'border-slate-300 bg-white text-slate-500 hover:bg-slate-50'
                            }`}
                          >
                            <div className='flex items-center gap-2'>
                              {selectedFunction ? (
                                <svg
                                  className='text-brand h-4 w-4'
                                  fill='none'
                                  viewBox='0 0 24 24'
                                  stroke='currentColor'
                                >
                                  <path
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                    strokeWidth={2}
                                    d='M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'
                                  />
                                </svg>
                              ) : (
                                <MagnifyingGlassIcon className='h-4 w-4 text-slate-400' />
                              )}
                              <div>
                                <p
                                  className={
                                    selectedFunction
                                      ? 'font-medium text-slate-900'
                                      : ''
                                  }
                                >
                                  {selectedFunction?.name ??
                                    t('Select a Function...', '选择函数...')}
                                </p>
                                {selectedFunction?.objectType && (
                                  <p className='text-[11px] text-slate-500'>
                                    {t('Applied to', '作用于')}{' '}
                                    {selectedFunction.objectType}
                                  </p>
                                )}
                              </div>
                            </div>
                            <ChevronDownIcon className='h-4 w-4 text-slate-500' />
                          </button>

                          {functionOpen && (
                            <>
                              <div
                                className='fixed inset-0 z-[90]'
                                onClick={() => setFunctionOpen(false)}
                              />
                              <div className='absolute top-full left-0 z-[100] mt-2 flex w-[720px] gap-3'>
                                <div className='w-[340px] overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl'>
                                  <div className='border-b border-slate-200 px-3 py-2'>
                                    <div className='relative'>
                                      <MagnifyingGlassIcon className='absolute top-1/2 left-2 h-4 w-4 -translate-y-1/2 text-slate-400' />
                                      <input
                                        value={functionSearch}
                                        onChange={(e) => {
                                          setFunctionSearch(e.target.value);
                                          setFunctionPreviewId(null);
                                        }}
                                        placeholder={t(
                                          'Search functions...',
                                          '搜索函数...'
                                        )}
                                        className='focus:border-brand focus:ring-brand/20 w-full rounded border border-slate-300 bg-white py-1.5 pr-2 pl-8 text-sm outline-none focus:ring-2'
                                      />
                                    </div>
                                    <p className='mt-2 text-[11px] text-slate-500'>
                                      {t(
                                        'Showing functions with @OntologyEditFunction annotation.',
                                        '显示带 @OntologyEditFunction 注解的函数。'
                                      )}
                                    </p>
                                  </div>
                                  <div className='max-h-72 overflow-y-auto p-2'>
                                    {visibleFunctions.map((f) => (
                                      <button
                                        key={f.id}
                                        type='button'
                                        onClick={() => {
                                          setSelectedFunctionId(f.id);
                                          setSelectedVersion(f.latestVersion);
                                          setFunctionOpen(false);
                                          setFunctionSearch('');
                                          setFunctionPreviewId(null);
                                        }}
                                        onMouseEnter={() =>
                                          setFunctionPreviewId(f.id)
                                        }
                                        className={`flex w-full items-center gap-2 rounded px-2 py-2 text-left text-sm transition-colors ${
                                          selectedFunctionId === f.id
                                            ? 'bg-blue-50 text-slate-900'
                                            : 'text-slate-700 hover:bg-slate-50'
                                        }`}
                                      >
                                        <div className='flex h-6 w-6 items-center justify-center rounded bg-slate-100 text-[10px] font-semibold text-slate-600'>
                                          fx
                                        </div>
                                        <div className='min-w-0 flex-1'>
                                          <p className='truncate text-sm font-medium'>
                                            {f.name}
                                          </p>
                                          {f.objectType && (
                                            <p className='truncate text-[11px] text-slate-500'>
                                              {t('on', '作用于')} {f.objectType}
                                            </p>
                                          )}
                                        </div>
                                      </button>
                                    ))}
                                    {visibleFunctions.length === 0 && (
                                      <div className='px-2 py-6 text-center text-sm text-slate-400'>
                                        {t('No results found', '未找到结果')}
                                      </div>
                                    )}
                                  </div>
                                </div>

                                <div className='flex-1 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl'>
                                  {previewFunction ? (
                                    <div className='space-y-4 p-4'>
                                      <div className='flex items-start justify-between'>
                                        <div className='flex items-center gap-2'>
                                          <div className='flex h-8 w-8 items-center justify-center rounded bg-slate-100 text-xs font-semibold text-slate-600'>
                                            fx
                                          </div>
                                          <div>
                                            <p className='text-sm font-semibold text-slate-900'>
                                              {previewFunction.name}
                                            </p>
                                            {previewFunction.objectType && (
                                              <p className='text-[11px] text-slate-500'>
                                                {t('Applied to', '作用于')}{' '}
                                                {previewFunction.objectType}
                                              </p>
                                            )}
                                          </div>
                                        </div>
                                      </div>

                                      <div className='space-y-2 text-xs text-slate-600'>
                                        <div>
                                          <p className='font-semibold text-slate-500'>
                                            {t('Source', '来源')}
                                          </p>
                                          <p className='mt-1 text-slate-700'>
                                            {previewFunction.repository}
                                          </p>
                                          <p className='mt-0.5 text-[11px] text-slate-500'>
                                            {previewFunction.source.path} (
                                            {t('line', '行')}{' '}
                                            {previewFunction.source.line})
                                          </p>
                                        </div>
                                        <div>
                                          <p className='font-semibold text-slate-500'>
                                            {t('Inputs', '输入')}
                                          </p>
                                          <div className='mt-1 space-y-1'>
                                            {previewFunction.inputs.length ===
                                            0 ? (
                                              <p className='text-[11px] text-slate-400'>
                                                {t('No inputs', '无输入')}
                                              </p>
                                            ) : (
                                              previewFunction.inputs.map(
                                                (input) => (
                                                  <div
                                                    key={input.name}
                                                    className='flex items-center justify-between rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px]'
                                                  >
                                                    <span className='text-slate-700'>
                                                      {input.name}
                                                    </span>
                                                    <span className='text-slate-500'>
                                                      {input.type}
                                                    </span>
                                                  </div>
                                                )
                                              )
                                            )}
                                          </div>
                                        </div>
                                        <div className='flex items-center justify-between text-[11px] text-slate-500'>
                                          <span>{t('Output', '输出')}</span>
                                          <span className='text-slate-700'>
                                            {previewFunction.output ??
                                              t('Unknown', '未知')}
                                          </span>
                                        </div>
                                      </div>

                                      <div className='border-t border-slate-200 pt-3 text-[11px] text-slate-500'>
                                        <div className='flex items-center justify-between'>
                                          <span>
                                            {t('Created', '创建时间')}
                                          </span>
                                          <span>
                                            {previewFunction.createdAt}
                                          </span>
                                        </div>
                                        <div className='mt-1 flex items-center justify-between'>
                                          <span>
                                            {t('Latest version', '最新版本')}
                                          </span>
                                          <span className='text-slate-700'>
                                            {previewFunction.latestVersion}
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className='flex h-full items-center justify-center p-6 text-sm text-slate-400'>
                                      {t(
                                        'Select a function to view details',
                                        '选择函数查看详情'
                                      )}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>

                      {selectedFunction && (
                        <div className='animate-in fade-in slide-in-from-top-1 space-y-4 duration-200'>
                          <div className='space-y-2'>
                            <p className='text-xs font-medium text-slate-700'>
                              {t('Version', '版本')}
                            </p>
                            <div className='relative'>
                              <select
                                value={selectedVersion}
                                onChange={(e) =>
                                  setSelectedVersion(e.target.value)
                                }
                                className='focus:border-brand focus:ring-brand/30 w-full appearance-none rounded border border-slate-300 bg-white px-3 py-2 pr-9 text-sm text-slate-900 outline-none focus:ring-2'
                              >
                                {selectedFunction.versions.map((v) => (
                                  <option key={v} value={v}>
                                    {v}
                                  </option>
                                ))}
                              </select>
                              <ChevronDownIcon className='pointer-events-none absolute top-1/2 right-2 h-4 w-4 -translate-y-1/2 text-slate-500' />
                            </div>
                          </div>

                          <div className='flex items-center gap-2'>
                            <input
                              type='checkbox'
                              id='auto-upgrade'
                              checked={autoUpgrade}
                              onChange={(e) => setAutoUpgrade(e.target.checked)}
                              className='text-brand focus:ring-brand h-4 w-4 rounded border-slate-300'
                            />
                            <label
                              htmlFor='auto-upgrade'
                              className='flex items-center gap-1 text-sm text-slate-700'
                            >
                              <span>
                                {t(
                                  'Auto upgrade to compatible versions',
                                  '自动升级到兼容版本'
                                )}
                              </span>
                            </label>
                          </div>

                          {selectedFunction.inputs.length > 0 && (
                            <div className='space-y-2'>
                              <p className='text-xs font-medium text-slate-700'>
                                {t('Required inputs', '必需输入')}
                              </p>
                              <div className='space-y-2'>
                                {selectedFunction.inputs.map((input, idx) => (
                                  <div
                                    key={idx}
                                    className='flex items-center gap-2'
                                  >
                                    <div className='flex flex-1 items-center gap-2 rounded border border-slate-200 bg-slate-50 px-3 py-2'>
                                      <div className='flex h-5 w-5 items-center justify-center rounded bg-slate-100 text-[10px] font-bold text-slate-500 italic'>
                                        abc
                                      </div>
                                      <span className='text-sm text-slate-700'>
                                        {input.name}
                                      </span>
                                    </div>
                                    <div className='text-slate-400'>
                                      <svg
                                        className='h-5 w-5'
                                        fill='none'
                                        viewBox='0 0 24 24'
                                        stroke='currentColor'
                                      >
                                        <path
                                          strokeLinecap='round'
                                          strokeLinejoin='round'
                                          strokeWidth={2}
                                          d='M9 5l7 7-7 7'
                                        />
                                      </svg>
                                    </div>
                                    <div className='relative flex-1'>
                                      <input
                                        type='text'
                                        value={
                                          functionInputMappings[input.name] ||
                                          ''
                                        }
                                        onChange={(e) =>
                                          setFunctionInputMappings((prev) => ({
                                            ...prev,
                                            [input.name]: e.target.value
                                          }))
                                        }
                                        placeholder={t(
                                          'Enter parameter name...',
                                          '输入参数名称...'
                                        )}
                                        className='focus:border-brand focus:ring-brand/30 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2'
                                      />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {step === 2 && (
                <div className='space-y-4'>
                  <div>
                    <p className='text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
                      {t('Step 2', '步骤 2')}
                    </p>
                    <h3 className='mt-1 text-xl font-semibold text-slate-900'>
                      {t('Map action parameters', '映射动作参数')}
                    </h3>
                    <p className='mt-1 text-sm text-slate-600'>
                      {t(
                        'Map the action parameters that will be used as inputs to this action',
                        '映射将用作此动作输入的参数'
                      )}
                    </p>
                  </div>

                  {selectedObjectType && (
                    <div className='flex items-center gap-2 rounded bg-slate-100 px-3 py-2 text-sm text-slate-700'>
                      <div className='flex h-6 w-6 items-center justify-center rounded bg-slate-200'>
                        <CubeIcon className='h-4 w-4 text-slate-600' />
                      </div>
                      <span>{selectedObjectType.name}</span>
                    </div>
                  )}

                  <div className='grid grid-cols-[1fr_1fr] gap-4 text-[11px] font-semibold text-slate-500 uppercase'>
                    <div>{t('Property', '属性')}</div>
                    <div>{t('Map to', '映射到')}</div>
                  </div>

                  <div className='relative'>
                    <button
                      type='button'
                      onClick={() => setMappingOpen((v) => !v)}
                      className='inline-flex items-center gap-2 rounded border border-blue-300 bg-white px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-50'
                    >
                      <span className='text-lg leading-none'>+</span>
                      {t('Add property', '添加属性')}
                      <ChevronDownIcon className='h-4 w-4' />
                    </button>

                    {mappingOpen && (
                      <>
                        <div
                          className='fixed inset-0 z-[102]'
                          onClick={() => setMappingOpen(false)}
                        />
                        <div className='absolute top-full left-0 z-[103] mt-2 w-72 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl'>
                          <div className='border-b border-slate-200 px-3 py-2'>
                            <input
                              value={mappingSearch}
                              onChange={(e) => setMappingSearch(e.target.value)}
                              placeholder='Search...'
                              className='focus:border-brand focus:ring-brand/30 w-full rounded border border-slate-300 px-2 py-1.5 text-sm outline-none focus:ring-2'
                            />
                          </div>
                          <div className='max-h-64 overflow-auto p-2'>
                            {filteredPropertyOptions.map((p) => (
                              <button
                                key={p.id}
                                type='button'
                                onClick={() => {
                                  setMappings((prev) => {
                                    if (prev.some((m) => m.propertyId === p.id))
                                      return prev;
                                    return [
                                      ...prev,
                                      {
                                        propertyId: p.id,
                                        mappingType: 'parameter' as MappingType,
                                        parameterName: p.name,
                                        parameterType: (p.type === 'String'
                                          ? 'string'
                                          : p.type === 'Number'
                                            ? 'number'
                                            : p.type === 'Date'
                                              ? 'date'
                                              : 'boolean') as ParameterType
                                      }
                                    ];
                                  });
                                  setMappingOpen(false);
                                  setMappingSearch('');
                                }}
                                className='flex w-full items-center justify-between rounded px-2 py-2 text-left text-sm text-slate-900 hover:bg-slate-50'
                              >
                                <span className='flex items-center gap-2'>
                                  <WizardPropertyIcon type={p.type} />
                                  {p.name}
                                </span>
                                {p.badge && <FieldPill label={p.badge} />}
                              </button>
                            ))}
                            {propertyOptions.length > 0 && (
                              <button
                                type='button'
                                onClick={() => {
                                  setMappings(
                                    propertyOptions.map((p) => ({
                                      propertyId: p.id,
                                      mappingType: 'parameter' as MappingType,
                                      parameterName: p.name,
                                      parameterType: (p.type === 'String'
                                        ? 'string'
                                        : p.type === 'Number'
                                          ? 'number'
                                          : p.type === 'Date'
                                            ? 'date'
                                            : 'boolean') as ParameterType
                                    }))
                                  );
                                  setMappingOpen(false);
                                }}
                                className='mt-2 flex w-full items-center gap-2 rounded px-2 py-2 text-left text-sm text-blue-700 hover:bg-blue-50'
                              >
                                {t('Add all properties', '添加所有属性')}
                              </button>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <div className='space-y-2 rounded border border-slate-200 bg-white'>
                    {mappings.map((m) => {
                      const prop = propertyOptions.find(
                        (p) => p.id === m.propertyId
                      );
                      if (!prop) return null;

                      return (
                        <PropertyMappingRow
                          key={m.propertyId}
                          mapping={m}
                          property={prop}
                          objectTypeName={selectedObjectType?.name}
                          propertyOptions={propertyOptions}
                          activeMenu={activeMappingMenu}
                          onMenuChange={setActiveMappingMenu}
                          onMappingUpdate={(updates) => {
                            setMappings((prev) =>
                              prev.map((x) =>
                                x.propertyId === m.propertyId
                                  ? { ...x, ...updates }
                                  : x
                              )
                            );
                          }}
                          onRemove={() =>
                            setMappings((prev) =>
                              prev.filter((x) => x.propertyId !== m.propertyId)
                            )
                          }
                          t={t}
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className='space-y-5'>
                  <div>
                    <p className='text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
                      {t('Step 3', '步骤 3')}
                    </p>
                    <h3 className='mt-1 text-xl font-semibold text-slate-900'>
                      {t(
                        'Configure action type metadata',
                        '配置动作类型元数据'
                      )}
                    </h3>
                    <p className='mt-1 text-sm text-slate-600'>
                      {t(
                        "Use a familiar name or helpful description to enhance this action type's discoverability.",
                        '使用熟悉的名称或有用的描述来增强此动作类型的可发现性。'
                      )}
                    </p>
                  </div>

                  <div className='space-y-2'>
                    <p className='text-xs font-medium text-slate-700'>
                      {t('Action type name', '动作类型名称')}
                    </p>
                    <div className='relative'>
                      <input
                        value={actionName}
                        onChange={(e) => setActionName(e.target.value)}
                        className='focus:border-brand focus:ring-brand/30 w-full rounded border border-slate-300 bg-white px-3 py-2 pr-10 text-sm outline-none focus:ring-2'
                      />
                      {actionName.length > 0 && (
                        <button
                          type='button'
                          onClick={() => setActionName('')}
                          className='absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                          aria-label={t('Clear name', '清除名称')}
                        >
                          <XMarkIcon className='h-4 w-4' />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className='space-y-2'>
                    <p className='text-xs font-medium text-slate-700'>
                      {t('Description', '描述')}{' '}
                      <span className='font-normal text-slate-500'>
                        • {t('optional', '可选')}
                      </span>
                    </p>
                    <input
                      value={actionDescription}
                      onChange={(e) => setActionDescription(e.target.value)}
                      placeholder={t('Enter description...', '输入描述...')}
                      className='focus:border-brand focus:ring-brand/30 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2'
                    />
                  </div>

                  <div className='space-y-2'>
                    <p className='text-xs font-medium text-slate-700'>
                      {t('Icon', '图标')}{' '}
                      <span className='font-normal text-slate-500'>
                        • {t('optional', '可选')}
                      </span>
                    </p>
                    <button
                      type='button'
                      className='border-brand/20 bg-brand/10 text-brand hover:bg-brand/20 flex h-10 w-10 items-center justify-center rounded border'
                      aria-label={t('Choose icon', '选择图标')}
                    >
                      <svg
                        viewBox='0 0 20 20'
                        className='h-5 w-5'
                        fill='currentColor'
                      >
                        <path d='M17.414 2.586a2 2 0 010 2.828l-9.9 9.9a1 1 0 01-.39.243l-4 1.333a1 1 0 01-1.264-1.264l1.333-4a1 1 0 01.243-.39l9.9-9.9a2 2 0 012.828 0z' />
                      </svg>
                    </button>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className='space-y-5'>
                  <div>
                    <p className='text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
                      {t('Step 4', '步骤 4')}
                    </p>
                    <h3 className='mt-1 text-xl font-semibold text-slate-900'>
                      {t(
                        'Configure who can execute this action type',
                        '配置谁可以执行此动作类型'
                      )}
                    </h3>
                    <p className='mt-1 text-sm text-slate-600'>
                      {t(
                        'Select a group or user that will have permission to execute this action type.',
                        '选择将有权执行此动作类型的分组或用户。'
                      )}
                    </p>
                  </div>

                  <div className='border-b border-slate-200'>
                    {[
                      { value: 'User' as const, label: t('User', '用户') },
                      { value: 'Group' as const, label: t('Group', '分组') }
                    ].map(({ value, label }) => (
                      <button
                        key={value}
                        type='button'
                        onClick={() => {
                          setExecutorTab(value);
                          setExecutorPickerOpen(false);
                        }}
                        className={`mr-6 border-b-2 pb-2 text-sm ${
                          executorTab === value
                            ? 'border-brand font-medium text-slate-900'
                            : 'border-transparent text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <div className='relative'>
                    <button
                      type='button'
                      onClick={() => setExecutorPickerOpen((prev) => !prev)}
                      className='flex w-full items-center justify-between rounded border border-slate-300 bg-white px-3 py-2 text-left text-sm'
                      aria-haspopup='listbox'
                      aria-expanded={executorPickerOpen}
                    >
                      <span className='text-slate-700'>
                        {executorSelection === 'Everyone in Ontologize Public'
                          ? t(
                              'Everyone in Ontologize Public',
                              '允许所有人使用此动作类型'
                            )
                          : executorSelection}
                      </span>
                      <ChevronDownIcon className='h-4 w-4 text-slate-400' />
                    </button>

                    {executorPickerOpen && (
                      <div className='absolute top-full right-0 left-0 z-10 mt-1 overflow-hidden rounded border border-slate-200 bg-white shadow'>
                        <button
                          type='button'
                          role='option'
                          aria-selected={
                            executorSelection ===
                            'Everyone in Ontologize Public'
                          }
                          onClick={() => {
                            setExecutorSelection(
                              'Everyone in Ontologize Public'
                            );
                            setExecutorPickerOpen(false);
                          }}
                          className='flex w-full items-center justify-between px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50'
                        >
                          <span>
                            {t(
                              'Everyone in Ontologize Public',
                              '允许所有人使用此动作类型'
                            )}
                          </span>
                          {executorSelection ===
                            'Everyone in Ontologize Public' && (
                            <span className='text-xs text-slate-400'>
                              {t('Selected', '已选')}
                            </span>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className='flex flex-shrink-0 items-center justify-between border-t border-slate-200 bg-white px-6 py-4'>
              <button
                type='button'
                onClick={resetAndClose}
                className='text-sm font-medium text-slate-600 transition-colors hover:text-slate-900'
              >
                {t('Cancel', '取消')}
              </button>
              <div className='flex items-center gap-3'>
                {step > 1 && (
                  <button
                    type='button'
                    onClick={() =>
                      setStep((prev) =>
                        prev === 1 ? 1 : ((prev - 1) as ActionWizardStep)
                      )
                    }
                    className='rounded border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50'
                  >
                    {t('Back', '上一步')}
                  </button>
                )}

                {step < 4 ? (
                  <button
                    type='button'
                    disabled={step === 1 && !canNextFromStep1}
                    onClick={() =>
                      setStep((prev) =>
                        prev === 4 ? 4 : ((prev + 1) as ActionWizardStep)
                      )
                    }
                    className='bg-brand hover:bg-brand/90 rounded px-4 py-2 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50'
                  >
                    {t('Next', '下一步')}
                  </button>
                ) : (
                  <button
                    type='button'
                    disabled={!canCreate}
                    onClick={() => {
                      const id = slugifyId(actionName);
                      const createdAt = new Date().toISOString().slice(0, 10);
                      onCreate({
                        id,
                        name: actionName,
                        kind,
                        objectType: selectedObjectType?.name || '',
                        operation: selectedObjectOperation,
                        status: 'Active',
                        createdAt,
                        createdBy: 'You'
                      });
                      resetAndClose();
                    }}
                    className='bg-brand hover:bg-brand/90 rounded px-4 py-2 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50'
                  >
                    {t('Create', '创建')}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
