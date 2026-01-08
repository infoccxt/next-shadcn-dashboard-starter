'use client';

import { PageContainer } from '@/components/shared/PageContainer';
import { PageHeader } from '@/components/shared/PageHeader';
import { useI18n } from '@/components/shared/i18n-provider';
import { SummaryCards } from '@/features/products/components/product-detail/summary-cards';
import { ActivityTable } from '@/features/products/components/product-detail/activity-table';
import { RelatedList } from '@/features/products/components/product-detail/related-list';
import { DetailTemplatesActions } from '@/features/products/components/product-detail/detail-templates-actions';
import { BarGraph } from '@/features/overview/components/bar-graph';
import { AreaGraph } from '@/features/overview/components/area-graph';
import { PieGraph } from '@/features/overview/components/pie-graph';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type {
  DemoProduct,
  ProductActivityItem,
  ProductRelatedItem
} from '@/mocks/demo';

export function ProductDetailClient({
  product,
  activity,
  related
}: {
  product: DemoProduct;
  activity: ProductActivityItem[];
  related: ProductRelatedItem[];
}) {
  const { t } = useI18n();

  return (
    <PageContainer scrollable={false} className='overflow-visible'>
      <PageHeader
        title={product.name}
        description={`${product.category} · $${product.price}`}
        right={<DetailTemplatesActions product={product} />}
      />

      <SummaryCards product={product} />

      <Tabs defaultValue='overview' className='mt-6'>
        <TabsList>
          <TabsTrigger value='overview'>
            {t('templates.detail.tabs.overview')}
          </TabsTrigger>
          <TabsTrigger value='activity'>
            {t('templates.detail.tabs.activity')}
          </TabsTrigger>
          <TabsTrigger value='related'>
            {t('templates.detail.tabs.related')}
          </TabsTrigger>
        </TabsList>

        <TabsContent value='overview' className='space-y-4'>
          <Card>
            <CardHeader>
              <CardTitle>{t('templates.detail.overviewCardTitle')}</CardTitle>
            </CardHeader>
            <CardContent className='text-muted-foreground space-y-2 text-sm'>
              <div>{product.description}</div>
              <div>
                {t('templates.detail.fields.id')}: #{product.id}
              </div>
              <div>
                {t('templates.detail.fields.created')}:{' '}
                {new Date(product.created_at).toLocaleDateString()}
              </div>
            </CardContent>
          </Card>

          <div className='grid gap-4 lg:grid-cols-2'>
            <BarGraph />
            <PieGraph />
          </div>
          <AreaGraph />
        </TabsContent>

        <TabsContent value='activity'>
          <ActivityTable activity={activity} />
        </TabsContent>

        <TabsContent value='related'>
          <RelatedList related={related} />
        </TabsContent>
      </Tabs>
    </PageContainer>
  );
}
