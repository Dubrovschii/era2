import { FileText, Image, Video, Music } from 'lucide-react';
import type { GenerationTask } from '@/entities/generation-task';
import { formatRelativeTime, formatCredits } from '../lib/formatEta';
import { StatusBadge } from './StatusBadge';
import { ProgressBar } from './ProgressBar';
import { TaskActions } from './TaskActions';

const TYPE_ICON = { text: FileText, image: Image, video: Video, audio: Music };
const TYPE_COLOR: Record<string, string> = {
  text: 'bg-gradient-to-br from-[#3B1A0A] to-[#1A1614]  text-accent2',
  image: 'bg-gradient-to-br from-[#3B1A0A] to-[#1A1614]  text-accent2',
  video: 'bg-gradient-to-br from-[#3B1A0A] to-[#1A1614]  text-accent2',
  audio: 'bg-gradient-to-br from-[#3B1A0A] to-[#1A1614]  text-accent2',
};

interface Props {
  task: GenerationTask;
  position?: number;
  onCancel: (id: string) => void;
  onRetry: (id: string) => void;
  onRemove: (id: string) => void;
}

export function TaskCard({
  task,
  position,
  onCancel,
  onRetry,
  onRemove,
}: Props) {
  const Icon = TYPE_ICON[task.type];
  const iconCls = TYPE_COLOR[task.type] ?? '';

  return (
    <div className="rounded-xl border border-[var(--era-line)] bg-[var(--era-bg1)] p-3">
      <div className="flex items-start gap-3">
        <div
          className={`shrink-0 w-9 h-9 rounded-lg flex items-center justify-center ${iconCls}`}
        >
          <Icon size={16} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm text-[var(--era-fg)] font-medium line-clamp-2 leading-snug">
              {task.prompt}
            </p>
            <StatusBadge status={task.status} className="shrink-0" />
          </div>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className="font-mono text-xs text-[var(--era-fg-low)]">
              {task.model}
            </span>
            <span className="text-[var(--era-line)]">·</span>
            <span className="text-xs text-[var(--era-fg-low)]">
              {formatCredits(task.credits)}
            </span>
            {task.status === 'queued' && position && (
              <>
                <span className="text-[var(--era-line)]">·</span>
                <span className="text-xs text-[var(--era-fg-mute)]">
                  #{position} в очереди
                </span>
              </>
            )}
            {task.status === 'done' && task.finishedAt && (
              <>
                <span className="text-[var(--era-line)]">·</span>
                <span className="text-xs text-[var(--era-fg-low)]">
                  {formatRelativeTime(task.finishedAt)}
                </span>
              </>
            )}
          </div>
          {task.status === 'failed' && task.error && (
            <p className="mt-1.5 text-xs text-[var(--status-failed-fg)]">
              {task.error}
            </p>
          )}
          {task.status === 'running' && (
            <ProgressBar progress={task.progress} showLabel className="mt-2" />
          )}
        </div>
      </div>
      <div className="mt-2.5 pt-2.5 border-t border-[var(--era-line)] flex justify-end">
        <TaskActions
          task={task}
          onCancel={onCancel}
          onRetry={onRetry}
          onRemove={onRemove}
        />
      </div>
    </div>
  );
}
