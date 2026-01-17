'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { PageContainer } from '@/components/shared/PageContainer';
import { PageHeader } from '@/components/shared/PageHeader';
import { useI18n } from '@/components/shared/i18n-provider';
import type { OntologyProperty } from '@/mocks/ontology';
import type { ObjectType } from '@/features/ontology/types';
import { OntologySidebar } from '@/features/ontology/components/OntologySidebar';
import { getOntologyNavCounts } from '@/mocks/ontology';
import { ErrorState } from '@/components/shared/ErrorState';
import { PropertiesTable } from '@/features/ontology/components/properties-table';
import { createPropertyColumnsLegacy } from '@/features/ontology/components/properties-table/columns-legacy';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { useQueryState } from 'nuqs';

interface PropertiesListClientProps {
  initialData: OntologyProperty[];
  objectTypes: ObjectType[];
  hasError: boolean;
}

export default function PropertiesListClient({
  initialData,
  objectTypes,
  hasError
}: PropertiesListClientProps) {
  const { t } = useI18n();
  const router = useRouter();
  const counts = getOntologyNavCounts('normal');
  const [objectTypeFilter, setObjectTypeFilter] = useQueryState('objectType', {
    defaultValue: objectTypes[0]?.id || ''
  });

  const filteredProperties = useMemo(() => {
    return initialData.filter((row) => {
      const matchesObjectType =
        !objectTypeFilter || row.objectTypeId === objectTypeFilter;
      return matchesObjectType;
    });
  }, [objectTypeFilter, initialData]);

  const columns = createPropertyColumnsLegacy((id: string) =>
    router.push(`/dashboard/ontology/properties/${id}`)
  );

  if (hasError) {
    return (
      <PageContainer sidebar={<OntologySidebar counts={counts} />}>
        <PageHeader
          title={t('ontology.properties.title')}
          description={t('ontology.properties.description')}
        />
        <ErrorState message={t('ontology.error')} />
      </PageContainer>
    );
  }

  return (
    <PageContainer sidebar={<OntologySidebar counts={counts} />}>
      <PageHeader
        title={t('ontology.properties.title')}
        description={t('ontology.properties.description')}
        right={
          <div className='flex items-center gap-2'>
            <label className='text-muted-foreground text-xs font-medium'>
              {t('ontology.objectTypes.singular', '对象类型')}
            </label>
            <Select
              value={objectTypeFilter}
              onValueChange={setObjectTypeFilter}
            >
              <SelectTrigger className='h-9 w-40'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {objectTypes.map((ot) => (
                  <SelectItem key={ot.id} value={ot.id}>
                    {ot.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        }
      />

      <PropertiesTable
        data={filteredProperties}
        columns={columns}
        totalItems={filteredProperties.length}
      />
    </PageContainer>
  );
}
