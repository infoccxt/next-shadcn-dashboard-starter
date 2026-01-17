'use client';

import { Badge } from '@/components/ui/badge';
import { DataTableColumnHeader } from '@/components/ui/table/data-table-column-header';
import { useI18n } from '@/components/shared/i18n-provider';
import { Attribute } from '@/features/ontology/types';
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

export const createPropertyColumns = (
  onRowClick?: (id: string) => void
): ColumnDef<Attribute>[] => [
  {
    id: 'name',
    accessorKey: 'name',
    header: ({ column }) => (
      <SortableHeader column={column} labelKey='Name' defaultTitle='名称' />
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
        labelKey='API Name'
        defaultTitle='API 名称'
      />
    ),
    cell: ({ cell }) => (
      <span className='font-mono text-sm'>{cell.getValue<string>()}</span>
    )
  },
  {
    id: 'dataType',
    accessorKey: 'dataType',
    header: ({ column }) => (
      <SortableHeader column={column} labelKey='Type' defaultTitle='类型' />
    ),
    cell: ({ cell }) => (
      <Badge variant='outline'>{cell.getValue<string>()}</Badge>
    )
  },
  {
    id: 'required',
    accessorKey: 'required',
    header: ({ column }) => (
      <SortableHeader column={column} labelKey='Required' defaultTitle='必填' />
    ),
    cell: ({ cell }) => (
      <span className='text-sm'>{cell.getValue<boolean>() ? '是' : '否'}</span>
    )
  },
  {
    id: 'isPrimaryKey',
    accessorKey: 'isPrimaryKey',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='Primary Key'
        defaultTitle='主键'
      />
    ),
    cell: ({ cell }) => (cell.getValue<boolean>() ? <Badge>PK</Badge> : null)
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: ({ column }) => (
      <SortableHeader column={column} labelKey='Status' defaultTitle='状态' />
    ),
    cell: ({ cell }) => <StatusBadge status={cell.getValue<string>()} />
  }
];
