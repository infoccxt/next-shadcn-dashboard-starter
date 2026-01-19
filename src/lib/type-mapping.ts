import type { Attribute } from '@/features/ontology/types';

export function mapSQLTypeToAttributeType(
  sqlType: string
): Attribute['dataType'] {
  const normalized = sqlType.toUpperCase().split('(')[0].trim();

  const mapping: Record<string, Attribute['dataType']> = {
    VARCHAR: 'String',
    CHAR: 'String',
    TEXT: 'String',
    LONGTEXT: 'String',
    MEDIUMTEXT: 'String',
    TINYTEXT: 'String',
    ENUM: 'String',
    SET: 'String',

    INT: 'Integer',
    INTEGER: 'Integer',
    BIGINT: 'Integer',
    SMALLINT: 'Integer',
    TINYINT: 'Integer',
    MEDIUMINT: 'Integer',

    DECIMAL: 'Double',
    NUMERIC: 'Double',
    FLOAT: 'Double',
    DOUBLE: 'Double',
    REAL: 'Double',

    BOOLEAN: 'Boolean',
    BOOL: 'Boolean',

    DATE: 'Date',
    DATETIME: 'Timestamp',
    TIMESTAMP: 'Timestamp',
    TIME: 'Timestamp',
    YEAR: 'Integer',

    JSON: 'String',
    JSONB: 'String',

    BLOB: 'String',
    BINARY: 'String',
    VARBINARY: 'String'
  };

  return mapping[normalized] || 'String';
}

export function toSmallCamelCase(str: string): string {
  return str
    .split(/[_\s-]+/)
    .filter(Boolean)
    .map((word, index) => {
      const lower = word.toLowerCase();
      if (index === 0) {
        return lower;
      }
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join('');
}
