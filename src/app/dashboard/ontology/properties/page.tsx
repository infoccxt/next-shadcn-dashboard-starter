import {
  getOntologyProperties,
  getOntologyObjectTypes
} from '@/mocks/ontology';
import PropertiesListClient from './properties-list-client';

export default function PropertiesPage() {
  const propertiesResult = getOntologyProperties('normal');
  const objectTypesResult = getOntologyObjectTypes('normal');

  const properties =
    'error' in propertiesResult ? [] : propertiesResult.items || [];
  const objectTypes =
    'error' in objectTypesResult ? [] : objectTypesResult.items || [];
  const hasError = 'error' in propertiesResult;

  return (
    <PropertiesListClient
      initialData={properties}
      objectTypes={objectTypes}
      hasError={hasError}
    />
  );
}
