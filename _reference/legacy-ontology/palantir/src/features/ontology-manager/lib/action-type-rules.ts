'use client';

import type { PropertyMapping } from '@/features/ontology-manager/ui/components/PropertyMappingRow';
import type { WizardProperty } from '@/features/ontology-manager/lib/types';
import { wizardObjectTypes } from '@/features/ontology-manager/lib/mock-data';

export type ActionTypeRule = {
  id: string;
  type: string;
  typeLabel: string;
  objectTypeId: string | null;
  propertyMappings: PropertyMapping[];
};

export type ActionTypeFormField = {
  id: string;
  label: string;
  propertyType: WizardProperty['type'];
  propertyId: string;
  objectTypeId: string;
  objectTypeName: string;
};

const rulesStorageKey = (actionId: string) =>
  `ontology-manager:action-type-rules:${actionId}`;

const safeParseRules = (raw: string | null): ActionTypeRule[] => {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ActionTypeRule[]) : [];
  } catch {
    return [];
  }
};

const toFieldId = (label: string, fallback: string) => {
  const slug = label
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return slug || fallback;
};

export const readActionTypeRules = (actionId: string): ActionTypeRule[] => {
  if (typeof window === 'undefined') return [];
  return safeParseRules(sessionStorage.getItem(rulesStorageKey(actionId)));
};

export const writeActionTypeRules = (
  actionId: string,
  rules: ActionTypeRule[]
) => {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem(rulesStorageKey(actionId), JSON.stringify(rules));
};

export const deriveFormFieldsFromRules = (
  rules: ActionTypeRule[]
): ActionTypeFormField[] => {
  const fields: ActionTypeFormField[] = [];
  const seen = new Set<string>();

  rules.forEach((rule) => {
    if (!rule.objectTypeId) return;
    const objectType = wizardObjectTypes.find(
      (o) => o.id === rule.objectTypeId
    );
    if (!objectType) return;

    rule.propertyMappings.forEach((mapping) => {
      if (mapping.mappingType !== 'parameter') return;
      const property = objectType.properties.find(
        (p) => p.id === mapping.propertyId
      );
      if (!property) return;

      const label = (mapping.parameterName || property.name).trim();
      const dedupeKey = label.toLowerCase() || property.id;
      if (seen.has(dedupeKey)) return;
      seen.add(dedupeKey);

      fields.push({
        id: toFieldId(label, `${objectType.id}-${property.id}`),
        label,
        propertyType: property.type,
        propertyId: property.id,
        objectTypeId: objectType.id,
        objectTypeName: objectType.name
      });
    });
  });

  return fields;
};
