import { Clock, Zap, CheckCircle2, XCircle, Circle } from 'lucide-react';
import type { QueueStats } from '../model/selectors';

interface StatCardProps {
  label: string;
  value: number;
  accent?: string;
  circle?: boolean;
  circleBg: string;
}

function StatCard({ label, value, accent, circle, circleBg }: StatCardProps) {
  return (
    <div className="flex-1 min-w-0 rounded-xl border border-[var(--era-line)] bg-[var(--era-bg1)] p-3 flex flex-col gap-2">
      <div className="flex items-center gap-1">
        {circle && (
          <span
            className={`bg-${circleBg} w-[8px] h-[8px] rounded-[50%] block`}
          ></span>
        )}
        <span className="font text-xs text-[var(--era-fg-mute)] font-medium uppercase tracking-wider">
          {label}
        </span>
      </div>
      <span
        className={`text-2xl font-semibold tabular-nums ${accent ?? 'text-[var(--era-fg)]'}`}
      >
        {value}
      </span>
    </div>
  );
}

interface Props {
  stats: QueueStats;
}

export function QueueStats({ stats }: Props) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <StatCard
        label="В очереди"
        value={stats.queued}
        accent="text-[var(--era-fg-mute)]"
        circle
        circleBg="[var(--era-fg-mute)]"
      />
      <StatCard
        label="Идёт"
        value={stats.running}
        accent="text-[var(--era-accent)]"
        circle
        circleBg="[var(--era-accent)]"
      />
      <StatCard
        label="Готово"
        value={stats.done}
        accent="text-[var(--status-done-fg)]"
        circle
        circleBg="[var(--status-done-fg)]"
      />
      <StatCard
        label="Ошибка"
        value={stats.failed}
        accent="text-[var(--status-failed-fg)]"
        circle
        circleBg="[var(--status-failed-fg)]"
      />
    </div>
  );
}
