import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useRef,
  type ReactNode,
} from 'react';
import { seedTasks } from '@/entities/generation-task';
import type { GenerationTask } from '@/entities/generation-task';
import {
  initialState,
  queueReducer,
  type QueueAction,
  type QueueState,
} from './queueReducer';
import { startQueueEngine } from './queueEngine';

const STORAGE_KEY = 'era2_queue_v2';

interface QueueCtx {
  state: QueueState;
  dispatch: React.Dispatch<QueueAction>;
}

const QueueContext = createContext<QueueCtx | null>(null);

function loadFromStorage(): GenerationTask[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const tasks: GenerationTask[] = JSON.parse(raw);
    return tasks.map((t) =>
      t.status === 'running'
        ? { ...t, status: 'queued', progress: 0, startedAt: undefined }
        : t,
    );
  } catch {
    return null;
  }
}

function saveToStorage(tasks: GenerationTask[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {}
}

export function QueueProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(queueReducer, initialState);
  const stateRef = useRef(state);
  stateRef.current = state;

  // Init: simulate ~700ms load
  useEffect(() => {
    dispatch({ type: 'INIT_START' });
    const t = setTimeout(() => {
      if (Math.random() < 0.05) {
        dispatch({
          type: 'INIT_FAILURE',
          error: 'Не удалось загрузить очередь генераций',
        });
        return;
      }
      const tasks = loadFromStorage() ?? seedTasks;
      dispatch({ type: 'INIT_SUCCESS', tasks });
    }, 700);
    return () => clearTimeout(t);
  }, []);

  // Persist tasks
  useEffect(() => {
    if (!state.loading && !state.initError) {
      saveToStorage(state.tasks);
    }
  }, [state.tasks, state.loading, state.initError]);

  // Start engine after init
  useEffect(() => {
    if (state.loading || state.initError) return;
    const engine = startQueueEngine(dispatch, () => stateRef.current);
    return () => engine.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.loading, state.initError]);

  return (
    <QueueContext.Provider value={{ state, dispatch }}>
      {children}
    </QueueContext.Provider>
  );
}

export function useQueueContext() {
  const ctx = useContext(QueueContext);
  if (!ctx) throw new Error('useQueueContext must be inside QueueProvider');
  return ctx;
}
