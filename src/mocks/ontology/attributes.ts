import type { Attribute } from '@/features/ontology/types';

export const mockAttributes: Attribute[] = Array.from({ length: 12 }).map(
  (_, idx) => ({
    id: `attr-${idx + 1}`,
    name: `字段 ${String(idx + 1).padStart(2, '0')}`,
    apiName: `field_${idx + 1}`,
    dataType:
      idx % 4 === 0
        ? 'String'
        : idx % 4 === 1
          ? 'Integer'
          : idx % 4 === 2
            ? 'Double'
            : 'Boolean',
    required: idx % 3 !== 0,
    description: idx % 5 === 0 ? '这是一个演示文案' : undefined,
    status: idx % 7 === 0 ? 'Experimental' : 'Active',
    isPrimaryKey: idx === 0,
    isTitle: idx === 1
  })
);
