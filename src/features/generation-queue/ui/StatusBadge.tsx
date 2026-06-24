import type { TaskStatus } from '@/entities/generation-task';
import { cn } from '@/shared/lib/cn';

interface Config {
  label: string;
  dot?: boolean;
}

const CFG: Record<TaskStatus, Config> = {
  queued: { label: 'В очереди' },
  running: { label: 'Идёт', dot: true },
  done: { label: 'Готово' },
  failed: { label: 'Ошибка' },
  canceled: { label: 'Отменено' },
};

const STYLE: Record<TaskStatus, string> = {
  queued:
    'bg-[var(--status-queued-bg)]   text-[var(--status-queued-fg)]   border-[var(--status-queued-border)]',
  running:
    'bg-era-accentSoft  text-era-accent2   border-[var(--status-running-border)]',
  done: 'bg-[var(--status-done-bg)]     text-[var(--status-done-fg)]     border-[var(--status-done-border)]',
  failed:
    'bg-[var(--status-failed-bg)]   text-[var(--status-failed-fg)]   border-[var(--status-failed-border)]',
  canceled:
    'bg-[var(--status-canceled-bg)] text-[var(--status-canceled-fg)] border-[var(--status-canceled-border)]',
};

interface Props {
  status: TaskStatus;
  className?: string;
}

export function StatusBadge({ status, className }: Props) {
  const { label, dot } = CFG[status];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border',
        STYLE[status],
        className,
      )}
    >
      {dot && (
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-running-fg)] animate-pulse shrink-0" />
      )}
      {label}
    </span>
  );
}
