import { useNavigate } from 'react-router-dom';
import { Loader2, ChevronUp, ChevronDown, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { useQueue } from '@/features/generation-queue';
import { ProgressBar } from '@/features/generation-queue';
import { cn } from '@/shared/lib/cn';

export function StatusBar() {
  const { activeCount, averageProgress, activeTasks } = useQueue();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  // Hidden when no active tasks
  if (activeCount === 0) return null;

  const running = activeTasks.filter(t => t.status === 'running');
  const preview = running.slice(0, 3);

  if (collapsed) {
    return (
      <div
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border border-[var(--era-line)] bg-[var(--era-bg2)] shadow-2xl cursor-pointer hover:bg-[var(--era-bg3)] transition-colors select-none"
        onClick={() => setCollapsed(false)}
      >
        <Loader2 size={14} className="text-[var(--era-accent)] animate-spin shrink-0" />
        <span className="text-sm font-medium text-[var(--era-fg)]">
          {activeCount} {activeCount === 1 ? 'генерация' : 'генераций'} · {averageProgress}%
        </span>
        <ChevronUp size={13} className="text-[var(--era-fg-mute)]" />
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-72 rounded-2xl border border-[var(--era-line)] bg-[var(--era-bg2)] shadow-2xl overflow-hidden
                    sm:w-72 max-sm:bottom-0 max-sm:right-0 max-sm:left-0 max-sm:w-full max-sm:rounded-b-none max-sm:rounded-t-2xl">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 px-3.5 pt-3 pb-2">
        <div className="flex items-center gap-2 min-w-0">
          <Loader2 size={14} className="text-[var(--era-accent)] animate-spin shrink-0" />
          <span className="text-sm font-semibold text-[var(--era-fg)] truncate">
            Генерации идут
          </span>
          <span className="text-xs text-[var(--era-fg-mute)] shrink-0">
            {activeCount} активны · {averageProgress}%
          </span>
        </div>
        <button
          onClick={() => setCollapsed(true)}
          className="p-1 rounded-lg hover:bg-[var(--era-bg3)] text-[var(--era-fg-low)] transition-colors"
          aria-label="Свернуть"
        >
          <ChevronDown size={13} />
        </button>
      </div>

      {/* Overall progress */}
      <div className="px-3.5 pb-2">
        <ProgressBar progress={averageProgress} size="sm" />
      </div>

      {/* Task list preview */}
      {preview.length > 0 && (
        <div className="border-t border-[var(--era-line)] divide-y divide-[var(--era-line)]">
          {preview.map(task => (
            <div key={task.id} className="px-3.5 py-2">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-[var(--era-fg)] truncate flex-1 mr-2">
                  {task.title}
                </span>
                <span className="text-xs font-mono text-[var(--era-accent)] shrink-0">
                  {task.progress}%
                </span>
              </div>
              <ProgressBar progress={task.progress} size="sm" />
            </div>
          ))}
        </div>
      )}

      {/* Footer link */}
      <div className="px-3.5 pb-3 pt-2 border-t border-[var(--era-line)]">
        <button
          onClick={() => navigate('/queue')}
          className={cn(
            'w-full flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-medium',
            'text-[var(--era-accent)] hover:bg-[var(--era-accent-soft)] transition-colors',
          )}
        >
          Открыть очередь
          <ExternalLink size={11} />
        </button>
      </div>
    </div>
  );
}
