import { notFound } from 'next/navigation';
import { getOntologyPropertyById } from '@/mocks/ontology';
import { dictionaries } from '@/lib/i18n';
import { PropertyDetailClient } from './property-detail-client';

export const metadata = {
  title: dictionaries['zh-CN'].meta.templateTitle
};

type Params = {
  params: Promise<{ id: string }>;
};

export default async function PropertyDetailPage({ params }: Params) {
  const { id } = await params;
  const propertyResult = getOntologyPropertyById(id, 'normal');

  if ('error' in propertyResult) {
    return notFound();
  }

  const property = propertyResult.property;
  if (!property) {
    return notFound();
  }

  return <PropertyDetailClient property={property} />;
}
