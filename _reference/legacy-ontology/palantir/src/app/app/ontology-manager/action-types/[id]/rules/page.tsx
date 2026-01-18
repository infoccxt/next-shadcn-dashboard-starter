'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import {
  ChevronDownIcon,
  ChevronUpIcon,
  CodeBracketIcon,
  TrashIcon,
  PlusIcon,
  CubeIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';
import { useI18n } from '@/components/layout/LanguageProvider';
import {
  functionDetails,
  wizardObjectTypes
} from '@/features/ontology-manager/lib/mock-data';
import type { WizardProperty } from '@/features/ontology-manager/lib/types';
import {
  readActionTypeRules,
  writeActionTypeRules
} from '@/features/ontology-manager/lib/action-type-rules';
import {
  PropertyMappingRow,
  type PropertyMapping
} from '@/features/ontology-manager/ui/components/PropertyMappingRow';

const ruleMenu = [
  {
    title: '本体编辑',
    items: [
      { id: 'create-object', label: '创建对象' },
      { id: 'modify-object', label: '修改对象' },
      { id: 'delete-object', label: '删除对象' },
      { id: 'create-link', label: '创建链接' },
      { id: 'delete-link', label: '删除链接' },
      { id: 'run-function', label: '运行函数' }
    ]
  },
  {
    title: '外部请求',
    items: [{ id: 'webhook-callback', label: '回写 Webhook' }]
  },
  {
    title: '副作用',
    items: [
      { id: 'notification', label: '通知' },
      { id: 'webhook', label: 'Webhook' }
    ]
  }
] as const;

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
      <span className='text-[10px] font-semibold'>&quot;</span>
    </div>
  );
}

interface Rule {
  id: string;
  type: string;
  typeLabel: string;
  objectTypeId: string | null;
  propertyMappings: PropertyMapping[];
  collapsed: boolean;
  functionId?: string;
  functionVersion?: string;
  functionInputMappings?: Record<string, string>;
}

// 生成TypeScript代码的函数
function generateTypeScriptCode(rules: Rule[]): string {
  if (rules.length === 0) {
    return `import { Edits, OntologyEditFunction } from "@foundry/functions-api";
import { GenaIssue } from "@foundry/ontology-api";

export class MyFunctions {
  @Edits(GenaIssue)
  @OntologyEditFunction()
  async executeAction(genaIssue: GenaIssue): Promise<void> {
    // 请先添加规则
  }
}`;
  }

  // 获取所有需要的对象类型导入
  const objectTypeIds = new Set<string>();
  rules.forEach((rule) => {
    if (rule.objectTypeId) {
      objectTypeIds.add(rule.objectTypeId);
    }
  });

  const objectTypeNames = Array.from(objectTypeIds).map((id) => {
    const objType = wizardObjectTypes.find((t) => t.id === id);
    return objType?.name.replace(/\s+/g, '') || 'UnknownType';
  });

  // 生成导入语句
  const imports = `import { Edits, OntologyEditFunction } from "@foundry/functions-api";
import { ${objectTypeNames.join(', ')} } from "@foundry/ontology-api";`;

  // 生成参数列表
  const parameters: string[] = [];
  const firstRule = rules[0];
  const firstObjType = wizardObjectTypes.find(
    (t) => t.id === firstRule.objectTypeId
  );
  const firstObjTypeName =
    firstObjType?.name.replace(/\s+/g, '') || 'UnknownType';
  const firstObjParam =
    firstObjTypeName.charAt(0).toLowerCase() + firstObjTypeName.slice(1);

  parameters.push(`${firstObjParam}: ${firstObjTypeName}`);

  // 收集所有参数
  const paramSet = new Set<string>();
  rules.forEach((rule) => {
    rule.propertyMappings.forEach((mapping) => {
      if (mapping.mappingType === 'parameter' && mapping.parameterName) {
        paramSet.add(mapping.parameterName);
      }
    });
  });

  paramSet.forEach((param) => {
    parameters.push(
      `${param.replace(/\s+/g, '').charAt(0).toLowerCase() + param.replace(/\s+/g, '').slice(1)}: string`
    );
  });

  // 生成函数体
  const functionBody: string[] = [];

  rules.forEach((rule, index) => {
    if (index > 0) functionBody.push('');
    functionBody.push(`    // ${rule.typeLabel}`);

    const objType = wizardObjectTypes.find((t) => t.id === rule.objectTypeId);
    const objTypeName = objType?.name.replace(/\s+/g, '') || 'UnknownType';
    const objParam = objTypeName.charAt(0).toLowerCase() + objTypeName.slice(1);

    switch (rule.type) {
      case 'create-object':
        functionBody.push(
          `    const new${objTypeName} = new ${objTypeName}();`
        );
        rule.propertyMappings.forEach((mapping) => {
          const prop = objType?.properties.find(
            (p) => p.id === mapping.propertyId
          );
          if (prop) {
            functionBody.push(
              generatePropertyAssignment(
                `new${objTypeName}`,
                prop.name,
                mapping
              )
            );
          }
        });
        break;

      case 'modify-object':
        rule.propertyMappings.forEach((mapping) => {
          const prop = objType?.properties.find(
            (p) => p.id === mapping.propertyId
          );
          if (prop) {
            functionBody.push(
              generatePropertyAssignment(objParam, prop.name, mapping)
            );
          }
        });
        break;

      case 'delete-object':
        functionBody.push(`    await ${objParam}.delete();`);
        break;

      case 'create-link':
        functionBody.push(`    // 创建链接逻辑`);
        functionBody.push(`    // await ${objParam}.addLink(targetObject);`);
        break;

      case 'delete-link':
        functionBody.push(`    // 删除链接逻辑`);
        functionBody.push(`    // await ${objParam}.removeLink(targetObject);`);
        break;

      case 'run-function':
        functionBody.push(`    // 运行自定义函数`);
        functionBody.push(`    // await customFunction();`);
        break;
    }
  });

  return `${imports}

export class MyFunctions {
  @Edits(${firstObjTypeName})
  @OntologyEditFunction()
  async executeAction(${parameters.join(', ')}): Promise<void> {
${functionBody.join('\n')}
  }
}`;
}

function generatePropertyAssignment(
  objName: string,
  propName: string,
  mapping: PropertyMapping
): string {
  switch (mapping.mappingType) {
    case 'parameter':
      const paramName = mapping.parameterName?.replace(/\s+/g, '');
      const paramVar = paramName
        ? paramName.charAt(0).toLowerCase() + paramName.slice(1)
        : 'value';
      return `    ${objName}.${propName} = ${paramVar};`;

    case 'static':
      const staticVal = mapping.staticValue || '';
      return `    ${objName}.${propName} = "${staticVal}";`;

    case 'unique-id':
      return `    ${objName}.${propName} = generateUniqueId();`;

    case 'current-user':
      const attr = mapping.currentUserAttribute || 'id';
      return `    ${objName}.${propName} = currentUser.${attr};`;

    case 'object-property':
      const sourceProp = mapping.sourcePropertyId || 'property';
      return `    ${objName}.${propName} = sourceObject.${sourceProp};`;

    default:
      return `    ${objName}.${propName} = undefined;`;
  }
}

export default function ActionTypeRulesPage() {
  const { t } = useI18n();
  const params = useParams();
  const actionId =
    typeof params.id === 'string' ? params.id : (params.id?.[0] ?? 'unknown');
  const [ruleMenuOpen, setRuleMenuOpen] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);
  const [rules, setRules] = useState<Rule[]>(() => {
    const storedRules = readActionTypeRules(actionId);
    if (storedRules.length > 0) {
      return storedRules.map((rule) => ({
        ...rule,
        collapsed: (rule as Rule).collapsed ?? false
      }));
    }
    return [
      {
        id: 'rule-1',
        type: 'modify-object',
        typeLabel: '修改对象',
        objectTypeId: wizardObjectTypes[0]?.id || null,
        propertyMappings: [
          { propertyId: 'id', mappingType: 'unique-id' },
          {
            propertyId: 'stationEntranceId',
            mappingType: 'parameter',
            parameterName: 'Station Entrance Id'
          },
          {
            propertyId: 'description',
            mappingType: 'parameter',
            parameterName: 'Description'
          },
          {
            propertyId: 'priority',
            mappingType: 'parameter',
            parameterName: 'Priority'
          },
          {
            propertyId: 'comments',
            mappingType: 'parameter',
            parameterName: 'Comments'
          },
          {
            propertyId: 'submittedAt',
            mappingType: 'static',
            staticValue: 'Current Time'
          },
          {
            propertyId: 'submittedBy',
            mappingType: 'current-user',
            currentUserAttribute: 'name'
          }
        ],
        collapsed: false
      }
    ];
  });

  const [activeMappingMenu, setActiveMappingMenu] = useState<{
    propertyId: string;
    level: 'type' | 'parameter' | 'property' | 'current-user';
  } | null>(null);
  const [objectTypeOpen, setObjectTypeOpen] = useState<string | null>(null);
  const [objectTypeSearch, setObjectTypeSearch] = useState('');
  const [mappingPropertyOpen, setMappingPropertyOpen] = useState<string | null>(
    null
  );
  const [mappingPropertySearch, setMappingPropertySearch] = useState('');

  const buildFunctionInputMappings = (
    inputs: { name: string }[],
    objectTypeId: string | null,
    previous?: Record<string, string>
  ) => {
    const mappings: Record<string, string> = {};
    inputs.forEach((input) => {
      mappings[input.name] = previous?.[input.name] ?? objectTypeId ?? '';
    });
    return mappings;
  };

  useEffect(() => {
    writeActionTypeRules(actionId, rules);
  }, [actionId, rules]);

  const handleAddRule = (ruleTypeId: string, ruleTypeLabel: string) => {
    const defaultObjectTypeId = wizardObjectTypes[0]?.id || null;
    const defaultFunction = functionDetails[0];
    const newRule: Rule = {
      id: `rule-${Date.now()}`,
      type: ruleTypeId,
      typeLabel: ruleTypeLabel,
      objectTypeId: defaultObjectTypeId,
      propertyMappings: [],
      collapsed: false,
      functionId:
        ruleTypeId === 'run-function' ? defaultFunction?.id : undefined,
      functionVersion:
        ruleTypeId === 'run-function'
          ? defaultFunction?.latestVersion
          : undefined,
      functionInputMappings:
        ruleTypeId === 'run-function'
          ? buildFunctionInputMappings(
              defaultFunction?.inputs ?? [],
              defaultObjectTypeId,
              undefined
            )
          : undefined
    };
    setRules([...rules, newRule]);
    setRuleMenuOpen(false);
  };

  const handleDeleteRule = (ruleId: string) => {
    setRules(rules.filter((r) => r.id !== ruleId));
  };

  const handleToggleRuleCollapse = (ruleId: string) => {
    setRules(
      rules.map((r) =>
        r.id === ruleId ? { ...r, collapsed: !r.collapsed } : r
      )
    );
  };

  const handleCopyCode = async () => {
    const code = generateTypeScriptCode(rules);
    try {
      await navigator.clipboard.writeText(code);
      setCodeCopied(true);
      setTimeout(() => setCodeCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const handleUpdateObjectType = (ruleId: string, objectTypeId: string) => {
    setRules(
      rules.map((r) => {
        if (r.id === ruleId) {
          if (r.type === 'run-function') {
            const selectedFunction = functionDetails.find(
              (fn) => fn.id === r.functionId
            );
            const nextMappings = buildFunctionInputMappings(
              selectedFunction?.inputs ?? [],
              objectTypeId,
              r.functionInputMappings
            );
            return { ...r, objectTypeId, functionInputMappings: nextMappings };
          }
          return { ...r, objectTypeId, propertyMappings: [] };
        }
        return r;
      })
    );
    setObjectTypeOpen(null);
  };

  const handleDeletePropertyMapping = (ruleId: string, propertyId: string) => {
    setRules(
      rules.map((r) => {
        if (r.id === ruleId) {
          return {
            ...r,
            propertyMappings: r.propertyMappings.filter(
              (m) => m.propertyId !== propertyId
            )
          };
        }
        return r;
      })
    );
  };

  const handleUpdatePropertyMapping = (
    ruleId: string,
    propertyId: string,
    updates: Partial<PropertyMapping>
  ) => {
    setRules(
      rules.map((r) => {
        if (r.id === ruleId) {
          return {
            ...r,
            propertyMappings: r.propertyMappings.map((m) =>
              m.propertyId === propertyId ? { ...m, ...updates } : m
            )
          };
        }
        return r;
      })
    );
  };

  const handleUpdateFunction = (ruleId: string, functionId: string) => {
    setRules((prev) =>
      prev.map((rule) => {
        if (rule.id !== ruleId) return rule;
        const selectedFunction = functionDetails.find(
          (fn) => fn.id === functionId
        );
        const nextVersion =
          selectedFunction?.latestVersion ?? selectedFunction?.versions?.[0];
        const nextMappings = buildFunctionInputMappings(
          selectedFunction?.inputs ?? [],
          rule.objectTypeId,
          rule.functionInputMappings
        );
        return {
          ...rule,
          functionId,
          functionVersion: nextVersion,
          functionInputMappings: nextMappings
        };
      })
    );
  };

  const handleUpdateFunctionVersion = (ruleId: string, version: string) => {
    setRules((prev) =>
      prev.map((rule) =>
        rule.id === ruleId ? { ...rule, functionVersion: version } : rule
      )
    );
  };

  const handleUpdateFunctionInput = (
    ruleId: string,
    inputName: string,
    objectTypeId: string
  ) => {
    setRules((prev) =>
      prev.map((rule) => {
        if (rule.id !== ruleId) return rule;
        return {
          ...rule,
          functionInputMappings: {
            ...(rule.functionInputMappings ?? {}),
            [inputName]: objectTypeId
          }
        };
      })
    );
  };

  return (
    <div className='space-y-4'>
      <div className='rounded-lg border border-slate-200 bg-white shadow-sm'>
        <div className='flex items-center justify-between border-b border-slate-200 px-4 py-3'>
          <div className='text-sm font-semibold text-slate-900'>Rules</div>
          {rules.length === 0 && (
            <div className='text-xs text-amber-700'>No rules</div>
          )}
        </div>

        <div className='p-4'>
          {/* Add Rule Button */}
          <div className='relative'>
            <button
              type='button'
              onClick={() => setRuleMenuOpen((v) => !v)}
              className='bg-brand flex w-full items-center justify-center gap-2 rounded px-4 py-2 text-sm font-medium text-white hover:bg-blue-600'
            >
              + 添加新规则
              <ChevronDownIcon className='h-4 w-4' />
            </button>

            {ruleMenuOpen && (
              <>
                <div
                  className='fixed inset-0 z-40'
                  onClick={() => setRuleMenuOpen(false)}
                />
                <div className='absolute top-full left-1/2 z-50 mt-2 w-72 -translate-x-1/2 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl'>
                  <div className='max-h-80 overflow-auto p-2'>
                    {ruleMenu.map((section) => (
                      <div key={section.title} className='py-1'>
                        <p className='px-2 py-1 text-[11px] font-semibold tracking-wide text-slate-400 uppercase'>
                          {section.title}
                        </p>
                        {section.items.map((item) => (
                          <button
                            key={item.id}
                            type='button'
                            onClick={() => handleAddRule(item.id, item.label)}
                            className='flex w-full items-center justify-between rounded px-2 py-2 text-left text-sm text-slate-800 hover:bg-slate-50'
                          >
                            <span>{item.label}</span>
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Rules List */}
          <div className='mt-4 space-y-3 overflow-visible'>
            {rules.map((rule) => {
              const selectedObjectType = wizardObjectTypes.find(
                (o) => o.id === rule.objectTypeId
              );
              const filteredObjectTypes = wizardObjectTypes.filter((o) =>
                o.name
                  .toLowerCase()
                  .includes(objectTypeSearch.toLowerCase().trim())
              );
              const propertyOptions = selectedObjectType?.properties ?? [];
              const filteredPropertyOptions = propertyOptions.filter((p) =>
                p.name
                  .toLowerCase()
                  .includes(mappingPropertySearch.toLowerCase().trim())
              );
              const isRunFunction = rule.type === 'run-function';
              const selectedFunction =
                functionDetails.find((fn) => fn.id === rule.functionId) ??
                functionDetails[0];
              const functionVersionOptions = selectedFunction?.versions ?? [];
              const functionVersion =
                rule.functionVersion ??
                selectedFunction?.latestVersion ??
                functionVersionOptions[0] ??
                '';
              const functionInputMappings = buildFunctionInputMappings(
                selectedFunction?.inputs ?? [],
                rule.objectTypeId,
                rule.functionInputMappings
              );

              return (
                <div
                  key={rule.id}
                  className='overflow-visible rounded-lg border border-slate-200 bg-white'
                >
                  <div className='flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3'>
                    <div className='flex items-center gap-2'>
                      <button
                        type='button'
                        onClick={() => handleToggleRuleCollapse(rule.id)}
                        className='rounded p-1 text-slate-600 transition-colors hover:bg-slate-200'
                      >
                        {rule.collapsed ? (
                          <ChevronDownIcon className='h-4 w-4' />
                        ) : (
                          <ChevronUpIcon className='h-4 w-4' />
                        )}
                      </button>
                      <div className='flex items-center gap-1.5 text-sm'>
                        {isRunFunction ? (
                          <>
                            <span className='rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700'>
                              fx
                            </span>
                            <span className='font-semibold text-slate-900'>
                              {rule.typeLabel}
                            </span>
                            <span className='text-xs text-slate-500'>
                              {selectedFunction?.name ??
                                t('Select function', '选择函数')}
                              {selectedObjectType?.name
                                ? ` · ${selectedObjectType.name}`
                                : ''}
                            </span>
                          </>
                        ) : (
                          <>
                            <span className='font-semibold text-slate-900'>
                              {rule.typeLabel}
                            </span>
                            <span className='text-slate-500'>
                              <CubeIcon className='mr-1 inline h-4 w-4' />
                            </span>
                            <button
                              type='button'
                              onClick={() =>
                                setObjectTypeOpen(
                                  objectTypeOpen === rule.id ? null : rule.id
                                )
                              }
                              className='inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-900 hover:bg-slate-50'
                            >
                              <span>
                                {selectedObjectType?.name ||
                                  t('Choose object type', '选择对象类型')}
                              </span>
                              <ChevronDownIcon className='h-3 w-3' />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                    <button
                      type='button'
                      onClick={() => handleDeleteRule(rule.id)}
                      className='rounded p-1 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600'
                      aria-label='删除规则'
                    >
                      <TrashIcon className='h-4 w-4' />
                    </button>

                    {/* Object Type选择器 */}
                    {objectTypeOpen === rule.id && (
                      <>
                        <div
                          className='fixed inset-0 z-[102]'
                          onClick={() => setObjectTypeOpen(null)}
                        />
                        <div className='absolute top-full left-0 z-[103] mt-2 w-[640px] max-w-[calc(100vw-3rem)] overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl'>
                          <div className='border-b border-slate-200 px-3 py-2'>
                            <div className='relative'>
                              <MagnifyingGlassIcon className='absolute top-1/2 left-2 h-4 w-4 -translate-y-1/2 text-slate-400' />
                              <input
                                value={objectTypeSearch}
                                onChange={(e) =>
                                  setObjectTypeSearch(e.target.value)
                                }
                                placeholder={t('Search...', '搜索...')}
                                className='focus:border-brand focus:ring-brand/30 w-full rounded border border-slate-300 bg-white py-1.5 pr-2 pl-8 text-sm outline-none focus:ring-2'
                              />
                            </div>
                          </div>
                          <div className='max-h-80 overflow-auto p-2'>
                            {filteredObjectTypes.map((o) => (
                              <button
                                key={o.id}
                                type='button'
                                onClick={() =>
                                  handleUpdateObjectType(rule.id, o.id)
                                }
                                className={`flex w-full items-center gap-3 rounded px-3 py-2 text-left text-sm ${
                                  rule.objectTypeId === o.id
                                    ? 'bg-blue-50 text-slate-900'
                                    : 'text-slate-800 hover:bg-slate-50'
                                }`}
                              >
                                <div className='flex h-8 w-8 items-center justify-center rounded bg-slate-100'>
                                  <CubeIcon className='h-5 w-5 text-slate-600' />
                                </div>
                                <div className='flex-1'>
                                  <p className='font-medium'>{o.name}</p>
                                  <p className='text-xs text-slate-500'>
                                    {o.objectCountLabel}
                                  </p>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {!rule.collapsed && isRunFunction && (
                    <div className='space-y-4 overflow-visible bg-white px-4 py-4'>
                      <div className='rounded-lg border border-slate-200 bg-slate-50 px-4 py-3'>
                        <div className='flex items-start justify-between gap-3'>
                          <div>
                            <p className='text-sm font-semibold text-slate-900'>
                              {selectedFunction?.name ??
                                t('Select function', '选择函数')}
                            </p>
                            <p className='mt-1 text-xs text-slate-500'>
                              {selectedFunction?.repository ??
                                t('Code repository', '代码仓库')}
                            </p>
                          </div>
                        </div>
                        <div className='mt-4 grid items-end gap-3 sm:grid-cols-[1fr_auto_1fr]'>
                          <div>
                            <label className='text-[11px] font-semibold text-slate-500 uppercase'>
                              {t('Function', '函数')}
                            </label>
                            <select
                              value={selectedFunction?.id ?? ''}
                              onChange={(e) =>
                                handleUpdateFunction(rule.id, e.target.value)
                              }
                              className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:ring-2 focus:outline-none'
                            >
                              {functionDetails.map((fn) => (
                                <option key={fn.id} value={fn.id}>
                                  {fn.name}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className='pb-2 text-xs font-semibold text-slate-400'>
                            on
                          </div>
                          <div>
                            <label className='text-[11px] font-semibold text-slate-500 uppercase'>
                              {t('Object type', '对象类型')}
                            </label>
                            <select
                              value={rule.objectTypeId ?? ''}
                              onChange={(e) =>
                                handleUpdateObjectType(rule.id, e.target.value)
                              }
                              className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:ring-2 focus:outline-none'
                            >
                              <option value=''>
                                {t('Choose object type', '选择对象类型')}
                              </option>
                              {wizardObjectTypes.map((obj) => (
                                <option key={obj.id} value={obj.id}>
                                  {obj.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>

                      <div className='grid gap-3 sm:grid-cols-2'>
                        <div>
                          <label className='text-[11px] font-semibold text-slate-500 uppercase'>
                            {t('Version', '版本')}
                          </label>
                          <select
                            value={functionVersion}
                            onChange={(e) =>
                              handleUpdateFunctionVersion(
                                rule.id,
                                e.target.value
                              )
                            }
                            className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:ring-2 focus:outline-none'
                          >
                            {functionVersionOptions.map((version) => (
                              <option key={version} value={version}>
                                {version}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className='flex items-end gap-2 text-xs text-slate-500'>
                          <span className='rounded-full border border-slate-200 px-2 py-1'>
                            Auto upgrade
                          </span>
                          <span>{t('Compatible versions', '兼容版本')}</span>
                        </div>
                      </div>

                      <div className='space-y-2'>
                        <div className='text-xs font-semibold text-slate-500 uppercase'>
                          {t('Required inputs', '必填输入')}
                        </div>
                        <div className='space-y-2'>
                          {selectedFunction?.inputs?.map((input) => (
                            <div
                              key={input.name}
                              className='flex items-center justify-between gap-3 rounded border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700'
                            >
                              <div className='flex items-center gap-2'>
                                <div className='flex h-7 w-7 items-center justify-center rounded bg-slate-100'>
                                  <CubeIcon className='h-4 w-4 text-slate-600' />
                                </div>
                                <div>
                                  <p className='text-sm font-medium text-slate-900'>
                                    {input.name}
                                  </p>
                                  <p className='text-[11px] text-slate-500'>
                                    {input.type}
                                  </p>
                                </div>
                              </div>
                              <div className='flex items-center gap-2 text-slate-400'>
                                <span className='text-lg'>→</span>
                                <select
                                  value={
                                    functionInputMappings[input.name] ?? ''
                                  }
                                  onChange={(e) =>
                                    handleUpdateFunctionInput(
                                      rule.id,
                                      input.name,
                                      e.target.value
                                    )
                                  }
                                  className='focus:border-brand focus:ring-brand/30 rounded border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-900 focus:ring-2 focus:outline-none'
                                >
                                  <option value=''>
                                    {t('Choose object type', '选择对象类型')}
                                  </option>
                                  {wizardObjectTypes.map((obj) => (
                                    <option key={obj.id} value={obj.id}>
                                      {obj.name}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>
                          ))}
                          {selectedFunction?.inputs?.length === 0 && (
                            <div className='rounded border border-dashed border-slate-200 px-3 py-4 text-center text-xs text-slate-400'>
                              {t('No inputs required', '暂无必填输入')}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {!rule.collapsed && !isRunFunction && selectedObjectType && (
                    <div className='overflow-visible bg-white px-4 py-4'>
                      {/* Property and Map to Headers */}
                      <div className='grid grid-cols-[1fr_1fr] gap-4 px-4 py-2 text-[11px] font-semibold text-slate-500 uppercase'>
                        <div>{t('Property', '属性')}</div>
                        <div>{t('Map to', '映射到')}</div>
                      </div>

                      {/* Property Mappings */}
                      {rule.propertyMappings.length > 0 ? (
                        <div className='space-y-0 overflow-visible rounded border border-slate-200'>
                          {rule.propertyMappings.map((mapping) => {
                            const property = propertyOptions.find(
                              (p) => p.id === mapping.propertyId
                            );
                            if (!property) return null;

                            return (
                              <PropertyMappingRow
                                key={mapping.propertyId}
                                mapping={mapping}
                                property={property}
                                objectTypeName={selectedObjectType.name}
                                propertyOptions={propertyOptions}
                                activeMenu={activeMappingMenu}
                                onMenuChange={setActiveMappingMenu}
                                onMappingUpdate={(updates) =>
                                  handleUpdatePropertyMapping(
                                    rule.id,
                                    mapping.propertyId,
                                    updates
                                  )
                                }
                                onRemove={() =>
                                  handleDeletePropertyMapping(
                                    rule.id,
                                    mapping.propertyId
                                  )
                                }
                                t={t}
                              />
                            );
                          })}
                        </div>
                      ) : (
                        <div className='py-6 text-center'>
                          <p className='text-sm text-slate-500'>
                            {t('No property mappings', '暂无属性映射')}
                          </p>
                          <p className='mt-1 text-xs text-slate-400'>
                            {t('Click below to add', '点击下方按钮添加')}
                          </p>
                        </div>
                      )}

                      {/* Add Property Button */}
                      <div className='relative mt-4'>
                        <button
                          type='button'
                          onClick={() =>
                            setMappingPropertyOpen(
                              mappingPropertyOpen === rule.id ? null : rule.id
                            )
                          }
                          className='inline-flex items-center gap-2 rounded border border-blue-300 bg-white px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-50'
                        >
                          <PlusIcon className='h-4 w-4' />
                          {t('Add property', '添加属性')}
                          <ChevronDownIcon className='h-4 w-4' />
                        </button>

                        {mappingPropertyOpen === rule.id && (
                          <>
                            <div
                              className='fixed inset-0 z-[102]'
                              onClick={() => setMappingPropertyOpen(null)}
                            />
                            <div className='absolute top-full left-0 z-[103] mt-2 w-72 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl'>
                              <div className='border-b border-slate-200 px-3 py-2'>
                                <input
                                  value={mappingPropertySearch}
                                  onChange={(e) =>
                                    setMappingPropertySearch(e.target.value)
                                  }
                                  placeholder={t('Search...', '搜索...')}
                                  className='focus:border-brand focus:ring-brand/30 w-full rounded border border-slate-300 px-2 py-1.5 text-sm outline-none focus:ring-2'
                                />
                              </div>
                              <div className='max-h-64 overflow-auto p-2'>
                                {filteredPropertyOptions.map((p) => (
                                  <button
                                    key={p.id}
                                    type='button'
                                    onClick={() => {
                                      setRules((prev) =>
                                        prev.map((r) => {
                                          if (r.id === rule.id) {
                                            if (
                                              r.propertyMappings.some(
                                                (m) => m.propertyId === p.id
                                              )
                                            )
                                              return r;
                                            return {
                                              ...r,
                                              propertyMappings: [
                                                ...r.propertyMappings,
                                                {
                                                  propertyId: p.id,
                                                  mappingType:
                                                    'parameter' as const,
                                                  parameterName: p.name
                                                }
                                              ]
                                            };
                                          }
                                          return r;
                                        })
                                      );
                                      setMappingPropertyOpen(null);
                                      setMappingPropertySearch('');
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
                                      setRules((prev) =>
                                        prev.map((r) => {
                                          if (r.id === rule.id) {
                                            return {
                                              ...r,
                                              propertyMappings:
                                                propertyOptions.map((p) => ({
                                                  propertyId: p.id,
                                                  mappingType:
                                                    'parameter' as const,
                                                  parameterName: p.name
                                                }))
                                            };
                                          }
                                          return r;
                                        })
                                      );
                                      setMappingPropertyOpen(null);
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
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* TypeScript Code Section */}
      <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <CodeBracketIcon className='h-4 w-4 text-slate-500' />
            <p className='text-sm font-semibold text-slate-900'>
              转换为 TypeScript 函数代码{' '}
              <span className='ml-2 rounded bg-amber-50 px-2 py-0.5 text-[11px] text-amber-700'>
                实验性
              </span>
            </p>
          </div>
          <button
            onClick={handleCopyCode}
            className={`flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors ${
              codeCopied
                ? 'bg-green-50 text-green-700'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {codeCopied ? (
              <>
                <svg
                  className='h-3.5 w-3.5'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M5 13l4 4L19 7'
                  />
                </svg>
                已复制
              </>
            ) : (
              <>
                <svg
                  className='h-3.5 w-3.5'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z'
                  />
                </svg>
                复制代码
              </>
            )}
          </button>
        </div>
        <p className='mt-1 text-xs text-slate-600'>
          如果您想将此操作类型转换为 TypeScript 函数，以下代码可作为起点。
        </p>
        <pre className='mt-3 overflow-auto rounded border border-slate-200 bg-slate-50 p-3 text-[11px] text-slate-700'>
          {generateTypeScriptCode(rules)}
        </pre>
      </div>
    </div>
  );
}
