import { redirect } from 'next/navigation';

export default async function ActionTypeIndexPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/app/ontology-manager/action-types/${id}/overview`);
}
