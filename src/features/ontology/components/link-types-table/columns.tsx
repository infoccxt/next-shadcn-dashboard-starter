'use client';

import {
  TableBadge,
  TableDate,
  TablePrimaryText
} from '@/components/shared/table-styles';
import { DataTableColumnHeader } from '@/components/ui/table/data-table-column-header';
import { useI18n } from '@/components/shared/i18n-provider';
import { LinkType } from '@/features/ontology/types';
import { Column, ColumnDef } from '@tanstack/react-table';
import { RelationshipVisualIcon } from '@/features/ontology/components/shared/RelationshipVisualIcon';
import { ObjectTypeBadge } from '@/features/ontology/components/shared/ObjectTypeBadge';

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

export const createLinkTypeColumns = (
  onRowClick?: (id: string) => void
): ColumnDef<LinkType>[] => [
  {
    id: 'relationship',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.linkTypes.columns.name'
      />
    ),
    cell: ({ row }) => {
      const { sourceObjectType, sourceObjectTypeIcon, sourceObjectTypeColor } =
        row.original;
      const { targetObjectType, targetObjectTypeIcon, targetObjectTypeColor } =
        row.original;
      const { cardinality } = row.original;

      return (
        <div className='flex items-center gap-2'>
          <ObjectTypeBadge
            name={sourceObjectType}
            icon={sourceObjectTypeIcon}
            color={sourceObjectTypeColor}
            size='sm'
          />
          <RelationshipVisualIcon type={cardinality} />
          <ObjectTypeBadge
            name={targetObjectType}
            icon={targetObjectTypeIcon}
            color={targetObjectTypeColor}
            size='sm'
          />
        </div>
      );
    }
  },
  {
    id: 'name',
    accessorKey: 'name',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.linkTypes.columns.linkName'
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
    id: 'cardinality',
    accessorKey: 'cardinality',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.linkTypes.columns.cardinality'
      />
    ),
    cell: ({ cell }) => {
      const type = cell.getValue<string>();
      return <span className='text-muted-foreground text-xs'>{type}</span>;
    }
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.linkTypes.columns.status'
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
    id: 'createdAt',
    accessorKey: 'createdAt',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.linkTypes.columns.createdAt'
      />
    ),
    cell: ({ cell }) => <TableDate date={cell.getValue<string>()} />
  }
];
