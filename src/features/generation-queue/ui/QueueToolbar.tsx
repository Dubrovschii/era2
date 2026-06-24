import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { TaskStatus, TaskType } from '@/entities/generation-task';
import { cn } from '@/shared/lib/cn';
import { useAppMediaQuery } from '@/shared/hooks/useMediaQuery';
type FilterStatus = TaskStatus | 'all';
type FilterType = TaskType | 'all';

interface Props {
  filterStatus: FilterStatus;
  sortOrder: 'newest' | 'oldest';
  filterType: FilterType;
  statusCounts: Record<FilterStatus, number>;
  onFilterStatus: (v: FilterStatus) => void;
  onSortOrder: (v: 'newest' | 'oldest') => void;
  // onSearchQuery: (v: string) => void;
  onFilterType: (v: FilterType) => void;
}

const STATUS_CHIPS: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'queued', label: 'В очереди' },
  { value: 'running', label: 'Идёт' },
  { value: 'done', label: 'Готово' },
  { value: 'failed', label: 'Ошибка' },
  { value: 'canceled', label: 'Отменено' },
];

const TYPE_CHIPS: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'Все типы' },
  { value: 'text', label: 'Текст' },
  { value: 'image', label: 'Изображение' },
  { value: 'video', label: 'Видео' },
  { value: 'audio', label: 'Аудио' },
];

const SORT_OPTIONS = [
  { value: 'newest' as const, label: 'Сначала новые' },
  { value: 'oldest' as const, label: 'Сначала старые' },
];

export function QueueToolbar({
  filterStatus,
  sortOrder,
  // searchQuery,
  filterType,
  statusCounts,
  onFilterStatus,
  onSortOrder,
  onFilterType,
}: Props) {
  // Debounce search
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(debounceRef.current), []);
  const { isMobile, isDesktop } = useAppMediaQuery();
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!sortOpen) return;
    const close = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node))
        setSortOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [sortOpen]);

  const chipBase =
    'inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap cursor-pointer';
  const chipActive = 'bg-[var(--era-accent)] text-white';
  const chipIdle =
    'bg-[var(--era-bg2)] text-[var(--era-fg-mute)] hover:bg-[var(--era-bg3)] hover:text-[var(--era-fg)]';

  return (
    <div className="flex flex-col gap-3 ">
      {/* Row 1: status chips + sort + search */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Status chips — scroll on small screens */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none flex-1 min-w-0 pb-0.5">
          {STATUS_CHIPS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => onFilterStatus(value)}
              className={cn(
                chipBase,
                filterStatus === value ? chipActive : chipIdle,
              )}
            >
              {label}
              <span
                className={cn(
                  'text-xs rounded-full px-1.5 py-0.5 font-mono',
                  filterStatus === value
                    ? 'bg-white/20 text-white'
                    : 'bg-[var(--era-line)] text-[var(--era-fg-low)]',
                )}
              >
                {statusCounts[value]}
              </span>
            </button>
          ))}
        </div>

        {/* Sort dropdown */}
        {isDesktop ? (
          <div className="relative shrink-0" ref={sortRef}>
            <button
              onClick={() => setSortOpen((v) => !v)}
              className={cn(
                chipBase,
                'bg-[var(--era-bg2)] text-[var(--era-fg-mute)] hover:bg-[var(--era-bg3)] hover:text-[var(--era-fg)] gap-1.5',
              )}
            >
              {SORT_OPTIONS.find((o) => o.value === sortOrder)?.label}
              <ChevronDown
                size={13}
                className={cn('transition-transform', sortOpen && 'rotate-180')}
              />
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-full mt-1 z-50 min-w-[160px] rounded-xl border border-[var(--era-line)] bg-[var(--era-bg2)] shadow-xl p-1">
                {SORT_OPTIONS.map(({ value, label }) => (
                  <button
                    key={value}
                    onClick={() => {
                      onSortOrder(value);
                      setSortOpen(false);
                    }}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                      sortOrder === value
                        ? 'text-[var(--era-accent)] bg-[var(--era-accent-soft)]'
                        : 'text-[var(--era-fg-mute)] hover:bg-[var(--era-bg3)] hover:text-[var(--era-fg)]',
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : null}

        {/* Search input */}
      </div>

      {/* Row 2: type filter chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
        {TYPE_CHIPS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onFilterType(value)}
            className={cn(
              'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap',
              filterType === value ? chipActive : chipIdle,
            )}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
