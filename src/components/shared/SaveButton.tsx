'use client';

import * as React from 'react';
import { Check, Save, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface SaveButtonProps {
  isDirty: boolean;
  onSave: () => Promise<void> | void;
  entity?: string;
  size?: 'sm' | 'default';
  className?: string;
  showLabel?: boolean;
}

export function SaveButton({
  isDirty,
  onSave,
  entity = '内容',
  size = 'sm',
  className,
  showLabel = true
}: SaveButtonProps) {
  const [isSaving, setIsSaving] = React.useState(false);

  const handleSave = React.useCallback(async () => {
    setIsSaving(true);
    try {
      await onSave();
      toast.success(`${entity}已保存`, {
        duration: 2000
      });
    } catch (error) {
      toast.error(`保存${entity}失败`, {
        description: error instanceof Error ? error.message : '未知错误',
        duration: 3000
      });
    } finally {
      setIsSaving(false);
    }
  }, [onSave, entity]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        if (isDirty && !isSaving) {
          handleSave();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDirty, isSaving, handleSave]);

  if (!isDirty && !isSaving) {
    return (
      <Button
        variant='ghost'
        size={size}
        disabled
        className={cn('gap-2', className)}
      >
        <Check className='size-4' />
        {showLabel && '已保存'}
      </Button>
    );
  }

  return (
    <Button
      variant='default'
      size={size}
      onClick={handleSave}
      disabled={isSaving}
      className={cn('gap-2', className)}
    >
      {isSaving ? (
        <>
          <Loader2 className='size-4 animate-spin' />
          {showLabel && '保存中...'}
        </>
      ) : (
        <>
          <Save className='size-4' />
          {showLabel && '保存'}
        </>
      )}
    </Button>
  );
}
