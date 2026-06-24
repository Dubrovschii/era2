import { useState, useRef, useEffect } from 'react';
import { X, RotateCcw, Download, MoreHorizontal, Trash2 } from 'lucide-react';
import type { GenerationTask } from '@/entities/generation-task';
import { cn } from '@/shared/lib/cn';
import Button from '@/widgets/ui/Button';
interface Props {
  task: GenerationTask;
  onCancel: (id: string) => void;
  onRetry: (id: string) => void;
  onRemove: (id: string) => void;
}

export function TaskActions({ task, onCancel, onRetry, onRemove }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function close(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node))
        setMenuOpen(false);
    }
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [menuOpen]);

  const btnBase =
    'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--era-accent)]';

  return (
    <div className="flex items-center gap-1.5">
      {/* Primary action per status */}
      {(task.status === 'running' || task.status === 'queued') && (
        <Button
          onClick={() => onCancel(task.id)}
          aria-label="Отменить задачу"
          className={cn(
            btnBase,
            'text-[var(--era-fg-mute)] hover:bg-[var(--era-bg3)] hover:text-[var(--era-fg)]',
          )}
          variant="outline"
          icon={<X size={13} />}
        />
      )}
      {(task.status === 'failed' || task.status === 'canceled') && (
        <Button
          onClick={() => onRetry(task.id)}
          aria-label="Повторить задачу"
          className={cn(
            btnBase,
            'text-[var(--era-accent)] hover:bg-[var(--era-accent-soft)]',
          )}
          variant="outline"
          icon={<RotateCcw size={13} color="#FF7A3D" />}
        />
      )}
      {task.status === 'done' && (
        <Button
          aria-label="Скачать результат"
          className={cn(
            btnBase,
            'text-[var(--era-fg-mute)] hover:bg-[var(--era-bg3)] hover:text-[var(--era-fg)]',
          )}
          variant="outline"
          icon={<Download size={13} color="#FF7A3D" />}
        />
      )}

      {/* More menu */}
      <div className="relative" ref={menuRef}>
        <Button
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Дополнительные действия"
          className={cn(
            btnBase,
            'px-2 text-[var(--era-fg-low)] hover:bg-[var(--era-bg3)] hover:text-[var(--era-fg)]',
          )}
          variant="outline"
          icon={<MoreHorizontal size={15} />}
        />

        {menuOpen && (
          <div className="absolute right-0 top-full mt-1 z-50 min-w-[140px] rounded-xl border border-[var(--era-line)] bg-[var(--era-bg2)] shadow-xl p-1">
            <button
              onClick={() => {
                onRemove(task.id);
                setMenuOpen(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[var(--status-failed-fg)] hover:bg-[var(--status-failed-bg)] transition-colors"
            >
              <Trash2 size={13} />
              Удалить
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
