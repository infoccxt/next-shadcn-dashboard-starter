'use client';

import dynamic from 'next/dynamic';

type FunctionNotebookLoaderProps = {
  mode: 'new' | 'existing';
  functionId?: string;
};

const FunctionNotebookEditor = dynamic(
  () =>
    import('./FunctionNotebookEditor').then(
      (mod) => mod.FunctionNotebookEditor
    ),
  {
    ssr: false,
    loading: () => (
      <div className='app-card text-muted-foreground p-6 text-sm'>
        Loading notebook editor...
      </div>
    )
  }
);

export function FunctionNotebookLoader(props: FunctionNotebookLoaderProps) {
  return <FunctionNotebookEditor {...props} />;
}
