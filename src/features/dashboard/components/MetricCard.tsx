import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';
import { AnimatedIcon } from '@/shared/components/ui/animated-icon';

interface MetricCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

export function MetricCard({ title, value, description, icon: Icon, trend, className }: MetricCardProps) {
  return (
    <Card 
      className={cn(
        'group relative overflow-hidden transition-all duration-500 ease-out',
        'rounded-[2rem] bg-gradient-to-br from-[var(--color-brand-white)]/60 to-[var(--color-brand-white)]/20 dark:from-white/10 dark:to-transparent',
        'shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_15px_35px_-15px_rgba(40,107,51,0.1)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_15px_35px_-15px_rgba(0,0,0,0.3)]',
        'border border-[var(--color-brand-white)]/40 dark:border-white/10 backdrop-blur-xl',
        'hover:-translate-y-2 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_25px_50px_-20px_rgba(40,107,51,0.2)] dark:hover:bg-white/10 dark:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_25px_50px_-20px_rgba(0,0,0,0.4)]',
        className
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
        <CardTitle className="text-sm font-semibold text-muted-foreground group-hover:text-foreground transition-colors">
          {title}
        </CardTitle>
        <div className="rounded-2xl bg-primary/10 p-2.5 text-primary dark:bg-primary/20 shadow-inner group-hover:scale-110 transition-transform duration-300">
          <AnimatedIcon animationType="wiggle">
            <Icon className="h-5 w-5" />
          </AnimatedIcon>
        </div>
      </CardHeader>
      <CardContent className="relative z-10">
        <div className="text-3xl font-bold tracking-tight text-foreground">{value}</div>
        {(description || trend) && (
          <p className="mt-2 flex items-center text-xs font-medium text-muted-foreground">
            {trend && (
              <span className={cn('mr-1.5 flex items-center rounded-full px-2 py-0.5', trend.isPositive ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-red-500/10 text-red-600 dark:text-red-400')}>
                {trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}%
              </span>
            )}
            {description}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
