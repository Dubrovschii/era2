import type { GenerationTask, TaskStatus } from '@/entities/generation-task';

export interface QueueState {
  tasks: GenerationTask[];
  loading: boolean;
  initError: string | null;
  filterStatus: TaskStatus | 'all';
  sortOrder: 'newest' | 'oldest';
  searchQuery: string;
  filterType: 'all' | 'text' | 'image' | 'video' | 'audio';
  // Manual order for queued tasks (stores IDs in drag order)
  queuedOrder: string[];
}

export type QueueAction =
  | { type: 'INIT_START' }
  | { type: 'INIT_SUCCESS'; tasks: GenerationTask[] }
  | { type: 'INIT_FAILURE'; error: string }
  | { type: 'SET_STATUS'; id: string; status: TaskStatus; error?: string }
  | { type: 'TICK_PROGRESS'; id: string; delta: number }
  | { type: 'TASK_CANCEL'; id: string }
  | { type: 'TASK_RETRY'; id: string }
  | { type: 'TASK_DELETE'; id: string }
  | { type: 'CLEAR_DONE' }
  | { type: 'SET_FILTER_STATUS'; value: TaskStatus | 'all' }
  | { type: 'SET_SORT_ORDER'; value: 'newest' | 'oldest' }
  | { type: 'SET_SEARCH_QUERY'; value: string }
  | {
      type: 'SET_FILTER_TYPE';
      value: 'all' | 'text' | 'image' | 'video' | 'audio';
    }
  // Drag-to-reorder: provide new ordered array of queued task IDs
  | { type: 'REORDER_QUEUED'; orderedIds: string[] };

export const initialState: QueueState = {
  tasks: [],
  loading: true,
  initError: null,
  filterStatus: 'all',
  sortOrder: 'newest',
  searchQuery: '',
  filterType: 'all',
  queuedOrder: [],
};

/** Sync queuedOrder with actual queued tasks:
 *  - keep existing order for tasks still queued
 *  - append newly queued tasks at the end
 *  - remove IDs that are no longer queued
 */
function syncQueuedOrder(
  tasks: GenerationTask[],
  currentOrder: string[],
): string[] {
  const queuedIds = new Set(
    tasks.filter((t) => t.status === 'queued').map((t) => t.id),
  );
  const kept = currentOrder.filter((id) => queuedIds.has(id));
  const keptSet = new Set(kept);
  const newOnes = [...queuedIds].filter((id) => !keptSet.has(id));
  return [...kept, ...newOnes];
}

export function queueReducer(
  state: QueueState,
  action: QueueAction,
): QueueState {
  switch (action.type) {
    case 'INIT_START':
      return { ...state, loading: true, initError: null };

    case 'INIT_SUCCESS': {
      const queuedOrder = syncQueuedOrder(action.tasks, state.queuedOrder);
      return { ...state, loading: false, tasks: action.tasks, queuedOrder };
    }

    case 'INIT_FAILURE':
      return { ...state, loading: false, initError: action.error };

    case 'SET_STATUS': {
      const tasks = state.tasks.map((t) =>
        t.id === action.id
          ? {
              ...t,
              status: action.status,
              error: action.error,
              startedAt:
                action.status === 'running'
                  ? (t.startedAt ?? Date.now())
                  : t.startedAt,
              finishedAt:
                action.status === 'done' ||
                action.status === 'failed' ||
                action.status === 'canceled'
                  ? Date.now()
                  : t.finishedAt,
            }
          : t,
      );
      return {
        ...state,
        tasks,
        queuedOrder: syncQueuedOrder(tasks, state.queuedOrder),
      };
    }

    case 'TICK_PROGRESS':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.id
            ? { ...t, progress: Math.min(100, t.progress + action.delta) }
            : t,
        ),
      };

    case 'TASK_CANCEL': {
      const tasks = state.tasks.map((t) =>
        t.id === action.id && (t.status === 'running' || t.status === 'queued')
          ? { ...t, status: 'canceled' as TaskStatus, finishedAt: Date.now() }
          : t,
      );
      return {
        ...state,
        tasks,
        queuedOrder: syncQueuedOrder(tasks, state.queuedOrder),
      };
    }

    case 'TASK_RETRY': {
      const tasks = state.tasks.map((t) =>
        t.id === action.id && (t.status === 'failed' || t.status === 'canceled')
          ? {
              ...t,
              status: 'queued' as TaskStatus,
              progress: 0,
              error: undefined,
              startedAt: undefined,
              finishedAt: undefined,
              createdAt: Date.now(),
            }
          : t,
      );
      return {
        ...state,
        tasks,
        queuedOrder: syncQueuedOrder(tasks, state.queuedOrder),
      };
    }

    case 'TASK_DELETE': {
      const tasks = state.tasks.filter((t) => t.id !== action.id);
      return {
        ...state,
        tasks,
        queuedOrder: syncQueuedOrder(tasks, state.queuedOrder),
      };
    }

    case 'CLEAR_DONE': {
      const tasks = state.tasks.filter((t) => t.status !== 'done');
      return {
        ...state,
        tasks,
        queuedOrder: syncQueuedOrder(tasks, state.queuedOrder),
      };
    }

    case 'SET_FILTER_STATUS':
      return { ...state, filterStatus: action.value };

    case 'SET_SORT_ORDER':
      return { ...state, sortOrder: action.value };

    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.value };

    case 'SET_FILTER_TYPE':
      return { ...state, filterType: action.value };

    case 'REORDER_QUEUED':
      return { ...state, queuedOrder: action.orderedIds };

    default:
      return state;
  }
}
