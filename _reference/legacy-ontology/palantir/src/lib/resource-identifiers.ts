/**
 * Unified Resource Identifier Management
 * Provides consistent RID and API Name generation for all Foundry resources
 */

import { AWS_CONFIG } from '@/config/aws';

/**
 * Resource types supported in Foundry
 */
export type ResourceType =
  | 'ontology'
  | 'object-type'
  | 'property'
  | 'link-type'
  | 'action-type'
  | 'interface'
  | 'value-type'
  | 'function'
  | 'parameter'
  | 'type-class';

/**
 * Convert display name to resource ID (kebab-case)
 * @example "Customer Account" -> "customer-account"
 * @example "[Gena] Flight Alert" -> "gena-flight-alert"
 */
export function toResourceId(displayName: string): string {
  return displayName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/**
 * Convert display name to ontology segment for ARN
 * @example "Ontologize Public Ontology" -> "ontologize-public-ontology"
 */
export function toOntologySegment(ontologyName: string): string {
  return toResourceId(ontologyName);
}

/**
 * Generate Resource ID (RID) in ARN format
 * @param resourceType - Type of the resource
 * @param resourceId - Unique identifier (kebab-case)
 * @param ontologyId - Parent ontology ID (required for most resources)
 * @param parentIds - Additional parent resource IDs (for nested resources)
 * @returns ARN-formatted RID
 *
 * @example
 * generateRID('ontology', 'ontologize-public')
 * // "arn:aws:foundry:us-east-1:123456789012:ontology/ontologize-public"
 *
 * generateRID('object-type', 'customer', 'ontologize-public')
 * // "arn:aws:foundry:us-east-1:123456789012:ontology/ontologize-public/object-type/customer"
 *
 * generateRID('property', 'email', 'ontologize-public', { objectTypeId: 'customer' })
 * // "arn:aws:foundry:us-east-1:123456789012:ontology/ontologize-public/object-type/customer/property/email"
 */
export function generateRID(
  resourceType: ResourceType,
  resourceId: string,
  ontologyId?: string,
  parentIds?: {
    objectTypeId?: string;
    linkTypeId?: string;
    actionTypeId?: string;
    functionId?: string;
  }
): string {
  const { partition, service, region, accountId } = AWS_CONFIG;
  const base = `arn:${partition}:${service}:${region}:${accountId}`;

  // Ontology doesn't need a parent
  if (resourceType === 'ontology') {
    return `${base}:ontology/${resourceId}`;
  }

  // All other resources require an ontology
  if (!ontologyId) {
    throw new Error(
      `Ontology ID is required for resource type: ${resourceType}`
    );
  }

  const ontologyPath = `ontology/${ontologyId}`;

  // Build resource path based on hierarchy
  switch (resourceType) {
    case 'object-type':
    case 'link-type':
    case 'action-type':
    case 'interface':
    case 'value-type':
    case 'function':
    case 'type-class':
      return `${base}:${ontologyPath}/${resourceType}/${resourceId}`;

    case 'property':
      if (!parentIds?.objectTypeId) {
        throw new Error('Object Type ID is required for property');
      }
      return `${base}:${ontologyPath}/object-type/${parentIds.objectTypeId}/property/${resourceId}`;

    case 'parameter':
      if (!parentIds?.actionTypeId && !parentIds?.functionId) {
        throw new Error(
          'Action Type ID or Function ID is required for parameter'
        );
      }
      if (parentIds.actionTypeId) {
        return `${base}:${ontologyPath}/action-type/${parentIds.actionTypeId}/parameter/${resourceId}`;
      }
      return `${base}:${ontologyPath}/function/${parentIds.functionId}/parameter/${resourceId}`;

    default:
      throw new Error(`Unknown resource type: ${resourceType}`);
  }
}

/**
 * Generate API Name from display name (PascalCase)
 * @example "Customer Account" -> "CustomerAccount"
 * @example "[Gena] Flight Alert" -> "GenaFlightAlert"
 * @example "Update Credit Limit" -> "UpdateCreditLimit"
 */
export function generateAPIName(displayName: string): string {
  return displayName
    .replace(/[^a-zA-Z0-9\s]/g, '') // Remove special characters
    .split(/\s+/) // Split by whitespace
    .filter((word) => word.length > 0) // Remove empty strings
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('');
}

/**
 * Validate RID format
 */
export function validateRID(rid: string): boolean {
  const ridPattern =
    /^arn:[a-z]+:[a-z]+:[a-z0-9-]+:\d+:(ontology|object-type|property|link-type|action-type|interface|value-type|function|parameter|type-class)\/.+$/;
  return ridPattern.test(rid);
}

/**
 * Validate API Name format (PascalCase, alphanumeric only)
 */
export function validateAPIName(apiName: string): boolean {
  const apiNamePattern = /^[A-Z][a-zA-Z0-9]*$/;
  return apiNamePattern.test(apiName);
}

/**
 * Extract resource type from RID
 */
export function extractResourceType(rid: string): ResourceType | null {
  const match = rid.match(/:([a-z-]+)\//);
  if (!match) return null;

  const type = match[1];
  const validTypes: ResourceType[] = [
    'ontology',
    'object-type',
    'property',
    'link-type',
    'action-type',
    'interface',
    'value-type',
    'function',
    'parameter',
    'type-class'
  ];

  return validTypes.includes(type as ResourceType)
    ? (type as ResourceType)
    : null;
}

/**
 * Parse RID into components
 */
export function parseRID(rid: string): {
  partition: string;
  service: string;
  region: string;
  accountId: string;
  resourceType: ResourceType | null;
  resourcePath: string;
} | null {
  const arnPattern = /^arn:([^:]+):([^:]+):([^:]+):([^:]+):(.+)$/;
  const match = rid.match(arnPattern);

  if (!match) return null;

  const [, partition, service, region, accountId, resourcePath] = match;
  const resourceType = extractResourceType(rid);

  return {
    partition,
    service,
    region,
    accountId,
    resourceType,
    resourcePath
  };
}
