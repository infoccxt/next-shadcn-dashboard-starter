'use client';

import { useActionState } from 'react';
import { login } from '@/app/actions/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LockKeyhole } from 'lucide-react';

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(login, undefined);

  return (
    <div className='flex min-h-screen items-center justify-center p-6'>
      <div className='w-full max-w-sm space-y-6'>
        <div className='flex justify-center'>
          <div className='bg-primary/10 flex h-16 w-16 items-center justify-center rounded-full'>
            <LockKeyhole className='text-primary h-8 w-8' />
          </div>
        </div>

        <div className='space-y-1 text-center'>
          <h1 className='text-2xl font-semibold'>欢迎回来</h1>
          <p className='text-muted-foreground text-sm'>请输入访问密码以继续</p>
        </div>

        <form action={formAction} className='space-y-4'>
          <Input
            type='password'
            name='password'
            placeholder='输入密码'
            autoFocus
            disabled={pending}
            className='h-12 text-center text-lg'
          />

          {state?.error && (
            <p className='text-destructive text-center text-sm'>
              {state.error}
            </p>
          )}

          <Button type='submit' className='h-12 w-full' disabled={pending}>
            {pending ? '验证中...' : '登录'}
          </Button>
        </form>
      </div>
    </div>
  );
}
