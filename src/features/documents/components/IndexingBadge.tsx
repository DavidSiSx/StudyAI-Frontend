import { Clock, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { AnimatedIcon } from '@/shared/components/ui/animated-icon';

export type DocumentStatus = 'pending' | 'indexing' | 'ready' | 'error' | 'failed';

interface IndexingBadgeProps {
  status: DocumentStatus;
  className?: string;
}

const STATUS_CONFIG = {
  pending: { label: 'Pendiente', color: 'text-muted-foreground bg-muted', icon: Clock, animation: undefined },
  indexing: { label: 'Indexando...', color: 'text-amber-600 bg-amber-500/10 dark:text-amber-400 dark:bg-amber-400/10 border border-amber-500/20', icon: Loader2, animation: 'spin' as const },
  ready: { label: 'Listo', color: 'text-green-600 bg-green-500/10 dark:text-green-400 dark:bg-green-400/10 border border-green-500/20', icon: CheckCircle2, animation: undefined },
  error: { label: 'Error', color: 'text-red-600 bg-red-500/10 dark:text-red-400 dark:bg-red-400/10 border border-red-500/20', icon: AlertCircle, animation: undefined },
  failed: { label: 'Error', color: 'text-red-600 bg-red-500/10 dark:text-red-400 dark:bg-red-400/10 border border-red-500/20', icon: AlertCircle, animation: undefined },
};

export function IndexingBadge({ status, className }: IndexingBadgeProps) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG['error'];
  const Icon = config.icon;

  return (
    <div className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold', config.color, className)}>
      <AnimatedIcon animationType={config.animation} className="mr-1.5 h-3 w-3">
        <Icon className="h-3 w-3" />
      </AnimatedIcon>
      {config.label}
    </div>
  );
}
