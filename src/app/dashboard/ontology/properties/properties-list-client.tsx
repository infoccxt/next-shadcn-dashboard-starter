'use client';

import { useRouter } from 'next/navigation';
import { PageContainer } from '@/components/shared/PageContainer';
import { useI18n } from '@/components/shared/i18n-provider';
import type { OntologyProperty } from '@/mocks/ontology';
import { OntologySidebar } from '@/features/ontology/components/OntologySidebar';
import { getOntologyNavCounts } from '@/mocks/ontology';
import { ErrorState } from '@/components/shared/ErrorState';
import { PropertiesTable } from '@/features/ontology/components/properties-table';
import { createPropertyColumnsLegacy } from '@/features/ontology/components/properties-table/columns-legacy';
import { Button } from '@/components/ui/button';

interface PropertiesListClientProps {
  initialData: OntologyProperty[];
  hasError: boolean;
}

export default function PropertiesListClient({
  initialData,
  hasError
}: PropertiesListClientProps) {
  const { t } = useI18n();
  const router = useRouter();
  const counts = getOntologyNavCounts('normal');

  const columns = createPropertyColumnsLegacy({
    onView: (id: string) => router.push(`/dashboard/ontology/properties/${id}`),
    onEdit: (id: string) =>
      router.push(`/dashboard/ontology/properties/${id}?mode=edit`),
    onDelete: (_id: string) => {
      const ok = window.confirm(t('Delete this property?', '确认删除该属性？'));
      if (!ok) return;
    }
  });

  if (hasError) {
    return (
      <PageContainer sidebar={<OntologySidebar counts={counts} />}>
        <ErrorState message={t('ontology.error')} />
      </PageContainer>
    );
  }

  return (
    <PageContainer sidebar={<OntologySidebar counts={counts} />}>
      <div className='mb-2'>
        <Button
          onClick={() => router.push('/dashboard/ontology/properties/new')}
        >
          新建属性
        </Button>
      </div>

      <PropertiesTable
        data={initialData}
        columns={columns}
        totalItems={initialData.length}
      />
    </PageContainer>
  );
}
