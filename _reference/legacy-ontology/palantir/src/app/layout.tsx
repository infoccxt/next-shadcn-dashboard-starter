import type { ReactNode } from 'react';
import { IBM_Plex_Sans } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/components/layout/LanguageProvider';
import { Toaster } from '@/components/ui/Toaster';

export const metadata = {
  title: 'Enterprise SaaS Console',
  description: 'Enterprise SaaS admin console for organization management'
};

export const runtime = 'edge';

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans'
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang='zh-CN'>
      <body
        className={`${ibmPlexSans.variable} bg-background text-foreground flex h-screen flex-col font-sans`}
      >
        <div className='border-border bg-muted/40 shrink-0 border-b px-4 py-2 text-center text-xs font-bold text-red-600'>
          当前工程仅作为理解业务逻辑，实现以figma&amp;PRD为准
        </div>
        <div className='min-h-0 flex-1 overflow-hidden'>
          <LanguageProvider>{children}</LanguageProvider>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
