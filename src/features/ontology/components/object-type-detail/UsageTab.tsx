'use client';

import { useI18n } from '@/components/shared/i18n-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function UsageTab() {
  const { t } = useI18n();

  const metrics = [
    {
      label: t('Reads', '读取次数'),
      value: '1,234',
      sub: t('Load requests', '加载请求')
    },
    {
      label: t('Writes', '写入次数'),
      value: '567',
      sub: t('Edit requests', '编辑请求')
    },
    {
      label: t('Interactions', '交互次数'),
      value: '1,801',
      sub: t('Total reads + writes', '总读写次数')
    },
    {
      label: t('Active users', '活跃用户'),
      value: '42',
      sub: t('Unique users', '独立用户')
    }
  ];

  const apps = [
    { name: 'Workshop App', reads: 523, writes: 234, users: 18 },
    { name: 'Object Explorer', reads: 456, writes: 0, users: 12 },
    { name: 'Analytics Dashboard', reads: 255, writes: 333, users: 12 }
  ];

  return (
    <div className='space-y-6'>
      <Card>
        <CardHeader>
          <CardTitle className='text-foreground text-sm font-semibold'>
            {t('Usage metrics', '使用指标')}
          </CardTitle>
          <p className='text-muted-foreground text-xs'>
            {t('Usage data for the last 30 days', '过去30天的使用数据')}
          </p>
        </CardHeader>
        <CardContent>
          <div className='mb-8 grid grid-cols-4 gap-4'>
            {metrics.map((m) => (
              <div
                key={m.label}
                className='border-border bg-muted/10 rounded-lg border p-4'
              >
                <div className='text-muted-foreground mb-1 text-xs font-semibold'>
                  {m.label}
                </div>
                <div className='text-foreground text-2xl font-bold'>
                  {m.value}
                </div>
                <div className='text-muted-foreground/70 mt-1 text-xs'>
                  {m.sub}
                </div>
              </div>
            ))}
          </div>

          <div className='space-y-4'>
            <h3 className='text-foreground text-sm font-semibold'>
              {t('Usage by application', '按应用统计')}
            </h3>
            <div className='border-border overflow-hidden rounded-lg border'>
              <table className='min-w-full text-xs'>
                <thead className='bg-muted/20 border-border border-b'>
                  <tr>
                    <th className='text-muted-foreground px-4 py-3 text-left font-semibold uppercase'>
                      {t('Application', '应用')}
                    </th>
                    <th className='text-muted-foreground px-4 py-3 text-left font-semibold uppercase'>
                      {t('Reads', '读取')}
                    </th>
                    <th className='text-muted-foreground px-4 py-3 text-left font-semibold uppercase'>
                      {t('Writes', '写入')}
                    </th>
                    <th className='text-muted-foreground px-4 py-3 text-left font-semibold uppercase'>
                      {t('Users', '用户')}
                    </th>
                  </tr>
                </thead>
                <tbody className='divide-border bg-card divide-y'>
                  {apps.map((app, i) => (
                    <tr
                      key={app.name}
                      className={i % 2 === 0 ? 'bg-background' : 'bg-muted/5'}
                    >
                      <td className='text-foreground px-4 py-3 font-medium'>
                        {app.name}
                      </td>
                      <td className='text-muted-foreground px-4 py-3'>
                        {app.reads}
                      </td>
                      <td className='text-muted-foreground px-4 py-3'>
                        {app.writes}
                      </td>
                      <td className='text-muted-foreground px-4 py-3'>
                        {app.users}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
