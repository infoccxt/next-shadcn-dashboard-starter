'use client';

import { SignUp as ClerkSignUpForm } from '@clerk/nextjs';
import { useI18n } from '@/components/shared/i18n-provider';

export default function SignUpViewPage() {
  const { t } = useI18n();
  return (
    <div className='bg-background flex min-h-screen items-center justify-center p-6'>
      <div className='w-full max-w-md space-y-6'>
        <div className='space-y-1'>
          <h1 className='text-2xl font-semibold'>{t('app.name')}</h1>
          <p className='text-muted-foreground text-sm'>{t('auth.signUp')}</p>
        </div>
        <ClerkSignUpForm />
      </div>
    </div>
  );
}
