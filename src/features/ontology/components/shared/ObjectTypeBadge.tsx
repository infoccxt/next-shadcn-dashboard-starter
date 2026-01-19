import { TableIcon } from '@/components/shared/table-styles';
import {
  Server,
  Network,
  Building2,
  Cable,
  Router,
  Monitor,
  Database,
  LucideIcon
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  'network-switch': Network,
  server: Server,
  datacenter: Building2,
  cable: Cable,
  interface: Router,
  system: Monitor
};

export function getObjectTypeIcon(icon?: string): LucideIcon {
  return iconMap[icon || 'system'] || Database;
}

interface ObjectTypeBadgeProps {
  name: string;
  icon?: string;
  color?: string;
  size?: 'sm' | 'md';
}

export function ObjectTypeBadge({
  name,
  icon,
  color,
  size = 'md'
}: ObjectTypeBadgeProps) {
  const IconComponent = getObjectTypeIcon(icon);

  return (
    <div className='flex items-center gap-2'>
      <TableIcon icon={IconComponent} color={color} />
      <span className={size === 'sm' ? 'text-xs' : 'text-sm'}>{name}</span>
    </div>
  );
}
