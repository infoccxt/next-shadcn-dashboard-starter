'use client';

import type { Dispatch, ReactNode, SetStateAction } from 'react';
import { createContext, useContext, useMemo, useState } from 'react';

export type WizardConnectionType = 'direct' | 'agent';
export type WizardCredentialsType = 'none' | 'accessKey';

export type NewSourceWizardState = {
  sourceTypeId: string;
  connectionType: WizardConnectionType;
  name: string;
  projectLocation: string;
  s3Url: string;
  s3Endpoint: string;
  region: string;
  pgHostType: 'hostname';
  pgHostname: string;
  pgPort: string;
  pgDatabaseName: string;
  pgUsername: string;
  pgPassword: string;
  credentialsType: WizardCredentialsType;
  accessKeyId: string;
  secretAccessKey: string;
  outputFolderPath: string;
  codeImportEnabled: boolean;
  apiName: string;
};

type NewSourceWizardContextValue = {
  state: NewSourceWizardState;
  setState: Dispatch<SetStateAction<NewSourceWizardState>>;
};

const NewSourceWizardContext =
  createContext<NewSourceWizardContextValue | null>(null);

export function NewSourceWizardProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<NewSourceWizardState>({
    sourceTypeId: 's3',
    connectionType: 'direct',
    name: '',
    projectLocation: '[Taylor] Data Connection Lesson',
    s3Url: 's3://s3-bucket.sandbox.training.palantir.com/',
    s3Endpoint: 's3.amazonaws.com',
    region: 'eu-west-1',
    pgHostType: 'hostname',
    pgHostname: 'database.sandbox.training.palantir.com',
    pgPort: '5432',
    pgDatabaseName: 'postgres',
    pgUsername: 'postgres_user',
    pgPassword: '********',
    credentialsType: 'accessKey',
    accessKeyId: 'AKIA_REDACTED',
    secretAccessKey: '********',
    outputFolderPath: '',
    codeImportEnabled: false,
    apiName: ''
  });

  const value = useMemo(() => ({ state, setState }), [state]);

  return (
    <NewSourceWizardContext.Provider value={value}>
      {children}
    </NewSourceWizardContext.Provider>
  );
}

export function useNewSourceWizard() {
  const ctx = useContext(NewSourceWizardContext);
  if (!ctx) throw new Error('useNewSourceWizard must be used within provider');
  return ctx;
}

export type SourceTypeCategory =
  | 'databases'
  | 'cloud-storage'
  | 'enterprise-saas'
  | 'industrial-iot'
  | 'developer-protocols';

export type SourceType = {
  id: string;
  title: string;
  subtitle: string;
  category: SourceTypeCategory;
  featured?: boolean;
  disabled?: boolean;
};

export const sourceTypeCategories: {
  id: SourceTypeCategory;
  label: string;
}[] = [
  { id: 'databases', label: 'Databases & Warehouses' },
  { id: 'cloud-storage', label: 'Cloud Storage & Files' },
  { id: 'enterprise-saas', label: 'Enterprise Apps / SaaS' },
  { id: 'industrial-iot', label: 'Industrial & IoT' },
  { id: 'developer-protocols', label: 'Developer Protocols' }
];

export const sourceTypes: SourceType[] = [
  // 14.1 核心数据库 & 数仓 (Databases & Warehouses)
  { id: 'mysql', title: 'MySQL', subtitle: 'JDBC', category: 'databases' }
];
