'use client';

import dynamic from 'next/dynamic';
import type { FunctionEditorProps } from './types';

const FunctionEditor = dynamic(
  () =>
    import('./FunctionEditor').then((mod) => ({ default: mod.FunctionEditor })),
  {
    ssr: false,
    loading: () => (
      <div className='flex min-h-screen items-center justify-center bg-slate-50'>
        <div className='rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm'>
          正在加载编辑器...
        </div>
      </div>
    )
  }
);

export function FunctionEditorLoader(props: FunctionEditorProps) {
  return <FunctionEditor {...props} />;
}
