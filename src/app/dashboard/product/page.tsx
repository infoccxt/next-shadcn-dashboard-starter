import { Product } from '@/constants/data';
import { getProductsScenario } from '@/mocks/demo';
import ProductListClient from './product-list-client';

export default function ProductPage() {
  const result = getProductsScenario('normal');
  const products: Product[] =
    'error' in result ? [] : (result.products as Product[]);

  return <ProductListClient products={products} hasError={'error' in result} />;
}
