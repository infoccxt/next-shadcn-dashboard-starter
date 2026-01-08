import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/components/shared/i18n-provider';

type Activity = {
  id: string;
  action: string;
  actor: string;
  timestamp: string;
  status: 'success' | 'warning' | 'info';
};

export function ActivityTable({ activity }: { activity: Activity[] }) {
  const { t } = useI18n();
  if (!activity.length) {
    return (
      <div className='bg-card text-muted-foreground rounded-lg border p-6 text-center text-sm'>
        {t('templates.detail.emptyActivity')}
      </div>
    );
  }

  return (
    <div className='bg-card rounded-lg border p-0 shadow-sm'>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Action</TableHead>
            <TableHead>Actor</TableHead>
            <TableHead>{t('templates.list.columns.status')}</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className='text-right'>
              {t('templates.list.columns.actions')}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {activity.map((item) => (
            <TableRow key={item.id}>
              <TableCell className='font-medium'>{item.action}</TableCell>
              <TableCell>{item.actor}</TableCell>
              <TableCell>
                <Badge variant='outline' className='capitalize'>
                  {item.status}
                </Badge>
              </TableCell>
              <TableCell>{new Date(item.timestamp).toLocaleString()}</TableCell>
              <TableCell className='text-right'>
                <div className='flex items-center justify-end gap-1'>
                  <Button variant='ghost' size='sm' className='h-8 px-2'>
                    {t('common.view')}
                  </Button>
                  <Button variant='ghost' size='sm' className='h-8 px-2'>
                    {t('templates.detail.actions.retry')}
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
