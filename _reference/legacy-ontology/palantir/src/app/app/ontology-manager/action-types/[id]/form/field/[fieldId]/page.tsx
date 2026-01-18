'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeftIcon,
  PlusIcon,
  TrashIcon,
  ChevronDownIcon,
  PencilSquareIcon,
  Bars3Icon,
  CubeIcon
} from '@heroicons/react/24/outline';
import {
  deriveFormFieldsFromRules,
  readActionTypeRules,
  type ActionTypeFormField
} from '@/features/ontology-manager/lib/action-type-rules';

function Toggle({
  on,
  onChange
}: {
  on: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <button
      type='button'
      onClick={() => onChange?.(!on)}
      className={`relative inline-flex h-[22px] w-[42px] shrink-0 items-center rounded-full transition-colors duration-200 ${
        on ? 'bg-brand' : 'bg-slate-300'
      }`}
    >
      <span
        className={`inline-block h-[18px] w-[18px] rounded-full bg-white shadow-sm transition-transform duration-200 ${
          on ? 'translate-x-[22px]' : 'translate-x-[2px]'
        }`}
      />
    </button>
  );
}

function NumberInput({
  value,
  onChange,
  disabled
}: {
  value: number;
  onChange: (v: number) => void;
  disabled?: boolean;
}) {
  return (
    <div
      className={`flex items-center rounded-md border ${disabled ? 'border-slate-200 bg-slate-100' : 'border-slate-300 bg-slate-50'}`}
    >
      <input
        type='number'
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        disabled={disabled}
        className='w-14 bg-transparent px-2.5 py-1.5 text-center text-[13px] outline-none disabled:text-slate-400'
      />
      <div className='flex flex-col border-l border-slate-300'>
        <button
          onClick={() => !disabled && onChange(value + 1)}
          className='px-1.5 py-0.5 text-[10px] text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-600 disabled:cursor-not-allowed'
          disabled={disabled}
        >
          ▲
        </button>
        <button
          onClick={() => !disabled && onChange(Math.max(0, value - 1))}
          className='px-1.5 py-0.5 text-[10px] text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-600 disabled:cursor-not-allowed'
          disabled={disabled}
        >
          ▼
        </button>
      </div>
    </div>
  );
}

type InputMode = 'user-input' | 'multiple-choice';

type ChoiceOption = {
  id: string;
  value: string;
  displayName: string;
};

export default function FieldConfigPage({
  params
}: {
  params: Promise<{ id: string; fieldId: string }>;
}) {
  const { id, fieldId } = use(params);

  const [activeTab, setActiveTab] = useState<
    'Value' | 'Display' | 'Overrides' | 'Details'
  >('Value');
  const [fields, setFields] = useState<ActionTypeFormField[]>([]);

  useEffect(() => {
    const rules = readActionTypeRules(id);
    setFields(deriveFormFieldsFromRules(rules));
  }, [id]);

  const [visible, setVisible] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [required, setRequired] = useState(false);
  const [allowMultiple, setAllowMultiple] = useState(false);
  const [inputMode, setInputMode] = useState<InputMode>('user-input');
  const [minLength, setMinLength] = useState(false);
  const [minLengthValue, setMinLengthValue] = useState(0);
  const [maxLength, setMaxLength] = useState(false);
  const [maxLengthValue, setMaxLengthValue] = useState(0);
  const [matchingRegex, setMatchingRegex] = useState(false);
  const [regexValue, setRegexValue] = useState('');
  const [defaultValueEnabled, setDefaultValueEnabled] = useState(true);
  const [defaultValueMode, setDefaultValueMode] = useState<
    'object-property' | 'static'
  >('object-property');

  // 多选模式状态
  const [optionSource, setOptionSource] = useState<'manual' | 'object-set'>(
    'manual'
  );
  const [choiceOptions, setChoiceOptions] = useState<ChoiceOption[]>([
    { id: '1', value: 'High', displayName: '' },
    { id: '2', value: 'Medium', displayName: '' },
    { id: '3', value: 'Low', displayName: '' }
  ]);
  const [allowOtherValue, setAllowOtherValue] = useState(false);

  const activeField = fields.find((field) => field.id === fieldId);
  const fieldName = activeField?.label ?? fieldId;
  const objectTypeName =
    activeField?.objectTypeName ?? fields[0]?.objectTypeName ?? 'Object type';
  const fieldTypeLabel = activeField?.propertyType ?? 'String';

  const getInputType = (field: ActionTypeFormField) => {
    switch (field.propertyType) {
      case 'Number':
        return 'number';
      case 'Date':
        return 'datetime-local';
      default:
        return 'text';
    }
  };

  const inputModes = [
    {
      value: 'user-input' as const,
      label: '用户输入',
      icon: <PencilSquareIcon className='h-4 w-4' />
    },
    {
      value: 'multiple-choice' as const,
      label: '多选',
      icon: <Bars3Icon className='h-4 w-4' />
    }
  ];

  const addOption = () => {
    setChoiceOptions([
      ...choiceOptions,
      { id: Date.now().toString(), value: '', displayName: '' }
    ]);
  };

  const updateOption = (
    id: string,
    field: 'value' | 'displayName',
    newValue: string
  ) => {
    setChoiceOptions(
      choiceOptions.map((opt) =>
        opt.id === id ? { ...opt, [field]: newValue } : opt
      )
    );
  };

  const removeOption = (id: string) => {
    setChoiceOptions(choiceOptions.filter((opt) => opt.id !== id));
  };

  return (
    <div className='-mx-6 -mt-4 flex gap-0'>
      {/* 左侧导航 */}
      <div className='w-[220px] shrink-0 border-r border-slate-200 bg-[#fafbfc] px-4 py-5'>
        <Link
          href={`/app/ontology-manager/action-types/${id}/form`}
          className='hover:text-brand inline-flex items-center gap-2 text-[13px] text-slate-500 transition-colors'
        >
          <ArrowLeftIcon className='h-3.5 w-3.5' />
          <span>返回表单</span>
        </Link>

        <div className='mt-6'>
          <div className='mb-3 flex items-center justify-between'>
            <span className='text-[11px] font-semibold tracking-wide text-slate-400 uppercase'>
              表单内容
            </span>
            <div className='flex gap-1'>
              <button className='rounded p-1 text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-600'>
                <svg
                  className='h-3.5 w-3.5'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                  strokeWidth={2}
                >
                  <rect x='3' y='3' width='18' height='18' rx='2' />
                </svg>
              </button>
              <button className='rounded p-1 text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-600'>
                <PlusIcon className='h-3.5 w-3.5' />
              </button>
            </div>
          </div>

          <div className='space-y-1'>
            <div className='flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] text-slate-600'>
              <CubeIcon className='h-4 w-4 text-slate-400' />
              <span>{objectTypeName}</span>
            </div>
            <div className='ml-4 space-y-1'>
              {fields.map((field) => {
                const isActive = field.id === fieldId;
                return (
                  <Link
                    key={field.id}
                    href={`/app/ontology-manager/action-types/${id}/form/${field.id}`}
                    className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] transition-colors ${
                      isActive
                        ? 'bg-brand/8 border-brand/20 text-brand border font-medium'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span
                      className={isActive ? 'text-brand/50' : 'text-slate-400'}
                    >
                      ↔
                    </span>
                    <span className='truncate'>{field.label}</span>
                  </Link>
                );
              })}
              {fields.length === 0 && (
                <div className='px-2.5 py-2 text-[12px] text-slate-400'>
                  暂无字段
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 主内容区 */}
      <div className='min-w-0 flex-1 px-6 py-5'>
        {/* 标题栏 */}
        <div className='mb-5 flex items-start justify-between'>
          <div>
            <h1 className='text-lg font-semibold text-slate-900'>
              {fieldName}
            </h1>
            <p className='mt-0.5 text-[13px] text-slate-400 italic'>暂无描述</p>
          </div>
          <div className='flex items-center gap-4'>
            <button className='rounded-md p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600'>
              <TrashIcon className='h-5 w-5' />
            </button>
            <div className='flex items-center gap-2'>
              <span className='text-[13px] text-slate-500'>类型</span>
              <button className='flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-[13px] text-slate-700 transition-colors hover:bg-slate-50'>
                <span className='text-slate-400'>↔</span>
                <span>{fieldTypeLabel}</span>
                <ChevronDownIcon className='h-4 w-4 text-slate-400' />
              </button>
            </div>
          </div>
        </div>

        {/* Tab 导航 */}
        <div className='mb-5 flex gap-6 border-b border-slate-200'>
          {(['Value', 'Display', 'Overrides', 'Details'] as const).map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative pb-3 text-[13px] font-medium transition-colors ${
                  activeTab === tab
                    ? 'text-slate-900'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <span className='bg-brand absolute right-0 bottom-0 left-0 h-[2px] rounded-t-full' />
                )}
              </button>
            )
          )}
        </div>

        {activeTab === 'Value' && (
          <div className='space-y-5'>
            {/* General 区块 */}
            <div className='overflow-hidden rounded-lg border border-slate-200 bg-white'>
              <div className='border-b border-slate-200 bg-slate-50/50 px-5 py-3'>
                <h3 className='text-[13px] font-semibold text-slate-800'>
                  通用
                </h3>
              </div>
              <div className='grid grid-cols-3 divide-x divide-slate-200'>
                {[
                  { label: '可见', value: visible, setter: setVisible },
                  { label: '禁用', value: disabled, setter: setDisabled },
                  { label: '必填', value: required, setter: setRequired }
                ].map((item) => (
                  <div key={item.label} className='px-5 py-4'>
                    <div className='flex items-center justify-between'>
                      <span className='text-[13px] text-slate-700'>
                        {item.label}
                      </span>
                      <Toggle on={item.value} onChange={item.setter} />
                    </div>
                    <button className='text-brand mt-3 inline-flex items-center gap-1.5 text-[12px] transition-colors hover:text-blue-700'>
                      <PlusIcon className='h-3 w-3' />
                      添加覆盖
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Constraints 区块 */}
            <div className='overflow-hidden rounded-lg border border-slate-200 bg-white'>
              <div className='border-b border-slate-200 bg-slate-50/50 px-5 py-3'>
                <h3 className='text-[13px] font-semibold text-slate-800'>
                  约束
                </h3>
              </div>
              <div className='space-y-5 p-5'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-[13px] font-medium text-slate-700'>
                      允许多个值
                    </p>
                    <p className='mt-0.5 text-[12px] text-slate-500'>
                      用户可以选择多个字符串
                    </p>
                  </div>
                  <Toggle on={allowMultiple} onChange={setAllowMultiple} />
                </div>

                <div className='grid grid-cols-2 gap-3'>
                  {inputModes.map((mode) => (
                    <button
                      key={mode.value}
                      onClick={() => setInputMode(mode.value)}
                      className={`flex items-center justify-between rounded border px-4 py-2.5 text-sm transition-all ${
                        inputMode === mode.value
                          ? 'border-brand text-brand bg-white'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <span className='flex items-center gap-2'>
                        {mode.icon}
                        {mode.label}
                      </span>
                      {inputMode === mode.value && (
                        <svg
                          className='h-4 w-4'
                          fill='currentColor'
                          viewBox='0 0 20 20'
                        >
                          <path
                            fillRule='evenodd'
                            d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z'
                            clipRule='evenodd'
                          />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>

                {inputMode === 'user-input' && (
                  <div className='space-y-3 pt-1'>
                    <label className='group flex cursor-pointer items-center gap-3'>
                      <input
                        type='checkbox'
                        checked={minLength}
                        onChange={(e) => setMinLength(e.target.checked)}
                        className='text-brand focus:ring-brand/30 h-4 w-4 rounded border-slate-300'
                      />
                      <span className='text-sm text-slate-700 group-hover:text-slate-900'>
                        最小长度
                      </span>
                      <NumberInput
                        value={minLengthValue}
                        onChange={setMinLengthValue}
                        disabled={!minLength}
                      />
                    </label>
                    <label className='group flex cursor-pointer items-center gap-3'>
                      <input
                        type='checkbox'
                        checked={maxLength}
                        onChange={(e) => setMaxLength(e.target.checked)}
                        className='text-brand focus:ring-brand/30 h-4 w-4 rounded border-slate-300'
                      />
                      <span className='text-sm text-slate-700 group-hover:text-slate-900'>
                        最大长度
                      </span>
                      <NumberInput
                        value={maxLengthValue}
                        onChange={setMaxLengthValue}
                        disabled={!maxLength}
                      />
                    </label>
                    <label className='group flex cursor-pointer items-center gap-3'>
                      <input
                        type='checkbox'
                        checked={matchingRegex}
                        onChange={(e) => setMatchingRegex(e.target.checked)}
                        className='text-brand focus:ring-brand/30 h-4 w-4 rounded border-slate-300'
                      />
                      <span className='text-sm text-slate-700 group-hover:text-slate-900'>
                        正则匹配
                      </span>
                    </label>
                    {matchingRegex && (
                      <input
                        type='text'
                        value={regexValue}
                        onChange={(e) => setRegexValue(e.target.value)}
                        placeholder='输入正则表达式...'
                        className='focus:border-brand w-full rounded border border-slate-200 px-3 py-2 text-sm outline-none'
                      />
                    )}
                  </div>
                )}

                {inputMode === 'multiple-choice' && (
                  <div className='space-y-4 pt-2'>
                    {/* 选项来源 */}
                    <div className='grid grid-cols-2 gap-3'>
                      <button
                        onClick={() => setOptionSource('manual')}
                        className={`flex items-center gap-3 rounded border px-4 py-2.5 text-left text-sm transition-all ${
                          optionSource === 'manual'
                            ? 'border-brand text-brand bg-blue-50'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${optionSource === 'manual' ? 'border-brand bg-brand' : 'border-slate-300'}`}
                        >
                          {optionSource === 'manual' && (
                            <span className='h-1.5 w-1.5 rounded-full bg-white' />
                          )}
                        </span>
                        手动定义选项
                      </button>
                      <button
                        onClick={() => setOptionSource('object-set')}
                        className={`flex items-center gap-3 rounded border px-4 py-2.5 text-left text-sm transition-all ${
                          optionSource === 'object-set'
                            ? 'border-brand text-brand bg-blue-50'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${optionSource === 'object-set' ? 'border-brand bg-brand' : 'border-slate-300'}`}
                        >
                          {optionSource === 'object-set' && (
                            <span className='h-1.5 w-1.5 rounded-full bg-white' />
                          )}
                        </span>
                        从对象集获取选项
                      </button>
                    </div>

                    {/* 选项列表 */}
                    {optionSource === 'manual' && (
                      <div className='space-y-2'>
                        {choiceOptions.map((opt) => (
                          <div key={opt.id} className='flex items-center gap-2'>
                            <button className='cursor-grab text-slate-400 hover:text-slate-600'>
                              <svg
                                className='h-4 w-4'
                                viewBox='0 0 16 16'
                                fill='currentColor'
                              >
                                <circle cx='4' cy='4' r='1.5' />
                                <circle cx='4' cy='8' r='1.5' />
                                <circle cx='4' cy='12' r='1.5' />
                                <circle cx='10' cy='4' r='1.5' />
                                <circle cx='10' cy='8' r='1.5' />
                                <circle cx='10' cy='12' r='1.5' />
                              </svg>
                            </button>
                            <input
                              type='text'
                              value={opt.value}
                              onChange={(e) =>
                                updateOption(opt.id, 'value', e.target.value)
                              }
                              placeholder='选项值'
                              className='focus:border-brand flex-1 rounded border border-slate-200 px-3 py-2 text-sm outline-none'
                            />
                            <input
                              type='text'
                              value={opt.displayName}
                              onChange={(e) =>
                                updateOption(
                                  opt.id,
                                  'displayName',
                                  e.target.value
                                )
                              }
                              placeholder='显示名称（可选）'
                              className='focus:border-brand flex-1 rounded border border-slate-200 px-3 py-2 text-sm outline-none'
                            />
                            <button
                              onClick={() => removeOption(opt.id)}
                              className='rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                            >
                              <TrashIcon className='h-4 w-4' />
                            </button>
                          </div>
                        ))}
                        <div className='flex items-center gap-3 pt-1'>
                          <button
                            onClick={addOption}
                            className='text-brand inline-flex items-center gap-1.5 text-sm hover:text-blue-700'
                          >
                            <PlusIcon className='h-4 w-4' />
                            添加选项
                          </button>
                          <button className='text-slate-400 hover:text-slate-600'>
                            <svg
                              className='h-5 w-5'
                              fill='currentColor'
                              viewBox='0 0 20 20'
                            >
                              <circle cx='4' cy='10' r='1.5' />
                              <circle cx='10' cy='10' r='1.5' />
                              <circle cx='16' cy='10' r='1.5' />
                            </svg>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Allow Other value - 仅在多选模式显示 */}
            {inputMode === 'multiple-choice' && (
              <div className='overflow-hidden rounded-lg border border-slate-200 bg-white'>
                <div className='flex items-center justify-between px-5 py-4'>
                  <div>
                    <p className='text-sm font-medium text-slate-700'>
                      允许&quot;其他&quot;值
                    </p>
                    <p className='mt-0.5 text-xs text-slate-500'>
                      用户可以用自己的值填写{' '}
                      <span className='font-medium'>优先级</span>
                    </p>
                  </div>
                  <Toggle on={allowOtherValue} onChange={setAllowOtherValue} />
                </div>
              </div>
            )}

            {/* Default value 区块 */}
            <div className='overflow-hidden rounded-lg border border-slate-200 bg-white'>
              <div className='flex items-center justify-between border-b border-slate-200 bg-slate-50/50 px-5 py-3'>
                <div>
                  <h3 className='text-[13px] font-semibold text-slate-800'>
                    默认值
                  </h3>
                  <p className='mt-0.5 text-[12px] text-slate-500'>
                    设置输入的默认值，用户可以覆盖。
                  </p>
                </div>
                <Toggle
                  on={defaultValueEnabled}
                  onChange={setDefaultValueEnabled}
                />
              </div>
              {defaultValueEnabled && (
                <div className='space-y-4 p-5'>
                  <div className='grid grid-cols-2 gap-3'>
                    <button
                      onClick={() => setDefaultValueMode('object-property')}
                      className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-left transition-all ${defaultValueMode === 'object-property' ? 'border-brand bg-brand/5 shadow-sm' : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'}`}
                    >
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${defaultValueMode === 'object-property' ? 'border-brand' : 'border-slate-300'}`}
                      >
                        {defaultValueMode === 'object-property' && (
                          <span className='bg-brand h-2 w-2 rounded-full' />
                        )}
                      </span>
                      <span
                        className={`text-[13px] font-medium ${defaultValueMode === 'object-property' ? 'text-brand' : 'text-slate-700'}`}
                      >
                        对象参数属性
                      </span>
                    </button>
                    <button
                      onClick={() => setDefaultValueMode('static')}
                      className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-left transition-all ${defaultValueMode === 'static' ? 'border-brand bg-brand/5 shadow-sm' : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'}`}
                    >
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${defaultValueMode === 'static' ? 'border-brand' : 'border-slate-300'}`}
                      >
                        {defaultValueMode === 'static' && (
                          <span className='bg-brand h-2 w-2 rounded-full' />
                        )}
                      </span>
                      <span
                        className={`text-[13px] font-medium ${defaultValueMode === 'static' ? 'text-brand' : 'text-slate-700'}`}
                      >
                        静态值
                      </span>
                    </button>
                  </div>
                  {defaultValueMode === 'object-property' && (
                    <button className='flex w-full items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-[13px] text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50'>
                      <CubeIcon className='text-brand h-4 w-4' />
                      {objectTypeName}
                    </button>
                  )}
                  {defaultValueMode === 'static' && (
                    <input
                      type='text'
                      placeholder='输入静态值...'
                      className='focus:border-brand focus:ring-brand/10 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-[13px] transition-all outline-none focus:ring-2'
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 右侧预览 */}
      <div className='w-[300px] shrink-0 border-l border-slate-200 bg-[#fafbfc] px-4 py-5'>
        <div className='mb-4 flex items-center justify-between'>
          <span className='text-[13px] text-slate-500'>预览</span>
          <div className='flex text-[13px]'>
            <button className='border-brand border-b-2 px-2 py-1 font-medium text-slate-900'>
              表单
            </button>
            <button className='px-2 py-1 text-slate-500 hover:text-slate-700'>
              表格
            </button>
          </div>
        </div>
        <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
          <p className='text-[13px] font-semibold text-slate-900'>
            {objectTypeName} Form
          </p>
          <div className='mt-4 space-y-4'>
            {fields
              .filter((field) => !(field.id === fieldId && !visible))
              .map((field) => {
                const isActive = field.id === fieldId;
                const isDisabled = isActive && disabled;
                const isRequired = isActive && required;
                const inputClassName = `mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-[13px] outline-none ${
                  isDisabled ? 'bg-slate-100 text-slate-400' : 'bg-white'
                }`;

                return (
                  <div key={field.id}>
                    <label className='text-[12px] font-medium text-slate-700'>
                      {field.label}{' '}
                      {isRequired && <span className='text-red-500'>*</span>}
                    </label>
                    {field.propertyType === 'Boolean' ? (
                      <div className='mt-1.5 flex items-center justify-between rounded-md border border-slate-300 bg-white px-3 py-2 text-[13px] text-slate-400'>
                        选择...
                        <ChevronDownIcon className='h-4 w-4' />
                      </div>
                    ) : field.propertyType === 'Date' ? (
                      <input
                        type={getInputType(field)}
                        className={inputClassName}
                        disabled={isDisabled}
                      />
                    ) : (
                      <input
                        type={getInputType(field)}
                        className={inputClassName}
                        disabled={isDisabled}
                      />
                    )}
                  </div>
                );
              })}
            {fields.length === 0 && (
              <div className='py-6 text-center text-[12px] text-slate-400'>
                暂无字段
              </div>
            )}
          </div>
          <div className='mt-5 flex items-center justify-end gap-2'>
            <button className='rounded-md border border-slate-300 bg-white px-4 py-1.5 text-[13px] text-slate-700 transition-colors hover:bg-slate-50'>
              取消
            </button>
            <button className='rounded-md bg-emerald-600 px-4 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-emerald-700'>
              提交
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
