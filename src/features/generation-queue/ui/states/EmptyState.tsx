import { Inbox } from 'lucide-react';

interface Props {
  isFiltered?: boolean;
}

export function EmptyState({ isFiltered }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <div className="w-14 h-14 rounded-2xl bg-[var(--era-bg2)] border border-[var(--era-line)] flex items-center justify-center mb-4">
        <Inbox size={24} className="text-[var(--era-fg-low)]" />
      </div>
      <h3 className="text-base font-semibold text-[var(--era-fg)] mb-1">
        {isFiltered ? 'Ничего не найдено' : 'Очередь пуста'}
      </h3>
      <p className="text-sm text-[var(--era-fg-mute)] max-w-xs">
        {isFiltered
          ? 'Попробуйте изменить фильтры или поисковый запрос'
          : 'Отправьте задачу на генерацию — она появится здесь'}
      </p>
    </div>
  );
}
