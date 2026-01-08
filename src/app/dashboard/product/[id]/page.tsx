import { notFound } from 'next/navigation';
import {
  getProductById,
  getProductActivity,
  getProductRelated
} from '@/mocks/demo';
import { dictionaries } from '@/lib/i18n';
import { ProductDetailClient } from './product-detail-client';

export const metadata = {
  title: dictionaries['zh-CN'].meta.templateTitle
};

type Params = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailPage({ params }: Params) {
  const { id: rawId } = await params;
  const id = Number(rawId);
  const productResult = getProductById(id, 'normal');

  if ('error' in productResult) {
    return notFound();
  }

  const product = productResult.product;
  if (!product) {
    return notFound();
  }

  const activityResult = getProductActivity(id, 'normal');
  const relatedResult = getProductRelated(id, 'normal');

  const activity =
    'activity' in activityResult ? (activityResult.activity ?? []) : [];
  const related =
    'related' in relatedResult ? (relatedResult.related ?? []) : [];

  return (
    <ProductDetailClient
      product={product}
      activity={activity}
      related={related}
    />
  );
}
