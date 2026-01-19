'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { PageContainer } from '@/components/shared/PageContainer';
import { OntologySidebar } from '@/features/ontology/components/OntologySidebar';
import { getOntologyNavCounts } from '@/mocks/ontology';
import { CreateObjectTypeWizard } from '@/features/ontology/components/create-object-type/CreateObjectTypeWizard';

export default function NewObjectTypePage() {
  const counts = getOntologyNavCounts('normal');
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const fromDataSource = searchParams.get('from') === 'datasource';
    if (fromDataSource) {
      const storedData = sessionStorage.getItem('prefillObjectType');
      if (storedData) {
        try {
          const parsed = JSON.parse(storedData);
          toast.success(
            `已从数据源 "${parsed.dataSourceId}" 的表 "${parsed.sourceTableName}" 预填充数据`
          );
        } catch (e) {
          console.error('Failed to parse prefilled data:', e);
        }
      }
    }
  }, [searchParams]);

  const handleCreate = () => {
    sessionStorage.removeItem('prefillObjectType');
    sessionStorage.removeItem('fromDataSource');
    router.push('/dashboard/ontology/object-types');
  };

  const handleClose = () => {
    sessionStorage.removeItem('prefillObjectType');
    sessionStorage.removeItem('fromDataSource');
    router.push('/dashboard/ontology/object-types');
  };

  return (
    <PageContainer sidebar={<OntologySidebar counts={counts} />}>
      <CreateObjectTypeWizard onClose={handleClose} onCreate={handleCreate} />
    </PageContainer>
  );
}
