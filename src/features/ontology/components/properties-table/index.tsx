'use client';

import { useState, useMemo, useCallback } from 'react';
import { useI18n } from '@/components/shared/i18n-provider';
import { DataTablePagination } from '@/components/ui/table/data-table-pagination';
import { DataTableViewOptions } from '@/components/ui/table/data-table-view-options';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import {
  Table,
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

type PropertiesTableParams<TData, TValue> = {
  data: TData[];
  columns: ColumnDef<TData, TValue>[];
  totalItems?: number;
  stickyHeader?: boolean;
};

export function PropertiesTable<TData, TValue>({
  data,
  columns,
  totalItems,
  stickyHeader = false
}: PropertiesTableParams<TData, TValue>) {
  const { t } = useI18n();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 20
  });

  const objectTypes = useMemo(() => {
    const types = new Set<string>();
    data.forEach((item: any) => {
      if (item.objectType) {
        types.add(item.objectType);
      }
    });
    return Array.from(types).sort();
  }, [data]);

  const [objectTypeFilter, setObjectTypeFilter] = useState<string>(() => {
    return objectTypes.length > 0 ? objectTypes[0] : '';
  });

  const filteredData = useMemo(() => {
    if (!objectTypeFilter) {
      return data;
    }
    return data.filter((item: any) => item.objectType === objectTypeFilter);
  }, [data, objectTypeFilter]);

  const isManualPagination = typeof totalItems === 'number';
  const effectiveTotal = totalItems ?? filteredData.length;

  const table = useReactTable({
    data: filteredData,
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

  const handleFilterChange = useCallback((value: string) => {
    setObjectTypeFilter(value);
  }, []);

  return (
    <div className='flex flex-1 flex-col gap-2'>
      <div className='flex w-full flex-wrap items-center gap-2'>
        <Select value={objectTypeFilter} onValueChange={handleFilterChange}>
          <SelectTrigger className='h-9 w-48'>
            <SelectValue
              placeholder={t(
                'ontology.properties.filterByObjectType',
                '筛选对象类型'
              )}
            />
          </SelectTrigger>
          <SelectContent className='max-h-80'>
            {objectTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input
          placeholder={t('ontology.properties.searchPlaceholder')}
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

      <div className='bg-card overflow-hidden rounded-lg border shadow-sm'>
        <Table>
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
                    <TableCell key={cell.id}>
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
                  {t('ontology.properties.empty')}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className='px-2'>
        <DataTablePagination table={table} />
      </div>
    </div>
  );
}
