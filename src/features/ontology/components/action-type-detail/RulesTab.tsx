'use client';

import { useI18n } from '@/components/shared/i18n-provider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  BoltIcon,
  ChevronDownIcon,
  CodeBracketIcon,
  PlusIcon,
  TrashIcon
} from '@heroicons/react/24/outline';

export function RulesTab() {
  const { t } = useI18n();

  const mappings = [
    {
      target: 'Id',
      source: t('Unique Identifier', '唯一标识符'),
      type: 'system'
    },
    {
      target: 'Station Entrance Id',
      source: 'Station Entrance Id',
      type: 'parameter'
    },
    { target: 'Description', source: 'Description', type: 'parameter' },
    { target: 'Priority', source: 'Priority', type: 'parameter' },
    { target: 'Comments', source: 'Comments', type: 'parameter' },
    {
      target: 'Submitted At',
      source: t('Current Time', '当前时间'),
      type: 'static'
    },
    {
      target: 'Submitted By',
      source: t('Current User', '当前用户'),
      type: 'static'
    }
  ];

  const tsCode = `import { Edits, OntologyEditFunction } from "@foundry/functions-api";
import { SubwayStationEntranceIssues } from "@foundry/ontology-api";

export class MyFunctions {
  @Edits(SubwayStationEntranceIssues)
  @OntologyEditFunction()
  async executeAction(subwayStationEntranceIssues: SubwayStationEntranceIssues, stationEntranceId: string, description: string, priority: string, comments: string): Promise<void> {
    // Modify Object
    subwayStationEntranceIssues.Id = generateUniqueId();
    subwayStationEntranceIssues.StationEntranceId = stationEntranceId;
    subwayStationEntranceIssues.Description = description;
    subwayStationEntranceIssues.Priority = priority;
    subwayStationEntranceIssues.Comments = comments;
    subwayStationEntranceIssues.SubmittedAt = "Current Time";
    subwayStationEntranceIssues.SubmittedBy = currentUser.name;
  }
}`;

  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <h2 className='text-foreground text-lg font-semibold'>
          {t('Rules', '规则')}
        </h2>
        <Button size='sm' className='h-8'>
          <PlusIcon className='mr-1 h-3.5 w-3.5' />
          {t('Add new rule', '添加新规则')}
        </Button>
      </div>

      <Card className='border-l-primary border-l-4'>
        <CardHeader className='border-border border-b pb-3'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <div className='bg-primary/10 text-primary flex h-8 w-8 items-center justify-center rounded-md'>
                <BoltIcon className='h-4 w-4' />
              </div>
              <div>
                <CardTitle className='text-base font-semibold'>
                  {t('Modify Object', '修改对象')}
                </CardTitle>
                <p className='text-muted-foreground text-xs'>
                  Subway Station Entrance Issues
                </p>
              </div>
            </div>
            <div className='flex items-center gap-2'>
              <Button
                variant='ghost'
                size='icon'
                className='text-muted-foreground h-8 w-8'
              >
                <TrashIcon className='h-4 w-4' />
              </Button>
              <Button
                variant='ghost'
                size='icon'
                className='text-muted-foreground h-8 w-8'
              >
                <ChevronDownIcon className='h-4 w-4' />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className='space-y-6 pt-6'>
          <div className='space-y-3'>
            <div className='flex items-center justify-between'>
              <h3 className='text-foreground text-sm font-medium'>
                {t('Properties Mapping', '属性映射')}
              </h3>
              <Button
                variant='ghost'
                size='sm'
                className='text-primary h-7 text-xs'
              >
                + {t('Add property', '添加属性')}
              </Button>
            </div>

            <div className='border-border overflow-hidden rounded-md border'>
              <table className='w-full text-left text-sm'>
                <thead className='bg-muted/50 border-border border-b'>
                  <tr>
                    <th className='text-muted-foreground w-1/3 px-4 py-2 font-medium'>
                      {t('Property', '属性')}
                    </th>
                    <th className='text-muted-foreground px-4 py-2 font-medium'>
                      {t('Mapped to', '映射到')}
                    </th>
                    <th className='text-muted-foreground w-10 px-4 py-2 font-medium'></th>
                  </tr>
                </thead>
                <tbody className='divide-border bg-card divide-y'>
                  {mappings.map((row, idx) => (
                    <tr key={idx} className='group hover:bg-muted/30'>
                      <td className='px-4 py-2.5 font-medium'>{row.target}</td>
                      <td className='px-4 py-2.5'>
                        <div className='flex items-center gap-2'>
                          {row.type === 'parameter' && (
                            <Badge
                              variant='secondary'
                              className='rounded-sm font-mono text-xs'
                            >
                              {t('Parameter', '参数')}
                            </Badge>
                          )}
                          {row.type === 'static' && (
                            <Badge
                              variant='outline'
                              className='border-info/20 bg-info/10 text-info rounded-sm font-mono text-xs'
                            >
                              {t('Static', '静态值')}
                            </Badge>
                          )}
                          {row.type === 'system' && (
                            <Badge
                              variant='outline'
                              className='border-warning/20 bg-warning/10 text-warning rounded-sm font-mono text-xs'
                            >
                              {t('System', '系统')}
                            </Badge>
                          )}
                          <span className='text-muted-foreground'>
                            {row.source}
                          </span>
                        </div>
                      </td>
                      <td className='px-4 py-2.5 text-right'>
                        <Button
                          variant='ghost'
                          size='icon'
                          className='h-6 w-6 opacity-0 group-hover:opacity-100'
                        >
                          <TrashIcon className='text-muted-foreground h-3 w-3' />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className='border-border space-y-3 border-t pt-4'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <CodeBracketIcon className='text-primary h-4 w-4' />
                <h3 className='text-foreground text-sm font-medium'>
                  {t('TypeScript Function Code', 'TypeScript 函数代码')}
                </h3>
                <Badge variant='secondary' className='text-xs'>
                  {t('Experimental', '实验性')}
                </Badge>
              </div>
              <Button variant='outline' size='sm' className='h-7 text-xs'>
                {t('Copy code', '复制代码')}
              </Button>
            </div>

            <div className='border-border bg-card overflow-x-auto rounded-md border p-4'>
              <pre className='text-foreground font-mono text-xs leading-relaxed'>
                <code>{tsCode}</code>
              </pre>
            </div>
            <p className='text-muted-foreground text-xs'>
              {t(
                'This code serves as a starting point if you want to convert this action type to a TypeScript function.',
                '如果您想将此操作类型转换为 TypeScript 函数，以下代码可作为起点。'
              )}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
