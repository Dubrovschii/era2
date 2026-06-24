import { cn } from '@/shared/lib/cn';

interface Props {
  progress: number;
  className?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

export function ProgressBar({
  progress,
  className,
  showLabel,
  size = 'md',
}: Props) {
  return (
    <div className={cn('flex items-center gap-2 relative', className)}>
      <div
        className={cn(
          'flex-1 rounded-full bg-[var(--era-line)] overflow-hidden',
          size === 'sm' ? 'h-0.5' : 'h-1',
        )}
      >
        <div
          className="h-full rounded-full bg-[var(--era-accent)] transition-[width] duration-300 ease-out"
          style={{ width: `${Math.min(100, progress)}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-mono text-[var(--era-accent)] w-9 text-right shrink-0 ">
          {Math.round(progress)}%
        </span>
      )}
    </div>
  );
}
