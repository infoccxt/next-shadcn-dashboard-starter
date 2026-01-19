'use client';

import { useI18n } from '@/components/shared/i18n-provider';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { ObjectTypesTable } from '@/features/ontology/components/object-types-table';
import { createObjectTypeColumns } from '@/features/ontology/components/object-types-table/columns';
import { getOntologyNavCounts, getOntologyObjectTypes } from '@/mocks/ontology';
import { useQueryState } from 'nuqs';
import { PageContainer } from '@/components/shared/PageContainer';
import { OntologySidebar } from '@/features/ontology/components/OntologySidebar';
import { ErrorState } from '@/components/shared/ErrorState';

export default function ObjectTypesListClient() {
  const { t } = useI18n();
  const router = useRouter();
  const [kind] = useQueryState('kind');

  const scenario = (kind as 'normal' | 'empty' | 'error') || 'normal';
  const result = getOntologyObjectTypes(scenario);
  const counts = getOntologyNavCounts(scenario);

  if ('error' in result) {
    return (
      <PageContainer sidebar={<OntologySidebar counts={counts} />}>
        <ErrorState message={t('ontology.objectTypes.error', '加载失败')} />
      </PageContainer>
    );
  }

  const items = result.items || [];

  const columns = createObjectTypeColumns({
    onView: (id) => router.push(`/dashboard/ontology/object-types/${id}`),
    onEdit: (id) =>
      router.push(`/dashboard/ontology/object-types/${id}?mode=edit`),
    onDelete: (id) => {
      const ok = window.confirm(t('Delete this item?', '确认删除该对象类型？'));
      if (!ok) return;
      router.push(`/dashboard/ontology/object-types/${id}`);
    }
  });

  return (
    <PageContainer sidebar={<OntologySidebar counts={counts} />}>
      <div className='mb-2'>
        <Button
          onClick={() => router.push('/dashboard/ontology/object-types/new')}
        >
          新建对象类型
        </Button>
      </div>

      <ObjectTypesTable data={items} columns={columns} showToolbar={true} />
    </PageContainer>
  );
}
