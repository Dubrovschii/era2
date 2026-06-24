import { FileText, Image, Video, Play } from 'lucide-react';
import type { GenerationTask } from '@/entities/generation-task';
import { formatRelativeTime, formatCredits } from '../lib/formatEta';
import { StatusBadge } from './StatusBadge';
import { ProgressBar } from './ProgressBar';
import { TaskActions } from './TaskActions';

const TYPE_ICON = {
  text: FileText,
  image: Image,
  video: Video,
  audio: Play,
};

const TYPE_COLOR: Record<string, string> = {
  text: 'text-accent2',
  image: 'text-accent2',
  video: 'text-accent2',
  audio: 'text-accent2',
};

interface Props {
  task: GenerationTask;
  position?: number;
  onCancel: (id: string) => void;
  onRetry: (id: string) => void;
  onRemove: (id: string) => void;
}

export function TaskRow({
  task,
  position,
  onCancel,
  onRetry,
  onRemove,
}: Props) {
  const Icon = TYPE_ICON[task.type];
  const iconCls = TYPE_COLOR[task.type] ?? '';

  return (
    <div className="group flex items-center gap-4 px-4 py-3 rounded-xl border border-[var(--era-line)] bg-[var(--era-bg1)] hover:border-[var(--era-bg3)] hover:bg-[var(--era-bg2)] transition-colors">
      {/* Type icon */}
      <div
        className={`shrink-0 w-9 h-9 rounded-lg flex items-center justify-center bg-gradient-to-br from-[#3B1A0A] to-[#1A1614]  ${iconCls}`}
      >
        <Icon size={16} />
      </div>

      {/* Prompt + model */}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-[var(--era-fg)] font-medium truncate leading-snug">
          {task.prompt}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="font-mono text-xs text-[var(--era-fg-low)] truncate">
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
        {/* Error message */}
        {task.status === 'failed' && task.error && (
          <p className="mt-1 text-xs text-[var(--status-failed-fg)]">
            {task.error}
          </p>
        )}
        {/* Progress bar for running */}
        {task.status === 'running' && (
          <ProgressBar
            progress={task.progress}
            showLabel
            className="mt-2 max-w-full"
          />
        )}
      </div>

      {/* Status badge */}
      <div className="shrink-0 hidden sm:block">
        <StatusBadge status={task.status} />
      </div>

      {/* Actions */}
      <div className="shrink-0  group-hover:opacity-100 transition-opacity">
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
