'use client';

import {
  ChevronDownIcon,
  ChevronRightIcon,
  WrenchScrewdriverIcon,
  KeyIcon,
  LockClosedIcon,
  UserIcon,
  CubeIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import type { WizardProperty } from '../../lib/types';

export type MappingType =
  | 'parameter'
  | 'static'
  | 'unique-id'
  | 'current-user'
  | 'property'
  | 'object-property';
export type ParameterType = 'string' | 'number' | 'date' | 'boolean';
export type CurrentUserAttribute = 'id' | 'name' | 'email';

export type PropertyMapping = {
  propertyId: string;
  mappingType: MappingType;
  parameterName?: string;
  parameterType?: ParameterType;
  staticValue?: string;
  currentUserAttribute?: CurrentUserAttribute;
  sourcePropertyId?: string;
  displayLabel?: string;
};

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
      <span className='text-[10px] font-semibold'>&quot;</span>
    </div>
  );
}

export function PropertyMappingRow({
  mapping,
  property,
  objectTypeName,
  propertyOptions,
  activeMenu,
  onMenuChange,
  onMappingUpdate,
  onRemove,
  t
}: {
  mapping: PropertyMapping;
  property: WizardProperty;
  objectTypeName?: string;
  propertyOptions: WizardProperty[];
  activeMenu: {
    propertyId: string;
    level: 'type' | 'parameter' | 'property' | 'current-user';
  } | null;
  onMenuChange: (
    menu: {
      propertyId: string;
      level: 'type' | 'parameter' | 'property' | 'current-user';
    } | null
  ) => void;
  onMappingUpdate: (updates: Partial<PropertyMapping>) => void;
  onRemove: () => void;
  t: (key: string, fallback: string) => string;
}) {
  const isMenuOpen = activeMenu?.propertyId === mapping.propertyId;

  const getMappingDisplayText = () => {
    switch (mapping.mappingType) {
      case 'parameter':
        return mapping.parameterName || t('Parameter', '参数');
      case 'static':
        return mapping.staticValue
          ? `"${mapping.staticValue}"`
          : t('Static value', '静态值');
      case 'unique-id':
        return t('Unique Identifier', '唯一标识符');
      case 'current-user':
        const attrMap: Record<CurrentUserAttribute, string> = {
          id: t('Current User ID', '当前用户ID'),
          name: t('Current User Name', '当前用户名'),
          email: t('Current User Email', '当前用户邮箱')
        };
        return mapping.currentUserAttribute
          ? attrMap[mapping.currentUserAttribute]
          : t('Current User', '当前用户');
      case 'property':
        const sourceProp = propertyOptions.find(
          (p) => p.id === mapping.sourcePropertyId
        );
        return sourceProp
          ? `${t('Current object type property value', '当前对象类型的属性值')} · ${sourceProp.name}`
          : t('Current object type property value', '当前对象类型的属性值');
      default:
        return t('Select mapping type', '选择映射类型');
    }
  };
  const mappingDisplayValue = mapping.displayLabel ?? getMappingDisplayText();

  return (
    <div className='relative border-b border-slate-200 last:border-b-0'>
      <div className='grid grid-cols-[1fr_1fr] items-center gap-4 px-4 py-3'>
        <div className='flex items-center gap-2 text-sm text-slate-900'>
          <WizardPropertyIcon type={property.type} />
          <span>{property.name}</span>
        </div>
        <div className='relative flex items-center justify-between gap-2'>
          <div
            className='focus-within:border-brand focus-within:ring-brand/30 flex w-full items-center rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus-within:ring-2'
            onClick={() => {
              onMenuChange(
                isMenuOpen
                  ? null
                  : { propertyId: mapping.propertyId, level: 'type' }
              );
            }}
          >
            <span className='flex items-center gap-2 text-slate-500'>
              {mapping.mappingType === 'parameter' && (
                <WrenchScrewdriverIcon className='h-4 w-4' />
              )}
              {mapping.mappingType === 'static' && (
                <LockClosedIcon className='h-4 w-4' />
              )}
              {mapping.mappingType === 'unique-id' && (
                <KeyIcon className='h-4 w-4' />
              )}
              {mapping.mappingType === 'current-user' && (
                <UserIcon className='h-4 w-4' />
              )}
              {mapping.mappingType === 'property' && (
                <CubeIcon className='h-4 w-4' />
              )}
              {!mapping.mappingType && (
                <span className='text-[10px] font-semibold'>&quot;</span>
              )}
            </span>
            <input
              value={mappingDisplayValue}
              onChange={(event) => {
                onMappingUpdate({ displayLabel: event.target.value });
              }}
              placeholder={t('Select mapping type', '选择映射类型')}
              className='flex-1 bg-transparent px-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none'
              onClick={(event) => {
                event.stopPropagation();
                onMenuChange(
                  isMenuOpen
                    ? null
                    : { propertyId: mapping.propertyId, level: 'type' }
                );
              }}
            />
            <button
              type='button'
              onClick={(event) => {
                event.stopPropagation();
                onMenuChange(
                  isMenuOpen
                    ? null
                    : { propertyId: mapping.propertyId, level: 'type' }
                );
              }}
              className='ml-1 rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-700'
            >
              <ChevronDownIcon className='h-4 w-4' />
            </button>
          </div>
          <button
            type='button'
            onClick={onRemove}
            className='rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700'
            aria-label={t('Remove property', '移除属性')}
          >
            <XMarkIcon className='h-4 w-4' />
          </button>

          {/* 映射类型选择菜单 */}
          {isMenuOpen && activeMenu?.level === 'type' && (
            <>
              <div
                className='fixed inset-0 z-[104]'
                onClick={() => onMenuChange(null)}
              />
              <div className='absolute top-full left-0 z-[105] mt-1 w-64 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl'>
                <div className='p-1'>
                  <button
                    type='button'
                    onClick={() => {
                      onMappingUpdate({
                        mappingType: 'parameter',
                        displayLabel: undefined
                      });
                      onMenuChange({
                        propertyId: mapping.propertyId,
                        level: 'parameter'
                      });
                    }}
                    className='flex w-full items-center justify-between rounded px-3 py-2 text-left text-sm text-slate-900 hover:bg-slate-50'
                  >
                    <span className='flex items-center gap-2'>
                      <WrenchScrewdriverIcon className='h-4 w-4 text-slate-500' />
                      {t('Parameter', '参数')}
                    </span>
                    <ChevronRightIcon className='h-4 w-4 text-slate-400' />
                  </button>

                  <button
                    type='button'
                    onClick={() => {
                      onMappingUpdate({
                        mappingType: 'static',
                        staticValue: '',
                        displayLabel: undefined
                      });
                      onMenuChange(null);
                    }}
                    className='flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm text-slate-900 hover:bg-slate-50'
                  >
                    <LockClosedIcon className='h-4 w-4 text-slate-500' />
                    {t('Static value', '静态值')}
                  </button>

                  {objectTypeName && (
                    <button
                      type='button'
                      onClick={() => {
                        onMappingUpdate({
                          mappingType: 'property',
                          displayLabel: undefined
                        });
                        onMenuChange({
                          propertyId: mapping.propertyId,
                          level: 'property'
                        });
                      }}
                      className='flex w-full items-center justify-between rounded px-3 py-2 text-left text-sm text-slate-900 hover:bg-slate-50'
                    >
                      <span className='flex items-center gap-2'>
                        <CubeIcon className='h-4 w-4 text-slate-500' />
                        {t(
                          'Current object type property value',
                          '当前对象类型的属性值'
                        )}
                      </span>
                      <ChevronRightIcon className='h-4 w-4 text-slate-400' />
                    </button>
                  )}

                  <div className='my-1 border-t border-slate-200' />

                  <button
                    type='button'
                    disabled
                    className='flex w-full cursor-not-allowed items-center gap-2 rounded px-3 py-2 text-left text-sm text-slate-400'
                  >
                    <KeyIcon className='h-4 w-4 text-slate-300' />
                    {t('Unique Identifier', '唯一标识符')}
                  </button>

                  <button
                    type='button'
                    disabled
                    className='flex w-full cursor-not-allowed items-center justify-between rounded px-3 py-2 text-left text-sm text-slate-400'
                  >
                    <span className='flex items-center gap-2'>
                      <UserIcon className='h-4 w-4 text-slate-300' />
                      {t('Current User', '当前用户')}
                    </span>
                    <ChevronRightIcon className='h-4 w-4 text-slate-300' />
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Parameter参数选择子菜单 */}
          {isMenuOpen && activeMenu?.level === 'parameter' && (
            <>
              <div
                className='fixed inset-0 z-[104]'
                onClick={() => onMenuChange(null)}
              />
              <div className='absolute top-0 right-full z-[105] mr-1 w-64 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl'>
                <div className='border-b border-slate-200 px-3 py-2'>
                  <p className='text-xs font-semibold text-slate-700'>
                    {t('STRING PARAMETERS', '字符串参数')}
                  </p>
                </div>
                <div className='max-h-64 overflow-auto p-1'>
                  {propertyOptions.map((p) => (
                    <button
                      key={p.id}
                      type='button'
                      onClick={() => {
                        onMappingUpdate({
                          mappingType: 'parameter',
                          parameterName: p.name,
                          parameterType: (p.type === 'String'
                            ? 'string'
                            : p.type === 'Number'
                              ? 'number'
                              : p.type === 'Date'
                                ? 'date'
                                : 'boolean') as ParameterType,
                          displayLabel: undefined
                        });
                        onMenuChange(null);
                      }}
                      className={`flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm ${
                        mapping.parameterName === p.name
                          ? 'bg-blue-50 text-slate-900'
                          : 'text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      <WizardPropertyIcon type={p.type} />
                      <span>{p.name}</span>
                      {mapping.parameterName === p.name && (
                        <svg
                          className='ml-auto h-4 w-4 text-blue-600'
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
              </div>
            </>
          )}

          {/* Current User属性选择子菜单 */}
          {isMenuOpen && activeMenu?.level === 'current-user' && (
            <>
              <div
                className='fixed inset-0 z-[104]'
                onClick={() => onMenuChange(null)}
              />
              <div className='absolute top-0 right-full z-[105] mr-1 w-64 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl'>
                <div className='p-1'>
                  {(['id', 'name', 'email'] as CurrentUserAttribute[]).map(
                    (attr) => {
                      const attrLabels: Record<CurrentUserAttribute, string> = {
                        id: t('Current User ID', '当前用户ID'),
                        name: t('Current User Name', '当前用户名'),
                        email: t('Current User Email', '当前用户邮箱')
                      };
                      return (
                        <button
                          key={attr}
                          type='button'
                          onClick={() => {
                            onMappingUpdate({ currentUserAttribute: attr });
                            onMenuChange(null);
                          }}
                          className={`flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm ${
                            mapping.currentUserAttribute === attr
                              ? 'bg-blue-50 text-slate-900'
                              : 'text-slate-900 hover:bg-slate-50'
                          }`}
                        >
                          <UserIcon className='h-4 w-4 text-slate-500' />
                          <span>{attrLabels[attr]}</span>
                          {mapping.currentUserAttribute === attr && (
                            <svg
                              className='ml-auto h-4 w-4 text-blue-600'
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
                      );
                    }
                  )}
                </div>
              </div>
            </>
          )}

          {/* Property属性选择子菜单 */}
          {isMenuOpen && activeMenu?.level === 'property' && (
            <>
              <div
                className='fixed inset-0 z-[104]'
                onClick={() => onMenuChange(null)}
              />
              <div className='absolute top-0 right-full z-[105] mr-1 w-64 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl'>
                <div className='max-h-64 overflow-auto p-1'>
                  {propertyOptions.map((p) => (
                    <button
                      key={p.id}
                      type='button'
                      onClick={() => {
                        onMappingUpdate({
                          sourcePropertyId: p.id,
                          displayLabel: p.name
                        });
                        onMenuChange(null);
                      }}
                      className={`flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm ${
                        mapping.sourcePropertyId === p.id
                          ? 'bg-blue-50 text-slate-900'
                          : 'text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      <WizardPropertyIcon type={p.type} />
                      <span>{p.name}</span>
                      {mapping.sourcePropertyId === p.id && (
                        <svg
                          className='ml-auto h-4 w-4 text-blue-600'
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
              </div>
            </>
          )}
        </div>
      </div>

      {/* Static value输入框 */}
      {mapping.mappingType === 'static' && (
        <div className='border-t border-slate-100 bg-slate-50 px-4 py-3'>
          <p className='mb-2 text-xs font-semibold text-slate-700'>
            {t('ENTER A STATIC VALUE', '输入静态值')}
          </p>
          <input
            type='text'
            value={mapping.staticValue || ''}
            onChange={(e) => {
              onMappingUpdate({ staticValue: e.target.value });
            }}
            placeholder={t('Enter value...', '输入值...')}
            className='focus:border-brand focus:ring-brand/30 w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-sm outline-none focus:ring-2'
          />
        </div>
      )}
    </div>
  );
}
