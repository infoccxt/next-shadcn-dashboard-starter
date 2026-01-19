import { memo } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  Table as TableIcon,
  Sparkles,
  XCircle,
  Loader2,
  Plus,
  ArrowRight,
  RefreshCw
} from 'lucide-react';
import type { DataTable } from '@/mocks/demo-data-connection';

interface Props {
  table: DataTable;
  isSelected: boolean;
  isChecked: boolean;
  onSelect: () => void;
  onToggleCheck: (checked: boolean) => void;
  onCreateObjectType: () => void;
  onViewObjectType: () => void;
  checkboxDisabled?: boolean;
}

function TableListItemWithAI({
  table,
  isSelected,
  isChecked,
  onSelect,
  onToggleCheck,
  onCreateObjectType,
  onViewObjectType,
  checkboxDisabled = false
}: Props) {
  const hasAIStatus = table.aiStatus && table.aiStatus !== 'none';

  const aiStatusBg: Record<string, string> = {
    generated: 'bg-yellow-50/50 dark:bg-yellow-950/30',
    applied: 'bg-green-50/50 dark:bg-green-950/30',
    failed: 'bg-red-50/50 dark:bg-red-950/30',
    skipped: 'bg-red-50/50 dark:bg-red-950/30',
    generating: 'bg-blue-50/50 dark:bg-blue-950/30'
  };

  const bgClass =
    hasAIStatus && table.aiStatus ? aiStatusBg[table.aiStatus] || '' : '';

  return (
    <div
      className={cn(
        'group hover:bg-muted/50 flex cursor-pointer items-center gap-3 border-b px-3 py-2.5 transition-colors',
        isSelected && 'bg-primary/5',
        bgClass,
        isSelected && 'border-l-primary border-l-4'
      )}
      onClick={onSelect}
    >
      <div onClick={(e) => e.stopPropagation()}>
        <Checkbox
          checked={isChecked}
          onCheckedChange={(checked) => onToggleCheck(!!checked)}
          disabled={checkboxDisabled}
        />
      </div>

      <div
        className={cn(
          'flex size-7 shrink-0 items-center justify-center rounded',
          isSelected
            ? 'bg-primary/20 text-primary'
            : 'bg-muted text-muted-foreground'
        )}
      >
        <TableIcon className='size-3.5' />
      </div>

      <div className='min-w-0 flex-1'>
        <span
          className={cn(
            'truncate text-sm font-medium',
            isSelected ? 'text-primary' : 'text-foreground'
          )}
        >
          {table.name}
        </span>
      </div>

      {/* NEW badge - Show for all non-semanticized tables (light red) */}
      {table.aiStatus !== 'applied' && (
        <Badge className='h-5 bg-red-50 px-1.5 text-[10px] text-red-600 hover:bg-red-100 dark:bg-red-950/30 dark:text-red-400'>
          NEW
        </Badge>
      )}

      {/* Sync Status - Only show for semanticized tables (on the right) */}
      {table.aiStatus === 'applied' && table.status === 'completed' && (
        <Badge className='h-5 bg-green-600 px-1.5 text-[10px] text-white hover:bg-green-700'>
          同步完成
        </Badge>
      )}
      {table.aiStatus === 'applied' && table.status === 'processing' && (
        <RefreshCw className='text-muted-foreground size-3 animate-spin' />
      )}

      {/* AI Status Icons - Show when AI status exists */}
      {table.aiStatus === 'generating' && (
        <Loader2 className='size-3 animate-spin text-blue-500' />
      )}
      {table.aiStatus === 'generated' && (
        <Sparkles className='size-3 fill-yellow-500 text-yellow-600' />
      )}
      {(table.aiStatus === 'failed' || table.aiStatus === 'skipped') && (
        <XCircle className='text-destructive size-3' />
      )}

      {/* Actions */}
      <div className='flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100'>
        {table.aiStatus === 'applied' && !table.objectTypeId && (
          <Button
            size='sm'
            variant='outline'
            className='h-7 gap-1 px-2 text-xs'
            onClick={(e) => {
              e.stopPropagation();
              onCreateObjectType();
            }}
          >
            <Plus className='size-3' />
            创建对象
          </Button>
        )}

        {table.objectTypeId && (
          <Button
            size='icon'
            variant='ghost'
            className='h-7 w-7'
            title='查看对象类型'
            onClick={(e) => {
              e.stopPropagation();
              onViewObjectType();
            }}
          >
            <ArrowRight className='size-3.5' />
          </Button>
        )}
      </div>
    </div>
  );
}

export default memo(TableListItemWithAI);
