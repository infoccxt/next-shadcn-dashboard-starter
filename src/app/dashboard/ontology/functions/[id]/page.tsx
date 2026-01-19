import { FunctionEditorLoader } from '@/features/ontology/components/function-editor/FunctionEditorLoader';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditFunctionPage({ params }: PageProps) {
  const { id } = await params;
  return <FunctionEditorLoader mode='existing' functionId={id} />;
}
