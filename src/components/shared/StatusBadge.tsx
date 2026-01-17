import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: string;
  variant?: 'active' | 'experimental' | 'deprecated' | 'default';
  className?: string;
}

const STATUS_VARIANTS = {
  active: 'bg-success hover:bg-success/90',
  experimental: 'bg-warning hover:bg-warning/90',
  deprecated: 'bg-destructive hover:bg-destructive/90',
  default: ''
};

export function StatusBadge({ status, variant, className }: StatusBadgeProps) {
  const normalizedStatus = status.toLowerCase();
  const autoVariant =
    variant ||
    (normalizedStatus === 'active'
      ? 'active'
      : normalizedStatus === 'experimental'
        ? 'experimental'
        : normalizedStatus === 'deprecated'
          ? 'deprecated'
          : 'default');

  return (
    <Badge
      variant={autoVariant === 'default' ? 'secondary' : 'default'}
      className={cn('capitalize', STATUS_VARIANTS[autoVariant], className)}
    >
      {status}
    </Badge>
  );
}
