'use client';

import { useI18n } from '@/components/shared/i18n-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { getOntologyObjects } from '@/mocks/ontology';

export function DataPreviewTable() {
  const { t } = useI18n();
  const { items } = getOntologyObjects();

  if (!items || items.length === 0) return null;

  const headers = Object.keys(items[0]).filter((key) => key !== 'id');

  return (
    <Card>
      <CardHeader className='border-border border-b pb-3'>
        <CardTitle className='text-base font-semibold'>
          {t('Data Preview')}
        </CardTitle>
      </CardHeader>
      <CardContent className='p-0'>
        <Table>
          <TableHeader>
            <TableRow>
              {headers.map((header) => (
                <TableHead key={header} className='capitalize'>
                  {header.replace(/([A-Z])/g, ' $1').trim()}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                {headers.map((header) => (
                  // @ts-ignore: Dynamic access
                  <TableCell key={`${item.id}-${header}`}>
                    {/* @ts-ignore: Dynamic access */}
                    {item[header]}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
