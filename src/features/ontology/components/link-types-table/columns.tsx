'use client';

import { Badge } from '@/components/ui/badge';
import { DataTableColumnHeader } from '@/components/ui/table/data-table-column-header';
import { useI18n } from '@/components/shared/i18n-provider';
import { LinkType } from '@/features/ontology/types';
import { Column, ColumnDef } from '@tanstack/react-table';
import { RelationshipVisualIcon } from '@/features/ontology/components/shared/RelationshipVisualIcon';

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

export const createLinkTypeColumns = (
  onRowClick?: (id: string) => void
): ColumnDef<LinkType>[] => [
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
    id: 'sourceObjectType',
    accessorKey: 'sourceObjectType',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='Source Object Type'
        defaultTitle='源对象类型'
      />
    ),
    cell: ({ cell }) => (
      <span className='text-sm'>{cell.getValue<string>()}</span>
    )
  },
  {
    id: 'targetObjectType',
    accessorKey: 'targetObjectType',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='Target Object Type'
        defaultTitle='目标对象类型'
      />
    ),
    cell: ({ cell }) => (
      <span className='text-sm'>{cell.getValue<string>()}</span>
    )
  },
  {
    id: 'cardinality',
    accessorKey: 'cardinality',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='Cardinality'
        defaultTitle='基数'
      />
    ),
    cell: ({ cell }) => {
      const type = cell.getValue<string>();
      return (
        <div className='flex items-center gap-2'>
          <RelationshipVisualIcon type={type} />
          <span className='text-muted-foreground text-xs'>{type}</span>
        </div>
      );
    }
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: ({ column }) => (
      <SortableHeader column={column} labelKey='Status' defaultTitle='状态' />
    ),
    cell: ({ cell }) => <StatusBadge status={cell.getValue<string>()} />
  },
  {
    id: 'createdAt',
    accessorKey: 'createdAt',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='Created At'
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
