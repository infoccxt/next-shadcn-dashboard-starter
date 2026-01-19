'use client';

import {
  TableAction,
  TableDate,
  TableDescription,
  TableIcon,
  TablePrimaryText,
  TableTechId
} from '@/components/shared/table-styles';
import { DataTableColumnHeader } from '@/components/ui/table/data-table-column-header';
import { useI18n } from '@/components/shared/i18n-provider';
import { ObjectType } from '@/features/ontology/types';
import { Column, ColumnDef } from '@tanstack/react-table';
import {
  Server,
  Network,
  Building2,
  Cable,
  Router,
  Monitor,
  Database,
  LucideIcon
} from 'lucide-react';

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

function ActionsHeader() {
  const { t } = useI18n();
  return (
    <span className='text-muted-foreground text-xs font-medium'>
      {t('templates.list.columns.actions', '操作')}
    </span>
  );
}

const getIconByType = (icon?: string, color?: string) => {
  const iconMap: Record<string, LucideIcon> = {
    'network-switch': Network,
    server: Server,
    datacenter: Building2,
    cable: Cable,
    interface: Router,
    system: Monitor
  };

  const IconComponent = iconMap[icon || 'system'] || Database;

  return <TableIcon icon={IconComponent} color={color} />;
};

export const createObjectTypeColumns = (actions?: {
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}): ColumnDef<ObjectType>[] => [
  {
    id: 'name',
    accessorKey: 'name',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.objectTypes.columns.name'
      />
    ),
    cell: ({ row, cell }) => {
      const name = cell.getValue<string>();
      const icon = row.original.icon;
      const color = row.original.color;

      return (
        <div className='flex items-center gap-2'>
          {getIconByType(icon, color)}
          <TablePrimaryText onClick={() => actions?.onView?.(row.original.id)}>
            {name}
          </TablePrimaryText>
        </div>
      );
    }
  },
  {
    id: 'apiName',
    accessorKey: 'apiName',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.objectTypes.columns.identifier'
      />
    ),
    cell: ({ cell }) => <TableTechId>{cell.getValue<string>()}</TableTechId>
  },
  {
    id: 'description',
    accessorKey: 'description',
    header: ({ column }) => (
      <SortableHeader
        column={column}
        labelKey='ontology.objectTypes.columns.description'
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
        labelKey='ontology.actionTypes.columns.createdAt'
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
