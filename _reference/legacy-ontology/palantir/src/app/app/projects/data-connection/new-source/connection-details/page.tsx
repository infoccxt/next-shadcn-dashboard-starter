'use client';

import { useNewSourceWizard } from '../_wizard';

export default function NewSourceConnectionDetailsPage() {
  const { state, setState } = useNewSourceWizard();
  const isPostgres = state.sourceTypeId === 'postgres';

  return (
    <div className='mx-auto max-w-5xl'>
      <div className='grid gap-6 lg:grid-cols-[1fr_320px]'>
        <div className='space-y-4'>
          <div className='text-xl font-semibold text-slate-900'>
            Source Setup
          </div>

          <div className='rounded-lg border border-slate-200 bg-white p-4'>
            <div className='text-xs font-semibold text-slate-700'>
              Connection settings
            </div>

            <div className='mt-3 space-y-3'>
              {isPostgres ? (
                <>
                  <div>
                    <label className='text-[11px] font-semibold text-slate-600'>
                      Host type
                    </label>
                    <select
                      value={state.pgHostType}
                      onChange={(e) =>
                        setState((s) => ({
                          ...s,
                          pgHostType: e.target.value as 'hostname'
                        }))
                      }
                      className='mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm'
                    >
                      <option value='hostname'>hostname</option>
                    </select>
                  </div>

                  <div>
                    <label className='text-[11px] font-semibold text-slate-600'>
                      Hostname
                    </label>
                    <input
                      value={state.pgHostname}
                      onChange={(e) =>
                        setState((s) => ({ ...s, pgHostname: e.target.value }))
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
                        value={state.pgPort}
                        onChange={(e) =>
                          setState((s) => ({ ...s, pgPort: e.target.value }))
                        }
                        className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                      />
                    </div>
                    <div>
                      <label className='text-[11px] font-semibold text-slate-600'>
                        Database name
                      </label>
                      <input
                        value={state.pgDatabaseName}
                        onChange={(e) =>
                          setState((s) => ({
                            ...s,
                            pgDatabaseName: e.target.value
                          }))
                        }
                        className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                      />
                    </div>
                  </div>

                  <div className='text-[11px] text-slate-500'>
                    Step5（PG）：Host
                    type=hostname，Hostname=database.sandbox.training.palantir.com，Port=5432，Database
                    name=postgres
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className='text-[11px] font-semibold text-slate-600'>
                      URL
                    </label>
                    <input
                      value={state.s3Url}
                      onChange={(e) =>
                        setState((s) => ({ ...s, s3Url: e.target.value }))
                      }
                      className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                    />
                    <div className='mt-1 text-[11px] text-slate-500'>
                      URL of the S3 bucket. Data connection supports the s3a
                      protocol. Should contain a trailing slash.
                    </div>
                  </div>

                  <div>
                    <label className='text-[11px] font-semibold text-slate-600'>
                      S3 endpoint
                    </label>
                    <input
                      value={state.s3Endpoint}
                      onChange={(e) =>
                        setState((s) => ({ ...s, s3Endpoint: e.target.value }))
                      }
                      className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                    />
                    <div className='mt-1 text-[11px] text-slate-500'>
                      The endpoint to use to access S3.
                    </div>
                  </div>

                  <div>
                    <label className='text-[11px] font-semibold text-slate-600'>
                      Region
                    </label>
                    <input
                      value={state.region}
                      onChange={(e) =>
                        setState((s) => ({ ...s, region: e.target.value }))
                      }
                      className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          <div className='rounded-lg border border-slate-200 bg-white p-4'>
            <div className='text-xs font-semibold text-slate-700'>
              Credentials
            </div>
            {isPostgres ? (
              <div className='mt-3 space-y-3'>
                <div>
                  <label className='text-[11px] font-semibold text-slate-600'>
                    Username
                  </label>
                  <input
                    value={state.pgUsername}
                    onChange={(e) =>
                      setState((s) => ({ ...s, pgUsername: e.target.value }))
                    }
                    className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                  />
                </div>
                <div>
                  <label className='text-[11px] font-semibold text-slate-600'>
                    Password
                  </label>
                  <input
                    type='password'
                    value={state.pgPassword}
                    onChange={(e) =>
                      setState((s) => ({ ...s, pgPassword: e.target.value }))
                    }
                    className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                  />
                </div>
                <div className='text-[11px] text-slate-500'>
                  Step5（PG）：Username=postgres_user，Password=********（示例）
                </div>
              </div>
            ) : (
              <>
                <div className='mt-3'>
                  <select
                    value={state.credentialsType}
                    onChange={(e) =>
                      setState((s) => ({
                        ...s,
                        credentialsType: e.target.value as 'accessKey' | 'none'
                      }))
                    }
                    className='w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm'
                  >
                    <option value='accessKey'>Access key and secret</option>
                    <option value='none'>None</option>
                  </select>
                </div>

                {state.credentialsType === 'accessKey' && (
                  <div className='mt-3 space-y-3'>
                    <div>
                      <label className='text-[11px] font-semibold text-slate-600'>
                        Access key ID
                      </label>
                      <input
                        value={state.accessKeyId}
                        onChange={(e) =>
                          setState((s) => ({
                            ...s,
                            accessKeyId: e.target.value
                          }))
                        }
                        className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                      />
                    </div>
                    <div>
                      <label className='text-[11px] font-semibold text-slate-600'>
                        Secret access key
                      </label>
                      <input
                        type='password'
                        value={state.secretAccessKey}
                        onChange={(e) =>
                          setState((s) => ({
                            ...s,
                            secretAccessKey: e.target.value
                          }))
                        }
                        className='focus:border-brand focus:ring-brand/30 mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2'
                      />
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          <div className='rounded-lg border border-slate-200 bg-white p-4'>
            <div className='flex items-center justify-between'>
              <div className='text-xs font-semibold text-slate-700'>
                Network connectivity
              </div>
              <button className='text-brand text-xs font-medium hover:underline'>
                Switch to connect via Agent
              </button>
            </div>

            <div className='mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 text-center'>
              <div className='mx-auto mb-2 h-10 w-10 rounded-full bg-white text-slate-500'>
                ☁️
              </div>
              <div className='text-sm font-semibold text-slate-900'>
                Select a policy
              </div>
              <div className='mt-1 text-xs text-slate-600'>
                A network egress policy is required to connect to sources
                outside Foundry&apos;s secure network.
              </div>
              <div className='mt-3 flex items-center justify-center gap-2'>
                <button className='rounded border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50'>
                  + Use existing policy
                </button>
                <button className='rounded border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50'>
                  Request new policy
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className='rounded-lg border border-slate-200 bg-white p-4'>
          <div className='text-xs font-semibold text-slate-700'>
            Previewing source
          </div>
          <div className='mt-2 text-[11px] text-slate-600'>
            These resources are a preview of what can be synced into Foundry.
          </div>
          <button className='bg-brand mt-3 w-full rounded px-3 py-2 text-sm font-medium text-white hover:bg-blue-600'>
            Preview source
          </button>
        </div>
      </div>
    </div>
  );
}
