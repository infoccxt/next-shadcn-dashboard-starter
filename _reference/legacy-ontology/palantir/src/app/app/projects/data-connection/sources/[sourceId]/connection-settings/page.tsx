'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useI18n } from '@/components/layout/LanguageProvider';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

const settingsNav = [
  { id: 'name-and-location', label: 'Name and location' },
  { id: 'connection-details', label: 'Connection details' },
  { id: 'export-configuration', label: 'Export configuration' },
  { id: 'code-import-configuration', label: 'Code import configuration' },
  { id: 'output-folder', label: 'Output folder' }
];

type ConnectionSettingsState = {
  sourceName: string;
  description: string;
  sourceLocation: string;
  // Connection details - S3
  connectionType: 'direct' | 'agent';
  s3Url: string;
  region: string;
  authType: 'accessKey' | 'iamRole' | 'none';
  accessKeyId: string;
  secretAccessKey: string;
  networkPolicy: string;
  // Connection details - Postgres
  host: string;
  port: string;
  databaseName: string;
  username: string;
  password: string;
  sslMode: 'require' | 'verify-ca' | 'disable';
  // Export configuration
  exportsEnabled: boolean;
  stagingPath: string;
  fileFormat: 'csv' | 'parquet' | 'json';
  writePermissions: string;
  // Code import
  codeImportEnabled: boolean;
  apiName: string;
  packageName: string;
  // Output folder
  outputFolder: string;
  inheritPermissions: boolean;
};

function Toggle({
  checked,
  onChange
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type='button'
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-5 w-9 items-center rounded-full border transition ${
        checked ? 'border-brand bg-brand' : 'border-slate-300 bg-slate-200'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
          checked ? 'translate-x-4' : 'translate-x-0.5'
        }`}
      />
    </button>
  );
}

export default function DataConnectionSourceConnectionSettingsPage() {
  const { t } = useI18n();
  const params = useParams<{ sourceId: string }>();
  const sourceId = params?.sourceId ?? '';
  // Determine source type based on sourceId
  const isPostgres = sourceId === 'postgres' || sourceId.includes('postgres');
  const isS3 =
    sourceId === 'aws-s3' ||
    sourceId === 'theme-park-snowflake' ||
    (sourceId.includes('s3') && !isPostgres);

  const [active, setActive] = useState('name-and-location');
  const [showPassword, setShowPassword] = useState(false);
  const [showSecretKey, setShowSecretKey] = useState(false);
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [connectionTestResult, setConnectionTestResult] = useState<
    'success' | 'error' | null
  >(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const [state, setState] = useState<ConnectionSettingsState>({
    sourceName: '[Taylor] Data Connection Lesson AWS S3',
    description: '',
    sourceLocation: '[Taylor] Data Connection Lesson /Ontologize Public-33fd9b',
    connectionType: 'direct',
    s3Url: 's3://s3-bucket.sandbox.training.palantir.com/',
    region: 'eu-west-1',
    authType: 'accessKey',
    accessKeyId: 'AKIA_REDACTED',
    secretAccessKey: '********',
    networkPolicy: '',
    host: 'database.sandbox.training.palantir.com',
    port: '5432',
    databaseName: 'postgres',
    username: 'postgres_user',
    password: '********',
    sslMode: 'require',
    exportsEnabled: false,
    stagingPath: '',
    fileFormat: 'parquet',
    writePermissions: '',
    codeImportEnabled: false,
    apiName: '',
    packageName: 'foundry',
    outputFolder:
      '/Ontologize Public-33fd9b/[Taylor] Data Connection Lesson/raw',
    inheritPermissions: true
  });

  useEffect(() => {
    // Detect source type based on sourceId
    if (isPostgres) {
      setState((s) => ({
        ...s,
        sourceName: 'Data Connection Training - Postgres'
      }));
    }
  }, [sourceId, isPostgres]);

  const handleTestConnection = async () => {
    setIsTestingConnection(true);
    setConnectionTestResult(null);
    // Simulate connection test
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setConnectionTestResult('success');
    setIsTestingConnection(false);
  };

  const handleSave = () => {
    // Save logic here
    setHasUnsavedChanges(false);
  };

  const updateState = (updates: Partial<ConnectionSettingsState>) => {
    setState((s) => ({ ...s, ...updates }));
    setHasUnsavedChanges(true);
  };

  return (
    <div className='flex min-h-[calc(100vh-160px)] flex-col'>
      <div className='grid flex-1 gap-6 lg:grid-cols-[220px_1fr]'>
        <aside className='rounded-lg border border-slate-200 bg-white'>
          <div className='border-b border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700'>
            {t('Connection settings', '连接设置')}
          </div>
          <nav className='p-2'>
            {settingsNav.map((item) => (
              <button
                key={item.id}
                type='button'
                onClick={() => setActive(item.id)}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm ${
                  active === item.id
                    ? 'text-brand bg-blue-50 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        <section className='space-y-4'>
          {/* Name and location */}
          {active === 'name-and-location' && (
            <div className='space-y-4 rounded-lg border border-slate-200 bg-white p-6'>
              <div className='text-lg font-semibold text-slate-900'>
                Name and location
              </div>

              <div className='rounded-lg border border-slate-200 bg-white p-4'>
                <div className='text-xs font-semibold text-slate-700'>
                  Source name
                </div>
                <label className='mt-3 block text-[11px] font-semibold text-slate-600'>
                  Name
                </label>
                <input
                  value={state.sourceName}
                  onChange={(e) => updateState({ sourceName: e.target.value })}
                  className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                />
                <div className='mt-1 text-[11px] text-slate-500'>
                  Provide a unique, distinguishable source name that differs
                  from other resources in this location.
                </div>
              </div>

              <div className='rounded-lg border border-slate-200 bg-white p-4'>
                <div className='text-xs font-semibold text-slate-700'>
                  Description
                </div>
                <label className='mt-3 block text-[11px] font-semibold text-slate-600'>
                  Description (optional)
                </label>
                <textarea
                  value={state.description}
                  onChange={(e) => updateState({ description: e.target.value })}
                  rows={3}
                  className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                  placeholder='Describe this data source...'
                />
              </div>

              <div className='rounded-lg border border-slate-200 bg-white p-4'>
                <div className='text-xs font-semibold text-slate-700'>
                  Source location
                </div>
                <div className='mt-3 flex items-center justify-between rounded border border-slate-200 bg-slate-50 px-3 py-2'>
                  <div className='text-xs text-slate-700'>
                    {state.sourceLocation}
                  </div>
                  <button
                    type='button'
                    className='text-brand text-xs font-medium hover:underline'
                  >
                    Move
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Connection details */}
          {active === 'connection-details' && (
            <div className='space-y-4 rounded-lg border border-slate-200 bg-white p-6'>
              <div className='text-lg font-semibold text-slate-900'>
                Connection details
              </div>

              {/* Connection type selector */}
              <div className='rounded-lg border border-slate-200 bg-white p-4'>
                <div className='text-xs font-semibold text-slate-700'>
                  Connection type
                </div>
                <div className='mt-3 grid gap-3 md:grid-cols-2'>
                  <button
                    type='button'
                    onClick={() => updateState({ connectionType: 'direct' })}
                    className={`rounded-lg border p-3 text-left ${
                      state.connectionType === 'direct'
                        ? 'border-brand bg-blue-50'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className='text-sm font-semibold text-slate-900'>
                      Direct connection
                    </div>
                    <div className='mt-1 text-xs text-slate-600'>
                      Connect directly to the source
                    </div>
                  </button>
                  <button
                    type='button'
                    onClick={() => updateState({ connectionType: 'agent' })}
                    className={`rounded-lg border p-3 text-left ${
                      state.connectionType === 'agent'
                        ? 'border-brand bg-blue-50'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className='text-sm font-semibold text-slate-900'>
                      Through an agent
                    </div>
                    <div className='mt-1 text-xs text-slate-600'>
                      Connect via a network agent
                    </div>
                  </button>
                </div>
              </div>

              {/* S3 Connection Settings */}
              {isS3 && (
                <>
                  <div className='rounded-lg border border-slate-200 bg-white p-4'>
                    <div className='text-xs font-semibold text-slate-700'>
                      Connection settings
                    </div>
                    <div className='mt-3 space-y-3'>
                      <div>
                        <label className='text-[11px] font-semibold text-slate-600'>
                          URL / Bucket
                        </label>
                        <input
                          value={state.s3Url}
                          onChange={(e) =>
                            updateState({ s3Url: e.target.value })
                          }
                          className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                          placeholder='s3://my-bucket-name/'
                        />
                      </div>
                      <div>
                        <label className='text-[11px] font-semibold text-slate-600'>
                          Region
                        </label>
                        <select
                          value={state.region}
                          onChange={(e) =>
                            updateState({ region: e.target.value })
                          }
                          className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2'
                        >
                          <option value='us-east-1'>us-east-1</option>
                          <option value='us-west-2'>us-west-2</option>
                          <option value='eu-west-1'>eu-west-1</option>
                          <option value='ap-southeast-1'>ap-southeast-1</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className='rounded-lg border border-slate-200 bg-white p-4'>
                    <div className='text-xs font-semibold text-slate-700'>
                      Authentication
                    </div>
                    <div className='mt-3'>
                      <select
                        value={state.authType}
                        onChange={(e) =>
                          updateState({
                            authType: e.target.value as
                              | 'accessKey'
                              | 'iamRole'
                              | 'none'
                          })
                        }
                        className='focus:border-brand focus:ring-brand/30 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2'
                      >
                        <option value='accessKey'>Access Key/Secret</option>
                        <option value='iamRole'>IAM Role</option>
                        <option value='none'>No Auth</option>
                      </select>
                    </div>

                    {state.authType === 'accessKey' && (
                      <div className='mt-3 space-y-3'>
                        <div>
                          <label className='text-[11px] font-semibold text-slate-600'>
                            Access Key ID
                          </label>
                          <input
                            value={state.accessKeyId}
                            onChange={(e) =>
                              updateState({ accessKeyId: e.target.value })
                            }
                            className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                          />
                        </div>
                        <div>
                          <label className='text-[11px] font-semibold text-slate-600'>
                            Secret Access Key
                          </label>
                          <div className='relative mt-1'>
                            <input
                              type={showSecretKey ? 'text' : 'password'}
                              value={state.secretAccessKey}
                              onChange={(e) =>
                                updateState({ secretAccessKey: e.target.value })
                              }
                              className='focus:border-brand focus:ring-brand/30 w-full rounded border border-slate-300 px-3 py-2 pr-10 text-sm outline-none focus:ring-2'
                            />
                            <button
                              type='button'
                              onClick={() => setShowSecretKey(!showSecretKey)}
                              className='absolute top-1/2 right-2 -translate-y-1/2 text-slate-400 hover:text-slate-600'
                            >
                              {showSecretKey ? (
                                <EyeSlashIcon className='h-4 w-4' />
                              ) : (
                                <EyeIcon className='h-4 w-4' />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* Postgres Connection Settings */}
              {isPostgres && (
                <>
                  <div className='rounded-lg border border-slate-200 bg-white p-4'>
                    <div className='text-xs font-semibold text-slate-700'>
                      Connection settings
                    </div>
                    <div className='mt-3 space-y-3'>
                      <div>
                        <label className='text-[11px] font-semibold text-slate-600'>
                          Host
                        </label>
                        <input
                          value={state.host}
                          onChange={(e) =>
                            updateState({ host: e.target.value })
                          }
                          className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                        />
                      </div>
                      <div className='grid gap-3 md:grid-cols-2'>
                        <div>
                          <label className='text-[11px] font-semibold text-slate-600'>
                            Port
                          </label>
                          <input
                            type='number'
                            value={state.port}
                            onChange={(e) =>
                              updateState({ port: e.target.value })
                            }
                            className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                          />
                        </div>
                        <div>
                          <label className='text-[11px] font-semibold text-slate-600'>
                            Database name
                          </label>
                          <input
                            value={state.databaseName}
                            onChange={(e) =>
                              updateState({ databaseName: e.target.value })
                            }
                            className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                          />
                        </div>
                      </div>
                      <div>
                        <label className='text-[11px] font-semibold text-slate-600'>
                          SSL Mode
                        </label>
                        <select
                          value={state.sslMode}
                          onChange={(e) =>
                            updateState({
                              sslMode: e.target.value as
                                | 'require'
                                | 'verify-ca'
                                | 'disable'
                            })
                          }
                          className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2'
                        >
                          <option value='require'>Require</option>
                          <option value='verify-ca'>Verify CA</option>
                          <option value='disable'>Disable</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className='rounded-lg border border-slate-200 bg-white p-4'>
                    <div className='text-xs font-semibold text-slate-700'>
                      Credentials
                    </div>
                    <div className='mt-3 space-y-3'>
                      <div>
                        <label className='text-[11px] font-semibold text-slate-600'>
                          Username
                        </label>
                        <input
                          value={state.username}
                          onChange={(e) =>
                            updateState({ username: e.target.value })
                          }
                          className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                        />
                      </div>
                      <div>
                        <label className='text-[11px] font-semibold text-slate-600'>
                          Password
                        </label>
                        <div className='relative mt-1'>
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={state.password}
                            onChange={(e) =>
                              updateState({ password: e.target.value })
                            }
                            className='focus:border-brand focus:ring-brand/30 w-full rounded border border-slate-300 px-3 py-2 pr-10 text-sm outline-none focus:ring-2'
                          />
                          <button
                            type='button'
                            onClick={() => setShowPassword(!showPassword)}
                            className='absolute top-1/2 right-2 -translate-y-1/2 text-slate-400 hover:text-slate-600'
                          >
                            {showPassword ? (
                              <EyeSlashIcon className='h-4 w-4' />
                            ) : (
                              <EyeIcon className='h-4 w-4' />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Network / Egress Policy */}
              <div className='rounded-lg border border-slate-200 bg-white p-4'>
                <div className='text-xs font-semibold text-slate-700'>
                  Network / Egress Policy
                </div>
                <div className='mt-3'>
                  <select
                    value={state.networkPolicy}
                    onChange={(e) =>
                      updateState({ networkPolicy: e.target.value })
                    }
                    className='focus:border-brand focus:ring-brand/30 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2'
                  >
                    <option value=''>Select a policy...</option>
                    <option value='default-policy'>
                      Default Egress Policy
                    </option>
                    <option value='custom-policy'>Custom Policy</option>
                  </select>
                </div>
              </div>

              {/* Test Connection Button */}
              <div className='flex items-center justify-end'>
                <button
                  type='button'
                  onClick={handleTestConnection}
                  disabled={isTestingConnection}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium ${
                    connectionTestResult === 'success'
                      ? 'bg-green-600 text-white'
                      : 'bg-brand text-white hover:bg-blue-600'
                  } disabled:opacity-50`}
                >
                  {isTestingConnection ? (
                    <>
                      <svg
                        className='h-4 w-4 animate-spin'
                        xmlns='http://www.w3.org/2000/svg'
                        fill='none'
                        viewBox='0 0 24 24'
                      >
                        <circle
                          className='opacity-25'
                          cx='12'
                          cy='12'
                          r='10'
                          stroke='currentColor'
                          strokeWidth='4'
                        ></circle>
                        <path
                          className='opacity-75'
                          fill='currentColor'
                          d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                        ></path>
                      </svg>
                      Testing...
                    </>
                  ) : connectionTestResult === 'success' ? (
                    <>
                      <svg
                        className='h-4 w-4'
                        fill='none'
                        stroke='currentColor'
                        viewBox='0 0 24 24'
                      >
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M5 13l4 4L19 7'
                        />
                      </svg>
                      Connection successful
                    </>
                  ) : (
                    'Test Connection'
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Export configuration */}
          {active === 'export-configuration' && (
            <div className='space-y-4 rounded-lg border border-slate-200 bg-white p-6'>
              <div className='text-lg font-semibold text-slate-900'>
                Export configuration
              </div>

              <div className='rounded-lg border border-slate-200 bg-white p-4'>
                <div className='flex items-center justify-between'>
                  <div>
                    <div className='text-sm font-semibold text-slate-900'>
                      Enable exports
                    </div>
                    <div className='mt-1 text-xs text-slate-600'>
                      Allow Foundry to write data back to this source
                    </div>
                  </div>
                  <Toggle
                    checked={state.exportsEnabled}
                    onChange={(value) => updateState({ exportsEnabled: value })}
                  />
                </div>

                {state.exportsEnabled && (
                  <div className='mt-4 space-y-3 border-t border-slate-200 pt-4'>
                    <div>
                      <label className='text-[11px] font-semibold text-slate-600'>
                        Staging path
                      </label>
                      <input
                        value={state.stagingPath}
                        onChange={(e) =>
                          updateState({ stagingPath: e.target.value })
                        }
                        className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                        placeholder='/staging/path'
                      />
                    </div>
                    <div>
                      <label className='text-[11px] font-semibold text-slate-600'>
                        File format
                      </label>
                      <select
                        value={state.fileFormat}
                        onChange={(e) =>
                          updateState({
                            fileFormat: e.target.value as
                              | 'csv'
                              | 'parquet'
                              | 'json'
                          })
                        }
                        className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2'
                      >
                        <option value='csv'>CSV</option>
                        <option value='parquet'>Parquet</option>
                        <option value='json'>JSON</option>
                      </select>
                    </div>
                    <div>
                      <label className='text-[11px] font-semibold text-slate-600'>
                        Write permissions
                      </label>
                      <input
                        value={state.writePermissions}
                        onChange={(e) =>
                          updateState({ writePermissions: e.target.value })
                        }
                        className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                        placeholder='Select permissions...'
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Code import configuration */}
          {active === 'code-import-configuration' && (
            <div className='space-y-4 rounded-lg border border-slate-200 bg-white p-6'>
              <div className='text-lg font-semibold text-slate-900'>
                Code import configuration
              </div>

              <div className='rounded-lg border border-slate-200 bg-white p-4'>
                <div className='flex items-center justify-between'>
                  <div>
                    <div className='text-sm font-semibold text-slate-900'>
                      Enable use in code
                    </div>
                    <div className='mt-1 text-xs text-slate-600'>
                      Allow this source to be referenced in Code Repositories
                    </div>
                  </div>
                  <Toggle
                    checked={state.codeImportEnabled}
                    onChange={(value) =>
                      updateState({ codeImportEnabled: value })
                    }
                  />
                </div>

                {state.codeImportEnabled && (
                  <div className='mt-4 space-y-3 border-t border-slate-200 pt-4'>
                    <div>
                      <label className='text-[11px] font-semibold text-slate-600'>
                        API Name / Alias
                      </label>
                      <input
                        value={state.apiName}
                        onChange={(e) =>
                          updateState({ apiName: e.target.value })
                        }
                        className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                        placeholder='my_s3_data'
                      />
                      <div className='mt-1 text-[11px] text-slate-500'>
                        Use this name to reference the source in Code
                        Repositories.
                      </div>
                    </div>
                    <div>
                      <label className='text-[11px] font-semibold text-slate-600'>
                        Package name
                      </label>
                      <input
                        value={state.packageName}
                        readOnly
                        className='mt-1 w-full rounded border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500'
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Output folder */}
          {active === 'output-folder' && (
            <div className='space-y-4 rounded-lg border border-slate-200 bg-white p-6'>
              <div className='text-lg font-semibold text-slate-900'>
                Output folder
              </div>

              <div className='rounded-lg border border-slate-200 bg-white p-4'>
                <div className='text-xs font-semibold text-slate-700'>
                  Default output folder
                </div>
                <div className='mt-3 flex items-center justify-between rounded border border-slate-200 bg-slate-50 px-3 py-2'>
                  <div className='text-xs text-slate-700'>
                    {state.outputFolder}
                  </div>
                  <button
                    type='button'
                    className='text-brand text-xs font-medium hover:underline'
                  >
                    Change
                  </button>
                </div>
                <div className='mt-3 flex items-center gap-2'>
                  <input
                    type='checkbox'
                    id='inherit-permissions'
                    checked={state.inheritPermissions}
                    onChange={(e) =>
                      updateState({ inheritPermissions: e.target.checked })
                    }
                    className='text-brand focus:ring-brand/30 h-4 w-4 rounded border-slate-300 focus:ring-2'
                  />
                  <label
                    htmlFor='inherit-permissions'
                    className='text-xs text-slate-700'
                  >
                    Inherit permissions from source folder
                  </label>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Save button */}
      <div className='mt-4 flex items-center justify-end border-t border-slate-200 pt-4'>
        {hasUnsavedChanges && (
          <span className='mr-4 text-xs text-slate-500'>Unsaved changes</span>
        )}
        <button
          type='button'
          onClick={handleSave}
          disabled={!hasUnsavedChanges}
          className={`rounded-lg px-4 py-2 text-sm font-medium ${
            hasUnsavedChanges
              ? 'bg-brand text-white hover:bg-blue-600'
              : 'cursor-not-allowed bg-slate-200 text-slate-500'
          }`}
        >
          Save
        </button>
      </div>
    </div>
  );
}
