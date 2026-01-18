'use client';

export type CriteriaValueType =
  | 'string'
  | 'number'
  | 'boolean'
  | 'date'
  | 'string_list';

export type CriteriaLogicalOperator = 'all' | 'any' | 'none';

export type CriteriaConditionTemplate = 'current-user' | 'parameter';

export type CriteriaConditionOperator =
  | 'is'
  | 'is-not'
  | 'matches'
  | 'lt'
  | 'lte'
  | 'gt'
  | 'gte'
  | 'includes'
  | 'includes-any'
  | 'each-is'
  | 'each-is-not'
  | 'is-included-in'
  | 'is-empty'
  | 'is-not-empty';

export type CriteriaSpecificValue =
  | { kind: 'string'; value: string }
  | { kind: 'number'; value: number }
  | { kind: 'boolean'; value: boolean }
  | { kind: 'date'; value: string }
  | { kind: 'string_list'; value: string[] };

export type CriteriaRightValue =
  | { mode: 'specific'; value: CriteriaSpecificValue }
  | { mode: 'parameter'; parameterId: string }
  | { mode: 'none' };

export type CriteriaLeftValue =
  | { kind: 'current-user-id' }
  | { kind: 'current-user-group-ids' }
  | { kind: 'multipass-attribute'; attribute: string }
  | { kind: 'parameter'; parameterId: string };

export type CriteriaCondition = {
  id: string;
  type: 'condition';
  template: CriteriaConditionTemplate;
  left: CriteriaLeftValue;
  operator: CriteriaConditionOperator;
  right: CriteriaRightValue;
};

export type CriteriaGroup = {
  id: string;
  type: 'group';
  operator: CriteriaLogicalOperator;
  children: CriteriaExpr[];
};

export type CriteriaExpr = CriteriaCondition | CriteriaGroup;

export type SubmissionCriteriaConfig = {
  rootOperator: CriteriaLogicalOperator;
  children: CriteriaExpr[];
  failureMessage: string;
};

const storageKey = (actionId: string) =>
  `ontology-manager:action-type-submission-criteria:${actionId}`;

const defaultConfig: SubmissionCriteriaConfig = {
  rootOperator: 'all',
  children: [],
  failureMessage: 'Submission criteria not met'
};

const isRecord = (v: unknown): v is Record<string, unknown> =>
  Boolean(v) && typeof v === 'object';

const asString = (v: unknown): string | null =>
  typeof v === 'string' ? v : null;

const isLogicalOperator = (v: unknown): v is CriteriaLogicalOperator =>
  v === 'all' || v === 'any' || v === 'none';

const isTemplate = (v: unknown): v is CriteriaConditionTemplate =>
  v === 'current-user' || v === 'parameter';

const isOperator = (v: unknown): v is CriteriaConditionOperator =>
  v === 'is' ||
  v === 'is-not' ||
  v === 'matches' ||
  v === 'lt' ||
  v === 'lte' ||
  v === 'gt' ||
  v === 'gte' ||
  v === 'includes' ||
  v === 'includes-any' ||
  v === 'each-is' ||
  v === 'each-is-not' ||
  v === 'is-included-in' ||
  v === 'is-empty' ||
  v === 'is-not-empty';

function safeParseSpecificValue(raw: unknown): CriteriaSpecificValue {
  if (!isRecord(raw)) return { kind: 'string', value: '' };
  const kind = asString(raw.kind);
  if (kind === 'string')
    return {
      kind: 'string',
      value: typeof raw.value === 'string' ? raw.value : ''
    };
  if (kind === 'number')
    return {
      kind: 'number',
      value: typeof raw.value === 'number' ? raw.value : 0
    };
  if (kind === 'boolean')
    return {
      kind: 'boolean',
      value: typeof raw.value === 'boolean' ? raw.value : false
    };
  if (kind === 'date')
    return {
      kind: 'date',
      value: typeof raw.value === 'string' ? raw.value : ''
    };
  if (kind === 'string_list')
    return {
      kind: 'string_list',
      value: Array.isArray(raw.value)
        ? raw.value.filter((v): v is string => typeof v === 'string')
        : []
    };
  return { kind: 'string', value: '' };
}

function safeParseRight(raw: unknown): CriteriaRightValue {
  if (!isRecord(raw))
    return { mode: 'specific', value: { kind: 'string', value: '' } };
  const mode = asString(raw.mode);
  if (mode === 'none') return { mode: 'none' };
  if (mode === 'parameter') {
    const parameterId = asString(raw.parameterId) ?? '';
    return { mode: 'parameter', parameterId };
  }
  return { mode: 'specific', value: safeParseSpecificValue(raw.value) };
}

function safeParseLeft(raw: unknown): CriteriaLeftValue {
  if (!isRecord(raw)) return { kind: 'current-user-id' };
  const kind = asString(raw.kind);
  if (kind === 'current-user-id') return { kind: 'current-user-id' };
  if (kind === 'current-user-group-ids')
    return { kind: 'current-user-group-ids' };
  if (kind === 'multipass-attribute')
    return {
      kind: 'multipass-attribute',
      attribute: asString(raw.attribute) ?? ''
    };
  if (kind === 'parameter')
    return { kind: 'parameter', parameterId: asString(raw.parameterId) ?? '' };
  return { kind: 'current-user-id' };
}

function safeParseExpr(raw: unknown): CriteriaExpr | null {
  if (!isRecord(raw)) return null;
  const type = asString(raw.type);
  const id = asString(raw.id);
  if (!id) return null;

  if (type === 'group') {
    const operator = isLogicalOperator(raw.operator) ? raw.operator : 'all';
    const childrenRaw = Array.isArray(raw.children) ? raw.children : [];
    const children = childrenRaw
      .map(safeParseExpr)
      .filter((v): v is CriteriaExpr => Boolean(v));
    return { id, type: 'group', operator, children };
  }

  if (type === 'condition') {
    const template = isTemplate(raw.template) ? raw.template : 'current-user';
    const left = safeParseLeft(raw.left);
    const operator = isOperator(raw.operator) ? raw.operator : 'is';
    const right = safeParseRight(raw.right);
    return { id, type: 'condition', template, left, operator, right };
  }

  return null;
}

function safeParseConfig(raw: string | null): SubmissionCriteriaConfig {
  if (!raw) return defaultConfig;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return defaultConfig;

    const rootOperator = isLogicalOperator(parsed.rootOperator)
      ? parsed.rootOperator
      : 'all';
    const childrenRaw = Array.isArray(parsed.children) ? parsed.children : [];
    const children = childrenRaw
      .map(safeParseExpr)
      .filter((v): v is CriteriaExpr => Boolean(v));
    const failureMessage =
      asString(parsed.failureMessage) ?? defaultConfig.failureMessage;

    return { rootOperator, children, failureMessage };
  } catch {
    return defaultConfig;
  }
}

export const readActionTypeSubmissionCriteria = (
  actionId: string
): SubmissionCriteriaConfig => {
  if (typeof window === 'undefined') return defaultConfig;
  return safeParseConfig(localStorage.getItem(storageKey(actionId)));
};

export const writeActionTypeSubmissionCriteria = (
  actionId: string,
  config: SubmissionCriteriaConfig
) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(storageKey(actionId), JSON.stringify(config));
};
