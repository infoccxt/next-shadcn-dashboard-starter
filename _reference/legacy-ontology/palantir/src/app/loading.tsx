export default function Loading() {
  return (
    <div className='bg-background flex min-h-full items-center justify-center'>
      <div className='text-muted-foreground flex flex-col items-center gap-3'>
        <div className='border-muted-foreground/30 border-t-primary h-8 w-8 animate-spin rounded-full border-2' />
        <p className='text-sm'>Loading...</p>
      </div>
    </div>
  );
}
