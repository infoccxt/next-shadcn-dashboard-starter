import { getOntologyLinkTypes } from '@/mocks/ontology';
import LinkTypesListClient from './link-types-list-client';

export default function LinkTypesPage() {
  const result = getOntologyLinkTypes('normal');
  const linkTypes = 'error' in result ? [] : result.items || [];
  const hasError = 'error' in result;

  return <LinkTypesListClient initialData={linkTypes} hasError={hasError} />;
}
