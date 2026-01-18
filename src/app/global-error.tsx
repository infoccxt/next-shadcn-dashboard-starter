'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset?: () => void;
}) {
  useEffect(() => {
    void import('@sentry/nextjs').then((Sentry) => {
      Sentry.captureException(error);
    });
  }, [error]);

  return (
    <html>
      <body>
        <h1>Something went wrong</h1>
        <p>
          Try refreshing the page. If the problem persists, please contact
          support.
        </p>
        {reset ? <button onClick={() => reset()}>Try again</button> : null}
      </body>
    </html>
  );
}
