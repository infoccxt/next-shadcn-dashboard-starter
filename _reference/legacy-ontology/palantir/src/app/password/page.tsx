import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const AUTH_COOKIE_NAME = 'site_auth';
const AUTH_COOKIE_VALUE = '1';
const DEFAULT_PASSWORD = process.env.SITE_PASSWORD ?? 'admin123';

async function verifyPassword(formData: FormData) {
  'use server';

  const password = formData.get('password')?.toString() ?? '';
  const from = formData.get('from')?.toString() || '/';

  if (password === DEFAULT_PASSWORD) {
    const cookieStore = await cookies();
    cookieStore.set(AUTH_COOKIE_NAME, AUTH_COOKIE_VALUE, {
      path: '/',
      httpOnly: true,
      maxAge: 60 * 60 * 8 // 8 hours
    });
    redirect(from);
  }

  redirect('/password?error=1&from=' + encodeURIComponent(from));
}

type SearchParams = {
  error?: string;
  from?: string;
};

interface PasswordPageProps {
  searchParams: Promise<SearchParams>;
}

export default async function PasswordPage({
  searchParams
}: PasswordPageProps) {
  const resolvedSearchParams = await searchParams;
  const hasError = resolvedSearchParams.error === '1';
  const from = resolvedSearchParams.from || '/';

  return (
    <div className='flex min-h-full items-center justify-center bg-slate-950 text-slate-100'>
      <div className='w-full max-w-sm rounded-xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg shadow-slate-900/40'>
        <h1 className='mb-4 text-lg font-semibold text-slate-50'>访问受保护</h1>
        <p className='mb-4 text-sm text-slate-300'>
          请输入访问密码继续浏览应用。
        </p>
        {hasError && (
          <p className='mb-3 text-sm text-red-400'>密码错误，请重试。</p>
        )}
        <form action={verifyPassword} className='space-y-4'>
          <input type='hidden' name='from' value={from} />
          <div className='space-y-1'>
            <label
              htmlFor='password'
              className='block text-sm font-medium text-slate-200'
            >
              密码
            </label>
            <input
              id='password'
              name='password'
              type='password'
              autoComplete='current-password'
              className='w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 ring-0 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500'
              placeholder='请输入访问密码'
            />
          </div>
          <button
            type='submit'
            className='inline-flex w-full items-center justify-center rounded-md bg-sky-600 px-3 py-2 text-sm font-medium text-white hover:bg-sky-500 focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:outline-none'
          >
            进入系统
          </button>
        </form>
      </div>
    </div>
  );
}
