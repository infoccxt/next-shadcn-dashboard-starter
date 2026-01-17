'use client';

import { useI18n } from '@/components/shared/i18n-provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/navigation';
import { ObjectTypesTable } from '@/features/ontology/components/object-types-table';
import { createObjectTypeColumns } from '@/features/ontology/components/object-types-table/columns';
import { getOntologyNavCounts, getOntologyObjectTypes } from '@/mocks/ontology';
import { useQueryState } from 'nuqs';
import { PageContainer } from '@/components/shared/PageContainer';
import { PageHeader } from '@/components/shared/PageHeader';
import { OntologySidebar } from '@/features/ontology/components/OntologySidebar';
import { ErrorState } from '@/components/shared/ErrorState';

export default function ObjectTypesListClient() {
  const { t } = useI18n();
  const router = useRouter();
  const [kind] = useQueryState('kind');
  const [q, setQ] = useQueryState('q', { defaultValue: '' });

  const scenario = (kind as 'normal' | 'empty' | 'error') || 'normal';
  const result = getOntologyObjectTypes(scenario);
  const counts = getOntologyNavCounts(scenario);

  if ('error' in result) {
    return (
      <PageContainer sidebar={<OntologySidebar counts={counts} />}>
        <PageHeader
          title={t('ontology.objectTypes.title')}
          description={t('ontology.objectTypes.description')}
        />
        <ErrorState message={t('ontology.objectTypes.error', '加载失败')} />
      </PageContainer>
    );
  }

  const items = result.items || [];
  const filteredItems = q
    ? items.filter((it) => {
        const query = q.trim().toLowerCase();
        return (
          it.name.toLowerCase().includes(query) ||
          it.apiName.toLowerCase().includes(query)
        );
      })
    : items;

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
      <PageHeader
        title={t('ontology.objectTypes.title')}
        description={t('ontology.objectTypes.description')}
        right={
          <div className='flex items-center gap-2'>
            <Button
              onClick={() =>
                router.push('/dashboard/ontology/object-types/new')
              }
            >
              {t('ontology.objectTypes.createButton')}
            </Button>
            <Input
              className='h-9 w-64'
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t('Keyword / name', '关键词 / 名称')}
            />
          </div>
        }
      />

      <ObjectTypesTable
        data={filteredItems}
        columns={columns}
        showToolbar={false}
      />
    </PageContainer>
  );
}
