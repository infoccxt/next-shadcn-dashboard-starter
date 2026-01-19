import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { PageContainer } from '@/components/shared/PageContainer';
import { getDataSourceById } from '@/mocks/demo-data-connection';
import DataSourceDetailClient from './detail-client';

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function DataSourceDetailPage({ params }: PageProps) {
  const { id } = await params;
  const result = getDataSourceById(id);

  if ('error' in result) {
    notFound();
  }

  const { item: dataSource } = result;

  if (!dataSource) {
    notFound();
  }

  return (
    <PageContainer>
      <Suspense fallback={<div>Loading...</div>}>
        <DataSourceDetailClient dataSource={dataSource} />
      </Suspense>
    </PageContainer>
  );
}
