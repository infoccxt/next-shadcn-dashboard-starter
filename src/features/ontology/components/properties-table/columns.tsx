'use client';

import {
  TableBadge,
  TablePrimaryText,
  TableTechId
} from '@/components/shared/table-styles';
import { DataTableColumnHeader } from '@/components/ui/table/data-table-column-header';
import { useI18n } from '@/components/shared/i18n-provider';
import { Attribute } from '@/features/ontology/types';
import { Column, ColumnDef } from '@tanstack/react-table';

function SortableHeader<TData>({
  column,
  labelKey
}: {
  column: Column<TData, unknown>;
  labelKey: string;
}) {
  const { t } = useI18n();
  return <DataTableColumnHeader column={column} title={t(labelKey)} />;
}

export const createPropertyColumns = (
  onRowClick?: (id: string) => void
): ColumnDef<Attribute>[] => [
  {
    id: 'name',
    accessorKey: 'name',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.properties.columns.name'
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
    id: 'apiName',
    accessorKey: 'apiName',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.properties.columns.apiName'
      />
    ),
    cell: ({ cell }) => <TableTechId>{cell.getValue<string>()}</TableTechId>
  },
  {
    id: 'dataType',
    accessorKey: 'dataType',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.properties.columns.type'
      />
    ),
    cell: ({ cell }) => (
      <TableBadge variant='default'>{cell.getValue<string>()}</TableBadge>
    )
  },
  {
    id: 'required',
    accessorKey: 'required',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.properties.columns.required'
      />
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
        labelKey='ontology.properties.columns.primaryKey'
      />
    ),
    cell: ({ cell }) =>
      cell.getValue<boolean>() ? (
        <TableBadge variant='default'>PK</TableBadge>
      ) : null
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.properties.columns.status'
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
  }
];
