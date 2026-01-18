'use client';

import {
  CheckCircleIcon,
  RectangleGroupIcon
} from '@heroicons/react/24/outline';
import { useMemo, useState } from 'react';
import { useI18n } from '@/components/layout/LanguageProvider';
import { OntologyDetailHeader } from '@/components/ontology-manager/DetailHeader';

type Column = { id: string; name: string };
type Property = {
  id: string;
  name: string;
  mappedTo?: string;
  baseType: string;
};

const columns: Column[] = [
  { id: 'col_emp_id', name: 'emp_id' },
  { id: 'col_first', name: 'f_name' },
  { id: 'col_last', name: 'l_name' },
  { id: 'col_start', name: 'start_date_col' }
];

const initialProps: Property[] = [
  {
    id: 'employee_id',
    name: 'employee_id',
    mappedTo: 'col_emp_id',
    baseType: 'String'
  },
  {
    id: 'start_date',
    name: 'start_date',
    mappedTo: 'col_start',
    baseType: 'Date'
  },
  { id: 'role', name: 'role', baseType: 'String' }
];

export default function PropertyEditorPage() {
  const { t } = useI18n();
  const [props, setProps] = useState<Property[]>(initialProps);
  const [selectedPropId, setSelectedPropId] = useState<string>(
    initialProps[0].id
  );
  const [selectedColumn, setSelectedColumn] = useState<string | undefined>(
    initialProps[0].mappedTo
  );
  const [displayName, setDisplayName] = useState('Start Date');
  const [apiName, setApiName] = useState('startDate');
  const [baseType, setBaseType] = useState('Date');
  const [isPrimary, setIsPrimary] = useState(false);
  const [isTitle, setIsTitle] = useState(true);

  const selectedProp = useMemo(
    () => props.find((p) => p.id === selectedPropId) ?? props[0],
    [props, selectedPropId]
  );

  const handleSave = () => {
    setProps((prev) =>
      prev.map((p) =>
        p.id === selectedProp.id
          ? { ...p, mappedTo: selectedColumn, baseType }
          : p
      )
    );
    // In a real app, persist changes; here we just update local state.
  };

  return (
    <div className='-mx-4 -my-4 min-h-[calc(100vh-7rem)] rounded-xl border border-slate-200 bg-white shadow-sm md:-mx-6 md:-my-6'>
      <OntologyDetailHeader
        breadcrumbs={[
          { label: '本体', href: '/app/ontology-manager' },
          { label: 'Properties', href: '/app/ontology-manager#properties' },
          { label: 'Property Editor' }
        ]}
        title='Property Editor'
        subtitle='Employee'
        icon={<RectangleGroupIcon className='h-5 w-5 text-slate-600' />}
        statusIcon={<CheckCircleIcon className='h-4 w-4 text-emerald-600' />}
        navItems={[
          {
            id: 'overview',
            label: '概览',
            icon: RectangleGroupIcon,
            href: '/app/ontology-manager/editor',
            active: true
          }
        ]}
      />

      <section className='bg-slate-50'>
        <div className='mx-auto w-full max-w-none px-6 py-6'>
          <div className='mb-4 flex items-center justify-end'>
            <button
              onClick={handleSave}
              className='bg-brand rounded-md px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-600'
            >
              Save
            </button>
          </div>

          <div className='grid gap-4 lg:grid-cols-[260px_280px_minmax(0,_1fr)]'>
            <div className='space-y-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm'>
              <p className='text-sm font-semibold text-slate-800'>
                Datasource columns
              </p>
              <div className='text-xs text-slate-500'>
                {t('Drag or select to map', '拖拽/选择进行映射')}
              </div>
              <div className='divide-y divide-slate-200'>
                {columns.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedColumn(c.id)}
                    className={`flex w-full items-center justify-between px-2 py-2 text-left text-sm ${
                      selectedColumn === c.id
                        ? 'bg-brand/10 text-brand'
                        : 'text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className='space-y-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm'>
              <p className='text-sm font-semibold text-slate-800'>Properties</p>
              <div className='divide-y divide-slate-200'>
                {props.map((p) => {
                  const active = p.id === selectedPropId;
                  return (
                    <button
                      key={p.id}
                      onClick={() => {
                        setSelectedPropId(p.id);
                        setSelectedColumn(p.mappedTo);
                        setDisplayName(p.name);
                        setApiName(p.name);
                        setBaseType(p.baseType);
                      }}
                      className={`flex w-full items-center justify-between px-2 py-2 text-left text-sm ${
                        active
                          ? 'bg-brand/10 text-brand'
                          : 'text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      <span>{p.name}</span>
                      <span className='text-[11px]'>
                        {p.mappedTo ? 'Mapped' : 'Unmapped'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className='space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-xs font-semibold text-slate-500'>
                    {t('Selected property', '选中属性')}
                  </p>
                  <p className='text-lg font-semibold text-slate-900'>
                    {selectedProp.name}
                  </p>
                </div>
                <div className='text-xs text-slate-500'>
                  Datasource → Property
                </div>
              </div>

              <div className='grid gap-3 md:grid-cols-2'>
                <LabeledInput
                  label='Display Name'
                  value={displayName}
                  onChange={setDisplayName}
                />
                <LabeledInput
                  label='API Name'
                  value={apiName}
                  onChange={setApiName}
                />
              </div>

              <div className='grid gap-3 md:grid-cols-2'>
                <LabeledSelect
                  label='Base Type'
                  value={baseType}
                  onChange={setBaseType}
                  options={['String', 'Number', 'Date', 'Boolean']}
                />
                <LabeledSelect
                  label='Mapped Column'
                  value={selectedColumn ?? ''}
                  onChange={setSelectedColumn}
                  options={columns.map((c) => c.id)}
                  placeholder='Select column'
                />
              </div>

              <div className='grid gap-3 md:grid-cols-2'>
                <LabeledCheckbox
                  label='Primary Key'
                  checked={isPrimary}
                  onChange={setIsPrimary}
                />
                <LabeledCheckbox
                  label='Title Key'
                  checked={isTitle}
                  onChange={setIsTitle}
                />
              </div>

              <div className='space-y-2'>
                <p className='text-xs font-semibold text-slate-500'>
                  {t('Format & display', '格式与显示')}
                </p>
                <p className='text-xs text-slate-600'>
                  {t(
                    'Extend value formatting, conditional rules, and rendering hints here (placeholder).',
                    '在此处可扩展值格式化、条件格式化、渲染提示等高级设置（占位）。'
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function LabeledInput({
  label,
  value,
  onChange
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className='space-y-1'>
      <p className='text-xs font-semibold text-slate-600'>{label}</p>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className='focus:border-brand focus:ring-brand/30 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2'
      />
    </div>
  );
}

function LabeledSelect({
  label,
  value,
  onChange,
  options,
  placeholder
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder?: string;
}) {
  return (
    <div className='space-y-1'>
      <p className='text-xs font-semibold text-slate-600'>{label}</p>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className='focus:border-brand focus:ring-brand/30 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2'
      >
        {placeholder && <option value=''>{placeholder}</option>}
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

function LabeledCheckbox({
  label,
  checked,
  onChange
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className='flex items-center gap-2 text-sm text-slate-800'>
      <input
        type='checkbox'
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className='text-brand focus:ring-brand/30 h-4 w-4 rounded border-slate-300'
      />
      {label}
    </label>
  );
}
