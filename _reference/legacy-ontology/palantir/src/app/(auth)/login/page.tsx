import Link from 'next/link';

export default function LoginPage() {
  return (
    <main className='flex min-h-full items-center justify-center bg-slate-50 px-4'>
      <div className='w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-black/5'>
        <h1 className='mb-1 text-xl font-semibold text-slate-900'>
          登录控制台
        </h1>
        <p className='mb-6 text-xs text-slate-500'>
          此处仅为前端壳应用示例，暂未接入真实身份系统。
        </p>
        <form className='space-y-4'>
          <div className='space-y-2'>
            <label className='block text-xs font-medium text-slate-700'>
              企业邮箱
            </label>
            <input
              type='email'
              className='ring-brand/40 focus:border-brand block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2'
              placeholder='you@company.com'
            />
          </div>
          <div className='space-y-2'>
            <label className='block text-xs font-medium text-slate-700'>
              密码
            </label>
            <input
              type='password'
              className='ring-brand/40 focus:border-brand block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2'
              placeholder='••••••••'
            />
          </div>
          <button
            type='button'
            className='bg-brand text-brand-foreground mt-2 flex w-full items-center justify-center rounded-lg px-3 py-2 text-sm font-medium shadow hover:bg-blue-600'
          >
            模拟登录（跳转到组织管理）
          </button>
        </form>
        <p className='mt-4 text-center text-xs text-slate-500'>
          点击上方按钮不会发出真实请求，可直接{' '}
          <Link
            href='/app/org'
            className='text-brand underline-offset-4 hover:underline'
          >
            访问组织管理壳应用
          </Link>
          。
        </p>
      </div>
    </main>
  );
}
