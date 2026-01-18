'use client';

import { useMemo } from 'react';
import { useI18n } from '@/components/layout/LanguageProvider';
import {
  ArrowDownTrayIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

type AgentHealth = 'Online' | 'Offline' | 'Disconnected';

type AgentRow = {
  id: string;
  name: string;
  health: AgentHealth;
  version: string;
  isVersionOutdated: boolean;
  osPlatform: string;
  lastHeartbeat: string;
};

const mockAgents: AgentRow[] = [
  {
    id: 'hq-server-01',
    name: 'Headquarters-Server-01',
    health: 'Online',
    version: 'v2.14.0',
    isVersionOutdated: false,
    osPlatform: 'Linux',
    lastHeartbeat: '10s ago'
  },
  {
    id: 'aws-vpc-bridge',
    name: 'AWS-VPC-Bridge',
    health: 'Online',
    version: 'v2.12.0',
    isVersionOutdated: true,
    osPlatform: 'Docker',
    lastHeartbeat: '5s ago'
  },
  {
    id: 'datacenter-prod',
    name: 'Datacenter-Prod',
    health: 'Offline',
    version: 'v2.13.0',
    isVersionOutdated: false,
    osPlatform: 'Windows',
    lastHeartbeat: '2h 15m ago'
  },
  {
    id: 'office-branch-01',
    name: 'Office-Branch-01',
    health: 'Online',
    version: 'v2.14.0',
    isVersionOutdated: false,
    osPlatform: 'Linux',
    lastHeartbeat: '8s ago'
  },
  {
    id: 'cloud-hybrid-01',
    name: 'Cloud-Hybrid-01',
    health: 'Disconnected',
    version: 'v2.11.0',
    isVersionOutdated: true,
    osPlatform: 'Docker',
    lastHeartbeat: '45m ago'
  },
  {
    id: 'backup-server',
    name: 'Backup-Server',
    health: 'Online',
    version: 'v2.14.0',
    isVersionOutdated: false,
    osPlatform: 'Linux',
    lastHeartbeat: '12s ago'
  },
  {
    id: 'test-env-01',
    name: 'Test-Env-01',
    health: 'Online',
    version: 'v2.13.0',
    isVersionOutdated: false,
    osPlatform: 'Linux',
    lastHeartbeat: '3s ago'
  },
  {
    id: 'staging-server',
    name: 'Staging-Server',
    health: 'Online',
    version: 'v2.14.0',
    isVersionOutdated: false,
    osPlatform: 'Docker',
    lastHeartbeat: '7s ago'
  },
  {
    id: 'remote-office-02',
    name: 'Remote-Office-02',
    health: 'Offline',
    version: 'v2.10.0',
    isVersionOutdated: true,
    osPlatform: 'Windows',
    lastHeartbeat: '1d 3h ago'
  },
  {
    id: 'edge-gateway-01',
    name: 'Edge-Gateway-01',
    health: 'Online',
    version: 'v2.14.0',
    isVersionOutdated: false,
    osPlatform: 'Linux',
    lastHeartbeat: '4s ago'
  },
  {
    id: 'legacy-system',
    name: 'Legacy-System',
    health: 'Disconnected',
    version: 'v2.9.0',
    isVersionOutdated: true,
    osPlatform: 'Windows',
    lastHeartbeat: '3h 20m ago'
  },
  {
    id: 'production-main',
    name: 'Production-Main',
    health: 'Online',
    version: 'v2.14.0',
    isVersionOutdated: false,
    osPlatform: 'Linux',
    lastHeartbeat: '6s ago'
  }
];

export default function DataConnectionAgentsPage() {
  const { t } = useI18n();

  const stats = useMemo(() => {
    const total = mockAgents.length;
    const online = mockAgents.filter((a) => a.health === 'Online').length;
    const offline = mockAgents.filter((a) => a.health === 'Offline').length;
    const disconnected = mockAgents.filter(
      (a) => a.health === 'Disconnected'
    ).length;
    return { total, online, offline, disconnected };
  }, []);

  const renderHealthBadge = (health: AgentHealth) => {
    if (health === 'Online') {
      return (
        <span className='inline-flex items-center gap-1.5 rounded bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700'>
          <span className='h-2 w-2 rounded-full bg-emerald-500' />
          {t('Online', '在线')}
        </span>
      );
    }
    if (health === 'Offline') {
      return (
        <span className='inline-flex items-center gap-1.5 rounded bg-rose-50 px-2 py-1 text-[11px] font-semibold text-rose-700'>
          <span className='h-2 w-2 rounded-full bg-rose-500' />
          {t('Offline', '离线')}
        </span>
      );
    }
    return (
      <span className='inline-flex items-center gap-1.5 rounded bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-700'>
        <span className='h-2 w-2 rounded-full bg-slate-400' />
        {t('Disconnected', '断开连接')}
      </span>
    );
  };

  return (
    <div className='space-y-4'>
      {/* Statistics Cards */}
      <div className='grid gap-4 md:grid-cols-3'>
        <div className='rounded-lg border border-slate-200 bg-white p-4'>
          <div className='text-xs font-semibold text-slate-600'>
            {t('Total Agents', '总代理数')}
          </div>
          <div className='mt-1 text-2xl font-bold text-slate-900'>
            {stats.total}
          </div>
        </div>
        <div className='rounded-lg border border-slate-200 bg-white p-4'>
          <div className='text-xs font-semibold text-slate-600'>
            {t('Online', '在线')}
          </div>
          <div className='mt-1 text-2xl font-bold text-emerald-700'>
            {stats.online}
          </div>
        </div>
        <div className='rounded-lg border border-slate-200 bg-white p-4'>
          <div className='text-xs font-semibold text-slate-600'>
            {t('Offline', '离线')}
          </div>
          <div className='mt-1 text-2xl font-bold text-rose-700'>
            {stats.offline}
          </div>
        </div>
      </div>

      {/* Agents Table */}
      <div className='overflow-hidden rounded-lg border border-slate-200 bg-white'>
        <table className='min-w-full text-left text-xs'>
          <thead className='bg-slate-50 text-[11px] font-semibold tracking-wide text-slate-500 uppercase'>
            <tr>
              <th className='px-4 py-3'>{t('Agent Name', '代理名称')}</th>
              <th className='px-4 py-3'>{t('Health', '健康状态')}</th>
              <th className='px-4 py-3'>{t('Version', '版本')}</th>
              <th className='px-4 py-3'>{t('OS/Platform', '操作系统/平台')}</th>
              <th className='px-4 py-3'>{t('Last Heartbeat', '最后心跳')}</th>
              <th className='px-4 py-3 text-right'>{t('Actions', '操作')}</th>
            </tr>
          </thead>
          <tbody className='divide-y divide-slate-200'>
            {mockAgents.length === 0 ? (
              <tr>
                <td
                  className='px-4 py-8 text-center text-sm text-slate-600'
                  colSpan={6}
                >
                  {t('No agents found.', '未找到代理。')}
                </td>
              </tr>
            ) : (
              mockAgents.map((agent) => (
                <tr key={agent.id} className='hover:bg-slate-50'>
                  <td className='px-4 py-3 font-semibold text-slate-900'>
                    {agent.name}
                  </td>
                  <td className='px-4 py-3'>
                    {renderHealthBadge(agent.health)}
                  </td>
                  <td className='px-4 py-3'>
                    <div className='flex items-center gap-1.5'>
                      <span className='text-slate-700'>{agent.version}</span>
                      {agent.isVersionOutdated && (
                        <ExclamationTriangleIcon
                          className='h-4 w-4 text-amber-500'
                          title={t('Version outdated', '版本过旧')}
                        />
                      )}
                    </div>
                  </td>
                  <td className='px-4 py-3 text-slate-700'>
                    {agent.osPlatform}
                  </td>
                  <td className='px-4 py-3 text-slate-700'>
                    {agent.lastHeartbeat}
                  </td>
                  <td className='px-4 py-3'>
                    <div className='flex items-center justify-end gap-2'>
                      <button
                        type='button'
                        className='inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50'
                        title={t('Download Logs', '下载日志')}
                      >
                        <ArrowDownTrayIcon className='h-3.5 w-3.5' />
                        {t('Logs', '日志')}
                      </button>
                      <button
                        type='button'
                        className='inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50'
                        title={t('Restart/Upgrade', '重启/升级')}
                      >
                        <ArrowPathIcon className='h-3.5 w-3.5' />
                        {t('Restart', '重启')}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
