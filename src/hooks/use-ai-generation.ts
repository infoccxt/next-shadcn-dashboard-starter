import { useState, useCallback, useEffect } from 'react';
import type { DataTable, AIGeneratedData } from '@/mocks/demo-data-connection';
import {
  batchGenerateSemantics,
  generateTableSemantics,
  applyAIGeneration,
  discardAIGeneration
} from '@/mocks/demo-data-connection-ai-api';
import { toast } from 'sonner';

export interface AIGenerationStats {
  total: number;
  generating: number;
  generated: number;
  applied: number;
  failed: number;
  skipped: number;
  batchProgress?: {
    current: number;
    total: number;
    currentTable: string;
  };
}

export function useAIGeneration(initialTables: DataTable[]) {
  const [tables, setTables] = useState<DataTable[]>(initialTables);
  const [isGenerating, setIsGenerating] = useState(false);
  const [stats, setStats] = useState<AIGenerationStats>({
    total: initialTables.length,
    generating: 0,
    generated: 0,
    applied: 0,
    failed: 0,
    skipped: 0
  });

  useEffect(() => {
    if (initialTables.length > 0 && tables.length === 0) {
      setTables(initialTables);
    }
  }, [initialTables, tables.length]);

  useEffect(() => {
    const total = tables.length;
    const generating = tables.filter((t) => t.aiStatus === 'generating').length;
    const generated = tables.filter((t) => t.aiStatus === 'generated').length;
    const applied = tables.filter((t) => t.aiStatus === 'applied').length;
    const failed = tables.filter((t) => t.aiStatus === 'failed').length;
    const skipped = tables.filter((t) => t.aiStatus === 'skipped').length;

    setStats((prev) => ({
      ...prev,
      total,
      generating,
      generated,
      applied,
      failed,
      skipped
    }));
  }, [tables]);

  const updateTableStatus = useCallback(
    (tableId: string, aiStatus: DataTable['aiStatus']) => {
      setTables((prev) =>
        prev.map((t) => (t.id === tableId ? { ...t, aiStatus } : t))
      );
    },
    []
  );

  const updateTableAIData = useCallback(
    (tableId: string, data: Partial<DataTable>) => {
      setTables((prev) =>
        prev.map((t) => (t.id === tableId ? { ...t, ...data } : t))
      );
    },
    []
  );

  const batchGenerate = useCallback(
    async (tableIds: string[], prompt?: string) => {
      setIsGenerating(true);

      setStats((prev) => ({
        ...prev,
        batchProgress: {
          current: 0,
          total: tableIds.length,
          currentTable: ''
        }
      }));

      tableIds.forEach((id) => updateTableStatus(id, 'generating'));

      const result = await batchGenerateSemantics(
        tableIds,
        prompt,
        (current, total, currentTableId) => {
          const currentTable =
            tables.find((t) => t.id === currentTableId)?.name || '';
          setStats((prev) => ({
            ...prev,
            batchProgress: {
              current,
              total,
              currentTable
            }
          }));
        }
      );

      result.success.forEach(({ tableId, data }) => {
        updateTableAIData(tableId, {
          aiStatus: 'generated',
          aiGeneratedData: data
        });
      });

      result.failed.forEach(({ tableId, reason }) => {
        updateTableAIData(tableId, {
          aiStatus: 'skipped',
          aiFailReason: reason
        });
      });

      setStats((prev) => ({
        ...prev,
        batchProgress: undefined
      }));

      setIsGenerating(false);

      toast.success(
        `批量生成完成！成功 ${result.success.length} 个，跳过 ${result.failed.length} 个`
      );

      return result;
    },
    [tables, updateTableStatus, updateTableAIData]
  );

  const singleGenerate = useCallback(
    async (tableId: string, prompt?: string) => {
      updateTableStatus(tableId, 'generating');

      try {
        const data = await generateTableSemantics(tableId, prompt);
        updateTableAIData(tableId, {
          aiStatus: 'generated',
          aiGeneratedData: data
        });
        return data;
      } catch (error) {
        updateTableAIData(tableId, {
          aiStatus: 'failed',
          aiFailReason: error instanceof Error ? error.message : '生成失败'
        });
        throw error;
      }
    },
    [updateTableStatus, updateTableAIData]
  );

  const applyGeneration = useCallback(
    (tableId: string) => {
      const table = tables.find((t) => t.id === tableId);
      if (!table || !table.aiGeneratedData) {
        toast.error('没有可应用的生成结果');
        return;
      }

      setTables((prev) =>
        applyAIGeneration(prev, tableId, table.aiGeneratedData!)
      );
      toast.success(
        `已应用 ${table.aiGeneratedData.basic.tableName} 的语义化信息`
      );
    },
    [tables]
  );

  const batchApply = useCallback(
    (tableIds: string[]) => {
      let applied = 0;
      tableIds.forEach((tableId) => {
        const table = tables.find((t) => t.id === tableId);
        if (table?.aiGeneratedData) {
          setTables((prev) =>
            applyAIGeneration(prev, tableId, table.aiGeneratedData!)
          );
          applied++;
        }
      });
      toast.success(`成功应用 ${applied} 个表的语义化信息`);
    },
    [tables]
  );

  const discardGeneration = useCallback((tableId: string) => {
    setTables((prev) => discardAIGeneration(prev, tableId));
    toast.info('已丢弃生成结果');
  }, []);

  return {
    tables,
    stats,
    isGenerating,
    batchGenerate,
    singleGenerate,
    applyGeneration,
    batchApply,
    discardGeneration,
    updateTableStatus,
    updateTableAIData
  };
}
