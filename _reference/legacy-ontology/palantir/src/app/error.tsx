'use client';

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <div className='bg-background flex min-h-full items-center justify-center p-6'>
      <div className='border-border bg-card w-full max-w-md rounded-xl border p-6 text-center shadow-sm'>
        <h1 className='text-foreground text-lg font-semibold'>
          Something went wrong
        </h1>
        <p className='text-muted-foreground mt-2 text-sm'>
          {error.message || 'An unexpected error occurred. Please try again.'}
        </p>
        <button onClick={reset} className='btn-primary mt-6 w-full'>
          Retry
        </button>
      </div>
    </div>
  );
}
