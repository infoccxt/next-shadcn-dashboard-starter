'use client';

import { PageContainer } from '@/components/shared/PageContainer';
import { PageHeader } from '@/components/shared/PageHeader';
import { useI18n } from '@/components/shared/i18n-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { KeyIcon, BookmarkIcon } from '@heroicons/react/24/outline';
import type { OntologyProperty } from '@/mocks/ontology';

export function PropertyDetailClient({
  property
}: {
  property: OntologyProperty;
}) {
  const { t } = useI18n();

  const statusColor =
    property.status === 'Active'
      ? 'bg-chart-4/20 text-chart-4'
      : 'bg-chart-3/20 text-chart-3';

  return (
    <PageContainer scrollable={false} className='overflow-visible'>
      <PageHeader
        title={property.name}
        description={`${property.objectType} · ${property.type}`}
      />

      <div className='grid gap-4 md:grid-cols-3'>
        <Card>
          <CardHeader className='pb-3'>
            <CardTitle className='text-muted-foreground text-sm font-medium'>
              {t('ontology.objectTypes.columns.name')}
            </CardTitle>
          </CardHeader>
          <CardContent className='text-foreground text-sm font-semibold'>
            {property.name}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='pb-3'>
            <CardTitle className='text-muted-foreground text-sm font-medium'>
              Object Type
            </CardTitle>
          </CardHeader>
          <CardContent className='text-foreground text-sm font-semibold'>
            {property.objectType}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='pb-3'>
            <CardTitle className='text-muted-foreground text-sm font-medium'>
              Type
            </CardTitle>
          </CardHeader>
          <CardContent className='text-foreground text-sm font-semibold'>
            {property.type}
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue='details' className='mt-6'>
        <TabsList>
          <TabsTrigger value='details'>
            {t('templates.detail.tabs.overview')}
          </TabsTrigger>
          <TabsTrigger value='metadata'>Metadata</TabsTrigger>
        </TabsList>

        <TabsContent value='details' className='space-y-4'>
          <Card>
            <CardHeader>
              <CardTitle>{t('templates.detail.overviewCardTitle')}</CardTitle>
            </CardHeader>
            <CardContent className='space-y-4'>
              <div className='grid gap-6'>
                <div>
                  <label className='text-muted-foreground mb-1 block text-xs font-semibold'>
                    {t('ontology.objectTypes.columns.name')}
                  </label>
                  <p className='text-foreground text-sm'>{property.name}</p>
                </div>

                <div>
                  <label className='text-muted-foreground mb-1 block text-xs font-semibold'>
                    Object Type
                  </label>
                  <p className='text-foreground text-sm'>
                    {property.objectType}
                  </p>
                </div>

                <div>
                  <label className='text-muted-foreground mb-1 block text-xs font-semibold'>
                    Data Type
                  </label>
                  <p className='text-foreground text-sm'>{property.type}</p>
                </div>

                <div>
                  <label className='text-muted-foreground mb-1 block text-xs font-semibold'>
                    Status
                  </label>
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColor}`}
                  >
                    {property.status}
                  </span>
                </div>

                <div>
                  <label className='text-muted-foreground mb-2 block text-xs font-semibold'>
                    Badges
                  </label>
                  <div className='flex flex-wrap gap-2'>
                    {property.isPrimaryKey && (
                      <span className='bg-chart-3/20 text-chart-3 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium'>
                        <KeyIcon className='h-3 w-3' />
                        Primary key
                      </span>
                    )}
                    {property.isTitle && (
                      <span className='bg-chart-4/20 text-chart-4 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium'>
                        <BookmarkIcon className='h-3 w-3' />
                        Title
                      </span>
                    )}
                    {!property.isPrimaryKey && !property.isTitle && (
                      <span className='text-muted-foreground text-xs'>—</span>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value='metadata' className='space-y-4'>
          <Card>
            <CardHeader>
              <CardTitle>Property Metadata</CardTitle>
            </CardHeader>
            <CardContent className='space-y-4'>
              <div className='grid gap-6'>
                <div>
                  <label className='text-muted-foreground mb-1 block text-xs font-semibold'>
                    Property ID
                  </label>
                  <p className='text-foreground font-mono text-sm break-all'>
                    {property.id}
                  </p>
                </div>

                <div>
                  <label className='text-muted-foreground mb-1 block text-xs font-semibold'>
                    Object Type ID
                  </label>
                  <p className='text-foreground font-mono text-sm break-all'>
                    {property.objectTypeId}
                  </p>
                </div>

                <div>
                  <label className='text-muted-foreground mb-1 block text-xs font-semibold'>
                    Status
                  </label>
                  <p className='text-foreground text-sm'>{property.status}</p>
                </div>

                <div>
                  <label className='text-muted-foreground mb-1 block text-xs font-semibold'>
                    Flags
                  </label>
                  <div className='space-y-1'>
                    <div className='flex items-center gap-2 text-sm'>
                      <span
                        className={`inline-flex h-2 w-2 rounded-full ${property.isPrimaryKey ? 'bg-chart-3' : 'bg-muted'}`}
                      ></span>
                      <span className='text-foreground'>Primary Key</span>
                    </div>
                    <div className='flex items-center gap-2 text-sm'>
                      <span
                        className={`inline-flex h-2 w-2 rounded-full ${property.isTitle ? 'bg-chart-4' : 'bg-muted'}`}
                      ></span>
                      <span className='text-foreground'>Title</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </PageContainer>
  );
}
