'use server';

import { redirect } from 'next/navigation';
import { verifyPassword } from '@/lib/auth/password';
import {
  createSession,
  setSessionCookie,
  clearSessionCookie
} from '@/lib/auth/session';

export async function login(
  prevState: { error?: string } | undefined,
  formData: FormData
) {
  const password = formData.get('password') as string;

  if (!password) {
    return { error: '请输入密码' };
  }

  if (!verifyPassword(password)) {
    return { error: '密码错误，请重试' };
  }

  const token = await createSession();
  await setSessionCookie(token);

  redirect('/dashboard/overview');
}

export async function logout() {
  await clearSessionCookie();
  redirect('/login');
}
