'use client';

function SwitchDisabled() {
  return (
    <div className='relative inline-flex h-5 w-9 cursor-not-allowed items-center rounded-full bg-slate-200'>
      <span className='inline-block h-4 w-4 translate-x-0.5 rounded-full bg-white shadow' />
    </div>
  );
}

export default function NewSourceExportConfigurationPage() {
  return (
    <div className='mx-auto max-w-4xl space-y-5'>
      <h1 className='text-xl font-semibold text-slate-900'>
        Export configuration
      </h1>

      <div className='overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm'>
        {/* Info banner */}
        <div className='border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs leading-relaxed text-slate-700'>
          Enabling exports may be available even if the{' '}
          <span className='text-brand hover:underline'>
            point-and-click export workflows
          </span>
          , such as Table Exports, are not available on this connector. All
          sources may be used in code, and to{' '}
          <span className='text-brand hover:underline'>
            use sources in code
          </span>{' '}
          alongside other Foundry inputs requires exports to be enabled for the
          source. For this prototype we leave exports disabled.
        </div>

        {/* Content */}
        <div className='px-5 py-5'>
          <div className='rounded-lg border border-slate-200 bg-white px-4 py-4'>
            <div className='text-xs font-semibold text-slate-700'>
              Enable exports
            </div>

            <div className='mt-4 flex items-center justify-between'>
              <div className='space-y-1 text-xs text-slate-600'>
                <div className='font-medium text-slate-800'>
                  Enable exports to this source
                </div>
                <div className='max-w-2xl text-[11px] text-slate-500'>
                  This will allow people to export datasets from Foundry to this
                  source. By default, data without any markings will be
                  exportable. Additional security markings may require further
                  configuration.
                </div>
              </div>
              <SwitchDisabled />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
