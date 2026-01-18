'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowsRightLeftIcon,
  CircleStackIcon,
  ChevronDownIcon,
  CubeIcon,
  KeyIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

import { useI18n } from '@/components/layout/LanguageProvider';
import { linkWizardObjectTypes } from '@/features/ontology-manager/lib/mock-data';
import type {
  LinkRelationshipType,
  LinkTypeRow,
  LinkWizardStep,
  WizardObjectType
} from '@/features/ontology-manager/lib/types';

function slugifyId(value: string) {
  return value
    .toLowerCase()
    .replace(/\[[^\]]+\]/g, '')
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function stripBrackets(value: string) {
  return value
    .replace(/\s*\[[^\]]+\]\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function toCamelCase(value: string) {
  const cleaned = stripBrackets(value)
    .replace(/[^a-zA-Z0-9 ]+/g, ' ')
    .trim();
  const parts = cleaned.split(/\s+/g).filter(Boolean);
  if (parts.length === 0) return '';
  const [first, ...rest] = parts;
  return (
    first.toLowerCase() +
    rest
      .map((p) => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase())
      .join('')
  );
}

function pluralize(value: string) {
  if (!value.trim()) return value;
  if (value.endsWith('s')) return value;
  if (value.endsWith('y')) return `${value.slice(0, -1)}ies`;
  return `${value}s`;
}

function StepIndicator({
  step,
  label,
  active,
  disabled,
  onClick
}: {
  step: number;
  label: string;
  active: boolean;
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type='button'
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`flex w-full items-center gap-3 border-b border-slate-200 px-4 py-3 text-left ${
        active
          ? 'bg-white'
          : disabled
            ? 'bg-slate-50'
            : 'bg-slate-50 hover:bg-slate-100'
      }`}
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
          active ? 'bg-brand text-white' : 'bg-slate-200 text-slate-700'
        }`}
      >
        {step}
      </span>
      <span
        className={`text-sm ${
          active
            ? 'text-slate-900'
            : disabled
              ? 'text-slate-400'
              : 'text-slate-700'
        }`}
      >
        {label}
      </span>
    </button>
  );
}

function RelationshipSample({ type }: { type: LinkRelationshipType }) {
  if (type === 'object-type-foreign-keys') {
    return (
      <div className='mt-3 overflow-hidden rounded border border-slate-200 bg-slate-50'>
        <div className='grid grid-cols-[1fr_auto_1fr] items-center px-6 py-4'>
          <div className='space-y-2'>
            <div className='flex items-center gap-2'>
              <CubeIcon className='h-4 w-4 text-slate-500' />
              <div className='h-2.5 w-24 rounded bg-slate-200' />
            </div>
            <div className='flex items-center gap-2'>
              <KeyIcon className='h-4 w-4 text-slate-500' />
              <div className='h-2.5 w-20 rounded bg-slate-200' />
            </div>
          </div>
          <div className='relative h-10 w-24'>
            <svg
              className='absolute inset-0 h-full w-full'
              viewBox='0 0 120 40'
              preserveAspectRatio='none'
            >
              <path
                d='M0 10 C40 10, 80 10, 120 10'
                stroke='#94a3b8'
                strokeWidth='2'
                fill='none'
              />
              <path
                d='M0 30 C40 30, 80 30, 120 30'
                stroke='#94a3b8'
                strokeWidth='2'
                fill='none'
              />
            </svg>
          </div>
          <div className='space-y-2'>
            <div className='flex items-center justify-end gap-2'>
              <div className='h-2.5 w-24 rounded bg-slate-200' />
              <CubeIcon className='h-4 w-4 text-slate-500' />
            </div>
            <div className='flex items-center justify-end gap-2'>
              <div className='h-2.5 w-20 rounded bg-slate-200' />
              <KeyIcon className='h-4 w-4 text-slate-500' />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'join-table-dataset') {
    return (
      <div className='mt-3 overflow-hidden rounded border border-slate-200 bg-slate-50'>
        <div className='grid grid-cols-[1fr_auto_1fr] items-center px-6 py-4'>
          <div className='flex items-center gap-2'>
            <CubeIcon className='h-4 w-4 text-slate-500' />
            <div className='h-2.5 w-24 rounded bg-slate-200' />
          </div>
          <div className='flex items-center gap-2 rounded border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 shadow-sm'>
            <CircleStackIcon className='h-4 w-4 text-slate-500' />
            Join table
          </div>
          <div className='flex items-center justify-end gap-2'>
            <div className='h-2.5 w-24 rounded bg-slate-200' />
            <CubeIcon className='h-4 w-4 text-slate-500' />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='mt-3 overflow-hidden rounded border border-slate-200 bg-slate-50'>
      <div className='grid grid-cols-[1fr_auto_1fr] items-center px-6 py-4'>
        <div className='flex items-center gap-2'>
          <CubeIcon className='h-4 w-4 text-slate-500' />
          <div className='h-2.5 w-24 rounded bg-slate-200' />
        </div>
        <div className='flex items-center gap-2 rounded border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 shadow-sm'>
          <CubeIcon className='h-4 w-4 text-slate-500' />
          Backing type
        </div>
        <div className='flex items-center justify-end gap-2'>
          <div className='h-2.5 w-24 rounded bg-slate-200' />
          <CubeIcon className='h-4 w-4 text-slate-500' />
        </div>
      </div>
    </div>
  );
}

type RelationshipDiagramMode = 'cardinality' | 'many-to-many' | 'object-type';

function DiagramNode({
  label,
  tone,
  title
}: {
  label: string;
  tone: 'left' | 'right' | 'neutral';
  title?: string;
}) {
  const toneClass =
    tone === 'left'
      ? 'bg-blue-50 text-blue-700'
      : tone === 'right'
        ? 'bg-emerald-50 text-emerald-700'
        : 'bg-slate-100 text-slate-700';

  return (
    <div
      title={title}
      className={`flex h-8 w-8 items-center justify-center rounded shadow-sm ring-1 ring-slate-200 ring-inset ${toneClass}`}
    >
      <span className='text-[11px] font-semibold'>{label}</span>
    </div>
  );
}

function CardinalityDiagram({
  leftLabel,
  rightLabel,
  leftCardinality,
  rightCardinality
}: {
  leftLabel: string;
  rightLabel: string;
  leftCardinality: 'one' | 'many';
  rightCardinality: 'one' | 'many';
}) {
  const leftIsMany = leftCardinality === 'many';
  const rightIsMany = rightCardinality === 'many';
  const ratioLabel = `${leftIsMany ? 'N' : '1'}:${rightIsMany ? 'N' : '1'}`;
  return (
    <div className='rounded border border-slate-200 bg-slate-50 p-4'>
      <div className='space-y-3'>
        <div className='flex items-center gap-3'>
          {leftIsMany ? (
            <div className='flex items-center gap-2'>
              {Array.from({ length: 3 }).map((_, idx) => (
                <DiagramNode
                  key={`left-${idx}`}
                  label='N'
                  tone='left'
                  title={leftLabel}
                />
              ))}
            </div>
          ) : (
            <DiagramNode label='1' tone='left' title={leftLabel} />
          )}
          <div className='h-px flex-1 bg-slate-300' />
          {rightIsMany ? (
            <div className='flex items-center gap-2'>
              {Array.from({ length: 3 }).map((_, idx) => (
                <DiagramNode
                  key={`right-${idx}`}
                  label='N'
                  tone='right'
                  title={rightLabel}
                />
              ))}
            </div>
          ) : (
            <DiagramNode label='1' tone='right' title={rightLabel} />
          )}
          <span className='text-[11px] text-slate-500'>{ratioLabel}</span>
        </div>
        <div className='flex items-center justify-between text-[11px] text-slate-500'>
          <span className='truncate'>{leftLabel}</span>
          <span className='truncate'>{rightLabel}</span>
        </div>
      </div>
    </div>
  );
}

function ManyToManyDiagram({
  leftLabel,
  rightLabel
}: {
  leftLabel: string;
  rightLabel: string;
}) {
  return (
    <div className='rounded border border-slate-200 bg-slate-50 p-4'>
      <div className='grid grid-cols-[1fr_auto_1fr] items-center gap-4'>
        <div className='space-y-2'>
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className='flex items-center gap-2'>
              <DiagramNode label='N' tone='left' title={leftLabel} />
              <div className='h-px flex-1 bg-slate-300' />
            </div>
          ))}
        </div>
        <div className='flex flex-col items-center gap-2'>
          <div className='flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm'>
            <CircleStackIcon className='h-4 w-4 text-slate-500' />
            连接表
          </div>
          <span className='text-[11px] text-slate-500'>N:N</span>
        </div>
        <div className='space-y-2'>
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className='flex items-center gap-2'>
              <div className='h-px flex-1 bg-slate-300' />
              <DiagramNode label='N' tone='right' title={rightLabel} />
            </div>
          ))}
        </div>
      </div>
      <div className='mt-3 flex items-center justify-between text-[11px] text-slate-500'>
        <span className='truncate'>{leftLabel}</span>
        <span className='truncate'>{rightLabel}</span>
      </div>
    </div>
  );
}

function ObjectTypeDiagram({
  leftLabel,
  rightLabel
}: {
  leftLabel: string;
  rightLabel: string;
}) {
  // Object type mode always shows many-to-many (N:N)
  return (
    <div className='rounded border border-slate-200 bg-slate-50 p-4'>
      <div className='grid grid-cols-[1fr_auto_1fr] items-center gap-4'>
        <div className='space-y-2'>
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className='flex items-center gap-2'>
              <DiagramNode label='N' tone='left' title={leftLabel} />
              <div className='h-px flex-1 bg-slate-300' />
            </div>
          ))}
        </div>
        <div className='flex flex-col items-center gap-2'>
          <div className='flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm'>
            <CubeIcon className='h-4 w-4 text-slate-500' />
            对象类型
          </div>
          <span className='text-[11px] text-slate-500'>N:N</span>
        </div>
        <div className='space-y-2'>
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className='flex items-center gap-2'>
              <div className='h-px flex-1 bg-slate-300' />
              <DiagramNode label='N' tone='right' title={rightLabel} />
            </div>
          ))}
        </div>
      </div>
      <div className='mt-3 flex items-center justify-between text-[11px] text-slate-500'>
        <span className='truncate'>{leftLabel}</span>
        <span className='truncate'>{rightLabel}</span>
      </div>
    </div>
  );
}

function RelationshipDiagram({
  mode,
  leftLabel,
  rightLabel,
  leftCardinality,
  rightCardinality
}: {
  mode: RelationshipDiagramMode;
  leftLabel: string;
  rightLabel: string;
  leftCardinality: 'one' | 'many';
  rightCardinality: 'one' | 'many';
}) {
  if (mode === 'many-to-many') {
    return <ManyToManyDiagram leftLabel={leftLabel} rightLabel={rightLabel} />;
  }
  if (mode === 'object-type') {
    return <ObjectTypeDiagram leftLabel={leftLabel} rightLabel={rightLabel} />;
  }
  return (
    <CardinalityDiagram
      leftLabel={leftLabel}
      rightLabel={rightLabel}
      leftCardinality={leftCardinality}
      rightCardinality={rightCardinality}
    />
  );
}

function Picker({
  label,
  value,
  options,
  placeholder,
  disabled,
  onChange
}: {
  label: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  placeholder: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <label className='block space-y-1'>
      <span className='text-[11px] font-semibold text-slate-600'>{label}</span>
      <div className='relative'>
        <select
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`focus:border-brand focus:ring-brand/30 w-full appearance-none rounded border border-slate-300 bg-white px-3 py-2 pr-9 text-sm text-slate-900 outline-none focus:ring-2 ${
            disabled
              ? 'cursor-not-allowed bg-slate-50 text-slate-400'
              : 'hover:bg-slate-50'
          }`}
        >
          <option value=''>{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon className='pointer-events-none absolute top-1/2 right-2 h-4 w-4 -translate-y-1/2 text-slate-500' />
      </div>
    </label>
  );
}

function ApiNameRow({
  prefix,
  value,
  suffix,
  onChange
}: {
  prefix: string;
  value: string;
  suffix: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className='flex w-full items-center overflow-hidden rounded border border-slate-200 bg-white'>
      <span className='bg-slate-50 px-2 py-2 text-[12px] whitespace-nowrap text-slate-700'>
        {prefix}
      </span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className='min-w-0 flex-1 px-2 py-2 text-[12px] text-slate-900 outline-none'
      />
      <span className='bg-slate-50 px-2 py-2 text-[12px] whitespace-nowrap text-slate-700'>
        {suffix}
      </span>
    </div>
  );
}

function SideConfigCard({
  title,
  objectTypeId,
  objectTypeOptions,
  objectTypeLocked,
  onObjectTypeChange,
  cardinalityValue,
  onCardinalityChange,
  cardinalityDisabled,
  keyRoleLabel,
  propertyId,
  propertyOptions,
  onPropertyChange,
  name,
  onNameChange,
  visibility,
  onVisibilityChange,
  apiPrefix,
  apiValue,
  apiSuffix,
  onApiChange
}: {
  title: string;
  objectTypeId: string;
  objectTypeOptions: Array<{ value: string; label: string }>;
  objectTypeLocked?: boolean;
  onObjectTypeChange: (value: string) => void;
  cardinalityValue: 'one' | 'many';
  onCardinalityChange?: (value: 'one' | 'many') => void;
  cardinalityDisabled?: boolean;
  keyRoleLabel: string;
  propertyId: string;
  propertyOptions: Array<{ value: string; label: string }>;
  onPropertyChange: (value: string) => void;
  name: string;
  onNameChange: (value: string) => void;
  visibility: string;
  onVisibilityChange: (value: string) => void;
  apiPrefix: string;
  apiValue: string;
  apiSuffix: string;
  onApiChange: (value: string) => void;
}) {
  const { t } = useI18n();
  return (
    <div className='rounded border border-slate-200 bg-white p-4'>
      <div className='flex items-start justify-between gap-3'>
        <div>
          <p className='text-[11px] font-semibold text-slate-500 uppercase'>
            {title}
          </p>
        </div>
      </div>

      <div className='mt-4 space-y-3'>
        <Picker
          label={t('Object type', '对象类型')}
          value={objectTypeId}
          options={objectTypeOptions}
          placeholder={t('Select object type', '选择对象类型')}
          onChange={onObjectTypeChange}
          disabled={objectTypeLocked}
        />

        <div className='space-y-1'>
          <span className='text-[11px] font-semibold text-slate-600'>
            {t('Cardinality', '基数')}
          </span>
          <div className='grid grid-cols-2 gap-2'>
            {(['one', 'many'] as const).map((value) => (
              <button
                key={value}
                type='button'
                onClick={() => onCardinalityChange?.(value)}
                disabled={cardinalityDisabled}
                className={`rounded border px-3 py-2 text-sm font-medium ${
                  value === cardinalityValue
                    ? 'border-brand bg-brand/10 text-brand'
                    : 'border-slate-200 bg-slate-50 text-slate-700'
                } ${cardinalityDisabled ? 'cursor-not-allowed opacity-60' : 'hover:bg-slate-100'}`}
              >
                {value === 'one' ? t('One', '一') : t('Many', '多')}
              </button>
            ))}
          </div>
        </div>

        <div className='space-y-2'>
          <span className='text-[11px] font-semibold text-slate-600'>
            {keyRoleLabel}
          </span>
          <Picker
            label=''
            value={propertyId}
            options={propertyOptions}
            placeholder={t('Select property', '选择属性')}
            onChange={onPropertyChange}
            disabled={!objectTypeId}
          />
        </div>

        <div className='space-y-2'>
          <span className='text-[11px] font-semibold text-slate-600'>
            {t('Name', '名称')}
          </span>
          <input
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            className='focus:border-brand focus:ring-brand/30 w-full rounded border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2'
          />
        </div>

        <label className='block space-y-1'>
          <span className='text-[11px] font-semibold text-slate-600'>
            {t('Visibility', '可见性')}
          </span>
          <select
            value={visibility}
            onChange={(e) => onVisibilityChange(e.target.value)}
            className='focus:border-brand focus:ring-brand/30 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2'
          >
            <option value='normal'>{t('Normal', '正常')}</option>
            <option value='hidden'>{t('Hidden', '隐藏')}</option>
          </select>
        </label>

        <div className='space-y-2'>
          <span className='text-[11px] font-semibold text-slate-600'>
            {t('APINAME', 'APINAME')}
          </span>
          <ApiNameRow
            prefix={apiPrefix}
            value={apiValue}
            suffix={apiSuffix}
            onChange={onApiChange}
          />
          <div className='rounded bg-slate-50 px-2 py-1 text-xs text-slate-600'>
            {apiPrefix}
            {apiValue || '…'}
            {apiSuffix}
          </div>
        </div>
      </div>
    </div>
  );
}

function ReviewCard({
  title,
  items
}: {
  title: string;
  items: Array<{ label: string; value: string }>;
}) {
  return (
    <div className='rounded-lg border border-slate-200 bg-white p-3'>
      <p className='text-[11px] font-semibold text-slate-500 uppercase'>
        {title}
      </p>
      <div className='mt-2 space-y-1 text-sm text-slate-700'>
        {items.map((item) => (
          <div
            key={item.label}
            className='flex items-center justify-between gap-3'
          >
            <span className='text-slate-500'>{item.label}</span>
            <span className='font-medium text-slate-800'>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CreateLinkTypeWizard({
  open,
  onClose,
  onCreate,
  fixedObjectType,
  fixedObjectTypeSide,
  lockFixedObjectType
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (row: LinkTypeRow) => void;
  fixedObjectType?: WizardObjectType;
  fixedObjectTypeSide?: 'left' | 'right';
  lockFixedObjectType?: boolean;
}) {
  const { t } = useI18n();
  const fixedSide = fixedObjectTypeSide ?? 'left';
  const shouldLockFixedObjectType =
    lockFixedObjectType ?? Boolean(fixedObjectType);
  const [step, setStep] = useState<LinkWizardStep>(1);
  const [relationshipType, setRelationshipType] =
    useState<LinkRelationshipType>('object-type-foreign-keys');
  const [diagramMode, setDiagramMode] =
    useState<RelationshipDiagramMode>('cardinality');
  const [foreignKeySide, setForeignKeySide] = useState<'left' | 'right'>(
    'right'
  );
  const [foreignKeyCardinality, setForeignKeyCardinality] = useState<
    'one-to-many' | 'one-to-one'
  >('one-to-many');
  const [backingObjectTypeId, setBackingObjectTypeId] = useState('');
  const [leftObjectTypeId, setLeftObjectTypeId] = useState(
    fixedObjectType && fixedSide === 'left' ? fixedObjectType.id : ''
  );
  const [rightObjectTypeId, setRightObjectTypeId] = useState(
    fixedObjectType && fixedSide === 'right' ? fixedObjectType.id : ''
  );
  const [leftPropertyId, setLeftPropertyId] = useState('');
  const [rightPropertyId, setRightPropertyId] = useState('');

  const [leftToRightCardinality, setLeftToRightCardinality] = useState<
    'one' | 'many'
  >('one');
  const [rightToLeftCardinality, setRightToLeftCardinality] = useState<
    'one' | 'many'
  >('many');

  const [leftToRightName, setLeftToRightName] = useState('');
  const [rightToLeftName, setRightToLeftName] = useState('');
  const [leftToRightApi, setLeftToRightApi] = useState('');
  const [rightToLeftApi, setRightToLeftApi] = useState('');
  const [leftVisibility, setLeftVisibility] = useState('normal');
  const [rightVisibility, setRightVisibility] = useState('normal');

  const availableObjectTypes = useMemo(() => {
    if (!fixedObjectType) return linkWizardObjectTypes;
    const exists = linkWizardObjectTypes.some(
      (o) => o.id === fixedObjectType.id
    );
    return exists
      ? linkWizardObjectTypes
      : [fixedObjectType, ...linkWizardObjectTypes];
  }, [fixedObjectType]);

  const objectTypeOptions = useMemo(
    () => availableObjectTypes.map((o) => ({ value: o.id, label: o.name })),
    [availableObjectTypes]
  );

  const leftObjectType =
    availableObjectTypes.find((o) => o.id === leftObjectTypeId) ?? null;
  const rightObjectType =
    availableObjectTypes.find((o) => o.id === rightObjectTypeId) ?? null;
  const backingObjectType =
    availableObjectTypes.find((o) => o.id === backingObjectTypeId) ?? null;

  const leftPropertyOptions = useMemo(() => {
    const props = leftObjectType?.properties ?? [];
    return props.map((p) => ({ value: p.id, label: p.name }));
  }, [leftObjectType]);

  const rightPropertyOptions = useMemo(() => {
    const props = rightObjectType?.properties ?? [];
    return props.map((p) => ({ value: p.id, label: p.name }));
  }, [rightObjectType]);

  useEffect(() => {
    if (relationshipType === 'join-table-dataset') {
      setDiagramMode('many-to-many');
      return;
    }
    if (relationshipType === 'backing-object-type') {
      setDiagramMode('object-type');
      return;
    }
    setDiagramMode('cardinality');
  }, [relationshipType]);

  useEffect(() => {
    if (relationshipType === 'object-type-foreign-keys') {
      const isOneToMany = foreignKeyCardinality === 'one-to-many';
      if (foreignKeySide === 'left') {
        setLeftToRightCardinality('one');
        setRightToLeftCardinality(isOneToMany ? 'many' : 'one');
      } else {
        setLeftToRightCardinality(isOneToMany ? 'many' : 'one');
        setRightToLeftCardinality('one');
      }
      return;
    }

    setLeftToRightCardinality('many');
    setRightToLeftCardinality('many');
  }, [relationshipType, foreignKeySide, foreignKeyCardinality]);

  useEffect(() => {
    if (!open || !fixedObjectType) return;
    if (fixedSide === 'left') setLeftObjectTypeId(fixedObjectType.id);
    if (fixedSide === 'right') setRightObjectTypeId(fixedObjectType.id);
  }, [open, fixedObjectType, fixedSide]);

  useEffect(() => {
    const defaultLeft =
      leftObjectType?.properties.find((p) => p.badge === 'Primary key')?.id ??
      leftObjectType?.properties[0]?.id ??
      '';
    const defaultRight =
      rightObjectType?.properties.find((p) => p.badge === 'Primary key')?.id ??
      rightObjectType?.properties[0]?.id ??
      '';

    if (defaultLeft && !leftPropertyId) setLeftPropertyId(defaultLeft);
    if (defaultRight && !rightPropertyId) setRightPropertyId(defaultRight);
  }, [leftObjectType, rightObjectType, leftPropertyId, rightPropertyId]);

  useEffect(() => {
    if (step < 2) return;
    if (!leftObjectType || !rightObjectType) return;

    const leftBase = stripBrackets(leftObjectType.name);
    const rightBase = stripBrackets(rightObjectType.name);
    const leftToRightDefault =
      leftToRightCardinality === 'many' ? pluralize(rightBase) : rightBase;
    const rightToLeftDefault =
      rightToLeftCardinality === 'many' ? pluralize(leftBase) : leftBase;

    if (!leftToRightName) setLeftToRightName(leftToRightDefault);
    if (!rightToLeftName) setRightToLeftName(rightToLeftDefault);
    if (!leftToRightApi) setLeftToRightApi(toCamelCase(rightBase));
    if (!rightToLeftApi) setRightToLeftApi(toCamelCase(leftBase));
  }, [
    step,
    leftObjectType,
    rightObjectType,
    leftToRightCardinality,
    rightToLeftCardinality,
    leftToRightName,
    rightToLeftName,
    leftToRightApi,
    rightToLeftApi
  ]);

  const resetAndClose = () => {
    setStep(1);
    setRelationshipType('object-type-foreign-keys');
    setForeignKeySide('left');
    setForeignKeyCardinality('one-to-many');
    setBackingObjectTypeId('');
    setLeftObjectTypeId('');
    setRightObjectTypeId('');
    setLeftPropertyId('');
    setRightPropertyId('');
    setLeftToRightCardinality('one');
    setRightToLeftCardinality('many');
    setLeftToRightName('');
    setRightToLeftName('');
    setLeftToRightApi('');
    setRightToLeftApi('');
    setLeftVisibility('normal');
    setRightVisibility('normal');
    onClose();
  };

  const canNextFromStep1 = true;
  const canNextFromStep2 =
    Boolean(leftObjectTypeId) &&
    Boolean(rightObjectTypeId) &&
    Boolean(leftPropertyId) &&
    Boolean(rightPropertyId) &&
    (relationshipType !== 'backing-object-type' ||
      Boolean(backingObjectTypeId));

  const relationshipLabel =
    relationshipType === 'object-type-foreign-keys'
      ? t('Object type foreign keys', '对象类型外键')
      : relationshipType === 'join-table-dataset'
        ? t('Join table dataset', '连接表数据集')
        : t('Backing object type', '支持对象类型');

  const leftLabel =
    leftObjectType?.name ?? t('Select object type', '选择对象类型');
  const rightLabel =
    rightObjectType?.name ?? t('Select object type', '选择对象类型');
  const leftObjectLabel = stripBrackets(leftLabel);
  const rightObjectLabel = stripBrackets(rightLabel);
  const isLeftLocked = Boolean(
    shouldLockFixedObjectType && fixedObjectType && fixedSide === 'left'
  );
  const isRightLocked = Boolean(
    shouldLockFixedObjectType && fixedObjectType && fixedSide === 'right'
  );
  const isSwapDisabled =
    !leftObjectTypeId ||
    !rightObjectTypeId ||
    Boolean(shouldLockFixedObjectType && fixedObjectType);

  const leftPropertyName =
    leftObjectType?.properties.find((p) => p.id === leftPropertyId)?.name ??
    '—';
  const rightPropertyName =
    rightObjectType?.properties.find((p) => p.id === rightPropertyId)?.name ??
    '—';

  const leftKeyRole =
    relationshipType === 'object-type-foreign-keys'
      ? foreignKeySide === 'left'
        ? 'foreign'
        : 'primary'
      : 'primary';
  const rightKeyRole =
    relationshipType === 'object-type-foreign-keys'
      ? foreignKeySide === 'right'
        ? 'foreign'
        : 'primary'
      : 'primary';
  const leftKeyRoleLabel =
    leftKeyRole === 'foreign'
      ? t('Foreign key property', '外键属性')
      : t('Primary key property', '主键属性');
  const rightKeyRoleLabel =
    rightKeyRole === 'foreign'
      ? t('Foreign key property', '外键属性')
      : t('Primary key property', '主键属性');

  const leftCardinalityValue =
    relationshipType === 'object-type-foreign-keys'
      ? foreignKeyCardinality === 'one-to-one'
        ? 'one'
        : foreignKeySide === 'left'
          ? 'many'
          : 'one'
      : 'many';
  const rightCardinalityValue =
    relationshipType === 'object-type-foreign-keys'
      ? foreignKeyCardinality === 'one-to-one'
        ? 'one'
        : foreignKeySide === 'right'
          ? 'many'
          : 'one'
      : 'many';
  const cardinalityDisabled = relationshipType !== 'object-type-foreign-keys';

  const leftPrefix = leftObjectType
    ? `${toCamelCase(leftObjectType.name)}.`
    : 'objectTypeApiName.';
  const rightPrefix = rightObjectType
    ? `${toCamelCase(rightObjectType.name)}.`
    : 'objectTypeApiName.';

  const leftToRightSuffix =
    leftToRightCardinality === 'one' ? '.get()' : '.all()';
  const rightToLeftSuffix =
    rightToLeftCardinality === 'one' ? '.get()' : '.all()';

  const linkTypeKind: LinkTypeRow['type'] = (() => {
    const l = leftToRightCardinality;
    const r = rightToLeftCardinality;
    if (l === 'one' && r === 'one') return 'One to one';
    if (l === 'many' && r === 'many') return 'Many to many';
    return 'One to many';
  })();

  const diagramOptions = [
    {
      id: 'cardinality' as const,
      title: t('One-to-one / One-to-many', '一对一 / 一对多'),
      icon: KeyIcon
    },
    {
      id: 'many-to-many' as const,
      title: t('Many-to-many', '多对多'),
      icon: CircleStackIcon
    },
    {
      id: 'object-type' as const,
      title: t('Object type', '对象类型'),
      icon: CubeIcon
    }
  ];

  if (!open) return null;

  return (
    <div className='fixed inset-0 z-[100] flex items-center justify-center p-4'>
      <div
        className='absolute inset-0 bg-slate-900/40'
        onClick={resetAndClose}
      />
      <div className='relative z-[101] flex h-[85vh] max-h-[800px] w-full max-w-[1200px] flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl'>
        <div className='flex items-center justify-between border-b border-slate-200 px-4 py-3'>
          <h2 className='text-sm font-semibold text-slate-900'>
            {t('Create a new link type', '创建新的链接类型')}
          </h2>
          <button
            type='button'
            onClick={resetAndClose}
            className='rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700'
            aria-label='Close'
          >
            <XMarkIcon className='h-4 w-4' />
          </button>
        </div>

        <div className='grid min-h-0 flex-1 grid-cols-[240px_minmax(0,_1fr)]'>
          <div className='overflow-y-auto border-r border-slate-200'>
            <StepIndicator
              step={1}
              label={t('Relationship type', '关系类型')}
              active={step === 1}
              onClick={() => setStep(1)}
            />
            <StepIndicator
              step={2}
              label={t('Link resources', '链接资源')}
              active={step === 2}
              onClick={() => setStep(2)}
            />
            <StepIndicator
              step={3}
              label={t('Link type names', '链接类型名称')}
              active={step === 3}
              disabled={!canNextFromStep2}
              onClick={() => setStep(3)}
            />
          </div>

          <div className='min-w-0 overflow-y-auto p-6'>
            {step === 1 && (
              <div className='space-y-4'>
                <div>
                  <p className='text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
                    {t('Step 1', '步骤 1')}
                  </p>
                  <h3 className='mt-1 text-xl font-semibold text-slate-900'>
                    {t('Relationship type', '关系类型')}
                  </h3>
                  <p className='mt-1 text-sm text-slate-600'>
                    {t(
                      'Choose method for defining links between instances',
                      '选择定义实例之间链接的方法'
                    )}
                  </p>
                </div>

                <div className='space-y-3'>
                  {(
                    [
                      {
                        id: 'object-type-foreign-keys' as const,
                        title: t('Object type foreign keys', '对象类型外键'),
                        description: t(
                          'Link object types using a foreign key property. Used for one-to-one and one-to-many link types.',
                          '使用外键属性链接对象类型。用于一对一和一对多链接类型。'
                        )
                      },
                      {
                        id: 'join-table-dataset' as const,
                        title: t('Join table dataset', '连接表数据集'),
                        description: t(
                          'Link object types using a dataset containing columns with object type primary keys. Used for many-to-many link types.',
                          '使用包含对象类型主键列的数据集链接对象类型。用于多对多链接类型。'
                        ),
                        disabled: true
                      },
                      {
                        id: 'backing-object-type' as const,
                        title: t('Backing object type', '支持对象类型'),
                        description: t(
                          'Link object types and define properties using a middle backing object type. Used for many-to-many link types that include properties.',
                          '使用中间支持对象类型链接对象类型并定义属性。用于包含属性的多对多链接类型。'
                        ),
                        disabled: true
                      }
                    ] satisfies Array<{
                      id: LinkRelationshipType;
                      title: string;
                      description: string;
                      disabled?: boolean;
                    }>
                  ).map((option) => (
                    <label
                      key={option.id}
                      className={`block cursor-pointer rounded-lg border p-4 ${
                        relationshipType === option.id
                          ? 'border-brand ring-brand/20 ring-2'
                          : option.disabled
                            ? 'cursor-not-allowed border-slate-200 bg-slate-50 opacity-60'
                            : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className='flex items-start gap-3'>
                        <input
                          type='radio'
                          className='mt-1 h-4 w-4'
                          checked={relationshipType === option.id}
                          disabled={option.disabled}
                          onChange={() => {
                            if (option.disabled) return;
                            setRelationshipType(option.id);
                            const id = option.id as LinkRelationshipType;
                            if (id !== 'backing-object-type')
                              setBackingObjectTypeId('');
                            setLeftPropertyId('');
                            setRightPropertyId('');
                            if (id === 'object-type-foreign-keys') {
                              setForeignKeySide('right');
                              setForeignKeyCardinality('one-to-many');
                            }
                          }}
                        />
                        <div className='min-w-0'>
                          <p className='text-sm font-semibold text-slate-900'>
                            {option.title}
                          </p>
                          <p className='mt-1 text-sm text-slate-600'>
                            {option.description}
                          </p>
                          <RelationshipSample type={option.id} />
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className='space-y-4'>
                <div>
                  <p className='text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
                    {t('Step 2', '步骤 2')}
                  </p>
                  <h3 className='mt-1 text-xl font-semibold text-slate-900'>
                    {t('Link resources', '链接资源')}
                  </h3>
                  <p className='mt-1 text-sm text-slate-600'>
                    {relationshipType === 'object-type-foreign-keys'
                      ? t(
                          'Configure both sides of the link in one place.',
                          '在一个界面配置两侧链接信息。'
                        )
                      : t(
                          'Choose the object types you wish to link and the primary key property for each side.',
                          '选择要链接的对象类型和每侧的主键属性。'
                        )}
                  </p>
                </div>

                <div className='space-y-3'>
                  <div className='grid gap-2 sm:grid-cols-3'>
                    {diagramOptions.map((option) => {
                      const Icon = option.icon;
                      const isActive = diagramMode === option.id;
                      return (
                        <button
                          key={option.id}
                          type='button'
                          onClick={() => setDiagramMode(option.id)}
                          className={`flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold ${
                            isActive
                              ? 'border-blue-300 bg-blue-50 text-blue-700'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                          }`}
                          aria-pressed={isActive}
                        >
                          <Icon className='h-4 w-4' />
                          {option.title}
                        </button>
                      );
                    })}
                  </div>
                  <RelationshipDiagram
                    mode={diagramMode}
                    leftLabel={leftLabel}
                    rightLabel={rightLabel}
                    leftCardinality={leftCardinalityValue}
                    rightCardinality={rightCardinalityValue}
                  />
                </div>

                {relationshipType === 'join-table-dataset' && (
                  <div className='rounded border border-slate-200 bg-slate-50 px-3 py-3'>
                    <div className='flex items-center justify-between gap-3'>
                      <div className='min-w-0'>
                        <p className='text-[11px] font-semibold text-slate-500 uppercase'>
                          {t('Join table dataset', '连接表数据集')}
                        </p>
                        <p className='mt-0.5 text-sm text-slate-600'>
                          {t(
                            'Optional for now (UI-only mock)',
                            '目前可选（仅 UI 模拟）'
                          )}
                        </p>
                      </div>
                      <button
                        type='button'
                        disabled
                        className='rounded border border-slate-200 bg-white px-3 py-2 text-sm text-slate-400'
                      >
                        {t('Choose dataset', '选择数据集')}
                      </button>
                    </div>
                  </div>
                )}

                <div className='grid gap-4 lg:grid-cols-[1fr_auto_1fr]'>
                  <SideConfigCard
                    title={`${leftObjectLabel} ${t('side', '侧')}`}
                    objectTypeId={leftObjectTypeId}
                    objectTypeOptions={objectTypeOptions}
                    objectTypeLocked={isLeftLocked}
                    onObjectTypeChange={(value) => {
                      setLeftObjectTypeId(value);
                      setLeftPropertyId('');
                    }}
                    cardinalityValue={leftCardinalityValue}
                    onCardinalityChange={(value) => {
                      if (relationshipType !== 'object-type-foreign-keys')
                        return;
                      if (value === 'many') {
                        setForeignKeySide('left');
                        setForeignKeyCardinality('one-to-many');
                      } else {
                        setForeignKeyCardinality('one-to-one');
                      }
                    }}
                    cardinalityDisabled={cardinalityDisabled}
                    keyRoleLabel={leftKeyRoleLabel}
                    propertyId={leftPropertyId}
                    propertyOptions={leftPropertyOptions}
                    onPropertyChange={setLeftPropertyId}
                    name={leftToRightName}
                    onNameChange={setLeftToRightName}
                    visibility={leftVisibility}
                    onVisibilityChange={setLeftVisibility}
                    apiPrefix={leftPrefix}
                    apiValue={leftToRightApi}
                    apiSuffix={leftToRightSuffix}
                    onApiChange={setLeftToRightApi}
                  />

                  <div className='flex flex-col items-center gap-2 pt-8'>
                    <button
                      type='button'
                      onClick={() => {
                        if (isSwapDisabled) return;
                        setLeftObjectTypeId(rightObjectTypeId);
                        setRightObjectTypeId(leftObjectTypeId);
                        setLeftPropertyId(rightPropertyId);
                        setRightPropertyId(leftPropertyId);
                        setLeftToRightName(rightToLeftName);
                        setRightToLeftName(leftToRightName);
                        setLeftToRightApi(rightToLeftApi);
                        setRightToLeftApi(leftToRightApi);
                        setLeftVisibility(rightVisibility);
                        setRightVisibility(leftVisibility);
                        if (relationshipType === 'object-type-foreign-keys') {
                          setForeignKeySide((side) =>
                            side === 'left' ? 'right' : 'left'
                          );
                        }
                      }}
                      className='flex h-10 w-10 items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400'
                      aria-label={t('Swap', '交换')}
                      disabled={isSwapDisabled}
                    >
                      <ArrowsRightLeftIcon className='h-4 w-4' />
                    </button>
                    <span className='text-xs text-slate-500'>
                      {t('Swap', '交换')}
                    </span>
                  </div>

                  <SideConfigCard
                    title={`${rightObjectLabel} ${t('side', '侧')}`}
                    objectTypeId={rightObjectTypeId}
                    objectTypeOptions={objectTypeOptions}
                    objectTypeLocked={isRightLocked}
                    onObjectTypeChange={(value) => {
                      setRightObjectTypeId(value);
                      setRightPropertyId('');
                    }}
                    cardinalityValue={rightCardinalityValue}
                    onCardinalityChange={(value) => {
                      if (relationshipType !== 'object-type-foreign-keys')
                        return;
                      if (value === 'many') {
                        setForeignKeySide('right');
                        setForeignKeyCardinality('one-to-many');
                      } else {
                        setForeignKeyCardinality('one-to-one');
                      }
                    }}
                    cardinalityDisabled={cardinalityDisabled}
                    keyRoleLabel={rightKeyRoleLabel}
                    propertyId={rightPropertyId}
                    propertyOptions={rightPropertyOptions}
                    onPropertyChange={setRightPropertyId}
                    name={rightToLeftName}
                    onNameChange={setRightToLeftName}
                    visibility={rightVisibility}
                    onVisibilityChange={setRightVisibility}
                    apiPrefix={rightPrefix}
                    apiValue={rightToLeftApi}
                    apiSuffix={rightToLeftSuffix}
                    onApiChange={setRightToLeftApi}
                  />
                </div>

                {relationshipType === 'backing-object-type' && (
                  <div className='rounded border border-slate-200 bg-white p-4'>
                    <p className='text-[11px] font-semibold text-slate-500 uppercase'>
                      {t('Backing object type', '支持对象类型')}
                    </p>
                    <div className='mt-3 max-w-[520px]'>
                      <Picker
                        label=''
                        value={backingObjectTypeId}
                        options={objectTypeOptions}
                        placeholder={t(
                          'Select backing object type',
                          '选择支持对象类型'
                        )}
                        onChange={setBackingObjectTypeId}
                        disabled={!leftObjectTypeId || !rightObjectTypeId}
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {step === 3 && (
              <div className='space-y-4'>
                <div>
                  <p className='text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
                    {t('Step 3', '步骤 3')}
                  </p>
                  <h3 className='mt-1 text-xl font-semibold text-slate-900'>
                    {t('Review link type', '确认链接类型')}
                  </h3>
                  <div className='mt-2 flex items-center gap-2 text-sm font-medium text-slate-700'>
                    <span>{leftLabel}</span>
                    <span className='text-slate-400'>↔</span>
                    <span>{rightLabel}</span>
                  </div>
                </div>

                <div className='space-y-4'>
                  <div className='rounded border border-slate-200 bg-slate-50 px-4 py-4'>
                    <div className='flex flex-wrap items-start justify-between gap-3'>
                      <div className='min-w-0'>
                        <p className='text-[11px] font-semibold text-slate-500 uppercase'>
                          {t('Summary', '摘要')}
                        </p>
                        <p className='mt-1 text-sm font-medium text-slate-900'>
                          {relationshipLabel}
                        </p>
                        <p className='mt-1 text-sm text-slate-600'>
                          {leftObjectLabel} ↔ {rightObjectLabel}
                        </p>
                        <p className='mt-1 text-sm text-slate-600'>
                          {relationshipType === 'backing-object-type'
                            ? `${t('Backing object type', '支持对象类型')}: ${backingObjectType?.name ?? '—'}`
                            : t('No backing object', '无支持对象')}
                        </p>
                      </div>
                      <span className='rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 ring-1 ring-slate-200 ring-inset'>
                        {linkTypeKind}
                      </span>
                    </div>

                    <div className='mt-3 grid gap-3 sm:grid-cols-2'>
                      <ReviewCard
                        title={`${leftObjectLabel} ${t('side', '侧')}`}
                        items={[
                          {
                            label: t('Cardinality', '基数'),
                            value:
                              leftCardinalityValue === 'many'
                                ? t('Many', '多')
                                : t('One', '一')
                          },
                          {
                            label: t('Key', '键'),
                            value: `${leftKeyRole === 'foreign' ? 'FK' : 'PK'} · ${leftObjectLabel}.${leftPropertyName}`
                          },
                          {
                            label: t('Name', '名称'),
                            value: leftToRightName || '—'
                          },
                          {
                            label: t('APINAME', 'APINAME'),
                            value: `${leftPrefix}${leftToRightApi}${leftToRightSuffix}`
                          },
                          {
                            label: t('Visibility', '可见性'),
                            value:
                              leftVisibility === 'normal'
                                ? t('Normal', '正常')
                                : t('Hidden', '隐藏')
                          }
                        ]}
                      />
                      <ReviewCard
                        title={`${rightObjectLabel} ${t('side', '侧')}`}
                        items={[
                          {
                            label: t('Cardinality', '基数'),
                            value:
                              rightCardinalityValue === 'many'
                                ? t('Many', '多')
                                : t('One', '一')
                          },
                          {
                            label: t('Key', '键'),
                            value: `${rightKeyRole === 'foreign' ? 'FK' : 'PK'} · ${rightObjectLabel}.${rightPropertyName}`
                          },
                          {
                            label: t('Name', '名称'),
                            value: rightToLeftName || '—'
                          },
                          {
                            label: t('APINAME', 'APINAME'),
                            value: `${rightPrefix}${rightToLeftApi}${rightToLeftSuffix}`
                          },
                          {
                            label: t('Visibility', '可见性'),
                            value:
                              rightVisibility === 'normal'
                                ? t('Normal', '正常')
                                : t('Hidden', '隐藏')
                          }
                        ]}
                      />
                    </div>
                  </div>

                  <div className='rounded bg-slate-100 px-3 py-3 text-sm text-slate-600'>
                    <span className='font-medium'>i</span>{' '}
                    {t(
                      'Cardinality and key mapping come from step 2.',
                      '基数和键映射来自步骤 2。'
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className='flex items-center justify-between border-t border-slate-200 px-6 py-3'>
          <button
            type='button'
            onClick={resetAndClose}
            className='text-sm text-slate-700 hover:text-slate-900'
          >
            {t('Skip', '跳过')}
          </button>
          <div className='flex items-center gap-2'>
            {step > 1 && (
              <button
                type='button'
                onClick={() =>
                  setStep((prev) =>
                    prev === 1 ? 1 : ((prev - 1) as LinkWizardStep)
                  )
                }
                className='rounded border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50'
              >
                {t('Back', '上一步')}
              </button>
            )}

            {step < 3 ? (
              <button
                type='button'
                disabled={step === 1 ? !canNextFromStep1 : !canNextFromStep2}
                onClick={() =>
                  setStep((prev) =>
                    prev === 3 ? 3 : ((prev + 1) as LinkWizardStep)
                  )
                }
                className={`rounded px-4 py-2 text-sm font-medium text-white ${
                  (step === 1 && !canNextFromStep1) ||
                  (step === 2 && !canNextFromStep2)
                    ? 'bg-slate-300'
                    : 'bg-brand hover:bg-blue-600'
                }`}
              >
                {t('Next', '下一步')}
              </button>
            ) : (
              <button
                type='button'
                disabled={
                  !leftObjectType ||
                  !rightObjectType ||
                  !leftToRightName.trim() ||
                  !rightToLeftName.trim()
                }
                onClick={() => {
                  if (!leftObjectType || !rightObjectType) return;
                  const source = stripBrackets(leftObjectType.name);
                  const target = stripBrackets(rightObjectType.name);
                  const name = `${source} -> ${target}`;
                  onCreate({
                    id: slugifyId(name) || `link-${Date.now()}`,
                    name,
                    type: linkTypeKind,
                    source,
                    target,
                    direction: linkTypeKind,
                    status: 'Experimental',
                    createdAt: new Date().toISOString().slice(0, 10)
                  });
                  resetAndClose();
                }}
                className='bg-brand rounded px-4 py-2 text-sm font-medium text-white hover:bg-blue-600 disabled:bg-slate-300'
              >
                {t('Submit', '提交')}
              </button>
            )}
          </div>
        </div>
        <div className='sr-only'>Relationship: {relationshipLabel}</div>
      </div>
    </div>
  );
}
