import { useState } from 'react';
import Button from '@/widgets/ui/Button';

import {
  useQueue,
  QueueStats as QueueStatsWidget,
  QueueToolbar,
  TaskRow,
  TaskCard,
  LoadingState,
  ErrorState,
  EmptyState,
} from '@/features/generation-queue';
import { useTheme } from '@/shared/hooks/useTheme';
import type { TaskStatus } from '@/entities/generation-task';
import clsx from 'clsx';

type FilterStatus = TaskStatus | 'all';

function ConfirmDialog({
  onConfirm,
  onCancel,
}: {
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-2xl border border-[var(--era-line)] bg-[var(--era-bg2)] p-6 shadow-2xl">
        <h3 className="text-base font-semibold text-[var(--era-fg)] mb-1">
          Очистить готовые?
        </h3>
        <p className="text-sm text-[var(--era-fg-mute)] mb-5">
          Все задачи со статусом «Готово» будут удалены. Это действие
          необратимо.
        </p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-xl text-sm font-medium text-[var(--era-fg-mute)] hover:bg-[var(--era-bg3)] transition-colors"
          >
            Отмена
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-xl text-sm font-medium bg-[var(--status-failed-fg)] text-white hover:opacity-90 transition-opacity"
          >
            Очистить
          </button>
        </div>
      </div>
    </div>
  );
}

export function GenerationQueue() {
  const {
    filteredTasks,
    loading,
    initError,
    stats,
    queuePositions,
    statusCounts,
    filterStatus,
    sortOrder,
    searchQuery,
    filterType,
    cancel,
    retry,
    remove,
    clearDone,
    retryInit,
    setFilterStatus,
    setSortOrder,
    setFilterType,
  } = useQueue();
  const { theme, toggleTheme } = useTheme();
  const isDarkTheme = theme === 'dark';

  const [confirmClear, setConfirmClear] = useState(false);

  const hasActiveFilter =
    filterStatus !== 'all' || filterType !== 'all' || searchQuery.trim() !== '';

  const handleFilterStatus = (v: FilterStatus) => setFilterStatus(v);
  const handleFilterType = (v: 'all' | 'text' | 'image' | 'video' | 'audio') =>
    setFilterType(v);

  return (
    <div
      className={clsx(
        'min-h-screen  flex flex-col ',
        isDarkTheme ? 'bg-era-bg' : 'bg-[var(--core-foreground)]',
      )}
    >
      <section className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6 container">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-[var-(--h3-size)] sm:text-3xl font font-semibold text-[var(--era-fg)] tracking-tight">
              Очередь генераций
            </h1>
            <p className="mt-1 text-sm text-[var(--era-fg-mute)]">
              Управляйте задачами и следите за прогрессом
            </p>
          </div>
          {stats?.done > 0 && (
            <Button
              onClick={() => setConfirmClear(true)}
              size={'lg'}
              label={`Очистить готовые `}
              variant={'outlineera'}
              className="border bg-transparent border-[var(--era-line)] font text-[var(--era-fg-mute)] hover:text-[var(--era-fg)] rounded-[16px]  px-[16px] py-[11px] text-[14px] h-[43px]"
            />
          )}
        </div>

        {/* Stats */}
        <QueueStatsWidget stats={stats} />

        {/* Toolbar */}
        <QueueToolbar
          filterStatus={filterStatus}
          sortOrder={sortOrder}
          filterType={filterType}
          statusCounts={statusCounts}
          onFilterStatus={handleFilterStatus}
          onSortOrder={setSortOrder}
          onFilterType={handleFilterType}
        />

        {/* Task list */}
        <div className="flex-1">
          {loading ? (
            <LoadingState />
          ) : initError ? (
            <ErrorState message={initError} onRetry={retryInit} />
          ) : filteredTasks.length === 0 ? (
            <EmptyState isFiltered={hasActiveFilter} />
          ) : (
            <>
              {/* Desktop: rows */}
              <div className="hidden sm:flex flex-col gap-2">
                {filteredTasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    position={queuePositions.get(task.id)}
                    onCancel={cancel}
                    onRetry={retry}
                    onRemove={remove}
                  />
                ))}
              </div>
              {/* Mobile: cards */}
              <div className="flex sm:hidden flex-col gap-3">
                {filteredTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    position={queuePositions.get(task.id)}
                    onCancel={cancel}
                    onRetry={retry}
                    onRemove={remove}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Confirm dialog */}
      {confirmClear && (
        <ConfirmDialog
          onConfirm={() => {
            clearDone();
            setConfirmClear(false);
          }}
          onCancel={() => setConfirmClear(false)}
        />
      )}
    </div>
  );
}
