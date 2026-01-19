import type { AIGeneratedData, DataTable } from './demo-data-connection';
import {
  toSmallCamelCase,
  mapSQLTypeToAttributeType
} from '@/lib/type-mapping';
import {
  extendedMockTables,
  getExtendedTableDetail
} from './demo-data-connection-extended';

export async function generateTableSemantics(
  tableId: string,
  prompt?: string
): Promise<AIGeneratedData> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const result = getExtendedTableDetail(tableId);
  if ('error' in result) throw new Error(result.error);
  if (!result.item) throw new Error('Table not found');

  const table = result.item;

  const basicTableName = table.name
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (l) => l.toUpperCase());

  return {
    basic: {
      tableName: `${basicTableName}表`,
      englishName: toSmallCamelCase(table.name),
      description: table.description || `${basicTableName}表的详细描述`
    },
    fields: table.fields.map((field) => ({
      fieldName: field.name,
      type: field.type,
      chineseName: field.aiChineseName || `${field.name}字段`,
      englishId: field.aiEnglishId || toSmallCamelCase(field.name),
      description: field.aiDescription || `${field.name}的详细描述`,
      isPrimaryKey: field.isPrimaryKey || false,
      dataType: mapSQLTypeToAttributeType(field.type),
      attributeType: mapSQLTypeToAttributeType(field.type)
    })),
    generatedAt: new Date().toISOString(),
    prompt
  };
}

export async function batchGenerateSemantics(
  tableIds: string[],
  prompt?: string,
  onProgress?: (current: number, total: number, currentTableId: string) => void
): Promise<{
  success: Array<{ tableId: string; data: AIGeneratedData }>;
  failed: Array<{ tableId: string; reason: string }>;
}> {
  const success: Array<{ tableId: string; data: AIGeneratedData }> = [];
  const failed: Array<{ tableId: string; reason: string }> = [];

  for (let i = 0; i < tableIds.length; i++) {
    const tableId = tableIds[i];

    if (onProgress) {
      onProgress(i + 1, tableIds.length, tableId);
    }

    try {
      if (Math.random() < 0.97) {
        const data = await generateTableSemantics(tableId, prompt);
        success.push({ tableId, data });
      } else {
        throw new Error('字段数超过限制或检测异常');
      }
    } catch (error) {
      failed.push({
        tableId,
        reason: error instanceof Error ? error.message : '生成失败'
      });
    }
  }

  return { success, failed };
}

export function applyAIGeneration(
  tables: DataTable[],
  tableId: string,
  data: AIGeneratedData
): DataTable[] {
  return tables.map((table) => {
    if (table.id === tableId) {
      return {
        ...table,
        aiStatus: 'applied' as const,
        aiGeneratedData: data
      };
    }
    return table;
  });
}

export function discardAIGeneration(
  tables: DataTable[],
  tableId: string
): DataTable[] {
  return tables.map((table) => {
    if (table.id === tableId) {
      return {
        ...table,
        aiStatus: 'none' as const,
        aiGeneratedData: undefined
      };
    }
    return table;
  });
}
