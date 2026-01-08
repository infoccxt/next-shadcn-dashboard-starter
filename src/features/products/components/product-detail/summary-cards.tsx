import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Product } from '@/constants/data';

function getProductStatus(id: number) {
  const mod = id % 3;
  if (mod === 0) return 'archived';
  if (mod === 1) return 'active';
  return 'draft';
}

export function SummaryCards({ product }: { product: Product }) {
  const items = [
    { label: 'Category', value: product.category },
    { label: 'Status', value: getProductStatus(product.id) },
    { label: 'Price', value: `$${product.price}` },
    {
      label: 'Updated',
      value: new Date(product.updated_at).toLocaleDateString()
    },
    { label: 'ID', value: `#${product.id}` }
  ];

  return (
    <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-5'>
      {items.map((item) => (
        <Card key={item.label}>
          <CardHeader>
            <CardTitle className='text-muted-foreground text-sm'>
              {item.label}
            </CardTitle>
          </CardHeader>
          <CardContent className='text-lg font-semibold'>
            {item.value}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
