'use client';

import { Badge } from '@/components/ui/badge';
import { DataTableColumnHeader } from '@/components/ui/table/data-table-column-header';
import { useI18n } from '@/components/shared/i18n-provider';
import { ActionType } from '@/features/ontology/types';
import { Column, ColumnDef } from '@tanstack/react-table';

function SortableHeader<TData>({
  column,
  labelKey,
  defaultTitle
}: {
  column: Column<TData, unknown>;
  labelKey: string;
  defaultTitle: string;
}) {
  const { t } = useI18n();
  return (
    <DataTableColumnHeader column={column} title={t(labelKey, defaultTitle)} />
  );
}

function StatusBadge({ status }: { status: string }) {
  return (
    <Badge variant={status === 'Active' ? 'secondary' : 'outline'}>
      {status}
    </Badge>
  );
}

export const createActionTypeColumns = (
  onRowClick?: (id: string) => void
): ColumnDef<ActionType>[] => [
  {
    id: 'name',
    accessorKey: 'name',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.actionTypes.columns.name'
        defaultTitle='名称'
      />
    ),
    cell: ({ row, cell }) => {
      return (
        <button
          onClick={() => onRowClick?.(row.original.id)}
          className='hover:text-primary flex items-center gap-2 text-left'
        >
          <span className='text-sm font-medium'>{cell.getValue<string>()}</span>
        </button>
      );
    }
  },
  {
    id: 'kind',
    accessorKey: 'kind',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.actionTypes.columns.kind'
        defaultTitle='类型'
      />
    ),
    cell: ({ cell }) => (
      <Badge variant='outline'>{cell.getValue<string>()}</Badge>
    )
  },
  {
    id: 'objectTypeName',
    accessorKey: 'objectTypeName',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.actionTypes.columns.objectType'
        defaultTitle='对象类型'
      />
    ),
    cell: ({ cell }) => (
      <span className='text-sm'>{cell.getValue<string>() || '—'}</span>
    )
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.actionTypes.columns.status'
        defaultTitle='状态'
      />
    ),
    cell: ({ cell }) => <StatusBadge status={cell.getValue<string>()} />
  },
  {
    id: 'description',
    accessorKey: 'description',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.actionTypes.columns.description'
        defaultTitle='描述'
      />
    ),
    cell: ({ cell }) => (
      <span className='text-muted-foreground block max-w-xs truncate text-sm'>
        {cell.getValue<string>() || '—'}
      </span>
    )
  },
  {
    id: 'createdAt',
    accessorKey: 'createdAt',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.actionTypes.columns.created'
        defaultTitle='创建时间'
      />
    ),
    cell: ({ cell }) => (
      <span className='text-sm'>
        {new Date(cell.getValue<string>()).toLocaleDateString()}
      </span>
    )
  }
];
