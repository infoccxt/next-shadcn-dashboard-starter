import type { Attribute } from '@/features/ontology/types';
import { generatePropertyRID, generateUUID } from './_shared';

export const mockAttributes: Attribute[] = Array.from({ length: 12 }).map(
  (_, idx) => {
    const apiName = `field_${idx + 1}`;
    return {
      id: apiName,
      rid: generatePropertyRID(apiName),
      uuid: generateUUID(),
      name: `字段 ${String(idx + 1).padStart(2, '0')}`,
      apiName,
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
    };
  }
);
