import ProductViewPage from '@/features/products/components/product-view-page';
import { Suspense } from 'react';
import FormCardSkeleton from '@/components/form-card-skeleton';
import { dictionaries } from '@/lib/i18n';
import { ProductNewShell } from './product-new-shell';

export const metadata = {
  title: dictionaries['zh-CN'].meta.templateTitle
};

export default function ProductNewPage() {
  return (
    <ProductNewShell>
      <div className='flex-1 space-y-4'>
        <Suspense fallback={<FormCardSkeleton />}>
          <ProductViewPage productId='new' />
        </Suspense>
      </div>
    </ProductNewShell>
  );
}
