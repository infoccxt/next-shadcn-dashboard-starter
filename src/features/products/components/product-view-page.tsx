import ProductForm from './product-form';

type TProductViewPageProps = {
  productId: string;
};

export default async function ProductViewPage({
  productId: _productId
}: TProductViewPageProps) {
  void _productId;
  return <ProductForm initialData={null} pageTitle='' />;
}
