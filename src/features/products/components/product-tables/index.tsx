'use client';

import { useMemo, useState } from 'react';
import { useI18n } from '@/components/shared/i18n-provider';
import { DataTablePagination } from '@/components/ui/table/data-table-pagination';
import { DataTableViewOptions } from '@/components/ui/table/data-table-view-options';
import { DataTableFacetedFilter } from '@/components/ui/table/data-table-faceted-filter';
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

type ProductTableParams<TData, TValue> = {
  data: TData[];
  columns: ColumnDef<TData, TValue>[];
  totalItems?: number;
  stickyHeader?: boolean;
};
export function ProductTable<TData, TValue>({
  data,
  columns,
  totalItems,
  stickyHeader = false
}: ProductTableParams<TData, TValue>) {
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

  const categoryOptions = useMemo(() => {
    const set = new Set<string>();
    data.forEach((item) => {
      if (typeof item === 'object' && item !== null && 'category' in item) {
        const cat = (item as { category?: string }).category;
        if (cat) set.add(cat);
      }
    });
    return Array.from(set).map((value) => ({
      label: value.charAt(0).toUpperCase() + value.slice(1),
      value
    }));
  }, [data]);

  return (
    <div className='flex flex-1 flex-col gap-2'>
      <div className='flex w-full flex-wrap items-center gap-2'>
        <Input
          placeholder={t('templates.list.filterPlaceholder')}
          className='h-9 min-w-56 flex-1'
          value={(table.getColumn('name')?.getFilterValue() as string) ?? ''}
          onChange={(event) =>
            table.getColumn('name')?.setFilterValue(event.target.value)
          }
        />
        <div className='flex items-center gap-2'>
          {table.getColumn('category') && (
            <DataTableFacetedFilter
              column={table.getColumn('category')!}
              title={t('templates.list.filterCategory')}
              options={categoryOptions}
            />
          )}
          <DataTableViewOptions table={table} />
        </div>
      </div>

      <div className='w-full overflow-x-auto rounded-lg border'>
        <table
          data-slot='table'
          className='w-max min-w-full table-fixed caption-bottom text-sm'
        >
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
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={
                        cell.column.id === 'name'
                          ? 'max-w-0'
                          : cell.column.id === 'description'
                            ? 'max-w-0 truncate'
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
                  {t('templates.list.empty')}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </table>
      </div>

      <DataTablePagination table={table} className='overflow-visible' />
    </div>
  );
}
