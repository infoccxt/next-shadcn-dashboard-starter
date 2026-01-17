'use client';

import { useI18n } from '@/components/shared/i18n-provider';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import {
  Bars3Icon,
  EyeIcon,
  PencilSquareIcon,
  PlusIcon,
  TrashIcon
} from '@heroicons/react/24/outline';

const mockParameters = [
  { id: 'p1', name: 'Station Entrance Id', required: true, type: 'String' },
  { id: 'p2', name: 'Description', required: true, type: 'String' },
  { id: 'p3', name: 'Priority', required: true, type: 'String' },
  { id: 'p4', name: 'Comments', required: true, type: 'String' }
];

export function FormTab() {
  const { t } = useI18n();

  return (
    <div className='flex min-h-screen gap-6'>
      <div className='flex flex-1 flex-col gap-6 overflow-hidden'>
        <Card className='flex flex-1 flex-col overflow-hidden'>
          <CardHeader className='border-border shrink-0 border-b pb-3'>
            <div className='flex items-center justify-between'>
              <CardTitle className='text-base font-semibold'>
                {t('Form Content', '表单内容')}
              </CardTitle>
              <Button variant='outline' size='sm' className='h-8'>
                <PlusIcon className='mr-1 h-3.5 w-3.5' />
                {t('Add parameter', '添加新参数')}
              </Button>
            </div>
          </CardHeader>
          <CardContent className='bg-muted/5 flex-1 overflow-y-auto p-0'>
            <div className='divide-border border-border bg-background divide-y border-b'>
              {mockParameters.map((param) => (
                <div
                  key={param.id}
                  className='hover:bg-muted/30 group flex cursor-move items-center justify-between p-4'
                >
                  <div className='flex items-center gap-3'>
                    <Bars3Icon className='text-muted-foreground h-5 w-5 cursor-grab' />
                    <div>
                      <p className='text-foreground text-sm font-medium'>
                        {param.name}
                      </p>
                      <div className='mt-1 flex items-center gap-2'>
                        <Badge
                          variant='secondary'
                          className='font-mono text-xs'
                        >
                          {param.type}
                        </Badge>
                        {param.required && (
                          <Badge
                            variant='outline'
                            className='border-destructive/20 text-destructive bg-destructive/5 text-xs'
                          >
                            {t('Required', '必填')}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className='flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100'>
                    <Button variant='ghost' size='icon' className='h-8 w-8'>
                      <PencilSquareIcon className='h-4 w-4' />
                    </Button>
                    <Button
                      variant='ghost'
                      size='icon'
                      className='text-destructive hover:text-destructive h-8 w-8'
                    >
                      <TrashIcon className='h-4 w-4' />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className='p-6'>
              <h3 className='mb-4 text-sm font-semibold'>
                {t('Submission Options', '提交选项')}
              </h3>
              <div className='border-border bg-card flex items-center justify-between rounded-lg border p-4'>
                <div className='space-y-0.5'>
                  <Label className='text-base'>
                    {t('Allow Undo', '允许撤销')}
                  </Label>
                  <p className='text-muted-foreground text-xs'>
                    {t(
                      'Allow users to undo this action after submission (Not in Phase 1)',
                      '允许用户在提交后撤销此操作（第一期不实现）'
                    )}
                  </p>
                </div>
                <Switch disabled checked={false} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className='flex w-96 shrink-0 flex-col'>
        <div className='bg-card border-border flex flex-1 flex-col overflow-hidden rounded-lg border shadow-lg'>
          <div className='bg-muted/30 border-border flex items-center justify-between border-b p-3'>
            <div className='text-muted-foreground flex items-center gap-2 text-sm font-medium'>
              <EyeIcon className='h-4 w-4' />
              {t('Form Preview', '表单预览')}
            </div>
            <div className='flex gap-1.5'>
              <div className='bg-border h-2.5 w-2.5 rounded-full' />
              <div className='bg-border h-2.5 w-2.5 rounded-full' />
              <div className='bg-border h-2.5 w-2.5 rounded-full' />
            </div>
          </div>

          <div className='bg-background flex-1 overflow-y-auto p-6'>
            <div className='space-y-6'>
              <div className='space-y-1'>
                <h2 className='text-foreground text-lg font-bold'>
                  [Gena] Modify Issue Priority
                </h2>
                <p className='text-muted-foreground text-xs'>
                  Subway Station Entrance Issues
                </p>
              </div>

              <div className='space-y-4'>
                {mockParameters.map((param) => (
                  <div key={param.id} className='space-y-1.5'>
                    <Label className='text-sm font-medium'>
                      {param.name}{' '}
                      {param.required && (
                        <span className='text-destructive'>*</span>
                      )}
                    </Label>
                    {param.name === 'Comments' ? (
                      <Textarea
                        placeholder={t('Enter comments...', '输入备注...')}
                        className='resize-none'
                      />
                    ) : (
                      <Input
                        placeholder={`${t('Enter', '输入')} ${param.name.toLowerCase()}...`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className='border-border bg-muted/10 flex justify-end gap-3 border-t p-4'>
            <Button variant='outline'>{t('Cancel', '取消')}</Button>
            <Button>{t('Submit', '提交')}</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
