import { useCallback } from 'react';
import { seedTasks } from '@/entities/generation-task';
import type { TaskStatus, TaskType } from '@/entities/generation-task';
import { useQueueContext } from './QueueProvider';
import {
  selectStats,
  selectFilteredTasks,
  selectQueuePositions,
  selectStatusCounts,
  selectTypeCounts,
  selectActiveCount,
  selectAverageProgress,
  selectActiveTasks,
} from './selectors';

export function useQueue() {
  const { state, dispatch } = useQueueContext();

  const cancel = useCallback(
    (id: string) => dispatch({ type: 'TASK_CANCEL', id }),
    [dispatch],
  );
  const retry = useCallback(
    (id: string) => dispatch({ type: 'TASK_RETRY', id }),
    [dispatch],
  );
  const remove = useCallback(
    (id: string) => dispatch({ type: 'TASK_DELETE', id }),
    [dispatch],
  );
  const clearDone = useCallback(
    () => dispatch({ type: 'CLEAR_DONE' }),
    [dispatch],
  );

  const reorderQueued = useCallback(
    (orderedIds: string[]) => dispatch({ type: 'REORDER_QUEUED', orderedIds }),
    [dispatch],
  );

  const setFilterStatus = useCallback(
    (value: TaskStatus | 'all') =>
      dispatch({ type: 'SET_FILTER_STATUS', value }),
    [dispatch],
  );
  const setSortOrder = useCallback(
    (value: 'newest' | 'oldest') => dispatch({ type: 'SET_SORT_ORDER', value }),
    [dispatch],
  );
  const setSearchQuery = useCallback(
    (value: string) => dispatch({ type: 'SET_SEARCH_QUERY', value }),
    [dispatch],
  );
  const setFilterType = useCallback(
    (value: TaskType | 'all') => dispatch({ type: 'SET_FILTER_TYPE', value }),
    [dispatch],
  );
  const retryInit = useCallback(() => {
    dispatch({ type: 'INIT_START' });
    setTimeout(
      () =>
        dispatch({
          type: 'INIT_SUCCESS',
          tasks: loadFromStorage() ?? seedTasks,
        }),
      700,
    );
  }, [dispatch]);

  return {
    tasks: state.tasks,
    loading: state.loading,
    initError: state.initError,
    filterStatus: state.filterStatus,
    sortOrder: state.sortOrder,
    searchQuery: state.searchQuery,
    filterType: state.filterType,
    queuedOrder: state.queuedOrder,
    filteredTasks: selectFilteredTasks(state),
    stats: selectStats(state.tasks),
    queuePositions: selectQueuePositions(state.tasks, state.queuedOrder),
    statusCounts: selectStatusCounts(state.tasks),
    typeCounts: selectTypeCounts(state.tasks),
    activeCount: selectActiveCount(state.tasks),
    averageProgress: selectAverageProgress(state.tasks),
    activeTasks: selectActiveTasks(state.tasks),
    cancel,
    retry,
    remove,
    clearDone,
    reorderQueued,
    setFilterStatus,
    setSortOrder,
    setSearchQuery,
    setFilterType,
    retryInit,
  };
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem('era2_queue_v2');
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
