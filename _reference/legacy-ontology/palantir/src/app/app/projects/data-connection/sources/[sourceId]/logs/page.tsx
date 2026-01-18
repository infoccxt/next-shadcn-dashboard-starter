'use client';

import { useI18n } from '@/components/layout/LanguageProvider';

export default function DataConnectionSourceLogsPage() {
  const { t } = useI18n();

  return (
    <div className='rounded-lg border border-slate-200 bg-white p-10 text-center text-sm text-slate-600'>
      {t('Logs (prototype placeholder)', 'Logs（原型占位）')}
    </div>
  );
}
