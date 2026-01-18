'use client';

import { useState, useEffect } from 'react';
import {
  XMarkIcon,
  Cog6ToothIcon,
  DocumentDuplicateIcon
} from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';
import type { Property, ConditionalFormattingRule } from './PropertyList';

type RuleType = 'Standard' | 'Always true' | 'Math';
type ConditionType =
  | 'Exact numeric match'
  | 'Numeric range'
  | 'Is null'
  | 'Is not null'
  | 'Text equals'
  | 'Text contains'
  | 'Boolean equals';

type MathOperator =
  | 'equals'
  | 'greater than'
  | 'greater than or equal'
  | 'less than'
  | 'less than or equal'
  | 'not equal';

type IntentColor = 'Intent' | 'Success' | 'Warning' | 'Danger' | 'None';
type FormatType =
  | 'Intent'
  | 'Blueprint'
  | 'Hex color'
  | 'Red, green, blue'
  | 'None';

interface ConditionalFormattingRuleModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (rule: ConditionalFormattingRule) => void;
  rule?: ConditionalFormattingRule | null;
  properties: Property[];
  currentProperty: Property;
}

export function ConditionalFormattingRuleModal({
  open,
  onClose,
  onSave,
  rule,
  properties,
  currentProperty
}: ConditionalFormattingRuleModalProps) {
  const { t } = useI18n();
  const [ruleType, setRuleType] = useState<RuleType>('Standard');
  const [property, setProperty] = useState<string>(currentProperty.id);
  const [conditionType, setConditionType] = useState<ConditionType>(
    'Exact numeric match'
  );
  const [value, setValue] = useState<string>('');
  const [value2, setValue2] = useState<string>('');
  const [mathOperator, setMathOperator] = useState<MathOperator>('equals');
  const [mathValue1, setMathValue1] = useState<string>('');
  const [mathValue2, setMathValue2] = useState<string>('');
  const [formatType, setFormatType] = useState<FormatType>('Intent');
  const [intentColor, setIntentColor] = useState<IntentColor>('Success');
  const [hexColor, setHexColor] = useState<string>('#238551');
  const [previewContext, setPreviewContext] = useState<'Table' | 'Metric card'>(
    'Table'
  );

  useEffect(() => {
    if (rule) {
      setRuleType(rule.ruleType);
      setProperty(rule.property || currentProperty.id);
      setConditionType(rule.conditionType || 'Exact numeric match');
      setValue(String(rule.value || ''));
      setValue2(String(rule.value2 || ''));
      setMathOperator(rule.mathOperator || 'equals');
      setMathValue1(String(rule.mathValue1 || ''));
      setMathValue2(String(rule.mathValue2 || ''));
      setFormatType(rule.formatType);
      setIntentColor(rule.intentColor || 'Success');
      setHexColor(rule.hexColor || '#238551');
    }
  }, [rule, currentProperty]);

  if (!open) return null;

  const handleSave = () => {
    const newRule: ConditionalFormattingRule = {
      id: rule?.id || `rule-${Date.now()}`,
      ruleType,
      property,
      conditionType,
      value,
      value2,
      mathOperator,
      mathValue1: mathValue1 ? parseFloat(mathValue1) : undefined,
      mathValue2: mathValue2 ? parseFloat(mathValue2) : undefined,
      formatType,
      intentColor,
      hexColor
    };
    onSave(newRule);
    onClose();
  };

  const handleDuplicate = () => {
    // TODO: Implement duplicate functionality
    console.log('Duplicate rule');
  };

  const conditionTypes: ConditionType[] = [
    'Exact numeric match',
    'Numeric range',
    'Is null',
    'Is not null'
  ];

  const mathOperators: { value: MathOperator; label: string }[] = [
    { value: 'equals', label: t('equals', '等于') },
    { value: 'greater than', label: t('greater than', '大于') },
    {
      value: 'greater than or equal',
      label: t('greater than or equal', '大于等于')
    },
    { value: 'less than', label: t('less than', '小于') },
    { value: 'less than or equal', label: t('less than or equal', '小于等于') },
    { value: 'not equal', label: t('not equal', '不等于') }
  ];

  const intentColors = [
    {
      value: 'Intent' as const,
      label: 'Intent',
      bg: 'bg-slate-100',
      text: 'text-slate-700'
    },
    {
      value: 'Success' as const,
      label: 'Success',
      bg: 'bg-emerald-600',
      text: 'text-white'
    },
    {
      value: 'Warning' as const,
      label: 'Warning',
      bg: 'bg-amber-600',
      text: 'text-white'
    },
    {
      value: 'Danger' as const,
      label: 'Danger',
      bg: 'bg-red-600',
      text: 'text-white'
    },
    {
      value: 'None' as const,
      label: 'None',
      bg: 'bg-white',
      text: 'text-slate-700'
    }
  ];

  const formatTypes: FormatType[] = [
    'Intent',
    'Blueprint',
    'Hex color',
    'Red, green, blue',
    'None'
  ];

  const selectedProperty =
    properties.find((p) => p.id === property) || currentProperty;

  const getPreviewStyle = () => {
    if (formatType === 'Intent') {
      const intent = intentColors.find((c) => c.value === intentColor);
      return {
        bg: intent?.bg || 'bg-slate-100',
        text: intent?.text || 'text-slate-700'
      };
    } else if (formatType === 'Hex color') {
      return {
        bg: '',
        text: '',
        style: { backgroundColor: hexColor, color: '#fff' }
      };
    }
    return { bg: 'bg-slate-100', text: 'text-slate-700' };
  };

  const previewStyle = getPreviewStyle();

  return (
    <div className='fixed inset-0 z-[200] flex items-center justify-center px-4'>
      <div className='absolute inset-0 bg-black/20' onClick={onClose} />
      <div className='relative z-10 flex h-[600px] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg'>
        {/* Header */}
        <div className='flex items-center justify-between border-b border-slate-200 px-6 py-4'>
          <div className='flex items-center gap-2'>
            <PencilIcon className='h-5 w-5 text-slate-600' />
            <h2 className='text-base font-semibold text-slate-900'>
              {t('Edit conditional formatting rule', '编辑条件格式规则')}
            </h2>
          </div>
          <button
            onClick={onClose}
            className='rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
          >
            <XMarkIcon className='h-5 w-5' />
          </button>
        </div>

        {/* Body */}
        <div className='flex min-h-0 flex-1'>
          {/* Left: RULE */}
          <div className='w-1/2 overflow-y-auto border-r border-slate-200 p-6'>
            <div className='mb-4'>
              <p className='mb-3 text-xs font-semibold tracking-wide text-slate-500 uppercase'>
                {t('RULE', '规则')}
              </p>

              {/* Rule Type Tabs */}
              <div className='mb-4 flex gap-1 rounded-lg bg-slate-100 p-1'>
                {(['Standard', 'Always true', 'Math'] as RuleType[]).map(
                  (type) => (
                    <button
                      key={type}
                      onClick={() => setRuleType(type)}
                      className={`flex-1 rounded px-3 py-1.5 text-sm font-medium transition-colors ${
                        ruleType === type
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {type}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className='space-y-4'>
              <p className='text-xs text-slate-600'>
                {t('Apply formatting if...', '应用格式当...')}
              </p>

              {ruleType === 'Standard' && (
                <>
                  {/* Property Selection */}
                  <div className='relative'>
                    <select
                      value={property}
                      onChange={(e) => setProperty(e.target.value)}
                      className='focus:border-brand focus:ring-brand/20 w-full appearance-none rounded border border-slate-300 bg-white px-3 py-2 pr-8 text-sm text-slate-900 outline-none focus:ring-1'
                    >
                      <option value={currentProperty.id}>
                        {currentProperty.displayName} (
                        {t('this property', '此属性')})
                      </option>
                      <optgroup label={t('Other properties', '其他属性')}>
                        {properties
                          .filter((p) => p.id !== currentProperty.id)
                          .map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.displayName}
                            </option>
                          ))}
                      </optgroup>
                    </select>
                  </div>

                  {/* Condition Type */}
                  <div className='relative'>
                    <select
                      value={conditionType}
                      onChange={(e) =>
                        setConditionType(e.target.value as ConditionType)
                      }
                      className='focus:border-brand focus:ring-brand/20 w-full appearance-none rounded border border-slate-300 bg-white px-3 py-2 pr-8 text-sm text-slate-900 outline-none focus:ring-1'
                    >
                      {conditionTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Condition Values */}
                  {conditionType === 'Exact numeric match' && (
                    <div>
                      <p className='mb-2 text-xs text-slate-600'>
                        {t('With value...', '值为...')}
                      </p>
                      <input
                        type='text'
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        placeholder='0'
                        className='focus:border-brand focus:ring-brand/20 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-1'
                      />
                    </div>
                  )}

                  {conditionType === 'Numeric range' && (
                    <>
                      <div>
                        <p className='mb-2 text-xs text-slate-600'>
                          {t('Is between (inclusive)...', '介于（包含）...')}
                        </p>
                        <input
                          type='text'
                          value={value}
                          onChange={(e) => setValue(e.target.value)}
                          placeholder='10'
                          className='focus:border-brand focus:ring-brand/20 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-1'
                        />
                      </div>
                      <div>
                        <p className='mb-2 text-xs text-slate-600'>
                          {t('And (exclusive)...', '和（不包含）...')}
                        </p>
                        <input
                          type='text'
                          value={value2}
                          onChange={(e) => setValue2(e.target.value)}
                          placeholder='20'
                          className='focus:border-brand focus:ring-brand/20 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-1'
                        />
                      </div>
                    </>
                  )}

                  <div className='pt-2 text-xs text-slate-600'>
                    is <span className='text-brand font-medium'>True</span>
                  </div>
                </>
              )}

              {ruleType === 'Always true' && (
                <div className='rounded border border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm text-slate-600'>
                  {t('Always true', '始终为真')}
                </div>
              )}

              {ruleType === 'Math' && (
                <div className='space-y-4'>
                  <input
                    type='text'
                    value={mathValue1}
                    onChange={(e) => setMathValue1(e.target.value)}
                    placeholder='22'
                    className='focus:border-brand focus:ring-brand/20 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-1'
                  />
                  <div className='relative'>
                    <select
                      value={mathOperator}
                      onChange={(e) =>
                        setMathOperator(e.target.value as MathOperator)
                      }
                      className='focus:border-brand focus:ring-brand/20 w-full appearance-none rounded border border-slate-300 bg-white px-3 py-2 pr-8 text-sm text-slate-900 outline-none focus:ring-1'
                    >
                      {mathOperators.map((op) => (
                        <option key={op.value} value={op.value}>
                          {op.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    type='text'
                    value={mathValue2}
                    onChange={(e) => setMathValue2(e.target.value)}
                    placeholder='22'
                    className='focus:border-brand focus:ring-brand/20 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-1'
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right: FORMATTING & PREVIEW */}
          <div className='w-1/2 overflow-y-auto p-6'>
            {/* FORMATTING */}
            <div className='mb-6'>
              <div className='mb-3 flex items-center justify-between'>
                <p className='text-xs font-semibold tracking-wide text-slate-500 uppercase'>
                  {t('FORMATTING', '格式')}
                </p>
                <button className='rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600'>
                  <Cog6ToothIcon className='h-4 w-4' />
                </button>
              </div>

              <div className='space-y-3'>
                {/* Format Type */}
                <div className='relative'>
                  <select
                    value={formatType}
                    onChange={(e) =>
                      setFormatType(e.target.value as FormatType)
                    }
                    className='focus:border-brand focus:ring-brand/20 w-full appearance-none rounded border border-slate-300 bg-white px-3 py-2 pr-8 text-sm text-slate-900 outline-none focus:ring-1'
                  >
                    {formatTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Intent Color Selection */}
                {formatType === 'Intent' && (
                  <div className='relative'>
                    <select
                      value={intentColor}
                      onChange={(e) =>
                        setIntentColor(e.target.value as IntentColor)
                      }
                      className='focus:border-brand focus:ring-brand/20 w-full appearance-none rounded border border-slate-300 bg-white px-3 py-2 pr-8 text-sm text-slate-900 outline-none focus:ring-1'
                    >
                      {intentColors.map((color) => (
                        <option key={color.value} value={color.value}>
                          {color.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Hex Color Input */}
                {formatType === 'Hex color' && (
                  <div className='flex items-center gap-2'>
                    <div
                      className='h-8 w-8 shrink-0 rounded border border-slate-300'
                      style={{ backgroundColor: hexColor }}
                    />
                    <input
                      type='text'
                      value={hexColor}
                      onChange={(e) => setHexColor(e.target.value)}
                      placeholder='#238551'
                      className='focus:border-brand focus:ring-brand/20 flex-1 rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-1'
                    />
                    <button
                      onClick={() => setHexColor('')}
                      className='rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                    >
                      <XMarkIcon className='h-4 w-4' />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* PREVIEW */}
            <div>
              <p className='mb-3 text-xs font-semibold tracking-wide text-slate-500 uppercase'>
                {t('PREVIEW', '预览')}
              </p>
              <p className='mb-2 text-xs text-slate-600'>
                {t('in display context...', '显示上下文...')}
              </p>

              <div className='relative mb-4'>
                <select
                  value={previewContext}
                  onChange={(e) =>
                    setPreviewContext(e.target.value as 'Table' | 'Metric card')
                  }
                  className='focus:border-brand focus:ring-brand/20 w-full appearance-none rounded border border-slate-300 bg-white px-3 py-2 pr-8 text-sm text-slate-900 outline-none focus:ring-1'
                >
                  <option value='Table'>Table</option>
                  <option value='Metric card'>Metric card</option>
                </select>
              </div>

              {/* Preview Display */}
              {previewContext === 'Table' && (
                <div className='rounded border border-slate-200 bg-white p-4'>
                  <div className='mb-2 text-xs text-slate-500'>
                    # {selectedProperty.displayName.toUpperCase()}
                  </div>
                  <div className='flex items-center gap-2'>
                    <span className='text-sm text-slate-600'>1.</span>
                    <div
                      className={`inline-block rounded px-3 py-1.5 text-sm font-medium ${previewStyle.bg} ${previewStyle.text}`}
                      style={previewStyle.style}
                    >
                      123456
                    </div>
                  </div>
                </div>
              )}

              {previewContext === 'Metric card' && (
                <div
                  className='rounded border border-slate-200 p-4'
                  style={
                    previewStyle.style || {
                      backgroundColor: previewStyle.bg?.replace('bg-', ''),
                      color: previewStyle.text?.replace('text-', '')
                    }
                  }
                >
                  <p className='mb-1 text-xs opacity-75'>
                    {selectedProperty.displayName}
                  </p>
                  <p className='text-2xl font-bold'>123456</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className='flex items-center justify-between border-t border-slate-200 px-6 py-4'>
          <button
            onClick={handleDuplicate}
            className='inline-flex items-center gap-2 rounded border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
          >
            <DocumentDuplicateIcon className='h-4 w-4' />
            {t('Duplicate', '复制')}
          </button>
          <div className='flex items-center gap-3'>
            <button
              onClick={onClose}
              className='rounded border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
            >
              {t('Cancel', '取消')}
            </button>
            <button
              onClick={handleSave}
              className='rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
            >
              {t('Update rule', '更新规则')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PencilIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill='none'
      viewBox='0 0 24 24'
      stroke='currentColor'
    >
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth={2}
        d='M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z'
      />
    </svg>
  );
}
