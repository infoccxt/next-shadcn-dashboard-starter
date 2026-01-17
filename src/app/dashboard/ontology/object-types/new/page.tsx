'use client';

import { useRouter } from 'next/navigation';
import { PageContainer } from '@/components/shared/PageContainer';
import { PageHeader } from '@/components/shared/PageHeader';
import { OntologySidebar } from '@/features/ontology/components/OntologySidebar';
import { getOntologyNavCounts } from '@/mocks/ontology';
import { CreateObjectTypeWizard } from '@/features/ontology/components/create-object-type/CreateObjectTypeWizard';

export default function NewObjectTypePage() {
  const counts = getOntologyNavCounts('normal');
  const router = useRouter();

  const handleCreate = () => {
    router.push('/dashboard/ontology/object-types');
  };

  const handleClose = () => {
    router.push('/dashboard/ontology/object-types');
  };

  return (
    <PageContainer sidebar={<OntologySidebar counts={counts} />}>
      <PageHeader
        title='新建对象类型'
        description='创建一个新的对象类型定义。'
      />

      <CreateObjectTypeWizard onClose={handleClose} onCreate={handleCreate} />
    </PageContainer>
  );
}
