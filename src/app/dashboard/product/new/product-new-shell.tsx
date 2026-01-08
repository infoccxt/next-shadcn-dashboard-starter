'use client';

import { PageContainer } from '@/components/shared/PageContainer';
import { PageHeader } from '@/components/shared/PageHeader';
import { useI18n } from '@/components/shared/i18n-provider';

export function ProductNewShell({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();

  return (
    <PageContainer scrollable={false} className='overflow-visible'>
      <PageHeader
        title={t('templates.form.createTitle')}
        description={t('templates.list.description')}
      />
      {children}
    </PageContainer>
  );
}
