'use client';

import { useI18n } from '@/components/shared/i18n-provider';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { LinkTypesTable } from '@/features/ontology/components/link-types-table';
import { createLinkTypeColumns } from '@/features/ontology/components/link-types-table/columns';
import { LinkType } from '@/features/ontology/types';
import { PageContainer } from '@/components/shared/PageContainer';
import { PageHeader } from '@/components/shared/PageHeader';
import { OntologySidebar } from '@/features/ontology/components/OntologySidebar';
import { getOntologyNavCounts } from '@/mocks/ontology';
import { ErrorState } from '@/components/shared/ErrorState';

export default function LinkTypesListClient({
  initialData,
  hasError
}: {
  initialData: LinkType[];
  hasError: boolean;
}) {
  const { t } = useI18n();
  const router = useRouter();
  const counts = getOntologyNavCounts('normal');

  const columns = createLinkTypeColumns((id) =>
    router.push(`/dashboard/ontology/link-types/${id}`)
  );

  return (
    <PageContainer sidebar={<OntologySidebar counts={counts} />}>
      <PageHeader
        title={t('ontology.linkTypes.title')}
        description={t('ontology.linkTypes.description')}
        right={
          <Button
            onClick={() => router.push('/dashboard/ontology/link-types/new')}
          >
            {t('New', '新建链接类型')}
          </Button>
        }
      />

      {hasError ? (
        <ErrorState message={t('ontology.linkTypes.error', '加载失败')} />
      ) : (
        <LinkTypesTable
          data={initialData}
          columns={columns}
          totalItems={initialData.length}
        />
      )}
    </PageContainer>
  );
}
