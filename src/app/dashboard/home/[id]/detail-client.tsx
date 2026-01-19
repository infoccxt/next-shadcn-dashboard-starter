'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Virtuoso } from 'react-virtuoso';
import {
  ChevronLeft,
  Search,
  Sparkles,
  RefreshCw,
  Database
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';

import {
  type DataSource,
  type DataTable,
  type TableDetail,
  getDataSourceTables,
  getTableDetail
} from '@/mocks/demo-data-connection';
import { useAIGeneration } from '@/hooks/use-ai-generation';
import { useUnsavedChanges } from '@/hooks/use-unsaved-changes';
import { cn } from '@/lib/utils';
import { AIStatusCard } from './_components/AIStatusCard';
import { TableListStatusFilter } from './_components/TableListStatusFilter';
import TableListItemWithAI from './_components/TableListItemWithAI';
import { AIGenerationPreview } from './_components/AIGenerationPreview';
import { BatchReviewDrawer } from './_components/BatchReviewDrawer';
import { SaveButton } from '@/components/shared/SaveButton';

interface DataSourceDetailClientProps {
  dataSource: DataSource;
}

export default function DataSourceDetailClient({
  dataSource
}: DataSourceDetailClientProps) {
  const router = useRouter();

  const [initialTables, setInitialTables] = React.useState<DataTable[]>([]);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedTableId, setSelectedTableId] = React.useState<string | null>(
    null
  );
  const [selectedTableIds, setSelectedTableIds] = React.useState<Set<string>>(
    new Set()
  );
  const [currentTableDetail, setCurrentTableDetail] =
    React.useState<TableDetail | null>(null);
  const [isLoadingDetail, setIsLoadingDetail] = React.useState(false);

  const [showBatchPrompt, setShowBatchPrompt] = React.useState(false);
  const [batchPromptValue, setBatchPromptValue] = React.useState('');
  const [showBasicPrompt, setShowBasicPrompt] = React.useState(false);
  const [basicPromptValue, setBasicPromptValue] = React.useState('');
  const [showFieldsPrompt, setShowFieldsPrompt] = React.useState(false);
  const [fieldsPromptValue, setFieldsPromptValue] = React.useState('');
  const [aiStatusMinimized, setAiStatusMinimized] = React.useState(false);
  const [statusFilter, setStatusFilter] = React.useState<
    'all' | 'generated' | 'applied' | 'failed'
  >('all');
  const [showBatchReview, setShowBatchReview] = React.useState(false);
  const [batchReviewSelectedIds, setBatchReviewSelectedIds] = React.useState<
    Set<string>
  >(new Set());
  const [fieldAttributes, setFieldAttributes] = React.useState<
    Record<string, string>
  >({});
  const [fieldEnglishIds, setFieldEnglishIds] = React.useState<
    Record<string, string>
  >({});

  const {
    tables,
    stats,
    batchGenerate,
    applyGeneration,
    batchApply,
    discardGeneration
  } = useAIGeneration(initialTables);

  const { addUnsavedChange, removeUnsavedChange } = useUnsavedChanges();

  const [basicInfoDirty, setBasicInfoDirty] = React.useState(false);
  const [fieldsListDirty, setFieldsListDirty] = React.useState(false);
  const [savedBasicInfo, setSavedBasicInfo] = React.useState<any>(null);
  const [savedFieldsList, setSavedFieldsList] = React.useState<any>(null);

  const handleSaveBasicInfo = async () => {
    if (!currentTable || !currentTableDetail) return;

    await new Promise((resolve) => setTimeout(resolve, 500));

    setSavedBasicInfo({
      tableName: currentTableDetail.name,
      description: currentTableDetail.description
    });
    setBasicInfoDirty(false);
    removeUnsavedChange(`data-connection-${currentTable.id}-basic`);
  };

  const handleSaveFieldsList = async () => {
    if (!currentTable || !currentTableDetail) return;

    await new Promise((resolve) => setTimeout(resolve, 500));

    setSavedFieldsList({
      fields: currentTableDetail.fields,
      attributes: fieldAttributes,
      englishIds: fieldEnglishIds
    });
    setFieldsListDirty(false);
    removeUnsavedChange(`data-connection-${currentTable.id}-fields`);
  };

  const handleSelectTable = React.useCallback((tableId: string) => {
    setSelectedTableId(tableId);
    setIsLoadingDetail(true);
    // Simulate network delay for effect
    setTimeout(() => {
      const result = getTableDetail(tableId);
      if ('error' in result) {
        toast.error('Failed to load table detail');
        setIsLoadingDetail(false);
        return;
      }
      const { item } = result;
      setCurrentTableDetail(item);
      setIsLoadingDetail(false);
    }, 300);
  }, []);

  const handleBulkSelect = (checked: boolean) => {
    if (checked) {
      const selectableTables = tables.filter((t) => t.aiStatus !== 'applied');
      setSelectedTableIds(new Set(selectableTables.map((t) => t.id)));
    } else {
      setSelectedTableIds(new Set());
    }
  };

  const toggleTableSelection = (tableId: string, checked: boolean) => {
    const next = new Set(selectedTableIds);
    if (checked) {
      next.add(tableId);
    } else {
      next.delete(tableId);
    }
    setSelectedTableIds(next);
  };

  const handleBatchGenerate = async (prompt: string) => {
    await batchGenerate(Array.from(selectedTableIds), prompt);
    setShowBatchPrompt(false);
    setBatchPromptValue('');
    setSelectedTableIds(new Set());
  };

  const handleRegenerateBasic = async (prompt: string) => {
    const promptText = prompt ? ` (提示词: ${prompt})` : '';
    await toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
      loading: `正在重新生成基础信息${promptText}...`,
      success: '基础信息生成成功',
      error: '生成失败'
    });
    setShowBasicPrompt(false);
    setBasicPromptValue('');
    setStatusFilter('generated');
  };

  const handleRegenerateFields = async (prompt: string) => {
    const promptText = prompt ? ` (提示词: ${prompt})` : '';
    await toast.promise(new Promise((resolve) => setTimeout(resolve, 2000)), {
      loading: `正在重新生成字段语义化信息${promptText}...`,
      success: '字段信息生成成功',
      error: '生成失败'
    });
    setShowFieldsPrompt(false);
    setFieldsPromptValue('');
    setStatusFilter('generated');
  };

  const handleCreateObjectType = (table: DataTable) => {
    if (!table.aiGeneratedData) return;

    const prefilledData = {
      name: table.aiGeneratedData.basic.tableName,
      apiName: table.aiGeneratedData.basic.englishName,
      description: table.aiGeneratedData.basic.description,
      dataSourceId: table.dataSourceId,
      sourceTableName: table.name,
      attributes: table.aiGeneratedData.fields.map((field) => ({
        name: field.chineseName,
        apiName: field.englishId,
        description: field.description,
        dataType: field.dataType || 'String',
        required: false,
        isPrimaryKey: field.isPrimaryKey || false
      }))
    };

    sessionStorage.setItem('prefillObjectType', JSON.stringify(prefilledData));
    sessionStorage.setItem(
      'fromDataSource',
      JSON.stringify({
        dataSourceId: table.dataSourceId,
        tableId: table.id
      })
    );

    router.push('/dashboard/ontology/object-types/new?from=datasource');
  };

  const handleViewObjectType = (objectTypeId: string) => {
    router.push(`/dashboard/ontology/object-types/${objectTypeId}`);
  };

  React.useEffect(() => {
    const result = getDataSourceTables(dataSource.id);
    if ('error' in result) {
      toast.error('Failed to load tables');
      return;
    }
    const { items } = result;
    setInitialTables(items);
    if (items.length > 0) {
      handleSelectTable(items[0].id);
    }
  }, [dataSource.id, handleSelectTable]);

  // Filtered Tables
  const filteredBySearch = tables.filter((t) =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTables =
    statusFilter === 'all'
      ? filteredBySearch
      : filteredBySearch.filter((t) => t.aiStatus === statusFilter);

  const selectableTables = filteredTables.filter(
    (t) => t.aiStatus !== 'applied'
  );

  const currentTable = tables.find((t) => t.id === selectedTableId);
  const showAIPreview =
    currentTable?.aiStatus === 'generated' && currentTable.aiGeneratedData;

  React.useEffect(() => {
    if (basicInfoDirty && currentTable) {
      addUnsavedChange({
        id: `data-connection-${currentTable.id}-basic`,
        page: '数据连接',
        entity: `${dataSource.name} > ${currentTable.name} > 基础信息`,
        route: `/dashboard/home/${dataSource.id}`,
        type: 'update',
        timestamp: Date.now()
      });
    }
  }, [basicInfoDirty, currentTable, dataSource, addUnsavedChange]);

  React.useEffect(() => {
    if (fieldsListDirty && currentTable) {
      addUnsavedChange({
        id: `data-connection-${currentTable.id}-fields`,
        page: '数据连接',
        entity: `${dataSource.name} > ${currentTable.name} > 字段列表`,
        route: `/dashboard/home/${dataSource.id}`,
        type: 'update',
        timestamp: Date.now()
      });
    }
  }, [fieldsListDirty, currentTable, dataSource, addUnsavedChange]);

  // Browser refresh/close protection
  React.useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (basicInfoDirty || fieldsListDirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [basicInfoDirty, fieldsListDirty]);

  return (
    <div className='flex h-[calc(100vh-6rem)] flex-col gap-4 overflow-hidden'>
      {/* Top Header */}
      <div className='flex items-center gap-2 border-b pb-4'>
        <Button
          variant='ghost'
          size='icon'
          className='-ml-2 shrink-0'
          onClick={() => router.back()}
        >
          <ChevronLeft className='text-muted-foreground size-5' />
        </Button>
        <h1 className='text-foreground text-lg font-semibold'>
          {dataSource.name}-详情
        </h1>
      </div>

      <div className='flex flex-1 gap-4 overflow-hidden'>
        {/* Left Panel: Table List */}
        <div
          style={{ width: 372 }}
          className='bg-card flex shrink-0 flex-col overflow-hidden rounded-lg border'
        >
          <div className='border-b p-3'>
            <AIStatusCard
              stats={stats}
              onApplyAll={() => {
                const generatedIds = tables
                  .filter((t) => t.aiStatus === 'generated')
                  .map((t) => t.id);
                batchApply(generatedIds);
              }}
              onBatchReview={() => {
                const generatedTables = tables.filter(
                  (t) => t.aiStatus === 'generated'
                );
                setBatchReviewSelectedIds(
                  new Set(generatedTables.map((t) => t.id))
                );
                setShowBatchReview(true);
              }}
              onViewFailed={() => {
                setStatusFilter('failed');
              }}
              isMinimized={aiStatusMinimized}
              onToggleMinimize={() => setAiStatusMinimized(!aiStatusMinimized)}
            />
          </div>

          <div className='border-b p-3'>
            <div className='relative'>
              <Search className='text-muted-foreground absolute top-2.5 left-2.5 size-4' />
              <Input
                placeholder='搜索表名...'
                className='h-10 pl-9'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className='flex flex-col border-b'>
            <div className='bg-muted/40 flex items-center gap-2 px-3 py-2'>
              <Checkbox
                checked={
                  selectableTables.length > 0 &&
                  selectedTableIds.size === selectableTables.length
                }
                onCheckedChange={(c) => handleBulkSelect(!!c)}
              />
              <span className='text-muted-foreground text-sm font-medium'>
                批量
              </span>
              <Button
                variant='outline'
                size='sm'
                className='ml-auto h-7'
                disabled={selectedTableIds.size === 0}
                onClick={() => setShowBatchPrompt(!showBatchPrompt)}
              >
                <Sparkles className='mr-1.5 size-3.5' />
                批量生成 ({selectedTableIds.size})
              </Button>
            </div>

            {showBatchPrompt && selectedTableIds.size > 0 && (
              <div className='bg-muted/30 space-y-2 border-t p-3'>
                <Textarea
                  placeholder='例如：使用金融行业术语，生成更详细的描述'
                  value={batchPromptValue}
                  onChange={(e) => setBatchPromptValue(e.target.value)}
                  className='min-h-20 resize-none'
                />
                <div className='flex justify-end gap-2'>
                  <Button
                    variant='ghost'
                    size='sm'
                    onClick={() => {
                      setShowBatchPrompt(false);
                      setBatchPromptValue('');
                    }}
                  >
                    取消
                  </Button>
                  <Button
                    size='sm'
                    onClick={() => handleBatchGenerate(batchPromptValue)}
                  >
                    <Sparkles className='mr-2 size-4' />
                    开始生成 ({selectedTableIds.size} 个表)
                  </Button>
                </div>
              </div>
            )}
          </div>

          <TableListStatusFilter
            currentFilter={statusFilter}
            onFilterChange={setStatusFilter}
            counts={{
              all: tables.length,
              generated: tables.filter((t) => t.aiStatus === 'generated')
                .length,
              applied: tables.filter((t) => t.aiStatus === 'applied').length,
              failed:
                tables.filter((t) => t.aiStatus === 'failed').length +
                tables.filter((t) => t.aiStatus === 'skipped').length
            }}
          />

          <div className='flex-1 overflow-hidden'>
            {filteredTables.length === 0 ? (
              <div className='text-muted-foreground py-8 text-center text-sm'>
                未找到相关表
              </div>
            ) : (
              <Virtuoso
                style={{ height: '100%' }}
                data={filteredTables}
                itemContent={(index, table) => {
                  const isSelected = table.id === selectedTableId;
                  const isChecked = selectedTableIds.has(table.id);

                  return (
                    <TableListItemWithAI
                      table={table}
                      isSelected={isSelected}
                      isChecked={isChecked}
                      onSelect={() => handleSelectTable(table.id)}
                      onToggleCheck={(checked) =>
                        toggleTableSelection(table.id, checked)
                      }
                      onCreateObjectType={() => handleCreateObjectType(table)}
                      onViewObjectType={() => {
                        if (table.objectTypeId) {
                          handleViewObjectType(table.objectTypeId);
                        }
                      }}
                      checkboxDisabled={table.aiStatus === 'applied'}
                    />
                  );
                }}
              />
            )}
          </div>
        </div>

        <div className='flex flex-1 flex-col gap-4 overflow-y-auto'>
          {isLoadingDetail ? (
            <div className='text-muted-foreground flex h-full items-center justify-center'>
              <RefreshCw className='mr-2 size-5 animate-spin' />
              加载中...
            </div>
          ) : showAIPreview && currentTable ? (
            <AIGenerationPreview
              table={currentTable}
              onApply={() => {
                applyGeneration(currentTable.id);
              }}
              onDiscard={() => {
                discardGeneration(currentTable.id);
              }}
            />
          ) : currentTableDetail ? (
            <>
              <Card className='p-4 shadow-sm'>
                <div className='mb-4 flex items-center justify-between'>
                  <div className='flex items-center gap-2'>
                    <div className='bg-primary/10 text-primary flex size-8 items-center justify-center rounded-full'>
                      <Sparkles className='size-4' />
                    </div>
                    <h2 className='text-base font-semibold'>基础信息</h2>
                  </div>
                  <div className='flex items-center gap-2'>
                    <SaveButton
                      isDirty={basicInfoDirty}
                      onSave={handleSaveBasicInfo}
                      entity='基础信息'
                      size='sm'
                    />
                    <Button
                      variant='outline'
                      size='sm'
                      className='h-8 gap-2 border-purple-200 text-purple-600 hover:bg-purple-50 hover:text-purple-700 dark:border-purple-800 dark:text-purple-400 dark:hover:bg-purple-950'
                      onClick={() => setShowBasicPrompt(!showBasicPrompt)}
                    >
                      <Sparkles className='size-3.5' />
                      {currentTable?.aiGeneratedData
                        ? '重新生成'
                        : 'AI生成'}{' '}
                      {showBasicPrompt ? '▲' : '▼'}
                    </Button>
                  </div>
                </div>

                {showBasicPrompt && (
                  <div className='bg-muted/30 mb-4 space-y-2 rounded-md border p-3'>
                    <Input
                      placeholder='提示词（可选）：例如"使用更专业的术语"'
                      value={basicPromptValue}
                      onChange={(e) => setBasicPromptValue(e.target.value)}
                    />
                    <div className='flex justify-end gap-2'>
                      <Button
                        variant='ghost'
                        size='sm'
                        onClick={() => {
                          setShowBasicPrompt(false);
                          setBasicPromptValue('');
                        }}
                      >
                        取消
                      </Button>
                      <Button
                        size='sm'
                        onClick={() => handleRegenerateBasic(basicPromptValue)}
                      >
                        生成
                      </Button>
                    </div>
                  </div>
                )}

                <div className='space-y-4'>
                  <div className='space-y-2'>
                    <label className='text-muted-foreground text-xs font-medium'>
                      原始表名
                    </label>
                    <Input
                      value={currentTableDetail.name}
                      className='bg-muted/30 h-8 text-sm'
                      readOnly
                    />
                  </div>

                  <div className='grid grid-cols-2 gap-3'>
                    <div className='space-y-2'>
                      <label className='text-xs font-medium'>
                        {currentTable?.aiGeneratedData && (
                          <Sparkles className='mr-1 inline size-3 text-purple-500' />
                        )}
                        中文名称
                      </label>
                      <Input
                        defaultValue={
                          currentTable?.aiGeneratedData?.basic.tableName || ''
                        }
                        onChange={() => setBasicInfoDirty(true)}
                        placeholder='请输入中文名称'
                        className={cn(
                          'h-8 text-sm',
                          currentTable?.aiGeneratedData &&
                            'border-purple-500 bg-purple-50/50 focus-visible:ring-purple-500 dark:bg-purple-950/30'
                        )}
                      />
                    </div>
                    <div className='space-y-2'>
                      <label className='text-xs font-medium'>
                        {currentTable?.aiGeneratedData && (
                          <Sparkles className='mr-1 inline size-3 text-purple-500' />
                        )}
                        英文标识
                      </label>
                      <Input
                        defaultValue={
                          currentTable?.aiGeneratedData?.basic.englishName || ''
                        }
                        onChange={() => setBasicInfoDirty(true)}
                        placeholder='请输入英文标识'
                        className={cn(
                          'h-8 text-sm',
                          currentTable?.aiGeneratedData &&
                            'border-purple-500 bg-purple-50/50 focus-visible:ring-purple-500 dark:bg-purple-950/30'
                        )}
                      />
                    </div>
                  </div>

                  <div className='space-y-2'>
                    <label className='text-xs font-medium'>
                      {currentTable?.aiGeneratedData && (
                        <Sparkles className='mr-1 inline size-3 text-purple-500' />
                      )}
                      描述
                    </label>
                    <Textarea
                      className={cn(
                        'min-h-[80px] resize-none text-sm',
                        currentTable?.aiGeneratedData &&
                          'border-purple-500 bg-purple-50/50 focus-visible:ring-purple-500 dark:bg-purple-950/30'
                      )}
                      defaultValue={
                        currentTable?.aiGeneratedData?.basic.description || ''
                      }
                      placeholder='请输入描述'
                      onChange={() => setBasicInfoDirty(true)}
                    />
                  </div>
                </div>
              </Card>

              <Card className='flex-1 overflow-hidden p-4 shadow-sm'>
                <div className='mb-4 flex items-center justify-between'>
                  <div className='flex items-center gap-2'>
                    <div className='bg-primary/10 text-primary flex size-8 items-center justify-center rounded-full'>
                      <Sparkles className='size-4' />
                    </div>
                    <h2 className='text-base font-semibold'>语义化字段填充</h2>
                  </div>
                  <div className='flex items-center gap-2'>
                    <SaveButton
                      isDirty={fieldsListDirty}
                      onSave={handleSaveFieldsList}
                      entity='字段列表'
                      size='sm'
                    />
                    <Button
                      variant='outline'
                      size='sm'
                      className='h-8 gap-2 border-purple-200 text-purple-600 hover:bg-purple-50 hover:text-purple-700 dark:border-purple-800 dark:text-purple-400 dark:hover:bg-purple-950'
                      onClick={() => setShowFieldsPrompt(!showFieldsPrompt)}
                    >
                      <Sparkles className='size-3.5' />
                      {currentTable?.aiGeneratedData
                        ? '重新生成'
                        : 'AI生成'}{' '}
                      {showFieldsPrompt ? '▲' : '▼'}
                    </Button>
                  </div>
                </div>

                {showFieldsPrompt && (
                  <div className='bg-muted/30 mb-4 space-y-2 rounded-md border p-3'>
                    <Input
                      placeholder='提示词（可选）：例如"字段描述尽量简短"'
                      value={fieldsPromptValue}
                      onChange={(e) => setFieldsPromptValue(e.target.value)}
                    />
                    <div className='flex justify-end gap-2'>
                      <Button
                        variant='ghost'
                        size='sm'
                        onClick={() => {
                          setShowFieldsPrompt(false);
                          setFieldsPromptValue('');
                        }}
                      >
                        取消
                      </Button>
                      <Button
                        size='sm'
                        onClick={() =>
                          handleRegenerateFields(fieldsPromptValue)
                        }
                      >
                        生成
                      </Button>
                    </div>
                  </div>
                )}

                <div className='rounded-md border'>
                  <Table>
                    <TableHeader>
                      <TableRow className='bg-muted/50 hover:bg-muted/50'>
                        <TableHead className='w-[140px]'>
                          来源字段名称
                        </TableHead>
                        <TableHead className='w-[110px]'>
                          来源字段类型
                        </TableHead>
                        <TableHead className='w-[140px]'>
                          {currentTable?.aiGeneratedData && (
                            <div className='flex items-center gap-1.5'>
                              <Sparkles className='size-3.5 text-purple-500' />
                              属性
                            </div>
                          )}
                          {!currentTable?.aiGeneratedData && '属性'}
                        </TableHead>
                        <TableHead className='w-[130px]'>
                          {currentTable?.aiGeneratedData && (
                            <div className='flex items-center gap-1.5'>
                              <Sparkles className='size-3.5 text-purple-500' />
                              属性类型
                            </div>
                          )}
                          {!currentTable?.aiGeneratedData && '属性类型'}
                        </TableHead>
                        <TableHead className='w-[150px]'>
                          {currentTable?.aiGeneratedData && (
                            <div className='flex items-center gap-1.5'>
                              <Sparkles className='size-3.5 text-purple-500' />
                              中文名称
                            </div>
                          )}
                          {!currentTable?.aiGeneratedData && '中文名称'}
                        </TableHead>
                        <TableHead className='w-[150px]'>
                          {currentTable?.aiGeneratedData && (
                            <div className='flex items-center gap-1.5'>
                              <Sparkles className='size-3.5 text-purple-500' />
                              英文标识
                            </div>
                          )}
                          {!currentTable?.aiGeneratedData && '英文标识'}
                        </TableHead>
                        <TableHead className='min-w-[200px]'>
                          {currentTable?.aiGeneratedData && (
                            <div className='flex items-center gap-1.5'>
                              <Sparkles className='size-3.5 text-purple-500' />
                              描述
                            </div>
                          )}
                          {!currentTable?.aiGeneratedData && '描述'}
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {currentTableDetail.fields.map((field) => {
                        const aiField =
                          currentTable?.aiGeneratedData?.fields.find(
                            (f) => f.fieldName === field.name
                          );
                        const attributeValue =
                          fieldAttributes[field.id] || aiField?.englishId || '';
                        const englishIdValue =
                          fieldEnglishIds[field.id] || aiField?.englishId || '';
                        const hasAIData = !!aiField;

                        return (
                          <TableRow key={field.id}>
                            <TableCell className='py-2 align-middle font-medium'>
                              <div className='flex items-center gap-2'>
                                <span className='font-mono text-sm'>
                                  {field.name}
                                </span>
                                {field.isPrimaryKey && (
                                  <Badge
                                    variant='outline'
                                    className='h-5 px-1.5 text-[10px]'
                                  >
                                    PK
                                  </Badge>
                                )}
                                {field.isForeignKey && (
                                  <Badge
                                    variant='outline'
                                    className='h-5 px-1.5 text-[10px]'
                                  >
                                    FK
                                  </Badge>
                                )}
                              </div>
                            </TableCell>
                            <TableCell className='text-muted-foreground py-2 align-middle font-mono text-xs'>
                              {field.type}
                            </TableCell>
                            <TableCell className='py-2 align-middle'>
                              <Input
                                value={attributeValue}
                                onChange={(e) => {
                                  const newValue = e.target.value;
                                  setFieldAttributes((prev) => ({
                                    ...prev,
                                    [field.id]: newValue
                                  }));
                                  setFieldEnglishIds((prev) => ({
                                    ...prev,
                                    [field.id]: newValue
                                  }));
                                  setFieldsListDirty(true);
                                }}
                                placeholder='请输入属性'
                                className={cn(
                                  'h-9 py-2 text-sm',
                                  hasAIData &&
                                    'border-purple-500 bg-purple-50/50 focus-visible:ring-purple-500 dark:bg-purple-950/30'
                                )}
                              />
                            </TableCell>
                            <TableCell className='py-2 align-middle'>
                              <Select
                                value={aiField?.attributeType || ''}
                                onValueChange={() => setFieldsListDirty(true)}
                              >
                                <SelectTrigger
                                  className={cn(
                                    'h-9 text-sm',
                                    hasAIData &&
                                      'border-purple-500 bg-purple-50/50 focus:ring-purple-500 dark:bg-purple-950/30'
                                  )}
                                >
                                  <SelectValue placeholder='选择类型' />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value='String'>String</SelectItem>
                                  <SelectItem value='Integer'>
                                    Integer
                                  </SelectItem>
                                  <SelectItem value='Double'>Double</SelectItem>
                                  <SelectItem value='Boolean'>
                                    Boolean
                                  </SelectItem>
                                  <SelectItem value='Date'>Date</SelectItem>
                                  <SelectItem value='Timestamp'>
                                    Timestamp
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </TableCell>
                            <TableCell className='py-2 align-middle'>
                              <Input
                                defaultValue={aiField?.chineseName || ''}
                                onChange={() => setFieldsListDirty(true)}
                                placeholder='请输入中文名称'
                                className={cn(
                                  'h-9 py-2 text-sm',
                                  hasAIData &&
                                    'border-purple-500 bg-purple-50/50 focus-visible:ring-purple-500 dark:bg-purple-950/30'
                                )}
                              />
                            </TableCell>
                            <TableCell className='py-2 align-middle'>
                              <Input
                                value={englishIdValue}
                                onChange={(e) => {
                                  setFieldEnglishIds((prev) => ({
                                    ...prev,
                                    [field.id]: e.target.value
                                  }));
                                  setFieldsListDirty(true);
                                }}
                                placeholder='请输入英文标识'
                                className={cn(
                                  'h-9 py-2 text-sm',
                                  hasAIData &&
                                    'border-purple-500 bg-purple-50/50 focus-visible:ring-purple-500 dark:bg-purple-950/30'
                                )}
                              />
                            </TableCell>
                            <TableCell className='py-2 align-middle'>
                              <Input
                                defaultValue={aiField?.description || ''}
                                onChange={() => setFieldsListDirty(true)}
                                placeholder='请输入描述'
                                className={cn(
                                  'h-9 py-2 text-sm',
                                  hasAIData &&
                                    'border-purple-500 bg-purple-50/50 focus-visible:ring-purple-500 dark:bg-purple-950/30'
                                )}
                              />
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </>
          ) : (
            <div className='text-muted-foreground flex h-full flex-col items-center justify-center'>
              <Database className='mb-4 size-12 opacity-20' />
              <p>请选择左侧表以查看详情</p>
            </div>
          )}
        </div>
      </div>

      <BatchReviewDrawer
        open={showBatchReview}
        onOpenChange={setShowBatchReview}
        tables={tables.filter((t) => t.aiStatus === 'generated')}
        selectedIds={batchReviewSelectedIds}
        onSelectedIdsChange={setBatchReviewSelectedIds}
        onApply={(tableIds) => batchApply(tableIds)}
      />
    </div>
  );
}
