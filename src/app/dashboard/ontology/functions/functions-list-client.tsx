'use client';

import { useI18n } from '@/components/shared/i18n-provider';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { FunctionsTable } from '@/features/ontology/components/functions-table';
import { createFunctionColumns } from '@/features/ontology/components/functions-table/columns';
import { getOntologyFunctions, getOntologyNavCounts } from '@/mocks/ontology';
import { useQueryState } from 'nuqs';
import { PageContainer } from '@/components/shared/PageContainer';
import { PageHeader } from '@/components/shared/PageHeader';
import { OntologySidebar } from '@/features/ontology/components/OntologySidebar';
import { ErrorState } from '@/components/shared/ErrorState';

export default function FunctionsListClient() {
  const { t } = useI18n();
  const router = useRouter();
  const [kind] = useQueryState('kind');

  const scenario = (kind as 'normal' | 'empty' | 'error') || 'normal';
  const result = getOntologyFunctions(scenario);
  const counts = getOntologyNavCounts(scenario);

  const columns = createFunctionColumns((id) =>
    router.push(`/dashboard/ontology/functions/${id}`)
  );

  return (
    <PageContainer sidebar={<OntologySidebar counts={counts} />}>
      <PageHeader
        title={t('ontology.functions.title')}
        description={t('ontology.functions.description')}
        right={
          <Button
            onClick={() => router.push('/dashboard/ontology/functions/new')}
          >
            {t('New', '新建函数')}
          </Button>
        }
      />

      {'error' in result ? (
        <ErrorState message={t('ontology.functions.error', '加载失败')} />
      ) : (
        <FunctionsTable data={result.items || []} columns={columns} />
      )}
    </PageContainer>
  );
}
