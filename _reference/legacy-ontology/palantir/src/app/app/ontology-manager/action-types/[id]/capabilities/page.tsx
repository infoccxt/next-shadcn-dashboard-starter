import {
  Cog6ToothIcon,
  BoltIcon,
  CpuChipIcon,
  BellIcon
} from '@heroicons/react/24/outline';
import type { ComponentType, SVGProps } from 'react';

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

function CapabilityCard({
  title,
  description,
  icon
}: {
  title: string;
  description: string;
  icon: IconComponent;
}) {
  const Icon = icon;
  return (
    <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
      <div className='flex items-start gap-3'>
        <div className='flex h-9 w-9 items-center justify-center rounded bg-slate-100'>
          <Icon className='h-5 w-5 text-slate-600' />
        </div>
        <div className='min-w-0'>
          <p className='text-sm font-semibold text-slate-900'>{title}</p>
          <p className='mt-1 text-xs text-slate-600'>{description}</p>
        </div>
      </div>
    </div>
  );
}

export default function ActionTypeCapabilitiesPage() {
  return (
    <div className='space-y-4'>
      <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
        <p className='text-sm font-semibold text-slate-900'>功能</p>
        <p className='mt-1 text-xs text-slate-600'>
          配置此操作类型的其他运行时行为（占位符 UI）。
        </p>
      </div>

      <div className='grid gap-3 md:grid-cols-2'>
        <CapabilityCard
          title='回写行为'
          description='启用/禁用副作用、重试和失败设置。'
          icon={BoltIcon}
        />
        <CapabilityCard
          title='执行设置'
          description='配置超时、幂等性和运行时约束。'
          icon={Cog6ToothIcon}
        />
        <CapabilityCard
          title='消费者'
          description='允许自动化 / 前端使用者提交此操作。'
          icon={CpuChipIcon}
        />
        <CapabilityCard
          title='通知'
          description='配置通知钩子和传递规则。'
          icon={BellIcon}
        />
      </div>
    </div>
  );
}
