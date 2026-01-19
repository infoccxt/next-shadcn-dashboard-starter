'use client';

import {
  TableBadge,
  TableAction,
  TableDate
} from '@/components/shared/table-styles';
import { DataTableColumnHeader } from '@/components/ui/table/data-table-column-header';
import { useI18n } from '@/components/shared/i18n-provider';
import type { OntologyProperty } from '@/mocks/ontology';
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

function ActionsHeader() {
  const { t } = useI18n();
  return (
    <span className='text-muted-foreground text-xs font-medium'>
      {t('templates.list.columns.actions', '操作')}
    </span>
  );
}

export const createPropertyColumnsLegacy = (actions?: {
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}): ColumnDef<OntologyProperty>[] => [
  {
    id: 'name',
    accessorKey: 'name',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.properties.columns.name'
        defaultTitle='Name'
      />
    ),
    cell: ({ row }) => <span className='text-sm'>{row.original.name}</span>
  },
  {
    id: 'objectTypeName',
    accessorKey: 'objectType',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.properties.columns.objectType'
        defaultTitle='Object Type'
      />
    ),
    cell: ({ cell }) => (
      <span className='text-sm'>{cell.getValue<string>()}</span>
    )
  },
  {
    id: 'dataType',
    accessorKey: 'dataType',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.properties.columns.dataType'
        defaultTitle='Data Type'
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
        defaultTitle='Required'
      />
    ),
    cell: ({ cell }) => (
      <span className='text-sm'>{cell.getValue<boolean>() ? '是' : '否'}</span>
    )
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.properties.columns.status'
        defaultTitle='Status'
      />
    ),
    cell: ({ cell }) => {
      const status = cell.getValue<string>();
      return (
        <TableBadge variant={status === 'Active' ? 'active' : 'inactive'}>
          {status === 'Active' ? '活跃' : '实验性'}
        </TableBadge>
      );
    }
  },
  {
    id: 'createdAt',
    accessorKey: 'createdAt',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.properties.columns.createdAt'
        defaultTitle='Created At'
      />
    ),
    cell: ({ cell }) => <TableDate date={cell.getValue<string>()} />
  },
  {
    id: 'actions',
    header: () => <ActionsHeader />,
    cell: ({ row }) => (
      <div className='flex items-center justify-end gap-2'>
        <TableAction onClick={() => actions?.onView?.(row.original.id)}>
          查看
        </TableAction>
        <TableAction onClick={() => actions?.onEdit?.(row.original.id)}>
          编辑
        </TableAction>
        <TableAction onClick={() => actions?.onDelete?.(row.original.id)}>
          删除
        </TableAction>
      </div>
    ),
    size: 150,
    minSize: 150,
    maxSize: 150
  }
];
