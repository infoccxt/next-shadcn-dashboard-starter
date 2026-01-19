'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, X, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import type { AIGenerationStats } from '@/hooks/use-ai-generation';

interface AIStatusCardProps {
  stats: AIGenerationStats;
  onApplyAll: () => void;
  onBatchReview: () => void;
  onViewFailed: () => void;
  onCancel?: () => void;
  isMinimized: boolean;
  onToggleMinimize: () => void;
}

export function AIStatusCard({
  stats,
  onApplyAll,
  onBatchReview,
  onViewFailed,
  onCancel,
  isMinimized,
  onToggleMinimize
}: AIStatusCardProps) {
  const isGenerating = !!stats.batchProgress;
  const isCompleted =
    !isGenerating &&
    (stats.generated > 0 || stats.failed > 0 || stats.skipped > 0);

  if (!isGenerating && !isCompleted) return null;

  if (isMinimized) {
    return (
      <div className='mb-3 flex items-center gap-2'>
        <Button
          variant='outline'
          size='sm'
          className='h-8 gap-2'
          onClick={onToggleMinimize}
        >
          <Badge variant='secondary' className='gap-1'>
            {stats.generated > 0 && (
              <span className='text-yellow-600'>{stats.generated} 待审查</span>
            )}
            {stats.applied > 0 && stats.generated === 0 && (
              <span className='text-green-600'>{stats.applied} 已应用</span>
            )}
          </Badge>
          <ChevronDown className='size-3' />
        </Button>
      </div>
    );
  }

  if (isGenerating) {
    const progress = stats.batchProgress!;
    const percentage = Math.round((progress.current / progress.total) * 100);

    return (
      <Card
        className='relative mb-3 overflow-hidden border-0 p-0 shadow-lg'
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        }}
      >
        <div className='bg-background/95 p-4 backdrop-blur-sm'>
          <div className='mb-3 flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <div className='flex size-8 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-indigo-500'>
                <Sparkles className='size-4 animate-pulse text-white' />
              </div>
              <div>
                <div className='text-sm font-semibold'>AI 批量生成中</div>
                <div className='text-muted-foreground text-xs'>
                  正在处理 {progress.currentTable}
                </div>
              </div>
            </div>
            <div className='flex items-center gap-1'>
              <Button
                variant='ghost'
                size='sm'
                className='h-7 text-xs'
                onClick={onToggleMinimize}
              >
                最小化
              </Button>
              {onCancel && (
                <Button
                  variant='ghost'
                  size='icon'
                  className='size-7'
                  onClick={onCancel}
                >
                  <X className='size-3.5' />
                </Button>
              )}
            </div>
          </div>

          <div className='relative mb-2 h-2 overflow-hidden rounded-full bg-purple-100 dark:bg-purple-950'>
            <div
              className='h-full rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-300'
              style={{ width: `${percentage}%` }}
            />
          </div>

          <div className='mb-2 flex items-center justify-between text-xs'>
            <span className='font-medium'>
              {progress.current}/{progress.total}
            </span>
            <span className='font-semibold text-purple-600 dark:text-purple-400'>
              {percentage}%
            </span>
          </div>

          <div className='flex items-center gap-4 text-xs'>
            <div className='flex items-center gap-1.5'>
              <div className='size-2 rounded-full bg-green-500' />
              <span className='text-green-600 dark:text-green-400'>
                成功 {stats.generated}
              </span>
            </div>
            <div className='flex items-center gap-1.5'>
              <div className='size-2 rounded-full bg-red-500' />
              <span className='text-red-600 dark:text-red-400'>
                失败 {stats.failed}
              </span>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  if (isCompleted) {
    return (
      <Card className='mb-3 overflow-hidden border-0 p-0 shadow-md'>
        <div
          className='h-1'
          style={{
            background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)'
          }}
        />
        <div className='p-3'>
          <div className='mb-3 flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <div className='flex size-8 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-emerald-500'>
                <Sparkles className='size-4 text-white' />
              </div>
              <div className='flex items-center gap-2'>
                <span className='text-sm font-semibold'>生成完成</span>
                <span className='text-muted-foreground text-xs'>
                  {stats.generated + stats.applied} 个表已处理
                </span>
              </div>
            </div>
            <Button
              variant='ghost'
              size='icon'
              className='size-7'
              onClick={onToggleMinimize}
            >
              <ChevronUp className='size-3.5' />
            </Button>
          </div>

          {stats.generated > 0 && (
            <div className='mb-3 rounded-lg bg-gradient-to-r from-amber-50 to-yellow-50 p-2.5 dark:from-amber-950/30 dark:to-yellow-950/30'>
              <div className='flex items-center gap-2'>
                <AlertCircle className='size-4 text-amber-600 dark:text-amber-400' />
                <span className='text-xs font-medium text-amber-900 dark:text-amber-200'>
                  {stats.generated} 个表等待审查
                </span>
              </div>
            </div>
          )}

          <div className='flex flex-row gap-2'>
            {stats.generated > 0 && (
              <>
                <Button
                  size='sm'
                  className='h-8 flex-1 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600'
                  onClick={onApplyAll}
                >
                  应用全部
                </Button>
                <Button
                  size='sm'
                  variant='outline'
                  className='h-8 flex-1'
                  onClick={onBatchReview}
                >
                  批量审查
                </Button>
              </>
            )}
            {stats.skipped > 0 && (
              <Button
                size='sm'
                variant='ghost'
                className='h-8 flex-1 text-xs'
                onClick={onViewFailed}
              >
                查看失败 ({stats.skipped})
              </Button>
            )}
          </div>
        </div>
      </Card>
    );
  }

  return null;
}
