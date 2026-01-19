'use client';

import { useI18n } from '@/components/shared/i18n-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import {
  getObjectInstancesByType,
  getPropertiesByObjectTypeId
} from '@/mocks/ontology';
import type { ObjectTypeDataStatus } from '@/features/ontology/types';

interface DataPreviewTableProps {
  objectTypeId: string;
  dataStatus?: ObjectTypeDataStatus;
}

export function DataPreviewTable({
  objectTypeId,
  dataStatus
}: DataPreviewTableProps) {
  const { t } = useI18n();
  const { items: instances } = getObjectInstancesByType(objectTypeId);
  const { items: properties } = getPropertiesByObjectTypeId(objectTypeId);

  if (!instances || instances.length === 0 || !properties) return null;

  const getDataStatusIndicator = (status?: ObjectTypeDataStatus) => {
    if (!status) return null;

    const statusConfig = {
      Synced: {
        label: t('Data Synced', '数据已同步'),
        className: 'bg-success/10 text-success border-success/20'
      },
      Syncing: {
        label: t('Data Syncing', '数据同步中'),
        className: 'bg-info/10 text-info border-info/20'
      },
      NotSynced: {
        label: t('Data Not Synced', '数据未同步'),
        className: 'bg-muted text-muted-foreground border-border'
      },
      Failed: {
        label: t('Data Sync Failed', '数据同步失败'),
        className: 'bg-destructive/10 text-destructive border-destructive/20'
      }
    };

    const config = statusConfig[status];
    return (
      <Badge variant='outline' className={config.className}>
        {config.label}
      </Badge>
    );
  };

  return (
    <Card>
      <CardHeader className='border-border border-b pb-3'>
        <div className='flex items-center justify-between'>
          <CardTitle className='text-base font-semibold'>
            {t('Data Preview', '数据预览')}
          </CardTitle>
          {getDataStatusIndicator(dataStatus)}
        </div>
      </CardHeader>
      <CardContent className='p-0'>
        <Table>
          <TableHeader>
            <TableRow>
              {properties.map((prop) => (
                <TableHead key={prop.apiName} className='capitalize'>
                  {prop.name}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {instances.map((instance, idx) => (
              <TableRow key={idx}>
                {properties.map((prop) => (
                  <TableCell key={`${idx}-${prop.apiName}`}>
                    {String(instance[prop.apiName] ?? '-')}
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
