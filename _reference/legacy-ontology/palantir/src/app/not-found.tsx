import Link from 'next/link';

export default function NotFound() {
  return (
    <div className='flex h-screen flex-col items-center justify-center p-4'>
      <h1 className='text-text mb-2 text-4xl font-bold'>404</h1>
      <h2 className='text-text mb-4 text-xl font-semibold'>Page Not Found</h2>
      <p className='text-text-muted mb-8 max-w-md text-center'>
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It might
        have been removed, renamed, or is temporarily unavailable.
      </p>
      <Link
        href='/'
        className='bg-brand hover:bg-brand-700 focus-visible:ring-brand/30 rounded-md px-6 py-2.5 text-sm font-medium text-white transition-colors focus-visible:ring-2 focus-visible:outline-none'
      >
        Return to Home
      </Link>
    </div>
  );
}
