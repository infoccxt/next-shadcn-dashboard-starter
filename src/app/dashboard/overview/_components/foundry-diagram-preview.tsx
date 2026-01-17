'use client';

import { PageContainer } from '@/components/shared/PageContainer';
import { PageHeader } from '@/components/shared/PageHeader';
import { FoundryDiagram } from '@/features/ontology/components/home/foundry-diagram';
import { useI18n } from '@/components/shared/i18n-provider';

export function FoundryDiagramPreview() {
  const { t } = useI18n();

  return (
    <PageContainer>
      <PageHeader
        title={t('Foundry-style Diagram Preview', 'Foundry 风格关系图预览')}
        description={t(
          'Temporary preview page (no nav entry). You can ask me to delete it any time.',
          '临时预览页面（不添加到导航）。你随时可以让我删除。'
        )}
      />

      <FoundryDiagram />
    </PageContainer>
  );
}
