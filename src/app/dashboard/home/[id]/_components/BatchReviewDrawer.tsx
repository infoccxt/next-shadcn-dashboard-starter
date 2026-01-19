'use client';

import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
} from '@/components/ui/collapsible';
import { ChevronDown, ChevronRight, Sparkles } from 'lucide-react';
import type { DataTable } from '@/mocks/demo-data-connection';
import { cn } from '@/lib/utils';

interface BatchReviewDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tables: DataTable[];
  selectedIds: Set<string>;
  onSelectedIdsChange: (ids: Set<string>) => void;
  onApply: (tableIds: string[]) => void;
}

export function BatchReviewDrawer({
  open,
  onOpenChange,
  tables,
  selectedIds,
  onSelectedIdsChange,
  onApply
}: BatchReviewDrawerProps) {
  const [expandedTables, setExpandedTables] = useState<Set<string>>(new Set());

  const toggleExpanded = (tableId: string) => {
    const next = new Set(expandedTables);
    if (next.has(tableId)) {
      next.delete(tableId);
    } else {
      next.add(tableId);
    }
    setExpandedTables(next);
  };

  const toggleTableSelection = (tableId: string) => {
    const next = new Set(selectedIds);
    if (next.has(tableId)) {
      next.delete(tableId);
    } else {
      next.add(tableId);
    }
    onSelectedIdsChange(next);
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      onSelectedIdsChange(new Set(tables.map((t) => t.id)));
    } else {
      onSelectedIdsChange(new Set());
    }
  };

  const handleApplySelected = () => {
    onApply(Array.from(selectedIds));
    onOpenChange(false);
  };

  const allSelected = tables.length > 0 && selectedIds.size === tables.length;
  const someSelected = selectedIds.size > 0 && !allSelected;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side='right' className='w-[800px] sm:max-w-[800px]'>
        <SheetHeader>
          <SheetTitle>批量审查 AI 生成结果</SheetTitle>
          <SheetDescription>
            审查并选择要应用的表（{tables.length} 个待审查）
          </SheetDescription>
        </SheetHeader>

        <div className='mt-6 flex flex-col gap-4'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <Checkbox
                checked={allSelected}
                onCheckedChange={handleSelectAll}
                className={cn(someSelected && 'data-[state=checked]:bg-muted')}
              />
              <span className='text-sm font-medium'>
                {allSelected ? '取消全选' : someSelected ? '部分选中' : '全选'}
              </span>
              {selectedIds.size > 0 && (
                <Badge variant='secondary'>{selectedIds.size} 已选</Badge>
              )}
            </div>
            <Button
              variant='ghost'
              size='sm'
              onClick={() => {
                if (expandedTables.size === tables.length) {
                  setExpandedTables(new Set());
                } else {
                  setExpandedTables(new Set(tables.map((t) => t.id)));
                }
              }}
            >
              {expandedTables.size === tables.length ? '全部折叠' : '全部展开'}
            </Button>
          </div>

          <div className='flex-1 space-y-3 overflow-y-auto pr-2'>
            {tables.map((table) => {
              const isExpanded = expandedTables.has(table.id);
              const isSelected = selectedIds.has(table.id);
              const aiData = table.aiGeneratedData;

              if (!aiData) return null;

              return (
                <Card key={table.id} className='p-3'>
                  <div className='flex items-center gap-3'>
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => toggleTableSelection(table.id)}
                    />

                    <Collapsible
                      open={isExpanded}
                      onOpenChange={() => toggleExpanded(table.id)}
                      className='flex-1'
                    >
                      <CollapsibleTrigger className='group flex w-full items-center justify-between'>
                        <div className='flex items-center gap-2'>
                          {isExpanded ? (
                            <ChevronDown className='text-muted-foreground size-4' />
                          ) : (
                            <ChevronRight className='text-muted-foreground size-4' />
                          )}
                          <span className='text-sm font-medium'>
                            {table.name}
                          </span>
                          <Badge variant='outline' className='text-[10px]'>
                            {aiData.fields.length} 字段
                          </Badge>
                        </div>
                      </CollapsibleTrigger>

                      <CollapsibleContent className='mt-3 space-y-3'>
                        <div className='bg-muted/30 space-y-2 rounded-md border p-3'>
                          <div className='flex items-center gap-2'>
                            <Sparkles className='text-primary size-3.5' />
                            <span className='text-xs font-medium'>
                              基础信息
                            </span>
                          </div>
                          <div className='grid grid-cols-2 gap-2 text-xs'>
                            <div>
                              <span className='text-muted-foreground'>
                                表名:
                              </span>
                              <span className='ml-2'>
                                {aiData.basic.tableName}
                              </span>
                            </div>
                            <div>
                              <span className='text-muted-foreground'>
                                英文名:
                              </span>
                              <span className='ml-2'>
                                {aiData.basic.englishName}
                              </span>
                            </div>
                            <div className='col-span-2'>
                              <span className='text-muted-foreground'>
                                描述:
                              </span>
                              <span className='ml-2'>
                                {aiData.basic.description}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className='bg-muted/30 space-y-2 rounded-md border p-3'>
                          <div className='flex items-center gap-2'>
                            <Sparkles className='text-primary size-3.5' />
                            <span className='text-xs font-medium'>
                              字段语义化（前3个）
                            </span>
                          </div>
                          <div className='space-y-1.5'>
                            {aiData.fields.slice(0, 3).map((field) => (
                              <div
                                key={field.fieldName}
                                className='flex items-center justify-between text-xs'
                              >
                                <span className='text-muted-foreground font-mono'>
                                  {field.fieldName}
                                </span>
                                <div className='flex items-center gap-2'>
                                  <span>{field.chineseName}</span>
                                  <span className='text-muted-foreground'>
                                    ({field.englishId})
                                  </span>
                                </div>
                              </div>
                            ))}
                            {aiData.fields.length > 3 && (
                              <div className='text-muted-foreground text-[10px]'>
                                ...还有 {aiData.fields.length - 3} 个字段
                              </div>
                            )}
                          </div>
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className='flex items-center justify-between border-t pt-4'>
            <Button variant='outline' onClick={() => onOpenChange(false)}>
              取消
            </Button>
            <Button
              onClick={handleApplySelected}
              disabled={selectedIds.size === 0}
            >
              应用选中的 {selectedIds.size} 个
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
