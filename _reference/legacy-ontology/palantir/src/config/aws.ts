/**
 * AWS Foundry Configuration
 * Used for generating Resource IDs (RIDs) in ARN format
 */
export const AWS_CONFIG = {
  partition: 'aws',
  service: 'foundry',
  region: 'us-east-1',
  accountId: '123456789012'
} as const;
