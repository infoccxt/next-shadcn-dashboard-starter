import ActionTypeDetailClient from './action-type-detail-client';

export default async function ActionTypeDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <ActionTypeDetailClient actionTypeId={id} />;
}
