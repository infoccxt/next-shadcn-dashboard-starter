import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { useI18n } from '@/components/shared/i18n-provider';

type RelatedItem = {
  id: string;
  name: string;
  relation: string;
  category: string;
  status: 'active' | 'draft' | 'archived';
};

export function RelatedList({ related }: { related: RelatedItem[] }) {
  const { t } = useI18n();
  if (!related.length) {
    return (
      <div className='bg-card text-muted-foreground rounded-lg border p-6 text-center text-sm'>
        {t('templates.detail.emptyRelated')}
      </div>
    );
  }

  return (
    <div className='bg-card rounded-lg border p-0 shadow-sm'>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Relation</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>{t('templates.list.columns.status')}</TableHead>
            <TableHead className='text-right'>
              {t('templates.list.columns.actions')}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {related.map((item) => (
            <TableRow key={item.id}>
              <TableCell className='font-medium'>{item.name}</TableCell>
              <TableCell>{item.relation}</TableCell>
              <TableCell>
                <Badge variant='outline' className='capitalize'>
                  {item.category}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant='secondary' className='capitalize'>
                  {item.status}
                </Badge>
              </TableCell>
              <TableCell className='text-right'>
                <div className='flex items-center justify-end gap-1'>
                  <Button variant='ghost' size='sm' className='h-8 px-2'>
                    {t('common.view')}
                  </Button>
                  <Button variant='ghost' size='sm' className='h-8 px-2'>
                    {t('common.edit')}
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
