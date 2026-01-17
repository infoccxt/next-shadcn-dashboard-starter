'use client';

import { PageContainer } from '@/components/shared/PageContainer';
import { PageHeader } from '@/components/shared/PageHeader';
import { useI18n } from '@/components/shared/i18n-provider';
import { OntologySidebar } from '@/features/ontology/components/OntologySidebar';
import { FoundryDiagram } from '@/features/ontology/components/home/foundry-diagram';
import { getOntologyNavCounts } from '@/mocks/ontology';

export default function OntologyHomeClient() {
  const { t } = useI18n();
  const counts = getOntologyNavCounts('normal');

  return (
    <PageContainer sidebar={<OntologySidebar counts={counts} />}>
      <PageHeader
        title={t('Home', '首页')}
        description={t(
          'Overview of the ontology module',
          '本体模块的概览与导览'
        )}
      />

      <FoundryDiagram />
    </PageContainer>
  );
}
