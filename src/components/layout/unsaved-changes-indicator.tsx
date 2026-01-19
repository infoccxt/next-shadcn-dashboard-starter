'use client';

import * as React from 'react';
import { FileEdit, Trash2, Undo2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '../ui/dialog';
import { useUnsavedChanges } from '@/hooks/use-unsaved-changes';
import { useRouter } from 'next/navigation';

const CHANGE_TYPE_LABELS: Record<string, string> = {
  create: '新增',
  update: '修改',
  delete: '删除'
};

const CHANGE_TYPE_COLORS: Record<string, string> = {
  create: 'text-emerald-600',
  update: 'text-blue-600',
  delete: 'text-red-600'
};

function formatTimestamp(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);

  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes}分钟前`;
  if (hours < 24) return `${hours}小时前`;
  return new Date(timestamp).toLocaleDateString();
}

export function UnsavedChangesIndicator() {
  const {
    unsavedChanges,
    hasUnsavedChanges,
    getChangesByType,
    revertUnsavedChange,
    clearAllUnsavedChanges
  } = useUnsavedChanges();
  const [showDialog, setShowDialog] = React.useState(false);
  const router = useRouter();

  const groupedChanges = getChangesByType();

  const handleRevert = (changeId: string) => {
    const oldValue = revertUnsavedChange(changeId);
    if (oldValue !== null) {
      console.log('Reverted to:', oldValue);
    }
  };

  const handleSaveAll = () => {
    console.log('保存所有编辑:', unsavedChanges);
    clearAllUnsavedChanges();
    setShowDialog(false);
  };

  const handleRevertAll = () => {
    if (confirm('确定要撤销所有未保存的编辑吗？')) {
      clearAllUnsavedChanges();
      setShowDialog(false);
    }
  };

  return (
    <>
      <Button
        variant='outline'
        size='sm'
        className='h-9 gap-2'
        onClick={() => setShowDialog(true)}
        disabled={!hasUnsavedChanges}
      >
        <FileEdit className='size-4' />
        <span>
          编辑{hasUnsavedChanges ? ` (${unsavedChanges.length})` : ''}
        </span>
      </Button>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className='flex max-h-[80vh] max-w-2xl flex-col overflow-hidden'>
          <DialogHeader>
            <DialogTitle>未保存的编辑 ({unsavedChanges.length})</DialogTitle>
            <DialogDescription>
              以下是您对各种资源所做的编辑，可以选择保存或撤销
            </DialogDescription>
          </DialogHeader>

          <div className='flex-1 space-y-4 overflow-y-auto pr-2'>
            {Object.entries(groupedChanges).map(([page, changes]) => (
              <div key={page} className='space-y-3'>
                <div className='flex items-center gap-2'>
                  <Badge variant='outline' className='font-semibold'>
                    {page}
                  </Badge>
                  <span className='text-muted-foreground text-sm'>
                    {changes.length}处编辑
                  </span>
                </div>
                <div className='space-y-2'>
                  {changes.map((change) => (
                    <div
                      key={change.id}
                      className='rounded-lg border border-slate-200 bg-white p-3 transition-colors hover:bg-slate-50'
                    >
                      <div className='flex items-start justify-between gap-3'>
                        <div className='flex-1 space-y-1'>
                          <div className='flex items-center gap-2'>
                            <span className='font-medium text-slate-900'>
                              {change.entity}
                            </span>
                            <Badge
                              variant='outline'
                              className={CHANGE_TYPE_COLORS[change.type]}
                            >
                              {CHANGE_TYPE_LABELS[change.type]}
                            </Badge>
                          </div>
                          {change.fields && change.fields.length > 0 && (
                            <p className='text-xs text-slate-600'>
                              修改字段: {change.fields.join(', ')}
                            </p>
                          )}
                          <p className='text-xs text-slate-500'>
                            {formatTimestamp(change.timestamp)}
                          </p>
                        </div>
                        <div className='flex shrink-0 items-center gap-1'>
                          {change.oldValue !== undefined && (
                            <Button
                              variant='ghost'
                              size='sm'
                              className='h-7 gap-1 text-slate-600'
                              onClick={() => handleRevert(change.id)}
                            >
                              <Undo2 className='h-3 w-3' />
                              撤销
                            </Button>
                          )}
                          {change.route && (
                            <Button
                              variant='ghost'
                              size='sm'
                              className='h-7 text-blue-600'
                              onClick={() => {
                                router.push(change.route!);
                                setShowDialog(false);
                              }}
                            >
                              前往
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <DialogFooter className='flex-row justify-between border-t pt-4'>
            <Button
              variant='outline'
              onClick={handleRevertAll}
              className='gap-2'
            >
              <Trash2 className='h-4 w-4' />
              全部撤销
            </Button>
            <div className='flex gap-2'>
              <Button variant='outline' onClick={() => setShowDialog(false)}>
                关闭
              </Button>
              <Button onClick={handleSaveAll}>全部保存</Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
