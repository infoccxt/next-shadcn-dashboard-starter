'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import {
  Bars3Icon,
  ChevronDownIcon,
  ChevronUpIcon,
  EyeIcon,
  LinkIcon,
  PlusIcon,
  TrashIcon
} from '@heroicons/react/24/outline';
import {
  readActionTypeRules,
  type ActionTypeRule,
  type ActionTypeFormField
} from '@/features/ontology-manager/lib/action-type-rules';
import { wizardObjectTypes } from '@/features/ontology-manager/lib/mock-data';

type Form2QuestionType =
  | 'text'
  | 'number'
  | 'date'
  | 'single'
  | 'multiple'
  | 'boolean';
type Form2ActionMode =
  | 'create-object'
  | 'edit-object'
  | 'delete-object'
  | 'run-function';

type Form2Option = {
  id: string;
  label: string;
};

type Form2QuestionConfig = {
  id: string;
  sourceFieldId: string;
  questionType: Form2QuestionType;
  label?: string;
  description?: string;
  required?: boolean;
  hidden?: boolean;
  options?: Form2Option[];
};

type Form2Settings = {
  limitSubmissions: boolean;
  requireLogin: boolean;
  allowEditSubmission: boolean;
};

type Form2Config = {
  actionModes: Form2ActionMode[];
  questions: Form2QuestionConfig[];
  settings: Form2Settings;
};

const defaultSettings: Form2Settings = {
  limitSubmissions: false,
  requireLogin: false,
  allowEditSubmission: false
};

const storageKey = (actionId: string) =>
  `ontology-manager:action-type-form2:${actionId}`;

type Form2QuestionConfigStored = {
  id: string;
  sourceFieldId?: string;
  questionType?: Form2QuestionType;
  label?: string;
  description?: string;
  required?: boolean;
  hidden?: boolean;
  options?: Form2Option[];
};

type Form2ConfigStored = {
  actionModes?: Form2ActionMode[];
  questions: Form2QuestionConfigStored[];
  settings: Form2Settings;
};

const questionTypeLabel = (type: Form2QuestionType) => {
  switch (type) {
    case 'text':
      return '文本';
    case 'number':
      return '数字';
    case 'date':
      return '日期';
    case 'single':
      return '单选';
    case 'multiple':
      return '多选';
    case 'boolean':
      return '复选框';
    default:
      return '文本';
  }
};

const isQuestionType = (value: unknown): value is Form2QuestionType => {
  return (
    value === 'text' ||
    value === 'number' ||
    value === 'date' ||
    value === 'single' ||
    value === 'multiple' ||
    value === 'boolean'
  );
};

const ACTION_MODE_OPTIONS: { id: Form2ActionMode; label: string }[] = [
  { id: 'create-object', label: '创建对象' },
  { id: 'edit-object', label: '编辑对象' },
  { id: 'delete-object', label: '删除对象' },
  { id: 'run-function', label: '使用函数' }
];

const isActionMode = (value: unknown): value is Form2ActionMode => {
  return (
    value === 'create-object' ||
    value === 'edit-object' ||
    value === 'delete-object' ||
    value === 'run-function'
  );
};

const defaultActionModesForActionId = (actionId: string): Form2ActionMode[] => {
  if (actionId === 'gena-modify-issue-priority') return ['edit-object'];
  return [];
};

const defaultQuestionTypeForField = (
  field: ActionTypeFormField
): Form2QuestionType => {
  switch (field.propertyType) {
    case 'Number':
      return 'number';
    case 'Date':
      return 'date';
    case 'Boolean':
      return 'boolean';
    default:
      return 'text';
  }
};

const defaultOptions = (): Form2Option[] => [
  { id: '1', label: '选项 1' },
  { id: '2', label: '选项 2' },
  { id: '3', label: '选项 3' }
];

const ensureOptionsForType = (
  questionType: Form2QuestionType,
  options: Form2Option[] | undefined
): Form2Option[] | undefined => {
  if (questionType !== 'single' && questionType !== 'multiple')
    return undefined;
  if (options === undefined) return defaultOptions();
  const valid = Array.isArray(options)
    ? options.filter(
        (o) => o && typeof o.id === 'string' && typeof o.label === 'string'
      )
    : [];
  return valid;
};

const questionIdForFieldId = (fieldId: string) => `q:${fieldId}`;

const fieldIdForProperty = (objectTypeId: string, propertyId: string) =>
  `${objectTypeId}:${propertyId}`;

const deriveFormFieldsFromObjectTypes = (
  rules: ActionTypeRule[],
  actionId: string
): ActionTypeFormField[] => {
  const objectTypeIds = Array.from(
    new Set(
      rules
        .map((rule) => rule.objectTypeId)
        .filter((id): id is string => Boolean(id))
    )
  );
  let resolvedIds = objectTypeIds;
  if (resolvedIds.length === 0) {
    const fallbackId = actionId.startsWith('gena-')
      ? 'gena-issue'
      : wizardObjectTypes[0]?.id;
    resolvedIds = fallbackId ? [fallbackId] : [];
  }

  return resolvedIds.flatMap((objectTypeId) => {
    const objectType = wizardObjectTypes.find((o) => o.id === objectTypeId);
    if (!objectType) return [];
    return objectType.properties.map((property) => ({
      id: fieldIdForProperty(objectType.id, property.id),
      label: property.name,
      propertyType: property.type,
      propertyId: property.id,
      objectTypeId: objectType.id,
      objectTypeName: objectType.name
    }));
  });
};

function safeParseConfig(raw: string | null): Form2ConfigStored | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const record = parsed as {
      questions?: unknown;
      settings?: unknown;
      actionModes?: unknown;
    };

    const questionsRaw = record.questions;
    if (!Array.isArray(questionsRaw)) return null;

    const settingsRaw = record.settings;
    const settings =
      settingsRaw && typeof settingsRaw === 'object'
        ? (settingsRaw as Partial<Form2Settings>)
        : undefined;

    const questions: Form2QuestionConfigStored[] = questionsRaw
      .filter(
        (q): q is Record<string, unknown> => Boolean(q) && typeof q === 'object'
      )
      .filter(
        (q): q is Record<string, unknown> & { id: string } =>
          typeof q.id === 'string'
      )
      .map((q) => {
        const optionsRaw = q.options;
        const parsedOptions: Form2Option[] | undefined = Array.isArray(
          optionsRaw
        )
          ? optionsRaw
              .filter(
                (o): o is Record<string, unknown> =>
                  Boolean(o) && typeof o === 'object'
              )
              .filter(
                (o): o is { id: string; label: string } =>
                  typeof o.id === 'string' && typeof o.label === 'string'
              )
              .map((o) => ({ id: o.id, label: o.label }))
          : undefined;

        const qt = isQuestionType(q.questionType) ? q.questionType : undefined;

        return {
          id: q.id,
          sourceFieldId:
            typeof q.sourceFieldId === 'string' ? q.sourceFieldId : undefined,
          questionType: qt,
          label: typeof q.label === 'string' ? q.label : undefined,
          description:
            typeof q.description === 'string' ? q.description : undefined,
          required: typeof q.required === 'boolean' ? q.required : undefined,
          hidden: typeof q.hidden === 'boolean' ? q.hidden : undefined,
          options: parsedOptions
        } satisfies Form2QuestionConfigStored;
      });

    const actionModesRaw = Array.isArray(record.actionModes)
      ? record.actionModes
      : [];
    const parsedActionModes = actionModesRaw.filter(isActionMode);
    const actionModes: Form2ActionMode[] = parsedActionModes.includes(
      'run-function'
    )
      ? ['run-function']
      : parsedActionModes;

    return {
      actionModes,
      questions,
      settings: {
        limitSubmissions:
          typeof settings?.limitSubmissions === 'boolean'
            ? settings.limitSubmissions
            : defaultSettings.limitSubmissions,
        requireLogin:
          typeof settings?.requireLogin === 'boolean'
            ? settings.requireLogin
            : defaultSettings.requireLogin,
        allowEditSubmission:
          typeof settings?.allowEditSubmission === 'boolean'
            ? settings.allowEditSubmission
            : defaultSettings.allowEditSubmission
      }
    };
  } catch {
    return null;
  }
}

function Toggle({
  on,
  onChange
}: {
  on: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type='button'
      aria-pressed={on}
      onClick={() => onChange(!on)}
      className={`focus-visible:ring-brand/40 relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none ${
        on ? 'bg-brand' : 'bg-slate-200'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
          on ? 'translate-x-4' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

function titleFromId(id: string) {
  return id
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (m) => m.toUpperCase())
    .trim();
}

export default function ActionTypeForm2Page() {
  const params = useParams();
  const actionId =
    typeof params.id === 'string' ? params.id : (params.id?.[0] ?? 'unknown');

  const [activeView, setActiveView] = useState<'edit' | 'fill' | 'share'>(
    'edit'
  );
  const [fields, setFields] = useState<ActionTypeFormField[]>([]);
  const [config, setConfig] = useState<Form2Config>({
    actionModes: [],
    questions: [],
    settings: defaultSettings
  });
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(null);

  useEffect(() => {
    const rules = readActionTypeRules(actionId);
    const derived = deriveFormFieldsFromObjectTypes(rules, actionId);
    setFields(derived);

    const derivedFieldById = new Map(derived.map((f) => [f.id, f] as const));
    const derivedFieldIdSet = new Set(derived.map((f) => f.id));

    const stored = safeParseConfig(
      typeof window === 'undefined'
        ? null
        : sessionStorage.getItem(storageKey(actionId))
    );
    const storedActionModes =
      stored && stored.actionModes && stored.actionModes.length > 0
        ? stored.actionModes
        : defaultActionModesForActionId(actionId);

    if (stored) {
      const usedSources = new Set<string>();
      const questions: Form2QuestionConfig[] = [];

      stored.questions.forEach((q) => {
        const sourceFieldId =
          typeof q.sourceFieldId === 'string' &&
          derivedFieldIdSet.has(q.sourceFieldId)
            ? q.sourceFieldId
            : derivedFieldIdSet.has(q.id)
              ? q.id
              : null;
        if (!sourceFieldId) return;
        if (usedSources.has(sourceFieldId)) return;
        usedSources.add(sourceFieldId);

        const field = derivedFieldById.get(sourceFieldId);
        if (!field) return;

        const questionId =
          typeof q.sourceFieldId === 'string'
            ? q.id
            : questionIdForFieldId(sourceFieldId);
        const questionType =
          q.questionType ?? defaultQuestionTypeForField(field);

        questions.push({
          id: questionId,
          sourceFieldId,
          questionType,
          label: q.label,
          description: q.description,
          required: typeof q.required === 'boolean' ? q.required : true,
          hidden: typeof q.hidden === 'boolean' ? q.hidden : false,
          options: ensureOptionsForType(questionType, q.options)
        });
      });

      const nextConfig: Form2Config = {
        actionModes: storedActionModes,
        questions,
        settings: stored.settings
      };
      setConfig(nextConfig);
      setActiveQuestionId(nextConfig.questions[0]?.id ?? null);
      return;
    }

    const shouldSeed = storedActionModes.includes('edit-object');
    const seedField = shouldSeed ? derived[0] : undefined;
    const initialQuestions: Form2QuestionConfig[] = seedField
      ? [
          {
            id: questionIdForFieldId(seedField.id),
            sourceFieldId: seedField.id,
            questionType: defaultQuestionTypeForField(seedField),
            required: true,
            hidden: false,
            options: ensureOptionsForType(
              defaultQuestionTypeForField(seedField),
              undefined
            )
          }
        ]
      : [];
    const nextConfig: Form2Config = {
      actionModes: storedActionModes,
      questions: initialQuestions,
      settings: defaultSettings
    };
    setConfig(nextConfig);
    setActiveQuestionId(nextConfig.questions[0]?.id ?? null);
  }, [actionId]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    sessionStorage.setItem(storageKey(actionId), JSON.stringify(config));
  }, [actionId, config]);

  const fieldById = useMemo(() => {
    const map = new Map<string, ActionTypeFormField>();
    fields.forEach((f) => map.set(f.id, f));
    return map;
  }, [fields]);

  const selectedQuestions = useMemo(() => {
    return config.questions.filter((q) => fieldById.has(q.sourceFieldId));
  }, [config.questions, fieldById]);

  const hasFunctionMode = config.actionModes.includes('run-function');
  const hasNonFunctionMode = config.actionModes.some(
    (mode) => mode !== 'run-function'
  );
  const showPropertySelection = config.actionModes.includes('edit-object');
  const displayQuestions = showPropertySelection ? selectedQuestions : [];

  const usedSourceFieldIds = useMemo(() => {
    return new Set(selectedQuestions.map((q) => q.sourceFieldId));
  }, [selectedQuestions]);

  const availableFields = useMemo(() => {
    return fields.filter((f) => !usedSourceFieldIds.has(f.id));
  }, [fields, usedSourceFieldIds]);

  const activeQuestion = activeQuestionId
    ? selectedQuestions.find((q) => q.id === activeQuestionId)
    : undefined;
  const activeField = activeQuestion
    ? fieldById.get(activeQuestion.sourceFieldId)
    : undefined;

  const toggleActionMode = (mode: Form2ActionMode) => {
    let nextActiveId: string | null = null;
    const shouldClearActive =
      mode === 'run-function' && !config.actionModes.includes('run-function');

    setConfig((prev) => {
      const hasMode = prev.actionModes.includes(mode);
      let nextModes: Form2ActionMode[] = [];

      if (mode === 'run-function') {
        nextModes = hasMode ? [] : ['run-function'];
      } else {
        const withoutFunction = prev.actionModes.filter(
          (m) => m !== 'run-function'
        );
        nextModes = hasMode
          ? withoutFunction.filter((m) => m !== mode)
          : [...withoutFunction, mode];
      }

      let nextQuestions = prev.questions;
      if (
        mode === 'edit-object' &&
        !hasMode &&
        nextModes.includes('edit-object')
      ) {
        const existingSources = new Set(
          prev.questions.map((q) => q.sourceFieldId)
        );
        const seedField = fields.find((f) => !existingSources.has(f.id));
        if (seedField) {
          const questionType = defaultQuestionTypeForField(seedField);
          const newQuestion: Form2QuestionConfig = {
            id: questionIdForFieldId(seedField.id),
            sourceFieldId: seedField.id,
            questionType,
            required: true,
            hidden: false,
            options: ensureOptionsForType(questionType, undefined)
          };
          nextQuestions = [...prev.questions, newQuestion];
          nextActiveId = newQuestion.id;
        }
      }

      return { ...prev, actionModes: nextModes, questions: nextQuestions };
    });

    if (nextActiveId) setActiveQuestionId(nextActiveId);
    if (shouldClearActive) setActiveQuestionId(null);
  };

  const addOne = (
    fieldId: string,
    questionTypeOverride?: Form2QuestionType
  ) => {
    const field = fieldById.get(fieldId);
    if (!field) return;
    const questionType =
      questionTypeOverride ?? defaultQuestionTypeForField(field);
    const question: Form2QuestionConfig = {
      id: questionIdForFieldId(fieldId),
      sourceFieldId: fieldId,
      questionType,
      required: true,
      hidden: false,
      options: ensureOptionsForType(questionType, undefined)
    };

    setConfig((prev) => {
      if (prev.questions.some((q) => q.sourceFieldId === fieldId)) return prev;
      return { ...prev, questions: [...prev.questions, question] };
    });
    setActiveQuestionId(question.id);
  };

  const removeOne = (questionId: string) => {
    setConfig((prev) => ({
      ...prev,
      questions: prev.questions.filter((q) => q.id !== questionId)
    }));
    setActiveQuestionId((prev) => (prev === questionId ? null : prev));
  };

  const move = (questionId: string, dir: -1 | 1) => {
    setConfig((prev) => {
      const idx = prev.questions.findIndex((q) => q.id === questionId);
      if (idx < 0) return prev;
      const nextIdx = idx + dir;
      if (nextIdx < 0 || nextIdx >= prev.questions.length) return prev;
      const next = [...prev.questions];
      const tmp = next[idx];
      next[idx] = next[nextIdx];
      next[nextIdx] = tmp;
      return { ...prev, questions: next };
    });
  };

  const updateActive = (patch: Partial<Form2QuestionConfig>) => {
    if (!activeQuestionId) return;
    setConfig((prev) => ({
      ...prev,
      questions: prev.questions.map((q) => {
        if (q.id !== activeQuestionId) return q;
        const nextQuestionType = patch.questionType ?? q.questionType;
        const nextOptions = patch.options ?? q.options;
        return {
          ...q,
          ...patch,
          questionType: nextQuestionType,
          options: ensureOptionsForType(nextQuestionType, nextOptions)
        };
      })
    }));
  };

  const updateActiveSourceFieldId = (nextSourceFieldId: string) => {
    if (!activeQuestionId) return;
    setConfig((prev) => {
      const conflict = prev.questions.some(
        (q) =>
          q.sourceFieldId === nextSourceFieldId && q.id !== activeQuestionId
      );
      if (conflict) return prev;
      return {
        ...prev,
        questions: prev.questions.map((q) =>
          q.id === activeQuestionId
            ? { ...q, sourceFieldId: nextSourceFieldId }
            : q
        )
      };
    });
  };

  const getInputType = (questionType: Form2QuestionType) => {
    switch (questionType) {
      case 'number':
        return 'number';
      case 'date':
        return 'datetime-local';
      default:
        return 'text';
    }
  };

  const visibleQuestions = displayQuestions.filter((q) => !q.hidden);
  const formTitle = titleFromId(actionId);

  return (
    <div className='space-y-4'>
      <div className='rounded-lg border border-slate-200 bg-white shadow-sm'>
        <div className='flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3'>
          <div className='flex items-center gap-2'>
            <p className='text-sm font-semibold text-slate-900'>表单2</p>
            <span className='rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600'>
              参考飞书多维表格
            </span>
          </div>
          <div className='flex items-center gap-2'>
            <button
              onClick={() => setActiveView('edit')}
              className={`rounded px-3 py-1.5 text-xs font-medium ${
                activeView === 'edit'
                  ? 'bg-brand text-white'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              编辑表单
            </button>
            <button
              onClick={() => setActiveView('fill')}
              className={`rounded px-3 py-1.5 text-xs font-medium ${
                activeView === 'fill'
                  ? 'bg-brand text-white'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              填写表单
            </button>
            <button
              onClick={() => setActiveView('share')}
              className={`rounded px-3 py-1.5 text-xs font-medium ${
                activeView === 'share'
                  ? 'bg-brand text-white'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              分享表单
            </button>
          </div>
        </div>

        {activeView === 'edit' && (
          <div className='grid gap-0 lg:grid-cols-[280px_minmax(0,_1fr)_360px]'>
            {/* Left: available */}
            <aside className='border-r border-slate-200 bg-slate-50/40'>
              <div className='border-b border-slate-200 px-4 py-3'>
                <p className='text-xs font-semibold text-slate-700'>
                  执行动作方式
                </p>
                <p className='mt-1 text-[11px] text-slate-500'>
                  创建/编辑/删除可多选，函数互斥
                </p>
              </div>
              <div className='px-4 py-3'>
                <div className='space-y-1'>
                  {ACTION_MODE_OPTIONS.map((option) => {
                    const selected = config.actionModes.includes(option.id);
                    const disabled =
                      option.id === 'run-function'
                        ? hasNonFunctionMode
                        : hasFunctionMode;
                    return (
                      <button
                        key={option.id}
                        onClick={() => toggleActionMode(option.id)}
                        disabled={disabled}
                        className={`flex w-full items-center rounded-md border px-3 py-2 text-left text-xs font-medium transition-colors ${
                          selected
                            ? 'border-brand bg-brand/5 text-slate-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        } ${disabled ? 'cursor-not-allowed opacity-40 hover:bg-white' : ''}`}
                      >
                        <span className='truncate'>{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className='border-t border-slate-200 px-4 py-4'>
                <div className='flex items-center justify-between'>
                  <p className='text-xs font-semibold text-slate-700'>
                    选择对象类型属性
                  </p>
                </div>
                <p className='mt-1 text-[11px] text-slate-500'>
                  选择属性后，在右侧设置入参形式
                </p>

                {showPropertySelection ? (
                  <div className='mt-3 space-y-1'>
                    {availableFields.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => addOne(f.id)}
                        className='flex w-full items-center rounded-md border border-slate-200 bg-white px-3 py-2 text-left text-xs text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50'
                      >
                        <span className='truncate font-medium text-slate-900'>
                          {f.label}
                        </span>
                      </button>
                    ))}

                    {fields.length === 0 && (
                      <div className='rounded border border-dashed border-slate-200 bg-white px-3 py-6 text-center text-xs text-slate-500'>
                        暂无对象类型属性
                      </div>
                    )}

                    {fields.length > 0 && availableFields.length === 0 && (
                      <div className='rounded border border-dashed border-slate-200 bg-white px-3 py-6 text-center text-xs text-slate-500'>
                        已全部添加到表单
                      </div>
                    )}
                  </div>
                ) : (
                  <div className='mt-3 rounded border border-dashed border-slate-200 bg-white px-3 py-6 text-center text-xs text-slate-500'>
                    请选择编辑对象
                  </div>
                )}
              </div>
            </aside>

            {/* Middle: builder */}
            <main className='bg-white'>
              <div className='border-b border-slate-200 px-5 py-4'>
                <p className='text-xs font-semibold text-slate-700'>编辑表单</p>
                <p className='mt-1 text-[11px] text-slate-500'>
                  选择题目、排序，并在右侧配置属性
                </p>
              </div>

              <div className='px-5 py-5'>
                <div className='mx-auto max-w-[560px]'>
                  <div className='rounded-lg border border-slate-200 bg-white shadow-sm'>
                    <div className='border-b border-slate-200 px-4 py-4'>
                      <p className='text-base font-semibold text-slate-900'>
                        {formTitle}
                      </p>
                      <p className='mt-1 text-[12px] text-slate-400'>
                        请输入表单描述
                      </p>
                    </div>

                    <div className='p-4'>
                      <div className='space-y-2'>
                        {displayQuestions.map((q, idx) => {
                          const field = fieldById.get(q.sourceFieldId);
                          if (!field) return null;

                          const label = (q.label?.trim() || field.label).trim();
                          const isActive = q.id === activeQuestionId;
                          return (
                            <div
                              key={q.id}
                              className={`rounded-md border px-3 py-2 transition-colors ${
                                isActive
                                  ? 'border-brand bg-brand/5'
                                  : 'border-slate-200 bg-white hover:border-slate-300'
                              }`}
                            >
                              <div className='flex items-start justify-between gap-3'>
                                <button
                                  onClick={() => setActiveQuestionId(q.id)}
                                  className='flex min-w-0 flex-1 items-start gap-2 text-left'
                                >
                                  <Bars3Icon className='mt-0.5 h-4 w-4 flex-shrink-0 text-slate-300' />
                                  <div className='min-w-0'>
                                    <p className='truncate text-sm font-medium text-slate-900'>
                                      {label}
                                      {q.required !== false && (
                                        <span className='ml-1 text-red-600'>
                                          *
                                        </span>
                                      )}
                                      {q.hidden && (
                                        <span className='ml-2 text-[11px] text-slate-400'>
                                          (隐藏)
                                        </span>
                                      )}
                                    </p>
                                    <p className='mt-0.5 truncate text-[11px] text-slate-500'>
                                      {questionTypeLabel(q.questionType)} ·{' '}
                                      {field.objectTypeName}
                                    </p>
                                  </div>
                                </button>

                                <div className='flex items-center gap-1'>
                                  <button
                                    onClick={() => move(q.id, -1)}
                                    className='rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                                    aria-label='上移'
                                    disabled={idx === 0}
                                  >
                                    <ChevronUpIcon className='h-4 w-4' />
                                  </button>
                                  <button
                                    onClick={() => move(q.id, 1)}
                                    className='rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                                    aria-label='下移'
                                    disabled={
                                      idx === displayQuestions.length - 1
                                    }
                                  >
                                    <ChevronDownIcon className='h-4 w-4' />
                                  </button>
                                  <button
                                    onClick={() => removeOne(q.id)}
                                    className='rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600'
                                    aria-label='移除'
                                  >
                                    <TrashIcon className='h-4 w-4' />
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}

                        {displayQuestions.length === 0 && (
                          <div className='rounded border border-dashed border-slate-200 px-3 py-10 text-center'>
                            <p className='text-sm text-slate-500'>暂无题目</p>
                            <p className='mt-1 text-xs text-slate-400'>
                              选择编辑对象后，从左侧添加属性
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </main>

            {/* Right: settings */}
            <aside className='border-l border-slate-200 bg-slate-50/40'>
              <div className='border-b border-slate-200 px-4 py-3'>
                <p className='text-xs font-semibold text-slate-700'>题目设置</p>
                <p className='mt-1 text-[11px] text-slate-500'>
                  选择中间题目进行配置
                </p>
              </div>

              <div className='space-y-4 px-4 py-4'>
                <div className='rounded-lg border border-slate-200 bg-white shadow-sm'>
                  <div className='border-b border-slate-200 px-4 py-3'>
                    <p className='text-sm font-semibold text-slate-900'>
                      填写者回答区
                    </p>
                  </div>

                  <div className='space-y-3 p-4'>
                    {showPropertySelection && activeQuestion && activeField ? (
                      <>
                        <div>
                          <label className='text-xs font-medium text-slate-700'>
                            来源字段
                          </label>
                          <select
                            value={activeQuestion.sourceFieldId}
                            onChange={(e) =>
                              updateActiveSourceFieldId(e.target.value)
                            }
                            className='focus:border-brand focus:ring-brand/20 mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2'
                          >
                            {fields.map((f) => {
                              const disabled =
                                usedSourceFieldIds.has(f.id) &&
                                f.id !== activeQuestion.sourceFieldId;
                              return (
                                <option
                                  key={f.id}
                                  value={f.id}
                                  disabled={disabled}
                                >
                                  {f.label} · {f.propertyType}
                                </option>
                              );
                            })}
                          </select>
                        </div>

                        <div>
                          <label className='text-xs font-medium text-slate-700'>
                            字段类型
                          </label>
                          <select
                            value={activeQuestion.questionType}
                            onChange={(e) => {
                              const v = e.target.value;
                              if (isQuestionType(v))
                                updateActive({ questionType: v });
                            }}
                            className='focus:border-brand focus:ring-brand/20 mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2'
                          >
                            {(
                              [
                                'text',
                                'number',
                                'single',
                                'multiple',
                                'date',
                                'boolean'
                              ] as Form2QuestionType[]
                            ).map((t) => (
                              <option key={t} value={t}>
                                {questionTypeLabel(t)}
                              </option>
                            ))}
                          </select>
                        </div>

                        {(activeQuestion.questionType === 'single' ||
                          activeQuestion.questionType === 'multiple') && (
                          <div className='rounded-md border border-slate-200 bg-slate-50 p-3'>
                            <div className='flex items-center justify-between'>
                              <p className='text-xs font-semibold text-slate-700'>
                                选项
                              </p>
                              <button
                                onClick={() =>
                                  updateActive({
                                    options: [
                                      ...(activeQuestion.options ?? []),
                                      { id: Date.now().toString(), label: '' }
                                    ]
                                  })
                                }
                                className='inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 text-[11px] text-slate-700 hover:bg-slate-50'
                              >
                                <PlusIcon className='h-3.5 w-3.5' />
                                添加
                              </button>
                            </div>

                            <div className='mt-2 space-y-2'>
                              {(activeQuestion.options ?? []).map((opt) => (
                                <div
                                  key={opt.id}
                                  className='flex items-center gap-2'
                                >
                                  <input
                                    value={opt.label}
                                    onChange={(e) =>
                                      updateActive({
                                        options: (
                                          activeQuestion.options ?? []
                                        ).map((o) =>
                                          o.id === opt.id
                                            ? { ...o, label: e.target.value }
                                            : o
                                        )
                                      })
                                    }
                                    placeholder='选项内容'
                                    className='focus:border-brand focus:ring-brand/20 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2'
                                  />
                                  <button
                                    onClick={() =>
                                      updateActive({
                                        options: (
                                          activeQuestion.options ?? []
                                        ).filter((o) => o.id !== opt.id)
                                      })
                                    }
                                    className='rounded p-2 text-slate-400 hover:bg-red-50 hover:text-red-600'
                                    aria-label='删除选项'
                                  >
                                    <TrashIcon className='h-4 w-4' />
                                  </button>
                                </div>
                              ))}
                              {(activeQuestion.options ?? []).length === 0 && (
                                <div className='rounded border border-dashed border-slate-200 bg-white px-3 py-4 text-center text-xs text-slate-500'>
                                  暂无选项，请添加
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        <div>
                          <label className='text-xs font-medium text-slate-700'>
                            标题
                          </label>
                          <input
                            value={activeQuestion.label ?? ''}
                            onChange={(e) =>
                              updateActive({ label: e.target.value })
                            }
                            placeholder={activeField.label}
                            className='focus:border-brand focus:ring-brand/20 mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2'
                          />
                        </div>

                        <div>
                          <label className='text-xs font-medium text-slate-700'>
                            描述
                          </label>
                          <textarea
                            value={activeQuestion.description ?? ''}
                            onChange={(e) =>
                              updateActive({ description: e.target.value })
                            }
                            placeholder='请输入描述'
                            rows={3}
                            className='focus:border-brand focus:ring-brand/20 mt-1 w-full resize-none rounded border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2'
                          />
                        </div>

                        <div className='flex items-center justify-between'>
                          <div>
                            <p className='text-sm font-medium text-slate-900'>
                              必填
                            </p>
                            <p className='mt-0.5 text-[11px] text-slate-500'>
                              提交时校验
                            </p>
                          </div>
                          <Toggle
                            on={activeQuestion.required !== false}
                            onChange={(v) => updateActive({ required: v })}
                          />
                        </div>

                        <div className='flex items-center justify-between'>
                          <div>
                            <p className='text-sm font-medium text-slate-900'>
                              隐藏
                            </p>
                            <p className='mt-0.5 text-[11px] text-slate-500'>
                              从表单中隐藏该题目
                            </p>
                          </div>
                          <Toggle
                            on={Boolean(activeQuestion.hidden)}
                            onChange={(v) => updateActive({ hidden: v })}
                          />
                        </div>
                      </>
                    ) : showPropertySelection ? (
                      <div className='rounded border border-dashed border-slate-200 px-3 py-8 text-center'>
                        <p className='text-sm text-slate-500'>未选择题目</p>
                        <p className='mt-1 text-xs text-slate-400'>
                          点击中间题目开始配置
                        </p>
                      </div>
                    ) : (
                      <div className='rounded border border-dashed border-slate-200 px-3 py-8 text-center'>
                        <p className='text-sm text-slate-500'>未选择编辑对象</p>
                        <p className='mt-1 text-xs text-slate-400'>
                          选择编辑对象后配置字段
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className='rounded-lg border border-slate-200 bg-white shadow-sm'>
                  <div className='border-b border-slate-200 px-4 py-3'>
                    <p className='text-sm font-semibold text-slate-900'>
                      填写设置
                    </p>
                  </div>
                  <div className='divide-y divide-slate-200'>
                    <div className='flex items-center justify-between px-4 py-3'>
                      <p className='text-sm text-slate-700'>
                        限制每位用户提交次数
                      </p>
                      <Toggle
                        on={config.settings.limitSubmissions}
                        onChange={(v) =>
                          setConfig((prev) => ({
                            ...prev,
                            settings: { ...prev.settings, limitSubmissions: v }
                          }))
                        }
                      />
                    </div>
                    <div className='flex items-center justify-between px-4 py-3'>
                      <p className='text-sm text-slate-700'>填写需登录验证</p>
                      <Toggle
                        on={config.settings.requireLogin}
                        onChange={(v) =>
                          setConfig((prev) => ({
                            ...prev,
                            settings: { ...prev.settings, requireLogin: v }
                          }))
                        }
                      />
                    </div>
                    <div className='flex items-center justify-between px-4 py-3'>
                      <p className='text-sm text-slate-700'>
                        允许用户修改提交记录
                      </p>
                      <Toggle
                        on={config.settings.allowEditSubmission}
                        onChange={(v) =>
                          setConfig((prev) => ({
                            ...prev,
                            settings: {
                              ...prev.settings,
                              allowEditSubmission: v
                            }
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className='flex items-center justify-end gap-2'>
                  <button
                    onClick={() => setActiveView('fill')}
                    className='inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50'
                  >
                    <EyeIcon className='h-4 w-4' />
                    预览填写
                  </button>
                </div>
              </div>
            </aside>
          </div>
        )}

        {activeView === 'fill' && (
          <div className='bg-slate-50 px-6 py-8'>
            <div className='mx-auto max-w-[560px] rounded-lg border border-slate-200 bg-white shadow-sm'>
              <div className='border-b border-slate-200 px-5 py-5'>
                <p className='text-lg font-semibold text-slate-900'>
                  {formTitle}
                </p>
                <p className='mt-1 text-sm text-slate-500'>
                  填写预览（不提交）
                </p>
              </div>
              <div className='space-y-4 px-5 py-5'>
                {visibleQuestions.length === 0 ? (
                  <div className='rounded border border-dashed border-slate-200 px-3 py-10 text-center'>
                    <p className='text-sm text-slate-500'>暂无题目</p>
                    <button
                      onClick={() => setActiveView('edit')}
                      className='bg-brand mt-3 rounded px-3 py-2 text-xs font-medium text-white hover:bg-blue-600'
                    >
                      返回编辑表单
                    </button>
                  </div>
                ) : (
                  visibleQuestions.map((q) => {
                    const field = fieldById.get(q.sourceFieldId);
                    if (!field) return null;
                    const label = (q.label?.trim() || field.label).trim();
                    const placeholder =
                      q.questionType === 'single' ||
                      q.questionType === 'multiple'
                        ? '选择...'
                        : '';
                    return (
                      <div key={q.id}>
                        <label className='text-xs font-semibold text-slate-700'>
                          {label}
                          {q.required !== false && (
                            <span className='ml-1 text-red-600'>*</span>
                          )}
                        </label>
                        {q.description && (
                          <p className='mt-0.5 text-[11px] text-slate-500'>
                            {q.description}
                          </p>
                        )}
                        {q.questionType === 'boolean' ? (
                          <label className='mt-2 flex items-center gap-2 text-sm text-slate-700'>
                            <input
                              type='checkbox'
                              className='h-4 w-4 rounded border-slate-300'
                            />
                            勾选
                          </label>
                        ) : q.questionType === 'single' ? (
                          <div className='mt-2 flex items-center justify-between rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-500'>
                            {placeholder}
                            <ChevronDownIcon className='h-4 w-4' />
                          </div>
                        ) : q.questionType === 'multiple' ? (
                          <div className='mt-2 flex items-center justify-between rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-500'>
                            选择多个...
                            <ChevronDownIcon className='h-4 w-4' />
                          </div>
                        ) : (
                          <input
                            type={getInputType(q.questionType)}
                            className='mt-2 w-full rounded border border-slate-300 px-3 py-2 text-sm'
                            placeholder={placeholder}
                          />
                        )}
                      </div>
                    );
                  })
                )}

                <div className='flex items-center justify-end gap-2 pt-2'>
                  <button
                    onClick={() => setActiveView('edit')}
                    className='rounded border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50'
                  >
                    返回编辑
                  </button>
                  <button
                    type='button'
                    className='rounded bg-green-600 px-3 py-2 text-xs font-medium text-white hover:bg-green-700'
                    disabled
                    title='仅预览'
                  >
                    提交
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeView === 'share' && (
          <div className='bg-slate-50 px-6 py-8'>
            <div className='mx-auto max-w-[720px] rounded-lg border border-slate-200 bg-white shadow-sm'>
              <div className='border-b border-slate-200 px-5 py-5'>
                <p className='text-lg font-semibold text-slate-900'>分享表单</p>
                <p className='mt-1 text-sm text-slate-500'>
                  当前为前端原型：链接仅用于演示
                </p>
              </div>

              <div className='space-y-3 px-5 py-5'>
                <div className='rounded-md border border-slate-200 bg-slate-50 px-4 py-3'>
                  <p className='text-xs font-semibold text-slate-600'>
                    表单链接
                  </p>
                  <div className='mt-2 flex items-center gap-2'>
                    <div className='flex min-w-0 flex-1 items-center gap-2 rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700'>
                      <LinkIcon className='h-4 w-4 text-slate-400' />
                      <span className='truncate'>
                        /app/ontology-manager/action-types/{actionId}/form2
                      </span>
                    </div>
                    <button className='rounded border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50'>
                      复制
                    </button>
                  </div>
                </div>

                <div className='flex justify-end'>
                  <button
                    onClick={() => setActiveView('edit')}
                    className='rounded border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50'
                  >
                    返回编辑
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
