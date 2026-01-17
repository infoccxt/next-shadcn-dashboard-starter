'use client';

import { useI18n } from '@/components/shared/i18n-provider';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { ActionTypesTable } from '@/features/ontology/components/action-types-table';
import { createActionTypeColumns } from '@/features/ontology/components/action-types-table/columns';
import { getOntologyActionTypes, getOntologyNavCounts } from '@/mocks/ontology';
import { useQueryState } from 'nuqs';
import { PageContainer } from '@/components/shared/PageContainer';
import { PageHeader } from '@/components/shared/PageHeader';
import { OntologySidebar } from '@/features/ontology/components/OntologySidebar';
import { ErrorState } from '@/components/shared/ErrorState';

export default function ActionTypesListClient() {
  const { t } = useI18n();
  const router = useRouter();
  const [kind] = useQueryState('kind');

  const scenario = (kind as 'normal' | 'empty' | 'error') || 'normal';
  const result = getOntologyActionTypes(scenario);
  const counts = getOntologyNavCounts(scenario);

  const columns = createActionTypeColumns((id) =>
    router.push(`/dashboard/ontology/action-types/${id}`)
  );

  return (
    <PageContainer sidebar={<OntologySidebar counts={counts} />}>
      <PageHeader
        title={t('ontology.actionTypes.title')}
        description={t('ontology.actionTypes.description')}
        right={
          <Button
            onClick={() => router.push('/dashboard/ontology/action-types/new')}
          >
            {t('ontology.actionTypes.newButton')}
          </Button>
        }
      />

      {'error' in result ? (
        <ErrorState message={t('ontology.actionTypes.error', '加载失败')} />
      ) : (
        <ActionTypesTable data={result.items || []} columns={columns} />
      )}
    </PageContainer>
  );
}
