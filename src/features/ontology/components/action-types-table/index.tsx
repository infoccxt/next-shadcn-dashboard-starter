'use client';
import { useState } from 'react';
import { useI18n } from '@/components/shared/i18n-provider';
import { DataTablePagination } from '@/components/ui/table/data-table-pagination';
import { DataTableViewOptions } from '@/components/ui/table/data-table-view-options';
import { Input } from '@/components/ui/input';
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnFiltersState,
  type PaginationState,
  type SortingState,
  type VisibilityState,
  type RowSelectionState
} from '@tanstack/react-table';

type ActionTypesTableParams<TData, TValue> = {
  data: TData[];
  columns: ColumnDef<TData, TValue>[];
  totalItems?: number;
  stickyHeader?: boolean;
};

export function ActionTypesTable<TData, TValue>({
  data,
  columns,
  totalItems,
  stickyHeader = false
}: ActionTypesTableParams<TData, TValue>) {
  const { t } = useI18n();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  });

  const isManualPagination = typeof totalItems === 'number';
  const effectiveTotal = totalItems ?? data.length;

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      pagination
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: isManualPagination,
    rowCount: isManualPagination ? effectiveTotal : undefined,
    pageCount: isManualPagination
      ? Math.max(
          1,
          Math.ceil(effectiveTotal / Math.max(1, pagination.pageSize))
        )
      : undefined
  });

  return (
    <div className='flex flex-1 flex-col gap-2'>
      <div className='flex w-full flex-wrap items-center gap-2'>
        <Input
          placeholder={t('ontology.actionTypes.columns.name')}
          className='h-9 min-w-56 flex-1'
          value={(table.getColumn('name')?.getFilterValue() as string) ?? ''}
          onChange={(event) =>
            table.getColumn('name')?.setFilterValue(event.target.value)
          }
        />
        <div className='flex items-center gap-2'>
          <DataTableViewOptions table={table} />
        </div>
      </div>

      <div className='w-full flex-1 overflow-x-auto rounded-lg border'>
        <table data-slot='table' className='w-full caption-bottom text-sm'>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    colSpan={header.colSpan}
                    className={
                      stickyHeader ? 'bg-muted sticky top-0 z-20' : undefined
                    }
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                  className='hover:bg-muted cursor-pointer'
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={
                        cell.column.id === 'name'
                          ? 'max-w-xs'
                          : cell.column.id === 'operation'
                            ? 'max-w-sm'
                            : undefined
                      }
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={table.getAllColumns().length}
                  className='h-24 text-center'
                >
                  {t('ontology.actionTypes.empty')}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </table>
      </div>

      <div className='bg-background sticky bottom-0'>
        <DataTablePagination table={table} className='overflow-visible' />
      </div>
    </div>
  );
}
