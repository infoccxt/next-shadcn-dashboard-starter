'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';

type SyncRow = {
  name: string;
  dataset: string;
  status: 'Succeeded' | 'Running' | 'Queued' | 'Failed';
  lastRun: string;
  nextRun: string;
  records: string;
  duration: string;
};

const mockSyncs: SyncRow[] = [
  {
    name: 'Daily downtime import',
    dataset: 'plant_downtime_new.csv',
    status: 'Succeeded',
    lastRun: 'Today 03:53 PM',
    nextRun: 'Tonight 12:00 AM',
    records: '3.4k',
    duration: '41s'
  },
  {
    name: 'Ad hoc validation',
    dataset: 'plant_downtime_new.csv',
    status: 'Running',
    lastRun: '—',
    nextRun: 'In progress',
    records: '—',
    duration: '—'
  },
  {
    name: 'Weekly production report',
    dataset: 'production_weekly.csv',
    status: 'Succeeded',
    lastRun: 'Yesterday 11:30 AM',
    nextRun: 'Next Monday 09:00 AM',
    records: '12.5k',
    duration: '2m 15s'
  },
  {
    name: 'Monthly inventory sync',
    dataset: 'inventory_monthly.xlsx',
    status: 'Queued',
    lastRun: 'Last month',
    nextRun: 'Tomorrow 06:00 AM',
    records: '—',
    duration: '—'
  },
  {
    name: 'Real-time sensor data',
    dataset: 'sensor_data_stream.json',
    status: 'Running',
    lastRun: 'Just now',
    nextRun: 'Continuous',
    records: '45.2k',
    duration: '5m 32s'
  },
  {
    name: 'Customer feedback import',
    dataset: 'feedback_q4.csv',
    status: 'Failed',
    lastRun: 'Today 02:15 PM',
    nextRun: 'Retry in 1h',
    records: '0',
    duration: '—'
  },
  {
    name: 'Sales transaction sync',
    dataset: 'transactions_daily.csv',
    status: 'Succeeded',
    lastRun: 'Today 01:00 PM',
    nextRun: 'Tomorrow 01:00 PM',
    records: '8.7k',
    duration: '1m 08s'
  },
  {
    name: 'User activity log',
    dataset: 'activity_logs.csv',
    status: 'Succeeded',
    lastRun: 'Today 12:00 PM',
    nextRun: 'Tomorrow 12:00 PM',
    records: '156.3k',
    duration: '3m 45s'
  },
  {
    name: 'Product catalog update',
    dataset: 'catalog_products.csv',
    status: 'Queued',
    lastRun: 'Last week',
    nextRun: 'Tonight 11:00 PM',
    records: '—',
    duration: '—'
  },
  {
    name: 'Order fulfillment sync',
    dataset: 'orders_pending.csv',
    status: 'Running',
    lastRun: '5 minutes ago',
    nextRun: 'In progress',
    records: '2.1k',
    duration: '45s'
  }
];

export default function DataConnectionSourceEditSyncsPage() {
  const params = useParams<{ sourceId: string }>();
  const sourceId = params?.sourceId ?? 'source';

  return (
    <div className='flex h-full flex-col gap-4 p-4'>
      <div className='flex items-center justify-between'>
        <div>
          <div className='text-sm font-semibold text-slate-900'>Load tasks</div>
          <div className='text-xs text-slate-600'>
            Manage syncs for this source.
          </div>
        </div>
        <Link
          href={`/app/projects/data-connection/sources/${sourceId}/explore`}
          className='bg-brand rounded px-3 py-2 text-xs font-medium text-white hover:bg-blue-600'
        >
          + Create new sync
        </Link>
      </div>

      <div className='overflow-hidden rounded-lg border border-slate-200 bg-white'>
        <table className='min-w-full text-left text-xs'>
          <thead className='bg-slate-50 text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
            <tr>
              <th className='px-3 py-2'>Task</th>
              <th className='px-3 py-2'>Dataset</th>
              <th className='px-3 py-2'>Status</th>
              <th className='px-3 py-2'>Last run</th>
              <th className='px-3 py-2'>Next run</th>
              <th className='px-3 py-2'>Records</th>
              <th className='px-3 py-2'>Duration</th>
            </tr>
          </thead>
          <tbody className='divide-y divide-slate-200'>
            {mockSyncs.map((row) => (
              <tr key={row.name} className='hover:bg-slate-50'>
                <td className='px-3 py-2 font-semibold text-slate-900'>
                  {row.name}
                </td>
                <td className='px-3 py-2 text-slate-700'>{row.dataset}</td>
                <td className='px-3 py-2'>
                  <span
                    className={`rounded px-2 py-1 text-[11px] font-semibold ${
                      row.status === 'Succeeded'
                        ? 'bg-emerald-50 text-emerald-700'
                        : row.status === 'Running'
                          ? 'bg-blue-50 text-blue-700'
                          : row.status === 'Queued'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
                <td className='px-3 py-2 text-slate-700'>{row.lastRun}</td>
                <td className='px-3 py-2 text-slate-700'>{row.nextRun}</td>
                <td className='px-3 py-2 text-slate-700'>{row.records}</td>
                <td className='px-3 py-2 text-slate-700'>{row.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {mockSyncs.length === 0 && (
          <div className='p-8 text-center text-xs text-slate-600'>
            No syncs for source
          </div>
        )}
      </div>
    </div>
  );
}
