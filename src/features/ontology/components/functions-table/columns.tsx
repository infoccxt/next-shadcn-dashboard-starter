'use client';

import {
  TableBadge,
  TableDate,
  TablePrimaryText,
  TableTechId
} from '@/components/shared/table-styles';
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
    id: 'apiName',
    accessorKey: 'apiName',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.functions.columns.apiName'
        defaultTitle='API Name'
      />
    ),
    cell: ({ cell }) => <TableTechId>{cell.getValue<string>()}</TableTechId>
  },
  {
    id: 'version',
    accessorKey: 'version',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.functions.columns.version'
        defaultTitle='Version'
      />
    ),
    cell: ({ cell }) => (
      <TableBadge variant='default'>{cell.getValue<string>()}</TableBadge>
    )
  },
  {
    id: 'outputType',
    accessorKey: 'outputType',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.functions.columns.outputType'
        defaultTitle='Output Type'
      />
    ),
    cell: ({ cell }) => <TableTechId>{cell.getValue<string>()}</TableTechId>
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.functions.columns.status'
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
    id: 'updatedAt',
    accessorKey: 'updatedAt',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.functions.columns.updatedAt'
        defaultTitle='Updated At'
      />
    ),
    cell: ({ cell }) => <TableDate date={cell.getValue<string>()} />
  }
];
