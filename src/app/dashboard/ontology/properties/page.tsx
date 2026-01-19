import { getOntologyProperties } from '@/mocks/ontology';
import PropertiesListClient from './properties-list-client';

export default function PropertiesPage() {
  const propertiesResult = getOntologyProperties('normal');

  const properties =
    'error' in propertiesResult ? [] : propertiesResult.items || [];
  const hasError = 'error' in propertiesResult;

  return <PropertiesListClient initialData={properties} hasError={hasError} />;
}
