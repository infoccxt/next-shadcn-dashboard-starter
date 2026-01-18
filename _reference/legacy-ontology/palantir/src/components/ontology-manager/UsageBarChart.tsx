'use client';

import { useI18n } from '@/components/layout/LanguageProvider';

export function UsageBarChart() {
  const { t } = useI18n();

  // Generate mock data for last 30 days (grouped by week for better visualization)
  const generateChartData = () => {
    const categories = [
      t('Week 1', '第1周'),
      t('Week 2', '第2周'),
      t('Week 3', '第3周'),
      t('Week 4', '第4周')
    ];

    // Mock data: [reads, writes] for each week
    const data = [
      [320, 145],
      [280, 132],
      [350, 178],
      [284, 112]
    ];

    return { categories, data };
  };

  const { categories, data } = generateChartData();
  const maxValue = Math.max(...data.flat()) * 1.2; // Add 20% padding

  return (
    <div className='h-32 rounded border border-gray-200 bg-gray-50 p-4'>
      <div className='flex h-full items-end justify-between gap-2'>
        {data.map((values, index) => {
          const [reads, writes] = values;
          const readsHeight = (reads / maxValue) * 100;
          const writesHeight = (writes / maxValue) * 100;

          return (
            <div
              key={index}
              className='flex h-full flex-1 flex-col items-center gap-1'
            >
              <div className='flex h-full w-full items-end gap-1'>
                {/* Reads bar */}
                <div
                  className='group relative flex-1 rounded-t bg-blue-500 transition-colors hover:bg-blue-600'
                  style={{ height: `${readsHeight}%` }}
                  title={`${t('Reads', '读取')}: ${reads}`}
                >
                  <div className='absolute -top-6 left-1/2 z-10 -translate-x-1/2 rounded bg-gray-900 px-1.5 py-0.5 text-[10px] whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100'>
                    {reads}
                  </div>
                </div>
                {/* Writes bar */}
                <div
                  className='group relative flex-1 rounded-t bg-green-500 transition-colors hover:bg-green-600'
                  style={{ height: `${writesHeight}%` }}
                  title={`${t('Writes', '写入')}: ${writes}`}
                >
                  <div className='absolute -top-6 left-1/2 z-10 -translate-x-1/2 rounded bg-gray-900 px-1.5 py-0.5 text-[10px] whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100'>
                    {writes}
                  </div>
                </div>
              </div>
              <div className='mt-1 text-center text-[10px] text-gray-600'>
                {categories[index]}
              </div>
            </div>
          );
        })}
      </div>
      {/* Legend */}
      <div className='mt-2 flex items-center justify-center gap-4'>
        <div className='flex items-center gap-1.5'>
          <div className='h-3 w-3 rounded bg-blue-500'></div>
          <span className='text-[10px] text-gray-600'>
            {t('Reads', '读取')}
          </span>
        </div>
        <div className='flex items-center gap-1.5'>
          <div className='h-3 w-3 rounded bg-green-500'></div>
          <span className='text-[10px] text-gray-600'>
            {t('Writes', '写入')}
          </span>
        </div>
      </div>
    </div>
  );
}
