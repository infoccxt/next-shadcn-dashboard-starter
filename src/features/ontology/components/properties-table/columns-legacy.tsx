'use client';

import { Badge } from '@/components/ui/badge';
import { DataTableColumnHeader } from '@/components/ui/table/data-table-column-header';
import { useI18n } from '@/components/shared/i18n-provider';
import type { OntologyProperty } from '@/mocks/ontology';
import { Column, ColumnDef } from '@tanstack/react-table';
import { KeyIcon, BookmarkIcon } from '@heroicons/react/24/outline';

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

export const createPropertyColumnsLegacy = (
  onRowClick?: (id: string) => void
): ColumnDef<OntologyProperty>[] => [
  {
    id: 'name',
    accessorKey: 'name',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.properties.columns.name'
        defaultTitle='属性名称'
      />
    ),
    cell: ({ row, cell }) => {
      return (
        <button
          onClick={() => onRowClick?.(row.original.id)}
          className='hover:text-primary flex items-center gap-2 text-left'
        >
          <div className='border-input bg-muted text-muted-foreground flex h-5 w-5 items-center justify-center rounded border text-xs font-medium'>
            {row.original.objectType[0] ?? '?'}
          </div>
          <span className='text-sm font-medium'>{cell.getValue<string>()}</span>
        </button>
      );
    }
  },
  {
    id: 'objectType',
    accessorKey: 'objectType',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.objectTypes.columns.name'
        defaultTitle='对象类型'
      />
    ),
    cell: ({ cell }) => (
      <span className='text-sm'>{cell.getValue<string>()}</span>
    )
  },
  {
    id: 'type',
    accessorKey: 'type',
    header: ({ column }) => (
      <SortableHeader column={column} labelKey='Type' defaultTitle='类型' />
    ),
    cell: ({ cell }) => (
      <Badge variant='outline'>{cell.getValue<string>()}</Badge>
    )
  },
  {
    id: 'badges',
    header: ({ column }) => (
      <SortableHeader column={column} labelKey='Badges' defaultTitle='标记' />
    ),
    cell: ({ row }) => (
      <div className='flex flex-wrap gap-1'>
        {row.original.isPrimaryKey && (
          <span className='bg-chart-3/20 text-chart-3 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium'>
            <KeyIcon className='h-3 w-3' />
            Primary key
          </span>
        )}
        {row.original.isTitle && (
          <span className='bg-chart-4/20 text-chart-4 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium'>
            <BookmarkIcon className='h-3 w-3' />
            Title
          </span>
        )}
      </div>
    )
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: ({ column }) => (
      <SortableHeader column={column} labelKey='Status' defaultTitle='状态' />
    ),
    cell: ({ cell }) => {
      const status = cell.getValue<string>();
      return (
        <Badge variant={status === 'Active' ? 'secondary' : 'outline'}>
          {status}
        </Badge>
      );
    }
  }
];
