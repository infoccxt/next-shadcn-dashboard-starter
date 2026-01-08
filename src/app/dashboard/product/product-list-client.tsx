'use client';

import Link from 'next/link';
import { PageContainer } from '@/components/shared/PageContainer';
import { PageHeader } from '@/components/shared/PageHeader';
import { Product } from '@/constants/data';
import { ProductTable } from '@/features/products/components/product-tables';
import { columns } from '@/features/products/components/product-tables/columns';
import { useI18n } from '@/components/shared/i18n-provider';

export default function ProductListClient({
  products,
  hasError
}: {
  products: Product[];
  hasError: boolean;
}) {
  const { t } = useI18n();
  if (hasError) {
    return (
      <PageContainer>
        <PageHeader
          title={t('templates.list.title')}
          description={t('templates.list.description')}
        />
        <div className='bg-card text-destructive rounded-lg border p-6 text-sm'>
          {t('templates.list.loadError')}
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer scrollable={false} className='overflow-visible'>
      <PageHeader
        title={t('templates.list.title')}
        description={t('templates.list.description')}
        right={
          <Link
            href='/dashboard/product/new'
            className='hover:bg-accent hover:text-accent-foreground inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium shadow-sm'
          >
            <span>{t('templates.list.createAction')}</span>
          </Link>
        }
      />
      <ProductTable data={products} columns={columns} stickyHeader />
    </PageContainer>
  );
}
