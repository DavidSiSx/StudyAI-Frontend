import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Target } from 'lucide-react';
import { AnimatedIcon } from '@/shared/components/ui/animated-icon';

interface Topic {
  topic: string;
  percentage: number;
}

interface TopicMasteryProps {
  topics: Topic[];
  className?: string;
}

export function TopicMastery({ topics, className }: TopicMasteryProps) {
  return (
    <Card className={cn(
      'group rounded-[2rem] bg-[var(--color-brand-white)]/40 dark:bg-black/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_15px_35px_-15px_rgba(40,107,51,0.05)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] border border-[var(--color-brand-white)]/20 dark:border-white/10 backdrop-blur-xl transition-all duration-500 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_25px_50px_-20px_rgba(40,107,51,0.1)] dark:hover:bg-white/5',
      className
    )}>
      <CardHeader className="pb-6 pt-8 px-8 flex flex-row items-center justify-between">
        <CardTitle className="text-xl font-bold flex items-center gap-3">
          <div className="flex items-center justify-center h-10 w-10 rounded-2xl bg-primary/10 text-primary shadow-inner">
            <AnimatedIcon animationType="pulse">
              <Target className="h-5 w-5" />
            </AnimatedIcon>
          </div>
          Dominio por Temas
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 px-8 pb-8">
        {topics.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">No hay datos suficientes aún.</p>
        ) : (
          topics.map((topic, index) => (
            <div key={index} className="space-y-3 group/item">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-foreground group-hover/item:text-primary transition-colors">{topic.topic}</span>
                <span className="font-medium text-muted-foreground bg-surface-variant px-2 py-0.5 rounded-full dark:bg-white/10">{topic.percentage}%</span>
              </div>
              <Progress value={topic.percentage} className="h-2.5 bg-surface-variant/50 dark:bg-white/5" />
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
