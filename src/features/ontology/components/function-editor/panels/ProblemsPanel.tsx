'use client';

import { useI18n } from '@/components/shared/i18n-provider';

export function ProblemsPanel() {
  const { t } = useI18n();

  return (
    <div className='border-t border-slate-200 px-4 py-3 text-xs text-slate-500'>
      {t('No problems detected', '未检测到问题')}
    </div>
  );
}
