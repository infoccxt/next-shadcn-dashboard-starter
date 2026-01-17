'use client';

import { Badge } from '@/components/ui/badge';
import { DataTableColumnHeader } from '@/components/ui/table/data-table-column-header';
import { useI18n } from '@/components/shared/i18n-provider';
import { Function } from '@/features/ontology/types';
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

export const createFunctionColumns = (
  onRowClick?: (id: string) => void
): ColumnDef<Function>[] => [
  {
    id: 'name',
    accessorKey: 'name',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.functions.columns.name'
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
    id: 'apiName',
    accessorKey: 'apiName',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.functions.columns.apiName'
        defaultTitle='API 名称'
      />
    ),
    cell: ({ cell }) => (
      <span className='font-mono text-sm'>{cell.getValue<string>()}</span>
    )
  },
  {
    id: 'version',
    accessorKey: 'version',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.functions.columns.version'
        defaultTitle='版本'
      />
    ),
    cell: ({ cell }) => (
      <Badge variant='outline'>{cell.getValue<string>()}</Badge>
    )
  },
  {
    id: 'outputType',
    accessorKey: 'outputType',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.functions.columns.outputType'
        defaultTitle='输出类型'
      />
    ),
    cell: ({ cell }) => (
      <span className='font-mono text-sm'>{cell.getValue<string>()}</span>
    )
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.functions.columns.status'
        defaultTitle='状态'
      />
    ),
    cell: ({ cell }) => <StatusBadge status={cell.getValue<string>()} />
  },
  {
    id: 'updatedAt',
    accessorKey: 'updatedAt',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.functions.columns.updatedAt'
        defaultTitle='更新时间'
      />
    ),
    cell: ({ cell }) => (
      <span className='text-sm'>
        {new Date(cell.getValue<string>()).toLocaleDateString()}
      </span>
    )
  }
];
