'use client';

import { useState } from 'react';
import { useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  Database,
  ScanSearch,
  BrainCircuit,
  Plus,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import {
  getDataSources,
  DATA_SOURCE_TYPES,
  type DataSourceType
} from '@/mocks/demo-data-connection';
import { cn } from '@/lib/utils';
import { PageContainer } from '@/components/shared/PageContainer';
import { TableBadge, TableAction } from '@/components/shared/table-styles';
import { Card } from '@/components/ui/card';
import { DataSourceLogo } from '@/lib/data-source-logos';

const PROCESS_STEPS = [
  {
    id: 1,
    title: '数据接入',
    description: '连接多源异构数据，统一纳管资产',
    icon: Database,
    color: 'text-blue-500'
  },
  {
    id: 2,
    title: '元数据解析',
    description: '自动识别表结构、字段类型与关系',
    icon: ScanSearch,
    color: 'text-purple-500'
  },
  {
    id: 3,
    title: 'AI 语义化',
    description: '生成业务名称与描述，构建知识网络',
    icon: BrainCircuit,
    color: 'text-indigo-500'
  }
];

export default function HomeClient() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<DataSourceType | 'all'>(
    'all'
  );
  const [showAIDialog, setShowAIDialog] = useState(false);
  const [selectedDataSourceId, setSelectedDataSourceId] = useState<string>('');
  const [aiPrompt, setAIPrompt] = useState('');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  const result = getDataSources('normal', selectedType);
  const dataSources = 'items' in result ? result.items : [];

  const filteredData = searchQuery
    ? dataSources.filter((ds) =>
        ds.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : dataSources;

  const getSourceIconWithColor = (type: DataSourceType) => {
    return <DataSourceLogo type={type} className='size-5' />;
  };

  return (
    <PageContainer>
      <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
        {PROCESS_STEPS.map((step) => (
          <div
            key={step.id}
            className='bg-card text-card-foreground flex items-start gap-4 rounded-xl border p-5 shadow-sm transition-all hover:shadow-md'
          >
            <div
              className={cn(
                'bg-muted flex size-10 shrink-0 items-center justify-center rounded-lg',
                step.color
              )}
            >
              <step.icon className='size-5' />
            </div>
            <div className='space-y-1'>
              <h3 className='leading-none font-medium tracking-tight'>
                {step.title}
              </h3>
              <p className='text-muted-foreground text-xs leading-relaxed'>
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className='space-y-4'>
        <div className='flex items-center justify-between gap-4'>
          <div className='relative w-full sm:w-80'>
            <Input
              placeholder='搜索数据源...'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className='h-9 pr-9'
            />
            <Search className='text-muted-foreground pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2' />
          </div>
          <Button size='sm' className='gap-2'>
            <Plus className='size-4' />
            新建连接
          </Button>
        </div>

        <div className='relative'>
          <div className='flex items-center gap-2'>
            <div
              ref={scrollContainerRef}
              className='scrollbar-hide flex flex-1 gap-3 overflow-x-auto'
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              <Card
                onClick={() => setSelectedType('all')}
                className={cn(
                  'flex shrink-0 cursor-pointer flex-col items-center gap-2 p-4 transition-all hover:shadow-md',
                  selectedType === 'all'
                    ? 'border-primary bg-primary/5'
                    : 'border-border'
                )}
              >
                <Database className='size-8' />
                <span className='text-xs font-medium'>全部</span>
              </Card>

              {DATA_SOURCE_TYPES.map((type) => {
                return (
                  <Card
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={cn(
                      'flex shrink-0 cursor-pointer flex-col items-center gap-2 p-4 transition-all hover:shadow-md',
                      selectedType === type
                        ? 'border-primary bg-primary/5'
                        : 'border-border'
                    )}
                  >
                    <DataSourceLogo type={type} className='size-8' />
                    <span className='text-xs font-medium'>{type}</span>
                  </Card>
                );
              })}
            </div>

            <Button
              variant='ghost'
              size='icon'
              onClick={scrollRight}
              className='shrink-0'
            >
              <ChevronRight className='size-4' />
            </Button>
          </div>
        </div>

        <div className='rounded-md border'>
          <Table>
            <TableHeader>
              <TableRow className='bg-muted/50 hover:bg-muted/50'>
                <TableHead className='w-[220px]'>数据源名称</TableHead>
                <TableHead className='w-[130px]'>数据源类型</TableHead>
                <TableHead className='w-[180px]'>AI 语义化进度</TableHead>
                <TableHead className='w-[100px]'>连接状态</TableHead>
                <TableHead className='w-[120px]'>数据同步状态</TableHead>
                <TableHead className='w-[140px]'>更新时间</TableHead>
                <TableHead className='w-[220px]'>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length > 0 ? (
                filteredData.map((dataSource) => (
                  <TableRow
                    key={dataSource.id}
                    className='cursor-pointer'
                    onClick={() =>
                      router.push(`/dashboard/home/${dataSource.id}`)
                    }
                  >
                    <TableCell>
                      <div className='flex flex-col gap-0.5'>
                        <span className='text-sm font-medium'>
                          {dataSource.name}
                        </span>
                        <span className='text-muted-foreground line-clamp-1 text-xs'>
                          {dataSource.connectionString}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className='flex items-center gap-2.5'>
                        <DataSourceLogo
                          type={dataSource.type}
                          className='size-6'
                        />
                        <span className='text-sm font-medium'>
                          {dataSource.type}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className='flex flex-col gap-1.5 pr-4'>
                        <div className='flex items-center justify-between text-xs'>
                          <span className='font-medium'>
                            {dataSource.aiProgress.current}/
                            {dataSource.aiProgress.total}
                          </span>
                        </div>
                        <Progress
                          value={
                            (dataSource.aiProgress.current /
                              dataSource.aiProgress.total) *
                            100
                          }
                          className='h-1.5'
                        />
                      </div>
                    </TableCell>
                    <TableCell>
                      <TableBadge variant='active'>已连接</TableBadge>
                    </TableCell>
                    <TableCell>
                      {dataSource.syncStatus === 'synced' && (
                        <TableBadge variant='active'>已同步</TableBadge>
                      )}
                      {dataSource.syncStatus === 'syncing' && (
                        <TableBadge variant='inactive'>同步中</TableBadge>
                      )}
                      {dataSource.syncStatus === 'pending' && (
                        <TableBadge variant='inactive'>待同步</TableBadge>
                      )}
                      {dataSource.syncStatus === 'failed' && (
                        <TableBadge variant='inactive'>同步失败</TableBadge>
                      )}
                    </TableCell>
                    <TableCell className='text-muted-foreground text-xs'>
                      {new Date(dataSource.updatedAt).toLocaleDateString(
                        'zh-CN',
                        {
                          year: 'numeric',
                          month: '2-digit',
                          day: '2-digit',
                          hour: '2-digit',
                          minute: '2-digit'
                        }
                      )}
                    </TableCell>
                    <TableCell>
                      <div
                        className='flex items-center gap-2'
                        onClick={(e) => e.stopPropagation()}
                      >
                        <TableAction
                          onClick={() => {
                            setSelectedDataSourceId(dataSource.id);
                            setShowAIDialog(true);
                          }}
                        >
                          AI 语义化
                        </TableAction>
                        <TableAction
                          onClick={() =>
                            router.push(`/dashboard/home/${dataSource.id}`)
                          }
                        >
                          查看
                        </TableAction>
                        <TableAction onClick={() => {}}>编辑</TableAction>
                        <TableAction onClick={() => {}}>删除</TableAction>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className='text-muted-foreground h-24 text-center text-sm'
                  >
                    暂无数据连接
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <Dialog open={showAIDialog} onOpenChange={setShowAIDialog}>
        <DialogContent className='sm:max-w-[500px]'>
          <DialogHeader>
            <DialogTitle className='flex items-center gap-2'>
              <Sparkles className='size-5 text-purple-500' />
              AI 语义化
            </DialogTitle>
            <DialogDescription>
              为数据源生成语义化描述，帮助更好地理解和管理数据
            </DialogDescription>
          </DialogHeader>
          <div className='space-y-4 py-4'>
            <div className='space-y-2'>
              <label className='text-sm font-medium'>提示词</label>
              <Textarea
                placeholder='请输入 AI 语义化的提示词...'
                value={aiPrompt}
                onChange={(e) => setAIPrompt(e.target.value)}
                rows={5}
                className='resize-none'
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant='outline' onClick={() => setShowAIDialog(false)}>
              取消
            </Button>
            <Button
              onClick={() => {
                setShowAIDialog(false);
                setAIPrompt('');
              }}
            >
              开始生成
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  );
}
