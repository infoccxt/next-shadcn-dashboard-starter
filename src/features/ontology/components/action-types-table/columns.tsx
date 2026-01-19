'use client';

import {
  TableBadge,
  TableDate,
  TableDescription,
  TablePrimaryText
} from '@/components/shared/table-styles';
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
        defaultTitle='Name'
      />
    ),
    cell: ({ row, cell }) => {
      return (
        <TablePrimaryText onClick={() => onRowClick?.(row.original.id)}>
          {cell.getValue<string>()}
        </TablePrimaryText>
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
        defaultTitle='Kind'
      />
    ),
    cell: ({ cell }) => (
      <TableBadge variant='default'>{cell.getValue<string>()}</TableBadge>
    )
  },
  {
    id: 'objectTypeName',
    accessorKey: 'objectTypeName',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.actionTypes.columns.objectType'
        defaultTitle='Object Type'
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
        defaultTitle='Status'
      />
    ),
    cell: ({ cell }) => {
      const status = cell.getValue<string>();
      return (
        <TableBadge variant={status === 'Active' ? 'active' : 'inactive'}>
          {status}
        </TableBadge>
      );
    }
  },
  {
    id: 'description',
    accessorKey: 'description',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.actionTypes.columns.description'
        defaultTitle='Description'
      />
    ),
    cell: ({ cell }) => (
      <TableDescription>{cell.getValue<string>()}</TableDescription>
    )
  },
  {
    id: 'createdAt',
    accessorKey: 'createdAt',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.actionTypes.columns.created'
        defaultTitle='Created'
      />
    ),
    cell: ({ cell }) => <TableDate date={cell.getValue<string>()} />
  }
];
