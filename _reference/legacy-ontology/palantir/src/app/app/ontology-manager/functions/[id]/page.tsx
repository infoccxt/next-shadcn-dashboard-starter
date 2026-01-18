import { FunctionNotebookLoader } from '@/features/ontology-manager/ui/components/FunctionNotebookLoader';

export default async function Page({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <FunctionNotebookLoader mode='existing' functionId={id} />;
}
