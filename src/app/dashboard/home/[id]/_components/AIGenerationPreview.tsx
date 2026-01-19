'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { DataTable, AIGeneratedData } from '@/mocks/demo-data-connection';

interface AIGenerationPreviewProps {
  table: DataTable;
  onApply: () => void;
  onDiscard: () => void;
  onUpdateGeneration?: (data: AIGeneratedData) => void;
}

type FieldFilter = 'all' | 'review' | 'confirmed';

interface FieldState {
  confirmed: boolean;
  edited: boolean;
}

export function AIGenerationPreview({
  table,
  onApply,
  onDiscard
}: AIGenerationPreviewProps) {
  const aiData = table.aiGeneratedData;

  const [basicConfirmed, setBasicConfirmed] = useState({
    tableName: false,
    englishName: false,
    description: false
  });

  const [fieldFilter, setFieldFilter] = useState<FieldFilter>('all');
  const [fieldStates, setFieldStates] = useState<Record<string, FieldState>>(
    () =>
      aiData
        ? aiData.fields.reduce(
            (acc, field) => ({
              ...acc,
              [field.fieldName]: { confirmed: false, edited: false }
            }),
            {}
          )
        : {}
  );

  const [editedBasic, setEditedBasic] = useState({
    tableName: aiData?.basic.tableName || '',
    englishName: aiData?.basic.englishName || '',
    description: aiData?.basic.description || ''
  });

  const [editedFields, setEditedFields] = useState(
    aiData ? aiData.fields.map((f) => ({ ...f })) : []
  );

  if (!aiData) {
    return null;
  }

  const handleConfirmField = (fieldName: string) => {
    setFieldStates((prev) => ({
      ...prev,
      [fieldName]: { ...prev[fieldName], confirmed: true }
    }));
  };

  const handleRejectField = (fieldName: string) => {
    setFieldStates((prev) => ({
      ...prev,
      [fieldName]: { ...prev[fieldName], confirmed: false }
    }));
  };

  const handleFieldEdit = (
    index: number,
    key: keyof (typeof editedFields)[0],
    value: string
  ) => {
    setEditedFields((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [key]: value };
      return updated;
    });
    setFieldStates((prev) => ({
      ...prev,
      [editedFields[index].fieldName]: {
        ...prev[editedFields[index].fieldName],
        edited: true
      }
    }));
  };

  const filteredFields = editedFields.filter((field) => {
    const state = fieldStates[field.fieldName];
    if (fieldFilter === 'confirmed') return state?.confirmed;
    if (fieldFilter === 'review') return !state?.confirmed;
    return true;
  });

  const allBasicConfirmed = Object.values(basicConfirmed).every((v) => v);
  const allFieldsConfirmed = Object.values(fieldStates).every(
    (s) => s.confirmed
  );

  return (
    <div className='flex flex-1 flex-col gap-4 overflow-y-auto'>
      <Card className='p-4 shadow-sm'>
        <div className='mb-4 flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <div className='bg-primary/10 text-primary flex size-8 items-center justify-center rounded-full'>
              <Sparkles className='size-4' />
            </div>
            <h2 className='text-base font-semibold'>基础信息</h2>
          </div>
          <div className='flex items-center gap-2'>
            <Button
              variant='ghost'
              size='sm'
              className='h-8'
              onClick={onDiscard}
            >
              丢弃全部
            </Button>
            <Button
              size='sm'
              className='h-8'
              onClick={onApply}
              disabled={!allBasicConfirmed || !allFieldsConfirmed}
            >
              应用全部
            </Button>
          </div>
        </div>

        <div className='space-y-3'>
          <div className='grid grid-cols-[1fr,auto] items-center gap-3'>
            <div className='space-y-2'>
              <label className='text-sm font-medium'>
                <Sparkles className='mr-1 inline size-3 text-purple-500' />
                表名
              </label>
              <Input
                value={editedBasic.tableName}
                onChange={(e) =>
                  setEditedBasic((prev) => ({
                    ...prev,
                    tableName: e.target.value
                  }))
                }
                className='ai-input-pending'
              />
            </div>
            <div className='mt-7 flex gap-1'>
              <Button
                variant='ghost'
                size='icon'
                className={cn(
                  'size-8',
                  !basicConfirmed.tableName && 'text-muted-foreground'
                )}
                onClick={() =>
                  setBasicConfirmed((prev) => ({
                    ...prev,
                    tableName: false
                  }))
                }
              >
                <X className='size-4' />
              </Button>
              <Button
                variant='ghost'
                size='icon'
                className={cn(
                  'size-8',
                  basicConfirmed.tableName && 'text-green-600'
                )}
                onClick={() =>
                  setBasicConfirmed((prev) => ({
                    ...prev,
                    tableName: true
                  }))
                }
              >
                <Check className='size-4' />
              </Button>
            </div>
          </div>

          <div className='grid grid-cols-[1fr,auto] items-center gap-3'>
            <div className='space-y-2'>
              <label className='text-sm font-medium'>
                <Sparkles className='mr-1 inline size-3 text-purple-500' />
                英文名
              </label>
              <Input
                value={editedBasic.englishName}
                onChange={(e) =>
                  setEditedBasic((prev) => ({
                    ...prev,
                    englishName: e.target.value
                  }))
                }
                className='ai-input-pending'
              />
            </div>
            <div className='mt-7 flex gap-1'>
              <Button
                variant='ghost'
                size='icon'
                className={cn(
                  'size-8',
                  !basicConfirmed.englishName && 'text-muted-foreground'
                )}
                onClick={() =>
                  setBasicConfirmed((prev) => ({
                    ...prev,
                    englishName: false
                  }))
                }
              >
                <X className='size-4' />
              </Button>
              <Button
                variant='ghost'
                size='icon'
                className={cn(
                  'size-8',
                  basicConfirmed.englishName && 'text-green-600'
                )}
                onClick={() =>
                  setBasicConfirmed((prev) => ({
                    ...prev,
                    englishName: true
                  }))
                }
              >
                <Check className='size-4' />
              </Button>
            </div>
          </div>

          <div className='grid grid-cols-[1fr,auto] items-start gap-3'>
            <div className='space-y-2'>
              <label className='text-sm font-medium'>
                <Sparkles className='mr-1 inline size-3 text-purple-500' />
                描述
              </label>
              <Textarea
                value={editedBasic.description}
                onChange={(e) =>
                  setEditedBasic((prev) => ({
                    ...prev,
                    description: e.target.value
                  }))
                }
                className='ai-input-pending min-h-[80px] resize-none'
              />
            </div>
            <div className='mt-7 flex gap-1'>
              <Button
                variant='ghost'
                size='icon'
                className={cn(
                  'size-8',
                  !basicConfirmed.description && 'text-muted-foreground'
                )}
                onClick={() =>
                  setBasicConfirmed((prev) => ({
                    ...prev,
                    description: false
                  }))
                }
              >
                <X className='size-4' />
              </Button>
              <Button
                variant='ghost'
                size='icon'
                className={cn(
                  'size-8',
                  basicConfirmed.description && 'text-green-600'
                )}
                onClick={() =>
                  setBasicConfirmed((prev) => ({
                    ...prev,
                    description: true
                  }))
                }
              >
                <Check className='size-4' />
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <Card className='flex-1 p-4 shadow-sm'>
        <div className='mb-4 flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <div className='bg-primary/10 text-primary flex size-8 items-center justify-center rounded-full'>
              <Sparkles className='size-4' />
            </div>
            <h2 className='text-base font-semibold'>字段语义化</h2>
          </div>
          <div className='flex items-center gap-2'>
            <Button
              variant={fieldFilter === 'all' ? 'default' : 'ghost'}
              size='sm'
              className='h-7'
              onClick={() => setFieldFilter('all')}
            >
              全部
            </Button>
            <Button
              variant={fieldFilter === 'review' ? 'default' : 'ghost'}
              size='sm'
              className='h-7'
              onClick={() => setFieldFilter('review')}
            >
              仅需审查
            </Button>
            <Button
              variant={fieldFilter === 'confirmed' ? 'default' : 'ghost'}
              size='sm'
              className='h-7'
              onClick={() => setFieldFilter('confirmed')}
            >
              已确认
            </Button>
          </div>
        </div>

        <div className='rounded-md border'>
          <Table>
            <TableHeader>
              <TableRow className='bg-muted/50 hover:bg-muted/50'>
                <TableHead className='w-[150px]'>字段名</TableHead>
                <TableHead className='w-[100px]'>类型</TableHead>
                <TableHead className='w-[200px]'>
                  <div className='flex items-center gap-1.5'>
                    <Sparkles className='text-primary size-3.5' />
                    中文名称
                  </div>
                </TableHead>
                <TableHead className='w-[200px]'>
                  <div className='flex items-center gap-1.5'>
                    <Sparkles className='text-primary size-3.5' />
                    英文标识
                  </div>
                </TableHead>
                <TableHead className='min-w-[250px]'>
                  <div className='flex items-center gap-1.5'>
                    <Sparkles className='text-primary size-3.5' />
                    描述
                  </div>
                </TableHead>
                <TableHead className='w-[80px]'>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredFields.map((field) => {
                const state = fieldStates[field.fieldName];
                const originalIndex = editedFields.findIndex(
                  (f) => f.fieldName === field.fieldName
                );
                return (
                  <TableRow key={field.fieldName}>
                    <TableCell className='py-3 font-medium'>
                      {field.fieldName}
                      {field.isPrimaryKey && (
                        <Badge variant='outline' className='ml-2 text-[10px]'>
                          PK
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className='text-muted-foreground py-3 font-mono text-xs'>
                      {field.type}
                    </TableCell>
                    <TableCell className='py-2'>
                      <Input
                        value={field.chineseName}
                        onChange={(e) =>
                          handleFieldEdit(
                            originalIndex,
                            'chineseName',
                            e.target.value
                          )
                        }
                        className='ai-input-pending h-8'
                      />
                    </TableCell>
                    <TableCell className='py-2'>
                      <Input
                        value={field.englishId}
                        onChange={(e) =>
                          handleFieldEdit(
                            originalIndex,
                            'englishId',
                            e.target.value
                          )
                        }
                        className='ai-input-pending h-8'
                      />
                    </TableCell>
                    <TableCell className='py-2'>
                      <Input
                        value={field.description}
                        onChange={(e) =>
                          handleFieldEdit(
                            originalIndex,
                            'description',
                            e.target.value
                          )
                        }
                        className='ai-input-pending h-8'
                      />
                    </TableCell>
                    <TableCell className='py-2'>
                      <div className='flex gap-1'>
                        <Button
                          variant='ghost'
                          size='icon'
                          className={cn(
                            'size-7',
                            !state?.confirmed && 'text-muted-foreground'
                          )}
                          onClick={() => handleRejectField(field.fieldName)}
                        >
                          <X className='size-3.5' />
                        </Button>
                        <Button
                          variant='ghost'
                          size='icon'
                          className={cn(
                            'size-7',
                            state?.confirmed && 'text-green-600'
                          )}
                          onClick={() => handleConfirmField(field.fieldName)}
                        >
                          <Check className='size-3.5' />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
