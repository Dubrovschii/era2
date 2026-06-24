import type {
  GenerationTask,
  TaskStatus,
  TaskType,
} from '@/entities/generation-task';
import type { QueueState } from './queueReducer';

export interface QueueStats {
  queued: number;
  running: number;
  done: number;
  failed: number;
  canceled: number;
  total: number;
}

export function selectStats(tasks: GenerationTask[]): QueueStats {
  const s: QueueStats = {
    queued: 0,
    running: 0,
    done: 0,
    failed: 0,
    canceled: 0,
    total: tasks.length,
  };
  for (const t of tasks) s[t.status]++;
  return s;
}

export function selectActiveCount(tasks: GenerationTask[]): number {
  return tasks.filter((t) => t.status === 'running' || t.status === 'queued')
    .length;
}

export function selectAverageProgress(tasks: GenerationTask[]): number {
  const active = tasks.filter(
    (t) => t.status === 'running' || t.status === 'queued',
  );
  if (!active.length) return 0;
  return Math.round(active.reduce((s, t) => s + t.progress, 0) / active.length);
}

export function selectActiveTasks(tasks: GenerationTask[]): GenerationTask[] {
  return tasks.filter((t) => t.status === 'running' || t.status === 'queued');
}

export function selectFilteredTasks(state: QueueState): GenerationTask[] {
  let tasks = [...state.tasks];

  if (state.filterStatus !== 'all') {
    tasks = tasks.filter((t) => t.status === state.filterStatus);
  }

  if (state.filterType !== 'all') {
    tasks = tasks.filter((t) => t.type === state.filterType);
  }

  if (state.searchQuery.trim()) {
    const q = state.searchQuery.toLowerCase();
    tasks = tasks.filter(
      (t) =>
        t.prompt.toLowerCase().includes(q) ||
        t.model.toLowerCase().includes(q) ||
        t.title.toLowerCase().includes(q),
    );
  }

  // Split queued from the rest so we can apply drag order to queued only
  const queued = tasks.filter((t) => t.status === 'queued');
  const rest = tasks.filter((t) => t.status !== 'queued');

  // Apply drag order to queued tasks
  const orderMap = new Map(state.queuedOrder.map((id, i) => [id, i]));
  queued.sort((a, b) => {
    const ai = orderMap.get(a.id) ?? Infinity;
    const bi = orderMap.get(b.id) ?? Infinity;
    if (ai !== bi) return ai - bi;
    // fallback: createdAt FIFO
    return a.createdAt - b.createdAt;
  });

  // Apply sort to non-queued tasks
  rest.sort((a, b) =>
    state.sortOrder === 'newest'
      ? b.createdAt - a.createdAt
      : a.createdAt - b.createdAt,
  );

  // queued first, then the rest — feels natural (active work visible at top)
  return [...queued, ...rest];
}

export function selectQueuePositions(
  tasks: GenerationTask[],
  queuedOrder: string[],
): Map<string, number> {
  const map = new Map<string, number>();
  const orderMap = new Map(queuedOrder.map((id, i) => [id, i]));
  const queued = [...tasks]
    .filter((t) => t.status === 'queued')
    .sort((a, b) => {
      const ai = orderMap.get(a.id) ?? Infinity;
      const bi = orderMap.get(b.id) ?? Infinity;
      if (ai !== bi) return ai - bi;
      return a.createdAt - b.createdAt;
    });
  queued.forEach((t, i) => map.set(t.id, i + 1));
  return map;
}

export function selectStatusCounts(
  tasks: GenerationTask[],
): Record<TaskStatus | 'all', number> {
  const c = {
    all: tasks.length,
    queued: 0,
    running: 0,
    done: 0,
    failed: 0,
    canceled: 0,
  };
  for (const t of tasks) c[t.status]++;
  return c;
}

export function selectTypeCounts(
  tasks: GenerationTask[],
): Record<TaskType | 'all', number> {
  const c = { all: tasks.length, text: 0, image: 0, video: 0, audio: 0 };
  for (const t of tasks) c[t.type]++;
  return c;
}
