import ObjectTypeDetailClient from './object-type-detail-client';

export default async function ObjectTypeDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <ObjectTypeDetailClient objectTypeId={id} />;
}
