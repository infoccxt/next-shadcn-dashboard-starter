import { SparklesIcon } from '@heroicons/react/24/outline';

export default function ActionTypeAutomationsPage() {
  return (
    <div className='space-y-4'>
      <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
        <div className='flex items-center gap-2'>
          <SparklesIcon className='h-5 w-5 text-slate-500' />
          <p className='text-sm font-semibold text-slate-900'>自动化</p>
        </div>
        <p className='mt-1 text-xs text-slate-600'>
          为此操作类型配置自动化触发器和集成（占位符 UI）。
        </p>
      </div>
      <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
        <p className='text-xs font-semibold text-slate-500'>暂无自动化</p>
        <p className='mt-2 text-xs text-slate-600'>Add integrations later.</p>
      </div>
    </div>
  );
}
