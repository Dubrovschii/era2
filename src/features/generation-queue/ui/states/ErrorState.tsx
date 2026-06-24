import { AlertTriangle, RefreshCcw } from 'lucide-react';

interface Props {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <div className="w-14 h-14 rounded-2xl bg-[var(--status-failed-bg)] border border-[var(--status-failed-border)] flex items-center justify-center mb-4">
        <AlertTriangle size={24} className="text-[var(--status-failed-fg)]" />
      </div>
      <h3 className="text-base font-semibold text-[var(--era-fg)] mb-1">Ошибка загрузки</h3>
      <p className="text-sm text-[var(--era-fg-mute)] max-w-xs mb-5">{message}</p>
      <button
        onClick={onRetry}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--era-accent)] text-white text-sm font-medium hover:opacity-90 transition-opacity"
      >
        <RefreshCcw size={14} />
        Повторить
      </button>
    </div>
  );
}
