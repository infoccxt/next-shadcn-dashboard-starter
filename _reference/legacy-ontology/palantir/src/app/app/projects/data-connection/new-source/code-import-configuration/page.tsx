'use client';

import { useState } from 'react';
import { useNewSourceWizard } from '../_wizard';

function Switch({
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

export default function NewSourceCodeImportConfigurationPage() {
  const { state, setState } = useNewSourceWizard();
  const [allowComputeImports, setAllowComputeImports] = useState(false);

  const usageDisabled = !state.codeImportEnabled && !allowComputeImports;

  return (
    <div className='mx-auto max-w-4xl space-y-5'>
      <h1 className='text-xl font-semibold text-slate-900'>
        Code import configuration
      </h1>

      {/* Enable code imports */}
      <div className='overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm'>
        <div className='border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs text-slate-700'>
          Enable code imports to allow this Source to be used directly in code
          repositories or compute modules using the configured connection
          details.
        </div>

        <div className='space-y-4 px-5 py-5'>
          {/* Code repositories */}
          <div className='flex items-start justify-between gap-4'>
            <div className='max-w-2xl space-y-1 text-xs text-slate-600'>
              <div className='text-sm font-medium text-slate-900'>
                Allow this source to be imported into code repositories
              </div>
              <p>
                When a source is imported into a code repository, users with
                access to the repository can write custom code using the
                connection details configured for that source, including
                accessing secret values.
              </p>
            </div>
            <Switch
              checked={state.codeImportEnabled}
              onChange={(value) =>
                setState((s) => ({ ...s, codeImportEnabled: value }))
              }
            />
          </div>

          {/* Compute modules */}
          <div className='flex items-start justify-between gap-4 border-t border-slate-100 pt-4'>
            <div className='max-w-2xl space-y-1 text-xs text-slate-600'>
              <div className='text-sm font-medium text-slate-900'>
                Allow this source to be imported into compute modules
              </div>
              <p>
                When a source is imported into a compute module, users can
                execute custom code using the connection details configured for
                that source. Secret values will be available as plaintext
                environment variables to the code running in compute modules.
              </p>
            </div>
            <Switch
              checked={allowComputeImports}
              onChange={(value) => setAllowComputeImports(value)}
            />
          </div>

          {/* API Name input */}
          <div className='mt-2 rounded-lg border border-slate-200 bg-white p-4'>
            <div className='text-xs font-semibold text-slate-700'>API Name</div>
            <input
              value={state.apiName}
              onChange={(e) =>
                setState((s) => ({ ...s, apiName: e.target.value }))
              }
              disabled={!state.codeImportEnabled}
              placeholder='FirstLastnameS3Source'
              className='focus:border-brand focus:ring-brand/30 mt-2 w-full rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 disabled:bg-slate-50'
            />
            {state.codeImportEnabled && !state.apiName.trim() && (
              <div className='mt-1 text-[11px] text-red-600'>
                Please provide a unique API name (camelCase / PascalCase).
              </div>
            )}
          </div>

          {/* Info banner */}
          <div className='mt-1 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-xs text-blue-900'>
            Source editors can always remove imports or disallow imports, even
            if the source is imported into a code resource they don&apos;t have
            access to.
          </div>
        </div>
      </div>

      {/* Usage in code section */}
      <div className='overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm'>
        <div className='border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-semibold text-slate-700'>
          Usage in code
        </div>
        <div className='px-5 py-6 text-xs text-slate-600'>
          {usageDisabled ? (
            <p>
              Usage in code is not allowed for this Source. Go to{' '}
              <span className='text-brand font-medium hover:underline'>
                Connection settings
              </span>{' '}
              to enable it.
            </p>
          ) : (
            <p>
              Once enabled, code repositories and compute modules that import
              this Source will appear here.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
