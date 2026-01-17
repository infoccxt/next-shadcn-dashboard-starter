'use client';

import { useI18n } from '@/components/shared/i18n-provider';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Attribute } from '@/features/ontology/types';
import {
  KeyIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  TagIcon
} from '@heroicons/react/24/outline';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface PropertiesTabProps {
  properties: Attribute[];
  onSelectProperty?: (property: Attribute) => void;
  onCreateProperty?: () => void;
}

export function PropertiesTab({
  properties,
  onSelectProperty,
  onCreateProperty
}: PropertiesTabProps) {
  const { t } = useI18n();
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(
    properties[0]?.id || null
  );

  const filteredProperties = properties.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.apiName.toLowerCase().includes(search.toLowerCase())
  );

  const selectedProperty = properties.find((p) => p.id === selectedId);

  return (
    <div className='border-border bg-card flex h-96 overflow-hidden rounded-lg border'>
      <div className='border-border bg-muted/10 flex w-1/3 min-w-80 flex-col border-r'>
        <div className='border-border space-y-3 border-b p-4'>
          <div className='flex items-center justify-between'>
            <h3 className='text-foreground text-sm font-semibold'>
              {t('Properties', '属性')}
            </h3>
            <Button
              size='sm'
              variant='outline'
              onClick={onCreateProperty}
              className='h-8'
            >
              <PlusIcon className='mr-1 h-3.5 w-3.5' />
              {t('New', '新建')}
            </Button>
          </div>
          <div className='relative'>
            <MagnifyingGlassIcon className='text-muted-foreground absolute top-2.5 left-2.5 h-4 w-4' />
            <Input
              placeholder={t('Search properties...', '搜索属性...')}
              className='bg-background pl-9'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className='flex-1 space-y-1 overflow-y-auto p-2'>
          {filteredProperties.map((prop) => (
            <button
              key={prop.id}
              onClick={() => {
                setSelectedId(prop.id);
                onSelectProperty?.(prop);
              }}
              className={cn(
                'group flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors',
                selectedId === prop.id
                  ? 'bg-accent text-accent-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <div className='flex items-center gap-3 overflow-hidden'>
                <div
                  className={cn(
                    'flex h-6 w-6 items-center justify-center rounded text-xs font-medium',
                    selectedId === prop.id
                      ? 'bg-primary/10 text-primary'
                      : 'bg-muted text-muted-foreground'
                  )}
                >
                  {prop.dataType.substring(0, 1)}
                </div>
                <div className='truncate'>
                  <div className='truncate font-medium'>{prop.name}</div>
                  <div
                    className={cn(
                      'truncate font-mono text-xs',
                      selectedId === prop.id
                        ? 'text-accent-foreground/70'
                        : 'text-muted-foreground'
                    )}
                  >
                    {prop.apiName}
                  </div>
                </div>
              </div>
              <div className='flex gap-1'>
                {prop.isPrimaryKey && (
                  <KeyIcon className='text-chart-1 h-3.5 w-3.5' />
                )}
                {prop.isTitle && (
                  <TagIcon className='text-chart-2 h-3.5 w-3.5' />
                )}
              </div>
            </button>
          ))}
          {filteredProperties.length === 0 && (
            <div className='text-muted-foreground p-8 text-center text-xs'>
              {t('No properties found', '未找到属性')}
            </div>
          )}
        </div>
      </div>

      <div className='bg-background flex-1 overflow-y-auto p-6'>
        {selectedProperty ? (
          <div className='max-w-2xl space-y-6'>
            <div>
              <h2 className='text-foreground text-xl font-semibold'>
                {selectedProperty.name}
              </h2>
              <p className='text-muted-foreground mt-1 font-mono text-sm'>
                {selectedProperty.apiName}
              </p>
            </div>

            <div className='grid grid-cols-2 gap-6'>
              <div className='space-y-1.5'>
                <label className='text-muted-foreground text-xs font-medium tracking-wider uppercase'>
                  {t('Type', '类型')}
                </label>
                <div className='border-border bg-muted/20 text-foreground rounded-md border px-3 py-2 font-mono text-sm'>
                  {selectedProperty.dataType}
                </div>
              </div>

              <div className='space-y-1.5'>
                <label className='text-muted-foreground text-xs font-medium tracking-wider uppercase'>
                  {t('Status', '状态')}
                </label>
                <div className='border-border bg-muted/20 text-foreground rounded-md border px-3 py-2 text-sm'>
                  {selectedProperty.status}
                </div>
              </div>

              <div className='space-y-1.5'>
                <label className='text-muted-foreground text-xs font-medium tracking-wider uppercase'>
                  {t('Required', '必填')}
                </label>
                <div className='text-foreground flex h-9 items-center text-sm'>
                  {selectedProperty.required ? t('Yes', '是') : t('No', '否')}
                </div>
              </div>

              <div className='space-y-1.5'>
                <label className='text-muted-foreground text-xs font-medium tracking-wider uppercase'>
                  {t('Constraints', '约束')}
                </label>
                <div className='flex min-h-9 items-center gap-2'>
                  {selectedProperty.isPrimaryKey && (
                    <Badge
                      variant='outline'
                      className='border-chart-1/30 bg-chart-1/10 text-chart-1 gap-1'
                    >
                      <KeyIcon className='h-3 w-3' /> {t('Primary Key', '主键')}
                    </Badge>
                  )}
                  {selectedProperty.isTitle && (
                    <Badge
                      variant='outline'
                      className='border-chart-2/30 bg-chart-2/10 text-chart-2 gap-1'
                    >
                      <TagIcon className='h-3 w-3' /> {t('Title', '标题')}
                    </Badge>
                  )}
                  {!selectedProperty.isPrimaryKey &&
                    !selectedProperty.isTitle && (
                      <span className='text-muted-foreground text-sm'>
                        {t('None', '无')}
                      </span>
                    )}
                </div>
              </div>
            </div>

            <div className='space-y-1.5'>
              <label className='text-muted-foreground text-xs font-medium tracking-wider uppercase'>
                {t('Description', '描述')}
              </label>
              <p className='border-border bg-muted/20 text-foreground min-h-20 rounded-md border p-3 text-sm'>
                {selectedProperty.description ||
                  t('No description provided.', '未提供描述')}
              </p>
            </div>
          </div>
        ) : (
          <div className='text-muted-foreground flex h-full items-center justify-center'>
            {t('Select a property to view details', '选择一个属性以查看详情')}
          </div>
        )}
      </div>
    </div>
  );
}
