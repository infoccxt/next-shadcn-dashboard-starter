'use client';
import { ClerkProvider } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import { useTheme } from 'next-themes';
import React from 'react';
import { ActiveThemeProvider } from '../active-theme';
import { I18nProvider } from '@/components/shared/i18n-provider';

const isClerkEnabled = ['clerk', 'both'].includes(
  process.env.NEXT_PUBLIC_AUTH_MODE || 'password'
);

export default function Providers({
  activeThemeValue,
  children
}: {
  activeThemeValue: string;
  children: React.ReactNode;
}) {
  const { resolvedTheme } = useTheme();

  return (
    <>
      <ActiveThemeProvider initialTheme={activeThemeValue}>
        <I18nProvider>
          {isClerkEnabled ? (
            <ClerkProvider
              appearance={{
                baseTheme: resolvedTheme === 'dark' ? dark : undefined
              }}
            >
              {children}
            </ClerkProvider>
          ) : (
            children
          )}
        </I18nProvider>
      </ActiveThemeProvider>
    </>
  );
}
